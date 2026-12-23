// Khung chiến dịch: ngày, lựa chọn, câu đố, nâng cấp, lưu. Không DOM.
// Ngày: {id, title, intro[], scenes[{who,text[],opts[{t,fx,say}]}], puzzle, night, outro[], page?}
// Dòng thoại: 'Tên: lời nói' hoặc câu kể.
(function (root) {
  const KEY = 'tram-gac-ung-thu', DAYS = [], CHAPTERS = [];
  const STATS = { tin: 'Niềm tin', mo: 'Mô lành', nha: 'Gia đình' };
  const UPS = {
    dmg: { name: 'Mài giáo', desc: 'Lính gác và tuần tra đánh mạnh hơn 12%.', max: 5 },
    wall: { name: 'Vá vách', desc: 'Mỗi hàng vách thêm 15 sức bền.', max: 5 },
    energy: { name: 'Kho dự trữ', desc: 'Bắt đầu đêm với thêm 25 năng lượng.', max: 5 },
    spray: { name: 'Bình nước muối', desc: 'Xịt lại nhanh hơn 2 giây.', max: 5 }
  };
  const clone = o => JSON.parse(JSON.stringify(o));
  const fresh = () => ({ v: 1, day: 0, tin: 50, mo: 70, nha: 50, sao: 0, up: { dmg: 0, wall: 0, energy: 0, spray: 0 }, flags: {}, pages: [], stars: {}, hard: {}, choice: {}, snaps: {} });
  function chapter(c) { CHAPTERS.push({ n: c.n, title: c.title, first: DAYS.length, count: c.days.length }); c.days.forEach((d, i) => DAYS.push(Object.assign({ ch: c.n, id: `${c.n}.${i + 1}` }, d))); }
  function apply(G, fx) {
    for (const k in fx || {}) {
      if (k in STATS) G[k] = Math.max(0, Math.min(100, G[k] + fx[k]));
      else if (k === 'sao') G.sao += fx[k]; else G.flags[k] = fx[k];
    }
  }
  // Ảnh chụp đầu ngày: chơi lại không nhân đôi phần thưởng.
  function begin(G) { const s = clone(G); delete s.snaps; G.snaps[G.day] = s; }
  function rewind(G, day) { const s = G.snaps[day]; if (!s) return false; const snaps = {}; for (const k in G.snaps) if (+k <= day) snaps[k] = G.snaps[k]; for (const k of Object.keys(G)) delete G[k]; Object.assign(G, clone(s), { snaps }); return true; }
  const price = (G, k) => 2 + G.up[k] * 2;
  function buy(G, k) { if (!UPS[k] || G.up[k] >= UPS[k].max || G.sao < price(G, k)) return false; G.sao -= price(G, k); G.up[k]++; return true; }
  function finish(G, stars) {
    const D = DAYS[G.day]; G.sao += stars; G.stars[D.id] = stars; G.mo = Math.max(0, Math.min(100, G.mo + (stars - 2) * 2));
    if (D.page && !G.pages.includes(D.id)) G.pages.push(D.id);
    G.day++; return D;
  }
  // Câu đố: sort = xếp mỗi mục vào đúng nhóm; order = xếp đúng thứ tự; pick = chọn đủ các ý đúng.
  function check(P, a) {
    if (P.type === 'sort') return P.items.map((it, i) => a[i] === it.g);
    if (P.type === 'order') return P.items.map((_, i) => a[i] === i);
    if (P.type === 'pick') return P.items.map((it, i) => !!a[i] === !!it.ok);
    throw new Error('câu đố lạ: ' + P.type);
  }
  // Phần Niềm tin / Gia đình đạt được so với mức thấp nhất và cao nhất có thể có từ các lựa chọn.
  function share(G, k) { let got = 0, lo = 0, hi = 0; for (const D of DAYS) D.scenes.forEach((s, i) => { const v = s.opts.map(o => (o.fx && o.fx[k]) || 0), a = (G.choice[D.id] || [])[i]; lo += Math.min(...v); hi += Math.max(...v); got += a == null ? Math.min(...v) : v[a]; }); return hi > lo ? (got - lo) / (hi - lo) : 0; }
  function choose(G, n, i) { const D = DAYS[G.day]; (G.choice[D.id] = G.choice[D.id] || [])[n] = i; apply(G, D.scenes[n].opts[i].fx); }
  const ENDS = {
    binhminh: ['Bình minh', ['Trạm không còn chốt nào chỉ có một người đứng. Đèn hành lang nhà Minh cũng vậy: ai dậy đêm đều có người hỏi, sao thế?', 'Mỗi lần tái khám, cả nhà đi cùng, ăn phở, rồi mới về. Thư vẫn đếm, nhưng giờ con đếm những lần đi phở.']],
    ngonden: ['Ngọn đèn trong trạm', ['Trạm Vòm Họng thành nơi lính mới khắp cơ thể tới học. Bài đầu tiên luôn là: gọi người khác cùng nghe.', 'Minh vẫn ít nói về những ngày ấy. Rồi một tối, anh đặt quyển lịch ba mươi lăm ô lên bàn và bảo: Để ba kể.']],
    buacom: ['Bữa cơm đủ người', ['Nhà Minh ăn tối lúc bảy giờ, không ai xem điện thoại. Canh có khi mặn, có khi nhạt, và giờ anh nếm được cả hai.', 'Trong trạm, An còn học cách nhờ người khác. Bà Niêm không vội. Bà để sẵn thêm một cây kim trên bàn An.']],
    langle: ['Người gác lặng lẽ', ['Không có tiệc, không có diễn văn. Minh lái xe, tái khám, trồng cây táo. An gác, vá, ghi sổ.', 'Có những điều họ chưa nói với ai. Nhưng cánh cửa trạm giờ không khóa nữa, và một hôm có tiếng gõ: Tôi ngồi đây một lát được không?']]
  };
  function ending(G) {
    const t = share(G, 'tin') >= 0.5, n = share(G, 'nha') >= 0.5, id = t && n ? 'binhminh' : t ? 'ngonden' : n ? 'buacom' : 'langle', E = ENDS[id];
    const body = G.mo >= 75 ? 'Minh còn khô miệng khi trời hanh, và luôn mang theo một chai nước nhỏ. Vị giác đã về gần đủ.' : 'Minh khô miệng nhiều, tai trái nghe kém đi một chút, và phải tập hàm mỗi sáng. Anh gọi đó là tiền gửi xe.';
    return { id, title: E[0], text: [...E[1], body, 'Năm năm sau, lịch tái khám thưa dần. Bác sĩ vẫn nói chữ hiện. Minh đã quen sống với chữ ấy, như quen với thời tiết.'] };
  }
  function save(store, G) { try { store.setItem(KEY, JSON.stringify(G)); return true; } catch (e) { return false; } }
  function load(store) { try { const s = JSON.parse(store.getItem(KEY)); if (!s) return null; const f = fresh(); return Object.assign(f, s, { up: Object.assign(f.up, s.up) }); } catch (e) { return null; } }
  const api = { share, choose, ending, ENDS, KEY, DAYS, CHAPTERS, STATS, UPS, fresh, chapter, apply, begin, rewind, price, buy, finish, check, save, load };
  if (typeof module !== 'undefined') module.exports = api; root.CAMP = api;
})(typeof window !== 'undefined' ? window : globalThis);
