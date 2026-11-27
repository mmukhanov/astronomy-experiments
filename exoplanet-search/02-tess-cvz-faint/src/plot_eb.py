"""Phase-folded light curve of TIC 233206302 (sectors 73-75, 78; 3-day running-median detrend, 3-h bins)."""
import sys, os
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

out = sys.argv[1]
P = 28.2686
# 40 bins over +-2.5 d around phase 0 (primary) and phase 0.5 (secondary), ppm
prim = [158,69,0,195,140,125,35,61,144,94,97,112,111,24,176,200,-2927,-6470,-7485,-8079,-7963,-7571,-6848,-3852,-53,620,871,1042,1172,1184,1116,1058,367,95,96,-63,-162,-310,-414,-257]
sec = [-140,-27,-188,-229,33,4,-83,-135,194,262,185,113,177,337,61,82,200,218,135,-111,-1256,-1154,-1264,-1114,-1082,-1235,-1220,-575,72,166,302,294,355,337,127,177,159,-40,-216,-209]
x = -2.5 + (np.arange(40) + 0.5) * 5 / 40

fig, ax = plt.subplots(1, 2, figsize=(11, 4), sharey=True)
ax[0].plot(x, np.array(prim) / 1e3, "o-", ms=4, color="C3")
ax[0].set_title("Primary eclipse (phase 0)")
ax[1].plot(x, np.array(sec) / 1e3, "o-", ms=4, color="C0")
ax[1].set_title("Secondary eclipse (phase 0.5)")
for a in ax:
    a.axhline(0, color="gray", lw=0.6); a.set_xlabel("time from mid-eclipse, days"); a.grid(alpha=.3)
ax[0].set_ylabel("relative flux, ppt (0.1% = 1 ppt)")
fig.suptitle(f"TIC 233206302 — TESS-SPOC FFI, P = {P} d: eclipsing binary with a red giant")
fig.savefig(os.path.join(out, "tic233206302_eclipses.png"), dpi=130, bbox_inches="tight")
print("ok")
