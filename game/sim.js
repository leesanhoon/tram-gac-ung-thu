// Luật đêm thủ trạm. Không DOM: chạy được cả trong trình duyệt lẫn node.
(function (root) {
  const LANES = 5, COLS = 9, DT = 1 / 60;
  // Địch đi từ cột 9 (cửa mũi) về cột 0 (vách trạm).
  const UNITS = {
    gac: { name: 'Lính gác', cost: 50, hp: 90, cd: 4, desc: 'Bắn thẳng theo hàng.' },
    niem: { name: 'Thợ vá', cost: 50, hp: 70, cd: 6, desc: 'Tạo năng lượng, vá vách cùng hàng.' },
    vay: { name: 'Chốt nhầy', cost: 40, hp: 420, cd: 9, desc: 'Chắn đường, chịu đòn tốt.' },
    long: { name: 'Đội quét', cost: 85, hp: 110, cd: 8, desc: 'Quét lùi mọi thứ ở gần.' },
    nho: { name: 'Thủ thư', cost: 75, hp: 70, cd: 8, desc: 'Nhận mặt kẻ trà trộn trong ba hàng.' },
    tuan: { name: 'Tuần tra', cost: 125, hp: 130, cd: 10, desc: 'Đánh mạnh kẻ đã bị nhận mặt.' }
  };
  const FOES = {
    bui: { name: 'Bụi', hp: 60, v: 0.34, dmg: 14, wall: 22 },
    kho: { name: 'Gió khô', hp: 45, v: 0.55, dmg: 8, wall: 16, dry: 16 },
    phan: { name: 'Phấn hoa', hp: 50, v: 0.42, dmg: 10, wall: 18, puff: true },
    virus: { name: 'Virus cảm', hp: 85, v: 0.36, dmg: 18, wall: 24, split: 2 },
    con: { name: 'Virus con', hp: 28, v: 0.52, dmg: 9, wall: 9 },
    khuan: { name: 'Vi khuẩn', hp: 190, v: 0.24, dmg: 24, wall: 30, armor: 5 },
    nam: { name: 'Nấm mốc', hp: 280, v: 0.17, dmg: 20, wall: 34, regen: 6 },
    danh: { name: 'Kẻ trà trộn', hp: 150, v: 0.27, dmg: 26, wall: 32, hidden: true },
    vodanh: { name: 'Vô Danh', hp: 1500, v: 0.09, dmg: 60, wall: 60, hidden: true, boss: true }
  };
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  // night: {seed, time, waves:[{at,kind,n,gap,lane?}], energy, moist, units[], mods:{}}
  // Đêm nhiều ca: night.shifts = [{waves, mods, moist?, units?}], đội hình và vách giữ nguyên giữa các ca.
  function queueOf(waves, r, t0) {
    const q = [];
    for (const w of waves) for (let i = 0; i < w.n; i++) q.push({ t: t0 + w.at + i * (w.gap || 2), kind: w.kind, lane: w.lane == null ? Math.floor(r() * LANES) : w.lane });
    return q.sort((a, b) => a.t - b.t);
  }
  function nextShift(S) {
    const n = S.shifts[S.shift + 1]; if (!n) return false;
    S.shift++; S.mods = n.mods || {}; if (n.units) S.allowed = n.units; if (n.moist != null) S.moist = n.moist;
    S.queue = queueOf(n.waves, S.r, S.t); S.qi = 0; S.total += S.queue.length;
    for (let i = 0; i < LANES; i++) S.walls[i] = Math.min(S.wallMax, S.walls[i] + 20);
    for (const u of S.units) u.hp = Math.min(u.max, u.hp + u.max * 0.4);
    S.events.push({ type: 'shift', n: S.shift }); return true;
  }
  function create(night, up, hard) {
    up = Object.assign({ dmg: 0, wall: 0, energy: 0, spray: 0 }, up);
    const shifts = night.shifts || [night], first = shifts[0], r = rng(night.seed || 1), q = queueOf(first.waves, r, 0);
    const max = 100 + up.wall * 15;
    return { hard: hard || 1, t: 0, r, up, shifts, shift: 0, mods: first.mods || night.mods || {}, queue: q, qi: 0, total: q.length, killed: 0,
      energy: (night.energy || 100) + up.energy * 25, moist: night.moist == null ? 70 : night.moist,
      walls: Array(LANES).fill(max), wallMax: max, allowed: first.units || night.units || ['gac', 'niem'],
      units: [], foes: [], shots: [], cds: {}, sprayCd: 0, events: [], id: 1, over: null };
  }
  const unitAt = (S, l, c) => S.units.find(u => u.lane === l && u.col === c);
  function canPlace(S, k, l, c) { const U = UNITS[k]; return !S.over && !!U && S.allowed.includes(k) && l >= 0 && l < LANES && c >= 0 && c < COLS - 1 && !unitAt(S, l, c) && S.energy >= U.cost && !(S.cds[k] > 0); }
  function place(S, k, l, c) {
    if (!canPlace(S, k, l, c)) return false;
    const U = UNITS[k]; S.energy -= U.cost; S.cds[k] = U.cd;
    S.units.push({ id: S.id++, k, lane: l, col: c, hp: U.hp, max: U.hp, cd: k === 'niem' ? 5 : 0.4 });
    S.events.push({ type: 'place', lane: l, col: c }); return true;
  }
  function remove(S, l, c) { const u = unitAt(S, l, c); if (!u) return false; S.units.splice(S.units.indexOf(u), 1); S.energy += Math.floor(UNITS[u.k].cost * 0.4 * u.hp / u.max); return true; }
  // Xịt nước muối: ẩm lên, địch cả hàng chậm lại, vách hàng đó lành một phần.
  function spray(S, lane) {
    if (S.over || S.sprayCd > 0 || !(lane >= 0 && lane < LANES)) return false;
    S.sprayCd = 22 - S.up.spray * 2; S.moist = Math.min(100, S.moist + 22);
    S.walls[lane] = Math.min(S.wallMax, S.walls[lane] + 18);
    for (const f of S.foes) if (f.lane === lane) { f.slow = 5; hurt(S, f, 25, true); }
    S.events.push({ type: 'spray', lane }); return true;
  }
  function spawn(S, kind, lane, x) { const F = FOES[kind]; const f = { id: S.id++, kind, lane, x, hp: F.hp * (S.mods.hp || 1) * S.hard, slow: 0, seen: !F.hidden, bite: 0 }; f.max = f.hp; S.foes.push(f); return f; }
  function hurt(S, f, d, pierce) { if (f.hp <= 0) return; f.hp -= Math.max(1, d - (pierce ? 0 : FOES[f.kind].armor || 0)); f.hit = 0.12; if (f.hp <= 0) die(S, f); }
  function die(S, f) {
    const F = FOES[f.kind]; S.killed++; S.events.push({ type: 'die', kind: f.kind, lane: f.lane, x: f.x });
    if (F.split) for (let i = 0; i < F.split; i++) spawn(S, 'con', Math.max(0, Math.min(LANES - 1, f.lane + (i ? 1 : -1))), f.x);
    if (F.puff) S.moist = Math.max(0, S.moist - 3);
  }
  function step(S, dt) {
    if (S.over) return; dt = dt || DT; S.t += dt;
    while (S.qi < S.queue.length && S.queue[S.qi].t <= S.t) { const q = S.queue[S.qi++]; spawn(S, q.kind, q.lane, COLS); }
    S.sprayCd = Math.max(0, S.sprayCd - dt); for (const k in S.cds) S.cds[k] = Math.max(0, S.cds[k] - dt);
    S.moist = Math.max(0, S.moist - (S.mods.dry || 0.35) * dt);
    S.energy += (S.mods.gain || 3.2) * dt;
    const dryMul = S.moist < 30 ? 1.5 : 1;             // khô quá thì vách nứt nhanh hơn
    const fever = S.mods.fever || 1;                   // sốt: đội gác nhanh hơn nhưng tự hao
    for (const u of S.units) {
      if (S.mods.fever) u.hp -= 0.7 * dt;
      if (S.mods.beam) u.hp -= 0.5 * dt;               // mùa chiếu tia: mô lành mệt dần
      u.cd -= dt * fever; if (u.cd > 0) continue;
      const near = S.foes.filter(f => f.hp > 0 && f.lane === u.lane && f.x > u.col - 0.3);
      if (u.k === 'gac') { if (near.some(f => f.seen)) { u.cd = 1.25; S.shots.push({ lane: u.lane, x: u.col + 0.4, d: 20 * (1 + S.up.dmg * 0.12) }); } else u.cd = 0.1; }
      else if (u.k === 'niem') { u.cd = 9; S.energy += 25; S.walls[u.lane] = Math.min(S.wallMax, S.walls[u.lane] + 4); S.events.push({ type: 'energy', lane: u.lane, col: u.col }); }
      else if (u.k === 'long') { const c = near.filter(f => f.x < u.col + 1.8); if (c.length) { u.cd = 3.2; for (const f of c) { if (!FOES[f.kind].boss) f.x = Math.min(COLS, f.x + (S.moist < 30 ? 0.5 : 1.1)); hurt(S, f, 14, true); } S.events.push({ type: 'sweep', lane: u.lane, col: u.col }); } else u.cd = 0.1; }
      else if (u.k === 'nho') { u.cd = 0.5; for (const f of S.foes) if (!f.seen && Math.abs(f.lane - u.lane) <= 1 && f.x < u.col + 6) { f.seen = true; S.events.push({ type: 'seen', lane: f.lane, x: f.x }); } }
      else if (u.k === 'tuan') { const f = near.filter(f => f.seen && f.x < u.col + 2.2).sort((a, b) => a.x - b.x)[0]; if (f) { u.cd = 1; hurt(S, f, (FOES[f.kind].hidden ? 75 : 38) * (1 + S.up.dmg * 0.12), true); S.events.push({ type: 'slash', lane: f.lane, x: f.x }); } else u.cd = 0.1; }
      else u.cd = 1;
    }
    for (const b of S.shots) { b.x += 6 * dt; const f = S.foes.filter(f => f.hp > 0 && f.seen && f.lane === b.lane && f.x <= b.x + 0.1 && f.x > b.x - 0.5).sort((a, c) => a.x - c.x)[0]; if (f) { hurt(S, f, b.d); b.dead = true; } }
    S.shots = S.shots.filter(b => !b.dead && b.x < COLS + 0.5);
    for (const f of S.foes) {
      if (f.hp <= 0) continue; const F = FOES[f.kind]; f.slow = Math.max(0, f.slow - dt); f.hit = Math.max(0, (f.hit || 0) - dt);
      if (F.regen) f.hp = Math.min(f.max, f.hp + F.regen * dt); if (F.dry) S.moist = Math.max(0, S.moist - F.dry * 0.02 * dt);
      const u = S.units.find(u => u.lane === f.lane && f.x - u.col < 0.55 && f.x - u.col > -0.35);
      if (u) { f.bite -= dt; if (f.bite <= 0) { f.bite = 1; u.hp -= F.dmg; f.seen = true; S.events.push({ type: 'bite', lane: u.lane, col: u.col }); } }
      else f.x -= F.v * (f.slow > 0 ? 0.45 : 1) * (S.mods.speed || 1) * dt;
      if (f.x <= -0.6) { S.walls[f.lane] -= F.wall * dryMul; f.hp = 0; S.events.push({ type: 'wall', lane: f.lane }); if (S.walls[f.lane] <= 0) { S.walls[f.lane] = 0; S.over = 'lose'; } }
    }
    S.units = S.units.filter(u => u.hp > 0); S.foes = S.foes.filter(f => f.hp > 0);
    if (!S.over && S.qi >= S.queue.length && !S.foes.length && !nextShift(S)) S.over = 'win';
    if (S.over) S.events.push({ type: S.over });
  }
  // Điểm giữ vách, 1 đến 3 sao.
  function stars(S) { if (S.over !== 'win') return 0; const m = Math.min(...S.walls) / S.wallMax; return m > 0.85 ? 3 : m > 0.5 ? 2 : 1; }
  const api = { LANES, COLS, DT, UNITS, FOES, rng, create, canPlace, place, remove, spray, step, stars, unitAt };
  if (typeof module !== 'undefined') module.exports = api; root.SIM = api;
})(typeof window !== 'undefined' ? window : globalThis);
