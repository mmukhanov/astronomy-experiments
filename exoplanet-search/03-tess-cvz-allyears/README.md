# Stage 3 — all years of the north CVZ: long periods and single transits

**Date:** 2026-11-27 · **Data:** TESS-SPOC FFI light curves, sectors 14–86 (2019–2024)
**Stars:** 192 in the field of stage 2 with ≥ 20 sectors each · **Light curves:** 5,182 (0 errors)

## Why

A BLS search over 4–5 years of gappy data is too slow in a browser, and long-period planets (40–100+ d) show only
1–3 transits in total. So instead: find **single dips** in every sector, then (a) match dips of the same star into
periods, (b) keep strong unmatched dips as **mono-transit** candidates.

## Method (`src/single_events.js`)

1. Each sector: QUALITY == 0, 30-min bins, 2-day running-median detrend.
2. Box search for dips of 3, 6, 10 and 15 h; keep SNR > 7; merge dips closer than 0.6 d.
3. **Instrumental veto:** dips seen in ≥ 3 different stars within ±0.3 d are artefacts.
4. Per star: match dips with consistent depth/duration into periods; strong single dips (SNR ≥ 10) → mono-transit list.
5. Vetting of each mono-transit at pixel level: distance to data gaps, SAP (raw) vs PDCSAP depth, background change,
   centroid shift, 1-hour light curve shape.

## Results

| Step | Count |
|---|---|
| Dips with SNR > 7 | 1,720 |
| Vetoed as shared instrumental events | 803 |
| Remaining dips | 917 in 80 stars |
| Stars with ≥ 10 dips | 20 — variable stars (rotation / pulsation / binaries), not transit hosts |
| Stars with 2–9 dips | 23 — all weak (SNR 7–9) with inconsistent depths/durations; no period found |
| Strong single dips (SNR ≥ 10) | 14 → 11 after removing 3 events shared by two stars (BTJD 3519.1, 2897.65, 3314.2) |

### Mono-transit candidates — all rejected

| TIC | Sector | BTJD | Duration | PDC depth | Why rejected |
|---|---|---|---|---|---|
| 233206560 | 51 | 2708.53 | 10 h | 1773 ppm | 0.2 d from a data gap; background +2.9%; SAP shows a brightening (−804 ppm) |
| 233122393 | 86 | 3637.43 | 10 h | 985 ppm | 0.1 d from a gap; background +17%; SAP brightening |
| 236768649 | 53 | 2744.51 | 6 h | 4015 ppm | 0.3 d from a gap; background +3.4%; SAP brightening |
| 233206287 | 48 | 2610.68 | 10 h | 1699 ppm | 0.2 d from a gap; background +6.5%; SAP brightening |
| 219111521 | 17 | 1787.16 | 15 h | 2613 ppm | 0.2 d from a gap; background +5.8% |
| 233232648 | 47 | 2592.74 | 15 h | 10366 ppm | 0.2 d from a gap; 15 h is too long for a 0.35 R☉ M dwarf |
| 233206177 | 73 | 3298.91 | 10 h | 1534 ppm | SAP shows the opposite sign (−892 ppm) → PDC artefact |
| 236764598 | 59 | 2922.78 | 6 h | 708 ppm | weak; SAP depth half of PDC |
| 233209701 | 60 | 2943.84 | 15 h | 2543 ppm | dip centred on a ~5 h gap of flagged cadences (likely momentum dump); SAP depth only 186 ppm |
| 219107042 | 75 | 3346.18 | 15 h | 2005 ppm | dip centred on a ~5 h flagged gap; asymmetric, ~20 h slow recovery |
| 233206521 | 84 | 3597.14 | 6 h | 1301 ppm | weak, between several gaps; background −0.6% |

**Result: no credible long-period or single-transit candidates in 192 stars.**

## Lessons for the pipeline

- Most strong single dips in TESS FFI data sit **next to data gaps** (scattered light at orbit start/end) or
  **on top of flagged cadences** (momentum dumps). Veto: no dip within 0.5 d of a gap > 1 h.
- Always compare **SAP vs PDCSAP**: a PDC dip with a SAP brightening is a correction artefact.
- Two stars with a strong dip at the same moment is already suspicious.

## Data volume

5,182 FITS files, ≈ 3 GB downloaded in ≈ 20 minutes through the browser.
