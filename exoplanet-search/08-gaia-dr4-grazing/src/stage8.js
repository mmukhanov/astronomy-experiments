// Stage 8 runner (browser tab on mast.stsci.edu). Reuses checkEdge()/pairAtPeriod() from ../../07-gaia-dr4-edge-on/src/stage7.js
// with lcList()/vetAt() from ../../06-gaia-dr4-transits/src/stage6.js and blsCore() from ../../04-tess-south-cvz/src/stage4.js.
// Input: localStorage 'E8' = [[source_id, ra, dec, P, P_err, inc, inc_err, ecc, nss_type, Gmag, '', 'EB', R1, group, p_ecl], ...]
// (moved from the Gaia archive tab through window.name). Results: localStorage 'R8' {source_id: compact result}.
// Several workers run in parallel; each takes the next unprocessed star.
async function runStage8(nWorkers = 4) {
  const E = JSON.parse(localStorage.getItem('E8')), R = JSON.parse(localStorage.getItem('R8') || '{}');
  window.S8 = { total: E.length, done: Object.keys(R).length, running: nWorkers, t0: Date.now() };
  let next = 0;
  const worker = async () => {
    while (next < E.length && !window.STOP8) {
      const g = E[next++]; if (R[g[0]]) continue;
      let r; try { r = await checkEdge(g.slice(0, 12)); } catch (e) { r = { sid: g[0], err: String(e).slice(0, 80) }; }
      if (!r.err) { const m = pairAtPeriod(r), f1 = pairAtPeriod(r, r.P * 1.371), f2 = pairAtPeriod(r, r.P * 0.823);
        r = { tic: r.tic, tmag: r.tmag, nsec: r.nsec, nev: r.nev, DmaxH: r.DmaxH, top: r.top, fold: r.fold && { P: r.fold.P, snr: r.fold.snr, depthPpm: r.fold.depthPpm, secSnr: r.fold.secSnr },
              match: m && { n: m.n, off: +m.off.toFixed(3), a: m.a, b: m.b }, fake1: !!f1, fake2: !!f2 }; }
      else r = { tic: r.tic, err: r.err };
      R[g[0]] = r; S8.done++;
      if (S8.done % 10 === 0) localStorage.setItem('R8', JSON.stringify(R));
    }
    S8.running--; localStorage.setItem('R8', JSON.stringify(R));
  };
  await Promise.all(Array.from({ length: nWorkers }, worker));
}
