(function () {
  const C = typeof module !== 'undefined' ? require('./campaign.js') : window.CAMP;
  const w = (at, kind, n, gap, lane) => ({ at, kind, n, gap, lane });
  const B = ['gac', 'niem', 'vay', 'long'], N = [...B, 'nho'];
  C.chapter({ n: 3, title: 'Vệt máu', days: [
    {
      title: 'Bồn rửa mặt',
      intro: ['Một vệt đỏ mảnh như sợi chỉ, nằm trên men sứ trắng.', 'Minh mở vòi nước thật mạnh. Vệt đỏ trôi đi. Anh đứng nhìn chỗ nó vừa nằm.', 'Hạnh, ngoài cửa: Anh sao đấy?', 'Minh: Không. Đánh răng thôi.'],
      scenes: [{ who: 'Bà Niêm', text: ['Mạch nứt vì khô, hay vì cái gì sau vách? Tôi chưa biết. Tôi vá năm mươi năm rồi mà vẫn chưa biết.'], opts: [
        { t: 'Chưa biết thì mình đi tìm', fx: { tin: 5 }, say: 'Bà Niêm: Được. Nhưng tìm cho ra lẽ, đừng tìm để tự dọa mình.' },
        { t: 'Vá trước đã, rồi tính', fx: { mo: 6 }, say: 'Bà vá, An cầm đèn. Vết nứt khép lại, mỏng như giấy.' }] }],
      puzzle: { type: 'pick', title: 'Máu từ đâu ra?', ask: 'Đờm mũi lẫn chút máu có thể do những nguyên nhân nào?', items: [{ t: 'Niêm mạc khô nứt', ok: 1 }, { t: 'Viêm mũi, viêm xoang', ok: 1 }, { t: 'Xì hoặc ngoáy mũi mạnh', ok: 1 }, { t: 'Hiếm hơn: khối u', ok: 1 }, { t: 'Chắc chắn là ung thư', ok: 0 }], why: 'Đa số là nguyên nhân lành tính. Nếu lặp lại thì cần đi khám, vì chỉ nhìn máu không phân biệt được.' },
      night: { seed: 301, energy: 175, shifts: [{ units: B, mods: { dry: 0.8 }, waves: [w(14, 'kho', 14, 4), w(75, 'bui', 16, 2.4)] }, { units: B, mods: { dry: 0.8 }, waves: [w(12, 'khuan', 8, 5), w(55, 'kho', 18, 2.5)] }] },
      outro: ['Đêm đó Minh nằm quay mặt vào tường. Hạnh biết anh chưa ngủ. Anh biết là Hạnh biết.']
    },
    {
      title: 'Bản đồ manh mối',
      intro: ['Tư Nhớ trải một tấm bản đồ lên sàn, đặt lên đó những viên sỏi.', 'Tư Nhớ: Mỗi viên là một điều ta biết chắc. Đoán thì để riêng ra kia.'],
      scenes: [{ who: 'Tư Nhớ', text: ['Lần đầu có máu là lúc ốm. Lần này thì hết ốm rồi. Cậu xếp viên này vào đâu?'], opts: [
        { t: 'Điều biết chắc: nó đã lặp lại', fx: { tin: 5, laplai: 1 }, say: 'Tư Nhớ: Phải. Lặp lại chưa phải là xấu. Nhưng lặp lại là lý do để đi hỏi.' },
        { t: 'Phỏng đoán: chắc vẫn do trận ốm', fx: { mo: 2 }, say: 'Tư Nhớ: Có thể lắm. Nên nó nằm bên này, chờ được kiểm chứng.' }] }],
      puzzle: { type: 'sort', title: 'Biết chắc hay phỏng đoán', ask: 'Xếp từng viên sỏi.', groups: ['Biết chắc', 'Phỏng đoán'], items: [{ t: 'Có máu hai lần trong một tháng', g: 0 }, { t: 'Chắc là do máy lạnh', g: 1 }, { t: 'Minh vừa ốm dậy', g: 0 }, { t: 'Chắc là bệnh nặng', g: 1 }, { t: 'Chưa ai soi vào tận nơi', g: 0 }], why: 'Trấn an vội và hoảng sợ vội đều là phỏng đoán. Khám mới biến nó thành điều biết chắc.' },
      night: { seed: 302, energy: 175, shifts: [{ units: N, waves: [w(14, 'bui', 10, 4), w(60, 'danh', 5, 8)] }, { units: N, waves: [w(12, 'kho', 10, 3), w(48, 'danh', 8, 6), w(70, 'bui', 12, 3)] }] },
      outro: ['Có những bóng mờ đi giữa đám bụi, mặc áo của trạm. Lính gác không bắn.', 'Chỉ khi Tư Nhớ giơ đèn lên, họ mới thấy: đó không phải đồng đội.']
    },
    {
      title: 'Áo của trạm',
      intro: ['An cầm chiếc áo nhặt được sau trận đánh. Đúng màu, đúng đường may. Trên ngực, chỗ thêu tên, chỉ còn vết chỉ rút.', 'Lông: Người nhà mình à?', 'Bà Niêm: Từng là người nhà mình.'],
      scenes: [{ who: 'Lông', text: ['Tôi đánh bụi, đánh virus, chưa bao giờ phải nghĩ. Giờ tôi phải nghĩ.', 'Anh có sợ không?'], opts: [
        { t: 'Có. Tôi cũng sợ', fx: { tin: 8, nhanso: 1 }, say: 'Lông: May quá. Tôi tưởng có mỗi mình tôi.' },
        { t: 'Sợ thì để tôi sợ, anh cứ quét', fx: { tin: 2, mo: 3 }, say: 'Lông: Nghe oai đấy. Nhưng mặt anh trắng bệch kìa.' }] }],
      puzzle: { type: 'order', title: 'Một tế bào đi lạc', ask: 'Ung thư thường bắt đầu thế nào? Xếp theo thứ tự.', items: ['Một tế bào bình thường bị lỗi trong gen', 'Lỗi không được sửa, và tích thêm lỗi khác', 'Tế bào quên cách dừng phân chia', 'Nó tránh được đội tuần tra', 'Một khối nhỏ hình thành'], why: 'Quá trình này thường mất nhiều năm, và không phải do ai có lỗi.' },
      night: { seed: 303, energy: 175, shifts: [{ units: N, waves: [w(14, 'virus', 10, 5), w(65, 'danh', 7, 6)] }, { units: N, waves: [w(12, 'danh', 9, 6), w(66, 'khuan', 9, 4)] }] },
      outro: ['An treo chiếc áo lên móc cũ của ông Khang.', 'Không ai bảo gỡ xuống.']
    },
    {
      title: 'Phúc cũng bị',
      intro: ['Trạm dừng xe Quảng Ngãi. Minh ngồi uống trà đá với Phúc, bạn lái cùng hãng.', 'Phúc: Dạo này tôi khạc ra máu ông ạ. Sáng nào cũng có tí.', 'Minh đặt ly xuống. Anh suýt nói: tôi cũng vậy.'],
      scenes: [{ who: 'An', text: ['An có thể đẩy lên một tín hiệu, ngay lúc này.'], opts: [
        { t: 'Một cơn ho, để câu chuyện không trôi qua', fx: { nha: 3, tin: 4, kephuc: 1 }, say: 'Phúc: Ông cũng ho kìa. Hay hôm nào hai thằng đi khám chung? Minh cười, không đáp. Nhưng anh nhớ câu đó.' },
        { t: 'Để anh tự chọn lúc nói', fx: { mo: 3 }, say: 'Minh: Ừ, ông đi khám đi. Phúc: Còn ông? Minh: Tôi thì có gì đâu.' }] }],
      puzzle: { type: 'pick', title: 'Lời nói với bạn', ask: 'Khi bạn kể có triệu chứng lạ, câu nào giúp được bạn?', items: [{ t: 'Đi khám đi, tôi đi cùng', ok: 1 }, { t: 'Ông bị lâu chưa, có hay lặp lại không?', ok: 1 }, { t: 'Chết rồi, ung thư đấy!', ok: 0 }, { t: 'Kệ đi, ai chẳng bị', ok: 0 }], why: 'Không dọa, không gạt đi. Hỏi han và đi cùng là đủ.' },
      night: { seed: 304, energy: 175, shifts: [{ units: N, mods: { dry: 0.8 }, waves: [w(14, 'bui', 16, 3), w(65, 'danh', 7, 5)] }, { units: N, mods: { dry: 0.8 }, waves: [w(12, 'kho', 14, 3), w(55, 'danh', 9, 5), w(75, 'phan', 12, 3)] }] },
      outro: ['Xe lại chạy. Radio hát một bài cũ. Minh tắt đi giữa chừng.']
    },
    {
      title: 'Vách đông',
      intro: ['Cả đội đứng trước vách đông. Tiếng gõ giờ nghe rõ từng nhịp.', 'Bà Niêm: Gõ ba, nghỉ, gõ ba. Hiệu lệnh đổi ca của trạm đấy.', 'An: Ai lại đổi ca trong vách?'],
      scenes: [{ who: 'Bà Niêm', text: ['Phá vách thì biết. Nhưng phá là chảy máu, mà ta thì không có mắt nhìn xuyên.'], opts: [
        { t: 'Không phá. Phải có người soi từ ngoài vào', fx: { mo: 6, chosoi: 1 }, say: 'Tư Nhớ: Chỉ người bên ngoài mới có ống soi. Ta phải làm sao cho Minh chịu đi.' },
        { t: 'Gõ trả lời xem sao', fx: { tin: 5, gotraloi: 1 }, say: 'An gõ ba nhịp. Bên kia lặng đi. Rồi rất khẽ, một nhịp duy nhất đáp lại.' }] }],
      puzzle: { type: 'pick', title: 'Dấu hiệu cần khám sớm', ask: 'Đi kèm máu mũi, dấu hiệu nào nên đi khám trong vài ngày?', items: [{ t: 'Ù tai hoặc nghe kém một bên', ok: 1 }, { t: 'Nổi hạch ở cổ', ok: 1 }, { t: 'Nghẹt mũi một bên kéo dài', ok: 1 }, { t: 'Nhìn đôi, tê mặt', ok: 1 }, { t: 'Buồn ngủ sau bữa trưa', ok: 0 }], why: 'Có dấu hiệu này chưa chắc là ung thư, và chưa có cũng chưa loại trừ được. Cả hai đều cần bác sĩ.' },
      night: { seed: 305, energy: 200, shifts: [{ units: N, waves: [w(16, 'khuan', 9, 5), w(68, 'danh', 8, 5)] }, { units: N, waves: [w(12, 'nam', 6, 7), w(50, 'danh', 10, 5), w(80, 'kho', 14, 2.4)] }] },
      outro: ['Sáng hôm sau, Minh nghe tai trái cứ như có nước. Anh lắc đầu mấy cái, rồi thôi.']
    },
    {
      title: 'Trang bị xé',
      intro: ['Tư Nhớ tìm thấy trang cuối của sổ trực. Nó chưa từng bị kẻ lạ xé. Nó được gấp cẩn thận, giấu trong tập hồ sơ mang tên Minh.', 'Bà Niêm: Vậy là chính ông ấy xé.'],
      scenes: [{ who: 'Bà Niêm', text: ['Tôi giận ông ấy suốt bấy lâu vì tưởng ông ấy bỏ trạm. Giờ tôi không biết phải giận ai.'], opts: [
        { t: 'Ông ấy sợ, bà ạ. Như Minh bây giờ', fx: { tin: 7, hieukhang: 1 }, say: 'Bà Niêm lau tay vào tạp dề, lau mãi, dù tay đã sạch.' },
        { t: 'Mình sẽ tìm ra ông ấy', fx: { tin: 4, nha: 2 }, say: 'Bà Niêm: Tìm ra thì để tôi mắng trước. Rồi ai làm gì thì làm.' }] }],
      puzzle: { type: 'order', title: 'Từ nghi ngờ đến câu trả lời', ask: 'Xếp các bước đi khám khi bị máu mũi lặp lại.', items: ['Ghi lại bị khi nào, bao nhiêu, bên nào', 'Khám tai mũi họng', 'Nội soi mũi và vòm họng', 'Sinh thiết nếu thấy chỗ nghi ngờ', 'Nhận kết quả và bàn bước tiếp theo'], why: 'Nhiều người dừng ở bước nội soi vì không thấy gì đáng ngờ. Sinh thiết mới xác định được có ung thư hay không.' },
      night: { seed: 306, energy: 200, shifts: [{ units: N, waves: [w(14, 'virus', 12, 4), w(68, 'danh', 8, 5)] }, { units: N, mods: { dry: 0.8 }, waves: [w(12, 'kho', 14, 3), w(55, 'khuan', 10, 4)] }, { units: N, mods: { dry: 0.7 }, waves: [w(12, 'danh', 12, 4), w(65, 'nam', 7, 5), w(75, 'danh', 8, 3.5)] }] },
      page: 'Trang 3. Tôi xé trang này khỏi sổ trực để không ai phải lo. Viết xong câu đó tôi mới thấy nó vô lý. Người ta không bớt nguy hiểm vì không biết. Họ chỉ bớt thời gian.',
      outro: ['Ngoài kia, Minh mở điện thoại, gõ vào ô tìm kiếm: khạc ra máu là bệnh gì.', 'Màn hình sáng lên trên mặt anh, trong căn phòng tối, đến ba giờ sáng.']
    }
  ] });
})();
