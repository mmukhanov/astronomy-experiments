# Backlog — potential tasks

Ideas for discoveries from public data, roughly ordered by chance of a real result. Created 2026-12-06.
Each task, once started, gets its own project folder with its own status README; tick it here and link the folder.

## Open threads (short)

- [x] **Zenodo v4** — published 2026-12-06, DOI 10.5281/zenodo.24890386 (183 systems + physical parameters).
- [ ] **VSX: BD+66 1046** — submitted 2026-12-05, still status "New" on 2026-12-09, no review e-mail by 2026-12-25; draft UCAC4 119-010379 waits until the first submission is reviewed.
- [ ] **VSX: UCAC4 119-010379** — draft saved; submit from *My Submissions* when the new-account limit lifts. **Deadline 2027-01-15**: AAVSO freezes VSX 1.0 for VSX 2.0 (e-mail of 2026-12-14); unsubmitted drafts are deleted after that date.
      (drafts expire after 60 days, i.e. ~2027-02-03).
- [ ] ~~**VSX bulk upload**~~ — closed by AAVSO: from 2026-12-14 VSX 1.0 accepts no unsolicited bulk submissions; revisit when VSX 2.0 opens (aimed for mid-2027, with a training step for all contributors).
- [x] Physical parameters for the 28 stage-7e systems — done 2026-12-07 (all 183 in `physical_parameters.csv`).

## Understand and observe

- [x] **Plain-language explainer** of stage 7 — done 2026-12-06 (Claude artifact "Как мы нашли 183 двойные"): how Gaia orbits + TESS eclipses find binaries, what each check means,
      with figures for one or two systems.
- [x] **Eclipse forecast for Warsaw** — *done 2026-12-07, [observing/eclipse-forecast-warsaw](../observing/eclipse-forecast-warsaw/): 11 fully observable eclipses Dec 2026 – Mar 2027*: upcoming eclipses of the bright new systems (date, time, altitude, depth), e.g.
      TIC 405522482 (T = 7.9, depth ~1 %) — to observe them ourselves.
- [x] **Gallery page** — *done 2026-12-07, [gallery](../gallery/) (Claude artifact; sky image as a link, no TESS light curve yet)*: all 183 systems with a sky image (hips2fits cutout), TESS light curve and parameters.

## Back to exoplanets

No new planets so far: stages 1-7 found eclipsing binaries, and the two best planet-like signals are Gaia's own
transit candidates. Ways back to planets, ordered by chance:

- [ ] **Circumbinary planets around our 183 eclipsing binaries.** Kepler's circumbinary planets orbit binaries with
      P = 7-41 d; TESS has found only a few. Our systems have P = 14-149 d and precise ephemerides: mask the eclipses,
      search the residual light curves for extra transits (over one or both stars, non-periodic for circumbinary orbits)
      and for eclipse-timing variations.
- [x] **Planet or not: TIC 190943559 and TIC 146812393** — *done 2026-12-16 with Gaia DR4 epoch RVs (DataLink
      `RETRIEVAL_TYPE=EPOCH_PARAMETERS_RVS_SINGLE`; the list of retrieval types comes from
      `/data-server/datalink/links?ID=Gaia DR4 <source_id>`).*
      **TIC 146812393 is not a planet:** 50 valid RVS epochs over 1,946 d (median error 7.7 km/s); a blind RV
      periodogram peaks at 9.709 d, the TESS period, and the RV curve is in phase with the TESS transits (offset 0.02
      cycles). K = 11.7 ± 1.4 km/s, Δχ² = 71 against a constant RV → M2 = 0.135 ± 0.017 M☉ for M1 ≈ 1.1 M☉: a late M
      dwarf, consistent with the 1.8 R_J radius from the transit depth.
      **TIC 190943559:** 39 epochs, median error 21 km/s (hot star, broad lines); K = −1.9 ± 5.0 km/s, so
      K < 15 km/s (3σ) → M2 < 0.21 M☉ for M1 ≈ 1.8 M☉. A planet, a brown dwarf or a very low-mass star are all still
      allowed.
- [ ] **Transits of Gaia astrometric planet candidates (368)** — already tested in stage 7 without a planet-like match;
      low chance, only worth repeating with new TESS sectors.

## New searches — highest chance

