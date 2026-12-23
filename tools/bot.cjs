// Bot chơi khá, dùng chung cho các bài thử.
const SIM = require('../game/sim.js');
function good(S) {
  const L = [0, 1, 2, 3, 4], has = (l, k) => S.units.filter(u => u.lane === l && u.k === k).length, ok = k => S.allowed.includes(k);
  const put = (k, l, cs) => { for (const c of cs) if (SIM.place(S, k, l, c)) return true; return false; };
  const dist = l => Math.min(99, ...S.foes.filter(f => f.lane === l).map(f => f.x)), order = L.slice().sort((a, b) => dist(a) - dist(b));
  if (S.sprayCd <= 0 && (S.moist < 45 || dist(order[0]) < 2)) SIM.spray(S, order[0]);
  for (const l of order) if (dist(l) < 9 && !has(l, 'gac')) { put('gac', l, [2, 1, 3]); return; }
  for (const l of L) if (!has(l, 'niem')) { put('niem', l, [0]); return; }
  for (const l of L) if (!has(l, 'gac')) { put('gac', l, [2, 1]); return; }
  if (ok('nho')) for (const l of [1, 3]) if (!has(l, 'nho')) { put('nho', l, [1]); return; }
  for (const l of order) { if (ok('vay') && !has(l, 'vay') && put('vay', l, [5])) return; if (ok('tuan') && !has(l, 'tuan') && put('tuan', l, [4])) return; if (has(l, 'gac') < 3 && put('gac', l, [2, 3, 1])) return; if (ok('long') && !has(l, 'long') && put('long', l, [4, 3])) return; }
}
module.exports = good;
