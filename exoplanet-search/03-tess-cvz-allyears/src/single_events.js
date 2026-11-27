// Stage 3: single-event search across all TESS-SPOC FFI sectors (runs in a browser tab on mast.stsci.edu).
// Requires parseFits() and median() from ../../01-tess-s56-bright/src/pipeline.js.

// Clean (QUALITY == 0), bin to bwMin minutes, detrend with a running median of width W days.
function prepW(f, W, bwMin) {
  const T = f.get('TIME'), F = f.get('PDCSAP_FLUX'), Q = f.get('QUALITY'); const bw = bwMin / 1440;
  const t = [], y = [];
  for (let i = 0; i < f.nrow; i++) if (Q[i] === 0 && isFinite(F[i]) && isFinite(T[i])) { t.push(T[i]); y.push(F[i]); }
  if (t.length < 50) return { t: [], d: [] };
  const bt = [], by = []; let s = 0, n = 0, k0 = Math.floor(t[0] / bw);
  for (let i = 0; i < t.length; i++) {
    const k = Math.floor(t[i] / bw);
    if (k !== k0 && n) { bt.push(k0 * bw + bw / 2); by.push(s / n); s = 0; n = 0; }
    k0 = k; s += y[i]; n++;
  }
  if (n) { bt.push(k0 * bw + bw / 2); by.push(s / n); }
  const N = bt.length, d = new Float64Array(N); let lo = 0, hi = 0;
  for (let i = 0; i < N; i++) {
    while (bt[lo] < bt[i] - W / 2) lo++; while (hi < N && bt[hi] <= bt[i] + W / 2) hi++;
    d[i] = by[i] / median(by.slice(lo, hi)) - 1;
  }
  return { t: bt, d: Array.from(d) };
}

// Box search for single dips of 3/6/10/15 h; keep SNR > 7; merge events closer than 0.6 d.
function findEvents(p, sec) {
  const t = p.t, d = p.d; if (t.length < 100) return { sig: null, ev: [] };
  const sig = 1.4826 * median(d.map(Math.abs)); const ev = [];
  for (const Dh of [3, 6, 10, 15]) {
    const D = Dh / 24;
    for (let i = 0; i < t.length; i++) {
      let s = 0, c = 0; for (let j = i; j < t.length && t[j] < t[i] + D; j++) { s += d[j]; c++; }
      if (c < Math.max(4, Dh * 2 * 0.6)) continue;
      const dep = -s / c, snr = dep / sig * Math.sqrt(c);
      if (snr > 7) ev.push({ sec, t: +(t[i] + D / 2).toFixed(3), dh: Dh, dep: Math.round(dep * 1e6), snr: +snr.toFixed(1) });
    }
  }
  ev.sort((a, b) => a.t - b.t); const m = [];
  for (const e of ev) { const l = m[m.length - 1]; if (l && e.t - l.t < 0.6) { if (e.snr > l.snr) m[m.length - 1] = e; } else m.push(e); }
  return { sig: Math.round(sig * 1e6), ev: m };
}

// Artefact veto: an event is instrumental if >= 3 different stars have an event within +-0.3 d.
// (In stage 3 we also rejected strong events shared by 2 stars, and events next to data gaps — see README.)
function vetoShared(allEvents) {
  allEvents.sort((a, b) => a.t - b.t);
  for (let i = 0; i < allEvents.length; i++) {
    const s = new Set();
    for (let j = i; j >= 0 && allEvents[i].t - allEvents[j].t < 0.3; j--) s.add(allEvents[j].tic);
    for (let j = i + 1; j < allEvents.length && allEvents[j].t - allEvents[i].t < 0.3; j++) s.add(allEvents[j].tic);
    allEvents[i].nstar = s.size;
  }
  return allEvents.filter(e => e.nstar < 3);
}
