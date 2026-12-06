// TESS BLS transit search that runs inside a browser tab on https://mast.stsci.edu
// (same-origin access to the MAST API and file downloads; no local install needed).
// Usage: open https://mast.stsci.edu/portal/Mashup/Clients/Mast/Portal.html,
// paste this file into the DevTools console, then: await runSector(56, 400)

// ---------- FITS (binary table) reader ----------
function parseFits(buf) {
  const u8 = new Uint8Array(buf), dv = new DataView(buf); let off = 0;
  // A failed download (HTML error page, truncated file) has no END card: refuse it instead of looping forever.
  if (String.fromCharCode(...u8.subarray(0, 6)) !== 'SIMPLE') throw new Error('not a FITS file');
  const readHdr = () => {
    const h = {};
    for (let blk = 0; blk < 200; blk++) {
      if (off + 2880 > u8.length) throw new Error('truncated FITS header');
      for (let i = 0; i < 36; i++) {
        const c = String.fromCharCode(...u8.subarray(off + i * 80, off + i * 80 + 80));
        const k = c.slice(0, 8).trim();
        if (k === 'END') { off += 2880; return h; }
        if (c[8] === '=') {
          let v = c.slice(10).split('/')[0].trim();
          if (v.startsWith("'")) v = c.slice(10).match(/'([^']*)'/)?.[1]?.trim() ?? v;
          else if (v === 'T' || v === 'F') v = v === 'T';
          else if (!isNaN(+v)) v = +v;
          h[k] = v;
        }
      }
      off += 2880;
    }
    throw new Error('FITS header without END');
  };
  const h0 = readHdr(), h1 = readHdr();
  const sz = { D: 8, E: 4, J: 4, I: 2, B: 1, L: 1, K: 8 }; const cols = {}; let pos = 0;
  for (let i = 1; i <= h1.TFIELDS; i++) {
    const m = String(h1['TFORM' + i]).match(/^(\d*)([A-Z])/); const rep = m[1] ? +m[1] : 1;
    cols[h1['TTYPE' + i]] = { pos, t: m[2] }; pos += rep * sz[m[2]];
  }
  const nrow = h1.NAXIS2, rl = h1.NAXIS1, base = off;
  const get = (name) => {
    const c = cols[name]; const a = new Float64Array(nrow);
    for (let r = 0; r < nrow; r++) {
      const p = base + r * rl + c.pos;
      a[r] = c.t === 'D' ? dv.getFloat64(p) : c.t === 'E' ? dv.getFloat32(p) : c.t === 'J' ? dv.getInt32(p) : c.t === 'I' ? dv.getInt16(p) : NaN;
    }
    return a;
  };
  return { h0, h1, nrow, get, cols: Object.keys(cols) };
}

const median = a => { const b = Float64Array.from(a).sort(); return b[b.length >> 1]; };

// ---------- clean, bin to 10 min, detrend with 0.75-day running median ----------
function prep(f) {
  const T = f.get('TIME'), F = f.get('PDCSAP_FLUX'), Q = f.get('QUALITY'); const bw = 10 / 1440;
  const t = [], y = [];
  for (let i = 0; i < f.nrow; i++) if (Q[i] === 0 && isFinite(F[i]) && isFinite(T[i])) { t.push(T[i]); y.push(F[i]); }
  const bt = [], by = []; let s = 0, n = 0, k0 = Math.floor(t[0] / bw);
  for (let i = 0; i < t.length; i++) {
    const k = Math.floor(t[i] / bw);
    if (k !== k0 && n) { bt.push(k0 * bw + bw / 2); by.push(s / n); s = 0; n = 0; }
    k0 = k; s += y[i]; n++;
  }
  if (n) { bt.push(k0 * bw + bw / 2); by.push(s / n); }
  const N = bt.length, d = new Float64Array(N), W = 0.375; let lo = 0, hi = 0;
  for (let i = 0; i < N; i++) {
    while (bt[lo] < bt[i] - W) lo++; while (hi < N && bt[hi] <= bt[i] + W) hi++;
    d[i] = by[i] / median(by.slice(lo, hi)) - 1;
  }
  return { t: bt, d };
}

