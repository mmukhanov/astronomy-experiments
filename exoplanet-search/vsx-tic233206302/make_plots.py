"""VSX submission plots for TIC 233206302 = TYC 4212-412-1.

Input: ../02-tess-cvz-faint/results/tic233206302_lc_binned.csv
       (TESS-SPOC FFI PDCSAP, sectors 58-60, 73-81, 85-86; 3-day running median detrend with eclipses masked;
        2-h bins near eclipses, 8-h bins elsewhere; flux in units of 1e-5)
Usage: python make_plots.py
"""
import os
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

here = os.path.dirname(os.path.abspath(__file__))
d = np.loadtxt(os.path.join(here, "../02-tess-cvz-faint/results/tic233206302_lc_binned.csv"), delimiter=",", skiprows=1)
btjd, f = d[:, 0], d[:, 1] * 1e-5
TMAG = 8.753                     # TIC v8 TESS magnitude (out of eclipse)
mag = TMAG - 2.5 * np.log10(1 + f)
P, T0 = 28.29146, 3294.7776      # BTJD = BJD_TDB - 2457000

# 1) light curve: time vs magnitude
fig, ax = plt.subplots(figsize=(12, 4))
ax.plot(btjd + 2457000 - 2460000, mag, ".", ms=3, color="k")
ax.invert_yaxis()
ax.set_xlabel("BJD_TDB - 2460000"); ax.set_ylabel("TESS magnitude")
ax.set_title("TIC 233206302 = TYC 4212-412-1 — TESS-SPOC FFI light curve (sectors 58–86)")
ax.grid(alpha=.3)
fig.savefig(os.path.join(here, "tic233206302_lightcurve.png"), dpi=120, bbox_inches="tight")

# 2) phase plot
ph = ((btjd - T0) / P + 0.25) % 1 - 0.25
fig, ax = plt.subplots(figsize=(9, 4.5))
ax.plot(ph, mag, ".", ms=3, color="k")
ax.invert_yaxis()
ax.set_xlim(-0.25, 0.75)
ax.set_xlabel(f"phase (P = {P} d, Min I = BJD {T0 + 2457000:.4f})"); ax.set_ylabel("TESS magnitude")
ax.set_title("TIC 233206302 — phase plot: primary 0.009 mag, secondary 0.0013 mag (flat-bottomed)")
ax.grid(alpha=.3)
fig.savefig(os.path.join(here, "tic233206302_phase.png"), dpi=120, bbox_inches="tight")
print("ok")
