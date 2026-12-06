# Stage 5 — Gaia DR4 cross-check of our TESS finds

**Date:** 2026-12-05 · **Data:** Gaia DR4 (released 2026-12-02, 66 months of observations), queried through the
Gaia archive TAP service (`gea.esac.esa.int/tap-server/tap`, schema `gaiadr4`).

## BD+66 1046 (TIC 233206302, Gaia DR4 1633506668333639808)

Gaia DR4 has a full **astrometric + spectroscopic orbit** (`nss_two_body_orbit`, solution type `AstroSpectroSB1`,
significance 27) and component masses (`nss_masses`). It agrees with the TESS eclipse analysis:

| Quantity | Gaia DR4 | TESS (our analysis) |
|---|---|---|
| Period | 28.29780 ± 0.00053 d | 28.2915 ± 0.0010 d |
| Inclination | **91.8° ± 2.3°** (edge-on → eclipses expected) | eclipses seen |
| e, ω | e = 0.0261 ± 0.0030, ω = 19.7° ± 6.5° → e·cosω = 0.0246 | secondary at phase ≈ 0.515 → e·cosω ≈ 0.02 |
| Predicted secondary phase | 0.5157 | ≈ 0.515 |
| Masses | M1 = 0.97 (0.89–1.05) M☉, **M2 = 0.371 (0.352–0.390) M☉** | companion radius ≈ 0.4 R☉ (M dwarf) |
| Semi-major axis (Kepler, from masses) | 0.200 AU = 43.1 R☉ | — |
| Eclipse duration for i = 90°, R1 = 4.79, R2 = 0.37 R☉ | ≈ 26 h | ≈ 25 h |
| Distance (parallax 3.919 ± 0.007 mas) | 255 pc | — |
| K1, γ | 21.33 ± 0.08 km/s, −15.8 km/s | — |

**Conclusion:** Gaia's independent orbit predicts exactly the eclipses we found (edge-on inclination, secondary phase,
duration, M-dwarf companion). This makes the VSX submission much stronger.

**Open question:** the two periods differ by 0.0063 d (5.6σ). Gaia covers 2014–2020, TESS 2022–2024. Possible causes:
underestimated Gaia period error, systematics in our eclipse times, or real period change (e.g. a third body).
Not resolved yet; a joint fit of Gaia epoch radial velocities with the TESS eclipse times would settle it.

## TIC 41336167 (Gaia DR4 5284196399990043648, G = 12.08)

- **No orbit solution** in any Gaia DR4 non-single-star table, not in `vari_eclipsing_binary`.
- Gaia flags it only as `VARIABLE`, best class `SOLARLIKE` (score 0.002) — **Gaia did not recognise it as an
  eclipsing binary**. Our TESS discovery remains new.
- **Gaia DR4 epoch photometry (downloaded 2026-12-06)**: 216 G transits, BTJD-equivalent span 1666-3654 (Gaia time =
  BJD_TCB - 2455197.5), G median 12.076, scatter 0.0023 mag. The earlier `401 Credentials expiration` came from a stale
  archive session cookie: the same request with `credentials: 'omit'` works.
  - Phased at our ephemeris (P = 44.65451 d, Min I BJD_TDB 2458501.2408): **one transit falls inside the secondary
    eclipse** (phase 0.7998, 0.6 h from mid-eclipse; Gaia time 1687.2406). It is fainter by **0.039 mag in G, 0.035 in
    BP, 0.045 in RP** (flux-over-error 3297, a good-quality point) - consistent with the TESS secondary depth
    (0.046 mag). The next transit, 6 h later at phase 0.8054 (egress edge), is at normal brightness.
  - No Gaia transit falls inside the primary eclipse.
  - Two transits at phase 0.581 that are 0.06-0.07 mag faint have flux-over-error ~30 (normal: 300-3000) and lie in a
    noisy stretch (Gaia time 1677.5-1680, scatter +-0.06 mag): instrumental, not eclipses.
  - **Gaia itself caught one secondary eclipse in all three bands** - independent confirmation of the TESS
    ephemeris over ~1,600 days before the first TESS sector used.

## Next stage (planned): Gaia DR4 transit candidates × TESS

Gaia DR4 lists **1,007 photometric planetary-transit candidates** (`vari_planetary_transit`) and 9,595 rows in
`gaia_exoplanet_candidates` (mostly astrometric). Plan: take the transit candidates, drop known TOIs, and test each
one on TESS light curves with our pipeline (does the transit exist, is it a planet or an eclipsing binary).
