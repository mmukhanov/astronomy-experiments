# 02 — Milky Way rotation curve and arm map (SALSA, 17 pointings)

**Date:** 2026-11-03, 15:02–15:42 UTC · **Telescope:** [SALSA](https://salsa.oso.chalmers.se) **torre** — 2.3 m dish, Onsala Space Observatory, Sweden
**SALSA archive:** observations 8148–8164

## Idea

Unlike PICTOR (experiment 01), the SALSA dish can be pointed anywhere. We took 21 cm hydrogen spectra in
17 directions along the Galactic plane: b = 0°, l = 10°, 20°, …, 170°.

1. **Rotation curve (tangent-point method).** For 0° < l < 90° the line of sight is tangent to the orbit of radius
   R = R₀·sin l. Gas there moves straight along the line of sight and gives the maximum radial velocity, so
   V(R) = v_max + V₀·sin l.
2. **Map.** Each spectral peak is converted to a distance with a flat rotation model and placed on a face-on view.

## Observations

| Parameter | Value |
|---|---|
| Mode | Frequency-switched, RFI filter on |
| Center / reference frequency | 1420.4 / 1417.9 MHz |
| Bandwidth, channels | 2.5 MHz, 512 (≈1 km/s per channel) |
| Integration | 120 s per pointing |
| Elevation | from 8° (l = 170°) to 68.5° (l = 90°) |

Data: `data/lNNN.csv` — SALSA export (metadata header kept). Amplitude rounded to 0.01; the frequency/velocity
grid was reconstructed (it is linear, checked to 1e-7 km/s).

## Processing (`src/analysis.py`)

1. LSR velocity is already in the SALSA export.
2. Baseline: linear fit to the wings |v| > 190 km/s; robust rms from the same range.
3. Terminal velocity: highest-velocity channel above 3σ (for l < 90°).
4. Peaks: `find_peaks` with prominence > 8σ; distances from a flat rotation curve (R₀ = 8.2 kpc, V₀ = 233 km/s).

Run: `python src/analysis.py data results`

## Results

### Spectra
![spectra](results/spectra.png)

As l increases the main peak moves towards zero and distant gas towards negative velocities
(−50…−70 km/s at l = 50–130°: Perseus and Outer arms).

### Rotation curve
![rotation](results/rotation_curve.png)

| l | v_term, km/s | R, kpc | V_rot, km/s |
|---|---|---|---|
| 10 | 60 | 1.4 | 100 |
| 20 | 138 | 2.8 | 218 |
| 30 | 125 | 4.1 | 242 |
| 40 | 103 | 5.3 | 253 |
| 50 | 83 | 6.3 | 261 |
| 60 | 60 | 7.1 | 262 |
| 70 | 38 | 7.7 | 257 |
| 80 | 32 | 8.1 | 262 |

**Main result:** from 4 to 8 kpc the rotation speed does not drop; it stays at ~250–260 km/s.
If almost all the mass were inside 4 kpc, it would fall to ~175 km/s at 8 kpc (dashed line).

### Map
![map](results/galaxy_map.png)

Filled points: peaks in the outer Galaxy (unique distances). Two arcs are visible: a near one 2–3 kpc from the Sun
(l = 100–160°, Perseus arm) and a far one 10–13 kpc from the center (l = 50–90°, v ≈ −60…−70 km/s, Outer arm).
Open circles: inner Galaxy, where one velocity maps to two distances (both shown).

## Limitations

- **This is not yet evidence for dark matter.** Inside the solar circle the stellar disk alone produces a nearly flat curve.
  The strong argument is a flat curve *outside* the solar circle, which the tangent method cannot reach.
- Absolute V_rot is ~10–25 km/s too high: "last channel > 3σ" picks up the line wing (gas turbulence, ~7° beam).
  Literature values for the flat part are ~220–240 km/s.
- l = 10° (R = 1.4 kpc) is too low: elevation only 12° (ground pickup), and gas motion in the inner 2–3 kpc is
  non-circular because of the Galactic bar.
- Map distances depend on the flat rotation model, ±1–2 kpc.
- Assigning peaks to specific arms is an interpretation based on known Galactic structure, not an independent result.

## Next step

Outer rotation curve (R > R₀) needs independent distances (e.g. HII regions) or the layer-thickness method.
Simpler: repeat with 5° steps and 5-min integrations for cleaner line wings.
