# Stage 7 — eclipses in TESS for Gaia DR4 binaries seen edge-on

**Date:** 2026-12-05 · **Idea:** Gaia DR4 publishes orbits (period, inclination) for hundreds of thousands of binaries.
Where the inclination is close to 90°, eclipses are expected; BD+66 1046 (stage 5) was such a case. We look for those
eclipses in TESS. **Status: first pass done; novelty check against the TESS Ten Thousand catalog still open.**

## Selection (Gaia archive TAP, `gaiadr4.nss_two_body_orbit`)

- inclination 80–100°, σ(i) < 3°, period 0.5–150 d, solution type **not** `Eclipsing*` (Gaia did not see eclipses);
- geometric cut: |90° − i| − σ(i) < asin(3 R☉ / a), a from Kepler's law with M = 1.5 M☉;
- G < 13.5 → **3,708 binaries**;
- plus **368** Gaia DR4 astrometric planet / brown-dwarf candidates (`gaia_exoplanet_candidates` with an orbit) whose
  inclination allows a transit.

## TESS search (`src/stage7.js`, browser tab on mast.stsci.edu)

Per star: nearest TIC star (3.6″), up to 6 sectors (SPOC 2-min > TESS-SPOC > QLP), 20-min bins, running-median detrend
(window 1–3 d); single-event box search with durations 0.3/0.6/1 × the maximum eclipse duration for the Gaia orbit,
gap veto (0.5 d) and a SAP-flux check; for P ≤ 40 d also a box fold at the Gaia period.
**Positive control:** BD+66 1046 recovered (single events SNR 170, fold SNR 233).

**Key test — the eclipses must repeat at the Gaia period.** A star counts as detected when two events with SNR ≥ 10 are
separated by an integer number of Gaia periods (tolerance max(0.1 d, 2σ_P·n)) and the star shows ≤ 8 events.
Control: the same test with fake periods (P×1.371, P×0.823).

| | real Gaia P | fake P×1.371 | fake P×0.823 |
|---|---|---|---|
| systems passing | **487** | 32 | 114 |

So most of the 487 are real eclipses at the Gaia orbital period, with an estimated 7–23 % chance matches.

## Novelty filters

| Check | Removed |
|---|---|
| Gaia DR3/DR4 `vari_eclipsing_binary` | 25 |
| VSX (15″) — any variable type | 87 (31 of them already listed as eclipsing) |
| duplicates (same star, two orbit solutions) | 59 |
| Prša et al. 2022 TESS EB catalog (sectors 1–26, MAST HLSP `tess-ebs`) | 8 |
| TOI / CTOI | flagged, kept in grade C |

**Result: 318 systems not in VSX, Gaia EB tables or the Prša catalog** — 255 grade A (both events SNR ≥ 15, consistent
depths, duration fits the orbit, fold SNR ≥ 8, not a TOI), 48 grade B, 15 grade C.
Depths: >5 % in 118, 1–5 % in 102, 0.2–1 % in 40 (grade A); periods mostly 30–150 d.

**TESS Ten Thousand catalog** (Kostov et al. 2025, ApJS 279, 50; VizieR J/ApJS/279/50 via the Harvard mirror,
checked 2026-12-05): **none** of the 326 is among its 7,936 new or 2,065 known EBs. 145 appear only in its table 2,
a list of ~873,000 machine-flagged, unvetted targets without periods.
Also checked: Justesen & Albrecht 2021 (J/ApJ/912/123) — none.

## Visual vetting — 64 cleanest grade-A systems

