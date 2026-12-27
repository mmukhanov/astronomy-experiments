# Ultra-long-period eclipses in Gaia DR4 epoch photometry (backlog #3)

Status 2026-12-25: first pass done. **One good candidate: a red giant with a single deep, grey, 3-week dimming in
2017, seen by both Gaia and ASAS-SN, never repeated in 2000-2026 coverage.** Not in VSX (VizieR copy); SIMBAD and
VSX itself were down, so the literature check is incomplete.

## Method

1. `gaiadr4.vari_summary`, G < 15, ≥ 60 G epochs, light curve flat most of the time but with a faint tail:
   skewness(G) > 3, skewness(BP) and skewness(RP) > 1.5, range(G) > 0.1 mag, IQR(G) < 0.02 mag,
   Abbe(G) < 0.3 (faint points bunched in time), not in `vari_eclipsing_binary` → 201 sources; 188 after dropping
   long-period variables.
2. Gaia DR4 epoch photometry (DataLink `EPOCH_PHOTOMETRY`, `DATA_STRUCTURE=DATAMODEL_STANDARD`) for all 188.
   Faint points (> max(0.04, 6×MAD) below the median) grouped into events (gap < 20 d).
3. 177 of 188 only have short events (< 2 d: ordinary eclipsing binaries caught once or twice).
   9 have an event lasting ≥ 5 d in G, BP and RP. Four of those dim at the same Gaia times (days 3600-3654, i.e.
   end of 2019) in different parts of the sky → instrumental, rejected. One (Gaia DR4 4531583576999149568) is two
   short eclipses 381 d apart = 54 × 7.0566 d, a known VSX eclipsing binary.
4. External light curves: ASAS-SN Sky Patrol V3 (V 2013-2020, g 2017-2026; API `/v3/stars/gaia/dr3/{id}`,
   `/v3/stars/{id}/lc?format=csv`), ASAS-3 (V 2000-2009, dec < +28°), ZTF (empty: too bright).

## Candidate 1: Gaia DR4 4474736351929729024 (ASAS-SN AV3_175557.40+061434.4)

RA 268.98916, Dec +6.24289 (17:55:57.4 +06:14:34), G = 11.35, V = 11.74, d ≈ 1.8-2.0 kpc.
Gaia FLAME/GSP-Phot: Teff 4600-4680 K, log g 2.2, R = 16.7 R☉, M = 1.8 M☉, L = 120 L☉ (a red giant), RUWE 1.01.

| Time (Gaia day) | Date | Source | Dimming |
|---|---|---|---|
| 2654.5 | 2017-04-14 | ASAS-SN V | 0.00 |
| 2658.5 | 2017-04-18 | ASAS-SN V | +0.03 |
| 2662.5 | 2017-04-22 | Gaia G / BP / RP | +0.20 / +0.21 / +0.20 |
| 2671.6 | 2017-05-01 | ASAS-SN V | **+0.56** |
| 2678.5 | 2017-05-08 | Gaia G | +0.14 |
| 2679.4-2682.4 | 2017-05-09..12 | ASAS-SN V | +0.10 → +0.01 |
| 2683.6 | 2017-05-13 | ASAS-SN V | 0.00 |

- Duration about 25 days, depth at least 0.56 mag in V (40 % of the light), **grey** (BP and RP dim by the same
  amount). Only one such event in Gaia DR4 (2014-2020), ASAS-SN (2013-2026) and ASAS-3 (2000-2009; single-point
  outliers only).
- A 40 % grey loss from a 16.7 R☉ giant needs an occulter covering ~40 % of its disc: a dark, dusty disc or
  cloud around an unseen companion (as in EE Cep or ε Aur), not an ordinary star.
- Duration 25 d over ~(2 × 17 + disc) R☉ needs a transverse speed of ~20 km/s; for ~2.5 M☉ total this is an orbit
  of ~6 AU, P ~ 10 yr.
- Gaia epoch RVs (41 valid, 2014-2020): a slow drift of +0.5 ± 0.13 km/s/yr (χ² 80 → 55 with a linear term). Weak
  support for a long-period companion. No Gaia NSS solution.
- Periods allowed by the coverage (no normal point within ±8 d of a predicted eclipse): 5.6-5.7, 6.6-6.7, 7.6-7.7,
  8.65, 10.2-10.8, 11.0-11.5, 11.9, 12.2-12.9, 13.1-13.5, 14.2-14.5 and 14.6-19 yr (or longer).
  **Earliest possible next eclipse: June 2027 to February 2028 (P = 10.2-10.8 yr)**, otherwise 2028-2036.
  Observable from Warsaw roughly April-September (Dec +6°).

Literature check 2026-12-27 (CfA VizieR mirror, 10″): not in VSX (VizieR copy), GCVS, Gaia DR3 variability classifier or
eclipsing-binary tables, ATLAS variables or ZTF periodic variables; no hit in a web search. SIMBAD, VSX itself and
CDS were still down.
Next: monitor (ASAS-SN Custom Patrol alert or our own photometry);
TESS sectors if any cover the next window. If nothing is published, this is worth a VSX entry and a short note.

## Candidate 2 (weaker): Gaia DR4 2162674848567999872 (AV3_210048.43+451149.2)

RA 315.20181, Dec +45.19700, G = 13.10, BP-RP = 1.62, b = −0.7° (Cygnus), parallax 0.13 mas (~7.6 kpc), RUWE 1.57.
Slow 0.15 mag dimming for ~150 days (ingress Gaia day ~2440-2525, i.e. Sep 2016 – Jan 2017, recovered by day ~2630),
seen in Gaia G/BP/RP and ASAS-SN V. No repeat in ASAS-SN 2013-2026 (an apparent 2024 dip is two noisy points).
Could be a disc eclipse of a distant giant or dust; low amplitude and high RUWE make it less clean.

## Others

- Gaia DR4 275346097038630784 (G = 14.5): ~0.1-0.24 mag dimming in early 2015 (Gaia), only marginally seen in
  ASAS-SN V (faint star, noisy). Not pursued.
- Gaia DR4 5338778493684126592 (G = 12.9, hot reddened star in Carina): 0.17 mag fade with recovery over ~250 d in
  2015; ASAS-SN starts after it. Probably a Be-star episode.

## Limits of this pass

Only G < 15 and strict flatness cuts (IQR < 0.02 mag); sources with fewer than 60 epochs or already in other Gaia
variability tables (except the classifier) are partly missed. A wider pass (G < 17, IQR < 0.05) is the obvious next
step.
