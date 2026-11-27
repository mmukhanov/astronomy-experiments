# 01 — Milky Way spiral arms in the 21 cm hydrogen line (PICTOR, Cygnus)

**Date:** 2026-11-01, start 15:48:52 UTC · **Duration:** 600 s
**Telescope:** [PICTOR](https://pictortelescope.com) — 1.5 m radio telescope in Athens, fixed at zenith
**Observation ID:** 13169936

## Idea

Neutral interstellar hydrogen emits at 1420.406 MHz (21 cm). The Galaxy rotates, so gas in different arms has
different line-of-sight velocities and its line is Doppler-shifted by different amounts. Looking along the disk we
see several peaks — one per arm crossed by the line of sight.

The time was chosen so that the Athens zenith crossed the Galactic plane in Cygnus (l ≈ 75°), where the line of
sight crosses the Local arm, the Perseus arm and the Outer arm.

## Observation parameters

| Parameter | Value |
|---|---|
| Center frequency | 1420 MHz (the form accepts integers only) |
| Bandwidth | 2.4 MHz |
| Channels | 2048 |
| Bins | 10000 (≈ 8.5 s per sample) |
| Duration | 600 s (form maximum) |
| Pointing (mid-observation) | l = 75.0°, b = +2.2° |

## Processing (`src/hi_analysis.py`)

1. Frequency and calibrated power from `data/spectrum.csv` (columns 1 and 4).
2. 21-channel median filter.
3. Frequency → topocentric radial velocity (Doppler).
4. Correction to LSR (barycentric + solar motion, Schönrich 2010): −1.6 km/s.
5. Baseline: median over the line-free range +40…+250 km/s.
6. Three-Gaussian fit.
7. Velocity → distance with a flat rotation curve (R₀ = 8.2 kpc, V₀ = 233 km/s).

Run: `python src/hi_analysis.py data/spectrum.csv results/hi_fit.png`

## Results

![fit](results/hi_fit.png)

| Peak | v_LSR, km/s | R from center, kpc | Distance, kpc | Interpretation | Reliability |
|---|---|---|---|---|---|
| 1 | +2.5 ± 0.1 | 8.1 | — (nearby) | Local arm (Orion spur) | high |
| 2 | ≈ −20 | — | — | probably Perseus arm | **low**: fit hit the imposed bound |
| 3 | −71.8 ± 0.2 | 12.0 | 11.2 | Outer arm (or far side of Perseus) | peak is real, distance ±1–2 kpc |

Errors are formal fit errors; the rotation-model systematics are larger.

## Limitations and open questions

- The third component is a hypothesis; only two peaks are clearly visible.
- The −72 km/s peak is close to the band edge where receiver sensitivity drops — its shape may be distorted.
- For peak 1 the formula gives 3.8 kpc, but that is an artefact: kinematic distance is undefined at v ≈ 0.
- Total power dropped by ~11% over 10 minutes (`data/time_series.csv`), probably gain drift — not verified.

## Next step

A longitude scan with [SALSA](https://salsa.oso.chalmers.se) (steerable 2.3 m dishes, free) → rotation curve
(done in [02](../02-salsa-rotation-curve/)).

## Files

- `data/spectrum.csv` — frequency MHz, power, error, calibrated power (as delivered by PICTOR)
- `data/time_series.csv` — time s, mean power
- `data/pictor_plot.png` — PICTOR summary plot
- `results/hi_fit.png`, `results/fit_output.txt` — processing output
