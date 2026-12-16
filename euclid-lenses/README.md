# Euclid DR1: strong-lens candidates from spectra

Status (2026-12-15, night): **closed.** The spectroscopic route works but is weak: it enriches known lenses only ~2× over a plain bright-early-type sample and recovers ~1 % of all ECLIPSE A/B in the area (~3 % of those that pass the same photometric cuts). Not worth a full-sky run for an amateur.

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

## First box (RA 55-60, Dec -50 to -45, ~18 deg²), 2026-12-15

Rank-0 z_spec 0.9-1.8 with prob > 0.99 and an Hα line S/N > 10, photo-z 0.2-0.7, z_spec − z_phot > 0.6,
H < 19.0 AB, extended: **190 objects**. VIS cutouts (20″, sas-cutout service) of the 16 with the strongest lines:
all are ordinary spiral, disc or interacting galaxies, or ellipticals with close neighbours; no arcs or rings.

Lesson: spirals have their own emission lines, which the pipeline can misread as high-z Hα. Next pass adds the
Euclid Zoobot morphology (`dr1.mer_morphology_wide_survey`): smooth fraction > 0.6 and VIS Sérsic index > 2.5,
so that only early-type galaxies (which should have no lines of their own) remain. A 15°×10° box times out
(60 s sync limit), so the search runs over 5°×2.5° boxes: RA 40-70, Dec -65 to -40 first (59 boxes).

## Morphology-cut pass, RA 40-70, Dec -65 to -40 (≈ 500 deg²), 2026-12-15

With the early-type cut: **4,174 galaxies** have a rank-0 Hα redshift 0.9-1.8 well above their photo-z. VIS
cutouts of the 48 with the strongest lines: most are contamination (a neighbour, a star, a satellite trail in the
field), a few are spirals the morphology cut let through, and one is a clear strong lens:

**Euclid DR1 J033354.070-415447.68** (RA 53.47529, Dec -41.91325): early-type galaxy, photo-z 0.66, with four
knots / an arc around it at ~0.7-0.9″ (Einstein-cross-like); Euclid spectrum gives Hα at z = 1.77 (line S/N 57),
i.e. the background source.

Check against the Euclid DR1 strong-lens catalogue (ECLIPSE, Zenodo 10.5281/zenodo.19654904, 26,662 graded
systems over 2,000 deg²): it is **EUCL-DR1-L014902, grade A**, first published by Inchausti et al. 2026
(2026ApJ..1008..102I). So it is not new, but it shows that the spectroscopic route finds real lenses. The ECLIPSE
object catalogue has no source redshift column; whether z_s = 1.77 is already published is not checked yet.

Next: rerun the pass keeping all rows, cross-match all 4,174 with ECLIPSE (A/B/C/X), measure how many known lenses
the method recovers, and inspect the brightest systems that are not in ECLIPSE.

## Cross-match with ECLIPSE and verdict, 2026-12-15 night

Rerun of the morphology-cut pass over RA 40-70, Dec -65 to -40 (2.5°×1.25° boxes): **4,199 galaxies**.
Matched to ECLIPSE within 3″: 15 grade A, 9 grade B, 8 grade C, 1 grade X; 4,166 not in ECLIPSE.

Base rate for comparison (4 random boxes, same photometric and morphology cuts, no spectroscopic cut): 5,701
galaxies, 15 of them ECLIPSE A/B → 0.26 %. Our spectroscopic selection: 24 / 4,199 = 0.57 %. **Enrichment ≈ 2×.**
The scanned region holds 3,060 ECLIPSE A/B systems; the selection catches 24 of them.

Why it is weak: in slitless spectra the "second redshift" is far more often a neighbour's line, a mis-identified
line or a star-forming feature of the galaxy itself than a lensed background source; a lens's arcs are faint and
sit ~1″ from a bright galaxy, so their line rarely dominates the extracted spectrum.

What stays useful: the Euclid pipeline redshift as a possible **source redshift** for known lenses, e.g.
EUCL-DR1-L014902 (z_s = 1.77, line S/N 57), L016333 (1.77), L019355 (1.70), L015425 (1.52), L009629 (B, 1.32).
These would need a check that the line really comes from the arcs (dispersion direction, neighbours) before
being quoted; and the ECLIPSE papers may already use them (not checked).

No new lens claimed.

## Source redshifts for ECLIPSE lenses? (2026-12-16)

ECLIPSE D (arXiv:2611.15877) says it does not publish source redshifts and uses no Euclid NISP spectroscopic
redshifts. So we tried: for the 15,072 ECLIPSE A/B lenses (13,581 with a MER object id), rank-0 SPE redshift,
photo-z and line features from the Euclid archive.

**Sanity check first, and it fails.** 134 of these lenses have a DESI spectroscopic redshift of the lens galaxy.
Euclid's rank-0 SPE redshift agrees with DESI (|Δz| < 0.02) for **1** of them; for **125** it is more than 0.3 higher.
The SPE pipeline is built for Hα emitters at z ≈ 0.9-1.8 and, for bright passive galaxies with no lines, it still
returns a redshift in that window. So "z_spec ≫ z_phot" mostly reflects the pipeline, not a background source. This
also explains why the two-redshift lens search above was only ~2× better than random.

Requiring a strong Hα line at rank 0 (S/N > 8, prob > 0.95, z_spec > z_lens + 0.3) leaves **346 lenses** (176 A,
170 B), 2.5 % of the sample, against ~1.2 % for bright early-type galaxies in general: again only ~2× enriched, so
roughly half of these lines may be real source lines and half pipeline artefacts or neighbours. The strongest
(line S/N > 40), as candidates only:

| ECLIPSE | Grade | z_lens | z_spec (Hα) | Line S/N |
|---|---|---|---|---|
| L014548 | A | 0.27 (phot) | 1.559 | 155 |
| L014707 | B | 0.56 (phot) | 1.710 | 147 |
| L016375 | A | 0.22 (phot) | 1.268 | 114 |
| L014902 | A | 0.66 (phot) | 1.774 | 57 |
| L015270 | A | 0.97 (phot) | 1.651 | 52 |
| L015674 | A | 0.22 (phot) | 1.781 | 49 |
| L019333 | A | 0.62 (phot) | 1.284 | 47 |
| L013727 | B | 0.62 (phot) | 1.029 | 46 |
| L006293 | A | 0.26 (phot) | 1.133 | 45 |
| L011335 | B | 0.70 (phot) | 1.331 | 43 |
| L007081 | B | 0.54 (phot) | 1.366 | 42 |
| L015173 | A | 0.74 (phot) | 1.515 | 40 |

Not publishable as source redshifts without checking each 2D spectrum (does the line sit on the arcs, is there a
neighbour along the dispersion direction), which needs the SIR spectral frames. Recorded here as a lead.
