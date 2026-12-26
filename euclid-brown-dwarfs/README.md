# Euclid DR1 — nearby brown dwarf candidates

**Started:** 2026-12-07 · **Status (2026-12-08): spectral search of all colour candidates — 5 T dwarfs not in SIMBAD or UltracoolSheet
(J1008+7503, J0404−6432, J0308−6051, J0357−5323, J0133−5439) plus 2 known T dwarfs recovered. Earlier (2026-12-07): 2 T-dwarf candidates and 1 L/T candidate with significant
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


## Euclid NISP spectra (2026-12-08)

Red-grism spectra (1.2-1.9 µm) from the Euclid archive DataLink (`/sas-dd/data?ID=dr1+<source_id>&RETRIEVAL_TYPE=SPECTRA_RGS`,
no login needed), median flux in 0.05 µm bins, normalised to the peak (masked pixels dropped):

| λ (µm) | 1.20 | 1.25 | 1.30 | 1.35 | 1.40 | 1.45 | 1.50 | 1.55 | 1.60 | 1.65 | 1.70 | 1.75 | 1.80 | 1.85 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| control: 2MASS J0200−5105 (L7) | 0.67 | 0.84 | 0.83 | 0.41 | 0.40 | 0.50 | 0.65 | 0.83 | 0.93 | **1.00** | 0.81 | 0.67 | 0.57 | 0.53 |
| CWISE J040459.91−643251.1 | 0.82 | **1.00** | 0.64 | 0.09 | 0.09 | 0.19 | 0.36 | 0.58 | 0.38 | 0.37 | 0.31 | 0.19 | 0.10 | 0.08 |
| CWISE J030809.75−605121.5 | 0.84 | **1.00** | 0.70 | 0.11 | – | – | 0.42 | 0.62 | 0.49 | 0.47 | 0.38 | 0.22 | 0.14 | 0.15 |
| CWISE J180322.70+712556.2 | **1.00** | 0.88 | 0.91 | 0.86 | 0.83 | 0.70 | 0.73 | 0.72 | 0.68 | 0.62 | 0.56 | 0.51 | 0.51 | 0.47 |
| CWISE J171259.42+595059.1 | **1.00** | 0.94 | 0.90 | 0.79 | 0.76 | 0.65 | 0.65 | 0.50 | 0.51 | 0.51 | 0.52 | 0.48 | 0.49 | 0.55 |

- The control shows the L-dwarf shape: water absorption at 1.35-1.45 µm, H-band peak at 1.65 µm.
- **J0404−6432 and J0308−6051 have T-dwarf spectra**: peak in J at 1.25 µm, very deep water absorption at 1.35-1.45 µm
  (flux down to ~0.1 of the peak), a narrow H-band peak at ~1.55 µm and the methane drop beyond 1.6 µm. Together with
  their proper motions (166 and 210 mas/yr) and W1 − W2 colours (1.38 and 1.01) these are T dwarfs, probably mid-T;
  spectral types need fitting to standards.
- J1803+7125 and J1712+5950 have smooth spectra without water or methane bands: **not brown dwarfs**. What they are
  (reddened star, quasar, galaxy) is not determined; their CatWISE proper motions (3.7-7.6σ) need checking.
- J1730+6231 has no Euclid spectrum in DR1.

Literal status: two T dwarfs that are not in SIMBAD and not in UltracoolSheet v2.1 (July 2025), identified with public
Euclid DR1 photometry and spectra plus CatWISE proper motions. Not checked against papers after July 2025.

## Spectral types and distances (2026-12-08)

Burgasser et al. (2006) indices measured on the Euclid spectra (windows: H2O-H 1.48-1.52 / 1.56-1.60 µm,
CH4-H 1.635-1.675 / 1.56-1.60 µm), compared with their per-subtype ranges; W1 − W2 and absolute W2 compared with the
UltracoolSheet objects with parallax S/N > 10 (median per subtype, this work):

| Object | CH4-H | H2O-H | type from indices | W1 − W2 | type from W1 − W2 | adopted | W2 | M_W2 (adopted type) | distance |
|---|---|---|---|---|---|---|---|---|---|
| control 2MASS J0200−5105 | 1.15 | 0.66 | L (CH4-H > 1) | 0.53 | ~L8 | L7 (literature) | | | |
| CWISE J0404−6432 | 0.64 | 0.45 | T3 | 1.38 | T4-T5 | **~T3-T4** | 15.07 | 11.7-12.6 | **~30-50 pc** |
| CWISE J0308−6051 | 0.76 | 0.55 | T1-T3 | 1.01 | ~T3 | **~T2-T3** | 14.43 | 11.7-12.1 | **~30-35 pc** |

