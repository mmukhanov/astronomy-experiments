# Stage 13: do any Gaia DR4 astrometric planet candidates transit?

Status (2026-12-15): **selection done, TESS check not started.**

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
