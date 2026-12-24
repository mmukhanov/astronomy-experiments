# Stage 6 — Gaia DR4 photometric transit candidates tested on TESS

**Date:** 2026-12-05 · **Input:** Gaia DR4 `vari_planetary_transit` (1,007 candidates, released 2026-12-02),
83 marked `REJECTED` by Gaia dropped → **920 tested** · **TESS data:** SPOC 2-min, TESS-SPOC and QLP FFI light curves
(up to the 4 latest sectors per star).

## Method (`src/stage6.js`, runs in a browser tab on mast.stsci.edu)

Per candidate: nearest TIC star within 3.6″ → light curves (one per sector, preference SPOC > TESS-SPOC > QLP) →
10-min bins, running-median detrend with window max(1 d, 4 × Gaia duration) →
1. **box search at the Gaia period** (±0.3 %, durations 0.7/1.0/1.4 × Gaia duration) → depth, SNR, number of transits,
   odd/even difference, secondary eclipse at phase 0.5;
2. **free BLS** (0.3–20 d) on the longest contiguous block, to see whether the strongest signal is the Gaia period.

Classes: *transit* = SNR ≥ 10, ≥ 3 transits, odd/even < 3σ, no significant secondary, depth < 5 %;
*EB-like* = detected but fails one of those; *weak* = SNR 7–10; *not seen* = SNR < 7.

Data transfer between the Gaia, MAST, ExoFOP, Exoplanet Archive and VSX sites (no CORS between them) was done through
`window.name` of a browser tab that navigates from one site to the next, plus `localStorage` between two MAST tabs.

## Results

| Class | TOI | CTOI | not a TOI/CTOI | total |
|---|---|---|---|---|
| transit (planet-like in TESS) | 200 | 3 | **31** | 234 |
| EB-like | 177 | 6 | 71 | 254 |
| weak | 64 | 1 | 26 | 91 |
| not seen in TESS | 57 | 0 | 176 | 233 |
| no TESS light curve / too few points | | | | 108 |

- **TESS confirms 234 of the Gaia candidates as transit-like and 254 as eclipsing-binary-like.**
- 200 of the 234 transit-like ones are already TOIs (the TOI list was downloaded from ExoFOP on 2026-12-05).
- **31 transit-like signals are not TOIs or CTOIs**, none is a known planet (NASA Exoplanet Archive `pscomppars`,
  match radius 11″). All 31 are Gaia's own candidates (`Gaia-TROI-…`), so the signal is not new — what is new is the
  **independent TESS detection at the Gaia period** and the vetting below.
- VSX (15″): TIC 93622019 is listed as `EP` with P = 2.83166 d, but TESS shows the transit at the Gaia period 2.12391 d
  (SNR 125); TIC 41203815 and 323979120 are Gaia DR3 δ Sct/γ Dor variables; TIC 78685651 is a Gaia DR3 `VAR`.

### The 31 non-TOI transit-like signals

Rp from TESS depth and TIC radius (no dilution correction). "max dur" = central-transit duration for a circular orbit
with M★ ≈ R★. Flags: *size>2RJ* (> 22 R⊕, likely stellar), *secondary* (≥ 3σ at phase 0.5), *odd/even* (≥ 2.5σ),
*too long* (> 1.3 × max dur), *low SNR* (< 15).

