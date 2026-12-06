"""Phase-folded TESS light curves of the 15 shortlisted stage-6 signals, with the trapezoid fit (fold6 in followup.js)."""
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt, numpy as np
from pathlib import Path
R = Path(__file__).resolve().parent.parent
# tic: (P, depth ppm, T14 h, ingress fraction) from fold6
FIT = {'445282089': (4.15703, 5042, 6.4, .174), '190943559': (6.32657, 11171, 4.88, .126), '86898565': (6.52539, 7211, 6.11, .245),
       '93622019': (2.12391, 11154, 3.23, .199), '117516791': (2.01467, 2084, 2.09, .098), '210523180': (4.27322, 5318, 3.24, .134),
       '106734003': (8.14365, 6581, 5.42, .283), '73164353': (4.82045, 10531, 4.93, .104), '78685651': (9.69284, 27634, 4.22, .38),
       '107768284': (2.1079, 7808, 4.07, .167), '146812393': (9.70412, 21069, 4.27, .198), '339045240': (3.43698, 9498, 3.62, .181),
       '54788537': (2.71234, 11600, 4.14, .259), '114150604': (1.1328, 14010, 2.78, .155), '388560514': (2.75563, 11957, 2.53, .123)}
def trap(x, d, T, f):
    a = np.abs(x); h = T / 2; ti = f * T
    return np.where(a >= h, 0, np.where(a <= h - ti, -d, -d * (h - a) / ti))
rows = [l.split(';') for l in open(R / 'results/folds15.txt').read().strip().split('\n')]
for kind in ('zoom', 'full'):
    fig, ax = plt.subplots(5, 3, figsize=(12, 14))
    for a, (tic, zx, zy, fy) in zip(ax.flat, rows):
        P, d, T, f = FIT[tic]
        if kind == 'zoom':
            x = np.array(zx.split(), float); y = np.array(zy.split(), float) / 1e3
            a.plot(x, y, 'o', ms=3, color='0.3'); xx = np.linspace(x.min(), x.max(), 400)
            a.plot(xx, trap(xx, d, T, f) / 1e3, color='C0'); a.set_xlabel('hours from mid-transit')
            a.set_title(f'TIC {tic}  P={P} d  f={f:.2f}', fontsize=9)
        else:
            y = np.array([float(v) if v else np.nan for v in fy.split(' ')]) / 1e3; x = -0.25 + (np.arange(100) + .5) / 100
            a.plot(x, y, '.-', ms=3, lw=.5, color='0.3'); a.axvline(.5, color='C3', lw=.5, ls='--'); a.set_xlabel('phase')
            a.set_ylim(-3 * d / 1e3 / 10 - 2, 2); a.set_title(f'TIC {tic} (secondary at 0.5?)', fontsize=9)
        a.set_ylabel('flux - 1 (ppt)'); a.tick_params(labelsize=8)
    fig.tight_layout(); fig.savefig(R / f'plots/shortlist15_{kind}.png', dpi=110)
print('ok')
