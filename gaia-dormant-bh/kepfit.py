"""Keplerian SB1 fit for Gaia DR4 epoch RVs.

Input: JSON list of {id, M1, d: [[t_gaia_days, rv, err], ...]}.
For each star: grid over P (log), e, and periastron phase; for fixed (P, e, phase)
the model RV = gamma + A*(cos nu + e) + B*sin nu is linear in (gamma, A, B),
with K = hypot(A, B). A jitter term is added in quadrature (fitted from residuals).
Outputs P, e, K, mass function and minimum M2 for the given M1.
"""
import json, sys
import numpy as np


def true_anomaly(M, e):
    E = M.copy()
    for _ in range(30):
        E = E - (E - e * np.sin(E) - M) / (1 - e * np.cos(E))
    return 2 * np.arctan2(np.sqrt(1 + e) * np.sin(E / 2), np.sqrt(1 - e) * np.cos(E / 2))


def fit(t, v, s, Pmin=1.5, Pmax=6000):
    w = 1 / s**2
    Ps = np.exp(np.arange(np.log(Pmin), np.log(Pmax), 0.0015))[:, None]
    best = (np.inf,)
    for e in (0, 0.2, 0.4, 0.6, 0.75, 0.85, 0.92):
        for ph in (np.linspace(0, 1, 24, endpoint=False) if e > 0 else [0.0]):
            M = np.mod(2 * np.pi * (t[None, :] / Ps - ph), 2 * np.pi)
            nu = true_anomaly(M, e) if e > 0 else M
            a = np.cos(nu) + e
            b = np.sin(nu)
            S00 = w.sum(); S01 = (w * a).sum(1); S02 = (w * b).sum(1)
            S11 = (w * a * a).sum(1); S12 = (w * a * b).sum(1); S22 = (w * b * b).sum(1)
            B0 = (w * v).sum(); B1 = (w * a * v).sum(1); B2 = (w * b * v).sum(1)
            S = np.stack([np.stack([np.full_like(S01, S00), S01, S02], -1),
                          np.stack([S01, S11, S12], -1), np.stack([S02, S12, S22], -1)], -2)
            B = np.stack([np.full_like(B1, B0), B1, B2], -1)
            ok = np.abs(np.linalg.det(S)) > 1e-9
            c = np.zeros_like(B)
            c[ok] = np.linalg.solve(S[ok], B[ok][..., None])[..., 0]
            r = v[None, :] - c[:, :1] - c[:, 1:2] * a - c[:, 2:3] * b
            chi = np.where(ok, (w * r * r).sum(1), np.inf)
            k = int(np.argmin(chi))
            if chi[k] < best[0]:
                best = (float(chi[k]), float(Ps[k, 0]), e, float(ph), c[k])
    chi, P, e, ph, c = best
    K = float(np.hypot(c[1], c[2]))
    return dict(chi=float(chi), P=float(P), e=float(e), ph=float(ph), K=K, gamma=float(c[0]))


def m2min(f, M1):
    lo, hi = 0.0, 1000.0
    for _ in range(80):
        m = (lo + hi) / 2
        if m**3 / (M1 + m) ** 2 < f:
            lo = m
        else:
            hi = m
    return lo


def main(path):
    data = json.load(open(path))
    out = []
    for o in data:
        d = np.array(o["d"], float)
        t, v, s = d[:, 0], d[:, 1], np.sqrt(d[:, 2] ** 2 + 1.0)
        r = fit(t, v, s)
        n = len(t)
        f = 1.0361e-7 * r["P"] * r["K"] ** 3 * (1 - r["e"] ** 2) ** 1.5
        r.update(id=o["id"], n=n, chi_red=r["chi"] / (n - 5), f=f, M1=o["M1"], M2min=m2min(f, o["M1"]))
        out.append(r)
        print(f'{o["id"]:>20} n={n:3d} P={r["P"]:8.2f} e={r["e"]:.2f} K={r["K"]:6.1f} '
              f'f={f:7.3f} M1={o["M1"]:.2f} M2min={r["M2min"]:6.2f} chi_red={r["chi_red"]:7.1f}', flush=True)
    json.dump(out, open(path.replace(".json", "_fit.json"), "w"), indent=1)


if __name__ == "__main__":
    main(sys.argv[1])