UltracoolSheet medians used: M_W2 = 12.06 ± 0.40 (T2), 11.70 ± 0.37 (T3), 12.60 ± 0.33 (T4); W1 − W2 = 0.87 (T2),
1.03 (T3), 1.26 (T4), 1.73 (T5). The indices were calibrated on other spectrographs, so the types are ±1 subtype.
Tangential velocities at these distances: ~30 km/s for both (ordinary thin-disk values).

## Spectral search of all 1,635 colour candidates (2026-12-08)

Euclid red-grism spectra exist for 1,573 of the 1,635 candidates (I_E − J > 3.5, see Selection); 1,410 have S/N > 5 per
pixel in J. For each: H2O-J = F(1.35-1.42) / F(1.25-1.29), CH4-H and H2O-H (Burgasser et al. 2006 windows).
T-dwarf cut: CH4-H < 0.85 and H2O-J < 0.45 → **8 objects**.

| Euclid position | J | CH4-H | H2O-H | type from indices | CatWISE2020 | W1 − W2 | μ (mas/yr) | SIMBAD / UltracoolSheet | rough distance |
|---|---|---|---|---|---|---|---|---|---|
| 189.39574 +65.43344 | 17.41 | 0.24 | 0.28 | T6-T7 | – | – | – | **known**: 2MASS J12373919+6526148, T6.5 (29″, high proper motion) | |
| 137.24995 +65.42350 | 17.19 | 0.83 | 0.55 | T1-T2 | – | – | – | **known**: SDSS J090900.73+652527.2, T1.5 (6.6″) | |
| 152.17040 +75.05786 | 18.55 | 0.33 | 0.32 | T5-T6 | J100841.21+750326.9 | 1.97 | 168 ± 38 | not found | ~29 pc (T6) |
| 61.24974 −64.54718 | 18.67 | 0.64 | 0.45 | T3 | J040459.91−643251.1 | 1.38 | 166 ± 22 | not found | ~30-50 pc |
| 47.04154 −60.85570 | 17.94 | 0.76 | 0.55 | T1-T3 | J030809.75−605121.5 | 1.01 | 210 ± 13 | not found | ~30-35 pc |
| 59.36173 −53.38897 | 18.97 | 0.70 | 0.53 | T2-T3 | J035726.81−532319.5 | 0.82 | 98 ± 20 | not found | ~40-47 pc |
| 23.44975 −54.66227 | 17.53 | 0.84 | 0.61 | T0-T2 | J013347.86−543944.2 | 0.58 | 87 ± 9 | not found | ~19-26 pc |
| 54.18120 −49.28407 | 19.89 | 0.75 | 0.65 | (S/N 7) | J033643.48−491702.9 | −0.25 | 30 ± 75 | – | **rejected**: blue W1 − W2, no motion |

The two known T dwarfs in the field are recovered, so the search works. Distances use the UltracoolSheet median M_W2 per
subtype (T0 11.43, T1 12.10, T2 12.06, T3 11.70, T6 12.83; scatter 0.3-0.6 mag); rough by ±20-30 %.

**Literal status: five T dwarfs (T0-T6) with Euclid spectra and CatWISE proper motions, not in SIMBAD (60″) or
UltracoolSheet v2.1 (July 2025); a web search on their designations found nothing.** Not checked against tables of papers
after July 2025. L dwarfs (H2O-J < 0.55 with CH4-H > 0.9) were not examined yet.

## Next

1. Finish the CatWISE match for the remaining 99 (and the 1,361 with I_E − J = 3.5-4.5, mostly late-M/early-L).
2. Check the candidates against Backyard Worlds and Euclid Q1/DR1 brown-dwarf papers published after July 2025.
4. Literature check after July 2025 (Backyard Worlds, Euclid DR1 papers) before calling them new.

## Literature check, attempt of 2026-12-09

