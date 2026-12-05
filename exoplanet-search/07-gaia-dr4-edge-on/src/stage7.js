// Stage 7 (browser tab on mast.stsci.edu). Requires parseFits, median, blsCore, vetAt, lcList from stage 6.
// E = [[source_id, ra, dec, P, P_err, inc, inc_err, ecc, nss_type, Gmag, parallax, tag], ...]

// Light curve with SAP flux kept for the event check; 20-min bins, running-median detrend of width W days.
async function loadLC2(u, W) {
  const f = parseFits(await fetch('/api/v0.1/Download/file?uri=' + u).then(x => x.arrayBuffer()));
  const T = f.get('TIME'), F = f.get('PDCSAP_FLUX') || f.get('KSPSAP_FLUX') || f.get('SAP_FLUX'), S = f.get('SAP_FLUX'), Q = f.get('QUALITY');
  const t = [], y = [], z = [];
  for (let i = 0; i < f.nrow; i++) if (isFinite(T[i]) && isFinite(F[i]) && F[i] > 0 && (!Q || Q[i] === 0) && S && isFinite(S[i])) { t.push(T[i]); y.push(F[i]); z.push(S[i]); }
  if (t.length < 50) return null;
  const bw = 20 / 1440, bt = [], by = [], bz = []; let s = 0, s2 = 0, n = 0, k0 = Math.floor(t[0] / bw);
  for (let i = 0; i < t.length; i++) { const k = Math.floor(t[i] / bw); if (k !== k0 && n) { bt.push(k0 * bw + bw / 2); by.push(s / n); bz.push(s2 / n); s = 0; s2 = 0; n = 0; } k0 = k; s += y[i]; s2 += z[i]; n++; }
  if (n) { bt.push(k0 * bw + bw / 2); by.push(s / n); bz.push(s2 / n); }
  const N = bt.length, d = new Array(N), ds = new Array(N); let lo = 0, hi = 0;
  for (let i = 0; i < N; i++) { while (bt[lo] < bt[i] - W / 2) lo++; while (hi < N && bt[hi] <= bt[i] + W / 2) hi++; d[i] = by[i] / median(by.slice(lo, hi)) - 1; ds[i] = bz[i] / median(bz.slice(lo, hi)) - 1; }
  return { t: bt, d, ds };
}

// Single events: box SNR > 7, >= 0.5 d from gaps > 2 h, dip also in SAP (>= 50 % of PDCSAP depth), merged within 0.6 d.
function events(t, d, ds, durs) {
  const sig = 1.4826 * median(d.map(Math.abs)); const gaps = [[-1e9, t[0]], [t[t.length - 1], 1e9]];
  for (let k = 1; k < t.length; k++) if (t[k] - t[k - 1] > 2 / 24) gaps.push([t[k - 1], t[k]]);
  const ev = [];
  for (const D of durs) for (let i = 0; i < t.length; i++) {
    let s = 0, s2 = 0, c = 0; for (let j = i; j < t.length && t[j] < t[i] + D; j++) { s += d[j]; s2 += ds[j]; c++; }
    if (c < Math.max(3, D * 72 * 0.6)) continue;
    const dep = -s / c, snr = dep / sig * Math.sqrt(c); if (snr <= 7) continue;
    const tc = t[i] + D / 2, dg = Math.min(...gaps.map(g => tc < g[0] ? g[0] - tc : tc > g[1] ? tc - g[1] : 0));
    if (dg < 0.5 || -s2 / c < 0.5 * dep) continue;
    ev.push({ t: +tc.toFixed(3), dh: +(D * 24).toFixed(1), dep: Math.round(dep * 1e6), snr: +snr.toFixed(1) });
  }
  ev.sort((a, b) => a.t - b.t); const m = [];
  for (const e of ev) { const l = m[m.length - 1]; if (l && e.t - l.t < 0.6) { if (e.snr > l.snr) m[m.length - 1] = e; } else m.push(e); }
  return { sig: Math.round(sig * 1e6), ev: m };
}

async function checkEdge(g) {
  const [sid, ra, dec, P, Perr, inc, incErr, ecc, type, Gmag, plx, tag] = g;
  const L = await lcList(ra, dec); if (L.err) return { sid, tag, err: L.err };
  const pri = { SPOC: 0, 'TESS-SPOC': 1, QLP: 2 }, bySec = {};
  for (const f of L.files) if ((f.p in pri) && f.s < 200) { if (!bySec[f.s] || pri[f.p] < pri[bySec[f.s].p]) bySec[f.s] = f; }
  const secs = Object.keys(bySec).map(Number).sort((a, b) => a - b);
  const M = Math.max(0.5, Math.min(3, L.mass || 1.2)) + (tag === 'EB' ? 0.6 : 0), R = Math.max(0.5, L.rad || 1.2);
  const a = Math.cbrt(M * (P / 365.25) ** 2) * 215.03, Dmax = P / Math.PI * Math.asin(Math.min(1, (R + (tag === 'EB' ? 0.8 : 0.1)) / a));
  const base = { sid, tag, tic: L.tic, tmag: L.tmag, P, Perr, inc, incErr, ecc, type, nsec: secs.length, DmaxH: +(Dmax * 24).toFixed(1) };
  if (!secs.length) return { ...base, err: 'no LC' };
  const pick = secs.length <= 6 ? secs : [...secs.slice(0, 3), ...secs.slice(-3)];
  const W = Math.min(3, Math.max(1, 3 * Dmax)); let T = [], D = [], S = [];
  for (const s of pick) { try { const lc = await loadLC2(bySec[s].u, W); if (lc) { T.push(...lc.t); D.push(...lc.d); S.push(...lc.ds); } } catch (e) {} }
  if (T.length < 300) return { ...base, err: 'few points' };
  const o = T.map((x, i) => i).sort((x, y) => T[x] - T[y]); T = o.map(i => T[i]); D = o.map(i => D[i]); S = o.map(i => S[i]);
  const durs = [0.3, 0.6, 1].map(f => Math.min(1, Math.max(1 / 24, f * Dmax)));
  const evs = events(T, D, S, durs);
  let fold = null;
  if (P <= 40) { const dP = Math.max(3 * Perr, 0.002 * P); const b = blsCore(T, D, P - dP, P + dP, durs, 4); fold = { P: b.P, t0: b.t0, ...vetAt(T, D, b.P, b.t0, b.D) }; }
  return { ...base, nev: evs.ev.length, top: evs.ev.sort((x, y) => y.snr - x.snr).slice(0, 4), fold };
}

// Period-match test: two events (SNR >= 10) separated by n * P_Gaia within max(0.1 d, 2 * sigma_P * n).
function pairAtPeriod(r, P = r.P) {
  const ev = r.top.filter(e => e.snr >= 10);
  for (let i = 0; i < ev.length; i++) for (let j = i + 1; j < ev.length; j++) {
    const dt = Math.abs(ev[j].t - ev[i].t), n = Math.round(dt / P);
    if (n >= 1 && Math.abs(dt - n * P) < Math.max(0.1, 2 * r.Perr * n)) return { n, off: Math.abs(dt - n * P), a: ev[i], b: ev[j] };
  }
  return null;
}
