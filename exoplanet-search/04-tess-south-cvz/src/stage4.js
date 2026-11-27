// Stage 4 additions (browser tab on mast.stsci.edu). Requires parseFits, median (stage 1),
// prepW, findEvents (stage 3).

// Best contiguous block of sectors in the south CVZ (years 1, 3, 5), max 6 sectors.
function pickBlock(urls) {
  const s = urls.map(u => [+u.match(/s00(\d\d)/)[1], u]).sort((a, b) => a[0] - b[0]);
  const blocks = [[1, 13], [27, 39], [61, 69]].map(([a, b]) => s.filter(x => x[0] >= a && x[0] <= b));
  blocks.sort((a, b) => b.length - a.length);
  return blocks[0].slice(0, 6).map(x => x[1]);
}

// BLS core: phase-binned box search; bins = durs[0]/2, period step = durs[0]/(span*os).
function blsCore(tt, dd, Pmin, Pmax, durs, os) {
  const n2 = tt.length, span = tt[n2 - 1] - tt[0]; const mean = dd.reduce((a, b) => a + b, 0) / n2;
  let best = { pow: -1 }; const spec = []; let P = Pmin; const t00 = tt[0];
  while (P < Pmax) {
    const nb = Math.max(60, Math.ceil(P / (durs[0] / 2)));
    const sb = new Float64Array(nb), cb = new Float64Array(nb);
    for (let i = 0; i < n2; i++) { let x = (tt[i] - t00) / P; x -= Math.floor(x); const b = Math.floor(x * nb); sb[b] += dd[i] - mean; cb[b]++; }
    let pbest = 0, pb = null;
    for (const D of durs) {
      const w = Math.max(1, Math.round(D / P * nb)); if (w > nb / 5) continue;
      let ss = 0, cc = 0; for (let j = 0; j < w; j++) { ss += sb[j]; cc += cb[j]; }
      for (let j = 0; j < nb; j++) {
        if (cc >= 4 && ss < 0) { const r = cc / n2, pw = ss * ss / (cc * (1 - r)); if (pw > pbest) { pbest = pw; pb = { P, D, ph: (j + w / 2) / nb, depth: -ss / cc, nin: cc }; } }
        const b2 = (j + w) % nb; ss += sb[b2] - sb[j]; cc += cb[b2] - cb[j];
      }
    }
    spec.push(pbest); if (pbest > best.pow) best = { pow: pbest, ...pb };
    P *= 1 + durs[0] / (span * os);
  }
  const sm = spec.reduce((a, b) => a + b, 0) / spec.length;
  const sv = Math.sqrt(spec.reduce((a, b) => a + (b - sm) ** 2, 0) / spec.length);
  best.SDE = (best.pow - sm) / sv; best.t0 = t00 + best.ph * best.P; return best;
}

// BLS with prewhitening of sinusoidal/EB-like signals and a second-signal search.
// (vet() as in stage 2: SNR, number of transits, odd/even, secondary depth, maxFrac.)
function blsStar(parts) {
  let T = [], D = [];
  for (const p of parts) { T.push(...p.t); D.push(...p.d); }
  const o = T.map((x, i) => i).sort((a, b) => T[a] - T[b]); T = o.map(i => T[i]); D = o.map(i => D[i]);
  const sd = 1.4826 * median(D.map(Math.abs)); const k = D.map(x => x < 4 * sd && x > -30 * sd);
  T = T.filter((x, i) => k[i]); D = D.filter((x, i) => k[i]);
  const span = T[T.length - 1] - T[0]; const durs = [1.5, 3, 5, 8].map(h => h / 24); const Pmax = Math.min(40, span / 2);
  const res = [], varP = []; let it = 0;
  while (res.length < 2 && it < 5) {
    it++;
    const b = blsCore(T, D, 0.7, Pmax, durs, 1.5); const v = vet(T, D, b);
    const r = { P: +b.P.toFixed(4), t0: +b.t0.toFixed(4), durH: +(b.D * 24).toFixed(1), depthPpm: Math.round(b.depth * 1e6), SDE: +b.SDE.toFixed(1), ...v };
    if (Math.abs(v.secPpm) > r.depthPpm / 3 && r.SDE > 7) { // prewhiten
      varP.push(r.P); const nb = 50, sb = new Float64Array(nb), cb = new Float64Array(nb);
      const ph = x => { let q = (x - b.t0) / b.P; q -= Math.floor(q); return Math.floor(q * nb); };
      for (let i = 0; i < T.length; i++) { const kk = ph(T[i]); sb[kk] += D[i]; cb[kk]++; }
      D = D.map((y, i) => { const kk = ph(T[i]); return y - (cb[kk] ? sb[kk] / cb[kk] : 0); });
      continue;
    }
    res.push(r);
    const hw = b.D / b.P;
    const keep = T.map(x => { let q = ((x - b.t0) / b.P) % 1; if (q < -0.5) q += 1; if (q > 0.5) q -= 1; return Math.abs(q) >= hw; });
    T = T.filter((x, i) => keep[i]); D = D.filter((x, i) => keep[i]);
  }
  return { span: Math.round(span), varP, sig: res };
}

// Single events with the stage-3 lessons: >= 0.5 d from any data gap > 1 h, and the dip must also be in SAP flux.
function eventsVet(f, sec) {
  const T = f.get('TIME'), F = f.get('PDCSAP_FLUX'), S = f.get('SAP_FLUX'), Q = f.get('QUALITY');
  const idx = []; for (let i = 0; i < f.nrow; i++) if (isFinite(T[i]) && Q[i] === 0 && isFinite(F[i])) idx.push(i);
  if (idx.length < 100) return [];
  const tt = idx.map(i => T[i]); const gaps = [];
  for (let k = 1; k < tt.length; k++) if (tt[k] - tt[k - 1] > 1 / 24) gaps.push([tt[k - 1], tt[k]]);
  gaps.push([-1e9, tt[0]], [tt[tt.length - 1], 1e9]);
  const r = findEvents(prepW(f, 2.0, 30), sec); const out = [];
  for (const e of r.ev) {
    const dg = Math.min(...gaps.map(g => e.t < g[0] ? g[0] - e.t : e.t > g[1] ? e.t - g[1] : 0)); if (dg < 0.5) continue;
    const D = e.dh / 24;
    const inn = idx.filter(i => Math.abs(T[i] - e.t) < D / 2), o1 = idx.filter(i => { const x = Math.abs(T[i] - e.t); return x > D && x < D + 1; });
    const m = sel => sel.reduce((s, i) => s + S[i], 0) / sel.length; const sap = 1 - m(inn) / m(o1);
    if (!(sap > 0.5 * e.dep / 1e6)) continue;
    out.push({ ...e, sapPpm: Math.round(sap * 1e6), gapD: +dg.toFixed(2) });
  }
  return out;
}
