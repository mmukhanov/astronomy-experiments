"""Stage 7d: physical parameters of the 183 confirmed systems (155 + 28 from stage 7e) from Gaia DR4 masses + TESS eclipse fits.

Inputs: results/new_eclipsing_binaries_fits.csv, results/gaia_masses.csv (nss_masses, one row per system),
        results/gaia_conjunction_phases.json.
Output: results/physical_parameters.csv and a JSON summary on stdout.

(R1+R2)/a from the eclipse duration (Winn 2010, eq. 14-16, central eclipse b = 0, so it is a LOWER limit):
    T14 = P/pi * (R1+R2)/a * sqrt(1-b^2) * sqrt(1-e^2)/(1+e cos nu),  nu = true anomaly at the observed conjunction.
a from Kepler's third law with Gaia m1 + m2.
"""
import csv, json, math, statistics as st, sys
from pathlib import Path

R = Path(__file__).resolve().parent.parent / 'results'
G, MSUN, RSUN, DAY = 6.674e-11, 1.989e30, 6.957e8, 86400.0
f = lambda v: float(v) if v not in ('', None) else None
fits = {r['tic']: r for r in csv.DictReader(open(R / 'new_eclipsing_binaries_fits.csv'))}
conj = json.load(open(R / 'gaia_conjunction_phases.json'))
# stage 7e: the 28 further confirmed systems (same columns, secondary phase difference computed here)
for r in csv.DictReader(open(R / 'stage7e_vetting64.csv')):
    if r['class'] != 'confirmed' or fits.get(r['tic'], {}).get('P_tess_d'):
        continue
    if r['sec_phase'] and r['sec_snr'] and float(r['sec_snr']) >= 7 and r['tic'] in conj:
        r['sec_phase_diff'] = round(((float(r['sec_phase']) - conj[r['tic']][0] + 0.5) % 1) - 0.5, 4)
    r['stage'] = '7e'
    fits[r['tic']] = r
mass = {r['tic']: r for r in csv.DictReader(open(R / 'gaia_masses.csv'))}
conj = json.load(open(R / 'gaia_conjunction_phases.json'))


def r_ms(m):  # rough main-sequence radius (R_sun) for mass m (M_sun)
    return m ** 0.8 if m <= 1 else m ** 0.57


out = []
for t, r in fits.items():
    if not r.get('P_tess_d') or t not in mass:
        continue
    m = mass[t]
    P, T14, e, cosnu = f(r['P_tess_d']), f(r['T14_h']) / 24, f(m['ecc']), f(m['cosnu'])
    m1, m2 = f(m['m1']), f(m['m2'])
    m2_ok = m['mass_method'] not in ('ORBITAL_M1', 'SB1_M1') and m2 > 0   # ORBITAL_M1/SB1_M1: m2 only as a range
    rho = math.sqrt(1 - e * e) / (1 + e * cosnu)
    sum_ra = math.pi * T14 / (P * rho)
    row = {'tic': t, 'stage': r.get('stage', '7'), 'tmag': r['tmag'], 'P_d': P, 'ecc': e, 'mass_method': m['mass_method'],
           'm1': m1, 'm1_lo': f(m['m1_lo']), 'm1_hi': f(m['m1_hi']),
           'm2': m2 if m2_ok else None, 'm2_lo': f(m['m2_lo']), 'm2_hi': f(m['m2_hi']) if f(m['m2_hi']) else None,
           'q': round(m2 / m1, 3) if m2_ok else None, 'depth_pct': f(r['depth_pct']), 'T14_h': f(r['T14_h']),
           'sumR_over_a_min': round(sum_ra, 5)}
    if m2_ok:
        a = (G * (m1 + m2) * MSUN * (P * DAY) ** 2 / (4 * math.pi ** 2)) ** (1 / 3)
        sumR = sum_ra * a / RSUN
        row.update({'a_rsun': round(a / RSUN, 1), 'sumR_min_rsun': round(sumR, 2),
                    'sumR_ms_rsun': round(r_ms(m1) + r_ms(m2), 2), 'size_ratio': round(sumR / (r_ms(m1) + r_ms(m2)), 2)})
    # secondary eclipse timing vs Gaia prediction (apsidal-motion screen)
    if r.get('sec_phase_diff'):
        ph_err = 2 / math.pi * conj[t][2]          # crude: sigma(phase) ~ (2/pi) sigma(e); ignores sigma(omega)
        row.update({'sec_phase_diff': f(r['sec_phase_diff']), 'sec_phase_err_gaia': round(ph_err, 4),
                    'sec_phase_diff_sig': round(f(r['sec_phase_diff']) / ph_err, 1) if ph_err > 0 else None})
    out.append(row)

keys = []
for o in out:
    for k in o:
        if k not in keys: keys.append(k)
with open(R / 'physical_parameters.csv', 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=keys); w.writeheader(); w.writerows(out)

S = {'n': len(out)}
S['mass_method'] = {k: sum(o['mass_method'] == k for o in out) for k in sorted({o['mass_method'] for o in out})}
M2 = [o for o in out if o['m2'] is not None]
S['m2_known'] = len(M2)
S['m1_median'] = st.median(o['m1'] for o in out)
S['m2_median'] = st.median(o['m2'] for o in M2)
S['q_median'] = st.median(o['q'] for o in M2)
S['m2_lt_0.3'] = sorted([(o['tic'], o['m2'], o['m2_lo'], o['m2_hi']) for o in M2 if o['m2'] < 0.3], key=lambda x: x[1])
S['m2_ge_0.9'] = sorted([(o['tic'], o['m1'], o['m2']) for o in M2 if o['m2'] >= 0.9], key=lambda x: -x[2])
A = [o for o in out if 'size_ratio' in o]
S['size_ratio'] = {'median': st.median(o['size_ratio'] for o in A), 'lt_0.7': sum(o['size_ratio'] < 0.7 for o in A),
                   '0.7_1.5': sum(0.7 <= o['size_ratio'] <= 1.5 for o in A), 'gt_1.5': sum(o['size_ratio'] > 1.5 for o in A)}
S['evolved_candidates'] = sorted([(o['tic'], o['m1'], o['sumR_min_rsun'], o['size_ratio'], o['P_d']) for o in A if o['size_ratio'] > 2], key=lambda x: -x[3])
S['sumR_min_rsun_median'] = st.median(o['sumR_min_rsun'] for o in A)
X = [o for o in out if o.get('sec_phase_diff_sig') is not None]
S['sec_timing_n'] = len(X)
S['sec_timing_gt3sig'] = sorted([(o['tic'], o['sec_phase_diff'], o['sec_phase_err_gaia'], o['sec_phase_diff_sig'], o['ecc'], o['P_d']) for o in X if abs(o['sec_phase_diff_sig']) > 3], key=lambda x: -abs(x[3]))
json.dump(S, sys.stdout, indent=1, default=str)
