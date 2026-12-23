(function () {
  const C = typeof module !== 'undefined' ? require('./campaign.js') : window.CAMP;
  const w = (at, kind, n, gap, lane) => ({ at, kind, n, gap, lane });
  const N = ['gac', 'niem', 'vay', 'long', 'nho'];
  C.chapter({ n: 5, title: 'Ống soi', days: [
    {
      title: 'Phòng chờ',
      intro: ['Phòng chờ có mười hai cái ghế và một cái quạt kêu cọt kẹt. Phúc nói liên tục. Minh không nói gì.', 'Điều dưỡng: Số bốn mươi mốt.', 'Đó là số của Phúc. Trong trạm, An nhìn bốn mươi mốt vết khắc.'],
      scenes: [{ who: 'An', text: ['Phúc đứng lên, chân run. Anh nhìn Minh.'], opts: [{ t: 'Gửi hơi ấm xuống bàn tay Minh', fx: { nha: 5, tin: 3 }, say: 'Minh vỗ vai Phúc: Vào đi, tôi ngồi đây.' }, { t: 'Giữ nhịp thở Minh cho đều', fx: { mo: 5 }, say: 'Hít bốn nhịp, thở sáu nhịp. Cái quạt bỗng bớt ồn.' }] }],
      puzzle: { type: 'pick', title: 'Nội soi mũi vòm là gì?', ask: 'Chọn những điều đúng.', items: [{ t: 'Ống mảnh có camera đi qua mũi', ok: 1 }, { t: 'Thường chỉ mất vài phút', ok: 1 }, { t: 'Có thể được xịt thuốc tê trước', ok: 1 }, { t: 'Luôn phải mổ mới soi được', ok: 0 }], why: 'Có thể hơi khó chịu, chảy nước mắt, nhưng thường không quá đau.' },
      night: { seed: 501, energy: 225, shifts: [{ units: N, mods: { hp: 1.2 }, waves: [w(14, 'bui', 18, 2.4), w(62, 'danh', 11, 4)] }, { units: N, mods: { hp: 1.2 }, waves: [w(12, 'virus', 16, 3), w(64, 'khuan', 12, 3.5)] }] },
      outro: ['Phúc bước ra, mắt đỏ hoe, rồi cười như mếu.', 'Phúc: Viêm xoang. Bác sĩ bảo viêm xoang, ông ơi.']
    },
    {
      title: 'Phần của Phúc',
      intro: ['Cùng một triệu chứng, cùng một buổi sáng. Phúc cầm đơn thuốc xịt, hẹn tái khám.', 'Bác sĩ: Phần lớn người đến đây vì chuyện này đều ra về như anh ấy. Nhưng tôi vẫn phải soi từng người.', 'Tới lượt Minh.'],
      scenes: [{ who: 'Lông', text: ['Phúc lành thì chắc ông Minh cũng lành, phải không anh An?'], opts: [{ t: 'Rất có thể. Soi rồi mới biết', fx: { tin: 6 }, say: 'Lông: Anh nói thật nghe khó chịu, mà yên tâm hơn nói dối.' }, { t: 'Tôi mong vậy lắm', fx: { tin: 3, nha: 3 }, say: 'Cả trạm cùng mong. Mong thì không có gì sai.' }] }],
      puzzle: { type: 'sort', title: 'Hiểu cho đúng', ask: 'Câu nào đúng, câu nào sai?', groups: ['Đúng', 'Sai'], items: [{ t: 'Phần lớn máu mũi lặp lại là lành tính', g: 0 }, { t: 'Bạn mình lành thì mình khỏi cần khám', g: 1 }, { t: 'Nội soi giúp nhìn tận nơi', g: 0 }, { t: 'Đi khám là tự rước bệnh vào người', g: 1 }], why: 'Khám không tạo ra bệnh. Nó chỉ cho biết điều vốn đã có hoặc không có.' },
      mini: { type: 'scope', title: 'Lái ống soi', ask: 'An dẫn đường cho ống soi từ trong trạm. Đi nhẹ, soi đủ ba điểm.', seed: 1, w: 0.17, v: 0.42, len: 9, spots: [{ x: 2.4 }, { x: 5 }, { x: 7.6 }], why: ['Ánh sáng trắng tràn vào trạm. Lần đầu tiên mọi người thấy rõ mặt nhau.', 'Ống soi dừng lại trước vách đông. Rất lâu.', 'Bác sĩ: Chỗ này tôi muốn lấy một mẫu nhỏ để xét nghiệm.'] },
      night: { seed: 502, energy: 225, shifts: [{ units: N, mods: { hp: 1.2 }, waves: [w(14, 'kho', 16, 2.6), w(60, 'danh', 12, 4)] }, { units: N, mods: { hp: 1.25 }, waves: [w(12, 'danh', 12, 4), w(62, 'nam', 9, 4.5)] }] },
      outro: ['Minh gật đầu. Tay anh tìm tay Hạnh, và lần này không cần ai gửi tín hiệu.']
    },
    {
      title: 'Một mẩu bằng hạt gạo',
      intro: ['Chiếc kẹp nhỏ gắp đi một mẩu vách bằng hạt gạo.', 'Bà Niêm: Nhẹ tay thế là khéo. Để tôi cầm máu.', 'Bác sĩ: Có thể rỉ ít máu một hai hôm. Chảy nhiều thì quay lại ngay.'],
      scenes: [{ who: 'Bà Niêm', text: ['Chỗ vừa gắp, tôi nhìn qua được bên kia. Có người đứng trong đó, cậu An ạ. Nhiều người. Mặt giống nhau.'], opts: [{ t: 'Có thấy ông Khang không?', fx: { tin: 5 }, say: 'Bà Niêm: Có một chiếc mũ trạm trưởng treo trên tường. Chỉ có mũ thôi.' }, { t: 'Vá lại đã, đừng nhìn nữa', fx: { mo: 6 }, say: 'Bà khép vết rách bằng bốn mũi chỉ, và không ngoái lại.' }] }],
      puzzle: { type: 'order', title: 'Hành trình mẫu mô', ask: 'Mẫu sinh thiết đi đâu? Xếp theo thứ tự.', items: ['Lấy mẫu nhỏ khi nội soi', 'Ngâm vào dung dịch giữ mẫu', 'Cắt thành lát rất mỏng và nhuộm', 'Bác sĩ giải phẫu bệnh xem dưới kính', 'Trả kết quả'], why: 'Vì có nhiều bước nên kết quả thường mất vài ngày hoặc hơn.' },
      night: { seed: 503, energy: 225, shifts: [{ units: N, mods: { hp: 1.25 }, waves: [w(14, 'khuan', 12, 4), w(66, 'bui', 18, 2.2)] }, { units: N, mods: { hp: 1.25, dry: 0.8 }, waves: [w(12, 'danh', 13, 4), w(68, 'kho', 18, 2.2)] }] },
      outro: ['Lọ mẫu nhỏ được dán nhãn, đi vào một hành lang dài.']
    },
    {
      title: 'Về nhà',
      intro: ['Bữa tối có canh chua. Không ai nói về bệnh viện cho đến khi ăn xong.', 'Thư: Bao giờ có kết quả ạ?', 'Minh: Khoảng một tuần.', 'Thư: Bảy ngày. Con đếm được.'],
      scenes: [{ who: 'An', text: ['Minh đang nghĩ có nên gọi cho hãng xin nghỉ không.'], opts: [{ t: 'Gửi cơn mệt để anh chịu nghỉ', fx: { mo: 6 }, say: 'Trưởng đội xe: Cứ nghỉ đi. Hàng thì lúc nào chẳng có.' }, { t: 'Gửi cảm giác muốn ở cạnh nhà', fx: { nha: 7 }, say: 'Cả nhà xem hết một bộ phim dở, và cười đúng những chỗ không buồn cười.' }] }],
      puzzle: { type: 'pick', title: 'Sau sinh thiết', ask: 'Việc gì nên làm sau khi sinh thiết vòm họng?', items: [{ t: 'Làm theo dặn dò của bác sĩ', ok: 1 }, { t: 'Tránh xì mũi mạnh', ok: 1 }, { t: 'Quay lại ngay nếu máu chảy nhiều', ok: 1 }, { t: 'Tự uống aspirin cho đỡ đau', ok: 0 }], why: 'Aspirin có thể làm chảy máu lâu hơn. Cần giảm đau thì hỏi bác sĩ loại phù hợp.' },
      night: { seed: 504, energy: 225, shifts: [{ units: N, mods: { hp: 1.25 }, waves: [w(14, 'virus', 16, 3), w(66, 'danh', 12, 3.8)] }, { units: N, mods: { hp: 1.25 }, waves: [w(12, 'phan', 18, 2.4), w(58, 'khuan', 13, 3.4)] }] },
      outro: ['Thư vẽ bảy ô vuông lên giấy, dán ở tủ lạnh. Tô kín ô đầu tiên.']
    },
    {
      title: 'Bên kia khe hở',
      intro: ['Vết khâu của bà Niêm rung lên. Một mẩu giấy được đẩy qua khe.', 'Nét chữ run, nhưng ai cũng nhận ra: chữ ông Khang.', 'Trên giấy có đúng bốn chữ: Đừng tắt đèn soi.'],
      scenes: [{ who: 'Tư Nhớ', text: ['Ông ấy còn sống trong đó. Hoặc có kẻ biết bắt chước chữ ông ấy.'], opts: [{ t: 'Giữ đèn sáng, trả lời ông ấy', fx: { tin: 7, tinkhang: 1 }, say: 'An viết: Chúng tôi còn ở đây. Mẩu giấy trượt qua khe và biến mất.' }, { t: 'Giữ đèn sáng, nhưng đừng trả lời', fx: { mo: 5, tinkhang: 0 }, say: 'Tư Nhớ: Cẩn thận không phải là lạnh lùng. Tôi sẽ canh cái đèn.' }] }],
      puzzle: { type: 'sort', title: 'Bạn hay kẻ trà trộn', ask: 'Tế bào nào đang làm đúng, tế bào nào đã lạc?', groups: ['Bình thường', 'Đã lạc'], items: [{ t: 'Dừng phân chia khi đã đủ chỗ', g: 0 }, { t: 'Phớt lờ hiệu lệnh dừng', g: 1 }, { t: 'Tự hủy khi hỏng nặng', g: 0 }, { t: 'Gọi mạch máu tới nuôi riêng mình', g: 1 }], why: 'Tế bào ung thư không phải kẻ lạ từ ngoài vào. Nó là tế bào của mình đã mất kiểm soát.' },
      night: { seed: 505, energy: 225, shifts: [{ units: N, mods: { hp: 1.25 }, waves: [w(14, 'danh', 14, 3.8), w(70, 'nam', 9, 4)] }, { units: N, mods: { hp: 1.3 }, waves: [w(12, 'danh', 16, 3.4), w(70, 'khuan', 12, 3)] }] },
      outro: ['Sáng ra, ngọn đèn vẫn cháy. Dưới chân đèn có thêm một vết khắc mới.']
    },
    {
      title: 'Ô thứ bảy',
      intro: ['Sáu ô đã tô kín. Điện thoại của Minh đặt giữa bàn, không ai dám chạm.', 'Đêm nay vách đông mở ra một khe bằng bàn tay.', 'Lông: Chúng ra đấy. Đông lắm.'],
      scenes: [{ who: 'An', text: ['Không biết ngày mai thế nào. Chỉ biết đêm nay phải đứng ở đâu.'], opts: [{ t: 'Đứng giữa mọi người', fx: { tin: 8 }, say: 'Lông đứng bên trái, bà Niêm bên phải. Không ai đứng một mình ngoài chốt.' }, { t: 'Đứng cạnh ô kính, trông chừng Minh', fx: { nha: 6, mo: 2 }, say: 'Ngoài kia, Hạnh và Minh cũng thức. Hai bên ô kính, cùng một đêm.' }] }],
      puzzle: { type: 'pick', title: 'Trong lúc chờ', ask: 'Điều gì giúp được trong những ngày chờ kết quả?', items: [{ t: 'Ở cạnh người thân', ok: 1 }, { t: 'Viết sẵn câu hỏi cho bác sĩ', ok: 1 }, { t: 'Vận động nhẹ, ăn ngủ đều', ok: 1 }, { t: 'Tra mạng tới sáng', ok: 0 }, { t: 'Tự trách mình', ok: 0 }], why: 'Chờ đợi rất khó. Nếu lo đến mức không ăn ngủ được, hãy nói với bác sĩ.' },
      night: { seed: 506, energy: 250, shifts: [{ units: N, mods: { hp: 1.25 }, waves: [w(14, 'kho', 18, 2.4), w(62, 'danh', 13, 3.6)] }, { units: N, mods: { hp: 1.3 }, waves: [w(12, 'khuan', 13, 3.4), w(60, 'danh', 15, 3.2)] }, { units: N, mods: { hp: 1.3 }, waves: [w(12, 'nam', 9, 4), w(50, 'danh', 20, 2.6)] }] },
      page: 'Trang 5. Đêm 41. Tôi vào trong đó đây. Không phải để làm anh hùng. Tôi vào để đánh dấu chỗ của nó, để khi có ánh sáng tới, người ta biết phải nhìn vào đâu.',
      outro: ['Chín giờ sáng, điện thoại reo.', 'Bác sĩ: Anh Minh, mời anh và gia đình tới gặp tôi. Mình nói chuyện trực tiếp nhé.']
    }
  ] });
})();
