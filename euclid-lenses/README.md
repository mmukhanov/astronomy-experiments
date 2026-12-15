# Euclid DR1: strong-lens candidates from spectra

Status (2026-12-15): plan written, first query running.

## Idea

Euclid's lens searches so far work on images. A different route, used by SLACS with SDSS: a galaxy spectrum that
mixes two redshifts. A massive foreground galaxy (the lens, z ≈ 0.2-0.7) gives the continuum; a star-forming
background galaxy behind it (z ≈ 1-1.8) adds an emission line (Hα falls in the NISP red grism, 1.2-1.9 µm, for
z ≈ 0.9-1.8). In Euclid's catalogue such an object would show up as a **spectroscopic redshift far above its
photometric redshift**: the photo-z follows the bright lens, the spectro-z locks on to the background line.

## Selection (first pass)

- `dr1.spectro_z_spe_galaxy_candidates_wide_survey`, rank 0, `spe_z_prob` > 0.99, z_spec 0.9-1.9
- `dr1.phz_photo_z_wide`: photo-z median 0.15-0.7, and z_spec − z_phot > 0.6
- `dr1.mer_catalogue_wide_survey`: extended (`point_like_prob` < 0.1), bright in H (> 30 µJy, H < 20.2 AB)

## Main problem

Slitless spectra overlap: a neighbour's line falls on the target's trace. Most catalogue z_spec ≫ z_phot cases will
be contamination or wrong redshifts, not lenses. Vetting per candidate:
1. Euclid cutout (VIS): arcs or a ring around the galaxy, and no bright neighbour along the dispersion direction.
2. Spectrum: continuum of an early-type galaxy at z_phot plus one clean emission line.
3. Not already in the Euclid Q1/DR1 lens catalogues (~15,000 candidates) or SLACS/SL2S.

## Honest odds

Low. Spectroscopic lens searches need deep spectra with high S/N on the lens continuum; Euclid wide-survey
spectra are shallow, and contamination is high. A handful of good candidates would already be a success.
