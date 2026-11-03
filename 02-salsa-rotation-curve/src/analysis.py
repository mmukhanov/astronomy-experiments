"""SALSA HI survey along the Galactic plane: rotation curve (tangent-point method) and a rough spiral-arm map.

Usage: python src/analysis.py data results
Input: data/l<LLL>.csv — SALSA CSV exports (frequency_hz, amplitude, vlsr_mps).
"""
import sys, glob, os, re
import numpy as np
from scipy.ndimage import median_filter
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

R0, V0 = 8.2, 233.0  # kpc, km/s (IAU-like values)
datadir, outdir = sys.argv[1], sys.argv[2]
os.makedirs(outdir, exist_ok=True)


def load(path):
    a = np.loadtxt(path, delimiter=",", comments="#", skiprows=0, usecols=(1, 2),
                   converters=None, dtype=float, ndmin=2) if False else None
    rows = [ln for ln in open(path) if ln[0].isdigit() or ln[0] == "-"]
    d = np.array([[float(x) for x in ln.split(",")] for ln in rows])
    v = d[:, 2] / 1000.0
    y = d[:, 1]
    o = np.argsort(v)
    return v[o], y[o]


def baseline(v, y):
    """Linear baseline from line-free wings |v| > 190 km/s, robust rms."""
    m = np.abs(v) > 190
    p = np.polyfit(v[m], y[m], 1)
    r = y - np.polyval(p, v)
    rms = 1.4826 * np.median(np.abs(r[m] - np.median(r[m])))
    return r, rms


obs = {}
for f in sorted(glob.glob(os.path.join(datadir, "l*.csv"))):
    l = int(re.search(r"l(\d+)", os.path.basename(f)).group(1))
    v, y = load(f)
    r, rms = baseline(v, y)
    obs[l] = (v, median_filter(r, 5), rms)

ls = sorted(obs)
lines = []

# ---- 1. Spectra overview ----
fig, ax = plt.subplots(figsize=(9, 11))
for k, l in enumerate(ls):
    v, r, rms = obs[l]
    sc = 1.0 / max(np.max(r[np.abs(v) < 180]), 5 * rms)
    ax.plot(v, r * sc * 0.9 + k, lw=0.8, color="k")
    ax.text(185, k + 0.1, f"l={l}°", fontsize=8)
ax.set_xlim(-180, 220); ax.set_xlabel("v_LSR, km/s"); ax.set_yticks([])
ax.set_title("SALSA torre — HI 21 cm along the Galactic plane (b=0°)")
ax.axvline(0, color="C0", lw=0.5)
fig.savefig(os.path.join(outdir, "spectra.png"), dpi=130, bbox_inches="tight")

# ---- 2. Rotation curve (tangent point, 0<l<90) ----
tp = []
for l in ls:
    if not 0 < l < 90:
        continue
    v, r, rms = obs[l]
    sel = (v > 0) & (v < 190)
    above = sel & (r > 3 * rms)
    if not above.any():
        lines.append(f"l={l}: no signal above 3 sigma at v>0")
        continue
    # terminal velocity: highest-velocity channel of the contiguous emission above 3 sigma
    idx = np.where(above)[0]
    vt = v[idx].max()
    R = R0 * np.sin(np.radians(l))
    Vrot = vt + V0 * np.sin(np.radians(l))
    tp.append((l, R, vt, Vrot))
    lines.append(f"l={l:3d}  v_term={vt:6.1f} km/s  R={R:4.2f} kpc  V_rot={Vrot:6.1f} km/s  (rms={rms:.2f})")

