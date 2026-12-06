// Stage 9: search for extra transit-like dips (circumbinary planet candidates) in the TESS light curves of our
// eclipsing binaries, after masking the stellar eclipses. Browser tab on mast.stsci.edu.
// Needs: parseFits/median (../../01-tess-s56-bright/src/pipeline.js), api (../../06-gaia-dr4-transits/src/stage6.js),
// lcFilesByTic (../../07-gaia-dr4-edge-on/src/fit.js), loadLC2/events (../../07-gaia-dr4-edge-on/src/stage7.js, with the
// parseFits guard of 2026-12-06).
// Input rows: [tic, P, T0, T14h, secPhase, stage]. Output: localStorage 'CBP' {tic: {...}}.

async function cbpScan(row) {
  const [tic, P, T0, T14h, sp] = row, T14 = T14h / 24, files = await lcFilesByTic(tic);
  const ph = t => { let x = (t - T0) / P; return x - Math.floor(x); };
  const dph = (a, b) => { const d = Math.abs(a - b) % 1; return Math.min(d, 1 - d); };
  const wP = 0.75 * T14 / P + 0.002, wS = T14 / P + 0.01;          // half-widths of the masks, in phase
  const out = { tic, nsec: 0, nfail: 0, ev: [], rms: [] };
  for (const f of files) {
    let lc = null;
    for (const g of [f, ...(f.alts || [])]) { try { lc = await loadLC2(g.u, 1.0); if (lc) { f.p = g.p; break; } } catch (e) {} }
    if (!lc) { out.nfail++; continue; }
    const keep = lc.t.map(t => dph(ph(t), 0) > wP && (sp === '' || dph(ph(t), +sp) > wS));
    const t = lc.t.filter((_, i) => keep[i]), d = lc.d.filter((_, i) => keep[i]), ds = lc.ds.filter((_, i) => keep[i]);
    if (t.length < 200) continue;
    out.nsec++;
    const E = events(t, d, ds, [2 / 24, 4 / 24, 8 / 24]);
    out.rms.push([f.s, f.p[0], E.sig]);
    for (const e of E.ev) out.ev.push({ ...e, s: f.s, p: f.p[0], ph: +ph(e.t).toFixed(3) });
  }
  return out;
}

async function runCBP(rows) {
  const R = JSON.parse(localStorage.getItem('CBP') || '{}'); window.CBPS = { done: Object.keys(R).length, total: rows.length };
  for (const r of rows) { if (R[r[0]]) continue;
    try { R[r[0]] = await cbpScan(r); } catch (e) { R[r[0]] = { tic: r[0], err: String(e).slice(0, 80) }; }
    localStorage.setItem('CBP', JSON.stringify(R)); CBPS.done++; await new Promise(z => setTimeout(z, 0)); }
  CBPS.fin = 1;
}
