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

## Not done yet (needed before submitting CTOIs)

1. Neighbour/dilution check (TIC stars within 2 TESS pixels) and centroid test on the SPOC/TESS-SPOC data.
2. Phase-folded plots of every shortlisted signal (shape: U vs V).
3. ~~Submit as CTOIs~~ — not possible: ExoFOP accepts community candidates only after peer-reviewed publication
   (checked 2026-12-05, see [../SUBMIT.md](../SUBMIT.md)).
