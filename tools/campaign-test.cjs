// node tools/campaign-test.cjs: kiểm dữ liệu, chơi hết các ngày đã viết bằng bot, đo thời lượng.
const fs = require('fs'), path = require('path'), SIM = require('../game/sim.js'), C = require('../game/campaign.js'), M = require('../game/mini.js'), good = require('./bot.cjs');
fs.readdirSync(path.join(__dirname, '../game')).filter(f => /^ch\d+\.js$/.test(f)).sort((a, b) => parseInt(a.slice(2)) - parseInt(b.slice(2))).forEach(f => require('../game/' + f));
let bad = 0; const fail = m => { bad++; console.log('HỎNG', m); }, words = x => JSON.stringify(x || '').split(/\s+/).length;
for (const D of C.DAYS) {
  if (!D.title || !D.intro.length || !D.outro.length || !D.puzzle || !D.night) fail(D.id + ' thiếu phần');
  for (const s of D.scenes) if (!s.opts || s.opts.length < 2 || s.opts.some(o => !o.t || !o.say)) fail(D.id + ' lựa chọn thiếu');
  const P = D.puzzle, key = P.items.map((it, i) => P.type === 'sort' ? it.g : P.type === 'order' ? i : !!it.ok); if (!C.check(P, key).every(Boolean) || !P.why) fail(D.id + ' câu đố sai');
  const Q = D.mini; if (Q && Q.type !== 'scope' && !M.solve(Q)) fail(D.id + ' màn riêng không giải được'); if (Q && Q.type === 'scope') { const s = M.scope(Q); let i = 0; while (!s.over && i++ < 60 * 300) { M.pilot(s); M.scopeStep(s, 1 / 60); } if (s.over !== 'win') fail(D.id + ' ống soi: ' + s.over); const z = M.scope(Q); i = 0; while (!z.over && i++ < 60 * 300) M.scopeStep(z, 1 / 60); if (z.over === 'win') fail(D.id + ' ống soi không cần lái vẫn thắng'); }
  for (const s of D.night.shifts) { for (const u of s.units) if (!SIM.UNITS[u]) fail(D.id + ' đội lạ ' + u); for (const x of s.waves) if (!SIM.FOES[x.kind]) fail(D.id + ' địch lạ ' + x.kind); }
}
const ends = new Set(), NAMES = ['binhminh', 'ngonden', 'buacom', 'langle'];
for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 3], [3, 1]]) {
  let G = C.fresh(), total = 0, st = {}, chs = {}; const mem = {}, store = { getItem: k => mem[k] || null, setItem: (k, v) => { mem[k] = v; } };
  while (G.day < C.DAYS.length) {
    C.begin(G); const D = C.DAYS[G.day]; D.scenes.forEach((s, n) => { const v = s.opts.map(o => a * (o.fx.tin || 0) + b * (o.fx.nha || 0)); C.choose(G, n, v[1] > v[0] ? 1 : 0); });
    const S = SIM.create(D.night, G.up); let i = 0; while (!S.over && i < 60 * 1800) { if (i++ % 30 === 0) good(S); SIM.step(S); S.events.length = 0; }
    if (S.over !== 'win') { fail(`${D.id} bot khá: ${S.over}`); break; }
    const min = S.t / 60 + words([D.intro, D.scenes.map(s => [s.text, s.opts]), D.puzzle, D.outro, D.page, D.mini]) / 200 + 1.5 + (D.mini ? 1.5 : 0);
    total += min; chs[D.ch] = (chs[D.ch] || 0) + min; const n = SIM.stars(S); st[n] = (st[n] || 0) + 1; C.finish(G, n); for (const k in C.UPS) C.buy(G, k); C.save(store, G); G = C.load(store);
  }
  if (G.day < C.DAYS.length) continue; const E = C.ending(G); ends.add(E.id); if (E.text.some(x => !x || /undefined/.test(x))) fail('kết thúc lỗi');
  console.log(`tin ${a} nhà ${b}: ${E.title}, ${(total / 60).toFixed(1)} giờ, sao ${JSON.stringify(st)}, mô ${G.mo}, lưu ${Math.round(mem[C.KEY].length / 1024)} KB, phút/chương ${Object.values(chs).map(x => x.toFixed(0)).join(' ')}`);
  if (!C.rewind(G, 1) || G.day !== 1 || G.snaps[2]) fail('chơi lại ngày sai');
}
if (NAMES.some(n => !ends.has(n))) fail('chỉ tới được kết: ' + [...ends]);
let hw = 0, ht = 0, lost = []; const full = { dmg: 5, wall: 5, energy: 5, spray: 5 };
for (const D of C.DAYS) { const S = SIM.create(D.night, full, 1.35); let i = 0; while (!S.over && i < 60 * 1800) { if (i++ % 30 === 0) good(S); SIM.step(S); S.events.length = 0; } ht += S.t / 60; if (S.over === 'win') hw++; else lost.push(D.id); }
console.log(`đêm khó: bot qua ${hw}/${C.DAYS.length}, ${(ht / 60).toFixed(1)} giờ, thua ${lost}`);
const poor = S => { const l = Math.floor(S.r() * 5), c = Math.floor(S.r() * 7); SIM.place(S, S.allowed[Math.floor(S.r() * S.allowed.length)], l, c); }; const pw = {};
for (const D of C.DAYS) { const S = SIM.create(D.night, full); let i = 0; while (!S.over && i < 60 * 1800) { if (i++ % 180 === 0) poor(S); SIM.step(S); S.events.length = 0; } pw[D.ch] = (pw[D.ch] || 0) + (S.over === 'win'); }
console.log('bot đặt bừa thắng mỗi chương (trên 6):', Object.values(pw).join(' '));
console.log(`${C.DAYS.length} ngày`, bad ? 'HỎNG ' + bad : 'ĐẠT'); process.exit(bad ? 1 : 0);
