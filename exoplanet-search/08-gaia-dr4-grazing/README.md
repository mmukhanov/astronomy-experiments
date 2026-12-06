# Stage 8 — eclipses in TESS for the Gaia DR4 orbits that stage 7 left out

**Started:** 2026-12-06 · **Status: TESS search running** (browser tab on mast.stsci.edu, results in localStorage `R8`).

## Why

Stage 7 took Gaia DR4 orbits with i = 80-100°, σ(i) < 3°, G < 13.5 and an eclipse test that assumed R1 + R2 = 3 R☉ for
every star. That leaves out three groups where eclipses are still likely:

- **giants** (Gaia radius > 3 R☉): eclipses happen far from i = 90° (BD+66 1046, our first find, is a giant);
- orbits with **σ(i) = 3-8°**;
- **fainter stars**, G = 13.5-14.5.

## Selection (Gaia archive TAP, 2026-12-06)

- `gaiadr4.nss_two_body_orbit` with i = 60-120°, σ(i) < 8°, P = 0.5-150 d, G < 14.5, joined with `ap_xp`
  (`radius_flame`, else `radius_gspphot`): **98,305 orbits**;
- not an `Eclipsing*` solution (−30,430), not in the stage-7 selection (−3,097);
- eclipse condition per star: R1 from Gaia (1.5 R☉ if missing) + 0.6 R☉ for the companion, total mass 1.5 M☉,
  closest conjunction at a(1 − e); eclipse probability p = P(|90° − i| < i_crit) for i ~ N(i_Gaia, σ(i));
- **p ≥ 0.5: 5,836 orbits** (giants 3,154 + σ(i) 3-8° 6,659 + faint 225 + other 154 at p ≥ 0.3; the run takes p ≥ 0.5,
  highest p first).

## TESS search

Same code as stage 7 (`../07-gaia-dr4-edge-on/src/stage7.js`, runner `src/stage8.js`): up to 6 sectors, single-event
box search, the two strongest events must be separated by an integer number of Gaia periods; the same test at two
fake periods (P × 1.371, P × 0.823) as control. **Positive control:** BD+66 1046 recovered (events SNR 139 and 127,
n = 4 periods apart, offset 0.003 d; fold SNR 224).

## Next

1. Finish the run. The first attempt froze the browser tab after 98 stars: a failed download (not a FITS file) made
   `parseFits()` loop forever, and the same broken downloads showed up as "few points" (26 %). Fixed 2026-12-06:
   `parseFits()` refuses non-FITS / truncated files (`../01-tess-s56-bright/src/pipeline.js`), failures are logged as
   "download failed" and retried; the run restarted with 2 workers.
2. Novelty filters (Gaia/VSX/Prša/TESS Ten Thousand/IJspeert), ephemeris test, eclipse fits, pixel test — as in stage 7.
