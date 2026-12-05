// Stage 7b: eclipse fits for the confirmed systems (browser tab on mast.stsci.edu).
// Needs parseFits() and median() from ../../01-tess-s56-bright/src/pipeline.js and api() from ../../06-gaia-dr4-transits/src/stage6.js.
// S = [[tic, t1, t2, n, depth_pct, dur_h, dphi_sec], ...]  (dphi_sec: phase of the other conjunction from the Gaia orbit)

// Light-curve files by TIC, best pipeline per sector, with time span in BTJD.
async function lcFilesByTic(tic) {
  const j = await api({ service: 'Mast.Caom.Filtered', format: 'json', pagesize: 500, params: { columns: 'dataURL,provenance_name,sequence_number,t_min,t_max',
    filters: [{ paramName: 'target_name', values: [String(tic)] }, { paramName: 'dataproduct_type', values: ['timeseries'] }] } });
  const pri = { SPOC: 0, 'TESS-SPOC': 1, QLP: 2 }, by = {};
  for (const r of j.data || []) if (/(_lc|_llc)\.fits$/.test(r.dataURL || '') && (r.provenance_name in pri) && r.sequence_number < 200) {
    const s = r.sequence_number, f = { p: r.provenance_name, s, u: r.dataURL, a: r.t_min - 56999.5, b: r.t_max - 56999.5 };
    (by[s] ||= []).push(f);
  }
  // best pipeline per sector, the others kept as fall-backs (early SPOC 2-min files sometimes cannot be downloaded from the browser)
  return Object.values(by).map(L => { L.sort((x, y) => pri[x.p] - pri[y.p]); return { ...L[0], alts: L.slice(1) }; }).sort((x, y) => x.s - y.s);
}

// Raw (not detrended) flux, QUALITY == 0, 10-min bins.
const LCC = new Map();
async function rawLC(u) {
  if (LCC.has(u)) return LCC.get(u);
  const f = parseFits(await fetch('/api/v0.1/Download/file?uri=' + u).then(x => x.arrayBuffer()));
  const g = n => f.cols.includes(n) ? f.get(n) : null;
  const T = g('TIME'), F = g('PDCSAP_FLUX') || g('KSPSAP_FLUX') || g('SAP_FLUX'), Q = g('QUALITY');
  const t = [], y = [];
  for (let i = 0; i < f.nrow; i++) if (isFinite(T[i]) && isFinite(F[i]) && F[i] > 0 && (!Q || Q[i] === 0)) { t.push(T[i]); y.push(F[i]); }
  const bw = 10 / 1440, bt = [], by = []; let s = 0, n = 0, k0 = t.length ? Math.floor(t[0] / bw) : 0;
  for (let i = 0; i < t.length; i++) { const k = Math.floor(t[i] / bw); if (k !== k0 && n) { bt.push(k0 * bw + bw / 2); by.push(s / n); s = 0; n = 0; } k0 = k; s += y[i]; n++; }
  if (n) { bt.push(k0 * bw + bw / 2); by.push(s / n); }
  const r = { t: bt, y: by }; LCC.set(u, r); if (LCC.size > 12) LCC.delete(LCC.keys().next().value);
  return r;
}

async function rawLCf(f) { for (const g of [f, ...(f.alts || [])]) { try { const r = await rawLC(g.u); f.p = g.p; return r; } catch (e) {} } throw new Error('no readable file for sector ' + f.s); }

const trap = (dt, dep, T14, f) => { const x = Math.abs(dt), h = T14 / 2, ti = f * T14; return x >= h ? 0 : x <= h - ti ? -dep : -dep * (h - x) / ti; };

// Least squares y = m(t) * (c0 + c1 X + c2 X^2); returns chi2 (unit weights) and coefficients.
function baseFit(X, y, m) {
  const A = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], b = [0, 0, 0];
  for (let i = 0; i < X.length; i++) { const v = [m[i], m[i] * X[i], m[i] * X[i] * X[i]]; for (let p = 0; p < 3; p++) { b[p] += v[p] * y[i]; for (let q = 0; q < 3; q++) A[p][q] += v[p] * v[q]; } }
  const det = M => M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
  const D = det(A); if (!D) return { chi2: 1e30, c: [1, 0, 0] };
  const c = [0, 1, 2].map(k => det(A.map((row, i) => row.map((v, j) => j === k ? b[i] : v))) / D);
  let chi2 = 0; for (let i = 0; i < X.length; i++) { const r = y[i] - m[i] * (c[0] + c[1] * X[i] + c[2] * X[i] * X[i]); chi2 += r * r; }
  return { chi2, c };
}

