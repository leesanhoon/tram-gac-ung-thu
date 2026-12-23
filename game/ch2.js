(function () {
  const C = typeof module !== 'undefined' ? require('./campaign.js') : window.CAMP;
  const w = (at, kind, n, gap, lane) => ({ at, kind, n, gap, lane });
  const A = ['gac', 'niem', 'vay'], B = [...A, 'long'];
  C.chapter({ n: 2, title: 'Trận ốm', days: [
    {
      title: 'Khách không mời',
      intro: ['Con virus đầu tiên vỡ ra, và từ xác nó chui ra hai con nhỏ hơn.', 'Lông: Tôi ghét loại này. Đánh một thành hai.', 'Ngoài kia, Minh vừa chở hàng về giữa mưa. Anh rùng mình, kéo cao cổ áo.'],
      scenes: [{ who: 'Lông', text: ['Quân tôi dậy được rồi, nhờ trạm ẩm lại. Cho chúng tôi ra tuyến trước nhé?'], opts: [
        { t: 'Ra trước, quét chúng lùi lại', fx: { tin: 4 }, say: 'Lông: Nghe rõ! Anh em, chổi lên vai!' },
        { t: 'Đứng sau chốt nhầy cho an toàn', fx: { mo: 4 }, say: 'Lông: Cũng được. Sống lâu mới quét được nhiều.' }] }],
      puzzle: { type: 'pick', title: 'Virus cần gì?', ask: 'Chọn những điều đúng về virus cảm.', items: [{ t: 'Nó phải vào trong tế bào mới nhân lên được', ok: 1 }, { t: 'Nó lây qua giọt bắn và bàn tay', ok: 1 }, { t: 'Kháng sinh diệt được nó', ok: 0 }, { t: 'Phần lớn trận cảm tự khỏi', ok: 1 }], why: 'Kháng sinh chỉ tác dụng với vi khuẩn, không diệt được virus.' },
      night: { seed: 201, energy: 150, shifts: [{ units: B, waves: [w(14, 'bui', 6, 7), w(55, 'virus', 10, 6)] }, { units: B, waves: [w(12, 'virus', 12, 5), w(75, 'virus', 12, 2.6)] }] },
      outro: ['Lông: Bốn mươi bảy con. Tôi có đếm.', 'Bà Niêm: Mai sẽ có nhiều hơn. Ngày thứ hai bao giờ cũng vậy.']
    },
    {
      title: 'Lửa trong trạm',
      intro: ['Sàn trạm nóng dần lên. Đèn báo chuyển sang màu cam.', 'Bà Niêm: Sốt đấy. Trên kia họ vặn nhiệt để giúp mình.', 'An: Giúp mà sao ai cũng lả đi thế này?', 'Bà Niêm: Vì lửa thì không chọn ai mà nóng.'],
      scenes: [{ who: 'Hạnh, ngoài ô kính', text: ['Ba mươi tám độ rưỡi. Anh nghỉ chuyến mai đi.', 'Minh nhìn tờ lịch giao hàng dán trên tủ lạnh. An có thể gửi lên một tín hiệu.'], opts: [
        { t: 'Gửi cơn mỏi rã rời để anh chịu nằm', fx: { mo: 5, nha: 3 }, say: 'Minh: Ừ. Để anh gọi thằng Phúc chạy thay.' },
        { t: 'Gửi cơn thèm cháo nóng', fx: { nha: 6 }, say: 'Thư bưng tô cháo vào, thổi phù phù như hồi nhỏ ba từng thổi cho mình.' }] }],
      puzzle: { type: 'sort', title: 'Khi bị sốt', ask: 'Việc nào nên làm, việc nào nên tránh?', groups: ['Nên', 'Tránh'], items: [{ t: 'Nghỉ ngơi, uống đủ nước', g: 0 }, { t: 'Uống gấp đôi liều hạ sốt cho mau', g: 1 }, { t: 'Đi khám nếu khó thở hoặc sốt kéo dài', g: 0 }, { t: 'Lái xe đường dài', g: 1 }], why: 'Sốt là phản ứng của cơ thể. Thuốc hạ sốt phải dùng đúng liều ghi trên nhãn.' },
      night: { seed: 202, energy: 150, shifts: [{ units: B, waves: [w(14, 'virus', 12, 5), w(80, 'bui', 12, 2.5)] }, { units: B, mods: { fever: 1.35 }, waves: [w(12, 'virus', 14, 4.5), w(80, 'virus', 14, 2.4)] }] },
      outro: ['Lúc sốt, lính gác đánh nhanh hơn, nhưng ai cũng hao sức dần.', 'Gần sáng, mồ hôi vã ra. Cả trạm mát lại, im phăng phắc.']
    },
    {
      title: 'Người nhớ mọi thứ',
      intro: ['Phía sau kho có một cánh cửa An chưa từng mở. Bên trong là những kệ hồ sơ cao tới trần.', 'Tư Nhớ: Khép cửa lại, gió làm bay giấy. Cậu là trạm trưởng thứ mười hai.', 'An: Cháu chỉ là lính gác.', 'Tư Nhớ: Trạm trưởng nào cũng nói thế.'],
      scenes: [{ who: 'Tư Nhớ', text: ['Con virus này có họ hàng với con năm Minh ba mươi mốt tuổi. Tôi còn giữ ảnh.', 'Cậu muốn mượn hồ sơ ấy, hay hồ sơ của Khang?'], opts: [
        { t: 'Hồ sơ virus', fx: { mo: 5 }, say: 'Tư Nhớ: Thực tế. Tốt. Đêm nay các cậu sẽ biết đánh vào đâu.' },
        { t: 'Hồ sơ ông Khang', fx: { tin: 4, hosokhang: 1 }, say: 'Tư Nhớ: Ông ấy mượn đúng một tập trước khi đi. Tập đó ghi: tế bào nhà mình, không rõ tên.' }] }],
      puzzle: { type: 'order', title: 'Trí nhớ của trạm', ask: 'Xếp lại việc cơ thể học cách nhận ra một mầm bệnh.', items: ['Mầm bệnh lọt vào', 'Đội gác bắt được một mảnh của nó', 'Mảnh ấy được đem cho tế bào miễn dịch xem', 'Tế bào hợp với nó được nhân lên', 'Một số ở lại làm tế bào nhớ'], why: 'Vắc xin cho cơ thể tập nhận mặt mầm bệnh mà không phải trải qua trận ốm thật.' },
      night: { seed: 203, energy: 150, shifts: [{ units: B, waves: [w(14, 'virus', 14, 4.5), w(85, 'phan', 14, 2.5)] }, { units: B, mods: { fever: 1.2 }, waves: [w(12, 'kho', 12, 4), w(60, 'virus', 18, 2.8)] }] },
      outro: ['Tư Nhớ ghi thêm một dòng vào sổ, thổi cho khô mực.', 'Tư Nhớ: Lần sau nó quay lại, ta sẽ nhận ra. Đó là toàn bộ công việc của tôi.']
    },
    {
      title: 'Kẻ đến sau',
      intro: ['Virus thưa dần. Nhưng vách trạm rách nhiều chỗ, và có kẻ đang chờ đúng lúc đó.', 'Bà Niêm: Vi khuẩn. Bọn này da dày. Lính gác bắn vào cứ như gãi ngứa.'],
      scenes: [{ who: 'Hạnh, ngoài ô kính', text: ['Nhà còn vỉ kháng sinh hồi trước, anh uống luôn cho nhanh nhé?', 'Minh cầm vỉ thuốc lên. An chỉ kịp gửi một tín hiệu.'], opts: [
        { t: 'Một thoáng ngần ngừ', fx: { mo: 6, khangsinh: 0 }, say: 'Minh: Thôi, để hỏi bác sĩ đã. Thuốc cũ biết còn đúng bệnh không.' },
        { t: 'Một cơn mệt, để anh ngủ quên', fx: { mo: 3, nha: 2 }, say: 'Minh ngủ thiếp đi, vỉ thuốc còn nguyên trên bàn. Hạnh đọc lại nhãn rồi cất vào tủ.' }] }],
      puzzle: { type: 'sort', title: 'Virus hay vi khuẩn', ask: 'Câu này nói về loại nào?', groups: ['Virus', 'Vi khuẩn'], items: [{ t: 'Gây ra phần lớn các trận cảm', g: 0 }, { t: 'Kháng sinh có thể có tác dụng', g: 1 }, { t: 'Phải mượn tế bào để nhân lên', g: 0 }, { t: 'Nhiều loài sống hiền lành trong người ta', g: 1 }], why: 'Dùng kháng sinh khi không cần làm vi khuẩn dễ kháng thuốc. Nên hỏi bác sĩ trước.' },
      night: { seed: 204, energy: 175, shifts: [{ units: B, waves: [w(16, 'virus', 8, 5), w(62, 'khuan', 7, 6)] }, { units: B, waves: [w(12, 'bui', 10, 3), w(48, 'khuan', 12, 4), w(75, 'virus', 8, 4)] }] },
      outro: ['Lông: Chổi tôi gãy hai cây. Nhưng bọn nó gãy nhiều hơn.', 'Bà Niêm vá đến trời sáng, tay run mà mũi kim vẫn thẳng.']
    },
    {
      title: 'Đêm dài nhất tuần',
      intro: ['Cơn sốt quay lại lần cuối. Mưa ngoài trời, và cả trạm ho.', 'Lông: Nếu tôi không về, nhớ tưới nước cho quân tôi.', 'Bà Niêm: Nói gở. Về mà tự tưới.'],
      scenes: [{ who: 'An', text: ['Mọi người mệt lả. Có một thùng năng lượng dự phòng, đủ cho một việc.'], opts: [
        { t: 'Chia cho cả đội ăn trước trận', fx: { tin: 7 }, say: 'Họ ngồi thành vòng, chuyền tay nhau. Không ai nói gì, mà ấm.' },
        { t: 'Dồn hết để vá vách', fx: { mo: 7 }, say: 'Bà Niêm: Vách lành thì ai cũng ngủ được. Cậu chọn đúng việc khó.' }] }],
      puzzle: { type: 'pick', title: 'Khi nào phải đi khám?', ask: 'Khi bị cảm, dấu hiệu nào cần đi khám sớm?', items: [{ t: 'Khó thở hoặc đau ngực', ok: 1 }, { t: 'Đỡ rồi lại nặng lên', ok: 1 }, { t: 'Lơ mơ, khó đánh thức', ok: 1 }, { t: 'Hắt hơi vài cái buổi sáng', ok: 0 }], why: 'Khó thở, đau ngực hay lơ mơ là dấu hiệu cần cấp cứu.' },
      night: { seed: 205, energy: 175, shifts: [{ units: B, waves: [w(14, 'virus', 14, 4), w(75, 'kho', 12, 3)] }, { units: B, mods: { fever: 1.35 }, waves: [w(12, 'virus', 16, 3.6), w(75, 'khuan', 8, 4)] }, { units: B, mods: { fever: 1.35 }, waves: [w(12, 'khuan', 8, 5), w(50, 'virus', 20, 2.4)] }] },
      outro: ['Bốn giờ sáng, nhiệt độ xuống ba mươi bảy.', 'Lông về, thiếu một chiếc giày, cười toe.']
    },
    {
      title: 'Sau cơn mưa',
      intro: ['Minh dậy, tự pha cà phê, đứng ngoài hiên nghe chim. Anh nghĩ mình khỏi rồi.', 'Trong trạm, tiếng gõ sau vách đông trở lại. Ba nhịp, nghỉ, ba nhịp.', 'Lần này Lông không bảo là đường ống nữa.'],
      scenes: [{ who: 'Tư Nhớ', text: ['Tôi tìm được trang này kẹp trong hồ sơ trận ốm. Chữ của Khang.', 'Có nên cho mọi người biết không? Họ vừa mới được ngủ.'], opts: [
        { t: 'Nói luôn hôm nay', fx: { tin: 6, noithat: 1 }, say: 'Bà Niêm: Cảm ơn đã không giấu. Mệt thì mệt, chứ tôi ghét bị giấu.' },
        { t: 'Để mọi người ngủ đủ, sáng mai nói', fx: { mo: 5, noithat: 2 }, say: 'Sáng hôm sau An giữ lời. Lông nghe xong, chỉ hỏi: Vậy giờ mình làm gì?' }] }],
      puzzle: { type: 'order', title: 'Vách lành lại thế nào', ask: 'Xếp các bước lành của niêm mạc sau trận ốm.', items: ['Dọn sạch xác virus và tế bào hỏng', 'Tế bào mới bò ra phủ chỗ rách', 'Lớp nhầy trở lại', 'Lông chuyển mọc lại và quét đều'], why: 'Niêm mạc có thể cần vài tuần để hồi phục. Trong lúc đó nó dễ khô và dễ rỉ máu.' },
      night: { seed: 206, energy: 175, shifts: [{ units: B, mods: { dry: 0.7 }, waves: [w(14, 'kho', 14, 4), w(75, 'bui', 14, 2.5)] }, { units: B, waves: [w(12, 'phan', 12, 4), w(60, 'khuan', 10, 4)] }, { units: B, mods: { dry: 0.8 }, waves: [w(12, 'virus', 14, 3.5), w(65, 'nam', 7, 5), w(75, 'kho', 12, 2.5)] }] },
      page: 'Trang 2. Đêm 12. Tôi đã thấy nó. Nó mặc áo của trạm, chào tôi đúng giờ đổi ca. Chỉ có điều nó không bao giờ nghỉ, và cứ mỗi đêm lại có thêm một người giống hệt nó.',
      outro: ['Gần sáng, một mạch máu nhỏ trên vách đông nứt ra.', 'Ngoài kia, Minh khạc vào bồn rửa mặt, rồi đứng im rất lâu.']
    }
  ] });
})();
