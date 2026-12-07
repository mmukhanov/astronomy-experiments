# Astronomy experiments

Amateur experiments with remote telescopes and raw public data.

## Single experiments

| # | Experiment | Instrument | Date |
|---|---|---|---|
| 01 | [Milky Way spiral arms in the HI 21 cm line](01-pictor-hi-cygnus/) | PICTOR (radio, Athens) | 2026-11-01 |
| 02 | [Galactic rotation curve and arm map](02-salsa-rotation-curve/) | SALSA torre (radio, Onsala) | 2026-11-03 |

## Projects

| Project | Description | Status |
|---|---|---|
| [exoplanet-search](exoplanet-search/) | Search for planets and eclipsing binaries in public TESS + Gaia DR4 data | stages 1–7 done, no new planets: **eclipses found for the first time in 183 Gaia DR4 binaries** (the binarity was known from the Gaia orbits; the eclipses are new) + 2 eclipsing binaries from our own TESS search (one submitted to VSX); all 183 published on Zenodo v4; 2 Gaia transit candidates pass all TESS checks |
| [data-releases-roadmap](data-releases-roadmap/) | Calendar of upcoming survey data releases and what we do with each | plan as of 2026-12-05 |
| [backlog](backlog/) | To-do list of potential tasks and new searches | created 2026-12-06 |

## Latest (2026-12)

- **Gaia DR4 × TESS** ([stage 7](exoplanet-search/07-gaia-dr4-edge-on/)): of 3,708 Gaia DR4 binaries seen edge-on, 487 show eclipses in TESS at the Gaia period; in 183 of them the eclipses are new (not in any catalog), confirmed by the Gaia ephemeris, eclipse fits and a pixel-level test. Gaia already knew these stars are binaries; what we add is that they eclipse, with TESS ephemerides and eclipse depths/durations. Data: Zenodo v4 [10.5281/zenodo.24890386](https://doi.org/10.5281/zenodo.24890386).
- **Gaia DR4 × TESS, extended** ([stage 8](exoplanet-search/08-gaia-dr4-grazing/)): orbits that stage 7 cut (i = 60-120°, larger inclination errors, fainter stars, giants). Eclipses recorded and measured for the first time in 230 more Gaia binaries (after catalogue, TOI and SIMBAD checks). Total 413. Data: Zenodo v5 [10.5281/zenodo.24923266](https://doi.org/10.5281/zenodo.24923266).
- **Circumbinary planets** ([stage 9](exoplanet-search/09-circumbinary-planets/)): extra transits and eclipse-timing variations searched in the 413 systems; nothing convincing found.
- **Own TESS finds**: BD+66 1046 (eclipses in a known Gaia binary, submitted to VSX) and UCAC4 119-010379 (new eccentric EB, VSX draft).
- **Gaia DR4 transit candidates** ([stage 6](exoplanet-search/06-gaia-dr4-transits/)): 15 not-yet-TOI signals confirmed in TESS, 2 pass every follow-up check.

Each project keeps its own status in its folder README.

Dependencies: `pip install -r requirements.txt`
