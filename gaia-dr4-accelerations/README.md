# Backlog #2: long-period companions of nearby stars from Gaia DR4 accelerations

Status (2026-12-24): **first look done, closed for now — no discovery route without extra data.**

## What was checked

- `gaiadr4.nss_acceleration_astro` with parallax > 50 mas (closer than 20 pc): **235 stars**, all with the
  `JerkColour` solution (acceleration + its time derivative). 46 of them are also in `nss_resolved_pair`.
- Epoch astrometry is retrievable (DataLink `RETRIEVAL_TYPE=EPOCH_ASTROMETRY`): per-CCD along-scan centroids with
  scan angle, parallax factors and times, ~200 kB per bright star. An orbit refit is possible in principle.

## Why it stops here

1. Gaia already publishes these stars as accelerating, so a companion "candidate" is not new.
2. An acceleration (even with jerk) over 66 months fixes only M2 / r² for periods longer than the baseline: a
   Jupiter at ~3 AU and a star at ~30 AU give the same signal. Minimum masses for P ≥ 6 yr come out at
   0-0.1 M_J for most of the 190 unresolved stars, i.e. no constraint.
3. Inside 10 pc, the significant accelerators (S/N ≥ 10) are almost all known binaries by position: pairs where both
   components accelerate (e.g. the 3.5 pc and 3.6 pc pairs), a white dwarf at 5 pc at the position of 40 Eri B, an
   M dwarf at 2.7 pc at the position of the UV Ceti system, a 6.7 pc star at the position of ξ Boo. Positions
   matched from memory; SIMBAD (CDS and the CfA mirror) was down on 2026-12-24, so not verified.

To make this a discovery route we would need direct-imaging limits or RVs (e.g. archival HARPS/CARMENES spectra)
to break the mass-separation degeneracy. Kept as a list of imaging targets once SIMBAD is back to remove known
companions.

## Nearest significant accelerators without a Gaia resolved pair (d < 10 pc, S/N ≥ 10)

Gaia DR4 source_id (split), RA, Dec, d (pc), G, BP-RP, M1 (M☉, from M_G), |a| (mas/yr²), S/N:

```
514069_3571158946048,24.7731,-17.9474,2.7,10.84,3.92,0.12,25.59,1288
215488_0616774131712,280.6819,59.6359,3.5,8.56,2.64,0.32,0.26,34
215488_0616774131840,280.6820,59.6391,3.5,7.88,2.52,0.4,0.18,23
385334_196532776576,4.6270,44.0289,3.6,9.72,2.85,0.22,0.29,42
385334_230892516480,4.6149,44.0250,3.6,7.26,2.17,0.47,0.13,18
207907_3928612821760,298.4821,44.4127,4.7,11.93,3.83,0.13,2.05,356
778947_608243864320,166.3496,43.5263,4.9,12.28,3.87,0.12,0.14,21
656292_4609150908416,323.3912,-49.0130,5,7.78,2.24,0.49,0.32,37
319591_9254111315712,63.8298,-7.6743,5,9.56,-0.18,0.3,1.12,132
660597_997697274752,134.5583,19.7626,5.1,12.50,4.06,0.12,4.93,315
470826_482637310080,67.8102,58.9671,5.5,9.74,2.91,0.3,0.16,18
294085_6402123426176,92.6435,-21.8681,5.8,7.35,2.07,0.57,0.47,83
425040_000962497792,12.2821,57.8155,5.9,6.80,1.75,0.64,0.76,123
102245_6139210632064,138.5825,52.6838,6.3,7.01,1.82,0.63,0.18,24
102245_6173572112512,138.5902,52.6832,6.3,7.09,1.85,0.62,0.16,14
282477_0686019003904,352.9704,19.9370,6.3,9.08,2.67,0.4,0.89,100
282477_0686019004032,352.9719,19.9373,6.3,10.86,3.19,0.22,2.05,249
685103_912857072640,135.0954,21.8318,6.4,13.43,4.40,0.1,0.15,11
524359_4081269535872,145.6921,-68.8795,6.5,11.16,3.16,0.21,0.08,12
123709_0738916392832,222.8467,19.1010,6.7,6.46,1.53,0.7,2.42,307
515309_1836072107136,45.4623,-16.5946,6.9,10.09,2.61,0.32,0.85,102
555903_5514779971456,104.4367,-44.2914,8,10.45,2.65,0.31,2.97,432
602143_0250773348736,245.0100,-37.5242,8.5,9.53,2.49,0.43,0.32,32
288623_3695250041216,91.2174,-34.5583,8.7,11.14,3.41,0.26,0.07,11
576198_5432616501376,133.3982,-3.4932,8.7,15.89,4.71,0.08,0.37,13
594698_6063684477056,263.8073,-48.6786,9.7,9.33,2.27,0.48,0.39,45
594698_6063671469824,263.8059,-48.6776,9.7,11.63,2.87,0.24,0.8,57
453592_8365908541440,280.2935,24.7891,9.9,12.96,3.57,0.16,0.07,12
```
