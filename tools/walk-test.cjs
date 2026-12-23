// Đi tuần: mọi dấu vết tới được, bot chỉ dùng phần đã soi sáng vẫn hoàn thành, đứng yên thì không.
const C = require('../game/campaign.js'), W = require('../game/walk.js'); for (let i = 1; i <= 10; i++) require('../game/ch' + i + '.js'); require('../game/walks.js');
let bad = 0, sum = 0, read = 0, n = 0; const f = m => { bad++; console.log('HỎNG', m); }, words = o => typeof o === 'string' ? o.split(/\s+/).length : o && typeof o === 'object' ? Object.values(o).reduce((a, b) => a + words(b), 0) : 0;
for (const D of C.DAYS) {
  const P = D.walk; if (!P) continue; n++; if (P.notes.length !== 5 || P.opts.length !== 3 || !P.opts[P.a] || !P.why) f(D.id + ' thiếu dữ liệu');
  const S = W.create(P), { d } = W.flood(S.m, 1, 1); for (const o of [...S.notes, ...S.drops]) if (!(d[o.x + ',' + o.y] > 0)) f(D.id + ' không tới được'); if (new Set(S.notes.map(o => o.x + ',' + o.y)).size !== 5) f(D.id + ' trùng chỗ');
  let i = 0; while (!S.over && i++ < 60 * 1200) { W.pilot(S); W.step(S, 1 / 60); S.events.length = 0; if (S.found != null) W.close(S); if (S.m[S.ty][S.tx]) { f(D.id + ' đi xuyên vách'); break; } }
  if (!S.over) f(D.id + ' bot không xong'); sum += S.t; read += words([P.title, P.ask, P.notes, P.q, P.opts, P.why]); const I = W.create(P); for (let k = 0; k < 7200; k++) W.step(I, 1 / 60); if (I.over || I.notes.some(x => x.got)) f(D.id + ' đứng yên cũng xong');
  console.log(D.id, P.title, Math.round(S.t) + 's', 'về cửa', S.back);
}
console.log(n, 'chuyến, đi', (sum / 60).toFixed(0), 'phút, đọc', (read / 200).toFixed(0), 'phút', bad ? 'HỎNG' : 'ĐẠT'); process.exit(bad || n !== 20 ? 1 : 0);