// ---------- BLS search + simple vetting ----------
function analyze(f) {
  const p = prep(f);
  if (p.t.length < 1000) return { err: 'few points' };
  const sd = 1.4826 * median(Array.from(p.d).map(Math.abs));
  const tt = [], dd = [];
  for (let i = 0; i < p.t.length; i++) if (p.d[i] < 5 * sd && p.d[i] > -50 * sd) { tt.push(p.t[i]); dd.push(p.d[i]); }
  const n2 = tt.length, span = tt[n2 - 1] - tt[0];
  const durs = [1, 1.5, 2, 3, 4, 6].map(h => h / 24), Pmin = 0.5, Pmax = Math.min(15, span / 2);
  const mean = dd.reduce((a, b) => a + b, 0) / n2;
  let best = { pow: -1 }; const spec = []; let P = Pmin;
  while (P < Pmax) {
    const nb = Math.max(50, Math.ceil(P / (0.5 / 24)));
    const sb = new Float64Array(nb), cb = new Float64Array(nb);
    for (let i = 0; i < n2; i++) { const b = Math.floor((((tt[i] - tt[0]) / P) % 1) * nb); sb[b] += dd[i] - mean; cb[b]++; }
    let pbest = 0, pb = null;
    for (const D of durs) {
      const w = Math.max(1, Math.round(D / P * nb)); if (w > nb / 4) continue;
      let ss = 0, cc = 0; for (let j = 0; j < w; j++) { ss += sb[j]; cc += cb[j]; }
      for (let j = 0; j < nb; j++) {
        if (cc >= 3) { const r = cc / n2, pw = ss * ss / (cc * (1 - r)); if (ss < 0 && pw > pbest) { pbest = pw; pb = { P, D, ph: (j + w / 2) / nb, depth: -ss / cc, nin: cc }; } }
        const b2 = (j + w) % nb; ss += sb[b2] - sb[j]; cc += cb[b2] - cb[j];
      }
    }
    spec.push(pbest); if (pbest > best.pow) best = { pow: pbest, ...pb };
    P *= 1 + (1 / 24) / (span * 3);
  }
  const sm = spec.reduce((a, b) => a + b, 0) / spec.length;
  const sv = Math.sqrt(spec.reduce((a, b) => a + (b - sm) ** 2, 0) / spec.length);
  const SDE = (best.pow - sm) / sv;
  const t0 = tt[0] + best.ph * best.P;
  const ph = x => { let q = ((x - t0) / best.P) % 1; if (q < -0.5) q += 1; if (q > 0.5) q -= 1; return q; };
  const hw = best.D / best.P / 2; const oi = [0, 0], ei = [0, 0], sec = [0, 0], out = [];
  for (let i = 0; i < n2; i++) {
    const q = ph(tt[i]), ep = Math.round((tt[i] - t0) / best.P);
    if (Math.abs(q) < hw) { if (ep % 2 === 0) { ei[0] += dd[i]; ei[1]++; } else { oi[0] += dd[i]; oi[1]++; } }
    else if (Math.abs(Math.abs(q) - 0.5) < hw) { sec[0] += dd[i]; sec[1]++; } else out.push(dd[i]);
  }
  const m0 = median(out.slice(0, 2000));
  const sig = 1.4826 * median(out.map(x => Math.abs(x - m0))) || sd;
  const depthE = ei[1] ? -ei[0] / ei[1] : NaN, depthO = oi[1] ? -oi[0] / oi[1] : NaN, secD = sec[1] ? -sec[0] / sec[1] : 0;
  const ntr = new Set(tt.filter(x => Math.abs(ph(x)) < hw).map(x => Math.round((x - t0) / best.P))).size;
  return {
    tic: String(f.h0.TICID || f.h0.OBJECT), tmag: f.h0.TESSMAG, rstar: f.h0.RADIUS, teff: f.h0.TEFF,
    P: +best.P.toFixed(4), t0: +t0.toFixed(4), durH: +(best.D * 24).toFixed(1), depthPpm: Math.round(best.depth * 1e6),
    SDE: +SDE.toFixed(1), SNR: +(best.depth / sig * Math.sqrt(best.nin)).toFixed(1), ntr,
    oddEvenSig: +(Math.abs(depthE - depthO) / (sig * Math.sqrt(1 / Math.max(ei[1], 1) + 1 / Math.max(oi[1], 1)))).toFixed(1),
    secPpm: Math.round(secD * 1e6),
    rpEarth: f.h0.RADIUS ? +(Math.sqrt(Math.max(best.depth, 0)) * f.h0.RADIUS * 109.1).toFixed(1) : null,
  };
}

// ---------- MAST query + batch runner ----------
async function mastQ(filters, pagesize = 2000, page = 1) {
  const req = { service: 'Mast.Caom.Filtered', format: 'json', params: { columns: 'obs_id,target_name,dataURL', filters }, pagesize, page };
  return fetch('/api/v0/invoke', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'request=' + encodeURIComponent(JSON.stringify(req)) }).then(r => r.json());
}

async function runSector(sector, nStars, seed = sector) {
  const rows = [];
  for (let p = 1; p <= 8; p++) {
    const j = await mastQ([{ paramName: 'obs_collection', values: ['TESS'] }, { paramName: 'dataproduct_type', values: ['timeseries'] }, { paramName: 'sequence_number', values: [String(sector)] }], 2000, p);
    if (!j.data?.length) break; rows.push(...j.data.filter(r => /-s_lc\.fits$/.test(r.dataURL)));
  }
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (let i = rows.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [rows[i], rows[j]] = [rows[j], rows[i]]; }
  const queue = rows.slice(0, nStars), results = [];
  const worker = async () => {
    while (queue.length) {
      const r = queue.shift();
      try { const buf = await fetch('/api/v0.1/Download/file?uri=' + r.dataURL).then(x => x.arrayBuffer()); results.push({ ...analyze(parseFits(buf)), uri: r.dataURL }); }
      catch (e) { console.warn(r.target_name, e); }
    }
  };
  await Promise.all([worker(), worker(), worker()]);
  return results;
}

// Candidate cuts used in experiment 03:
const isCandidate = r => r.SDE >= 9 && r.SNR >= 10 && r.ntr >= 2 && r.oddEvenSig < 3 &&
  r.depthPpm < 30000 && Math.abs(r.secPpm) < r.depthPpm / 3;
