# VSX submission package — TIC 233206302 (TYC 4212-412-1)

A new detached eclipsing binary with a red-giant primary, found in TESS-SPOC FFI data
(see [../02-tess-cvz-faint](../02-tess-cvz-faint/)). Not listed in VSX (60″ cone search, 2026-11-26),
not in the Villanova TESS EB catalog, not a TOI/CTOI.

## Values for the VSX "New Star" form

| Field | Value |
|---|---|
| Name | **TYC 4212-412-1** (existing catalog ID; VSX prefers established designations) |
| Cross-IDs | TIC 233206302; 2MASS J17441851+6634549; Gaia DR2 1633506668332874880 (from TIC v8 — confirm the DR3 ID before submitting, see step 3) |
| Position (J2000) | **17 44 18.52 +66 34 54.9** (RA 266.0771703°, Dec +66.5819124°, TIC v8 / Gaia, epoch 2000) |
| Constellation | Draco |
| Variability type | **EA** (moderators may refine it, e.g. add /GS for the giant component) |
| Max magnitude | **9.68 V** (TIC v8 catalog V, out of eclipse) |
| Min magnitude | primary eclipse amplitude **0.009 mag in TESS band** (secondary 0.0013 mag). If the form needs an absolute value: 8.762 TESS (max 8.753 TESS) |
| Period | **28.2915 ± 0.0010 d** |
| Epoch (Min I) | **HJD 2460294.777 ± 0.008** (= BJD_TDB 2460294.7776) |
| Eclipse duration | D ≈ 0.037 P (≈ 25 h); secondary at phase ≈ 0.515 (slightly eccentric, e·cosω ≈ 0.02) |
| Spectral type | not available (TIC v8: Teff 4731 K, R = 4.79 R☉ → K giant) |
| Discoverer | your name / your VSX username |
| Data source | TESS (TESS-SPOC FFI light curves, Caldwell et al. 2020, RNAAS 4, 201) |

### Remarks (paste into the form)

> Detached eclipsing binary with a red-giant primary (TIC v8: Teff 4731 K, R = 4.79 Rsun, Tmag 8.75).
> Discovered in TESS-SPOC FFI PDCSAP light curves, sectors 58, 59, 60, 73–81, 85, 86 (2022–2024).
> 9 primary eclipses timed (linear ephemeris rms 0.025 d). Primary eclipse depth 0.83–0.90% (0.009 mag)
> in TESS band, rounded bottom, duration ≈ 25 h; secondary eclipse 0.12% (0.0013 mag), flat-bottomed (total
> occultation of the companion), at phase ≈ 0.515. Depth is consistent across sectors with different
> apertures, and the flux-weighted centroid shift in eclipse is 0.2–4 millipixel in 7 of 9 eclipses,
> versus ≈ 20 mpix expected if the nearest possible contaminant (TIC 233206297, Tmag 12.67, 50″ away)
> were the source — the eclipses are on target. Estimated companion radius ≈ 0.4 Rsun (M dwarf).

## Files to attach (VSX allows two in the form; save a draft to add more)

1. `tic233206302_lightcurve.png` — time vs magnitude (required)
2. `tic233206302_phase.png` — phase plot (required when a period is given)

## Step by step

1. **Create an AAVSO account** (free): https://www.aavso.org/user/register — then log in to VSX
   at https://www.aavso.org/vsx with the same account.
2. **Read the submission rules** once: https://www.aavso.org/vsx/index.php?view=about.notice
   (one point to keep in mind: max 5 submissions per user per week; drafts left for 60 days are deleted).
3. **Re-check it is new** (takes 2 minutes):
   - VSX: *Search* → by coordinates `17 44 18.52 +66 34 54.9`, radius 2′ → should return nothing.
   - SIMBAD: https://simbad.cds.unistra.fr/simbad/sim-id?Ident=TYC+4212-412-1 — look at the object type and at
     *Gaia DR3* ID; if the type says *EB\** or a variability catalog lists it, stop — it is already known.
   - Gaia DR3 eclipsing-binary catalog in VizieR (`I/358/veb`), same coordinates, 5″.
   (These two CDS services were down when I checked on 2026-11-26.)
4. **Submit:** VSX → *Submit* → *New Star Form*. Fill the fields from the table above, paste the remarks,
   attach the two PNG files, submit.
5. **Wait for moderation.** A moderator checks identity, variability and novelty, and may ask questions
   by e-mail — the answers are in this folder. Approved stars get a VSX entry with you as discoverer.

## Caveats worth knowing before submitting

- Magnitudes in the TESS band are relative (PDCSAP, detrended); the V-band amplitude is not measured.
- Eclipse times come from a symmetry fit on 10-min binned data; uncertainties are ~0.03 d per eclipse.
- Points slightly brighter than the baseline just after some primary eclipses are detrending artefacts near
  sector edges (sectors 78–79), not real brightenings.

## Reproduce

`python make_plots.py` (needs numpy, matplotlib). The binned light curve is in
`../02-tess-cvz-faint/results/tic233206302_lc_binned.csv`.
