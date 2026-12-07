# Stage 11 — eclipses in Gaia DR4 epoch photometry of binaries too faint for TESS

**Started:** 2026-12-07 · **Status (2026-12-07): stopped after 426 of 802 stars (Gaia data server failing). No signal above
the false-alarm level; method not sensitive enough.**

## Idea

TESS cannot measure stars fainter than G ≈ 14.5, but Gaia DR4 publishes ~100 epochs of G, BP and RP photometry for every
star. For Gaia binaries with a likely eclipsing geometry, check whether the Gaia epochs that fall at the conjunctions
predicted by the Gaia orbit are fainter than the rest.

## Sample (Gaia archive, 2026-12-07)

`nss_two_body_orbit` with i = 60-120°, σ(i) < 8°, P = 0.5-1000 d, G = 14.5-18, not an `Eclipsing*` solution, with the
geometric eclipse condition of stage 8 (Gaia radius from `ap_xp`, else 1.5 R☉; companion 0.6 R☉; total mass 1.5 M☉):
806 orbits with eclipse probability ≥ 0.5; minus 4 in `vari_eclipsing_binary` → **802**.

## Test

Epoch photometry from the Gaia DataLink (`EPOCH_PHOTOMETRY`, Gaia DR4), points with flux/error > 20. For each of the two
conjunctions: window = 0.6 × the expected eclipse duration + 2σ of the predicted time (from the Gaia t_periastron and
period errors); a point is "strong" if it is fainter than the out-of-window median by > 4 robust σ and > 0.005 mag, and
"confirmed" if BP and RP are fainter too. The same test at two false conjunction times (+0.25 P, +0.37 P) gives the
false-alarm rate.

**Positive control:** the 28 stage-7e eclipsing binaries (eclipses known from TESS): 20 have Gaia epochs in the window,
but only 2-3 show the eclipse (e.g. TIC 395778904: one epoch 0.058 mag faint in G, BP and RP; TIC 362215415: 0.074 mag),
against 0-1 false alarms. The window is mostly wider than the eclipse, so ~100 sparse epochs catch it rarely.

## Result (426 stars processed)

| Criterion | Real conjunctions | False conjunctions (mean of 2) |
|---|---|---|
| ≥ 2 strong, or 1 strong confirmed in BP/RP and > 0.02 mag | 57 | 56.5 |
| ≥ 2 strong, ≥ 2 confirmed | 14 | 15 |
| ≥ 1 confirmed and > 0.05 mag | 16 | 8.5 |
| ≥ 3 strong | 19 | 20 |
| ≥ 1 confirmed and > 0.1 mag | 4 | 2 |

The real conjunctions show no more faint epochs than the false ones, except a weak excess for deep confirmed dips
(16 vs 8.5, about 2σ). The reason: for these faint stars the Gaia-predicted conjunction times are uncertain by days to
months (median 22 epochs inside a window), so random outliers fill the window.

Systems behind the weak excess with several consecutive faint epochs (worth a look, not detections):
Gaia DR4 5259702338935224192 (P = 610 d, 3 epochs 0.09 mag faint in G/BP/RP), 4281738663587710848 (P = 734 d, 6 epochs),
2065958129276776576 (P = 540 d, 4 epochs), 5524818060088196608 (P = 170 d, 4 epochs). If real, these would be eclipses
lasting weeks (giant primaries). Not checked further: the Gaia data server stopped answering.

**Result: no detection.** A test at the Gaia-predicted times is too blunt for faint stars; a better one would fit the
eclipse time freely (box search in orbital phase) and use false periods as control.

## Not done

- 376 stars not processed (data server errors from ~12:00 UTC on 2026-12-07).
- The four long-period systems above: plot the epochs against time.
