# Stage 4 — south continuous viewing zone (TESS-SPOC FFI, sectors 1–69)

**Date:** 2026-11-27 · **Field:** RA 86–94°, Dec −67.3…−65.8° · **Stars:** 502 · **Light curves:** 6,044 (0 errors)

## Method (`src/stage4.js`)

Per star:
1. **BLS** on the best contiguous block of ≤ 6 sectors (years 1, 3 or 5): periods 0.7–40 d, durations 1.5–8 h,
   prewhitening of sinusoidal/EB-like signals, second-signal search.
2. **Single events** in every sector (3–15 h boxes, SNR > 7) with the stage-3 vetoes: ≥ 0.5 d from data gaps,
   dip also present in SAP flux, and not shared with another star within ±0.3 d.

**Injection test:** 4/4 recovered on quiet stars (σ₃₀ₘᵢₙ = 330–660 ppm): P = 19.7 d / 2000 ppm (SDE 25–27)
and P = 11.3 d / 1000 ppm (SDE 20–30), periods correct to 0.002 d.

## BLS results — 6 signals passed all cuts, none is a planet

| TIC | P, d | Depth | Verdict |
|---|---|---|---|
| **389569279** | 5.8288 | 711 ppm | **SPOC TCE, not a TOI. Most likely a blended eclipsing binary** (details below) |
| 41233728 | 1.117 | 2.0% | residual of an eclipsing binary (prewhitened at 1.141 d), R★ = 5.2 R☉ → 79 R⊕ companion |
| 41336928 | 3.317 | 0.57% | eclipsing binary with 7% primary eclipses (residual after prewhitening) |
| 389866447 | 1.845 | 422 ppm | multi-periodic variable (0.94/0.72/1.82/1.38 d); residual of 1.82 d |
| 389868384 | 3.932 | 392 ppm | red giant 7.3 R☉: orbit would be at 1.5 R★, 16 R⊕ companion — not a planet; weak (SDE 9.1) |
| 389868551 | 13.33 | 4230 ppm | R★ = 61 R☉ (AGB/supergiant) — stellar variability |

### TIC 389569279 — a real, stable signal that is probably not a planet

- **All years, 1881 days:** P = 5.82877 d, 91 transits, depth 711 ppm, SNR 55; depth is the same in years 1, 3, 5
  (856 / 820 / 884 ppm); no secondary at phase 0.5 (2 ppm); odd/even 2.1σ.
- **NASA SPOC already saw it**: the TESS-SPOC multi-sector search (s56–s69) DV file lists **TCE_1: P = 11.6567 d,
  depth 811 ppm, duration 6.4 h, MES 9.7** — exactly 2× our period. At 11.66 d a full transit sits at phase 0.5
  (700 ppm), so **5.829 d is the true period**. It was not promoted to TOI.
- **Red flag:** the dip is **V-shaped and ~10–13 h long**. For this star (Teff 7340 K, R = 1.98 R☉, logg 4.07)
  a planet transit at P = 5.83 d must last ≲ 6.5 h.
- **Neighbours (TIC v8):** TIC 389569260, T = 15.4, **R = 3.65 R☉ giant at 46″ (2.2 TESS pixels)**, ≈ 1.5% of the flux.
  A ~5.5% eclipse of that giant would give 800 ppm here, and the expected eclipse duration for a 3.65 R☉ star at
  P = 5.83 d is ≈ 11 h — matching the observed duration.
- **Verdict:** most likely a **background eclipsing binary (TIC 389569260)** diluted into the aperture.
  Centroid shifts (≲ 2 mpix expected) are below TESS FFI sensitivity, so pixel-level PSF photometry would be
  needed to prove it. Not submitted as a CTOI.

## Single events

1,700 vetted dips; 1,388 shared between stars (instrumental). 157 strong (SNR ≥ 10) in 31 stars:
- **deep short eclipses** — eclipsing binaries: 41336928, **41336167** (below), 31409367, 41591173;
- **15-h dips on giants** (R★ = 10–76 R☉) — stellar variability (granulation/oscillations): 16 stars;
- **repeated irregular 15-h dips on dwarfs** — variability or systematics; SAP often disagrees;
- **TIC 389566462** (0.77 R☉, single 15-h, 2648 ppm, far from gaps, SAP consistent): 2-hour light curve shows a slow
  0.7% decline over 2 days, a step and a slow recovery — **stellar variability, not a box-shaped transit**.

## Find: TIC 41336167 = UCAC4 119-010379 — uncatalogued eccentric eclipsing binary

| Parameter | Value |
|---|---|
| Star | T = 11.72, V = 12.21, Teff = 6267 K, R = 2.05 R☉ (TIC v8); RA 92.389306°, Dec −66.270897° (06 09 33.43 −66 16 15.2) |
| Period | **44.65451 ± 0.00019 d** (6 primary + 9 secondary eclipses, 2019–2024) |
| Min I | BJD_TDB 2458501.2408 ± 0.0033 |
| Primary eclipse | ≈ 16% (0.188 mag), ≈ 7.7 h (re-measured 2026-12-05 on 30-min bins, all 19 sectors) |
| Secondary eclipse | ≈ 4.2% (0.046 mag), ≈ 11.8 h, at **phase 0.8004** → strongly eccentric orbit (e·cosω ≈ 0.47) |
| Catalogs | not in VSX (60″), not in the Villanova TESS EB catalog, SIMBAD: plain star `*` with no variability data; not a TOI/CTOI |

VSX package: [../vsx-tic41336167](../vsx-tic41336167/).

## Result

**No planet candidates in 502 south-CVZ stars.** One SPOC TCE re-identified with the correct period and explained
as a probable blend; one new eccentric eclipsing binary.
