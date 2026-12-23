(function () {
  const C = typeof module !== 'undefined' ? require('./campaign.js') : window.CAMP;
  const w = (at, kind, n, gap, lane) => ({ at, kind, n, gap, lane });
  C.chapter({ n: 1, title: 'Mùa khô', days: [
    {
      title: 'Lính mới',
      intro: ['Trạm Vòm Họng nằm ở chỗ sâu nhất sau mũi, nơi mọi luồng gió phải đi qua trước khi xuống phổi.', 'An nhận trạm vào một buổi sáng gió rít. Không ai ra đón. Trên bàn trạm trưởng, cốc nước đã khô từ lâu.',
        'Bà Niêm: Cậu là người thay ông Khang à? Trẻ quá.', 'An: Cháu đến nhận việc thôi. Ông Khang đi đâu rồi ạ?', 'Bà Niêm: Nếu tôi biết thì trạm đã chẳng cần cậu.'],
      scenes: [{ who: 'Bà Niêm', text: ['Vách trạm nứt ba chỗ. Người ta chạy máy lạnh suốt, gió vào đây khô như rang.', 'Cậu muốn xem vách trước, hay xem sổ trực trước?'], opts: [
        { t: 'Xem vách trước', fx: { mo: 3, xemvach: 1 }, say: 'Bà Niêm: Được. Người biết nhìn vách là người ở lại được lâu.' },
        { t: 'Xem sổ trực trước', fx: { tin: 3, xemso: 1 }, say: 'Bà Niêm: Trang cuối bị xé rồi. Tôi không xé. Cậu cứ ghi nhớ là tôi đã nói vậy.' }] }],
      puzzle: { type: 'sort', title: 'Dọn bàn trực', ask: 'Thứ nào làm vách khô thêm, thứ nào giúp vách ẩm lại?', groups: ['Khô thêm', 'Ẩm lại'],
        items: [{ t: 'Gió lạnh thổi thẳng vào mặt', g: 0 }, { t: 'Xịt nước muối sinh lý', g: 1 }, { t: 'Hít và khạc thật mạnh', g: 0 }, { t: 'Uống đủ nước', g: 1 }, { t: 'Để chế độ hút ẩm cả đêm', g: 0 }], why: 'Lớp nhầy ẩm giữ bụi lại và che cho vách. Khô quá thì vách dễ nứt.' },
      night: { seed: 101, energy: 125, shifts: [{ units: ['gac', 'niem'], waves: [w(14, 'bui', 7, 8), w(70, 'bui', 10, 4)] }, { units: ['gac', 'niem'], waves: [w(12, 'bui', 8, 6), w(60, 'bui', 14, 2.5)] }] },
      outro: ['Gần sáng gió mới lặng. Bà Niêm vá xong vết nứt cuối, ngồi bệt xuống sàn.', 'Bà Niêm: Mai cậu còn đến không?', 'An: Dạ còn.', 'Bà Niêm: Ừ. Ông Khang ngày đầu cũng nói gọn như thế.']
    },
    {
      title: 'Người ở bên ngoài',
      intro: ['Trạm có một ô kính mờ nhìn ra ngoài. Qua đó, An lần đầu thấy người mà mình đang canh giữ.', 'Anh tên Minh, bốn mươi sáu tuổi, lái xe tải đường dài. Cabin đóng kín, máy lạnh chạy từ Quy Nhơn ra tới Vinh.', 'Hạnh, qua điện thoại: Anh ăn gì chưa?', 'Minh: Rồi. Mà nghe giọng anh khàn không? Chắc tại máy lạnh.'],
      scenes: [{ who: 'Lông', text: ['Lông, đội trưởng đội quét dọn! Quân tôi đang nằm bẹp hết vì khô, nên tạm thời chỉ có mình tôi chào anh.', 'Anh định báo cho ông Minh biết trong này khô không?'], opts: [
        { t: 'Báo bằng một cơn khát', fx: { mo: 4 }, say: 'Ngoài kia, Minh với tay lấy chai nước, uống một hơi hết nửa.' },
        { t: 'Báo bằng một cái hắt hơi', fx: { tin: 2, nha: 2 }, say: 'Hạnh: Hắt hơi rồi kìa. Tối về em nấu cháo.' }] }],
      puzzle: { type: 'order', title: 'Đường đi của gió', ask: 'Xếp đường gió đi từ ngoài vào trong.', items: ['Lỗ mũi', 'Hốc mũi', 'Vòm họng', 'Họng', 'Khí quản', 'Phổi'], why: 'Vòm họng ở ngay sau mũi, phía trên họng. Soi gương há miệng không nhìn thấy được chỗ này.' },
      night: { seed: 102, energy: 125, shifts: [{ units: ['gac', 'niem'], waves: [w(14, 'bui', 8, 7), w(65, 'kho', 8, 5)] }, { units: ['gac', 'niem'], mods: { dry: 0.7 }, waves: [w(12, 'kho', 12, 5), w(75, 'bui', 14, 2.8)] }] },
      outro: ['Lông: Gió khô không đánh đau, nhưng nó rút nước của mình. Để ý vạch độ ẩm nhé, dưới ba mươi là vách nứt nhanh lắm.', 'Trên ô kính, đèn đường trôi qua đều đều. Minh vẫn đang lái.']
    },
    {
      title: 'Chốt chặn',
      intro: ['Xe dừng ở một bãi đất đỏ. Bụi theo mỗi lần mở cửa tràn vào.', 'Bà Niêm đẩy ra một khối nhầy to bằng cái tủ.', 'Bà Niêm: Xấu xí nhưng được việc. Đặt nó ra trước, để lính gác đứng sau mà bắn.'],
      scenes: [{ who: 'Bà Niêm', text: ['Nhiều người ghét chất nhầy. Họ quên mất nó đỡ đòn thay cho mình.', 'Hồi ông Khang còn ở đây, ông ấy hay đứng một mình ngoài chốt. Không gọi ai.'], opts: [
        { t: 'Sao bà không ra cùng ông ấy?', fx: { tin: 4, hoikhang: 1 }, say: 'Bà Niêm: Tôi có hỏi. Ông ấy bảo không có gì đâu. Tôi tin, vì tin thì dễ hơn.' },
        { t: 'Cháu sẽ gọi khi cần', fx: { tin: 5 }, say: 'Bà Niêm: Nhớ lấy câu đó. Tôi già nhưng chưa điếc.' }] }],
      puzzle: { type: 'pick', title: 'Cái gì cần chặn?', ask: 'Chọn mọi thứ lớp nhầy giúp giữ lại.', items: [{ t: 'Bụi đường', ok: 1 }, { t: 'Phấn hoa', ok: 1 }, { t: 'Một phần vi khuẩn và virus', ok: 1 }, { t: 'Không khí sạch', ok: 0 }, { t: 'Tiếng ồn', ok: 0 }], why: 'Lớp nhầy bắt bụi và mầm bệnh, rồi lông chuyển quét chúng đi.' },
      night: { seed: 103, energy: 125, shifts: [{ units: ['gac', 'niem', 'vay'], waves: [w(14, 'bui', 12, 5), w(80, 'bui', 16, 2.5)] }, { units: ['gac', 'niem', 'vay'], waves: [w(12, 'kho', 10, 4), w(55, 'bui', 10, 2, 2), w(85, 'bui', 16, 2)] }] },
      outro: ['Đợt cuối dồn cả vào hàng giữa. Khối nhầy mòn đi một nửa nhưng không vỡ.', 'An tìm thấy dưới chân chốt một vết khắc: K, và bốn mươi mốt gạch nhỏ.', 'Bà Niêm: Bốn mươi mốt đêm. Ông ấy đứng đây bốn mươi mốt đêm mà không nói với ai.']
    },
    {
      title: 'Mùa phấn hoa',
      intro: ['Minh được nghỉ hai ngày. Nhà mở toang cửa, ngoài ngõ cây đang trổ hoa.', 'Thư: Ba ơi, ba hắt hơi mười một cái liền. Con đếm.', 'Minh: Vậy là còn thiếu một cái cho đủ tá.'],
      scenes: [{ who: 'Lông', text: ['Phấn hoa không ác. Nó chỉ đi lạc. Vấn đề là cả trạm cứ thấy nó là rối lên.', 'Đánh hết hay giữ bình tĩnh đây anh An?'], opts: [
        { t: 'Giữ bình tĩnh, lọc từng đợt', fx: { mo: 5, binhtinh: 1 }, say: 'Lông: Nghe lời đó là quân tôi khỏe rồi. Báo động giả mệt hơn đánh thật.' },
        { t: 'Báo động toàn trạm', fx: { mo: -4, tin: 2 }, say: 'Cả trạm sưng đỏ lên. Ngoài kia Minh nghẹt mũi, nhưng không hạt phấn nào lọt.' }] }],
      puzzle: { type: 'sort', title: 'Thật hay báo động giả', ask: 'Trạm nên phản ứng thế nào?', groups: ['Quét đi là đủ', 'Cần đội gác'], items: [{ t: 'Phấn hoa', g: 0 }, { t: 'Virus đang nhân lên', g: 1 }, { t: 'Bụi nhà', g: 0 }, { t: 'Vi khuẩn xâm nhập vách', g: 1 }], why: 'Dị ứng là khi cơ thể phản ứng quá mạnh với thứ vốn vô hại.' },
      night: { seed: 104, energy: 125, shifts: [{ units: ['gac', 'niem', 'vay'], waves: [w(14, 'phan', 12, 5), w(80, 'phan', 16, 2.5)] }, { units: ['gac', 'niem', 'vay'], mods: { dry: 0.6 }, waves: [w(12, 'phan', 14, 4), w(70, 'kho', 14, 2.5)] }] },
      outro: ['Thư đặt một chậu nước nhỏ cạnh giường ba, vì đọc ở đâu đó rằng phòng đỡ khô.', 'Không ai chắc nó giúp được bao nhiêu. Nhưng đêm đó Minh ngủ ngon.']
    },
    {
      title: 'Góc tường mốc',
      intro: ['Phòng ngủ đóng kín đã lâu. Sau tủ áo, một mảng tường ngả xanh.', 'Lông: Khô thì nứt, mà ẩm quá thì cái thứ này mọc. Làm trạm khổ vậy đó.'],
      scenes: [{ who: 'Bà Niêm', text: ['Nấm mốc lì lắm, đánh nửa chừng nó lại lành. Phải dồn sức một chỗ.', 'Tối nay cậu ngủ một chút đi. Mắt đỏ hết rồi.'], opts: [
        { t: 'Nhờ bà trông giúp một canh', fx: { tin: 6, nhogiup: 1 }, say: 'Bà Niêm: Đấy. Có khó gì đâu. Giá mà ông Khang biết nói câu ấy.' },
        { t: 'Cháu chịu được', fx: { tin: -3, mo: 2 }, say: 'Bà Niêm nhìn An rất lâu, rồi quay đi vá vách.' }] }],
      puzzle: { type: 'pick', title: 'Phòng vừa đủ ẩm', ask: 'Chọn những việc nên làm trong phòng ngủ.', items: [{ t: 'Mở cửa cho thoáng mỗi ngày', ok: 1 }, { t: 'Giữ độ ẩm khoảng 40-60%', ok: 1 }, { t: 'Rửa lưới lọc máy lạnh', ok: 1 }, { t: 'Phun ẩm liên tục, càng ẩm càng tốt', ok: 0 }, { t: 'Che mảng mốc lại cho khuất', ok: 0 }], why: 'Quá khô hại niêm mạc, quá ẩm thì nấm mốc mọc.' },
      night: { seed: 105, energy: 150, shifts: [{ units: ['gac', 'niem', 'vay'], waves: [w(16, 'bui', 10, 5), w(70, 'nam', 5, 9)] }, { units: ['gac', 'niem', 'vay'], waves: [w(12, 'phan', 12, 4), w(60, 'nam', 7, 7), w(80, 'bui', 12, 3)] }] },
      outro: ['Sáng ra, Hạnh kéo tủ áo, thấy mảng mốc, xắn tay cọ hết cả buổi.', 'An nhìn qua ô kính và lần đầu nghĩ: ngoài kia cũng có người đang giữ trạm.']
    },
    {
      title: 'Tiếng gõ trong vách',
      intro: ['Đêm thứ sáu, An nghe tiếng gõ. Ba nhịp, nghỉ, rồi ba nhịp nữa. Nó vọng ra từ sau vách phía đông.', 'Lông: Chắc đường ống. Trạm cũ mà.', 'Bà Niêm không nói gì. Bà đang nhìn đúng chỗ An nhìn.'],
      scenes: [{ who: 'An', text: ['Sau tấm vách lỏng có một khe hẹp. Trong khe là một mẩu giấy gấp tư, chữ của ông Khang.', 'Ngoài cửa trạm, gió bắt đầu rít. Đợt lớn nhất mùa đang tới.'], opts: [
        { t: 'Đọc ngay, đọc to cho cả trạm nghe', fx: { tin: 6, doccung: 1 }, say: 'Không ai cười. Lông bỏ mũ xuống.' },
        { t: 'Cất đi, giữ trạm xong sẽ đọc', fx: { mo: 4, docsau: 1 }, say: 'An nhét mẩu giấy vào túi áo. Cả đêm nó cứ nằng nặng.' }] }],
      puzzle: { type: 'order', title: 'Mẩu giấy bị xé', ask: 'Ghép các dòng theo đúng thứ tự.', items: ['Đêm 1. Có tiếng gõ sau vách đông. Chắc là gió.', 'Đêm 9. Tiếng gõ đều hơn. Tôi chưa nói với ai.', 'Đêm 23. Tôi sợ nói ra thì nó thành thật.', 'Đêm 41. Ai đọc được dòng này, xin đừng chờ lâu như tôi.'], why: 'Im lặng không làm nỗi sợ nhỏ đi. Nói ra sớm thì còn nhiều cách.' },
      night: { seed: 106, energy: 150, shifts: [{ units: ['gac', 'niem', 'vay'], waves: [w(14, 'bui', 12, 5), w(80, 'kho', 14, 3)] }, { units: ['gac', 'niem', 'vay'], mods: { dry: 0.8 }, waves: [w(12, 'phan', 14, 4), w(72, 'nam', 6, 6)] }, { units: ['gac', 'niem', 'vay'], mods: { dry: 0.8 }, waves: [w(12, 'kho', 16, 3), w(65, 'bui', 20, 2), w(75, 'nam', 5, 6)] }] },
      page: 'Trang 1. Tôi viết những dòng này vì không dám nói. Nếu cậu là người thay tôi, hãy khác tôi ở đúng một điểm: khi nghe tiếng gõ, hãy gọi người khác cùng nghe.',
      outro: ['Gió tắt. Trạm còn đứng.', 'Rồi từ phía cửa mũi, một tiếng ho lạ vang lên. Không phải bụi, không phải gió.', 'Lông: Anh An. Có khách. Và nó đang tự nhân đôi.']
    }
  ] });
})();
