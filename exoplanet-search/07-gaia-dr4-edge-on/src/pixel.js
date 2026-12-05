// Stage 7c: difference-image centroid test on TESScut FFI cutouts (browser tab on mast.stsci.edu).
// Needs median(), api() and lcFilesByTic() (fit.js). Uses the fitted ephemerides in localStorage 'fit7'.
// For each eclipse in one sector: in-eclipse frames |t - tc| < 0.3 T14, out-of-eclipse frames on both sides.
// diff = mean(out) - mean(in) per pixel shows where the light was lost.

const unzip1 = b => { const n = b[26] | (b[27] << 8), e = b[28] | (b[29] << 8); return b.slice(30 + n + e).buffer; }; // TESScut zips are stored, not deflated

function fitsHDUs(buf) {
  const u8 = new Uint8Array(buf); let off = 0; const H = [];
  const hdr = () => { const h = {};
    for (let blk = 0; blk < 50 && off + 2880 <= u8.length; blk++) {
      for (let i = 0; i < 36; i++) { const c = String.fromCharCode(...u8.subarray(off + i * 80, off + i * 80 + 80)); const k = c.slice(0, 8).trim();
        if (k === 'END') { off += 2880; return h; }
        if (c[8] === '=') { let v = c.slice(10).split(' /')[0].trim(); if (v.startsWith("'")) v = c.slice(10).match(/'([^']*)'/)?.[1]?.trim() ?? v; else if (v === 'T' || v === 'F') v = v === 'T'; else if (!isNaN(+v)) v = +v; h[k] = v; } }
      off += 2880; }
    return null; };
  for (let k = 0; k < 5 && off < u8.length; k++) { const h = hdr(); if (!h) break; const start = off; let size = 0;
    if (h.NAXIS > 0) { size = Math.abs(h.BITPIX) / 8; for (let i = 1; i <= h.NAXIS; i++) size *= h['NAXIS' + i]; size += (h.PCOUNT || 0); }
    H.push({ h, start }); off = start + Math.ceil(size / 2880) * 2880; }
  return H;
}

// RA/Dec -> 1-based pixel (TAN with PC matrix, as in the TESScut aperture extension).
function wcsPix(h, ra, dec) {
  const D = Math.PI / 180, a0 = h.CRVAL1 * D, d0 = h.CRVAL2 * D, a = ra * D, d = dec * D;
  const cosc = Math.sin(d0) * Math.sin(d) + Math.cos(d0) * Math.cos(d) * Math.cos(a - a0);
  const xi = Math.cos(d) * Math.sin(a - a0) / cosc / D, eta = (Math.cos(d0) * Math.sin(d) - Math.sin(d0) * Math.cos(d) * Math.cos(a - a0)) / cosc / D;
  const p11 = h.PC1_1 * (h.CDELT1 || 1), p12 = h.PC1_2 * (h.CDELT1 || 1), p21 = h.PC2_1 * (h.CDELT2 || 1), p22 = h.PC2_2 * (h.CDELT2 || 1), det = p11 * p22 - p12 * p21;
  return { x: h.CRPIX1 + (p22 * xi - p12 * eta) / det, y: h.CRPIX2 + (-p21 * xi + p11 * eta) / det };
}

function readCut(buf, H) {
  const h = H[1].h, dv = new DataView(buf), sz = { D: 8, E: 4, J: 4, I: 2, B: 1, A: 1, K: 8 }; let pos = 0; const col = {};
  for (let i = 1; i <= h.TFIELDS; i++) { const m = String(h['TFORM' + i]).match(/^(\d*)([A-Z])/), rep = m[1] ? +m[1] : 1; col[h['TTYPE' + i]] = { pos, rep }; pos += rep * sz[m[2]]; }
  const nr = h.NAXIS2, rl = h.NAXIS1, base = H[1].start, np = col.FLUX.rep, t = new Float64Array(nr), q = new Int32Array(nr), F = new Float32Array(nr * np);
  for (let r = 0; r < nr; r++) { const p = base + r * rl; t[r] = dv.getFloat64(p + col.TIME.pos); q[r] = dv.getInt32(p + col.QUALITY.pos); for (let k = 0; k < np; k++) F[r * np + k] = dv.getFloat32(p + col.FLUX.pos + 4 * k); }
  return { t, q, F, np, nx: H[2].h.NAXIS1, wcs: H[2].h };
}

function diffImage(C, tcs, T14) {
  const { t, q, F, np } = C, inS = new Float64Array(np), outS = new Float64Array(np), out2 = new Float64Array(np); let nin = 0, nout = 0;
  const w1 = 0.75 * T14 + 0.08, w2 = w1 + Math.max(T14, 0.4);
  for (let r = 0; r < t.length; r++) { if (q[r] || !isFinite(t[r])) continue; let bad = false; for (let k = 0; k < np; k++) if (!isFinite(F[r * np + k])) { bad = true; break; } if (bad) continue;
    const dt = Math.min(...tcs.map(c => Math.abs(t[r] - c)));
    if (dt < 0.3 * T14) { for (let k = 0; k < np; k++) inS[k] += F[r * np + k]; nin++; }
    else if (dt > w1 && dt < w2) { for (let k = 0; k < np; k++) { outS[k] += F[r * np + k]; out2[k] += F[r * np + k] ** 2; } nout++; } }
  if (nin < 3 || nout < 6) return null;
  const oot = Array.from(outS, v => v / nout), dif = oot.map((v, k) => v - inS[k] / nin), sd = oot.map((v, k) => Math.sqrt(Math.max(out2[k] / nout - v * v, 0)) * Math.sqrt(1 / nin + 1 / nout));
  return { oot, dif, sd, nin, nout };
}

// Flux-weighted centroid in a (2r+1)^2 box around the brightest pixel (1-based pixel coordinates).
function peakCentroid(img, nx, r = 1) {
  let pk = 0; img.forEach((v, k) => { if (v > img[pk]) pk = k; }); const cx = pk % nx, cy = Math.floor(pk / nx); let s = 0, sx = 0, sy = 0;
  for (let y = Math.max(0, cy - r); y <= Math.min(nx - 1, cy + r); y++) for (let x = Math.max(0, cx - r); x <= Math.min(nx - 1, cx + r); x++) { const v = Math.max(0, img[y * nx + x]); s += v; sx += v * (x + 1); sy += v * (y + 1); }
  return { x: sx / s, y: sy / s, pk };
}

async function pixelTest(tic, ra, dec, tmag, depPct, durH, fit, pickIndex = 0) {   // pickIndex > 0: second pass on another sector
  const P = fit.P, T0 = fit.T0, T14 = (fit.T14h || durH * 1.2) / 24;
  const files = await lcFilesByTic(tic);
  const cand = files.map(f => { const tcs = []; for (let k = Math.ceil((f.a - T0) / P); T0 + k * P < f.b; k++) { const c = T0 + k * P; if (c > f.a + 0.5 && c < f.b - 0.5) tcs.push(c); } return { s: f.s, tcs }; })
    .filter(c => c.tcs.length).sort((a, b) => (a.s > 55) - (b.s > 55) || (a.s > 26) - (b.s > 26) || b.tcs.length - a.tcs.length);
  if (cand.length <= pickIndex) return { tic, err: 'no sector with a full eclipse' };
  const c = cand[pickIndex], N = 11;
  const z = new Uint8Array(await (await fetch(`/tesscut/api/v0.1/astrocut?ra=${ra}&dec=${dec}&y=${N}&x=${N}&sector=${c.s}`)).arrayBuffer());
  if (z[0] !== 80 || z[1] !== 75) return { tic, err: 'cutout failed', sector: c.s };
  const buf = unzip1(z), C = readCut(buf, fitsHDUs(buf)), DI = diffImage(C, c.tcs, T14);
  if (!DI) return { tic, sector: c.s, err: 'too few frames' };
  const tp = wcsPix(C.wcs, ra, dec), dc = peakCentroid(DI.dif, N), oc = peakCentroid(DI.oot, N), snr = DI.dif[dc.pk] / (DI.sd[dc.pk] || 1);
  // neighbours bright enough to cause the observed depth if they were the eclipsing star
  const dmax = -2.5 * Math.log10(Math.min(0.99, depPct / 100));
  const cone = await api({ service: 'Mast.Catalogs.Tic.Cone', format: 'json', params: { ra, dec, radius: 0.0167 }, pagesize: 200 });
  const nb = (cone.data || []).filter(s => s.objType === 'STAR' && s.dstArcSec > 3 && s.Tmag < tmag + dmax).map(s => { const p = wcsPix(C.wcs, s.ra, s.dec); return { tic: s.ID, T: +s.Tmag.toFixed(2), sep: +s.dstArcSec.toFixed(1), dd: Math.hypot(p.x - dc.x, p.y - dc.y) }; });
  const dTarget = Math.hypot(tp.x - dc.x, tp.y - dc.y), closer = nb.filter(s => s.dd < dTarget);
  return { tic, sector: c.s, necl: c.tcs.length, nin: DI.nin, nout: DI.nout, snr: +snr.toFixed(1),
    offOOTpx: +Math.hypot(dc.x - oc.x, dc.y - oc.y).toFixed(3), offTargetPx: +dTarget.toFixed(3),
    nNeighbours: nb.length, closerNeighbours: closer.map(s => [s.tic, s.T, s.sep, +s.dd.toFixed(2)]), nearestNb: nb.sort((a, b) => a.dd - b.dd).slice(0, 2).map(s => [s.tic, s.T, s.sep, +s.dd.toFixed(2)]) };
}

// Background runner: results in localStorage 'pix7'. L = [[tic, ra, dec, tmag, depth_pct, dur_h, fallbackP, fallbackT0], ...]
async function runPixel(L) {
  const R = JSON.parse(localStorage.getItem('pix7') || '{}');
  window.PIXSTATE = { done: Object.keys(R).length, total: L.length, running: true };
  for (const [tic, ra, dec, tmag, dep, dur, P0, T00] of L) { if (R[tic]) continue;
    const FIT = JSON.parse(localStorage.getItem('fit7') || '{}'), FV = JSON.parse(localStorage.getItem('fit7_v1') || '{}');   // fit7_v1: first fit pass
    const f = FIT[tic] && !FIT[tic].err ? FIT[tic] : FV[tic] && !FV[tic].err ? FV[tic] : { P: P0, T0: T00 };
    try { R[tic] = await pixelTest(tic, ra, dec, tmag, f.depPct || dep, dur, f); } catch (e) { R[tic] = { tic, err: String(e).slice(0, 120) }; }
    localStorage.setItem('pix7', JSON.stringify(R)); PIXSTATE.done = Object.keys(R).length; if (window.PIXSTOP) break; }
  PIXSTATE.running = false;
}

// Second pass: systems with no result or difference-image SNR < 5 are retried on the next two candidate sectors; the best SNR is kept.
async function retryPixel(L) {
  const R = JSON.parse(localStorage.getItem('pix7') || '{}'), FIT = JSON.parse(localStorage.getItem('fit7') || '{}');
  for (const [tic, ra, dec, tmag, dep, dur, P0, T00] of L) {
    const r = R[tic]; if (r && !r.err && r.snr >= 5) continue;
    const f = FIT[tic] && !FIT[tic].err ? FIT[tic] : { P: P0, T0: T00 };
    for (const k of [1, 2]) { let t; try { t = await pixelTest(tic, ra, dec, tmag, f.depPct || dep, dur, f, k); } catch (e) { continue; }
      if (!t.err && (!R[tic] || R[tic].err || t.snr > R[tic].snr)) R[tic] = { ...t, pass: 2 }; }
    localStorage.setItem('pix7', JSON.stringify(R));
  }
}
