# Stage 13: do any Gaia DR4 astrometric planet candidates transit?

Status (2026-12-15, evening): **first TESS pass done for all 169 sources; vetting of the dips in progress.**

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
