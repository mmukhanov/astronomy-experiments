# Stage 1 — BLS transit search in bright TESS targets (sector 56)

**Date:** 2026-11-26 · **Data:** TESS sector 56 (2022), 2-min SPOC PDCSAP light curves · **Compute:** in a browser tab on mast.stsci.edu

## Idea

Do what amateurs with AI tools do: take public TESS light curves, automatically find periodic dips (transits),
reject false positives and cross-match the rest with catalogs.

## Pipeline (`src/pipeline.js`)

1. 400 random targets out of 12,996 two-minute targets in sector 56 (deterministic shuffle, seed = 56).
2. QUALITY-flag cleaning, 10-min bins, 0.75-day running-median detrend.
3. **BLS** (box least squares): periods 0.5–13.9 d, durations 1–6 h, significance as SDE.
4. Cuts: SDE ≥ 9, SNR ≥ 10, ≥ 2 transits, odd/even depths consistent (< 3σ),
   no secondary eclipse or sinusoidal variability (|depth at phase 0.5| < 1/3 of primary), depth < 3%.
5. Cross-match with [ExoFOP](https://exofop.ipac.caltech.edu/tess/): 8,175 TOIs and 4,936 CTOIs.
6. Visual inspection of folded light curves and a check against other sectors.

Everything runs inside a browser tab on the MAST site (same origin = direct API access, nothing to install).

## Results

![sde](results/sde_vs_period.png)

| Stage | Stars |
|---|---|
| Processed | 400 (0 errors) |
| SDE ≥ 9 and SNR ≥ 10 | 40 |
| + shape, odd/even, depth | 29 |
| + no secondary / variability | **10** |

| TIC | Period, d | Depth, ppm | Verdict |
|---|---|---|---|
| 269701147 | 8.876 | 1011 | **HD 191939 b — confirmed planet** (TOI-1339.01) |
| 405932063 | 5.508 | 6253 | TOI-5281.01, planet candidate (PC) |
| 239541449, 331034236, 441732151 | 1.93 / 3.42 / 2.10 | — | known false-positive TOIs |
| 359497418 | 6.330 | 15840 | eclipsing binary: secondary eclipse ~2800 ppm |
| 468792279 | 3.780 | 18295 | eclipsing binary: alternating 2% and 10–16% eclipses, eccentric orbit |
| 356822358 | 1.717 | 1617 | stellar variability, not a transit |
| 199974508 | 1.065 | 1645 | noise |
| 44276538 | 13.88 | 7788 | M dwarf, 2 dips → ~2.5 R⊕. **Rejected:** no dip > 4000 ppm in sector 83 for any phase at P = 13.86–13.90 d (99% phase coverage, expected SNR ~7) |

**No new planet candidates.**

### Sensitivity check

The sample contains 10 known TOIs with periods in the search range. The correct period was recovered for 6
(HD 191939 b, TOI-5281, -1353, -1505, -1555, -5962). Missed: shallow ones (< 700 ppm: TOI-1748, -1761,
-5968.02) and TOI-5376 (2670 ppm, cause not investigated). Completeness ~60%, 0% below 700 ppm.

## Limitations

- 2-min targets are bright stars already searched by the SPOC and QLP pipelines; little chance of new finds here.
- One sector = 27 days: periods > ~13 d give ≤ 2 transits.
- The 0.75-day detrend suppresses long transits (> 6 h) and underestimates depth by 10–30% (fixed in stage 2).
- No pixel-level centroid or contamination checks (the main source of TESS false positives).

## Files

- `src/pipeline.js` — the whole pipeline (FITS reader, detrend, BLS, vetting, batch runner)
- `src/plot.py` — plot
- `results/bls_s56_400.csv` — best BLS peak for each of the 400 stars (TIC, period, SDE, SNR)
