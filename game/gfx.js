// Vẽ trạm bằng canvas. Trạm bên trái, cửa mũi bên phải.
(function () {
  const cv = document.getElementById('cv'), g = cv.getContext('2d'); let W, H, D, B, bg, parts = [], T = 0;
  function size() {
    D = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * D; cv.height = H * D;
    const top = H < 480 ? 50 : 74, bot = H < 480 ? 62 : 96, h = H - top - bot, c = Math.min(h / 5, (W - 40) / 10.4);
    B = { c, x: (W - c * 9.9) / 2 + c * 0.9, y: top + (h - c * 5) / 2 }; bg = null;
  }
  const el = (c, x, y, a, b, f) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 7); c.fill(); };
  function buildBg() {
    bg = document.createElement('canvas'); bg.width = W * D; bg.height = H * D; const c = bg.getContext('2d'); c.scale(D, D);
    const l = c.createLinearGradient(0, 0, W, H); l.addColorStop(0, '#4a1c30'); l.addColorStop(0.55, '#8a3f4c'); l.addColorStop(1, '#d08a6c'); c.fillStyle = l; c.fillRect(0, 0, W, H);
    ['#9c4a54', '#7c3546', '#5a2538'].forEach((col, k) => { for (const s of [0, 1]) { c.fillStyle = col; c.beginPath(); c.moveTo(0, s ? H : 0); for (let x = 0; x <= W + 20; x += 20) { const y = H * (0.2 - k * 0.055) + Math.sin(x * 0.006 + k * 2 + s) * 20 + Math.sin(x * 0.017 + k) * 9; c.lineTo(x, s ? H - y : y); } c.lineTo(W, s ? H : 0); c.fill(); } });
    const r = SIM.rng(7); for (let i = 0; i < 90; i++) { c.globalAlpha = 0.1 + r() * 0.12; el(c, r() * W, r() * H, 3 + r() * 12, 2 + r() * 7, '#ffd9c2'); } c.globalAlpha = 1;
  }
  function board() {
    const { c, x, y } = B; for (let l = 0; l < 5; l++) for (let k = 0; k < 9; k++) { g.fillStyle = (l + k) % 2 ? 'rgba(255,214,196,.17)' : 'rgba(255,214,196,.27)'; g.beginPath(); g.roundRect(x + k * c + 2, y + l * c + 2, c - 4, c - 4, c * 0.16); g.fill(); }
  }
  function face(x, y, r, mad) { for (const s of [-1, 1]) { el(g, x + s * r * 0.34, y, r * 0.17, r * 0.22, '#2a1220'); el(g, x + s * r * 0.34 + r * 0.05, y - r * 0.08, r * 0.06, r * 0.06, '#fff'); if (mad) { g.strokeStyle = '#2a1220'; g.lineWidth = r * 0.1; g.beginPath(); g.moveTo(x + s * r * 0.58, y - r * 0.42); g.lineTo(x + s * r * 0.16, y - r * 0.26); g.stroke(); } } g.strokeStyle = '#2a1220'; g.lineWidth = r * 0.08; g.beginPath(); g.arc(x, y + r * (mad ? 0.55 : 0.2), r * 0.2, mad ? 3.5 : 0.3, mad ? 5.9 : 2.8); g.stroke(); }
  const UC = { gac: ['#8fd0ee', '#3c86b4'], niem: ['#ffc9b0', '#d9775f'], vay: ['#cfe6a4', '#86a94c'], long: ['#ffe08a', '#d19a2c'], nho: ['#d9e4ea', '#7d97a6'], tuan: ['#ff9d86', '#b93f3c'] };
  function unit(k, x, y, r, t) {
    const [a, b] = UC[k], bob = Math.sin(t * 3 + x) * r * 0.05; el(g, x, y + r * 0.95, r * 0.8, r * 0.18, 'rgba(42,18,32,.35)'); y += bob;
    const l = g.createLinearGradient(0, y - r, 0, y + r); l.addColorStop(0, a); l.addColorStop(1, b); g.strokeStyle = '#2a1220'; g.lineWidth = Math.max(1.5, r * 0.07);
    if (k === 'long') for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(x + i * r * 0.24, y - r * 0.6); g.quadraticCurveTo(x + i * r * 0.3, y - r * 1.1, x + i * r * 0.3 + Math.sin(t * 6 + i * 0.5) * r * 0.25, y - r * 1.3); g.stroke(); }
    g.fillStyle = l; g.beginPath(); if (k === 'vay') g.roundRect(x - r * 0.85, y - r * 0.9, r * 1.7, r * 1.8, r * 0.5); else g.ellipse(x, y, r * 0.8, r * 0.88, 0, 0, 7); g.fill(); g.stroke(); face(x + r * 0.08, y - r * 0.05, r * 0.85, k === 'tuan');
    if (k === 'gac' || k === 'tuan') { g.fillStyle = b; g.beginPath(); g.arc(x, y - r * 0.48, r * 0.62, Math.PI, 0); g.fill(); g.stroke(); g.lineWidth = r * 0.13; g.beginPath(); g.moveTo(x + r * 0.7, y + r * 0.7); g.lineTo(x + r * 1.05, y - r * 0.8); g.stroke(); }
    if (k === 'niem') { g.fillStyle = '#fff3e6'; g.fillRect(x - r * 0.42, y + r * 0.42, r * 0.84, r * 0.34); g.strokeRect(x - r * 0.42, y + r * 0.42, r * 0.84, r * 0.34); }
    if (k === 'nho') { g.strokeStyle = '#2a1220'; g.lineWidth = r * 0.08; for (const s of [-1, 1]) { g.beginPath(); g.arc(x + r * 0.08 + s * r * 0.29, y - r * 0.05, r * 0.26, 0, 7); g.stroke(); } }
  }
  const FC = { bui: '#a8927c', kho: '#f3dcae', phan: '#f2c230', virus: '#7fb069', con: '#a5cf8a', khuan: '#4e9a94', nam: '#6d8a5a', danh: '#ffc9b0', vodanh: '#6b3a52' };
  function foe(f, x, y, r, t) {
    const k = f.kind; g.save(); if (!f.seen) g.globalAlpha = 0.5; el(g, x, y + r * 0.95, r * 0.7, r * 0.16, 'rgba(42,18,32,.35)'); g.strokeStyle = '#2a1220'; g.lineWidth = Math.max(1.5, r * 0.07); g.fillStyle = f.hit > 0 ? '#fff' : FC[k]; g.beginPath();
    if (k === 'kho') { for (let i = 0; i < 3; i++) { g.moveTo(x - r, y + (i - 1) * r * 0.5); g.bezierCurveTo(x - r * 0.3, y + (i - 1) * r * 0.5 - r * 0.5, x + r * 0.3, y + (i - 1) * r * 0.5 + r * 0.5, x + r, y + (i - 1) * r * 0.5 + Math.sin(t * 8 + i) * r * 0.2); } g.strokeStyle = f.hit > 0 ? '#fff' : FC.kho; g.lineWidth = r * 0.2; g.stroke(); g.restore(); return; }
    const n = { bui: 9, phan: 12, virus: 10, con: 8, nam: 7, vodanh: 11 }[k] || 0, amp = { bui: 0.12, phan: 0.2, virus: 0.28, con: 0.28, nam: 0.1, vodanh: 0.14 }[k] || 0;
    if (k === 'khuan') g.roundRect(x - r * 0.95, y - r * 0.55, r * 1.9, r * 1.1, r * 0.55); else for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 2, q = r * 0.76 * (1 + amp * Math.sin(a * n + t * 1.5)); g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
    g.closePath(); g.fill(); g.stroke(); face(x - r * 0.08, y - r * 0.05, r * 0.75, k !== 'danh' || f.seen); if (f.seen && SIM.FOES[k].hidden) { g.strokeStyle = '#ffc861'; g.lineWidth = r * 0.1; g.beginPath(); g.arc(x, y, r * 1.02, 0, 7); g.stroke(); }
    if (f.hp < f.max) { g.fillStyle = '#2a1220'; g.fillRect(x - r * 0.7, y - r * 1.2, r * 1.4, r * 0.16); g.fillStyle = '#ffc861'; g.fillRect(x - r * 0.7, y - r * 1.2, r * 1.4 * f.hp / f.max, r * 0.16); } g.restore();
  }
  function fx(S) { for (const e of S.events) { const p = [B.x + ((e.x == null ? e.col == null ? 0 : e.col : e.x) + 0.5) * B.c, B.y + (e.lane + 0.5) * B.c]; const add = (n, col, v) => { for (let i = 0; i < n; i++) { const a = Math.random() * 7; parts.push({ x: p[0], y: p[1], vx: Math.cos(a) * v * Math.random(), vy: Math.sin(a) * v * Math.random() - 30, l: 0.6, col }); } }; if (e.type === 'die') add(12, FC[e.kind], 130); if (e.type === 'energy') add(6, '#ffc861', 60); if (e.type === 'sweep') add(8, '#ffe08a', 150); if (e.type === 'wall') add(16, '#ff8d7a', 160); if (e.type === 'spray') for (let i = 0; i < 9; i++) { p[0] = B.x + (i + 0.5) * B.c; add(5, '#c9ecff', 90); } } S.events.length = 0; }
  function draw(S, hover, dt) {
    T += dt || 0; if (!bg) buildBg(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(bg, 0, 0); g.setTransform(D, 0, 0, D, 0, 0);
    if (!S) { if (document.querySelector('.card.center')) return; const r = Math.min(H * 0.13, W * 0.07); ['niem', 'gac', 'long'].forEach((k, i) => unit(k, W - r * (5.4 - i * 2), H * (i === 1 ? 0.5 : 0.56), r * (i === 1 ? 1.25 : 1), T)); return; }
    fx(S); board(); const { c, x, y } = B;
    for (let l = 0; l < 5; l++) { const q = S.walls[l] / S.wallMax; g.fillStyle = q > 0.6 ? '#f0a58e' : q > 0.3 ? '#d9775f' : '#a93c3c'; g.beginPath(); g.roundRect(x - c * 0.8, y + l * c + 3, c * 0.68, c - 6, c * 0.18); g.fill(); g.strokeStyle = '#5a2538'; g.lineWidth = 2; g.stroke(); g.beginPath(); for (let i = 0; i < Math.floor((1 - q) * 6); i++) { g.moveTo(x - c * (0.7 - i * 0.09), y + l * c + c * 0.15); g.lineTo(x - c * (0.6 - i * 0.07), y + l * c + c * 0.5); g.lineTo(x - c * (0.7 - i * 0.08), y + l * c + c * 0.85); } g.stroke(); g.fillStyle = '#2a1220'; g.font = `800 ${Math.max(12, c * 0.19)}px "Be Vietnam Pro"`; g.textAlign = 'center'; g.fillText(Math.ceil(S.walls[l]), x - c * 0.46, y + l * c + c * 0.57); }
    if (hover) { g.strokeStyle = '#ffc861'; g.lineWidth = 3; g.beginPath(); if (hover.row) g.roundRect(x, y + hover.lane * c, c * 9, c, 10); else g.roundRect(x + hover.col * c + 2, y + hover.lane * c + 2, c - 4, c - 4, c * 0.16); g.stroke(); }
    for (const u of S.units) { const a = x + (u.col + 0.5) * c, b = y + (u.lane + 0.52) * c; unit(u.k, a, b, c * 0.36, T); if (u.hp < u.max) { g.fillStyle = '#2a1220'; g.fillRect(a - c * 0.3, y + (u.lane + 0.92) * c, c * 0.6, 5); g.fillStyle = '#b9ecb0'; g.fillRect(a - c * 0.3, y + (u.lane + 0.92) * c, c * 0.6 * u.hp / u.max, 5); } }
    for (const f of S.foes) foe(f, x + (f.x + 0.5) * c, y + (f.lane + 0.5) * c, c * (f.kind === 'con' ? 0.24 : f.kind === 'vodanh' ? 0.6 : 0.36), T + f.id);
    for (const b of S.shots) el(g, x + (b.x + 0.5) * c, y + (b.lane + 0.45) * c, c * 0.1, c * 0.07, '#e4f6ff');
    for (const p of parts) { p.l -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 200 * dt; g.globalAlpha = Math.max(0, p.l / 0.6); el(g, p.x, p.y, 4, 4, p.col); } g.globalAlpha = 1; parts = parts.filter(p => p.l > 0);
    if (S.moist < 30) { g.fillStyle = 'rgba(243,190,110,.13)'; g.fillRect(0, 0, W, H); }
  }
  function scope(S, dt) {
    T += dt || 0; g.setTransform(D, 0, 0, D, 0, 0); g.fillStyle = '#4a1c30'; g.fillRect(0, 0, W, H); const M = MINI, P = S.P, sx = W * 0.25, u = W * 0.16, y0 = H * 0.12, h = H * 0.72, X = x => sx + (x - S.x) * u, Y = y => y0 + y * h;
    const l = g.createLinearGradient(0, 0, W, 0); l.addColorStop(0, '#f6b79c'); l.addColorStop(1, '#a5505a'); g.fillStyle = l; g.beginPath();
    for (let i = 0; i <= 60; i++) { const x = S.x - 1.7 + i * 0.12; g.lineTo(X(x), Y(M.mid(P, x) - M.half(P, x)) - 14); } for (let i = 60; i >= 0; i--) { const x = S.x - 1.7 + i * 0.12; g.lineTo(X(x), Y(M.mid(P, x) + M.half(P, x)) + 14); } g.fill(); g.strokeStyle = '#2a1220'; g.lineWidth = 5; g.stroke();
    P.spots.forEach((s, i) => { const x = X(s.x), y = Y(M.mid(P, s.x) - M.half(P, s.x)) + 14; el(g, x, y, 20, 13, S.look[i] >= 1 ? '#b9ecb0' : '#ffc861'); g.strokeStyle = '#fff3e6'; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 30, -1.57, -1.57 + S.look[i] * 6.283); g.stroke(); });
    g.strokeStyle = '#2a1220'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 20; i++) { const x = S.x - 1.7 + i * 0.085; g.lineTo(X(x), Y(M.mid(P, x) + (S.y - M.mid(P, S.x)) * i / 20)); } g.stroke(); g.lineCap = 'butt'; el(g, sx, Y(S.y), 15, 13, S.touch > 0 ? '#ff8d7a' : '#fff3e6');
  }
  const wc = () => Math.max(30, Math.min(64, H / 11)); let cam = [1, 1];
  function walk(S, dt) {
    T += dt || 0; g.setTransform(D, 0, 0, D, 0, 0); g.fillStyle = '#1b0b15'; g.fillRect(0, 0, W, H); const c = wc(); cam = [S.x, S.y]; const X = x => W / 2 + (x - S.x) * c, Y = y => H / 2 + (y - S.y) * c;
    for (let y = 0; y < S.h; y++) for (let x = 0; x < S.w; x++) { if (!S.seen[x + ',' + y]) continue; const px = X(x) - c / 2, py = Y(y) - c / 2; if (px < -c || py < -c || px > W || py > H) continue; if (S.m[y][x]) { g.fillStyle = '#7c3546'; g.fillRect(px, py, c + 1, c + 1); g.fillStyle = '#b05a62'; g.beginPath(); g.roundRect(px + 2, py + 1, c - 4, c * 0.72, c * 0.25); g.fill(); el(g, px + c * 0.32, py + c * 0.24, c * 0.13, c * 0.06, '#d98a86'); } else { g.fillStyle = (x + y) % 2 ? '#d9927c' : '#e09c85'; g.fillRect(px, py, c + 1, c + 1); if ((x * 7 + y * 13) % 5 === 0) el(g, px + c * 0.6, py + c * 0.65, c * 0.09, c * 0.05, '#c27a68'); } }
    if (S.seen['1,1']) { g.strokeStyle = '#ffc861'; g.lineWidth = 3; g.beginPath(); g.roundRect(X(1) - c * 0.42, Y(1) - c * 0.42, c * 0.84, c * 0.84, c * 0.15); g.stroke(); }
    const vis = o => S.seen[Math.round(o.x) + ',' + Math.round(o.y)];
    for (const d of S.drops) if (!d.got && vis(d)) { const x = X(d.x), y = Y(d.y) + Math.sin(T * 3 + d.x) * 2, r = c * 0.2; g.fillStyle = '#bfe8ff'; g.strokeStyle = '#2a1220'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y - r * 1.5); g.quadraticCurveTo(x + r * 1.5, y + r, x, y + r); g.quadraticCurveTo(x - r * 1.5, y + r, x, y - r * 1.5); g.fill(); g.stroke(); }
    for (const n of S.notes) if (vis(n)) { const x = X(n.x), y = Y(n.y); g.globalAlpha = n.got ? 0.35 : 1; g.fillStyle = '#fff3e6'; g.strokeStyle = '#2a1220'; g.lineWidth = 2; g.fillRect(x - c * 0.2, y - c * 0.26, c * 0.4, c * 0.52); g.strokeRect(x - c * 0.2, y - c * 0.26, c * 0.4, c * 0.52); g.beginPath(); for (const k of [-0.1, 0.02, 0.14]) { g.moveTo(x - c * 0.12, y + c * k); g.lineTo(x + c * 0.12, y + c * k); } g.stroke(); if (!n.got) { g.strokeStyle = '#ffc861'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, c * (0.4 + Math.sin(T * 4) * 0.04), 0, 7); g.stroke(); } g.globalAlpha = 1; }
    for (const w of S.winds) if (Math.hypot(w.x - S.x, w.y - S.y) < 4.6) { g.strokeStyle = '#eaf6ff'; g.lineWidth = 3; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(X(w.x), Y(w.y), c * (0.14 + i * 0.12), T * 7 + i * 2, T * 7 + i * 2 + 4); g.stroke(); } }
    g.globalAlpha = S.safe > 0 && Math.sin(T * 25) > 0 ? 0.5 : 1; unit('gac', W / 2, H / 2 - c * 0.05, c * 0.38, T); g.globalAlpha = 1;
    const R = c * (2.6 + S.light / 100 * 2.6), l = g.createRadialGradient(W / 2, H / 2, R * 0.35, W / 2, H / 2, R); l.addColorStop(0, 'rgba(27,11,21,0)'); l.addColorStop(1, 'rgba(27,11,21,.8)'); g.fillStyle = l; g.fillRect(0, 0, W, H);
  }
  const wcell = (px, py) => ({ x: Math.round((px - W / 2) / wc() + cam[0]), y: Math.round((py - H / 2) / wc() + cam[1]) });
  const cell = (px, py) => { const col = Math.floor((px - B.x) / B.c), lane = Math.floor((py - B.y) / B.c); return lane >= 0 && lane < 5 && col >= -1 && col < 9 ? { lane, col } : null; };
  addEventListener('resize', size); size(); window.GFX = { walk, wcell, draw, scope, scopeY: py => (py - H * 0.12) / (H * 0.72), cell, get board() { return B; } };
})();
