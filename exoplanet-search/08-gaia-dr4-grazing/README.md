# Stage 8 — eclipses in TESS for the Gaia DR4 orbits that stage 7 left out

**Started:** 2026-12-06 · **Status (2026-12-07): done. 230 systems pass every test; published on Zenodo v5, DOI [10.5281/zenodo.24923266](https://doi.org/10.5281/zenodo.24923266).**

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

## Results (2026-12-07)

| Step | Systems |
|---|---|
| Orbits searched in TESS | 5,836 (after re-running failed downloads and sectors lost to unreadable SPOC files) |
| Two events a whole number of Gaia periods apart | 1,003 in the first pass + 85 after re-downloading + 37 after the pipeline fall-back (controls with false periods: 171 and 399 for the first pass) |
| Gaia ephemeris test passed | 635 + 41 + 19 (random-phase control: ~150 of the first 760 informative ones would pass by chance) |
| Gaia already classifies them as eclipsing (`EclipsingBinary` solution or `vari_eclipsing_binary`) | 106 + 7 removed |
| In a variable-star catalogue within 3″ (VSX, Gaia DR3 EB, Prša+2022, IJspeert+2024 EB list, TESS Ten Thousand EB tables, ASAS-SN, ZTF, ATLAS, WISE, GCVS, Kepler EB) | removed (238 in the first pass) |
| TOI / CTOI | removed (9 + 1), among them TOI-1338, the known circumbinary-planet host |
| Not in any catalogue checked → eclipse fits + difference-image test | **297** |
| Already reported in stage 7 | 1 |
| TOI found after the fits | 1 |
| Variability type in SIMBAD (checked 2026-12-07, identifier + 10″ cone) | 3: TIC 211376134 = EBLM J2122-32 (EB*), TIC 272533191 = TYC 4281-1792-1 (EB*), TIC 407586428 = 1SWASP J080948.78+463005.9 (V*, was already flagged) |
| Flagged | 62: pixel test inconclusive 21, catalogued variable 6-15″ away 18, light lost off target 17, eclipse depths differ by more than ×2 15, TESS period > 3σ from Gaia 5, fewer than 2 full eclipses 4 (one system can have several reasons) |
| **Pass every test** | **230** |

The 230 (`results/stage8_vetting.csv`, class = `confirmed`): periods 2.8-144 d (median 27 d, 8 shorter than 10 d), eclipse depth
median 8 % (101 deeper than 10 %), T median 11.8 (20 brighter than T = 10); TESS period within 2σ of Gaia for 217; secondary
eclipse (SNR ≥ 7) in 134, median 0.012 in phase from the conjunction predicted by Gaia. Their binarity is known from Gaia;
the eclipses are not in the catalogues listed above nor in SIMBAD. In plain words: we are the first to record and measure
eclipses in these 230 binaries, for which it was not known whether they are seen edge-on.

Caveats before publishing:
- SIMBAD (CfA mirror; the CDS one was down): 185 of the 295 are in SIMBAD by TIC or Gaia DR3 identifier (105 with main type SB*), 110 are not; the cone found
  3 more objects but no variable. Only the 3 above have a variability type. TIC 415708801 and 273026743 have none.
- Catalogue matches used 3″; variables 6-15″ away were flagged, not removed.
- Most of these are not grazing: the eclipses are deep. They were outside stage 7 because of the stage-7 cuts
  (σ(i) < 3°, G < 13.5, a single 3 R☉ size for every star), not because they are shallow.
- Found while checking: `J/ApJS/279/50/table2` (TESS Ten Thousand) lists ~900,000 *unvetted targets*, not eclipsing binaries; stage 8
  does not count it as "known". To check whether stage 7 did.
