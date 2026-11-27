# Stage 2 — multi-sector search near the north ecliptic pole (TESS-SPOC FFI)

**Date:** 2026-11-26 · **Data:** TESS-SPOC FFI light curves (HLSP), sectors 73–78 (≈160 d) · **Stars:** 216 (≥ 4 sectors each)
**Field:** RA 266–274°, Dec +65.8…+67.3° — TESS northern continuous viewing zone

## Changes vs stage 1

- Several sectors stitched → periods up to 40 d (was 13.9).
- Stellar variability removal (prewhitening): if the best signal is sinusoidal, it is subtracted and the search repeated.
- Second-signal search after masking the first.
- Fraction of signal from a single dip (`maxFrac`) to reject single outliers.
- **Injection-recovery test:** synthetic transits P = 17.3 d / 3000 ppm and P = 23.7 d / 1500 ppm recovered on two stars
  (including a variable giant) with period error < 0.01 d.

## Run v2 (0.75-day detrend)

216 stars, 0 errors; variability removed in 12; 3 signals passed all cuts:

| TIC | Signal | Verdict |
|---|---|---|
| 236760180 | P = 0.84 d, giant 12 R☉ | **physically impossible**: orbit inside the star |
| 233209903 | P = 1.60 d, 8 h duration | impossible for a 1.2 R☉ star; matches its 1.62 d variability |
| **233206302** | P = 28.27 d | **eclipsing binary** (below) |
| 219116192, 236759538, 236759739 | single dips 0.6–1.7% | **instrument artefact**: all at the same time, BTJD ≈ 3313.0 (start of sector 74) |

## Run v3 (2-day detrend)

216 stars, 0 errors. TIC 233206302 now shows its true depth (7281 ppm) and is rejected automatically as a binary
(odd/even 14.5σ). 4 signals passed the cuts, all rejected:

| TIC | Signal | Verdict |
|---|---|---|
| 233232973 | P = 27.97 d, t0 = 3313.57 | sector-74 artefact (same time as above) |
| 236759093 (2 signals) | P = 1.575 / 1.606 d | harmonic of the star's 0.79 d variability |
| 219805155 | P = 3.848 d, 1126 ppm | ~20 h dip vs ≤ 6 h possible for a 1.4 R☉ star; +500 ppm bump at phase 0.5; odd ≠ even → variability / ellipsoidal binary |

**Result: no planet candidates; one new (uncatalogued) eclipsing binary.**
The v3 pipeline recovers injected transits from ~1100 ppm at periods up to 24 d.

## Find: TIC 233206302 = TYC 4212-412-1 — eclipsing binary with a red giant

![eclipses](results/tic233206302_eclipses.png)

| Parameter | Value |
|---|---|
| Star | T = 8.75, V = 9.68, R = 4.79 R☉, Teff = 4731 K (TIC v8) — red giant; 17 44 18.52 +66 34 54.9 |
| Period | 28.2915 ± 0.0010 d (9 timed eclipses, sectors 58–86, 2022–2024) |
| Min I | BJD_TDB 2460294.7776 ± 0.008 |
| Primary eclipse | 0.83–0.90%, ≈ 25 h, rounded bottom |
| Secondary | ≈ 0.12%, flat bottom, phase ≈ 0.515 (e·cosω ≈ 0.02) |
| Companion | (Rc/R★)² ≈ 0.008 → Rc ≈ 0.4 R☉, probably an M dwarf |
| On target? | yes: depth consistent across sectors; in-eclipse centroid shift 0.2–4 mpix vs ≈ 20 mpix expected if the nearest possible contaminant (TIC 233206297, T = 12.67, 50″) were the source |
| Catalogs | not in VSX (60″), not in the Villanova TESS EB catalog, not a TOI/CTOI |

VSX submission package: [../vsx-tic233206302](../vsx-tic233206302/).

**Lesson:** with a 0.75-day detrend this eclipse looked like 419 ppm (20× too shallow). The detrending window must
be ≥ 3× the transit duration.

## Files
- `src/plot_eb.py` — eclipse plot
- `results/tic233206302_lc_binned.csv` — binned, detrended light curve of TIC 233206302 (eclipses masked from the trend)
- Pipeline: `../01-tess-s56-bright/src/pipeline.js` plus the v2/v3 changes listed above