tp = np.array(tp)
if len(tp):
    fig, ax = plt.subplots(figsize=(8, 5))
    ax.plot(tp[:, 1], tp[:, 3], "o-", color="C3", label="measured (tangent points)")
    # Kepler curve through the measured point at R≈4 kpc: what we'd see beyond it
    # if (almost) all the mass were inside that radius
    i4 = np.argmin(np.abs(tp[:, 1] - 4.1))
    Rk = np.linspace(tp[i4, 1], 9, 100)
    ax.plot(Rk, tp[i4, 3] * np.sqrt(tp[i4, 1] / Rk), "--", color="gray",
            label=f"Kepler from R={tp[i4,1]:.1f} kpc (all mass inside, V∝1/√R)")
    ax.axhline(V0, color="C0", lw=0.8, ls=":", label=f"flat curve V={V0:.0f} km/s")
    ax.set_xlabel("R, distance from the Galactic centre, kpc"); ax.set_ylabel("V_rot, km/s")
    ax.set_ylim(0, 450); ax.set_xlim(0, 9); ax.grid(alpha=.3); ax.legend(fontsize=8)
    ax.set_title("Milky Way rotation curve from SALSA HI data")
    fig.savefig(os.path.join(outdir, "rotation_curve.png"), dpi=130, bbox_inches="tight")

# ---- 3. Face-on map (flat rotation curve kinematic distances) ----
from scipy.signal import find_peaks
pts = []
peak_lines = []
for l in ls:
    v, r, rms = obs[l]
    lr = np.radians(l)
    sm = median_filter(r, 9)
    pk, _ = find_peaks(sm, prominence=8 * rms, distance=8)
    pk = [p for p in pk if abs(v[p]) < 180]
    peak_lines.append(f"l={l:3d}: peaks at v_LSR = " + ", ".join(f"{v[p]:+.0f}" for p in pk) + " km/s")
    for vi, ri in zip(v[pk], sm[pk]):
        den = vi + V0 * np.sin(lr)
        if den <= 0:
            continue
        R = R0 * V0 * np.sin(lr) / den
        disc = R**2 - (R0 * np.sin(lr))**2
        if disc < 0:
            continue
        ds = sorted({round(R0 * np.cos(lr) + np.sqrt(disc), 3), round(R0 * np.cos(lr) - np.sqrt(disc), 3)})
        ds = [d for d in ds if d > 0.5]
        amb = len(ds) > 1  # inner Galaxy: near/far ambiguity
        for d in ds:
            pts.append((d * np.sin(lr), R0 - d * np.cos(lr), ri / rms, amb))
fig, ax = plt.subplots(figsize=(7, 7))
if pts:
    P = np.array([p[:3] for p in pts]); A = np.array([p[3] for p in pts])
    vmax = np.percentile(P[:, 2], 95)
    s = ax.scatter(P[~A, 0], P[~A, 1], c=P[~A, 2], s=60, cmap="viridis", vmin=0, vmax=vmax, label="HI peak")
    ax.scatter(P[A, 0], P[A, 1], facecolors="none", edgecolors=plt.cm.viridis(np.clip(P[A, 2] / vmax, 0, 1)),
               s=60, label="HI peak, near/far ambiguous (both shown)")
    plt.colorbar(s, ax=ax, label="peak signal / noise")
ax.add_patch(plt.Circle((0, 0), R0, fill=False, ls=":", color="gray"))
ax.plot(0, R0, "*", color="orange", ms=14, label="Sun")
ax.plot(0, 0, "x", color="k", ms=10, label="Galactic centre")
for l in ls:
    lr = np.radians(l)
    ax.plot([0, 20 * np.sin(lr)], [R0, R0 - 20 * np.cos(lr)], color="gray", lw=0.3)
ax.set_xlim(-2, 18); ax.set_ylim(-6, 22); ax.set_aspect("equal")
ax.set_xlabel("x, kpc"); ax.set_ylabel("y, kpc"); ax.legend(loc="lower right", fontsize=8)
ax.set_title("Where the HI is (kinematic distances, flat rotation curve)")
fig.savefig(os.path.join(outdir, "galaxy_map.png"), dpi=130, bbox_inches="tight")

open(os.path.join(outdir, "rotation_curve.txt"), "w").write("\n".join(lines) + "\n")
open(os.path.join(outdir, "peaks.txt"), "w").write("\n".join(peak_lines) + "\n")
print("\n".join(lines)); print("\n".join(peak_lines))
