"""Stage 8: classify the systems that passed the TESS period match, the Gaia ephemeris test and the catalogue checks.

Input: results/stage8_candidates.csv (eclipse fits + difference-image test, exported from the browser; batch A = main run,
B = stars whose first download failed, C = stars re-run with the pipeline fall-back).
Output: results/stage8_vetting.csv and a JSON summary on stdout.
"""
import csv, json, math, statistics as st, sys
from pathlib import Path

H = Path(__file__).resolve().parent.parent
S7 = H.parent / '07-gaia-dr4-edge-on' / 'results'
f = lambda v: float(v) if v not in ('', None) else None

rows = list(csv.DictReader(open(H / 'results' / 'stage8_candidates.csv')))
# everything already reported in stage 7 (confirmed, flagged, known) - by TIC and by Gaia source_id
seen_tic, seen_sid = set(), set()
for fn in ['new_eclipsing_binaries_confirmed.csv', 'eclipsing_binary_candidates_flagged.csv', 'known_eclipsing_binaries_with_gaia_period.csv', 'stage7e_vetting64.csv']:
    for r in csv.DictReader(open(S7 / fn)):
        seen_tic.add(r['tic']); seen_sid.add(r.get('gaia_dr4_source_id', ''))
TOI = {'373674579'}
# SIMBAD (CfA mirror, 2026-12-07): identifier + 10" cone for all confirmed/flagged systems. Only these three carry a
# variability type; they are known eclipsing/variable stars.
SIMBAD = {'211376134': 'SIMBAD EB*: EBLM J2122-32 (Triaud+2017, A&A 608, A129)',
          '272533191': 'SIMBAD EB*: TYC 4281-1792-1 (Laur+2017, A&A 598, A108)',
          '407586428': 'SIMBAD V*: 1SWASP J080948.78+463005.9 (Schanche+2019, MNRAS 488, 4905)'}
# catalogued variables 6-15" from the target (VizieR cone, no match within 3"): either the same star with poor catalogue
# coordinates or a variable neighbour that TESS cannot separate. Treated as flagged (conservative).
NEAR = {
 '2033020781045228544': 'ZTF variable 14.6"', '509955868092823168': 'VSX + Gaia DR3 EB 14.7"', '2168959588293655808': 'VSX 8.8"',
 '484582816206670464': 'VSX 10.4"', '2173362135942684800': 'ZTF variable 12.3"', '5236794598319873664': 'VSX 6.8"',
 '2199626719941782400': 'ZTF variable 11.9"', '1900057664482839168': 'ATLAS variable 13.7"', '929756859332949248': 'ATLAS variable 13.7"',
 '3733620640986564096': 'TESS EB (Prsa+2022) 12.6"', '2200226263017858176': 'ZTF + ATLAS variable 8.9"', '2033379148771626368': 'VSX + Gaia DR3 EB 11.4"',
 '1241798366670426112': 'ATLAS variable 12.2"', '1969199525488569088': 'ATLAS variable 13.7"', '5916594531493224320': 'VSX 8.1"',
 '1863219077159250816': 'ATLAS variable 10.8"', '2202315816148682368': 'ATLAS variable 9.0"', '4063635173481370368': 'VSX 10.7"',
 '5860309805389844096': 'VSX + Gaia DR3 EB 13.1"'}   # TOI/CTOI found for batch C; batches A/B were filtered before the fits

out = []
for r in rows:
    notes = []
    if r['tic'] in seen_tic or r['gaia_dr4_source_id'] in seen_sid:
        cls = 'stage7'; notes.append('already in stage 7')
    elif r['tic'] in TOI:
        cls = 'known'; notes.append('TOI/CTOI')
    elif r['tic'] in SIMBAD:
        cls = 'known'; notes.append(SIMBAD[r['tic']])
    elif r['fit_err']:
        cls = 'flagged'; notes.append(r['fit_err'])
    else:
        P, sP, Pg, sPg = f(r['P']), f(r['sP']), f(r['P_gaia']), f(r['P_gaia_err'])
        dsig = (P - Pg) / math.hypot(sP, sPg or 0)
        r['P_diff_sigma'] = round(dsig, 2)
        if abs(dsig) > 3: notes.append(f'TESS period {dsig:.1f} sigma from Gaia')
        if r['pix_err'] or not r['pix_snr'] or f(r['pix_snr']) < 5: notes.append('pixel test inconclusive' + (f" ({r['pix_err']})" if r['pix_err'] else ''))
        elif f(r['offTargetPx']) > 0.5 or int(r['nCloser']) > 0: notes.append(f"lost light {r['offTargetPx']} px from target, {r['nCloser']} closer star(s)")
        if r['gaia_dr4_source_id'] in NEAR: notes.append('catalogued variable near target: ' + NEAR[r['gaia_dr4_source_id']])
        if f(r['depScatter']) and f(r['depScatter']) > 2: notes.append(f"eclipse depths differ by x{r['depScatter']}")
        cls = 'confirmed' if not notes else 'flagged'
        if r['secPhase'] and f(r['secSnr']) >= 7:
            d = (f(r['secPhase']) - f(r['dphi_gaia']) + 0.5) % 1 - 0.5
            r['sec_phase_diff'] = round(d, 4)
    r['class'] = cls; r['notes'] = '; '.join(notes)
    out.append(r)

keys = list(rows[0].keys()) + ['P_diff_sigma', 'sec_phase_diff', 'class', 'notes']
keys = list(dict.fromkeys(keys))
with open(H / 'results' / 'stage8_vetting.csv', 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=keys, extrasaction='ignore'); w.writeheader(); w.writerows(out)

C = [o for o in out if o['class'] == 'confirmed']
S = {'rows': len(out), 'classes': {k: sum(o['class'] == k for o in out) for k in ('confirmed', 'flagged', 'stage7', 'known')},
     'confirmed_by_batch': {b: sum(o['batch'] == b for o in C) for b in 'ABC'},
     'flag_reasons': {}, 'confirmed': {}}
for o in out:
    if o['class'] == 'flagged':
        for n in o['notes'].split('; '):
            k = n.split(':')[0].split(' (')[0] if not n.startswith(('TESS period', 'lost light', 'eclipse depths')) else ' '.join(n.split(' ')[:2])
            S['flag_reasons'][k] = S['flag_reasons'].get(k, 0) + 1
if C:
    P = sorted(f(o['P']) for o in C); D = sorted(f(o['depPct']) for o in C); T = sorted(f(o['tmag']) for o in C)
    S['confirmed'] = {'P_range': [P[0], P[-1]], 'P_median': st.median(P), 'P_lt_10': sum(p < 10 for p in P),
                      'depth_median': st.median(D), 'depth_lt_1pct': sum(d < 1 for d in D), 'depth_gt_10pct': sum(d > 10 for d in D),
                      'tmag_median': st.median(T), 'tmag_lt_10': sum(t < 10 for t in T),
                      'P_diff_within_2sigma': sum(abs(o['P_diff_sigma']) < 2 for o in C),
                      'secondary_snr_ge7': sum('sec_phase_diff' in o for o in C),
                      'sec_phase_diff_median_abs': st.median(abs(o['sec_phase_diff']) for o in C if 'sec_phase_diff' in o),
                      'solutions': {k: sum(o['nss_solution'] == k for o in C) for k in sorted({o['nss_solution'] for o in C})}}
json.dump(S, sys.stdout, indent=1)
