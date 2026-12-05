"""Stage 7b/7c: merge eclipse fits (fit7.json) and pixel tests (pix7.json) with the confirmed list; summary numbers."""
import csv, json, math, statistics as st, sys
from pathlib import Path

R = Path(__file__).resolve().parent.parent / 'results'
num = lambda v: float(v) if v not in ('', None) else None
fit = {}
for r in csv.DictReader(open(R / 'fit7.csv')):
    sec = {'phase': num(r['secPhase']), 'depPct': num(r['secDepPct']), 'snr': num(r['secSnr'])} if r['secSnr'] else None
    fit[r['tic']] = {'P': num(r['P']), 'sP': num(r['sP']), 'T0': num(r['T0']), 'sT0': num(r['sT0']), 'nEcl': int(r['nEcl']), 'depPct': num(r['depPct']),
                     'T14h': num(r['T14h']), 'ingressFrac': num(r['ingressFrac']), 'pipes': r['sectors'], 'sec': sec}
pix = {}
for r in csv.DictReader(open(R / 'pix7.csv')):
    if r['offTargetPx'] == '':
        pix[r['tic']] = {'err': 'no positive difference signal', 'snr': num(r['snr'])}; continue
    pix[r['tic']] = {'sector': int(r['sector']), 'snr': num(r['snr']), 'offTargetPx': num(r['offTargetPx']), 'offOOTpx': num(r['offOOTpx']),
                     'closerNeighbours': [c.split(' ') for c in r['closer'].split(';') if c]}
gaia = json.load(open(R / 'gaia_orbit_params.json'))      # tic -> [P, sigP, e, sig_e, inc, solution]
conj = json.load(open(R / 'gaia_conjunction_phases.json'))  # tic -> [phase of 2nd conjunction, e cos w, sig_e]

conf = list(csv.DictReader(open(R / 'new_eclipsing_binaries_confirmed.csv')))
flag = list(csv.DictReader(open(R / 'eclipsing_binary_candidates_flagged.csv')))

out, s = [], {'n': len(conf)}
for r in conf:
    t = r['tic']; f = fit.get(t, {}); p = pix.get(t, {}); g = gaia[t]
    row = {'tic': t, 'gaia_dr4_source_id': r['gaia_dr4_source_id'], 'ra_deg': r['ra_deg'], 'dec_deg': r['dec_deg'], 'tmag': r['tmag'],
           'P_gaia_d': g[0], 'P_gaia_err_d': g[1], 'ecc_gaia': g[2], 'inc_gaia_deg': g[4], 'nss_solution': g[5]}
    if 'P' in f:
        row.update({'P_tess_d': f['P'], 'P_tess_err_d': f['sP'], 'T0_btjd': f['T0'], 'T0_err_d': f['sT0'], 'n_eclipses_fitted': f['nEcl'],
                    'depth_pct': f['depPct'], 'T14_h': f['T14h'], 'ingress_frac': f['ingressFrac'], 'sectors': f['pipes'],
                    'P_diff_sigma': round((f['P'] - g[0]) / math.hypot(g[1], f['sP']), 2)})
        sec = f.get('sec')
        if sec and sec['snr'] >= 7:
            row.update({'sec_phase': sec['phase'], 'sec_depth_pct': sec['depPct'], 'sec_snr': sec['snr'],
                        'sec_phase_gaia': conj[t][0], 'sec_phase_diff': round(((sec['phase'] - conj[t][0] + 0.5) % 1) - 0.5, 4)})
    else:
        row['fit_note'] = f.get('err', 'not fitted')
    if 'offTargetPx' in p:
        row.update({'pix_sector': p['sector'], 'pix_snr': p['snr'], 'centroid_off_target_px': p['offTargetPx'], 'centroid_off_oot_px': p['offOOTpx'],
                    'closer_neighbours': ';'.join(f'TIC {c[0]} T={c[1]} {c[2]}"' for c in p['closerNeighbours'])})
    else:
        row['pix_note'] = p.get('err', 'not tested')
    out.append(row)

keys = []
for o in out:
    for k in o:
        if k not in keys: keys.append(k)
with open(R / 'new_eclipsing_binaries_fits.csv', 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=keys); w.writeheader(); w.writerows(out)

F = [o for o in out if 'P_tess_d' in o]
s['fitted'] = len(F)
s['fit_errors'] = {o['tic']: o['fit_note'] for o in out if 'fit_note' in o}
s['n_ecl_hist'] = dict(sorted({k: sum(1 for o in F if o['n_eclipses_fitted'] == k) for k in set(o['n_eclipses_fitted'] for o in F)}.items()))
s['P_range'] = [min(o['P_tess_d'] for o in F), max(o['P_tess_d'] for o in F)]
s['P_err_median'] = st.median(o['P_tess_err_d'] for o in F)
ds = [o['P_diff_sigma'] for o in F]
s['P_diff_sigma'] = {'median_abs': st.median(abs(x) for x in ds), 'within_2sigma': sum(abs(x) < 2 for x in ds), 'over_3sigma': sorted([(o['tic'], o['P_diff_sigma'], o['nss_solution']) for o in F if abs(o['P_diff_sigma']) > 3], key=lambda x: -abs(x[1]))}
s['depth_pct'] = {'median': st.median(o['depth_pct'] for o in F), 'over_10': sum(o['depth_pct'] > 10 for o in F), '1_10': sum(1 <= o['depth_pct'] <= 10 for o in F), 'under_1': sum(o['depth_pct'] < 1 for o in F)}
s['T14_h_median'] = st.median(o['T14_h'] for o in F)
S = [o for o in F if 'sec_snr' in o]
s['secondary_detected'] = len(S)
s['sec_phase_diff_abs'] = {'median': st.median(abs(o['sec_phase_diff']) for o in S) if S else None, 'within_0.01': sum(abs(o['sec_phase_diff']) < 0.01 for o in S), 'within_0.03': sum(abs(o['sec_phase_diff']) < 0.03 for o in S)}
X = [o for o in out if 'centroid_off_target_px' in o]
s['pixel_tested'] = len(X)
s['pix_errors'] = {o['tic']: o['pix_note'] for o in out if 'pix_note' in o}
good = [o for o in X if o['pix_snr'] >= 5]
s['pixel_snr_ge5'] = len(good)
offs = sorted(o['centroid_off_target_px'] for o in good)
s['centroid_off_target_px'] = {'median': st.median(offs) if offs else None, 'p90': offs[int(0.9 * len(offs))] if offs else None, 'over_0.5': [(o['tic'], o['centroid_off_target_px'], o['closer_neighbours']) for o in good if o['centroid_off_target_px'] > 0.5]}
s['closer_neighbour_cases'] = [(o['tic'], o['centroid_off_target_px'], o['closer_neighbours']) for o in good if o['closer_neighbours']]
s['pixel_low_snr'] = [(o['tic'], o['pix_snr']) for o in X if o['pix_snr'] < 5]
fl = []
for r in flag:
    p = pix.get(r['tic'], {})
    fl.append((r['tic'], p.get('snr'), p.get('offTargetPx'), p.get('closerNeighbours'), p.get('err'), r['notes'][:60]))
s['flagged_pixel'] = fl
json.dump(s, sys.stdout, indent=1, default=str)
