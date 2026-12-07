# Exoplanet search in public TESS data

A hobby project: search public TESS light curves for transiting planets with a self-written BLS pipeline that runs
in a browser tab on the MAST archive.

## Status

_Last updated: 2026-12-06 13:35 CET_

| Stage | Data | Stars | Result | Status |
|---|---|---|---|---|
| [1](01-tess-s56-bright/) | sector 56, 2-min SPOC, bright stars | 400 | recovered HD 191939 b and TOI-5281.01; no new candidates | done |
| [2](02-tess-cvz-faint/) | north CVZ, TESS-SPOC FFI, sectors 73–78 | 216 | no planet candidates; **new eclipsing binary TIC 233206302** | done |
| [3](03-tess-cvz-allyears/) | north CVZ, all years (sectors 14–86), single-event search → long periods and mono-transits | 192 (5,182 light curves) | 11 mono-transit candidates, all rejected (gaps, momentum dumps, PDC artefacts) | done |
| [4](04-tess-south-cvz/) | south CVZ, TESS-SPOC FFI sectors 1–69: BLS on best 6-sector block + vetted single events | 502 (6,044 light curves) | no planet candidates; SPOC TCE on TIC 389569279 explained as probable blend; **new eccentric EB TIC 41336167** | done |
| [5](05-gaia-dr4-crosscheck/) | Gaia DR4 (released 2026-12-02): orbits and variability flags of our finds | 2 | **Gaia DR4 orbit of BD+66 1046 is edge-on (i = 91.8°) and predicts our eclipses**; TIC 41336167 not recognised by Gaia as an EB, but one Gaia epoch falls in its secondary eclipse (ΔG = 0.039 mag, as predicted) | done |
| [6](06-gaia-dr4-transits/) | Gaia DR4 photometric transit candidates tested on TESS (SPOC/TESS-SPOC/QLP) | 920 | TESS sees 234 as transit-like, 254 as EB-like; **31 transit-like signals are not TOIs/CTOIs, 15 pass all checks** (hot-Jupiter size); follow-up (folds, neighbours, multi-sector centroids): 2 pass everything (TIC 190943559, 146812393), 1 EB, 1 off-target, rest inconclusive | done |
| [7](07-gaia-dr4-edge-on/) | Gaia DR4 binaries with edge-on orbits (3,708) + astrometric planet candidates (368): eclipses in TESS at the Gaia period | 4,076 | **487 period-matched eclipsing systems (controls: 32–114); 318 not in VSX / Gaia EB / Prša catalogs → eclipses recorded for the first time in 183 Gaia binaries** (Gaia-ephemeris test, TESS eclipse fits, difference-image test); TIC 160302618 is an EB with an M-dwarf companion (m2 = 0.21 M☉); physical parameters from Gaia masses | all 183 + physical parameters published on Zenodo v4, DOI 10.5281/zenodo.24890386 (all versions: 10.5281/zenodo.24874719); JAAVSO draft written |
| [8](08-gaia-dr4-grazing/) | Gaia DR4 orbits cut by stage 7 (i = 60-120°, larger σ(i), G = 13.5-14.5, giants), eclipse condition from each star's Gaia radius | 5,836 | **eclipses recorded for the first time in 230 more Gaia binaries** (same tests + SIMBAD); 62 flagged | Zenodo v5, DOI 10.5281/zenodo.24923266 (413 systems in total) |
| [9](09-circumbinary-planets/) | Extra transits (circumbinary planets) and eclipse-timing variations in our eclipsing binaries | 415 | no convincing transit, no convincing timing variation; found sector-wide timing offsets of up to ±4.5 min in QLP light curves | done (first pass) |
| [10](10-eclipse-depth-changes/) | Changing eclipse depths over 2-8 years | 143 | no convincing change; QLP depths in sectors 94-103 are 8-18 % shallower in all stars | done (first pass) |

## Finds

How and where to register them: [SUBMIT.md](SUBMIT.md).

