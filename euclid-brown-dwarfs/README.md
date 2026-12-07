# Euclid DR1 — nearby brown dwarf candidates

**Started:** 2026-12-07 · **Status (2026-12-07): first pass — 2 T-dwarf candidates and 1 L/T candidate with significant
proper motion, not in SIMBAD nor in UltracoolSheet v2.1 (July 2025); later papers not checked; 99 of 274 colour candidates not yet matched to CatWISE.**

## Idea

Euclid DR1-Foundation (public since November 2026, ~1,900 deg²) has deep VIS (I_E) and NISP (Y, J, H) photometry.
Brown dwarfs are extremely red in I_E − J and invisible to Gaia; their proper motion (from CatWISE2020) separates them
from distant red galaxies and quasars.

## Selection (ESA Euclid archive TAP, `dr1.mer_catalogue_wide_survey`, 2026-12-07)

- J < 20 (AB, `flux_j_templfit`), point-like (`point_like_prob` ≥ 0.8), not spurious, all of VIS/Y/J/H measured:
  I_E − J > 3.5 → 20,309 sources. Note: NaN fluxes pass `>` comparisons in this archive, so every flux needs an explicit
  upper bound (`BETWEEN 0.0 AND 1000000.0`).
- `det_quality_flag` = 0, no Gaia counterpart (bright stars have saturated VIS PSF fluxes and fake red colours),
  −0.8 < J − H < 1.2, −0.3 < Y − J < 1.8, VIS S/N > 5 → **1,635**; with I_E − J > 4.5 → **274**.
- CatWISE2020 (IRSA TAP) within 3″: done for 175 of 274 (the service stopped answering): 163 matched, 17 with
  W1 − W2 > 0.4, 8 with proper motion > 3σ.
- SIMBAD (CfA mirror) within 40″.

**Positive control:** 2MASS J02004709−5105206 (known L7 brown dwarf) is recovered: I_E − J = 4.55, W1 − W2 = 0.53,
proper motion 214 mas/yr at 36σ.

## Candidates (not in SIMBAD within 40″)

| CatWISE2020 | I_E | J | J − H (AB) | W1 | W1 − W2 | μ (mas/yr) | Likely |
|---|---|---|---|---|---|---|---|
| J040459.91−643251.1 | 23.40 | 18.67 | −0.05 | 16.45 | 1.38 | 166 (7.4σ) | T dwarf (W1 − W2 typical of ~T5) |
| J030809.75−605121.5 | 22.78 | 17.94 | 0.08 | 15.44 | 1.01 | 210 (16σ) | early/mid T dwarf |
| J180322.70+712556.2 | 25.42 | 19.87 | 0.03 | 17.58 | 0.55 | 460 (7.6σ) | L/T transition |
| J173023.41+623157.5 | 25.60 | 19.71 | 0.16 | 17.30 | 0.34 | 234 (3.7σ) | L dwarf? (weaker) |
| J171259.42+595059.1 | 24.49 | 19.80 | 0.12 | 17.68 | 0.24 | 302 (3.7σ) | L dwarf? (weaker) |

Spectral types are guesses from W1 − W2 only; confirming them needs a near-infrared spectrum (Euclid NISP spectra in DR1
may exist for some — not checked). Checked 2026-12-07: none of the five is in **UltracoolSheet v2.1** (Zenodo 15802304, July 2025, 3,957 objects; nothing
within 120″), while the control 2MASS J0200−5105 is there (4.7″). Not checked: discoveries published after July 2025
(Backyard Worlds, Euclid Q1/DR1 papers).

## Next

1. Finish the CatWISE match for the remaining 99 (and the 1,361 with I_E − J = 3.5-4.5, mostly late-M/early-L).
2. Check the candidates against Backyard Worlds and Euclid Q1/DR1 brown-dwarf papers published after July 2025.
3. Euclid NISP spectra (`dr1` spectral products) for the T-dwarf candidates.
