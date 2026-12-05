# VSX submission package — BD+66 1046 (TIC 233206302, TYC 4212-412-1)

Eclipses discovered in TESS-SPOC FFI data (see [../02-tess-cvz-faint](../02-tess-cvz-faint/)).

**Gaia DR4 update (2026-12-05):** the new Gaia DR4 orbit is edge-on (i = 91.8°) and predicts these eclipses —
see [../05-gaia-dr4-crosscheck](../05-gaia-dr4-crosscheck/). The remarks below include it.

**Novelty check (2026-11-27):**
- SIMBAD (Harvard mirror, CDS was down): BD+66 1046, type *SB\** — a **known single-lined spectroscopic binary**
  from the Gaia DR3 non-single-star catalog (2022yCat.1357....0G) with **P = 28.295991 d**. Our eclipse period
  28.2915 ± 0.0010 d agrees, so the eclipses come from the same companion. Spectral type K2.
- No eclipses reported anywhere: not in VSX (60″ cone search), not in the Villanova TESS EB catalog, not a TOI/CTOI,
  no literature on this star apart from catalogs (SIMBAD lists 6 catalog references, none on variability).
- So the submission is: **known SB1, newly discovered eclipses** — a valid new VSX entry (type EA).
- Not checked: Gaia DR3 photometric variability tables (`vari_eclipsing_binary`) — the Gaia archive is offline for
  DR4 preparation. A moderator may check it.

## Values for the VSX "New Star" form

| Field | Value |
|---|---|
| Name | **BD+66 1046** (oldest established designation, primary SIMBAD ID) |
| Cross-IDs | TYC 4212-412-1; TIC 233206302; Gaia DR3 1633506668333639808; 2MASS J17441851+6634549; GSC 04212-00412; PPM 20560 |
| Position (J2000) | **17 44 18.52 +66 34 54.9** (Gaia, ICRS epoch J2000, as in SIMBAD) |
| Constellation | Draco |
| Variability type | **EA** (moderators may refine it, e.g. add /GS for the giant component) |
| Max magnitude | **9.68 V** (TIC v8 catalog V, out of eclipse) |
| Min magnitude | primary eclipse amplitude **0.009 mag in TESS band** (secondary 0.0013 mag). If the form needs an absolute value: 8.762 TESS (max 8.753 TESS) |
| Period | **28.2915 ± 0.0010 d** |
| Epoch (Min I) | **HJD 2460294.777 ± 0.008** (= BJD_TDB 2460294.7776) |
| Eclipse duration | D ≈ 0.037 P (≈ 25 h); secondary at phase ≈ 0.515 (slightly eccentric, e·cosω ≈ 0.02) |
| Spectral type | K2 (SIMBAD); TIC v8: Teff 4731 K, R = 4.79 R☉ → K giant |
| Discoverer | your name / your VSX username |
| Data source | TESS (TESS-SPOC FFI light curves, Caldwell et al. 2020, RNAAS 4, 201) |

### Remarks (paste into the form)

> Known SB1 (Gaia DR3 NSS, P = 28.295991 d); eclipses are new. Gaia DR4 astro-spectroscopic orbit (2026) gives
> i = 91.8 +/- 2.3 deg, e = 0.026, omega = 19.7 deg (predicted secondary phase 0.516, observed ~0.515) and
> M2 = 0.37 Msun, consistent with the observed eclipses. Detached eclipsing binary with a K2 giant primary
> (TIC v8: Teff 4731 K, R = 4.79 Rsun, Tmag 8.75). Eclipse period 28.2915 +/- 0.0010 d agrees with the Gaia SB1 period.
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
3. **Novelty check — done by Claude on 2026-11-27** (see top of this file). Optional re-check right before
   submitting: VSX *Search* by coordinates `17 44 18.52 +66 34 54.9`, radius 2′ → should return nothing.
   SIMBAD mirror that works: https://simbad.harvard.edu/simbad/sim-id?Ident=BD%2B66%201046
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
