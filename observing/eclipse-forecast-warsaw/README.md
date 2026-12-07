# Eclipse forecast for Warsaw

**Started:** 2026-12-07 · **Status (2026-12-07): forecast for 2026-12-07 – 2027-03-31 done.**

Primary eclipses of our confirmed systems (stages 7, 7e and 8, 413 systems) that can be watched **from start to end**
from Warsaw (52.23° N, 21.01° E): star higher than 25° and Sun below −12° at the start, middle and end of the eclipse.
Only systems with TESS magnitude T ≤ 10.5 and depth ≥ 3 % (47 of 413) — within reach of a small telescope or a DSLR
with a telephoto lens.

`src/forecast.py` → `forecast.csv`. Times are UTC (Warsaw = UTC+1 in winter), from the TESS ephemerides (BJD_TDB; the
difference to UTC is a few minutes, small against eclipses of 3-8 h). Depths are in the TESS band (red); in V they can
differ somewhat. The timing error is the ephemeris uncertainty propagated to the date.

| Mid-eclipse (UTC) | Start – end (UTC) | Star | RA, Dec (J2000) | T | Depth (%) | P (d) | Lowest altitude | Timing error |
|---|---|---|---|---|---|---|---|---|
| 2026-12-09 18:39 | 12-09 16:57 – 12-09 20:21 | TIC 344769513 | 23:39:13 +58:16:25 | 10.33 | 18.4 | 4.7039 | 62° | ±1.1 min |
| 2026-12-23 21:19 | 12-23 19:37 – 12-23 23:01 | TIC 344769513 | 23:39:13 +58:16:25 | 10.33 | 18.4 | 4.7039 | 37° | ±1.1 min |
| 2026-12-24 22:25 | 12-24 18:33 – 12-25 02:17 | TIC 86903173 | 06:34:43 +26:01:29 | 10.24 | 4.2 | 86.1164 | 34° | ±3.1 min |
| 2026-12-26 23:04 | 12-26 20:20 – 12-27 01:48 | TIC 234704053 | 06:27:33 +06:02:08 | 10.49 | 15.1 | 24.5218 | 30° | ±1.1 min |
| 2027-01-04 01:21 | 01-03 23:07 – 01-04 03:36 | TIC 461488837 | 00:20:50 +67:58:49 | 10.43 | 4.8 | 43.9753 | 30° | ±8.3 min |
| 2027-01-14 21:32 | 01-14 19:25 – 01-14 23:40 | TIC 150395683 | 12:56:37 +55:35:04 | 10.34 | 32.2 | 37.2598 | 26° | ±10.8 min |
| 2027-01-15 19:17 | 01-15 16:45 – 01-15 21:49 | TIC 142088246 | 05:13:55 +80:56:37 | 10.03 | 20.3 | 21.3038 | 57° | ±6.2 min |
| 2027-01-16 02:46 | 01-16 00:17 – 01-16 05:14 | TIC 468529113 | 00:58:32 +74:58:03 | 9.98 | 14.3 | 21.5524 | 38° | ±4.9 min |
| 2027-01-24 20:33 | 01-24 18:30 – 01-24 22:36 | TIC 234705614 | 06:27:46 +05:20:57 | 8.85 | 10.2 | 8.8535 | 35° | ±37.0 min |
| 2027-01-25 19:35 | 01-25 17:53 – 01-25 21:17 | TIC 344769513 | 23:39:13 +58:16:25 | 10.33 | 18.4 | 4.7039 | 34° | ±1.1 min |
| 2027-02-17 00:46 | 02-16 22:32 – 02-17 03:00 | TIC 461488837 | 00:20:50 +67:58:49 | 10.43 | 4.8 | 43.9753 | 30° | ±8.5 min |

Notes
- TIC 344769513 (P = 4.70 d, depth 18 %, 3.4 h) has three observable eclipses and the most precise ephemeris (±1 min).
- TIC 150395683 has the deepest eclipse (32 %, ~0.4 mag).
- Re-run for another period: `python3 src/forecast.py 2027-04-01 2027-09-30`.