| TIC | Gaia ID | Tmag | R★ | Teff | P (d) | T0 (BTJD) | dur (h) | max dur (h) | depth (ppm) | Rp (R⊕) | SNR | n tr | odd/even σ | sec (ppm, σ) | TESS data | flags |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 242036513 | Gaia-TROI-01309 | 11.46 | 1.57 | 6137 | 0.64019 | 3803.3807 | 1.3 | 2.4 | 990 | 5.4 | 11.2 | 37 | 0.6 | 97, 1.1 | Q92 | low SNR |
| 67326516 | Gaia-TROI-01252 | 11.49 | 1.71 | 6595 | 3.15695 | 3043.2207 | 4.0 | 4.2 | 4094 | 11.9 | 68.9 | 27 | 2.5 | −44, −0.8 | Q64 Q99 Q100 Q101 | odd/even |
| **445282089** | Gaia-TROI-00847 | 11.88 | 2.26 | 6281 | 4.15703 | 1769.2531 | 5.7 | 5.8 | 3705 | 15.0 | 44 | 20 | 1.7 | 105, 1.1 | Q17 Q18 Q58 Q85 | — |
| **190943559** | Gaia-TROI-01193 | 12.25 | 1.59 | 8184 | 6.32657 | 1519.4585 | 3.7 | 5.0 | 10288 | 17.6 | 76.5 | 15 | 0.1 | 161, 1.2 | Q8 Q9 Q62 Q89 | — |
| **86898565** | Gaia-TROI-01033 | 12.05 | 1.70 | 5885 | 6.52539 | 2505.3076 | 4.3 | 5.3 | 6069 | 14.5 | 47.3 | 11 | 1.0 | 59, 0.6 | T44 T45 Q71 Q72 | — |
| **93622019** | Gaia-TROI-00026 | 12.20 | 1.36 | 6502 | 2.12391 | 3041.3010 | 2.7 | 3.2 | 9699 | 14.6 | 125 | 42 | 1.6 | 18, 0.2 | Q64 Q90 Q99 Q100 | — |
| **117516791** | Gaia-TROI-01288 | 12.26 | 1.60 | 6444 | 2.01467 | 1326.2526 | 0.7 | 3.5 | 2463 | 8.7 | 20.5 | 44 | 0.3 | 171, 1.5 | T1 S28 S68 Q95 | — (short: grazing?) |
| 107288077 | Gaia-TROI-01266 | 12.23 | 0.86 | 5170 | 22.94972 | 1608.7947 | 14.2 | 5.1 | 1471 | 3.6 | 10 | 3 | 0.5 | −264, −2.7 | Q11 T37 Q64 Q102 | too long, low SNR |
| **210523180** | Gaia-TROI-01239 | 12.44 | 1.62 | 7952 | 4.27322 | 4047.1819 | 3.0 | 4.5 | 4531 | 11.9 | 40.3 | 20 | 1.5 | 7, 0.1 | Q99 Q100 Q101 Q102 | — |
| **106734003** | Gaia-TROI-01147 | 12.47 | 1.17 | 5968 | 8.14365 | 3017.6757 | 4.0 | 4.5 | 5219 | 9.2 | 40.8 | 11 | 0.1 | 21, 0.2 | Q63 Q90 Q99 Q100 | — |
| 343804430 | Gaia-TROI-01236 | 12.51 | 1.35 | 6327 | 1.74276 | 3830.9587 | 2.8 | 3.0 | 10211 | 14.9 | 75.4 | 49 | 2.9 | 436, 3.2 | Q93 Q100 Q102 Q103 | secondary, odd/even |
| 379582440 | Gaia-TROI-01066 | 12.44 | 1.34 | 6409 | 2.75039 | 3482.0836 | 3.0 | 3.4 | 7583 | 12.8 | 12.6 | 6 | 0.3 | 681, 1.2 | Q80 | low SNR |
| 263104481 | Gaia-TROI-00905 | 12.61 | 1.45 | 6514 | 5.43291 | 1689.1217 | 3.1 | 4.5 | 20541 | 22.7 | 59.6 | 16 | 0.5 | 996, 2.9 | Q14 Q41 Q54 Q81 | size>2RJ |
| 285060655 | Gaia-TROI-01093 | 12.37 | 0.85 | 4144 | 2.53730 | 2745.1833 | 3.0 | 2.5 | 3772 | 5.7 | 25.8 | 26 | 1.4 | 523, 3.2 | T53 Q79 Q80 | secondary |
| 381019928 | Gaia-TROI-00953 | 12.66 | 1.82 | 6185 | 3.03026 | 2798.4946 | 3.8 | 4.3 | 20109 | 28.2 | 86.8 | 29 | 2.5 | 1846, 8.2 | Q55 Q75 Q81 Q82 | size>2RJ, secondary, odd/even |
| **73164353** | Gaia-TROI-01081 | 12.68 | 1.84 | 5897 | 4.82045 | 2010.8926 | 3.5 | 5.1 | 9264 | 19.3 | 32.9 | 18 | 1.3 | 316, 1.1 | Q26 Q40 Q53 Q80 | — |
| **78685651** | Gaia-TROI-01001 | 13.23 | 1.56 | 7794 | 9.69284 | 1477.8816 | 4.2 | 5.7 | 16470 | 21.8 | 41.3 | 7 | 0.4 | −58, −0.2 | Q6 Q7 Q33 Q87 | — (near 2 RJ) |
| 41203815 | Gaia-TROI-00948 | 13.05 | 1.16 | 6201 | 11.84106 | 2806.9438 | 3.7 | 5.0 | 17491 | 16.7 | 22.6 | 8 | 2.5 | 1401, 1.9 | Q55 Q74 Q75 Q81 | odd/even |
| 121817518 | Gaia-TROI-00835 | 12.65 | 0.68 | 4129 | 7.81481 | 2914.3657 | 4.6 | 3.1 | 6126 | 5.8 | 10.1 | 7 | 2.0 | 847, 1.5 | Q59 Q73 Q86 | too long, low SNR |
| 105805558 | Gaia-TROI-01158 | 13.07 | 1.62 | 6185 | 0.98118 | 3014.7525 | 1.4 | 2.8 | 15890 | 22.3 | 90.9 | 86 | 1.4 | −547, −3.2 | Q63 Q90 Q99 Q100 | size>2RJ |
| **107768284** | Gaia-TROI-01050 | 12.94 | 1.75 | 5714 | 2.10790 | 3803.7613 | 3.2 | 3.8 | 6206 | 15.0 | 15.3 | 10 | 0.6 | 484, 1.2 | Q92 | — |
| 56786749 | Gaia-TROI-01198 | 13.03 | 1.82 | 6132 | 3.08724 | 2965.1959 | 3.4 | 4.4 | 3425 | 11.6 | 12.8 | 33 | 0.8 | −520, −1.8 | Q61 Q62 Q88 Q89 | low SNR |
| **146812393** | Gaia-TROI-01146 | 13.04 | 1.30 | 5925 | 9.70412 | 2288.0691 | 2.8 | 5.1 | 19842 | 20.0 | 69.1 | 8 | 1.1 | 448, 1.7 | Q36 Q90 Q99 Q100 | — |
| 403627607 | Gaia-TROI-01017 | 13.05 | 1.37 | 5840 | 0.51376 | 1492.1978 | 0.7 | 2.1 | 8440 | 13.7 | 33.6 | 127 | 2.8 | 685, 2.7 | Q7 Q34 Q87 | odd/even |
| 323979120 | Gaia-TROI-01116 | 13.35 | 1.49 | 6530 | 2.12533 | 2362.7867 | 1.5 | 3.4 | 12261 | 18.0 | 46.7 | 46 | 0.8 | 808, 3.0 | Q39 Q65 Q66 Q93 | secondary |
| 186621049 | Gaia-TROI-00834 | 13.36 | 1.64 | 6106 | 2.18542 | 1792.1615 | 3.4 | 3.6 | 29605 | 30.8 | 17.6 | 29 | 0.1 | 3239, 1.8 | Q18 Q58 Q85 | size>2RJ |
| **339045240** | Gaia-TROI-01072 | 13.08 | 1.46 | 6036 | 3.43698 | 1684.5394 | 3.3 | 3.9 | 7756 | 14.0 | 25.3 | 27 | 0.5 | −264, −0.8 | Q14 Q40 Q54 Q81 | — |
| 466131082 | Gaia-TROI-01279 | 13.42 | 1.18 | 5976 | 3.00121 | 4102.2670 | 2.3 | 3.2 | 10811 | 13.4 | 63.9 | 28 | 2.5 | 801, 4.7 | Q101 Q102 Q103 Q104 | secondary, odd/even |
| **54788537** | Gaia-TROI-00862 | 13.36 | 1.49 | 6578 | 2.71234 | 1794.5312 | 2.8 | 3.7 | 9423 | 15.8 | 17.8 | 32 | 0.7 | 595, 1.2 | Q18 Q24 Q25 Q85 | — |
| **114150604** | Gaia-TROI-01067 | 13.37 | 1.54 | 6301 | 1.13280 | 2770.7537 | 2.8 | 2.8 | 10211 | 16.9 | 22.1 | 30 | 0.5 | 650, 1.5 | Q54 Q81 | — |
| **388560514** | Gaia-TROI-00943 | 13.39 | 1.00 | 5394 | 2.75563 | 1741.6572 | 2.2 | 2.8 | 10507 | 11.2 | 18.9 | 23 | 0.6 | −85, −0.1 | Q16 Q17 Q24 | — |

