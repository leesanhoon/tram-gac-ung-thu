// Ba màn chơi riêng, luật không DOM: signal (gửi tín hiệu), scope (ống soi), beam (chiếu tia).
(function (root) {
  const N = 9, DIRS = ['ngang', 'dọc', 'chéo xuống', 'chéo lên'];
  // beam: mỗi tia là một đường thẳng qua lưới 9x9, cộng 1 liều vào mọi ô nó đi qua.
  const on = (b, r, c) => b.d === 0 ? r === b.k : b.d === 1 ? c === b.k : b.d === 2 ? r - c === b.k : r + c === b.k;
  const through = (d, r, c) => ({ d, k: d === 0 ? r : d === 1 ? c : d === 2 ? r - c : r + c });
  const dose = (beams, r, c) => beams.filter(b => on(b, r, c)).length;
  function beamCheck(P, beams) { const lack = P.u.filter(([r, c]) => dose(beams, r, c) < P.need), over = P.lanh.filter(([r, c]) => dose(beams, r, c) > P.cap); return { lack, over, ok: beams.length <= P.max && !lack.length && !over.length }; }
  function signalCheck(P, a) { let chu = 0, so = 0, n = 0; P.items.forEach((it, i) => { if (a[i]) { chu += it.chu; so += it.so; n++; } }); return { chu, so, n, ok: n <= P.max && chu >= P.chu && so <= P.so }; }
  function solve(P) {
    if (P.type === 'signal') { for (let m = 1; m < 1 << P.items.length; m++) { const a = P.items.map((_, i) => !!(m >> i & 1)); if (signalCheck(P, a).ok) return a; } return null; }
    const L = []; for (let d = 0; d < 4; d++) for (const [r, c] of P.u) { const b = through(d, r, c); if (!L.some(x => x.d === b.d && x.k === b.k)) L.push(b); }
    const rec = (i, cur) => { const q = beamCheck(P, cur); if (q.ok) return cur; if (q.over.length || cur.length >= P.max) return null; for (let j = i; j < L.length; j++) { const s = rec(j + 1, [...cur, L[j]]); if (s) return s; } return null; };
    return rec(0, []);
  }
  // scope: ống soi tự tiến; giữ giữa lối đi, dừng lại ở mỗi điểm cần soi.
  const mid = (P, x) => 0.5 + 0.17 * Math.sin(x * 0.9 + P.seed) + 0.1 * Math.sin(x * 2.1 + P.seed * 2);
  const half = (P, x) => P.w * (1 + 0.25 * Math.sin(x * 1.3 + P.seed));
  const scope = P => ({ P, x: 0, y: mid(P, 0), ty: mid(P, 0), calm: 100, stop: false, look: P.spots.map(() => 0), touch: 0, over: null });
  function scopeStep(S, dt) {
    if (S.over) return; const P = S.P; S.y += Math.max(-0.5 * dt, Math.min(0.5 * dt, S.ty - S.y)); if (!S.stop) S.x += P.v * dt;
    S.touch = Math.max(0, S.touch - dt); if (Math.abs(S.y - mid(P, S.x)) > half(P, S.x)) { S.calm -= 22 * dt; S.touch = 0.2; }
    P.spots.forEach((s, i) => { if (S.stop && Math.abs(s.x - S.x) < 0.45) S.look[i] = Math.min(1, S.look[i] + dt / 1.4); }); if (S.stop) S.calm -= 1.2 * dt;
    if (S.calm <= 0) S.over = 'lose'; else if (S.x >= P.len) S.over = S.look.every(v => v >= 1) ? 'win' : 'miss';
  }
  function pilot(S) { S.ty = mid(S.P, S.x + 0.15); S.stop = S.P.spots.some((s, i) => S.look[i] < 1 && Math.abs(s.x - S.x) < 0.3); }
  const api = { N, DIRS, on, through, dose, beamCheck, signalCheck, solve, mid, half, scope, scopeStep, pilot };
  if (typeof module !== 'undefined') module.exports = api; root.MINI = api;
})(typeof window !== 'undefined' ? window : globalThis);