- [x] **Grazing eclipses / stars excluded from stage 7** — *done 2026-12-07, [stage 8](../exoplanet-search/08-gaia-dr4-grazing/): eclipses recorded in 230 more Gaia binaries; Zenodo v5 published 2026-12-07, DOI 10.5281/zenodo.24923266*:
      Gaia DR4 orbits with i = 60-120° that stage 7 cut (giants, σ(i) = 3-8°, G = 13.5-14.5), eclipse condition from each
      star's own Gaia radius; 5,836 orbits with eclipse probability ≥ 0.5 being searched in TESS.
- [x] **Gaia epoch photometry, reversed.** — *tried 2026-12-07 on faint (G 14.5-18) orbits, [stage 11](../exoplanet-search/11-gaia-epoch-eclipses/): no signal above false alarms; 4 long-period systems worth a look* Systems whose Gaia DR4 per-epoch photometry shows dips at the orbital
      period but which are not flagged as eclipsing. Gaia's resolution rules out blends that TESS cannot.
- [x] **Changing eclipse depth / disappearing eclipses** — *first pass done 2026-12-07, [stage 10](../exoplanet-search/10-eclipse-depth-changes/): no convincing change in 143 systems* (orbit precessing because of a third body): compare early
      and recent TESS sectors for the stage-7 systems and the known EBs. Each such system is a paper on its own.
- [ ] **Apsidal-motion timing** for TIC 405522482, 150317838 and 76136920 (secondary-eclipse phase differs from the Gaia
      prediction; needs a proper error on ω first).
      *Checked 2026-12-07:* TESS light curves exist for only 2 sectors of each (405522482: S56, S83; 150317838: S15,
      S49; 76136920: S52 QLP, S79), with 0-3 measurable secondary eclipses — too few to measure a change of the
      secondary phase. Needs new TESS sectors or ground-based timing of the secondary eclipses.
- [x] **Low-mass companions** — *first pass 2026-12-07, [stage 12](../exoplanet-search/12-low-mass-companions/): M-dwarf radii for 4 systems (0.17-0.29 R☉), no error bars yet*: the 9 systems with m2 < 0.3 M☉ (TIC 305762557, 293504894, ...) — light-curve model
      to get the M-dwarf radius relative to the primary.

## New searches — medium chance

- [ ] **Rubin LSST alerts** — *in progress, [rubin-watchlists](../rubin-watchlists/): 496 faint Gaia binaries on Lasair watchlists with daily e-mail since 2026-12-08* (public since 2026-02-24, brokers Lasair / ALeRCE / Fink). Pick a niche the robots skip:
      slow Galactic variables, eclipsing binaries in our TESS fields, flares on nearby M dwarfs. Check broker filters first.
