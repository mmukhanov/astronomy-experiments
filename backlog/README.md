# Backlog — potential tasks

Ideas for discoveries from public data, roughly ordered by chance of a real result. Created 2026-12-06.
Each task, once started, gets its own project folder with its own status README; tick it here and link the folder.

## Open threads (short)

- [ ] **Zenodo v4** — add the 28 systems from stage 7e and `physical_parameters.csv` to record 24878204
      (approved by Mikhail 2026-12-06; Zenodo was not responding, retry scheduled).
- [ ] **VSX: BD+66 1046** — submitted 2026-12-05, awaiting moderator; check status 2026-12-08.
- [ ] **VSX: UCAC4 119-010379** — draft saved; submit from *My Submissions* when the new-account limit lifts
      (drafts expire after 60 days, i.e. ~2027-02-03).
- [ ] **VSX bulk upload** of the 183 new eclipsing binaries from stage 7 — ask VSX moderators about the preferred route first.
- [ ] Physical parameters for the 28 stage-7e systems (same script as for the 155).

## Understand and observe

- [ ] **Plain-language explainer** of stage 7: how Gaia orbits + TESS eclipses find binaries, what each check means,
      with figures for one or two systems.
- [ ] **Eclipse forecast for Warsaw**: upcoming eclipses of the bright new systems (date, time, altitude, depth), e.g.
      TIC 405522482 (T = 7.9, depth ~1 %) — to observe them ourselves.
- [ ] **Gallery page**: all 183 systems with a sky image (hips2fits cutout), TESS light curve and parameters.

## New searches — highest chance

- [ ] **Grazing eclipses at lower inclinations.** Stage 7 used Gaia DR4 orbits with i close to 90°. Extend to
      i = 80-88° (thousands more orbits): shallow, V-shaped eclipses that catalogs may have missed. Pipeline exists.
- [ ] **Gaia epoch photometry, reversed.** Systems whose Gaia DR4 per-epoch photometry shows dips at the orbital
      period but which are not flagged as eclipsing. Gaia's resolution rules out blends that TESS cannot.
- [ ] **Changing eclipse depth / disappearing eclipses** (orbit precessing because of a third body): compare early
      and recent TESS sectors for the stage-7 systems and the known EBs. Each such system is a paper on its own.
- [ ] **Apsidal-motion timing** for TIC 405522482 and 150317838 (secondary-eclipse phase differs from the Gaia
      prediction; needs a proper error on ω first).
- [ ] **Low-mass companions**: the 9 systems with m2 < 0.3 M☉ (TIC 305762557, 293504894, ...) — light-curve model
      to get the M-dwarf radius relative to the primary.

## New searches — medium chance

- [ ] **Rubin LSST alerts** (public since 2026-02-24, brokers Lasair / ALeRCE / Fink). Pick a niche the robots skip:
      slow Galactic variables, eclipsing binaries in our TESS fields, flares on nearby M dwarfs. Check broker filters first.
- [ ] **Euclid DR1-Foundation: nearby brown dwarfs** (NIR colours + Gaia DR4 proper motion; SPHEREx spectra to confirm).
- [ ] **Euclid DR1-Foundation: strong lenses missed by the pipeline** (minus the ~15,000 known candidates).

## New searches — low chance

- [ ] **Single-transit long-period planets in TESS** — crowded field, and a single transit stays a candidate without
      follow-up.

See also: [data-releases-roadmap](../data-releases-roadmap/) for release dates,
[exoplanet-search](../exoplanet-search/) for the finished stages.
