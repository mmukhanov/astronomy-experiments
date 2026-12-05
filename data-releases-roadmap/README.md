# Data releases roadmap (2026–2031) and what we do with each

Status file for the roadmap. Checked on **2026-12-05**; dates after today are plans of the missions and can slip.

## Already public — usable now

| Date | Release | What is in it | Our use |
|---|---|---|---|
| 2026-12-02 | **Gaia DR4** (66 months) | ~2.8 bn sources, ~2 bn with astrometry/photometry, **epoch (per-observation) data**, ~85 M radial velocities, binary orbits, 23 new dormant black holes, several thousand exoplanet candidates (astrometric) | **Priority 1** (see plan) |
| 2026-11-12 | **Euclid DR1-Foundation** | ~1900 deg², >900 M galaxies, ~160 M spectra, ~15,000 strong-lens candidates | Priority 2 and 3 |
| 2026-11 (scheduled) | **SPHEREx** all-sky spectral cubes, year 1 (102 channels, 0.75–5 µm) | low-resolution spectrum of every point of the sky; calibrated images appear within 2 months of observation | spectral confirmation of brown-dwarf candidates (methane/water bands) — release not yet verified as published |
| 2026-09 | SDSS DR20 | BOSS + first southern SDSS-V spectra, Milky Way Mapper (1.5 M stars), Black Hole Mapper (~500k) | spectra cross-checks |
| 2026-07-31 | eROSITA-DE DR2 | ~2 M X-ray sources, western Galactic hemisphere | X-ray check of active stars / binaries |
| 2026-06-24 | Euclid Q2 | Galactic bulge, 60 M stars, microlensing fields | later |
| 2026-03 | LOFAR LoTSS DR3 | 144 MHz radio survey of the northern sky | radio counterparts |
| since 2026-02-24 | **Rubin LSST alerts** | public real-time alert stream (via brokers: Lasair, ALeRCE, Fink, ...) | transient hunting, no data rights needed |
| continuous | TESS (new sector every ~27 d at MAST) | 2-min and FFI light curves | ongoing exoplanet-search project |

## Coming up

| When | Release | Notes |
|---|---|---|
| 2026-12-15 | Rubin DP2 complete (visit + difference images) | Rubin previews are proprietary for 2 years; whether Mikhail has access is **not checked** |
| 2027-01 | Roman Space Telescope science operations start | launched 2026-08-30; first public data date **unknown** |
| 2027-01…03 | PLATO launch window (+ ~3 months commissioning) | public data policy **unknown** |
| mid-2027 (ESA: 16 June 2027) | **Euclid DR1 complete** | cosmology-grade products |
| 2027-08 | SPHEREx High Reliability Source Catalog (1st) | time-resolved spectra of bright stars/galaxies |
| 2027-12 | SPHEREx year-2 cubes + reprocessed images | |
| 2028-01 | SPHEREx source catalog (2nd) | |
| 2028 H2 | eROSITA-DE DR3 | |
| 2028-07…11 | **Rubin DR1** (first survey year) | |
| 2029-03 | Euclid DR2 | |
| ≥ end 2030 | Gaia DR5 (full 10.5 years, final catalogue) | |
| 2031-10 | Euclid DR3 | |

## Plan

1. **Gaia DR4 × our TESS finds (now).** Epoch photometry/astrometry and orbit solutions for BD+66 1046 and TIC 41336167
   (orbit, masses, maybe eclipses in Gaia photometry → strengthens both VSX entries). Then: take Gaia DR4 astrometric
   exoplanet candidates and search their TESS light curves for transits/eclipses with our pipeline — new project folder.
2. **Euclid DR1-F: nearby brown dwarfs (now).** Colour selection in Euclid NIR + proper motion from Gaia DR4 / 2MASS;
   spectral check with SPHEREx cubes. Success not guaranteed.
3. **Euclid DR1-F: strong lenses missed by the pipeline (now).** Automated search on image cutouts, minus the 15,000
   known candidates.
4. **Rubin alerts (any time).** Pick a niche (e.g. eclipsing binaries or flares in our TESS fields) and watch via a broker.
5. **Re-run each project on the next release** (Euclid DR1 mid-2027, SPHEREx 2027, Rubin DR1 2028).

Access note: IRSA, ESA archives and Zooniverse are not reachable from the cloud container — data goes through the
built-in browser in the Claude desktop app (the app must be open).

## Sources
- Gaia: https://www.cosmos.esa.int/web/gaia/release , https://newspaceeconomy.ca/2026/12/02/esa-gaia-dr4-release-2-8-billion-sources/
- Euclid: https://euclid.caltech.edu/page/data-release-timeline , https://www.cosmos.esa.int/web/euclid/dr1-timeline
- Rubin: https://rubinobservatory.org/for-scientists/data-products/recent-data-releases , https://rubinobservatory.org/for-scientists/resources/early-science
- SPHEREx: https://spherex.caltech.edu/page/data-products
- Roman: https://www.scientificamerican.com/article/nasas-nancy-grace-roman-telescope-glimpses-its-first-cosmic-light/
- PLATO: https://www.cosmos.esa.int/web/plato/status-and-history
- eROSITA: https://erosita.mpe.mpg.de/erass/
- SDSS DR20: https://www.universetoday.com/articles/the-20th-data-release-dr-20-of-the-sloan-digital-sky-survey-sdss-is-here
- LoTSS DR3: https://arxiv.org/abs/2602.15949
