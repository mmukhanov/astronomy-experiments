# Stage 13: do any Gaia DR4 astrometric planet candidates transit?

Status (2026-12-15, night): **done, null result.** No transit of a Gaia astrometric planet candidate found in TESS. Every strong signal is either a Gaia transit candidate that Gaia itself rejected (eclipsing binaries) or a scattered-light artefact.

## Why

Gaia DR4 publishes its own list of exoplanet candidates (`gaiadr4.gaia_exoplanet_candidates`, 9,595 rows:
astrometric orbits, RV and photometric transits). So the backlog idea "find planet-mass companions in DR4 orbits
that nobody listed" is already done by the Gaia team. What is not done, as far as we know: the stage-7 method
applied to planets. Take the astrometric candidates whose orbits are seen edge-on, predict when the companion
passes in front of the star, and look for a transit in TESS at that time. A transiting long-period giant with a
Gaia mass would be a notable find.

## Selection (reproducible query, Gaia archive TAP)

```sql
SELECT e.source_id, e.origin, e.known_system, o.*
FROM gaiadr4.gaia_exoplanet_candidates AS e
JOIN gaiadr4.nss_two_body_orbit AS o ON e.source_id = o.source_id
```

- 9,388 joined rows (some sources have several alternative solutions); 9,170 with an inclination.
- |i − 90°| < 2σ_i + 0.5°: 3,234 (median period 1,576 d, median σ_i 8.5°).
- Stricter: |i − 90°| < σ_i, σ_i < 10°, P < 1000 d, `known_system` empty: **208 rows** (about 170 sources after
  merging alternative solutions).

## Honest odds

A transit needs |i − 90°| below about R*/a, i.e. 0.2-0.5° for P = 100-1000 d around a Sun-like star; Gaia's
σ_i is several degrees, so the selection only removes clearly inclined orbits. Rough count: geometric transit
probability ~0.3-0.7 % × ~170 sources ≈ 1 transiting system expected, if all candidates are real planets. TESS
also has to be looking at the right time: a few 27-day sectors over 2018-2026 against periods of hundreds of
days. Expected yield is well below one detection. Cheap to try with the stage-7 code, but most likely a null
result.

## Next

1. Predict conjunction times (both ω and ω+180°, since astrometry alone does not fix which way the orbit runs),
   with the period error propagated to 2018-2026.
2. TESS sectors per star (TESScut), then QLP/SPOC light curves around the predicted times.
3. Look for a single transit-shaped dip; check for known TOIs.

## First pass, 2026-12-15

- 169 sources (alternative solutions merged, `known_system` empty). Conjunction times for both ω and ω+180°,
  2018-2026, with σ_t from t_periastron, period and ω errors (median σ_t 2.7 d); events with σ_t > 30 d dropped.
- TESS coverage from MAST (SPOC 2-min, TESS-SPOC, QLP): 43 sources have at least one predicted conjunction inside
  a sector (±2σ_t). 176 light-curve files, 5,655 event windows.
- Per window: 1-day running-median detrend, box search (2-18 h) within ±(2σ_t + 1 d); box S/N uses white noise
  only, so S/N values are inflated by red noise and must be checked by eye.
- None of the 25 best-scoring stars is a TOI (ExoFOP TOI list, 2026-12-15).

### Strongest signals (to vet)

| Gaia DR4 source (split) | TIC | Gaia P (d) | G | Dip depth | Note |
|---|---|---|---|---|---|
| 2092496903998348032 | 41870248 | 2.8 | 9.0 | 16 % | repeats at the predicted phase; far too deep for a planet → eclipsing binary; not in our stages 7-8 |
| 4818870778317785216 | 14221036 | 55.0 | 11.7 | 20 % | 4 events, all at the predicted phase → eclipsing binary; not in stages 7-8 |
| 3546690504485518848 | 437291356 | 14.9 | 12.7 | 35 % | eclipsing binary; not in stages 7-8 |
| 1907505000333871104 | 120605207 | 11.3 | 12.7 | 6.5 % | already in stage 8 |
| 2917221884293129216 | 160302618 | 52.7 | 12.8 | 2.2 % | already in stage 7e (M-dwarf companion) |
| **6781774908237245312** | **92349924** | 8.8 | 11.2 | **1.6 %, ~2 h** | 30 events, consistent at the predicted phase; SPOC multi-sector DV reports exist but no TOI. Planet-size depth: **top candidate to vet** |
| **5820619845120638464** | **381142081** | 739 | 11.0 | 2.2 %, ~12 h | one event, 10 d from prediction (σ_t allows it); **long-period candidate to vet** |
| 4695709807965140864 | 259975455 | 120.6 | 11.4 | 1.6 % | one strong window, 29 d from prediction |
| 4232869731121550592 | 466775077 | 120.5 | 12.9 | 1.0 % | one window |
| 1409851434711792000 | 219518106 | 492 | 10.6 | 0.2 % | weak |

