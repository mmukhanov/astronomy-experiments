# Stage 9 — extra transits (circumbinary planet candidates) in our eclipsing binaries

**Started:** 2026-12-06 · **Status (2026-12-06 23:30): first pass done — no convincing planet; one weak single-event candidate.**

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

## First pass (2026-12-06)

| Step | Events |
|---|---|
| Systems scanned | 415 (all available sector light curves, no errors) |
| Single dips with SNR > 7 outside the masked eclipses | 391 |
| At an eclipse phase, or repeating at one phase in the same system (residual or unmasked eclipses) | −152 |
| Same time (±0.5 d, same sector) in 3 or more stars: spacecraft systematics | −48 |
| Left | 191 events in 96 systems |

The 24 strongest events in systems with at most 3 events were inspected by eye (light curve ±1.5 d, PDCSAP and SAP):
most are ramps at the start or end of a data segment, jumps after gaps or stellar variability. Five looked like dips and
were checked at the same orbital phase in every other sector:

| TIC | Sector | Event (BTJD) | Depth | Duration | Same phase in other sectors | Verdict |
|---|---|---|---|---|---|---|
| 56281410 | 57 (QLP) | 2856.29 | 2.7 % | 4 h | same dip in sector 84 | **secondary eclipse** at phase 0.519 (Gaia predicted 0.597) |
| 367792809 | 73 (QLP) | 3311.88 | 0.5 % | 8 h | 0.08-0.15 % at the same phase in sectors 19, 59 | variability or systematics |
| 129216493 | 84 (QLP) | 3599.04 | 0.6 % | 8 h | flat in sector 16 | single QLP event, noisy — weak |
| 229465731 | 10 (SPOC) | 1572.73 | 0.2 % | 8 h | not covered elsewhere | wiggly light curve — weak |
| **341688154** | 48 (SPOC 2-min) | 2620.12 | 0.27 % | 4 h | flat in sectors 14, 22, 41, 74 | **single transit-like event**, in PDCSAP and SAP; difference image too weak to locate (SNR 2.2); TIC contamination ratio 0.42, so a neighbour could cause it |

**Result: no convincing circumbinary planet.** TIC 341688154 (T = 10.9, eclipsing binary P = 58.16 d from stage 7e) has one
transit-like dip that is not an eclipse; with one event, 42 % of the light in the aperture from other stars and no pixel
localisation, it is a weak candidate, not a detection.

## Next

1. Inspect the remaining events (SNR 7-12, systems with more events).
2. TIC 341688154: look for a second event in new sectors; check the neighbours that could produce a 0.27 % dip.
3. Eclipse-timing variations (a third body shifts the eclipse times) — not done yet.
