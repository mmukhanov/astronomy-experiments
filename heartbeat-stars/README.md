# Heartbeat signals in our eccentric eclipsing binaries (backlog #18)

Status 2026-12-27: first pass done; **5 heartbeat candidates** (by eye from phase-folded TESS light curves, no model
fit yet). Backlog #11 (SPHEREx time-domain) was skipped for now: no programmatic SPHEREx access from our workspace
(IRSA blocked) and the browser tool takes 20 sources per 10-minute job.

## Sample and method

- Our stage 7 + stage 8 binaries (Gaia DR4 orbits, TESS eclipses) with e ≥ 0.25 and P < 40 d: 222 systems.
- TESS FFI light curves from ASAS-SN Sky Patrol V3 (registered account), last 6 released sectors per star;
  each half-sector normalised by its median (no smoothing, so day-long features survive).
- Fold at the eclipse period, 200 phase bins, mask eclipses (bins > 6×MAD below the median ±3 bins), look for the
  strongest positive out-of-eclipse feature; keep it if S/N ≥ 10, it appears in both halves of the sectors, and it is
  0.015-0.25 in phase wide (narrower = single-bin artefacts, wider = ellipsoidal or spots). 209 of 222 processed
  (13 not resolved or too few points); 41 passed; inspected by eye.

## Candidates (shape: flat light curve with one localised brightening, sometimes with an adjacent dip)

| TIC | RA, Dec | T | P (d) | e (Gaia) | feature | amplitude | note |
|---|---|---|---|---|---|---|---|
| 429407866 | 314.11604 +55.14777 | 13.4 | 39.50 | 0.755 | dip then hump, phase 0.30-0.42 | ~0.6 % | classic heartbeat shape, S/N 44 |
| 330474854 | 333.55520 +58.75104 | 10.8 | 19.30 | 0.626 | narrow hump at phase 0.32-0.36 | ~0.4 % | S/N 74; eclipses not detected by the 6×MAD mask here |
| 51863829 | 44.69336 +86.24887 | 9.4 | 20.49 | 0.538 | hump between the two eclipses (phase ~0.47) | ~0.6 % | S/N 131; could partly be an eclipse-edge residual |
| 257352286 | 317.40244 +23.75844 | 10.3 | 23.80 | 0.422 | sharp rise then slow decay, phase 0.24-0.35 | ~0.2 % | asymmetric heartbeat-like |
| 340141530 | 113.42247 −53.96326 | 11.0 | 17.46 | 0.316 | dip (phase 0.62-0.70) then rise | ~0.1 % | low amplitude |

Rejected after inspection: periodic multi-hump curves (spots or pulsation, e.g. TIC 23090874), smooth sinusoids
(ellipsoidal, e.g. TIC 286088614, P = 1.9 d), broad trends.

None of the five is in VSX (VizieR copy) or the Gaia DR3 eclipsing-binary table; they are in our own Zenodo list of
new eclipsing binaries (v5, DOI 10.5281/zenodo.24923266). Literature (2026-12-27): Callahan, Rowan, Kochanek & Stanek (arXiv:2506.14869) did the same thing — Gaia DR3 SB1/SB2
catalogues + TESS — and found 112 new heartbeat stars; none of our five TICs is in the part of their Table 1 that is
visible online (full table is a separate file, not checked). Their sample is Gaia DR3; ours comes from DR4 orbits, so
overlap is possible but not certain. Update 2026-12-29:
- Only TIC 257352286 has a Gaia DR3 orbit (SB1, P = 23.80 d, e = 0.42), so only it could be in the Callahan+ sample;
  the other four (TIC 429407866, 330474854, 51863829, 340141530) have no DR3 orbit and therefore cannot be in it.
- Not in the 23 TESS heartbeat stars of arXiv:2407.18621, the 5 of arXiv:2408.01019, or the 180 short-period
  heartbeat binaries of arXiv:2407.14421 (full Table 5 checked; their periods are 1.5-17.8 d).
- Not in the visible rows of the CNN catalogue arXiv:2611.37910 (688 candidates from TESS SPOC FFI sectors 27-55);
  its full list is an arXiv ancillary file, not checked.

## Next

1. Check that the feature sits at periastron: periastron phase from the Gaia ω, e and the eclipse phases.
2. Fit a Kumar et al. (1995) heartbeat model to get inclination and check consistency with eclipses.
3. Look for tidally excited oscillations (exact orbital harmonics) in the residuals.
4. Check published heartbeat catalogues.
