// Stage 6 follow-up for the 15 shortlisted signals (browser tabs on mast.stsci.edu).
// fold6: needs rawLCf/lcFilesByTic/median/nelderMead/trap from ../../07-gaia-dr4-edge-on/src/fit.js.
// neighbours6 + pixelTest: need ../../07-gaia-dr4-edge-on/src/pixel.js.

// Phase-folded light curve around the transit and over the whole orbit, plus a trapezoid fit of the fold.
async function fold6(tic, P, T0, durH, maxSectors = 4) {
  const D = durH / 24, files = (await lcFilesByTic(tic)).slice(-maxSectors);
  const ph = [], fl = [], used = [];
  for (const f of files) {
    let lc; try { lc = await rawLCf(f); } catch (e) { continue; }
    const { t, y } = lc, W = Math.max(1, 4 * D), inTr = t.map(v => { let d = ((v - T0) / P) % 1; d -= Math.round(d); return Math.abs(d * P) < 0.75 * D; });
    let lo = 0, hi = 0;
    for (let i = 0; i < t.length; i++) {
      while (t[lo] < t[i] - W / 2) lo++; while (hi < t.length && t[hi] <= t[i] + W / 2) hi++;
      const ref = []; for (let k = lo; k < hi; k++) if (!inTr[k]) ref.push(y[k]);
      if (ref.length < 10) continue;
      let p = ((t[i] - T0) / P) % 1; if (p < -0.25) p += 1; if (p >= 0.75) p -= 1;
      ph.push(p); fl.push(y[i] / median(ref) - 1);
    }
    used.push(f.p[0] + f.s);
  }
  if (ph.length < 100) return { tic, err: 'too few points' };
  // zoom: +-3 durations, bins of D/8
  { // drop corrupted points (> 10 MAD from zero, but never transit-depth points: those are < 0 and bounded)
    const mad = 1.4826 * median(fl.map(Math.abs)), keep = fl.map(v => v > -0.6 && v < 10 * mad);
    for (let i = fl.length - 1; i >= 0; i--) if (!keep[i]) { fl.splice(i, 1); ph.splice(i, 1); } }
  const zb = D / 8 / P, zw = 3 * D / P, zoom = [];
  for (let c = -zw; c <= zw + 1e-9; c += zb) { const v = fl.filter((_, i) => Math.abs(ph[i] - c) < zb / 2); if (v.length >= 3) zoom.push([+(c * P * 24).toFixed(3), +(median(v) * 1e6).toFixed(0), v.length]); }
  // whole orbit: 100 bins from -0.25 to 0.75
  const full = []; for (let b = 0; b < 100; b++) { const c = -0.25 + (b + 0.5) / 100, v = fl.filter((_, i) => Math.abs(ph[i] - c) < 0.005); if (v.length >= 3) full.push([+c.toFixed(3), +(median(v) * 1e6).toFixed(0)]); }
  // trapezoid fit of the unbinned fold near the transit (mid-time free within +-D/4)
  const I = []; for (let i = 0; i < ph.length; i++) if (Math.abs(ph[i]) < zw) I.push(i);
  const x = I.map(i => ph[i] * P), yv = I.map(i => fl[i]);
  const cost = ([tc, dep, T14, f]) => { if (dep <= 0 || T14 < 0.01 || T14 > 3 * D || f < 0.02 || f > 0.5 || Math.abs(tc) > D / 4) return 1e30; let s = 0; for (let k = 0; k < x.length; k++) { const r = yv[k] - trap(x[k] - tc, dep, T14, f); s += r * r; } return s; };
  const dep0 = Math.max(1e-4, -Math.min(...zoom.map(z => z[1])) / 1e6);
  let best = null; for (const f0 of [0.1, 0.25, 0.45]) { const r = nelderMead(cost, [0, dep0, D, f0], [D / 20, dep0 / 4, D / 5, 0.1], 400); if (!best || r.f < best.f) best = r; }
  const [tc, dep, T14, fI] = best.x, sig = Math.sqrt(best.f / (x.length - 4));
  // ingress fraction error from a profile in f (shape fixed otherwise, delta chi2 = 1)
  const s2 = sig * sig, prof = v => cost([tc, dep, T14, v]); let lo2 = fI, hi2 = fI;
  while (lo2 > 0.02 && (prof(lo2) - best.f) / s2 < 1) lo2 -= 0.005; while (hi2 < 0.5 && (prof(hi2) - best.f) / s2 < 1) hi2 += 0.005;
  return { tic, sectors: used.join(' '), n: ph.length, depthPpm: Math.round(dep * 1e6), T14h: +(T14 * 24).toFixed(2), ingressFrac: +fI.toFixed(3), ingressLo: +Math.max(0.02, lo2).toFixed(3), ingressHi: +Math.min(0.5, hi2).toFixed(3), tcMin: +(tc * 1440).toFixed(1), rmsPpm: Math.round(sig * 1e6), zoom, full };
}

