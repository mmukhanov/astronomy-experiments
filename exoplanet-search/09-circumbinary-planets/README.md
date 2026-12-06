# Stage 9 — extra transits (circumbinary planet candidates) in our eclipsing binaries

**Started:** 2026-12-06 · **Status: TESS scan running** (browser tab on mast.stsci.edu, results in localStorage `CBP`).

## Idea

Planets that orbit both stars of a binary ("circumbinary", like Kepler-16b or TOI-1338b) show up as extra dips in the
light curve between the stellar eclipses. Their transits are not strictly periodic (the stars move), so the search is for
single transit-like events, not for a periodic signal. Kepler's circumbinary planets orbit binaries with periods of
7-41 days; TESS has found only a few. Our eclipsing binaries have periods of 3-149 days and TESS ephemerides.

## Sample

415 systems: the 183 eclipsing binaries of stage 7 (155 + 28) and the 232 of stage 8 (preliminary, before the SIMBAD check).

## Method (`src/cbp.js`)

For every TESS sector (all sectors, best pipeline with fall-backs): PDCSAP and SAP flux in 20-minute bins, 1-day running
median detrending; mask the primary eclipse (±0.75 T14) and the secondary (±T14 around the measured or Gaia-predicted
phase); box search for single dips of 2, 4 and 8 hours with SNR > 7, at least 0.5 d from data gaps, also present in SAP flux.

**Positive control — TOI-1338 (TIC 260128333), a known circumbinary planet host:** with the secondary deliberately left
unmasked, the scan finds its secondary eclipses (phase 0.45, every orbit) and, between them, dips at BTJD 1483.92 and
1579.01 (sectors 6 and 10, depth ~2,900 and ~2,100 ppm). Their separation, 95.1 d, matches the planet's ~95-day orbit.
The search can see a transit of this size.

## Next

1. Finish the scan; drop events at the eclipse phases and events that occur in many stars at the same time (spacecraft systematics).
2. Inspect the remaining events by eye (light curve around each event, centroid where possible).
