# Dormant black holes from Gaia DR4 epoch RVs (backlog #1)

Status 2026-12-26: first pass done, **no black-hole candidate**. Every star with a large minimum companion mass
turned out to be an eclipsing binary (luminous companion), a spurious RV signal, or inconsistent with Gaia's own
astrometry.

## What Gaia already published

DR4 has a dedicated table `gaiadr4.bh_two_body_orbit`: 126 rows (orbital, astro-spectroscopic and SB1 solutions),
71 marked as refuted, named ones up to at least Gaia-BH26. So the clean cases are taken; we looked only at stars
**without** any Gaia orbit.

## Method

1. `gaiadr4.all_source_rvs` (queried in 48 `source_id` slices; a full-table query is aborted on the public server):
   robust RV amplitude > 60 km/s, mean RV error < 3 km/s, ≥ 15 RVS transits, template Teff < 7000 K →
   **56,778 stars**.
2. Removed stars with any solution in `nss_two_body_orbit`, `rvs_two_body_orbit`, `nss_non_linear_spectro` or
   `nss_multiple_orbits` → 33,127 without an orbit (most large-amplitude ones are junk: outliers or blends).
3. Kept sinusoid-like scatter (robust std / robust amplitude 0.25-0.45), ≥ 20 transits, amplitude ≤ 200 km/s,
   G < 13, RUWE < 1.4, no multi-peak image flag → 1,438; for the first pass: amplitude ≥ 80 km/s, ≥ 25 transits,
   FLAME/GSP-Phot mass < 1.6 M☉ → **517 stars**.
4. Downloaded the Gaia epoch RVs (DataLink `EPOCH_PARAMETERS_RVS_SINGLE`, ~10 stars/min) for 513 of them and fitted
   circular orbits (P = 1.5-6000 d); a Keplerian fitter with eccentricity grid is in `kepfit.py`.
5. Vetting for every star with minimum companion mass M2,min ≥ 2 M☉ (16 stars):
   - fit quality (reduced χ²);
   - **astrometric consistency**: the predicted photocentre orbit α = a1 × parallax for a dark companion. If α ≳ 1 mas
     and P is 0.1-10 yr, Gaia would have seen it (high RUWE or an astrometric orbit). RUWE ≈ 1 → the RV signal is
     not a dark companion;
   - periods at 182.6 d or 1 yr (Gaia scanning-law aliases);
   - ASAS-SN Sky Patrol V3 g-band photometry folded at the RV period (eclipses → luminous companion).

## Result

| Gaia DR4 | P (d) | K (km/s) | M2,min (M☉) | Verdict |
|---|---|---|---|---|
| 2991347071288585472 | 26.2 | 89 | 3.7 | giant, good fit (χ²_red 9) — but **eclipsing**: 1.1 and 0.5 mag eclipses in ASAS-SN at the same period → luminous companion |
| 3302426196715055616 | 24.6 | 68 | 2.2 | giant, good fit, no parallax; 0.5 mag variation at the RV period → eclipsing |
| 2482699561916384768, 261155903052363392, 788609528017985408, 2383179083699389056, 4951160203440130176, 8275616000956416 | 57-476 | 45-71 | 2.8-6.3 | nearby dwarfs: predicted α = 2-37 mas but RUWE ≈ 1 → RVs spurious (χ²_red 50-330) |
| 3733589201825932288, 2652143615246359424 | 183 | 36-48 | 2.3-3.8 | half-year alias, α > 1 mas with RUWE ≈ 1 |
| 1808388596940486528, 3045712217567857152 | 375-386 | 57-69 | 9.6-14.5 | 1-yr alias, χ²_red > 200 |
| 4153401261232198528, 3209766434832803840 | — | — | — | bright supergiants, RVs jump between two levels (contamination), χ²_red > 200 |
| 5959189779431317888, 1961583895634027008 | — | — | — | two-level RVs (blend / SB2 switching), χ²_red > 200 |

Lower-mass systems (M2,min 1.5-2 M☉) with good fits are also giants in 15-21 d orbits, most of them eclipsing or
ellipsoidal in ASAS-SN.

## Lessons

- Without a Gaia orbit, a large RV amplitude is usually an artefact. The quickest filter is the astrometric
  consistency test; the second is ground-based photometry at the RV period.
- Giants in 15-30 d orbits with K = 65-90 km/s and no Gaia orbit exist (here 5); they are Algol-type eclipsing
  binaries, not dark companions.
- Not done: the other ~920 stars of the 1,438 (lower amplitude or higher primary mass), and long-period trends
  (P > baseline) which a circular fit cannot constrain. Expected yield is low given the result above.
