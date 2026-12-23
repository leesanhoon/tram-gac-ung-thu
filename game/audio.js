// Âm thanh thật CC0 (audio/CREDITS.md). Tải sau lần bấm đầu tiên, lỗi âm thanh không làm hỏng game.
(function () {
  const LS = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, SS = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const A = { muted: LS('tgut-mute') === '1', ready: false, played: {} }, VOL = 0.8;
  const LOOPS = ['mus_day', 'mus_calm', 'mus_night', 'amb_body', 'loop_machine'], ONE = ['sfx_place', 'sfx_spray', 'sfx_hit', 'sfx_wall', 'sfx_win', 'sfx_lose', 'sfx_page'];
  let ctx, master, boot; const buf = {}, loops = {}, lastAt = {};
  A.init = () => {
    if (boot) { if (ctx && ctx.state === 'suspended' && !document.hidden) ctx.resume(); return boot; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return boot = Promise.resolve();
    ctx = new AC(); master = ctx.createGain(); master.gain.value = A.muted ? 0 : VOL; master.connect(ctx.destination);
    return boot = Promise.all([...ONE, ...LOOPS].map(async f => { try { const r = await fetch(`audio/${f}.ogg`); buf[f] = await ctx.decodeAudioData(await r.arrayBuffer()); if (LOOPS.includes(f)) { const s = ctx.createBufferSource(), v = ctx.createGain(); s.buffer = buf[f]; s.loop = true; v.gain.value = 0; s.connect(v); v.connect(master); s.start(); loops[f] = v; } } catch (e) { console.warn('âm thanh', f, e && e.message); } })).then(() => { A.ready = true; });
  };
  A.toggle = () => { A.muted = !A.muted; SS('tgut-mute', A.muted ? '1' : '0'); if (master) master.gain.setTargetAtTime(A.muted ? 0 : VOL, ctx.currentTime, 0.05); return A.muted; };
  A.play = (n, vol, rate, gap) => { if (!buf[n] || document.hidden) return; const t = ctx.currentTime; if (t - (lastAt[n] || -9) < (gap || 0.06)) return; lastAt[n] = t; A.played[n] = (A.played[n] || 0) + 1; const s = ctx.createBufferSource(), v = ctx.createGain(); s.buffer = buf[n]; s.playbackRate.value = rate || 1; v.gain.value = vol == null ? 0.5 : vol; s.connect(v); v.connect(master); s.start(); };
  let cur = '';
  A.scene = (scene, ch) => {
    if (!ctx) return; const key = scene + ch + Object.keys(loops).length; if (key === cur) return; cur = key;
    const night = scene === 'night', want = { mus_night: night ? 0.4 : 0, mus_calm: !night && (ch >= 8 || scene === 'soon') ? 0.5 : 0, mus_day: !night && ch < 8 && scene !== 'soon' ? 0.45 : 0, amb_body: night || scene === 'walk' ? 0.3 : 0.12, loop_machine: scene === 'mini' ? 0.25 : 0 };
    for (const k in want) if (loops[k]) loops[k].gain.setTargetAtTime(want[k], ctx.currentTime, 0.8);
  };
  A.events = S => { if (!ctx) return; for (const e of S.events) { if (e.type === 'place') A.play('sfx_place', 0.6); else if (e.type === 'spray') A.play('sfx_spray', 0.7); else if (e.type === 'die') A.play('sfx_hit', 0.22, 0.9 + Math.random() * 0.4, 0.12); else if (e.type === 'wall') A.play('sfx_wall', 0.8, 1, 0.2); else if (e.type === 'energy') A.play('sfx_place', 0.14, 1.6, 0.3); else if (e.type === 'shift') A.play('sfx_win', 0.3, 0.8); } };
  addEventListener('pointerdown', A.init, true); addEventListener('keydown', A.init, true);
  document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend(); else ctx.resume(); });
  window.SND = A;
})();