function nelderMead(fn, x0, step, it = 300) {
  const n = x0.length; let S = [x0.slice()]; for (let i = 0; i < n; i++) { const x = x0.slice(); x[i] += step[i]; S.push(x); }
  let F = S.map(fn);
  for (let k = 0; k < it; k++) {
    const o = F.map((v, i) => i).sort((a, b) => F[a] - F[b]); S = o.map(i => S[i]); F = o.map(i => F[i]);
    const c = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) c[j] += S[i][j] / n;
    const pt = a => c.map((v, j) => v + a * (S[n][j] - v));
    const xr = pt(-1), fr = fn(xr);
    if (fr < F[0]) { const xe = pt(-2), fe = fn(xe); if (fe < fr) { S[n] = xe; F[n] = fe; } else { S[n] = xr; F[n] = fr; } }
    else if (fr < F[n - 1]) { S[n] = xr; F[n] = fr; }
    else { const xc = pt(0.5), fc = fn(xc); if (fc < F[n]) { S[n] = xc; F[n] = fc; } else for (let i = 1; i <= n; i++) { S[i] = S[i].map((v, j) => S[0][j] + 0.5 * (v - S[0][j])); F[i] = fn(S[i]); } }
  }
  const i = F.indexOf(Math.min(...F)); return { x: S[i], f: F[i] };
}

// Trapezoid fit of one eclipse in a window around tc0 (search +-dtc). Needs data on both sides.
function fitEclipse(t, y, tc0, dep0, T14g, dtc) {
  const hw = dtc + T14g / 2 + Math.max(0.4, T14g);
  const I = []; for (let i = 0; i < t.length; i++) if (Math.abs(t[i] - tc0) < hw) I.push(i);
  if (I.length < 30) return null;
  const tt = I.map(i => t[i]), med = median(I.map(i => y[i])), yy = I.map(i => y[i] / med), X = tt.map(v => v - tc0);
  const cost = p => { const [tc, dep, T14, f] = p; if (dep <= 0 || dep > 0.9 || T14 < 0.03 || T14 > 2.5 * T14g + 0.1 || f < 0.03 || f > 0.5 || Math.abs(tc - tc0) > dtc) return 1e30;
    return baseFit(X, yy, tt.map(v => 1 + trap(v - tc, dep, T14, f))).chi2; };
  let best = null;
  for (let tc = tc0 - dtc; tc <= tc0 + dtc + 1e-9; tc += Math.max(T14g / 8, 0.005)) for (const T14 of [0.8 * T14g, 1.2 * T14g]) {
    const r = nelderMead(cost, [tc, dep0, T14, 0.2], [T14g / 10, dep0 / 4, T14g / 5, 0.1], 120); if (!best || r.f < best.f) best = r;
  }
  best = nelderMead(cost, best.x, [T14g / 20, best.x[1] / 8, best.x[2] / 10, 0.05], 300);
  const [tc, dep, T14, f] = best.x, N = tt.length, s2 = best.f / (N - 7), sig = Math.sqrt(s2);
  const inn = tt.filter(v => Math.abs(v - tc) < T14 / 2).length, left = tt.filter(v => v < tc - T14 / 2).length, right = tt.filter(v => v > tc + T14 / 2).length;
  const cad = Math.max(10 / 1440, median(tt.slice(1).map((v, i) => v - tt[i])));   // 10 min, or 30 min in sectors 1-26
  const full = inn >= 0.6 * T14 / cad && left * cad >= 0.1 && right * cad >= 0.1;
  // sigma(tc): profile in tc with shape fixed, delta chi2 = 1 after scaling by reduced chi2
  const prof = x => cost([x, dep, T14, f]); let lo = tc, hi = tc; const h = Math.max(T14 / 400, 0.0003);
  while (lo > tc - T14 && (prof(lo) - best.f) / s2 < 1) lo -= h; while (hi < tc + T14 && (prof(hi) - best.f) / s2 < 1) hi += h;
  return { tc, stc: Math.max((hi - lo) / 2, 0.0003), dep, T14, f, sig, N, inn, full, snr: dep / sig * Math.sqrt(Math.max(inn, 1)) };
}

