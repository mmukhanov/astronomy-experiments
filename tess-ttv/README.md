# TTVs in long-baseline TESS systems (backlog #5)

Status 2026-12-26: **pipeline built and tested, full run blocked by data-access limits.**

## Sample

ExoFOP TOI table (downloaded 2026-12-26), not FP/FA, observed in ≥ 15 sectors:
- 177 TOIs with SNR ≥ 40 and P = 0.5-20 d (mostly hot Jupiters near the ecliptic poles);
- reduced to **96 TOIs in 85 systems**: warm planets (P = 5-25 d, depth ≥ 2000 ppm, SNR ≥ 40) plus every TOI in a
  multi-planet system (SNR ≥ 25). 29 systems are multi-planet.

## Method (browser JavaScript, tested)

1. Light curves: ASAS-SN Sky Patrol V3 TESS FFI photometry (`/v3/tess/cone`, `/v3/tess/sources/{id}/lc?sectors=N`;
   1800/600/200 s cadence, BJD_TDB).
2. Per sector: normalise by a running median of out-of-transit points (0.1-d bins, ±0.5 d).
3. Per transit: trapezoid template with the TOI depth and duration, mid-time from a χ² scan over ±86 min
   (0.43-min step); keep transits with ≥ 60 % in-transit coverage.
4. O-C against a fitted linear ephemeris, 5×MAD clipping, sinusoid periodogram of O-C from 3P to the baseline.

Test on five hot Jupiters (TOI-102 = WASP-62, 106, 112, 114, 163; 68-217 transits each, baselines 2,440-2,720 d):
timing scatter **0.8-2.1 min per transit**; no significant periodic TTV (best false-alarm proxies 4e-4 to 1.5,
consistent with noise and cadence aliases).

## Blocker

- ASAS-SN V3 anonymous tier: 500 requests and 512 MB per day, 1 concurrent request. One star needs one request per
  sector (16 MiB response cap; 200-s sectors are ~3.5 MB as CSV), i.e. ~2,500 requests and several GB for the 85
  systems. A free registered account (Google or ORCID sign-in) gives 10,000 requests and 20 GB per day.
- MAST CAOM queries (`Mast.Caom.Filtered`) failed on 2026-12-26 except for counts.

Next: run the 85 systems once a registered ASAS-SN token is available (≈ 1 h), or when MAST answers again.