TESS data codes: S = SPOC 2-min, T = TESS-SPOC FFI, Q = QLP FFI, number = sector.

**Shortlist (no flags, bold above): 15 hot-Jupiter-size signals (9–22 R⊕, P = 1.1–9.7 d)** confirmed in TESS at the
Gaia period and not yet TOIs. Sizes of 9–20 R⊕ fit giant planets, but brown dwarfs and low-mass stars have the same
size, and a diluted background eclipsing binary can mimic them — so these are **planet-candidate signals, not planets**.

## Follow-up of the 15 shortlisted signals (2026-12-06)

Code: `src/followup.js` (`fold6`, `neighbours6`, `multiPix`), plots: `src/plot_folds.py` →
[plots/shortlist15_zoom.png](plots/shortlist15_zoom.png) (transit, with trapezoid fit) and
[plots/shortlist15_full.png](plots/shortlist15_full.png) (whole orbit; no secondary at phase 0.5 above ~0.5 ppt in any).
Fold data: `results/folds15.txt`.

- **Shape:** trapezoid fit of the fold over the last 4 sectors (outliers > 10 MAD removed). Ingress fraction f = 0 for a box,
  0.5 for a V; a central planet transit has f close to Rp/R*.
- **Dilution:** TIC stars within 42" (2 pixels), weighted by a 1-pixel Gaussian PSF; for each one the eclipse depth it would
  need to produce the observed dip. A neighbour that needs > 100 % is impossible.