// Weighted linear ephemeris tc = T0 + P * E.
function ephem(E, tc, s) {
  let Sw = 0, Sx = 0, Sy = 0, Sxx = 0, Sxy = 0;
  for (let i = 0; i < E.length; i++) { const w = 1 / s[i] ** 2; Sw += w; Sx += w * E[i]; Sy += w * tc[i]; Sxx += w * E[i] ** 2; Sxy += w * E[i] * tc[i]; }
  const D = Sw * Sxx - Sx * Sx, P = (Sw * Sxy - Sx * Sy) / D, T0 = (Sy * Sxx - Sx * Sxy) / D;
  const res = E.map((e, i) => tc[i] - T0 - P * e), chi2 = res.reduce((a, r, i) => a + (r / s[i]) ** 2, 0), sc = E.length > 2 ? Math.max(1, Math.sqrt(chi2 / (E.length - 2))) : 1;
  return { P, T0, sP: Math.sqrt(Sw / D) * sc, sT0: Math.sqrt(Sxx / D) * sc, res, sc };
}

// Box search for the secondary eclipse in a phase window around dphi (detrended by running median).
function secSearch(chunks, P, T0, dphi, T14, sdp) {
  const W = Math.max(1, 3 * T14), pts = [];
  for (const { t, y } of chunks) { let lo = 0, hi = 0;
    for (let i = 0; i < t.length; i++) { while (t[lo] < t[i] - W / 2) lo++; while (hi < t.length && t[hi] <= t[i] + W / 2) hi++;
      let ph = ((t[i] - T0) / P) % 1; if (ph < 0) ph += 1; let d = ph - dphi; d -= Math.round(d);
      if (Math.abs(d) < sdp + T14 / P) pts.push([d * P, y[i] / median(y.slice(lo, hi)) - 1]); } }
  if (pts.length < 50) return null;
  const sig = 1.4826 * median(pts.map(p => Math.abs(p[1]))); let best = null;
  for (const D of [0.7 * T14, T14, 1.3 * T14]) for (let c = -sdp * P; c <= sdp * P; c += Math.max(D / 6, 0.01)) {
    let s = 0, n = 0; for (const [x, v] of pts) if (Math.abs(x - c) < D / 2) { s += v; n++; }
    if (n < 3) continue; const dep = -s / n, snr = dep / sig * Math.sqrt(n); if (!best || snr > best.snr) best = { dphase: c / P, dep, snr, n, D };
  }
  return best && { phase: +(dphi + best.dphase).toFixed(4), depPct: +(best.dep * 100).toFixed(3), snr: +best.snr.toFixed(1), npts: best.n };
}

