"""Plots for experiment 03. Usage: python src/plot.py results"""
import sys, os, csv
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

out = sys.argv[1]
rows = list(csv.DictReader(open(os.path.join(out, "bls_s56_400.csv"))))
P = [float(r["bls_period_d"]) for r in rows]
S = [float(r["SDE"]) for r in rows]

known = {  # TIC -> label (TOIs in the sample whose period the pipeline recovered)
    "269701147": "HD 191939 b (planet)", "405932063": "TOI-5281.01 (PC)", "279177746": "TOI-1353 (FP)",
    "331034236": "TOI-1505 (FP)", "441732151": "TOI-1555 (FP)", "239541449": "TOI-5962 (FP)",
}
ebs = {"359497418": "EB", "468792279": "EB", "356822358": "variable", "199974508": "noise",
       "44276538": "TIC 44276538\n(rejected by sector 83)"}

fig, ax = plt.subplots(figsize=(9, 5.5))
ax.scatter(P, S, s=10, color="#999", label="400 stars, best BLS peak")
for r, p, s in zip(rows, P, S):
    if r["tic"] in known:
        ax.scatter(p, s, s=50, color="C2"); ax.annotate(known[r["tic"]], (p, s), fontsize=7, xytext=(4, 3), textcoords="offset points")
    elif r["tic"] in ebs:
        ax.scatter(p, s, s=50, color="C3"); ax.annotate(ebs[r["tic"]], (p, s), fontsize=7, xytext=(4, 3), textcoords="offset points")
ax.axhline(9, color="C0", ls="--", lw=0.8, label="SDE = 9 threshold")
ax.set_xscale("log"); ax.set_xlabel("BLS period, days"); ax.set_ylabel("SDE (signal detection efficiency)")
ax.scatter([], [], s=50, color="C2", label="known TOI, period recovered")
ax.scatter([], [], s=50, color="C3", label="new signal → rejected after vetting")
ax.legend(fontsize=8, loc="upper right"); ax.grid(alpha=.3)
ax.set_title("TESS sector 56, 400 random 2-min targets — BLS search")
fig.savefig(os.path.join(out, "sde_vs_period.png"), dpi=130, bbox_inches="tight")
print("ok")
