// node tools/sim-test.cjs: bot khá, bot kém và bỏ mặc trên các đêm mẫu.
const SIM = require('../game/sim.js');
const N = {
  'c1 mở đầu': { units: ['gac', 'niem'], waves: [{ at: 14, kind: 'bui', n: 7, gap: 8 }, { at: 65, kind: 'kho', n: 6, gap: 5 }, { at: 100, kind: 'bui', n: 12, gap: 2.5 }] },
  'c2 virus': { units: ['gac', 'niem', 'vay', 'long'], mods: { fever: 1.3 }, waves: [{ at: 14, kind: 'bui', n: 6, gap: 7 }, { at: 50, kind: 'virus', n: 12, gap: 5 }, { at: 120, kind: 'virus', n: 14, gap: 2.2 }] },
  'c5 trà trộn': { units: ['gac', 'niem', 'vay', 'long', 'nho'], waves: [{ at: 14, kind: 'bui', n: 7, gap: 6 }, { at: 50, kind: 'danh', n: 9, gap: 7 }, { at: 120, kind: 'khuan', n: 9, gap: 4 }, { at: 150, kind: 'danh', n: 8, gap: 3 }] },
  'c8 chiếu tia': { units: ['gac', 'niem', 'vay', 'long', 'nho', 'tuan'], energy: 150, mods: { beam: true }, waves: [{ at: 14, kind: 'khuan', n: 8, gap: 7 }, { at: 70, kind: 'danh', n: 12, gap: 5 }, { at: 130, kind: 'nam', n: 8, gap: 4 }, { at: 160, kind: 'vodanh', n: 1 }] },
  'đêm 3 ca': { units: ['gac', 'niem', 'vay', 'long'], shifts: [
    { waves: [{ at: 14, kind: 'bui', n: 10, gap: 8 }, { at: 100, kind: 'kho', n: 14, gap: 3 }] },
    { mods: { dry: 0.9 }, waves: [{ at: 12, kind: 'kho', n: 12, gap: 5 }, { at: 80, kind: 'phan', n: 18, gap: 3 }] },
    { mods: { fever: 1.3 }, waves: [{ at: 12, kind: 'virus', n: 14, gap: 5 }, { at: 90, kind: 'virus', n: 18, gap: 2.2 }] }] }
};
const good = require('./bot.cjs');
function poor(S) { const l = Math.floor(S.r() * 5), c = Math.floor(S.r() * 7); SIM.place(S, S.allowed[Math.floor(S.r() * S.allowed.length)], l, c); }
let bad = 0;
for (const [name, base] of Object.entries(N)) {
  const out = {};
  for (const [bn, bot, every] of [['khá', good, 30], ['kém', poor, 240], ['bỏ mặc', () => {}, 60]]) {
    let win = 0, t = 0, st = 0; const RUNS = 20;
    for (let s = 1; s <= RUNS; s++) { const S = SIM.create({ ...base, seed: s * 31 }); let i = 0; while (!S.over && i < 60 * 1800) { if (i++ % every === 0) bot(S); SIM.step(S); S.events.length = 0; } if (!S.over) { bad++; console.log('KẸT', name, bn, s); } win += S.over === 'win'; st += SIM.stars(S); t += S.t; }
    out[bn] = `${win}/${RUNS} thắng, ${(t / RUNS / 60).toFixed(1)} phút, ${(st / RUNS).toFixed(1)} sao`;
    if (bn === 'khá' && win < RUNS * 0.9) { bad++; } if (bn === 'bỏ mặc' && win) bad++;
  }
  console.log(name, out);
}
console.log(bad ? 'CẦN CHỈNH ' + bad : 'ĐẠT'); process.exit(bad ? 1 : 0);
