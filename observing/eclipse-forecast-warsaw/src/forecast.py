"""Eclipse forecast for Warsaw: primary eclipses of our confirmed systems (stages 7, 7e, 8) that are fully observable
from Warsaw (52.23 N, 21.01 E) at night. Times are BJD_TDB from the TESS ephemerides, quoted as UTC (difference
of ~1 min plus up to ~8 min light-travel correction; irrelevant for eclipses lasting hours).

Usage: python3 forecast.py [start YYYY-MM-DD] [end YYYY-MM-DD]
"""
import csv, math, sys
from pathlib import Path
import numpy as np
from astropy.time import Time
from astropy.coordinates import EarthLocation, SkyCoord, AltAz, get_sun
import astropy.units as u

ROOT = Path(__file__).resolve().parents[3] / 'exoplanet-search'
OUT = Path(__file__).resolve().parent.parent / 'forecast.csv'
start = Time(sys.argv[1] if len(sys.argv) > 1 else '2026-12-07')
end = Time(sys.argv[2] if len(sys.argv) > 2 else '2027-03-31')
WAW = EarthLocation(lat=52.23 * u.deg, lon=21.01 * u.deg, height=100 * u.m)
TMAX, DMIN, ALT_MIN, SUN_MAX = 10.5, 3.0, 25, -12

sys_ = []
S7 = ROOT / '07-gaia-dr4-edge-on' / 'results'
conf7 = {r['tic'] for r in csv.DictReader(open(S7 / 'new_eclipsing_binaries_confirmed.csv'))}
for r in csv.DictReader(open(S7 / 'new_eclipsing_binaries_fits.csv')):
    if r['tic'] in conf7 and r['P_tess_d']:
        sys_.append(dict(tic=r['tic'], stage='7', ra=r['ra_deg'], dec=r['dec_deg'], tmag=r['tmag'], P=r['P_tess_d'],
                         sP=r['P_tess_err_d'], T0=r['T0_btjd'], sT0=r['T0_err_d'], dep=r['depth_pct'], T14=r['T14_h']))
for r in csv.DictReader(open(S7 / 'stage7e_vetting64.csv')):
    if r['class'] == 'confirmed':
        sys_.append(dict(tic=r['tic'], stage='7e', ra=r['ra_deg'], dec=r['dec_deg'], tmag=r['tmag'], P=r['P_tess_d'],
                         sP=r['P_tess_err_d'], T0=r['T0_btjd'], sT0='', dep=r['depth_pct'], T14=r['T14_h']))
for r in csv.DictReader(open(ROOT / '08-gaia-dr4-grazing' / 'results' / 'stage8_vetting.csv')):
    if r['class'] == 'confirmed':
        sys_.append(dict(tic=r['tic'], stage='8', ra=r['ra'], dec=r['dec'], tmag=r['tmag'], P=r['P'], sP=r['sP'],
                         T0=r['T0'], sT0=r['sT0'], dep=r['depPct'], T14=r['T14h']))
f = lambda v: float(v) if v not in ('', None) else 0.0
sel = [s for s in sys_ if f(s['tmag']) <= TMAX and f(s['dep']) >= DMIN and s['ra']]
print(f'{len(sys_)} systems, {len(sel)} with T <= {TMAX} and depth >= {DMIN} %', file=sys.stderr)

rows = []
for s in sel:
    P, T0, T14 = f(s['P']), f(s['T0']) + 2457000, f(s['T14']) / 24
    c = SkyCoord(f(s['ra']) * u.deg, f(s['dec']) * u.deg)
    n0, n1 = math.ceil((start.jd - T0) / P), math.floor((end.jd - T0) / P)
    for n in range(n0, n1 + 1):
        tm = T0 + n * P
        ts = Time([tm - T14 / 2, tm, tm + T14 / 2], format='jd')
        fr = AltAz(obstime=ts, location=WAW)
        alt = c.transform_to(fr).alt.deg
        sun = get_sun(ts).transform_to(fr).alt.deg
        if alt.min() >= ALT_MIN and sun.max() <= SUN_MAX:
            sig = math.hypot(f(s['sT0']), abs(n) * f(s['sP'])) * 1440
            rows.append(dict(tic=s['tic'], stage=s['stage'], tmag=s['tmag'], depth_pct=round(f(s['dep']), 1),
                             P_d=round(P, 4), dur_h=round(T14 * 24, 1),
                             mid_utc=Time(tm, format='jd').iso[:16], start_utc=ts[0].iso[:16], end_utc=ts[2].iso[:16],
                             alt_min=round(alt.min()), timing_err_min=round(sig, 1),
                             ra=s['ra'], dec=s['dec']))
rows.sort(key=lambda r: r['mid_utc'])
with open(OUT, 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
print(f'{len(rows)} fully observable eclipses written to {OUT}', file=sys.stderr)
