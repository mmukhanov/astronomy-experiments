# Stage 10 — changing eclipse depths in our eclipsing binaries

**Started:** 2026-12-07 · **Status (2026-12-07): first pass done — no convincing depth change.**

## Idea

If a third body tilts the orbit of an eclipsing binary, the eclipses get deeper or shallower over the years and can
disappear. TESS has observed many of our systems for up to ~8 years (sectors 1-104).

## Sample and data

The 415 systems of stage 9 (183 from stage 7, 232 from stage 8 before the SIMBAD check). Depths are the trapezoid-fit
depths of every fully covered primary eclipse with SNR > 10, measured during the stage-9 eclipse-timing scan
(SPOC 2-min/FFI or QLP light curves, 10-min bins). 143 systems have 5 or more such eclipses in 3 or more sectors.

## Method

1. **Common depth factor per sector and pipeline**: for every eclipse, depth / median depth of its system; the median of
   this ratio over all systems in a sector is that sector's factor. Eclipses of 0.5-1.5× the system median only.
2. Divide each depth by its sector factor; drop eclipses < 0.6× or > 1.6× the system median (failed fits).
3. Straight line of relative depth versus time per system; change over the time span and its t-statistic from the residual
   scatter. Flag: change > 8 % and |t| > 5.

## Results

- **QLP depths in sectors 94-103 are 8-18 % shallower** than in other sectors, in all systems alike (sector 98: factor 0.82;
  95-101 and 103: 0.90-0.92). SPOC sectors and earlier QLP sectors stay within ±5 %. A change shared by unrelated stars is
  not astrophysical; I do not know its cause (QLP background or dilution treatment in recent sectors, or my fit on those
  data). Factors are in `results/sector_depth_factors.txt`.
- Median scatter of a single relative depth after the correction: 3.3 %.
- 3 systems pass the flag (`results/depth_trends.csv`):
  - TIC 200441825: +12 %, but all of it from one eclipse in sector 98, the sector with the largest correction.
  - TIC 129765199: −11 %, early SPOC sectors (3, 30) versus late QLP sectors (97, 104).
  - TIC 320609712: −27 %, one SPOC eclipse in sector 18 versus QLP afterwards.
  Each is a comparison between pipelines or with a strongly corrected sector, so none is convincing.
- Smaller but cleaner trends (|t| > 5, change < 8 %): TIC 349020498 (−7 %, 4 sectors over 3 years, scatter 0.8 %),
  TIC 312983434 (+4 %), TIC 263842517 (+2 %). These are within what differences in dilution correction between pipelines
  could produce.

**Result: no convincing change of eclipse depth** in 143 systems at the ~5-10 % level over 2-8 years.

## Limits

- SPOC and QLP correct for light from neighbouring stars differently, so depths from different pipelines are not strictly
  comparable; a real test needs the same photometry (e.g. own aperture photometry from TESScut) for all sectors.
- Systems with fewer than 5 eclipses (most of the 415) were not tested.

## Next (optional)

- Own TESScut photometry for TIC 349020498 to see whether the −7 % survives with one consistent aperture.
