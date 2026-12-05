"""VSX plots for TIC 41336167 from TESS-SPOC FFI PDCSAP data (30-min bins, eclipses masked in the 2-day detrend)."""
import numpy as np, matplotlib
matplotlib.use("Agg"); import matplotlib.pyplot as plt
MAX_T = 0.0  # magnitudes are relative to out-of-eclipse level (TESS band)
lc = np.loadtxt("lc_s6_s7.csv", delimiter=",", skiprows=1)
ph = np.loadtxt("phase_binned.csv", delimiter=",", skiprows=1)
fig, ax = plt.subplots(figsize=(9, 4.5))
ax.plot(lc[:, 0] + 2457000, lc[:, 1], "k.", ms=3)
ax.invert_yaxis(); ax.set_xlabel("BJD_TDB"); ax.set_ylabel("Δmag (TESS band)")
ax.set_title("TIC 41336167 = UCAC4 119-010379 — TESS sectors 6–7: secondary (left) and primary (right) eclipse")
fig.tight_layout(); fig.savefig("tic41336167_lightcurve.png", dpi=130)
fig, axs = plt.subplots(1, 2, figsize=(10, 4.5), sharey=True)
for a, m, lab in [(axs[0], ph[:, 0] < 0.5, "primary (phase 0)"), (axs[1], ph[:, 0] > 0.5, "secondary (phase 0.800)")]:
    a.plot(ph[m, 0], ph[m, 1], "k.-", ms=5, lw=0.5); a.set_xlabel("phase (P = 44.65451 d)"); a.set_title(lab)
axs[0].invert_yaxis(); axs[0].set_ylabel("Δmag (TESS band), median of 19 sectors")
fig.suptitle("TIC 41336167 — phased on P = 44.65451 d, Min I HJD 2458501.2400")
fig.tight_layout(); fig.savefig("tic41336167_phase.png", dpi=130)
