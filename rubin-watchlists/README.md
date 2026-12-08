# Rubin (LSST) alerts on our Gaia binaries — Lasair watchlists

**Started:** 2026-12-07 · **Status (2026-12-08): 4 watchlists + 4 e-mail filters active on Lasair (lasair.lsst.ac.uk,
user mmukhanov); no matches yet.**

## What

The 802 faint Gaia DR4 binaries of [stage 11](../exoplanet-search/11-gaia-epoch-eclipses/) (G = 14.5-18, eclipse
geometrically likely, eclipse not catalogued) are too faint for TESS. Rubin covers the southern sky to ~24 mag, so its
alerts can catch their eclipses. The 496 with Dec < +15° are on Lasair watchlists (radius 1″):

| Watchlist | Stars | Lasair | E-mail filter |
|---|---|---|---|
| test 6 (stage-11 systems with possible Gaia dips) | 6 | /watchlists/1282/ | /filters/1550/ |
| part 1/3 | 164 | /watchlists/1285/ | /filters/1553/ |
| part 2/3 | 163 | /watchlists/1288/ | /filters/1556/ |
| part 3/3 | 163 | /watchlists/1289/ | /filters/1559/ |

Watchlist names: G + Gaia DR4 source_id split by an underscore. Filters: `objects.nDiaSources >= 1`, trigger on new
alert, daily e-mail digest.

## Limits

- Rubin issues an alert only when a source changes brightness in the difference image, i.e. a match needs Rubin to
  observe a star during an eclipse.
- Stars brighter than ~16 mag may be saturated in Rubin images (threshold for these stars not checked).
- Note: the Lasair documentation's sign-up link (lasair-lsst.lsst.ac.uk) leads to Lasair-ZTF; the Rubin instance is
  lasair.lsst.ac.uk.
