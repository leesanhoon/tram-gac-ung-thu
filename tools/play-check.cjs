// node tools/play-check.cjs: chơi trọn các ngày đã viết trong Chromium qua giao diện thật, chụp ảnh vào evidence/.
const path = require('path'), http = require('http'), fs = require('fs'), os = require('os');
const { chromium } = require(os.homedir() + '/.hermes/cache/scratch/pw/node_modules/playwright-core');
const GAME = path.join(__dirname, '../game'), EV = path.join(__dirname, '../evidence'), CH = path.join(os.homedir(), '.cache/ms-playwright');
const exe = fs.readdirSync(CH).filter(d => /^chromium_headless_shell/.test(d)).map(d => path.join(CH, d, 'chrome-headless-shell-linux64/chrome-headless-shell'))[0];
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(GAME, q.url.split('?')[0] === '/' ? 'index.html' : q.url.split('?')[0]); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const url = process.env.URL_LIVE || `http://127.0.0.1:${srv.address().port}/`, b = await chromium.launch({ executablePath: exe, args: ['--no-sandbox', ...(process.env.MAP ? ['--host-resolver-rules=' + process.env.MAP] : [])] }), errs = [];
  const open = async (o) => { const p = await (await b.newContext(o)).newPage(); p.on('pageerror', e => errs.push(e.message)); p.on('response', r => { if (r.status() >= 400 && !/favicon/.test(r.url())) errs.push(r.status() + ' ' + r.url()); }); await p.goto(url); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400); return p; };
  const src = fs.readFileSync(path.join(__dirname, 'bot.cjs'), 'utf8').replace(/^const SIM.*$/m, '').replace(/module\.exports.*/, 'window.good = good;');
  // một bước ở màn đi tuần: bot đi, đọc dấu vết, chọn đáp án đúng
  const walkStep = p => p.evaluate(() => { const w = game.walk, q = s => document.querySelector(s); if (w && w.found == null && !w.over) { let i = 0; while (game.walk === w && w.found == null && !w.over && i++ < 72000) { WALK.pilot(w); game.walkStep(1 / 60); } return 'đi'; } const o = q(`[data-o="${CAMP.DAYS[game.save.day].walk.a}"]`); (o || q('#ui button.main') || q('#ui button')).click(); return 'bấm'; });
  const run = async (p, pre, maxDay) => {
    await p.evaluate(src); await p.screenshot({ path: `${EV}/${pre}-title.png` }); await p.click('[data-a=new]'); let shot = {}, k = 0;
    while (k++ < 2500) {
      const sc = await p.evaluate(() => game.scene), day = await p.evaluate(() => game.save.day); if (sc === 'soon' || day >= maxDay) break;
      if (!shot[sc]) { shot[sc] = 1; await p.waitForTimeout(150); await p.screenshot({ path: `${EV}/${pre}-${sc}.png` }); }
      if (sc === 'walk') {
        if (!shot.deduce && await p.$('[data-o]')) { shot.deduce = 1; await p.screenshot({ path: `${EV}/${pre}-deduce.png` }); }
        if (!shot.keys && await p.evaluate(() => !!game.walk && game.walk.found == null)) { shot.keys = 1; const at = () => p.evaluate(() => game.walk.x + game.walk.y); const a = await at(); const k = await p.evaluate(() => game.walk.m[1][2] ? 'KeyS' : 'KeyD'); await p.keyboard.down(k); await p.waitForTimeout(500); await p.keyboard.up(k); if (await at() <= a) errs.push(pre + ': phím không đi được'); await p.evaluate(() => { for (let i = 0; i < 400 && game.walk.found == null; i++) { WALK.pilot(game.walk); game.walkStep(1 / 60); } }); await p.waitForTimeout(150); await p.screenshot({ path: `${EV}/${pre}-walkmap.png` }); }
        await walkStep(p);
      } else if (sc === 'night') {
        if (day === 0 && !shot.tap) { shot.tap = 1; const [x, y] = await p.evaluate(() => { game.setPick('gac'); const B = GFX.board; return [B.x + B.c * 2.5, B.y + B.c * 2.5]; }); if (o_touch(pre)) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); if (!await p.evaluate(() => game.state.units.length)) errs.push(pre + ': bấm vào ô không đặt được'); }
        const mid = await p.evaluate(() => { let i = 0; const s = game.state; while (game.scene === 'night' && i < 60 * 1800) { if (i++ % 30 === 0) good(s); game.step(1); if (i === 60 * 75) return true; } return false; });
        if (mid && !shot['mid' + day]) { shot['mid' + day] = 1; await p.waitForTimeout(100); if (day === 0 || day === 4) await p.screenshot({ path: `${EV}/${pre}-night${day + 1}.png` }); }
      } else if (sc === 'mini') {
        const ty = await p.evaluate(() => { const P = CAMP.DAYS[game.save.day].mini, q = s => document.querySelector(s); if (!q('#ui h2') || q('#ui h2').textContent !== P.title) { (q('#ui button.main') || q('#ui button')).click(); return 0; } if (P.type === 'signal') { MINI.solve(P).forEach((v, i) => { if (v) q(`[data-i="${i}"]`).click(); }); } else if (P.type === 'beam') for (const b of MINI.solve(P)) { q(`[data-d="${b.d}"]`).click(); let hit; for (const [r, c] of P.u) if (MINI.on(b, r, c)) hit = [r, c]; q(`[data-r="${hit[0]}"][data-c="${hit[1]}"]`).click(); } else q('#ui button').click(); return P.type; });
        if (ty === 'scope') { await p.waitForTimeout(700); await p.screenshot({ path: `${EV}/${pre}-scope.png` }); await p.evaluate(() => { let i = 0; while (game.scope && i++ < 20000) { MINI.pilot(game.scope); game.scopeStep(1 / 60); } }); }
        else if (ty) { await p.screenshot({ path: `${EV}/${pre}-${ty}.png` }); await p.evaluate(() => document.querySelector('[data-ok]').click()); }
      } else if (sc === 'result' && await p.evaluate(() => { const b = document.querySelector('[data-u]:not(:disabled)'); if (b) b.click(); return !!b; })) { continue;
      } else if (sc === 'puzzle') {
        await p.evaluate(() => { const P = CAMP.DAYS[game.save.day].puzzle, q = s => document.querySelector(s); if (P.type === 'order') P.items.forEach((_, i) => q(`[data-i="${i}"]`).click()); else P.items.forEach((it, i) => { if (P.type === 'sort') q(`[data-i="${i}"][data-g="${it.g}"]`).click(); else if (it.ok) q(`[data-i="${i}"]`).click(); }); q('[data-ok]').click(); q('[data-ok]').click(); });
        if (await p.evaluate(() => game.scene) === 'puzzle') { errs.push(pre + ' câu đố kẹt ngày ' + (day + 1)); break; }
      } else await p.evaluate(() => (document.querySelector('#ui button.main') || document.querySelector('#ui button')).click());
    }
    if (maxDay > 60 && await p.evaluate(() => game.save.day) < 60) errs.push('kẹt ở ngày ' + await p.evaluate(() => CAMP.DAYS[game.save.day].id));
    else if (maxDay > 60) {
      let end = ''; for (let i = 0; i < 30 && !end; i++) end = await p.evaluate(() => { const h = document.querySelector('#ui h2'); if (h && /Kết thúc/.test(h.textContent)) return h.textContent; document.querySelector('#ui button.main').click(); return ''; });
      await p.waitForTimeout(150); await p.screenshot({ path: `${EV}/${pre}-end.png` }); if (!end) errs.push('không tới cảnh kết'); console.log('cảnh kết:', end);
      await p.click('#ui button.main'); await p.click('[data-a=hard]'); await p.click('[data-h="0"]');
      const h = await p.evaluate(() => { let i = 0; const s = game.state; while (game.scene === 'night' && i++ < 60 * 1800) { if (i % 30 === 0) good(s); game.step(1); } return { d: game.save.day, h: game.save.hard, hp: s.hard }; }); console.log('đêm khó', JSON.stringify(h)); if (h.d !== 60 || !h.h['1.1'] || h.hp !== 1.35) errs.push('đêm khó sai');
    }
    return p.evaluate(() => ({ scene: game.scene, day: game.save.day, n: Object.keys(game.save.stars).length, tran: document.documentElement.scrollWidth - innerWidth }));
  };
  { const p = await open({ viewport: { width: 1920, height: 1080 } }); await p.click('[data-a=mute]'); if (!await p.evaluate(() => SND.muted)) errs.push('tắt tiếng không ăn'); await p.click('[data-a=mute]'); await p.waitForFunction(() => SND.ready, null, { timeout: 60000 }).catch(() => errs.push('âm thanh không tải xong')); await p.evaluate(() => { const G = CAMP.fresh(); G.day = 1; CAMP.save(localStorage, G); }); await p.context().close(); }
  const o_touch = pre => pre === 'phone';
  console.log('máy tính', JSON.stringify(await run(await open({ viewport: { width: 1920, height: 1080 } }), 'pc', 99)));
  console.log('điện thoại', JSON.stringify(await run(await open({ viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }), 'phone', 1)));
  // điện thoại: nhảy tới từng màn riêng
  for (const [d, n] of [[18, 'signal'], [25, 'scope'], [47, 'beam']]) {
    const p = await open({ viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }); await p.evaluate(d => { const G = CAMP.fresh(); G.day = d; CAMP.save(localStorage, G); }, d); await p.reload(); await p.tap('[data-a=go]'); let wn = 0;
    for (let i = 0; i < 40; i++) { const sc = await p.evaluate(() => game.scene); if (sc === 'mini') break; if (sc === 'walk') { await walkStep(p); i--; if (++wn > 60) { errs.push('đi tuần kẹt'); break; } continue; } if (sc === 'puzzle') await p.evaluate(() => { const P = CAMP.DAYS[game.save.day].puzzle, q = s => document.querySelector(s); if (P.type === 'order') P.items.forEach((_, i) => q(`[data-i="${i}"]`).click()); else P.items.forEach((it, i) => { if (P.type === 'sort') q(`[data-i="${i}"][data-g="${it.g}"]`).click(); else if (it.ok) q(`[data-i="${i}"]`).click(); }); q('[data-ok]').click(); q('[data-ok]').click(); }); else await p.evaluate(() => (document.querySelector('#ui button.main') || document.querySelector('#ui button')).click()); }
    if (n === 'scope') { await p.tap('#ui button.main'); await p.waitForTimeout(900); } if (n === 'beam') { await p.tap('[data-r="4"][data-c="4"]'); await p.evaluate(() => document.querySelector('.grid').scrollIntoView({ block: 'center' })); }
    await p.waitForTimeout(150); await p.screenshot({ path: `${EV}/phone-${n}.png` }); if (await p.evaluate(() => game.scene) !== 'mini') errs.push('điện thoại không tới màn ' + n);
  }
  { const p = await open({ viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }); await p.evaluate(() => { const G = CAMP.fresh(); G.day = 1; CAMP.save(localStorage, G); }); await p.reload(); await p.tap('[data-a=go]'); for (let i = 0; i < 40 && !await p.evaluate(() => !!game.walk); i++) await p.evaluate(() => (document.querySelector('#ui button.main') || document.querySelector('#ui button')).click());
    const to = await p.evaluate(() => { const w = game.walk, c = Math.max(30, Math.min(64, innerHeight / 11)), t = w.m[1][2] ? [1, 2] : [2, 1]; return [innerWidth / 2 + (t[0] - w.x) * c, innerHeight / 2 + (t[1] - w.y) * c]; }); await p.touchscreen.tap(...to); await p.waitForTimeout(600); if (await p.evaluate(() => game.walk.x + game.walk.y) < 2.9) errs.push('chạm không đi được'); await p.screenshot({ path: `${EV}/phone-walk.png` });
    const s = await p.evaluate(() => { SND.play('sfx_page'); return { ready: SND.ready, played: SND.played }; }); console.log('âm thanh', JSON.stringify(s)); if (!s.played.sfx_page) errs.push('không phát tiếng'); }
  console.log(errs.length ? 'LỖI ' + errs.join(' | ') : '0 lỗi trang'); await b.close(); srv.close(); process.exit(errs.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