Both period-matched events of each system plotted from the TESS light curves (`results/vetted_clean64.csv`):
**62 show clear eclipses at both predicted times**, 2 doubtful (#35 TIC 192757543 — atypical broad shape;
#61 TIC 199397738 — first event at a data-gap edge, second in noisy data).
9 of the 62 are already listed as CTOIs (community planet candidates — the dips are public, though not as EBs);
**53 are confirmed, period-matched eclipsing binaries that are in no catalog we checked.**

**Published on Zenodo (2026-12-05):** the 53 systems — DOI [10.5281/zenodo.24874720](https://doi.org/10.5281/zenodo.24874720)
(`results/new_eclipsing_binaries_53.csv`).
Post-publication checks (2026-12-05): no Gaia DR4 `ECL` class among the 53; SIMBAD lists 23 as SB*, none as an
eclipsing binary; TIC 46744354 has Gaia variability class `EP` (Gaia saw transit-like dips). These caveats and the
precision of the box-search times/depths were added to the record description.

## Visual vetting — remaining 191 grade-A systems (2026-12-05)

Same procedure as for the first 64: 165 confirmed, 22 doubtful, 4 rejected. Of the 165, 9 are already CTOIs.
Post-checks on the 156 left:

- SIMBAD (Harvard mirror): 1 already listed as EB* (TIC 451598465) — removed.
- Gaia DR4 `all_source_flags.phot_variable_best_class`: 5 are `ECL` (TIC 321912132, 309409885, 288674608,
  39297342, 191334391) — removed as already known to Gaia; 5 are `EP` (TIC 192845785, 418472409, 437291356,
  448983372, 14221036) — removed from the main list and kept as flagged.

**145 more new eclipsing binaries** passed these steps (197 with the first batch). All 197 then went through a
stricter re-check before publication.

## Re-check before the Zenodo update (2026-12-05)

1. **Independent test with the Gaia orbit.** The Gaia DR4 orbit (t_periastron relative to `ref_epoch` J2017.5,
   eccentricity, argument of periastron; ω from the Thiele–Innes elements where it is not given) predicts the two
   conjunctions, the only times eclipses can happen. The period-match test uses only the event spacing; this one
   tests the absolute timing. Measured: the phase distance of the TESS events from the nearest predicted conjunction.
   | | within 0.02 in phase | within 0.05 in phase |
   |---|---|---|
   | 197 systems | **136** | **180** |
   | random-phase control (200 shuffles) | 13.9 | 37.5 |
   AstroSpectroSB1 solutions: 109 of 110 within 0.05. No system is off by more than 3σ.
2. **Shared event times** (9 pairs of stars with events within 0.1 d, a possible TESS systematic): every one of those
   stars matches its own Gaia ephemeris, so these are coincidences.
3. **TIC records:** 3 duplicate TIC entries (712989981 → 4207747, 820607561 → 183513288, 708509698 → 33555706) and
   1 split entry (192112885). All four have a second star within 1.5–3.2″, unresolved by TESS.
4. **TOI/CTOI by position** (42″, both lists, positive control passed): no match.
5. **More catalogs by position** (VizieR, 30″): IJspeert+2024 TESS OBAF EBs (J/A+A/691/A242), ASAS-SN, ZTF (Chen+2020),
   ATLAS (Heinze+2018), WISE (Chen+2018), GCVS/NSV, Kepler EBs, Gaia DR3 `veb`, VSX copy.
   **15 are already in the IJspeert+2024 EB catalogue** (mostly without a period; 2 of them were in Zenodo v1).
   Three have a known short-period EB 21–26″ away. NSV 00431 = TIC 102073117 (suspected variable, no type),
   4 ATLAS "dubious" and 2 ZTF suspected variables — kept, with notes.

**Final classification** (`results/`):

| File | Systems | Rule |
|---|---|---|
| `new_eclipsing_binaries_confirmed.csv` | **156** | not in any catalog, Gaia ephemeris offset < 0.05 in phase with σ < 0.1, no close companion or known EB neighbour |
| `eclipsing_binary_candidates_flagged.csv` | 26 | ephemeris test failed (15) or uninformative (6), close visual companion (4: duplicates + split), known EB neighbour (2 + 1 with a failed test) |
| `known_eclipsing_binaries_with_gaia_period.csv` | 15 | in IJspeert+2024; we add the Gaia period confirmed by TESS |

Expected chance coincidences in the confirmed list: about 3 % (from the control rate and the number of failures).
Of the 53 in Zenodo v1: 42 confirmed, 8 moved to the flagged list, 2 known (IJspeert+2024), 1 removed earlier (Gaia `EP`).

## Eclipse fits and pixel test (2026-12-06)

**Eclipse fits** (`src/fit.js`): every TESS eclipse at the refined period (2-14 per system, median 3) fitted with a
trapezoid x quadratic baseline; weighted linear ephemeris. Results: `results/fit7.csv`, merged table
`results/new_eclipsing_binaries_fits.csv` (`src/analyse_fits.py`).

- Periods 13.8-148.7 d, median uncertainty 0.00006 d (5 s).
- TESS period vs Gaia DR4 period: within 2 sigma for 149 of 155, within 3 sigma for 154, median 0.6 sigma -
  the Gaia DR4 period errors are realistic.
- Depths 0.4-57 % (median 6 %, 60 above 10 %); durations 2-20 h (median 5.9 h).
- **Secondary eclipse** searched within +-0.06 in phase of the second conjunction predicted by Gaia: found in 88
  (SNR >= 7; 86 with SNR >= 10), median offset from the prediction 0.011 in phase. In 23 the second eclipse is deeper.

**Difference-image test** (`src/pixel.js`, TESScut 11x11 cutouts, one sector, retried on two more when weak):
151 of 155 with SNR >= 5; centroid of the lost light a median 0.13 px (2.8") from the Gaia position, 90 % within
0.27 px. TIC 121124078 and 329342344: offset from the WCS of one sector, centroid on the light centroid (kept).
**TIC 265493789 moved to the flagged list** (centroid 0.65 px = 14" off). Four shallow systems inconclusive (kept, noted).

**Final: 155 confirmed, 27 flagged, 15 known with new periods.** Paper draft (JAAVSO): Claude Doc
"155 new eclipsing binaries among Gaia DR4 binaries with edge-on orbits, found in TESS light curves".

## Remaining 64 period-matched systems (2026-12-06)

The 21 doubtful grade-A and 43 grade-B systems left out of the 155 went through the same checks
(`src/vet64.py`; inputs `results/stage7e_gaia64.csv`, `results/stage7e_fits64.csv`; output
`results/stage7e_vetting64.csv`):

1. Gaia ephemeris test: 47 pass, 9 fail, 8 uninformative (σ ≥ 0.1).
2. VizieR cone (30"): 4 are known EBs in IJspeert+2024 (target within 1"); other hits are variables 15-28" away.
3. ExoFOP TOI (8184 rows) and CTOI (5140 rows) lists: none of the confirmed systems is a TOI or CTOI.
4. Eclipse fits: 43 have at least 2 full eclipses in TESS; 21 do not (period then rests on Gaia alone).
5. Difference-image test on the 43 fitted systems.

**Result: 28 new eclipsing binaries confirmed** (ephemeris test passed, ≥ 2 full TESS eclipses, TESS period within
3σ of Gaia, difference-image SNR ≥ 5 with the lost light ≤ 0.5 px from the target and no closer bright neighbour),
**32 flagged**, **4 known**. None overlaps the 155 + 27 + 15 lists. TIC 160302618 (the Gaia transit candidate,
m2 = 0.21 M☉) is among the 28.
Flagged for the pixel test: TIC 182618669 (0.69 px), 314311933 (3.3 px, also uninformative ephemeris),
337822461 (4.2 px), 346809158 (1.5 px), 372357701 (1.3 px), 463544454 (6.6 px); 259265562 inconclusive (SNR 2.5).

Total with this stage: eclipses confirmed in **183** Gaia DR4 binaries (155 + 28). Published on Zenodo v4 (2026-12-06), DOI [10.5281/zenodo.24890386](https://doi.org/10.5281/zenodo.24890386), with `stage7e_vetting64.csv` and `physical_parameters.csv`.

## Physical parameters (2026-12-06)

`src/physical_params.py` → `results/physical_parameters.csv`. Masses come from Gaia DR4 `nss_masses`
(`results/gaia_masses.csv`: m1 from the Gaia isochrone fit, m2 from the orbit); nothing here is a new measurement
of mass. What the TESS eclipses add is the size of the stars relative to the orbit:
(R1+R2)/a from the eclipse duration, using the Gaia e and ω and the true anomaly at the observed conjunction
(Winn 2010, eqs. 14-16). The impact parameter is unknown, so b = 0 is assumed and the value is a **lower limit**.

- m2 known for 144 of 155 (11 have `ORBITAL_M1`/`SB1_M1`, which give m2 only as a range).
  Median m1 = 1.01 M☉, median m2 = 0.58 M☉, median q = 0.56.
- Lowest-mass companions (M dwarfs): TIC 305762557 (m2 = 0.14 M☉, primary 0.79 M☉, depth 4.9 %),
  293504894 (0.14 M☉), 20523239 (0.22), 286129396 (0.22), 276915851 (0.24), 24776053 (0.25), 150710295 (0.26),
  150317838 (0.27), 452577132 (0.30). Long-period eclipsing M dwarfs with Gaia masses are useful for testing
  M-dwarf radii, but the radii need ground-based radial velocities and a full light-curve model.
- Consistency: the minimum R1+R2 from the duration divided by a rough main-sequence R1+R2 for the Gaia masses
  has median 0.81 (b = 0 makes it a lower limit, so < 1 is expected); 103 of 144 are between 0.7 and 1.5.
  The eclipse durations agree with main-sequence stars of the Gaia masses.
- One clear outlier: **TIC 293344008** (T = 9.1, P = 40.9 d, T14 = 18.9 h): R1+R2 ≥ 4.6 R☉ against 2.0 R☉
  expected for 1.21 + 0.91 M☉, so the primary is probably evolved (subgiant).
- Apsidal-motion screen: secondary-eclipse phase (TESS, 2018-2025) vs the phase predicted from the Gaia orbit
  (2014-2020). Two differ by more than 3 sigma of a rough Gaia error (from σ(e) only, σ(ω) ignored):
  TIC 405522482 (−0.008 ± 0.001, e = 0.50, P = 29.1 d) and 150317838 (−0.044 ± 0.010, P = 92.0 d).
  With σ(ω) ignored these are **not** detections of apsidal motion, only systems worth timing.
- **Added 2026-12-07: the 28 stage-7e systems** (Gaia orbit and `nss_masses` queried for them; the conjunction at
  which the primary eclipse falls chosen as the one nearest the TESS T0, checked on TIC 91145541 from the first 155).
  All 183 now in `physical_parameters.csv` (column `stage` = 7 or 7e); m2 known for 169. Summary for all 183:
  median m2 = 0.58 M☉, q = 0.56, size ratio median 0.81 (116 between 0.7 and 1.5).
  - New M-dwarf companions among the 28: TIC 71093196 (m2 = 0.18 M☉), 158920864 (0.19), 160302618 (0.21),
    389774893 (0.23), 53758034 (0.30; its mass comes from the AstroSpectroSB1 solution, the orbit used is OrbitalAlternative).
  - Two more likely evolved primaries: TIC 395778904 (m1 = 2.4 M☉, P = 142.8 d, R1+R2 ≥ 6.4 R☉, 2.5× main sequence)
    and 76136920 (m1 = 1.3 M☉, P = 81.7 d, R1+R2 ≥ 4.4 R☉, 2.1×).
  - Apsidal screen: TIC 76136920's secondary eclipse is 0.052 in phase from the Gaia prediction (6.7σ with σ(e) only;
    ≈ 5σ when σ(ω) = 1.1° is added by hand). Like the two above, a system worth timing, not a detection.
- Not done: mass functions from K1 (the Gaia m2 already uses them), and individual radii (need a light-curve
  model plus radial velocities).

## Brightest clean grade-A systems (event offset from n·P < 0.05 d, ≤ 6 events)

64 systems meet this; the 20 brightest:

| TIC | Tmag | P_Gaia (d) | i (°) | Gaia solution | depth (%) | dur (h) | min SNR |
|---|---|---|---|---|---|---|---|
| 51099561 | 7.8 | 34.034 | 89.6 | AstroSpectroSB1 | 0.73 | 5.9 | 126 |
| 405522482 | 7.9 | 29.122 | 93.3 | AstroSpectroSB1 | 0.91 | 5.1 | 174 |
| 417777495 | 8.6 | 25.416 | 96.1 | AstroSpectroSB2 | 0.29 | 4.0 | 40 |
| 331507968 | 9.3 | 24.682 | 90.2 | OrbitalAlternative | 0.74 | 4.0 | 70 |
| 399543015 | 9.5 | 21.723 | 91.3 | Orbital | 8.85 | 4.6 | 174 |
| 146612375 | 9.5 | 22.324 | 87.3 | OrbitalAlternative | 0.95 | 2.2 | 97 |
| 212439923 | 10.0 | 15.875 | 92.2 | AstroSpectroSB1 | 8.95 | 7.0 | 653 |
| 11171608 | 10.0 | 35.425 | 92.2 | AstroSpectroSB1 | 6.23 | 8.4 | 678 |
| 418644719 | 10.0 | 45.362 | 91.8 | AstroSpectroSB1 | 2.65 | 7.9 | 276 |
| 200743349 | 10.0 | 26.535 | 92.1 | OrbitalAlternative | 9.11 | 2.4 | 707 |
| 455491894 | 10.1 | 57.366 | 87.0 | Orbital | 1.55 | 4.9 | 147 |
| 380095001 | 10.2 | 97.633 | 86.8 | OrbitalAlternative | 0.90 | 7.4 | 122 |
| 36728564 | 10.2 | 12.108 | 85.9 | Orbital | 0.97 | 2.5 | 66 |
| 257691374 | 10.3 | 42.926 | 91.0 | Orbital | 6.03 | 3.0 | 356 |
| 131969869 | 10.3 | 37.800 | 90.3 | Orbital | 3.66 | 3.3 | 202 |
| 192973862 | 10.3 | 19.211 | 87.7 | AstroSpectroSB1 | 0.94 | 2.3 | 65 |
| 372183259 | 10.4 | 42.692 | 86.6 | Orbital | 7.65 | 3.8 | 567 |
| 450218810 | 10.4 | 24.173 | 89.7 | AstroSpectroSB1 | 1.24 | 6.9 | 97 |
| 241671730 | 10.5 | 48.619 | 88.7 | AstroSpectroSB1 | 24.0 | 3.1 | 979 |
| 231969683 | 10.7 | 21.978 | 87.6 | AstroSpectroSB1 | 1.11 | 2.6 | 58 |

## Planet / brown-dwarf candidates

6 of the 368 Gaia candidates show period-matched TESS events (all are Gaia photometric-transit candidates `Gaia-TROI-…`
that also have an orbit solution):

| TIC | Gaia ID | Tmag | R★ (R☉) | P (d) | depths (ppm) | companion size | note |
|---|---|---|---|---|---|---|---|
| 437291356 | TROI-01041 | 12.2 | 1.06 | 14.937 | 369,821 / 366,174 | ~70 R⊕ | stellar eclipse |
| 448983372 | TROI-01238 | 12.2 | 1.81 | 18.989 | 83,673 / 74,552 | ~57 R⊕ | stellar eclipse |
| 418472409 | TROI-01222 | 13.4 | 0.85 | 35.737 | 135,179 / 125,761 | ~34 R⊕ | stellar eclipse |
| 14221036 | TROI-01113 | 11.3 | 1.87 | 54.996 | 216,863 / 241,843 | ~100 R⊕ | stellar eclipse (period match weak: offset 1.3 d) |
| 139550876 | TROI-00729 | 12.4 | 0.85 | 35.772 | 17,118 / 16,733 | ~12 R⊕ | already **TOI-4695.01** (PC) |
| 160302618 | TROI-00998 | 12.4 | 1.65 | 52.656 | 9,115 / 6,626 | ~17 R⊕ | **low-mass star**: Gaia DR4 AstroSpectroSB1 orbit, K1 = 9.9 km/s, e = 0.23, i = 91.2 ± 7.2°; `nss_masses` gives m2 = 0.21 (0.17-0.24) M☉ (checked 2026-12-06) |

## Next steps

1. ~~Vet TIC 160302618~~ — an M dwarf: Gaia DR4 gives m2 = 0.21 M☉ from the combined astrometric-spectroscopic orbit.
2. ~~Publish the three tables on Zenodo~~ — done: v2, DOI [10.5281/zenodo.24876885](https://doi.org/10.5281/zenodo.24876885) (all versions: 10.5281/zenodo.24874719).
3. ~~Eclipse fits~~ done; Zenodo v3 with the fits published 2026-12-06, DOI [10.5281/zenodo.24878204](https://doi.org/10.5281/zenodo.24878204). Next: a JAAVSO paper + VSX bulk upload (see [../SUBMIT.md](../SUBMIT.md)).
4. ~~Vet the remaining 64 period-matched systems~~ — 28 more confirmed (see above). Published on Zenodo v4, DOI 10.5281/zenodo.24890386.
5. ~~Physical parameters~~ — done for all 183 (155 on 2026-12-06, the 28 stage-7e systems on 2026-12-07).

