// Đi tuần: khám phá một khu trong bóng tối, tìm đủ dấu vết rồi suy luận. Không DOM.
// P: {title, ask, seed, w, h, wind, notes[{t, say}], q, opts[], a, why}
(function (root) {
  const RNG = () => (typeof module !== 'undefined' ? require('./sim.js') : root.SIM).rng, DIR = [[1, 0], [-1, 0], [0, 1], [0, -1]], SPEED = 4.6, SEE = 3.4;
  const key = (x, y) => x + ',' + y;
  function make(P) {
    const r = RNG()(P.seed), w = P.w || 27, h = P.h || 17, m = Array.from({ length: h }, () => Array(w).fill(1)), st = [[1, 1]]; m[1][1] = 0;
    while (st.length) { const [x, y] = st[st.length - 1], o = DIR.filter(([a, b]) => { const X = x + a * 2, Y = y + b * 2; return X > 0 && Y > 0 && X < w - 1 && Y < h - 1 && m[Y][X]; }); if (!o.length) { st.pop(); continue; } const [a, b] = o[Math.floor(r() * o.length)]; m[y + b][x + a] = 0; m[y + b * 2][x + a * 2] = 0; st.push([x + a * 2, y + b * 2]); }
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) if (m[y][x] && (x + y) % 2 && r() < 0.14) m[y][x] = 0; // thêm lối vòng
    return { m, w, h, r };
  }
  function flood(m, x, y) { const d = { [key(x, y)]: 0 }, q = [[x, y]]; for (let i = 0; i < q.length; i++) { const [a, b] = q[i]; for (const [p, s] of DIR) if (!m[b + s][a + p] && d[key(a + p, b + s)] == null) { d[key(a + p, b + s)] = d[key(a, b)] + 1; q.push([a + p, b + s]); } } return { d, q }; }
  function create(P) {
    const { m, w, h, r } = make(P), all = flood(m, 1, 1).q.filter(([x, y]) => x + y > 7), used = [[1, 1]], far = () => { let best = null, bs = -1; for (const c of all) { const s = Math.min(...used.map(u => Math.abs(u[0] - c[0]) + Math.abs(u[1] - c[1]))) + r() * 3; if (s > bs) { bs = s; best = c; } } used.push(best); return best; };
    const notes = P.notes.map((n, i) => { const [x, y] = far(); return { x, y, i, got: false }; }), drops = Array.from({ length: 5 }, () => { const [x, y] = far(); return { x, y, got: false }; });
    const winds = Array.from({ length: P.wind || 0 }, () => { const c = all[Math.floor(all.length * (0.3 + r() * 0.7))]; return { x: c[0], y: c[1], tx: c[0], ty: c[1], px: c[0], py: c[1] }; });
    const S = { P, m, w, h, r, x: 1, y: 1, tx: 1, ty: 1, path: [], dir: null, light: 100, safe: 0, notes, drops, winds, seen: {}, back: 0, t: 0, events: [], found: null, over: false }; look(S); return S;
  }
  function look(S) { const cx = Math.round(S.x), cy = Math.round(S.y); for (let y = Math.max(0, cy - 3); y <= Math.min(S.h - 1, cy + 3); y++) for (let x = Math.max(0, cx - 3); x <= Math.min(S.w - 1, cx + 3); x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= SEE * SEE) S.seen[key(x, y)] = 1; }
  function route(S, x, y) { if (!S.m[y] || S.m[y][x] !== 0) return []; const { d } = flood(S.m, x, y), p = []; let a = S.tx, b = S.ty; while (a !== x || b !== y) { const n = DIR.map(([q, s]) => [a + q, b + s]).find(([q, s]) => d[key(q, s)] === d[key(a, b)] - 1); if (!n) return []; p.push(n); [a, b] = n; } return p; }
  const go = (S, x, y) => { if (!S.seen[key(x, y)]) return false; S.path = route(S, x, y); return S.path.length > 0; };
  function slide(o, v, dt) { const dx = o.tx - o.x, dy = o.ty - o.y, l = Math.hypot(dx, dy), s = v * dt; if (l <= s) { o.x = o.tx; o.y = o.ty; return true; } o.x += dx / l * s; o.y += dy / l * s; return false; }
  function step(S, dt) {
    if (S.over || S.found != null) return; S.t += dt; S.safe = Math.max(0, S.safe - dt); S.light = Math.max(0, S.light - 0.8 * dt);
    if (slide(S, SPEED, dt)) { let n = null; if (S.dir) { S.path = []; const [a, b] = S.dir; if (!S.m[S.ty + b][S.tx + a]) n = [S.tx + a, S.ty + b]; } else if (S.path.length) n = S.path.shift(); if (n) [S.tx, S.ty] = n; look(S); }
    for (const w of S.winds) if (slide(w, 1.9, dt)) { const o = DIR.map(([a, b]) => [w.tx + a, w.ty + b]).filter(([a, b]) => !S.m[b][a] && a + b > 4), f = o.filter(([a, b]) => a !== w.px || b !== w.py), c = (f.length ? f : o)[Math.floor(S.r() * (f.length || o.length))]; if (c) { w.px = w.tx; w.py = w.ty; [w.tx, w.ty] = c; } }
    if (!S.safe && S.winds.some(w => Math.hypot(w.x - S.x, w.y - S.y) < 0.6)) { S.light = Math.max(0, S.light - 18); S.safe = 2; S.events.push('wind'); }
    for (const d of S.drops) if (!d.got && Math.hypot(d.x - S.x, d.y - S.y) < 0.5) { d.got = true; S.light = Math.min(100, S.light + 35); S.events.push('drop'); }
    for (const n of S.notes) if (!n.got && Math.hypot(n.x - S.x, n.y - S.y) < 0.5) { n.got = true; S.found = n.i; S.path = []; S.dir = null; S.events.push('note'); return; }
    if (S.light <= 0) { S.back++; S.light = 100; S.x = S.y = S.tx = S.ty = 1; S.path = []; S.dir = null; S.safe = 2; S.drops.forEach(d => { d.got = false; }); S.events.push('back'); }
  }
  function close(S) { S.found = null; if (S.notes.every(n => n.got)) S.over = true; }
  // Bot chỉ dùng phần đã thấy: tới dấu vết đã thấy, không thì tới rìa vùng chưa soi gần nhất.
  function pilot(S) {
    if (S.path.length || S.x !== S.tx || S.y !== S.ty) return; const { d, q } = flood(S.m, S.tx, S.ty), at = o => S.seen[key(o.x, o.y)] && !o.got; let c = S.notes.filter(at).concat(S.light < 55 ? S.drops.filter(at) : []).map(o => [o.x, o.y]).sort((a, b) => d[key(...a)] - d[key(...b)])[0];
    if (!c) c = q.find(([x, y]) => d[key(x, y)] > 0 && S.seen[key(x, y)] && DIR.some(([a, b]) => !S.m[y + b][x + a] && !S.seen[key(x + a, y + b)])); if (c) go(S, c[0], c[1]);
  }
  const api = { create, step, go, close, pilot, flood, route, SPEED };
  if (typeof module !== 'undefined') module.exports = api; root.WALK = api;
})(typeof window !== 'undefined' ? window : globalThis);
