// Stage 6 (browser tab on mast.stsci.edu): test Gaia DR4 transit candidates on TESS light curves.
// Requires parseFits() and median() from ../../01-tess-s56-bright/src/pipeline.js (parseFits extended with type K)
// and blsCore() from ../../04-tess-south-cvz/src/stage4.js.
// G = [[source_id, ra, dec, P, T0_gaia, depth_mmag, duration_d, Gmag, parallax, gaia_candidate_id, comments], ...]

const api = req => fetch('/api/v0/invoke', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  body: 'request=' + encodeURIComponent(JSON.stringify(req)) }).then(r => r.json());

// Nearest TIC star (3.6") and its light-curve files.
async function lcList(ra, dec) {
  const tic = await api({ service: 'Mast.Catalogs.Tic.Cone', params: { ra, dec, radius: 0.001 }, format: 'json', pagesize: 10 });
  const t = (tic.data || []).filter(x => x.objType === 'STAR').sort((a, b) => a.dstArcSec - b.dstArcSec)[0];
  if (!t) return { err: 'no TIC' };
  const j = await api({ service: 'Mast.Caom.Filtered', format: 'json', pagesize: 500, params: { columns: 'obs_id,target_name,dataURL,provenance_name,sequence_number',
    filters: [{ paramName: 'target_name', values: [String(t.ID)] }, { paramName: 'dataproduct_type', values: ['timeseries'] }] } });
  const files = (j.data || []).filter(r => /(_lc|_llc)\.fits$/.test(r.dataURL || '')).map(r => ({ p: r.provenance_name, s: r.sequence_number, u: r.dataURL }));
  return { tic: t.ID, tmag: t.Tmag, rad: t.rad, teff: t.Teff, d: t.dstArcSec, files };
}

// One light curve: QUALITY == 0, PDCSAP (or QLP KSPSAP, or SAP), 10-min bins, running-median detrend of width W days.
async function loadLC(u, W) {
  const f = parseFits(await fetch('/api/v0.1/Download/file?uri=' + u).then(x => x.arrayBuffer()));
  const T = f.get('TIME'), F = f.get('PDCSAP_FLUX') || f.get('KSPSAP_FLUX') || f.get('SAP_FLUX'), Q = f.get('QUALITY');
  const t = [], y = [];
  for (let i = 0; i < f.nrow; i++) if (isFinite(T[i]) && isFinite(F[i]) && F[i] > 0 && (!Q || Q[i] === 0)) { t.push(T[i]); y.push(F[i]); }
  if (t.length < 50) return null;
  const bw = 10 / 1440, bt = [], by = []; let s = 0, n = 0, k0 = Math.floor(t[0] / bw);
  for (let i = 0; i < t.length; i++) { const k = Math.floor(t[i] / bw); if (k !== k0 && n) { bt.push(k0 * bw + bw / 2); by.push(s / n); s = 0; n = 0; } k0 = k; s += y[i]; n++; }
  if (n) { bt.push(k0 * bw + bw / 2); by.push(s / n); }
  const N = bt.length, d = new Array(N); let lo = 0, hi = 0;
  for (let i = 0; i < N; i++) { while (bt[lo] < bt[i] - W / 2) lo++; while (hi < N && bt[hi] <= bt[i] + W / 2) hi++; d[i] = by[i] / median(by.slice(lo, hi)) - 1; }
  return { t: bt, d };
}