- [ ] **Euclid DR1-Foundation: nearby brown dwarfs** — *in progress, [euclid-brown-dwarfs](../euclid-brown-dwarfs/): 5 T dwarfs with Euclid spectra and proper motions, not in SIMBAD or UltracoolSheet v2.1; literature after July 2025 not checked* (NIR colours + Gaia DR4 proper motion; SPHEREx spectra to confirm).
- [ ] **Euclid T dwarfs: confirm and write up** — *2026-12-10: 3 of 5 are known DES photometric candidates (Carnero Rosell+ 2019); 2 still unlisted (J1008+75, J0404-64)*; next: VizieR / literature check of the remaining 2
      (CDS down, CfA mirror slow on 2026-12-09), then a short RNAAS note if they hold up (submitting is Mikhail's call).
- [ ] **Euclid + CatWISE: Y dwarfs** — *2026-12-11: no Y dwarf among 60 candidates; 6 known late T recovered; one new T7 candidate, Euclid J172327.0+553439.0 (~29 pc)*; first pass was: same spectral method pushed to colder objects (strong CH4 and H2O,
      very red W1-W2, high proper motion). Low chance (~5-10 %), but a new Y dwarf within 20 pc would be a notable find.
- [x] **Brown-dwarf companions to Gaia stars** — *done 2026-12-15: no common-proper-motion companion within 30' for the six Euclid T dwarfs*; was: common proper motion between the Euclid T/L candidates
      and Gaia DR4 stars; a companion gives distance and age for free.
- [x] **Euclid DR1: strong lenses missed by the pipeline** — *done 2026-12-15, [euclid-lenses](../euclid-lenses/): spectroscopic two-redshift route tested on ~500 deg²; recovers grade-A ECLIPSE lenses but only ~2× enrichment and ~1 % recovery of known A/B lenses; no new lens claimed. ECLIPSE (Zenodo 10.5281/zenodo.19654904) has 15,072 A+B over 2,000 deg².*

## New searches — low chance

- [ ] ~~**Gaia DR4 astrometric planet-mass companions**~~ — *pre-empted: the Gaia team published `gaiadr4.gaia_exoplanet_candidates` (9,595 rows).*
      Replaced by [stage 13](../exoplanet-search/13-gaia-astrometric-transits/): do any edge-on astrometric candidates transit in TESS? *Done 2026-12-15: null result (169 sources; strong signals were Gaia-rejected EBs or scattered light).*

- [ ] **Single-transit long-period planets in TESS** — crowded field, and a single transit stays a candidate without
      follow-up.


## Top 20 "first discovery" ideas (added 2026-12-16)

Picked for: public data we can reach from a browser, a niche the survey pipelines skip, and a result that would be
ours. Odds are honest guesses. "We have" = code or experience from earlier stages.

Data situation (checked 2026-12-16): Gaia DR4 public since early December 2026 (epoch astrometry, epoch photometry,
epoch RVs via DataLink); Euclid DR1 public (images, spectra, ECLIPSE lens catalogue); SPHEREx weekly quick releases
and DR1 (Nov 2026, spectral images 0.75-5 µm, all sky); TESS through sector ~104; Rubin public alerts via brokers
(DP2 images are for data-rights holders only); Roman launched autumn 2026, no science data yet.

| # | Idea | Data | Why it could be a first | Odds | Wow |
|---|---|---|---|---|---|
| 1 | *2026-12-26: first pass done — no candidate; Gaia's own `bh_two_body_orbit` (126 rows) covers the clean cases; see [gaia-dormant-bh](../gaia-dormant-bh/)* **Dormant black holes / neutron stars in Gaia DR4 epoch RVs**: stars with large RV scatter but no published orbit; fit orbits ourselves, keep dark companions > 3 M☉ | Gaia DR4 `EPOCH_PARAMETERS_RVS_SINGLE` + `rv_chisq`-type stats | DR4 published orbits for the clean cases; the "failed" ones are left to everyone | low | very high |
| 2 | ~~*2026-12-24: first look — no route without imaging/RVs, see [gaia-dr4-accelerations](../gaia-dr4-accelerations/)*~~ **Long-period companions from Gaia DR4 epoch astrometry** of nearby M dwarfs and white dwarfs (curved motion the DR4 pipeline only flagged as acceleration) | `EPOCH_ASTROMETRY` | 66 months of positions per star are new; few groups will refit them star by star soon | medium | high (brown dwarf or giant planet around a nearby star) |
| 3 | *2026-12-25: first pass done — one good candidate, red giant Gaia DR4 4474736351929729024 with a 25-d grey 0.56-mag eclipse in 2017, next possible June 2027; see [gaia-long-eclipses](../gaia-long-eclipses/)* **Ultra-long-period eclipsing binaries** (P > 2 yr, ε Aur-like): single deep events in Gaia epoch photometry, confirmed in TESS/ASAS-SN/ZTF | Gaia `EPOCH_PHOTOMETRY` (stage 11 finished only 426/802) | rare systems, often missed by periodic searches | medium | high |
| 4 | **Dipper / Boyajian-like stars**: aperiodic deep dimming of main-sequence stars in TESS 2018-2026 + Gaia epochs | TESS FFI (QLP/TGLC), Gaia epochs | each new one gets attention; automated vetting throws them out as "systematics" | low-medium | high |
| 5 | *2026-12-27: 85 systems done; known TTVs of TOI-1408 recovered; TOI-924.01 shows a smooth 7-yr O-C arc but Gaia DR4 has an SB1 orbit (M2 ≈ 0.27 M☉) — eclipsing binary, likely triple; no new planet; see [tess-ttv](../tess-ttv/)* **New planets from TTVs** in TESS systems with 6-8 years of data: timing drifts that reveal an unseen planet | TESS SPOC/QLP, TOI list | long baselines are new; most TTV work covers Kepler | medium | medium-high |
| 6 | **Duo-transit long-period planets** (one transit in years 1-2, one in years 5-8) on quiet bright stars | TESS | period ambiguity scares pipelines; PHT finds some, not all | low-medium | medium-high |
| 7 | **Transiting debris / planets around white dwarfs**: Gaia DR4 WD candidates × TESS 20-s/2-min + Gaia epoch photometry | Gaia DR4, TESS | only a handful known (WD 1145+017, WD 1856 b) | low | very high |
| 8 | **Moving objects in Euclid DR1 images** (comets, distant asteroids, slow TNOs between the 4 dithers) not in MPC | Euclid calibrated frames (`calibrated_frame`) | C/2026 S1 (Euclid) was found this way in October by a student's software; the wide survey is huge | low-medium | high (MPC designation) |
| 9 | *2026-12-27: SPHEREx 0.75-5 µm spectra confirm our three Euclid T dwarfs (J1008+7503, J1723+5534, J0404−6432); see [euclid-brown-dwarfs](../euclid-brown-dwarfs/)* **Nearest new brown dwarfs: Euclid + SPHEREx + CatWISE** (Y dwarfs, high proper motion within 20 pc) | Euclid DR1, SPHEREx DR1, CatWISE | we already have 3 unlisted T dwarfs; SPHEREx adds 0.75-5 µm spectra | low-medium | high |
| 10 | **Wide white-dwarf + brown-dwarf pairs** (age benchmarks) from Gaia DR4 common proper motion | Gaia DR4, CatWISE, Euclid | DR4 proper motions are better; benchmarks are scarce | medium | medium |
| 11 | *2026-12-27: skipped for now — no programmatic SPHEREx access (IRSA blocked from the workspace; browser tool 20 sources/job)* **Near-infrared variables in SPHEREx multi-epoch spectra** (YSO bursts, dusty AGB, obscured eclipsing binaries) | SPHEREx weekly releases | first all-sky 102-band IR monitoring; almost nobody mines the time domain yet | medium | medium-high |
| 12 | **Hypervelocity / unbound stars** with new DR4 RVs and proper motions | Gaia DR4 | 40 M new RVs; the fastest stars are traced back to the Galactic Centre or LMC | low-medium | high |
| 13 | ~~*2026-12-24: done for all 384 candidates with RVs — stellar companions and EBs removed, no new planet or brown dwarf; see stage 6 README*~~ **Gaia DR4 transit candidates with RV confirmation** (as done for TIC 146812393): find the ones whose RVs say "planet-mass" | `gaia_exoplanet_candidates` + epoch RVs + TESS | we have the full pipeline now | medium | medium-high |
| 14 | **Eclipsing binaries in Gaia DR4 epoch photometry missing from `vari_eclipsing_binary`** | Gaia epochs, TESS | stage 7-8 method extended to non-orbit stars | medium | medium (count of new EBs) |
| 15 | **Lensed quasars**: Gaia DR4 close pairs/groups with quasar colours, checked in Euclid images | Gaia DR4, Euclid DR1, unWISE | a quad lensed quasar is a classic "wow" | low | very high |
| 16 | **Rubin-alert niche: dimming events of nearby stars** (dippers, occultations by discs) via Lasair filters on our watchlists | Lasair (we have accounts and filters) | brokers chase supernovae; slow dimming of bright stars is ignored | low-medium | high |
| 17 | **Spectroscopic source redshifts for Euclid lenses** (finish the euclid-lenses lead with 2D spectra) | Euclid SIR frames | ECLIPSE publishes no source redshifts | medium | medium |
| 18 | *2026-12-27: first pass — 5 heartbeat candidates among 209 eccentric EBs (TIC 429407866, 330474854, 51863829, 257352286, 340141530); see [heartbeat-stars](../heartbeat-stars/)* **Heartbeat stars and tidally excited oscillations** in our 413 eccentric binaries (TESS) | TESS, our stage 7-8 list | eccentric binaries with known Gaia orbits are ideal; few studied | medium | medium |
| 19 | **Apsidal motion and third bodies** in our binaries from Gaia DR4 + TESS timing (eclipse shifts over 2018-2026) | TESS, Gaia | we already flagged TIC 76136920; more sectors now | medium | medium |
| 20 | **X-ray counterparts: eROSITA DR1 × Gaia DR4** for new cataclysmic variables and active binaries | eRASS1 (German half, public since 2024), Gaia | eRASS1 sources are still mostly unclassified | medium | medium |

Suggested order (chance × payoff × what we already have): ~~13~~ → ~~2~~ → 3 (first pass) → ~~1~~ → ~~5~~ → **9** → 11 → 8.

Status 2026-12-25: #13 and #2 closed without a discovery (see their READMEs). Next: #3 (ultra-long-period EBs in Gaia
epoch photometry; restart from the 802 stage-11 targets plus the full DR4 epoch-photometry sample). Kept open from
#13: TROI-00876 (P = 16.6 d, only one TESS sector) — recheck when new sectors appear.

See also: [data-releases-roadmap](../data-releases-roadmap/) for release dates,
[exoplanet-search](../exoplanet-search/) for the finished stages.
