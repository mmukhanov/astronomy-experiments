"""Stage 7e: vetting of the 64 remaining period-matched systems (21 doubtful grade A + 43 grade B).

Inputs (results/): stage7e_gaia64.csv (Gaia orbit + ephemeris test), stage7e_fits64.csv (TESS eclipse fits +
difference-image test, from src/fit.js and src/pixel.js run on these systems).
Catalog hits (VizieR cone 30", checked in the browser) are entered below by hand.
Output: results/stage7e_vetting64.csv and a summary on stdout.
"""
import csv, json, math, sys
from pathlib import Path

R = Path(__file__).resolve().parent.parent / 'results'
f = lambda v: float(v) if v not in ('', None) else None
G = {r['tic']: r for r in csv.DictReader(open(R / 'stage7e_gaia64.csv'))}
F = {r['tic']: r for r in csv.DictReader(open(R / 'stage7e_fits64.csv'))}

# VizieR hits within 1" of the target (J/A+A/691/A242 = IJspeert et al. 2024 OBAF eclipsing binaries)
KNOWN_EB = {'364405172', '250290370', '20823589', '429847146'}
# Hits at 15-28": catalogued variables near, not at, the target (possible contaminants, checked by the pixel test)
NEIGHBOUR_VAR = {
    '337822461': 'VSX/Gaia DR3 EB (P = 0.25 d) 17" away',
    '259265562': 'VSX ROT 26" away', '463544454': 'VSX ROT 27" away', '349520408': 'VSX ROT 27" away',
    '460869387': 'VSX S 24" away', '395778904': 'VSX S 22" away',
    '314384613': 'ZTF periodic variables 16-19" away', '429847146': 'ZTF periodic variables 26-28" away',
}

out = []
for t, g in G.items():
    r = F.get(t, {})
    m, sig = f(g['eph_m']), f(g['eph_sig'])
    eph = 'pass' if m < 0.05 and sig < 0.1 else ('uninformative' if sig >= 0.1 else 'fail')
    row = {'tic': t, 'gaia_dr4_source_id': g['gaia_dr4_source_id'], 'grade': g['grade'], 'nss_solution': g['nss_solution'],
           'P_gaia_d': f(g['P_gaia_d']), 'P_gaia_err_d': f(g['P_gaia_err_d']), 'ecc_gaia': f(g['ecc']),
           'eph_offset_phase': m, 'eph_sigma_phase': sig, 'ephemeris_test': eph,
           'ra_deg': r.get('ra', ''), 'dec_deg': r.get('dec', ''), 'tmag': r.get('tmag', '')}
    fitted = r and not r.get('fit_err')
    if fitted:
        P, sP = f(r['P']), f(r['sP'])
        row.update({'P_tess_d': P, 'P_tess_err_d': sP, 'T0_btjd': f(r['T0']), 'n_eclipses_fitted': int(r['nEcl']),
                    'depth_pct': f(r['depPct']), 'T14_h': f(r['T14h']),
                    'P_diff_sigma': round((P - row['P_gaia_d']) / math.hypot(row['P_gaia_err_d'], sP), 2)})
        if r['secSnr'] and f(r['secSnr']) >= 7:
            row.update({'sec_phase': f(r['secPhase']), 'sec_depth_pct': f(r['secDepPct']), 'sec_snr': f(r['secSnr'])})
    else:
        row['fit_note'] = r.get('fit_err', 'not fitted')
    if r.get('pix_snr'):
        row.update({'pix_sector': r['pix_sector'], 'pix_snr': f(r['pix_snr']), 'centroid_off_target_px': f(r['offTargetPx']),
                    'closer_neighbours': r['closer']})
    elif fitted:
        row['pix_note'] = r.get('pix_err') or 'no result'
    notes = []
    if t in KNOWN_EB: notes.append('known EB (IJspeert+2024)')
    if t in NEIGHBOUR_VAR: notes.append(NEIGHBOUR_VAR[t])
    # classification
    if t in KNOWN_EB:
        cls = 'known'
    elif eph != 'pass':
        cls = 'flagged'; notes.append(f'ephemeris test {eph}')
    elif not fitted:
        cls = 'flagged'; notes.append('fewer than 2 full eclipses in TESS: period not confirmed by TESS alone')
    elif abs(row['P_diff_sigma']) > 3:
        cls = 'flagged'; notes.append(f"TESS period {row['P_diff_sigma']} sigma from Gaia")
    elif 'pix_snr' not in row or row['pix_snr'] < 5:
        cls = 'flagged'; notes.append('pixel test inconclusive')
    elif row['centroid_off_target_px'] > 0.5 or row['closer_neighbours']:
        cls = 'flagged'; notes.append('lost light off target')
    else:
        cls = 'confirmed'
    row['class'] = cls; row['notes'] = '; '.join(notes)
    out.append(row)

keys = []
for o in out:
    for k in o:
        if k not in keys: keys.append(k)
keys.remove('class'); keys.remove('notes'); keys += ['class', 'notes']
with open(R / 'stage7e_vetting64.csv', 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=keys); w.writeheader(); w.writerows(sorted(out, key=lambda o: (o['class'], str(o['tmag']))))

S = {c: sorted([(o['tic'], o['grade'], o['tmag'], o.get('P_tess_d'), o.get('depth_pct'), o['notes']) for o in out if o['class'] == c])
     for c in ('confirmed', 'flagged', 'known')}
S['counts'] = {c: len(S[c]) for c in ('confirmed', 'flagged', 'known')}
json.dump(S, sys.stdout, indent=1, default=str)