// Depth, SNR, transit count, odd/even and secondary at a fixed ephemeris.
function vetAt(T, D, P, t0, Dur) {
  const ph = x => { let q = ((x - t0) / P) % 1; if (q < -0.5) q += 1; if (q > 0.5) q -= 1; return q; };
  const hw = Dur / P / 2, e = [0, 0], o = [0, 0], s = [0, 0], out = [], eps = new Set();
  for (let i = 0; i < T.length; i++) {
    const q = ph(T[i]), ep = Math.round((T[i] - t0) / P);
    if (Math.abs(q) < hw) { eps.add(ep); if (ep % 2 === 0) { e[0] += D[i]; e[1]++; } else { o[0] += D[i]; o[1]++; } }
    else if (Math.abs(Math.abs(q) - 0.5) < hw) { s[0] += D[i]; s[1]++; } else out.push(D[i]);
  }
  const sig = 1.4826 * median(out.map(Math.abs)) || 1e-3;
  const de = e[1] ? -e[0] / e[1] : NaN, dO = o[1] ? -o[0] / o[1] : NaN, dep = -(e[0] + o[0]) / Math.max(1, e[1] + o[1]);
  return { depthPpm: Math.round(dep * 1e6), snr: +(dep / sig * Math.sqrt(e[1] + o[1])).toFixed(1), ntr: eps.size,
    oddEven: +(Math.abs(de - dO) / (sig * Math.sqrt(1 / Math.max(e[1], 1) + 1 / Math.max(o[1], 1)))).toFixed(1),
    secPpm: s[1] ? Math.round(-s[0] / s[1] * 1e6) : null, secSnr: s[1] ? +((-s[0] / s[1]) / sig * Math.sqrt(s[1])).toFixed(1) : null };
}

async function checkCand(g) {
  const [sid, ra, dec, Pg, , depG, durG, Gmag] = g;
  const L = await lcList(ra, dec); if (L.err) return { sid, err: L.err };
  const pri = { SPOC: 0, 'TESS-SPOC': 1, QLP: 2 }, bySec = {};
  for (const f of L.files) if ((f.p in pri) && f.s < 200) { if (!bySec[f.s] || pri[f.p] < pri[bySec[f.s].p]) bySec[f.s] = f; }
  const secs = Object.keys(bySec).map(Number).sort((a, b) => a - b);
  const base = { sid, tic: L.tic, tmag: L.tmag, rad: L.rad, teff: L.teff, Pg, depG, G: Gmag, nsec: secs.length };
  if (!secs.length) return { ...base, err: 'no LC' };
  const W = Math.max(1.0, 4 * durG); let T = [], D = []; const used = [];
  for (const s of secs.slice(-4)) { try { const lc = await loadLC(bySec[s].u, W); if (lc) { T.push(...lc.t); D.push(...lc.d); used.push(bySec[s].p[0] + s); } } catch (e) {} }
  if (T.length < 500) return { ...base, err: 'few points' };
  const o = T.map((x, i) => i).sort((a, b) => T[a] - T[b]); T = o.map(i => T[i]); D = o.map(i => D[i]);
  const sd = 1.4826 * median(D.map(Math.abs)), k = D.map(x => x < 5 * sd && x > -60 * sd);
  T = T.filter((x, i) => k[i]); D = D.filter((x, i) => k[i]);
  const span = T[T.length - 1] - T[0], dG = Math.max(0.5 / 24, durG);
  const nb = blsCore(T, D, Pg * 0.997, Pg * 1.003, [dG * 0.7, dG, dG * 1.4], span > 200 ? 4 : 15);
  const vn = vetAt(T, D, nb.P, nb.t0, nb.D);
  // free BLS on the longest block of sectors closer than 60 d
  let T1 = [], D1 = []; { let bestN = 0; const segs = []; let st = 0;
    for (let i = 1; i <= T.length; i++) if (i === T.length || T[i] - T[i - 1] > 5) { segs.push([st, i]); st = i; }
    for (let a = 0; a < segs.length; a++) { let b = a; while (b + 1 < segs.length && T[segs[b + 1][0]] - T[segs[a][0]] < 60) b++;
      const n = segs[b][1] - segs[a][0]; if (n > bestN) { bestN = n; T1 = T.slice(segs[a][0], segs[b][1]); D1 = D.slice(segs[a][0], segs[b][1]); } } }
  const fb = blsCore(T1, D1, 0.3, Math.min(20, (T1[T1.length - 1] - T1[0]) / 2), [1, 2, 3, 5, 8].map(h => h / 24), 1.5);
  const harm = [0.5, 1, 2, 1 / 3, 3].find(r => Math.abs(fb.P / Pg / r - 1) < 0.004);
  return { ...base, used: used.join(' '), gP: +nb.P.toFixed(5), gT0: +nb.t0.toFixed(4), gDurH: +(nb.D * 24).toFixed(1),
    ...Object.fromEntries(Object.entries(vn).map(([k, v]) => ['g_' + k, v])), fP: +fb.P.toFixed(5), fSDE: +fb.SDE.toFixed(1), fHarm: harm || null };
}