The three deep ones (TIC 41870248, 14221036, 437291356) are Gaia low-mass-companion candidates that turn out to
eclipse; they would join the stage-7/8 list after the usual catalogue checks.

### Next
Fold TIC 92349924 at the TESS period, check odd/even depths, secondary eclipse and centroid; look at the single
events of TIC 381142081, 259975455 and 466775077 by eye; catalogue checks for the three deep EBs.

## Vetting, 2026-12-15 night

**The deep signals are Gaia's own rejected transit candidates.** Every source with origin "Gaia DR4" in
`gaia_exoplanet_candidates` is a Gaia photometric transit candidate (Gaia-TROI-…); the ones above carry the
comment `REJECTED`, and `nss_masses` gives stellar companions:

| TIC | Gaia candidate | Gaia M2 (M☉) | TESS |
|---|---|---|---|
| 92349924 | Gaia-TROI-01305 | 0.65 (SB1, K = 43 km/s) | P = 8.7994 d, depth 1.85 %, ~3 h, odd = even (1.73 / 1.71 %), no secondary (< 0.02 %); host R = 1.87 R☉ → 2.5 R_J companion: grazing eclipsing binary |
| 14221036 | Gaia-TROI-01113 | 0.72 | eclipsing binary |
| 437291356 | Gaia-TROI-01041 | 0.66 | eclipsing binary |
| 41870248 | Gaia-TROI-00961 | (0.49-3.5) | eclipsing binary |
| 99102910 | Gaia-TROI-00908 | (0.53-2.5) | eclipsing binary |
| 15442434 | Gaia-TROI-00033 | (0.44-2.7) | rejected by Gaia |

So they are not new: Gaia already knows they eclipse. Lesson: filter `comments = 'REJECTED'` and the photometric
"Gaia DR4 planetary transit" origin before the search.

**The single events of true astrometric candidates are artefacts.** For QLP light curves the first pass fell back
to raw `SAP_FLUX` (QLP's detrended column is `DET_FLUX` in new files, `KSPSAP_FLUX` in old ones). Re-checked with
`DET_FLUX` and the background column:

| TIC | Gaia candidate, M2 | Event | Verdict |
|---|---|---|---|
| 259975455 | Gaia-ASOI-06819, 0.0126 M☉ (13 M_J), P = 120.6 d | BTJD 3894.3, 1.9 %, S95 | scattered light: background rises 12k → 140k e/s through the "dip", data end at an orbit gap; `DET_FLUX` flat. No dips in the 9 TESS-SPOC sectors (S1-3, 27-30, 67-69) |
| 381142081 | Gaia-ASOI-05383, P = 739 d | BTJD 1637.8, S12 | detrending step in `DET_FLUX`, absent in `SAP_FLUX`; background ~147k e/s: artefact |
| 466775077 | Gaia-ASOI-00900, 0.15 M☉ | BTJD 3519.4, S81 | background drop at an orbit gap; `DET_FLUX` flat |
| 262531234 | P = 73.5 d | BTJD 3921.7, S96 | scattered-light ramp (background 140k); `DET_FLUX` flat |

The remaining events of true astrometric candidates are below 0.2 % deep. A companion of ≥ 10 M_J has a radius
near 1 R_J and would give ≥ 0.5 % on these hosts, so those dips are not it either.

## Result

No transit found for 169 edge-on Gaia DR4 astrometric planet / low-mass candidates. That was the expected
outcome (expected yield < 1). The search is complete for the TESS data available on 2026-12-15, with the QLP caveat
above: QLP-only windows were scored on SAP flux, which raises false alarms but is unlikely to hide a ≥ 0.5 % dip.