// TIC stars within 2 TESS pixels (42"): the depth each would need if it were the eclipsing star.
async function neighbours6(tic, depthPpm) {
  const me = (await api({ service: 'Mast.Catalogs.Filtered.Tic', format: 'json', params: { columns: 'ID,ra,dec,Tmag,contratio,disposition', filters: [{ paramName: 'ID', values: [String(tic)] }] } })).data[0];
  const cone = (await api({ service: 'Mast.Catalogs.Tic.Cone', format: 'json', params: { ra: me.ra, dec: me.dec, radius: 42 / 3600 }, pagesize: 300 })).data || [];
  const fx = T => Math.pow(10, -0.4 * T), nb = cone.filter(s => String(s.ID) !== String(tic) && s.objType === 'STAR' && isFinite(s.Tmag));
  const ftot = fx(me.Tmag) + nb.reduce((a, s) => a + fx(s.Tmag) * Math.exp(-((s.dstArcSec / 21) ** 2) / 2), 0);   // neighbours weighted by a ~1-pixel Gaussian PSF
  const cand = nb.map(s => ({ tic: s.ID, T: +s.Tmag.toFixed(2), sep: +s.dstArcSec.toFixed(1), needDepth: +(depthPpm / 1e6 * ftot / (fx(s.Tmag) * Math.exp(-((s.dstArcSec / 21) ** 2) / 2))).toFixed(3) }))
    .filter(s => s.needDepth < 1).sort((a, b) => a.needDepth - b.needDepth);
  return { ra: me.ra, dec: me.dec, Tmag: me.Tmag, contratio: me.contratio, nNeighbours42: nb.length, capable: cand.slice(0, 5) };
}

// Difference-image centroids from several sectors, combined on the sky (sectors have different pixel orientations).
// Returns the SNR^2-weighted mean offset of the lost light from the target, in arcsec, and the per-sector values.
async function multiPix(tic, ra, dec, P, T0, T14h, maxSectors = 6) {
  const T14 = T14h / 24, files = await lcFilesByTic(tic), per = [];
  const secs = files.map(f => { const tcs = []; for (let k = Math.ceil((f.a - T0) / P); T0 + k * P < f.b; k++) { const c = T0 + k * P; if (c > f.a + 0.3 && c < f.b - 0.3) tcs.push(c); } return { s: f.s, tcs }; })
    .filter(c => c.tcs.length >= 2).slice(-maxSectors);
  for (const c of secs) {
    let z; try { z = new Uint8Array(await (await fetch('/tesscut/api/v0.1/astrocut?ra=' + ra + '&dec=' + dec + '&y=11&x=11&sector=' + c.s)).arrayBuffer()); } catch (e) { continue; }
    if (z[0] !== 80 || z[1] !== 75) continue;
    const buf = unzip1(z), C = readCut(buf, fitsHDUs(buf)), DI = diffImage(C, c.tcs, T14); if (!DI) continue;
    const tp = wcsPix(C.wcs, ra, dec), dc = peakCentroid(DI.dif, 11), snr = DI.dif[dc.pk] / (DI.sd[dc.pk] || 1);
    const h = C.wcs, dx = dc.x - tp.x, dy = dc.y - tp.y;   // pixel offset -> sky offset (arcsec) through the PC matrix
    const dxi = (h.PC1_1 * dx + h.PC1_2 * dy) * 3600, deta = (h.PC2_1 * dx + h.PC2_2 * dy) * 3600;
    per.push({ s: c.s, ntr: c.tcs.length, snr: +snr.toFixed(1), dxi: +dxi.toFixed(1), deta: +deta.toFixed(1), off: +Math.hypot(dxi, deta).toFixed(1) });
  }
  const ok = per.filter(p => p.snr >= 3); if (!ok.length) return { tic, per, err: 'no sector with difference-image SNR >= 3' };
  const w = ok.map(p => p.snr ** 2), W = w.reduce((a, b) => a + b, 0);
  const mx = ok.reduce((a, p, i) => a + w[i] * p.dxi, 0) / W, my = ok.reduce((a, p, i) => a + w[i] * p.deta, 0) / W;
  const snrTot = Math.sqrt(W), sig = 21 / snrTot;   // ~1 pixel / combined SNR
  return { tic, per, nUsed: ok.length, snrTot: +snrTot.toFixed(1), offArcsec: +Math.hypot(mx, my).toFixed(1), sigmaArcsec: +sig.toFixed(1), dxi: +mx.toFixed(1), deta: +my.toFixed(1) };
}
