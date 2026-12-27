# TTVs in long-baseline TESS systems (backlog #5)

Status 2026-12-27: **full run done (85 systems, 96 TOIs). The one strong new signal, TOI-924.01, is a stellar eclipsing binary (Gaia DR4 SB1 orbit), not a planet.**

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

## Full run (2026-12-27)

All 85 systems, 3,499 requests. Timing precision per transit: 1.5-3 min for deep transits (> 5,000 ppm), 15-40 min
for shallow ones (200-800 ppm; FFI photometry is too noisy for those). O-C periodogram false-alarm proxy < 0.01 for
7 TOIs:

| TOI | P (d) | depth (ppm) | O-C rms (min) | best TTV period (d) | amplitude (min) | verdict |
|---|---|---|---|---|---|---|
| **924.01** (TIC 382068562, PC) | 12.127 | 19,200 | 8.4 → 4.4 with a quadratic | ≈ baseline (2,700) | ~9 | **smooth O-C over 7 years, see below** |
| 1408.01 | 4.425 | 2,450 | 5.5 | 138 | 6.6 | known TTV system (TOI-1408 c) — recovered |
| 1246.01 | 18.656 | 1,380 | 31 | 1,264 | 37 | multi-planet system with published TTVs; noisy here |
| 1453.01 | 6.589 | 850 | 12 | 29 | 7 | multi-planet system near resonance; marginal |
| 4054.01 | 17.357 | 12,700 | 11.6 | 123 | 7.6 | driven by one transit (S73, −51 min) |
| 1232.01 | 14.255 | 7,900 | 22.6 | 234 | 25 | driven by single outliers (S35 −84 min) |
| 3353.02 | 8.818 | 740 | 37 | 50 | 32 | shallow, noise |

### TOI-924.01

Median O-C per sector (min, linear ephemeris): year 1 (S1-13) −14 to +5, mean ≈ −4; year 3 (S27-39) rising from +3
to +12; year 5 (S61-69) +8 to +12; year 7 (S87-98) +1 falling to −9. A smooth arc, not a cadence effect (years 5 and
7 have the same 200-s cadence but differ by ~15 min). A quadratic ephemeris halves the scatter (8.4 → 4.4 min),
dP/dE = −0.20 s per orbit.

Interpretation (not yet tested): either light-travel time from a wide third body (±9 min = ±1.1 AU of barycentric
motion; for an outer period ≳ 15 yr this needs ~0.2 M☉ or more) or a dynamical perturbation. With a 1.9 % deep transit
the transiting object itself may be a brown dwarf or low-mass star (TFOPWG: PC). Next: check Gaia DR4 for this star
(astrometric acceleration, RUWE, epoch RVs) and the literature.

### TOI-924.01 in Gaia DR4 (checked 2026-12-27)

Gaia DR4 4769649280577737728 (G = 11.82, BP−RP = 0.87, 0.1″ from the TIC position) has an **SB1 orbit in
`nss_two_body_orbit`**: P = 12.12766 ± 0.00112 d (= the transit period), e = 0.250 ± 0.030, ω = 86 ± 6°,
K1 = 21.9 ± 0.7 km/s, γ = 68.1 km/s, mass function 0.0119 M☉, significance 31.6. With i ≈ 90° (it eclipses) and
M1 ≈ 1.1 M☉ the companion is ≈ 0.27 M☉: **an M dwarf, so TOI-924.01 is an eclipsing binary, not a planet.**
It is also in `nss_acceleration_astro` (JerkColour) and has no parallax in DR4 (2-parameter solution).

So the 7-year O-C arc is real but stellar: either apsidal motion of the eccentric (e = 0.25) orbit or light-travel
time from a third body (the astrometric acceleration points to one). A triple-star candidate, not a new planet.