async function fitSystem(row) {
  const [tic, t1, t2, n, depPct, durH, dphi] = row;
  const P0 = Math.abs(t2 - t1) / n, ta = Math.min(t1, t2), T14g = Math.max(durH / 24 * 1.2, 0.06), dep0 = Math.max(depPct / 100 * 1.2, 0.002);
  const files = await lcFilesByTic(tic); if (!files.length) return { tic, err: 'no LC' };
  const inFile = x => files.find(f => x > f.a + 0.2 && x < f.b - 0.2);
  // 1) the two known eclipses -> refined period
  const at = async (x, dtc, d0, w) => { const f = inFile(x); if (!f) return null; let lc; try { lc = await rawLCf(f); } catch (e) { return null; } const r = fitEclipse(lc.t, lc.y, x, d0, w, dtc); return r && { ...r, sec: f.s, pipe: f.p }; };
  const A = await at(ta, 0.25, dep0, T14g), B = await at(ta + n * P0, 0.25, dep0, T14g);
  if (!A || !B) return { tic, err: 'known eclipses not fitted' };
  const P1 = (B.tc - A.tc) / n, sP1 = Math.hypot(A.stc, B.stc) / n, Tg = (A.T14 + B.T14) / 2, dg = (A.dep + B.dep) / 2;
  // 2) all other predicted eclipses in the data (at most 14, spread over the baseline)
  let ks = []; for (const f of files) for (let k = Math.ceil((f.a - ta) / P1); ta + k * P1 < f.b; k++) if (k !== 0 && k !== n && inFile(ta + k * P1)) ks.push(k);
  ks = [...new Set(ks)].sort((a, b) => a - b); if (ks.length > 12) { const st = ks.length / 12; ks = Array.from({ length: 12 }, (_, i) => ks[Math.floor(i * st)]); }
  const ecl = [{ k: 0, ...A }, { k: n, ...B }];
  for (const k of ks) { const dk = Math.min(Math.abs(k), Math.abs(k - n)); const r = await at(ta + k * P1, Math.min(0.5, 0.03 + 4 * sP1 * dk), dg, Tg); if (r) ecl.push({ k, ...r }); }
  const good = ecl.filter(e => e.full && e.snr > 7 && e.dep > 0.3 * dg && e.dep < 3 * dg);
  if (good.length < 2) return { tic, err: 'fewer than 2 full eclipses', n: ecl.length };
  let eph = ephem(good.map(e => e.k), good.map(e => e.tc), good.map(e => e.stc));
  const keep = good.filter((e, i) => Math.abs(eph.res[i]) < Math.max(5 * e.stc * eph.sc, 0.01)); if (keep.length >= 2 && keep.length < good.length) eph = ephem(keep.map(e => e.k), keep.map(e => e.tc), keep.map(e => e.stc));
  const used = keep.length >= 2 ? keep : good;
  // move T0 to the epoch closest to the weighted mean to reduce the P-T0 correlation
  const km = Math.round(used.reduce((a, e) => a + e.k / e.stc ** 2, 0) / used.reduce((a, e) => a + 1 / e.stc ** 2, 0));
  const T0 = eph.T0 + km * eph.P, sT0 = Math.min(...used.map(e => e.stc)) / Math.sqrt(used.length) * eph.sc;
  const med = a => { const b = a.slice().sort((x, y) => x - y); return b[b.length >> 1]; };
  const dep = med(used.map(e => e.dep)), T14 = med(used.map(e => e.T14)), fI = med(used.map(e => e.f));
  // 3) secondary eclipse: load sectors that contain the predicted secondary times
  const sdp = 0.06; const chunks = [];
  for (const f of files) { const c = ta + (dphi + Math.ceil((f.a - ta) / eph.P - dphi)) * eph.P; if (c < f.b && chunks.length < 6) { try { chunks.push(await rawLCf(f)); } catch (e) {} } }
  const sec = chunks.length ? secSearch(chunks, eph.P, A.tc, dphi, T14, sdp) : null;
  return { tic, nfiles: files.length, nEcl: used.length, P: +eph.P.toFixed(6), sP: +eph.sP.toFixed(6), T0: +T0.toFixed(5), sT0: +sT0.toFixed(5),
    depPct: +(dep * 100).toFixed(3), T14h: +(T14 * 24).toFixed(2), ingressFrac: +fI.toFixed(3), snrMin: +Math.min(...used.map(e => e.snr)).toFixed(0),
    depScatter: +(Math.max(...used.map(e => e.dep)) / Math.min(...used.map(e => e.dep))).toFixed(2), maxRes: +Math.max(...eph.res.map(Math.abs)).toFixed(4),
    pipes: [...new Set(used.map(e => e.pipe[0] + e.sec))].join(' '), sec };
}

// Background runner: results in localStorage 'fit7'.
async function runFits(S) {
  const R = JSON.parse(localStorage.getItem('fit7') || '{}'); window.FITSTATE = { done: Object.keys(R).length, total: S.length, running: true };
  for (const row of S) { if (R[row[0]]) continue; try { R[row[0]] = await fitSystem(row); } catch (e) { R[row[0]] = { tic: row[0], err: String(e).slice(0, 120) }; }
    localStorage.setItem('fit7', JSON.stringify(R)); FITSTATE.done = Object.keys(R).length; if (window.FITSTOP) break; }
  FITSTATE.running = false;
}