- **Centroid:** difference images (TESScut 11x11) in up to 6 sectors, centroid of the lost light converted to sky offsets;
  sectors with SNR >= 3 whose peak lies within 60" (beyond that the peak is another star and the target signal is not
  detected) are averaged with weights SNR^2. One TESS pixel = 21"; sigma ~ 21"/SNR.

| TIC | T | TIC contam. | fold depth (ppm) | Rp (R⊕) | T14 (h) / max | ingress frac. | centroid offset (")  | neighbour that needs the shallowest eclipse to mimic it | verdict |
|---|---|---|---|---|---|---|---|---|---|
| 190943559 | 12.25 | 0.272 | 11171 | 18.3 | 4.88 / 5.0 | 0.13 | 2.0 +- 1.2 (S62) | T=13.64 at 23.8" (needs 9 %) - excluded | **passes** |
| 146812393 | 13.04 | - | 21069 | 20.6 | 4.27 / 5.1 | 0.20 | ~2 +- 1.3 (S9, S36, S90, S100) | T=14.75 at 11.7" (needs 15 %) - excluded | **passes** (1.8 RJ: low-mass star possible) |
| 106734003 | 12.47 | 0.037 | 6581 | 10.4 | 5.42 / 4.5 | 0.28 | ~5 +- 2.8 (S99, S100) | T=15.96 at 28.8" (needs 44 %) - excluded | passes pixel test; V-ish (f = 0.28) and 20 % longer than central-transit maximum: grazing or larger star |
| 445282089 | 11.88 | 0.512 | 5042 | 17.5 | 6.4 / 5.8 | 0.17 | 6-9 +- 3.9 (S58, S85) | T=13.30 at 15.8" (needs 3.5 %) - not excluded | neighbour possible |
| 86898565 | 12.05 | 0.355 | 7211 | 15.7 | 6.11 / 5.3 | 0.24 | 6-15 +- 4 (S44, S71) | T=16.54 at 5.9" (needs 51 %), T=14.62 at 22.4" (needs 15 %) - not excluded | neighbour possible |
| 210523180 | 12.44 | 0.457 | 5318 | 12.9 | 3.24 / 4.5 | 0.13 | 10 +- 2.9 (S101) | T=16.17 at 18.4" (needs 33 %) - centroid 3.4 sigma off target | **suspicious** |
| 339045240 | 13.08 | - | 9498 | 15.5 | 3.62 / 3.9 | 0.18 | 9 +- 5 (S81) | T=15.28 at 18.5" (needs 15 %) - not excluded | inconclusive |
| 93622019 | 12.20 | 0.187 | 11154 | 15.7 | 3.23 / 3.2 | 0.20 | not detected (peak on a star ~100" away) | T=13.55 at 40.7" (needs 29 %) | inconclusive |
| 73164353 | 12.68 | 0.341 | 10531 | 20.6 | 4.93 / 5.1 | 0.10 | not detected | T=14.09 at 25" (needs 11 %) | inconclusive |
| 107768284 | 12.94 | 0.173 | 7808 | 16.9 | 4.07 / 3.8 | 0.17 | not detected | T=13.92 at 30.9" (needs 8 %) | inconclusive |
| 54788537 | 13.36 | - | 11600 | 17.5 | 4.14 / 3.7 | 0.26 | not detected | T=13.39 at 19.6" (needs 3.5 %) | inconclusive, neighbour possible |
| 114150604 | 13.37 | - | 14010 | 19.9 | 2.78 / 2.8 | 0.15 | not detected | T=15.92 at 4.2" (needs 24 %) | inconclusive |
| 388560514 | 13.39 | - | 11957 | 11.9 | 2.53 / 2.8 | 0.12 | not detected | T=15.02 at 20" (needs 14 %) | inconclusive |
| 78685651 | 13.23 | - | 27634 | 28.3 | 4.22 / 5.7 | 0.38 | ~2 +- 0.7 (S7, S33) | - | **on target but V-shaped, Rp > 2 RJ: eclipsing binary** |
| 117516791 | 12.26 | 0.002 | 2084 | 8.0 | 2.09 / 3.5 | 0.10 | - | - | **not recovered** in a fold of 4 sectors: dropped |

**Result:** 3 signals pass shape, dilution and centroid tests: **TIC 190943559** (18 R⊕, P = 6.33 d) and **TIC 146812393**
(21 R⊕ = 1.8 RJ, P = 9.70 d) cleanly; **TIC 106734003** (10 R⊕, P = 8.14 d) is on target but grazing or the star is larger
than TIC says. TIC 78685651 is an eclipsing binary on the target. TIC 117516791 is not recovered. TIC 210523180 has its
lost light 10" off the target (3.4 sigma). The other 9 are too faint (T = 12.7-13.4) for a single-sector difference image:
undecided. Sizes of 15-21 R⊕ remain consistent with brown dwarfs and low-mass stars; only radial velocities can tell.
The derived radii use TIC stellar radii and fold depths corrected for crowding by the pipelines.

## Not done yet (needed before submitting CTOIs)

1. ~~Neighbour/dilution check and centroid test~~ — done 2026-12-06 (above).
2. ~~Phase-folded plots~~ — done (above).
3. ~~Submit as CTOIs~~ — not possible: ExoFOP accepts community candidates only after peer-reviewed publication
   (checked 2026-12-05, see [../SUBMIT.md](../SUBMIT.md)).

## Update 2026-12-16: Gaia DR4 epoch radial velocities

- **TIC 146812393 (Gaia-TROI-01146): eclipsing low-mass star, not a planet.** 50 valid Gaia RVS epochs; blind RV
  periodogram peak at 9.709 d (= TESS period), RV curve in phase with the transits, K = 11.7 ± 1.4 km/s →
  M2 = 0.135 ± 0.017 M☉ (M1 ≈ 1.1 M☉), a late M dwarf of ~1.8 R_J.
- **TIC 190943559 (Gaia-TROI-01193): still open.** 39 epochs with 21 km/s median errors give K < 15 km/s (3σ),
  M2 < 0.21 M☉; planet, brown dwarf and very low-mass star all remain possible.

Data: Gaia archive DataLink, `RETRIEVAL_TYPE=EPOCH_PARAMETERS_RVS_SINGLE`.

## Update 2026-12-17: Gaia epoch RVs for all 31 non-TOI transit-like signals

Gaia DR4 epoch RVs (DataLink `EPOCH_PARAMETERS_RVS_SINGLE`, batches of up to 10 sources come back as a zip) for
the 31 signals above. Fit: RV = γ − K sin(2π(t − T0)/P) at the Gaia transit period and epoch (circular, phase
fixed); valid epochs only, 5×MAD clipping. Also the free-phase amplitude at 2P (an eclipsing binary with equal
eclipses at twice the period would show there) and, for the interesting cases, a blind RV periodogram (0.5-30 d).
M2 from the mass function with the FLAME (else GSP-Phot) mass of the star, sin i = 1.

**Stellar companions (K detected at the transit period and phase):**

| Candidate | TIC | P (d) | K (km/s) | Δχ² | M2 |
|---|---|---|---|---|---|
| TROI-00953 | 381019928 | 3.030 | 25.0 ± 2.1 | 138 | 0.23 M☉ |
| TROI-01081 | 73164353 | 4.820 | 15.5 ± 1.6 | 97 | 0.16 M☉ (was in the shortlist of 15) |
| TROI-00905 | 263104481 | 5.433 | 16.9 ± 2.0 | 72 | 0.17 M☉ |
| TROI-01146 | 146812393 | 9.704 | 11.9 ± 1.4 | 70 | 0.13 M☉ (shortlist) |
| TROI-00948 | 41203815 | 11.843 | 10.7 ± 2.0 | 28 | 0.13 M☉ |

TROI-01017 (TIC 403627607) has K = 20 ± 1.7 km/s at **2P** → eclipsing binary at twice the Gaia period (TESS had
already flagged odd/even). TROI-01198 shows 6.4 ± 1.5 km/s at 2P (4σ): probably the same.

**TROI-01288 (TIC 117516791, shortlist):** K = 5.7 ± 0.8 km/s at the 2.01 d transit period looked like a transiting
brown dwarf (≈ 42 M_J), but the blind periodogram is dominated by a much stronger signal at **9.729 d** (Δχ² = 718);
the 2.01 d term is not special (20 % of trial periods do as well). The star has a massive companion at 9.73 d, and
the 2.01 d dip (not recovered in TESS follow-up) is probably on another star. Not a planet or brown dwarf claim.

**3σ upper limits (no RV signal), M2 < … M_J:** TROI-01309 < 9, 01093 < 17 (TESS secondary flag), 01252 < 21,
00026 (TIC 93622019) < 23, 00847 (TIC 445282089) < 25, 00835 < 26, 01266 < 29, 01033 (TIC 86898565) < 30,
01066 < 31, 01147 (TIC 106734003) < 34; the rest are less constraining (≥ 38 M_J) because of faint or hot stars.
TROI-01309 is the only one where the RVs alone exclude a brown dwarf, but its TESS signal is weak (SNR 11, 990 ppm).

So the RVs remove 2 of the 15 shortlisted signals (01081, 01146) and limit 5 more (00026, 00847, 01033, 01147,
plus 01239 < 43) to brown-dwarf mass or below; none is confirmed as a planet, and blends are not excluded by RVs.

## Update 2026-12-24: epoch RVs for the remaining Gaia transit candidates

Same RV method for the other 353 Gaia DR4 photometric transit candidates with ≥ 15 RVS transits (not `REJECTED`,
no `known_system`); 251 have ≥ 10 valid epochs.

- **11 show an RV signal at the transit period** (K > 4σ, Δχ² > 25). Four imply stellar masses (TROI-01190,
  01211, 00995, 00985: 0.1-0.7 M☉). Seven fall in the brown-dwarf range (23-55 M_J: TROI-01249, 01159, 00922,
  01151, 01284, 01251, 01184), but in every one a blind RV periodogram peaks at another period (e.g. 01284: 7.46 d,
  Δχ² ≈ 6,000) and the transit period is not special (16-73 % of trial periods fit as well). These stars are RV
  variable for other reasons (wide binaries, broad-lined or active stars): **no transiting brown dwarf claimed**.
- **22 show a signal at twice the period**: eclipsing binaries with equal eclipses.
- **33 have 3σ limits M2 ≤ 13 M_J**, 25 of them at P < 1 d (where contact binaries with blended lines can also
  hide their RV signal). Only one is a TOI: TROI-00002 = TOI-6072.01 (known planet), RV limit < 4 M_J, consistent.
- TESS check of the six with P > 2 d (TROI-01292, 00969, 00876, 00984, 00892, 01042; Gaia depths 0.6-1 %): **none
  is seen in TESS** at the Gaia period (box S/N 4-6, depths 200-600 ppm; 00969 reaches S/N 10 but with a 5σ odd/even
  difference). A 0.6-1 % transit would be obvious in these light curves, so these Gaia signals are probably
  spurious; TROI-00876 (P = 16.6 d) has only one TESS sector and stays open.

Net result of backlog item #13: Gaia epoch RVs are good at removing stellar companions and catching eclipsing
binaries, but at G = 12-14 (errors 2-10 km/s) they cannot confirm planets, and no new planet or brown dwarf came out.
