# Stage 12 — radii of the M-dwarf companions from the TESS primary-eclipse shape

**Started:** 2026-12-07 · **Status (2026-12-07): first pass done — radii for 4 well-constrained systems, 3 more with
grazing geometry; no error bars yet.**

## Idea

In 14 of our eclipsing binaries (stage 7) the Gaia DR4 mass of the companion is below 0.3 M☉ (an M dwarf). Its primary
eclipse is then a "transit" of the M dwarf over the brighter star. The shape of that eclipse gives the radius ratio
k = R2/R1, the impact parameter b and a/R1; with a from Kepler's law and the Gaia masses this gives R1 and R2 in solar
radii. M-dwarf radii at known mass are a standing test of stellar models.

## Method (browser, MAST light curves)

- Every fully covered primary eclipse in the TESS light curves (SPOC or QLP, 10-min bins), ±1.5 durations, divided by a
  straight line fitted outside the eclipse.
- Model: limb-darkened disk (quadratic, u1 = 0.4, u2 = 0.25, fixed), occulted by a dark disk of radius k on a straight
  path with impact parameter b and speed set by a/R1 (circular-equivalent), averaged over the 10-min bin; one common shift
  of the TESS ephemeris. Fit by Nelder-Mead from 3 starting b; then a profile in b (k, a/R1 refitted at fixed b) to see
  whether b is constrained.
- a/R1 converted for the eccentric orbit with the Gaia e and ω: (a/R1) = (a/R1)_fit · √(1−e²)/(1+e sin ω).
- R1 = a/(a/R1), R2 = k·R1, a from P and the Gaia m1 + m2.
- Assumed: no light from other stars in the aperture (extra light would make k too small), companion dark (the M dwarf
  adds < 1 % of the light in the TESS band for these mass ratios), limb darkening fixed.

## Results

b constrained (profile Δχ² > 25 outside the quoted b):

| TIC | P (d) | m1, m2 (Gaia, M☉) | b | k | R1 (R☉) | **R2 (R☉)** | eclipses (sectors) |
|---|---|---|---|---|---|---|---|
| 158920864 | 100.3 | 0.92, 0.19 | 0.26 | 0.245 | 0.96 | **0.235** | 2 (S26, S40) |
| 276915851 | 60.7 | 0.69, 0.24 | 0.30 | 0.403 | 0.67 | **0.270** | 4 (S16-S83, QLP) |
| 452577132 | 61.6 | 0.99, 0.30 | 0.50 | 0.320 | 0.91 | **0.292** | 2 (S11, S65) |
| 305762557 | 39.5 | 0.79, 0.14 | 0.70 | 0.227 | 0.77 | **0.174** | 5 (S12-S101) |

Grazing or near-grazing (b ≥ 0.8; k and R2 depend on b, so values are only indicative): TIC 150710295 (R2 ≈ 0.31 R☉ at
b = 0.8, m2 = 0.26), 150317838 (≈ 0.16 R☉, m2 = 0.27), 286129396 (≈ 0.20 R☉, m2 = 0.22). The other 6 are grazing with
b not constrained, and TIC 71093196 did not fit (QLP light curves of poor quality).

Checks: the R1 values (0.67-0.96 R☉) agree with main-sequence stars of the Gaia masses (0.74-0.99 R☉ from R ≈ M^0.8),
and the R2 values (0.17-0.29 R☉ for 0.14-0.30 M☉) lie where M dwarfs of these masses are expected (R ≈ M). Nothing
unusual so far.

## Not done

- Error bars: need the Gaia mass, e and ω errors propagated plus an MCMC over k, b, a/R1 and limb darkening.
- Contamination check per aperture (SPOC CROWDSAP / QLP), secondary eclipse in the fit (gives the surface-brightness ratio).
- Radial velocities of the primary would give the masses independently of Gaia.