- CDS VizieR (vizier.cds.unistra.fr) still returns 404.
- All-catalogue cone searches on the CfA mirror time out (504), so no all-catalogue answer for the 5 T dwarfs yet.
- Single-catalogue queries on the CfA mirror work in under a second (tested: J/ApJS/253/7, Kirkpatrick et al. 2021,
  recovers 2MASS J12373919+6526148). Next try: query the main brown-dwarf discovery catalogues one by one
  (radius 30" to allow for proper motion), or the NAOJ mirror (vizier.nao.ac.jp) for the all-catalogue search.

## Literature check, 2026-12-10 (single-catalogue queries on the CfA VizieR mirror, radius 30")

Catalogues queried: J/ApJS/253/7 (Kirkpatrick+ 2021), J/ApJS/271/55 (Kirkpatrick+ 2024), J/AJ/161/42 (Best+ 2021),
J/ApJ/889/74 and J/ApJ/899/123 (Meisner+ 2020), J/MNRAS/489/5301 (Carnero Rosell+ 2019, DES Y3 photometric L/T
candidates), J/AJ/167/253 (Rothermich+ 2024). Control 2MASS J12373919+6526148 recovered (0.04").

| Object | Match | Note |
|---|---|---|
| J013347.86-543944.2 | DES Y3 (Carnero Rosell+ 2019), 0.15" | photometric type code 17, photometric distance 30 pc |
| J030809.75-605121.5 | DES Y3, 0.29" | photometric type code 23, 27 pc |
| J035726.81-532319.5 | DES Y3, 0.11" | photometric type code 21, 47 pc |
| J040459.91-643251.1 | none | |
| J100841.21+750326.9 | none | |

So three of the five were already listed as photometric L/T candidates from DES colours (no spectra, no proper
motions in that paper). What is new for them: first spectra (Euclid) and the T spectral type from spectral indices.
J100841.21+750326.9 (~T6, ~29 pc) and J040459.91-643251.1 (~T3-T4) are not in any catalogue checked so far.
Still not checked: an all-catalogue VizieR search (CfA mirror fails, CDS down) and papers after mid-2025.

## Search for the coldest objects (late T / Y), 2026-12-11

Selection in `dr1.mer_catalogue_wide_survey` (template-fit fluxes, AB): J < 22, J S/N > 10, IE - J > 4.5,
Y - J > 0.37, J - H < 0, `point_like_prob` > 0.5 (non-NaN), `det_quality_flag` = 0, `spurious_flag` = 0
→ 60 objects. Cross-match with CatWISE2020 (IRSA, 6" box) for W1 - W2 and proper motion.

Objects with W1 - W2 > 2 (late T or colder) and their status:

| Position (deg) | W1-W2 | Proper motion (mas/yr) | Status |
|---|---|---|---|
| 174.6351 +72.2027 | 2.71 | 518 ± 28 | known: CWISE J113833.47+721207.8, T7.5 (Kirkpatrick+ 2021) |
| 259.3213 +61.4830 | 2.81 | 68 ± 29 | known: WISEPA J171717.02+612859.3 (Kirkpatrick+ 2021) |
| 50.9106 -60.4324 | 3.07 | 596 ± 22 | known: WISE J032337.53-602554.5, T8.5 (SIMBAD) |
| 9.1320 -64.4601 | 2.59 | 173 ± 85 | known: WISE J003631.23-642735.6, BD? (SIMBAD) |
| 40.3543 -36.8906 | 2.30 | 305 ± 26 | known: WISE J024124.73-365328.0, T7 (SIMBAD) |
| 58.1332 -49.1830 | 2.11 | 166 ± 38 | known: WISEA J035231.80-491059.4, T7.0 (SIMBAD) |
| **260.8627 +55.5775** | 2.12 | 198 ± 42 | **not in SIMBAD (60") or the 7 catalogues above; Euclid spectrum: T7** |
| 34.3208 -61.0917 | 2.07 | 66 ± 98 | not listed; Euclid spectrum S/N ~7, J window masked, indices T7-like but unreliable |
| 67.3741 -44.6573 | 2.50 | 123 ± 52 | not listed; no Euclid spectrum |
| 61.4119 -26.3022 | 2.11 | 239 ± 119 | not listed; no Euclid spectrum |

No Y dwarf: none of the 60 has W1 - W2 > 3.5. The method recovers six known late-T dwarfs, which is a useful check.

**New T7 candidate: Euclid J172327.0+553439.0.** Spectral indices H2O-H = 0.24, CH4-H = 0.22 (both T7 in the
Burgasser 2006 ranges), J-band S/N ~25. W2 = 15.49 and the median T7 absolute W2 (13.19, UltracoolSheet) give
~29 pc; proper motion 198 ± 42 mas/yr gives ~27 km/s tangential velocity, typical for the disc. It was not in the
earlier list of 8 from the spectral search (reason not checked). Control: the T6 J100841.21+750326.9 gives
H2O-H = 0.32, CH4-H = 0.33 with the same code.
Same caveat as above: no all-catalogue VizieR search and no check of papers after mid-2025.

## Common-proper-motion companions, 2026-12-15

For the six T dwarfs (the three unlisted ones and the three DES photometric candidates): CatWISE2020 proper
motions, then every Gaia DR3 star within 30' with parallax > 8 mas (closer than ~125 pc). A companion needs
proper motion within ~2σ and a parallax consistent with the T dwarf's photometric distance.

| T dwarf | pm (mas/yr) | Best Gaia match | Verdict |
|---|---|---|---|
| J013347.86-543944.2 | (86, 13) ± 6 | Δpm 64 | none |
| J030809.75-605121.5 | (175, 115) ± 10 | Δpm 75 | none |
| J035726.81-532319.5 | (50, -84) ± 14 | Δpm 32, but parallax 8.6 mas (~116 pc) vs ~40-47 pc | none |
| J040459.91-643251.1 | (16, 165) ± 16 | Δpm 90 | none |
| J100841.21+750326.9 | (-105, 131) ± 27 | Δpm 128 | none |
| J172327.0+553439.0 | (35, 195) ± 30 | Δpm 44, but parallax 14.4 mas (~69 pc) vs ~29 pc, 1604" apart | none |

No common-proper-motion companion within 30'. All six look like single field T dwarfs.

## SPHEREx 0.75-5 µm spectra (2026-12-26, backlog #9)

IRSA SPHEREx Spectrophotometry Tool (forced PSF photometry with Tractor at the Euclid position, all-sky DR1 + QR3
images, no deep-field images). Weighted means per wavelength bin (5×MAD clip), flux density in µJy:

| bin (µm) | J1008+7503 (~T6, 399 meas.) | J1723+5534 (~T7, 591 meas.) | J0404−6432 (~T3-T4, 563 meas.) |
|---|---|---|---|
| 0.75-0.90 | −7 ± 4 | 0 ± 3 | −15 ± 4 |
| 0.90-1.05 | 53 ± 5 | 22 ± 4 | 38 ± 6 |
| 1.05-1.15 | 98 ± 8 | 29 ± 6 | 98 ± 8 |
| 1.15-1.35 (J peak) | **211 ± 7** | **87 ± 5** | **168 ± 4** |
| 1.35-1.50 (H2O) | 15 ± 6 | 7 ± 4 | 29 ± 4 |
| 1.50-1.70 (H peak) | **148 ± 6** | **62 ± 4** | **175 ± 5** |
| 1.70-1.90 (CH4) | 43 ± 5 | 18 ± 4 | 57 ± 4 |
| 1.90-2.10 (K peak) | 85 ± 5 | 43 ± 4 | 71 ± 4 |
| 2.10-2.40 (CH4) | 42 ± 5 | 25 ± 3 | 53 ± 4 |
| 2.40-2.80 | 33 ± 4 | 32 ± 3 | 25 ± 4 |
| 2.80-3.10 | 68 ± 5 | 59 ± 4 | 67 ± 6 |
| 3.10-3.40 (CH4 3.3 µm) | 25 ± 5 | 39 ± 4 | 18 ± 6 |
| 3.40-3.70 | 65 ± 6 | 43 ± 6 | 87 ± 7 |
| 3.70-3.95 | 194 ± 9 | 136 ± 8 | 272 ± 10 |
| 3.95-4.20 (peak) | **321 ± 14** | **246 ± 10** | **359 ± 10** |
| 4.20-4.45 | 197 ± 15 | 134 ± 11 | 226 ± 11 |
| 4.45-4.70 (CO / CH4) | 101 ± 17 | 73 ± 13 | 103 ± 14 |
| 4.70-5.00 | 170 ± 21 | 127 ± 15 | 160 ± 15 |

Both show the full T-dwarf pattern at high significance: J, H and K peaks separated by deep water and methane
troughs, the 3.3 µm methane band, and the 4 µm flux peak with the CO/CH4 dip at 4.5-4.7 µm. The 4.1 µm / 1.25 µm
flux ratio is 1.5 for J1008+7503 and 2.8 for J1723+5534, so J1723+5534 is the cooler one (consistent with ~T6 vs
~T7 from the Euclid indices). The J-band fluxes (211 and 87 µJy = AB 18.6 and 19.5) match the Euclid J
magnitudes. J0404−6432 shows the same pattern with H ≥ J and a brighter K peak, as expected for an earlier T type (~T3-T4).
**All three are now confirmed T dwarfs with 0.9-5 µm spectra** (Euclid 1.2-1.9 µm + SPHEREx 0.75-5 µm). Still not
checked: papers after July 2025 (SIMBAD/VizieR at CDS were down again on 2026-12-26).
