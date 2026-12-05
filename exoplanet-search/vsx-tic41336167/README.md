# VSX submission package — UCAC4 119-010379 (TIC 41336167)

Eccentric detached eclipsing binary discovered in TESS-SPOC FFI data (see [../04-tess-south-cvz](../04-tess-south-cvz/)).

**Novelty check:** not in VSX (60″ cone, 2026-11-27); not in the Villanova TESS EB catalog; SIMBAD (Harvard mirror,
2026-12-05) lists it as a plain star with no variability; not a TOI/CTOI; Gaia DR4 (2026-12-02) has no orbit and no
eclipsing-binary classification for it (only a generic `VARIABLE` flag) — see [../05-gaia-dr4-crosscheck](../05-gaia-dr4-crosscheck/).

## Values for the VSX "New Star" form

| Field | Value |
|---|---|
| Name | **UCAC4 119-010379** (oldest catalog designation in SIMBAD; SIMBAD main ID) |
| Cross-IDs | TIC 41336167; Gaia DR3 5284196399990043648; 2MASS J06093343-6616153; WISEA J060933.42-661615.0; GALAH 170220002101381 |
| Position (J2000) | **06 09 33.43 −66 16 15.2** (Gaia, as in SIMBAD) |
| Constellation | Dorado |
| Variability type | **EA** |
| Max magnitude | **12.16 V** (APASS, out of eclipse) |
| Min magnitude | primary eclipse amplitude **0.188 mag in TESS band** (secondary 0.046 mag) |
| Period | **44.65451 ± 0.00019 d** |
| Epoch (Min I) | **HJD 2458501.2400 ± 0.0033** (= BJD_TDB 2458501.2408) |
| Eclipse duration | primary D ≈ 0.0072 P (≈ 7.7 h); secondary ≈ 0.011 P (≈ 11.8 h) |
| Secondary minimum | phase **0.8004** (strongly eccentric orbit, e·cosω ≈ 0.47) |
| Spectral type | — (TIC v8: Teff 6267 K, R = 2.05 R☉; F-type) |
| Discoverer | your name / your VSX username |
| Data source | TESS (TESS-SPOC FFI light curves, Caldwell et al. 2020, RNAAS 4, 201), 19 sectors 2018–2023 |

### Remarks (paste into the form)

> Detached eccentric eclipsing binary discovered in TESS-SPOC FFI PDCSAP light curves (19 sectors between 2018 and
> 2023: 1, 3, 4, 6, 7, 10, 11, 13, 27, 28, 30, 31, 33, 34, 37, 38, 62, 68, 69). 6 primary and 9 secondary eclipses
> timed; P = 44.65451 +/- 0.00019 d. Primary eclipse 0.188 mag deep in TESS band, duration ~7.7 h; secondary 0.046 mag,
> ~11.8 h, at phase 0.8004 (e cos(omega) ~ 0.47; different eclipse durations also show the eccentric orbit).
> TIC v8: Teff 6267 K, R = 2.05 Rsun, Tmag 11.72. Gaia DR3 parallax 1.461 mas. Not flagged as eclipsing binary in
> Gaia DR4 (2026). Magnitudes in TESS band are relative to the out-of-eclipse level; V amplitude not measured.

## Files to attach

1. `tic41336167_lightcurve.png` — time vs magnitude, sectors 6–7 (one secondary and one primary eclipse)
2. `tic41336167_phase.png` — phased light curve (median of 19 sectors)

## Step by step

Same as for BD+66 1046 — see [../vsx-tic233206302](../vsx-tic233206302/README.md#step-by-step). One AAVSO account covers both.

## Reproduce

`python make_plots.py` (numpy, matplotlib). Data: `lc_s6_s7.csv` (BTJD, Δmag; 4-h bins out of eclipse, 30-min bins in
eclipse) and `phase_binned.csv` (phase, median Δmag in 0.0006-phase bins), both from TESS-SPOC PDCSAP with a 2-day
running-median detrend that masks the eclipses.