| Object | What | Status |
|---|---|---|
| TIC 41336167 = UCAC4 119-010379 | eccentric EB, P = 44.6545 d, eclipses 16% / 4.2% (0.188 / 0.046 mag), secondary at phase 0.80 | not in VSX / TESS EB catalog / SIMBAD variability; Gaia DR4 does not flag it as EB, but one Gaia epoch falls in the secondary eclipse and is 0.039 mag fainter, as predicted | [VSX package](vsx-tic41336167/); saved as VSX draft 2026-12-05 (new-account limit), submit when the limit lifts |
| BD+66 1046 = TIC 233206302 | known Gaia SB1 (P = 28.296 d) — **eclipses are new**: red giant + ~0.4 R☉ companion, eclipses 0.9% / 0.13%; Gaia DR4 orbit: i = 91.8°, M2 = 0.37 M☉ | **submitted to VSX 2026-12-05** ([package](vsx-tic233206302/)), awaiting moderator |

| 183 Gaia DR4 binaries | eclipses recorded for the first time in TESS at the Gaia orbital period, periods 14–149 d — see [07-gaia-dr4-edge-on](07-gaia-dr4-edge-on/) | all 183 on Zenodo v4 ([10.5281/zenodo.24890386](https://doi.org/10.5281/zenodo.24890386)); VSX bulk upload not started |
| 230 more Gaia DR4 binaries | same, from the extended search, periods 2.8–144 d — see [08-gaia-dr4-grazing](08-gaia-dr4-grazing/) | Zenodo v5 ([10.5281/zenodo.24923266](https://doi.org/10.5281/zenodo.24923266)), 413 in total |

## Planet candidates

15 Gaia DR4 transit candidates independently detected in TESS, not TOIs/CTOIs, passing odd/even, secondary,
duration and size checks — see [06-gaia-dr4-transits](06-gaia-dr4-transits/). Signals are Gaia's; our part is the
TESS confirmation and vetting. Follow-up (phase folds, neighbour dilution, multi-sector centroids, 2026-12-06):
**TIC 190943559** (18 R⊕, P = 6.33 d) and **TIC 146812393** (21 R⊕, P = 9.70 d) pass every check; TIC 106734003 on target
but grazing/V-shaped; TIC 78685651 is an EB; TIC 210523180 off target (10″); 9 inconclusive. They cannot be submitted as CTOIs
(ExoFOP now requires a peer-reviewed publication — see [SUBMIT.md](SUBMIT.md)).

## Rejected signals (with reasons)

| TIC | Reason |
|---|---|
| 44276538 | 2 dips in s56, not repeated in s83 |
| 359497418, 468792279 | eclipsing binaries |
| 236760180 | P = 0.84 d around a 12 R☉ giant — orbit inside the star |
| 233209903 | residual of 1.62 d variability |
| 233232973, 219116192, 236759538, 236759739 | instrument artefact at BTJD ≈ 3313.0–3313.7 (sector 74), seen in many stars |
| 236759093 | harmonic of 0.79 d variability |
| 219805155 | ~20 h dip at P = 3.85 d — not a transit; variability |
| 389569279 | SPOC TCE (P = 5.829 d, SPOC listed 11.657 d); V-shaped ~11 h dip — probable blend with background giant TIC 389569260 |
| 41233728, 41336928 | eclipsing binaries |
| 389866447, 389868384, 389868551, 389566462 | stellar variability / physically impossible for a planet |

## Pipeline notes

- Sensitivity (v3): injected transits ≥ ~1100 ppm, periods up to 24 d, are recovered.
- Detrending window must be ≥ 3× transit duration (stage 2 lesson).
- Known artefact times in the north CVZ: BTJD ≈ 3313.0–3313.7 and 3318.95 (sector 74); strong two-star events at 2897.65, 3314.2, 3519.1.
- Single dips: reject anything within 0.5 d of a data gap or on flagged cadences; require the dip in SAP flux too (stage 3 lesson).
