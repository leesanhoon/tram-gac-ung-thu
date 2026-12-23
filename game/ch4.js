(function () {
  const C = typeof module !== 'undefined' ? require('./campaign.js') : window.CAMP;
  const w = (at, kind, n, gap, lane) => ({ at, kind, n, gap, lane });
  const N = ['gac', 'niem', 'vay', 'long', 'nho'];
  C.chapter({ n: 4, title: 'Người lảng tránh', days: [
    {
      title: 'Ba giờ sáng',
      intro: ['Bốn mươi hai trang mở cùng lúc. Trang nào cũng dẫn Minh tới chữ ấy.', 'Minh đọc đến khi chữ nhòe đi. Anh không thấy dòng ghi rằng phần lớn trường hợp là lành tính. Nó nằm cuối trang.', 'Trong trạm, đèn chớp loạn. Lông: Ở trên gửi xuống toàn báo động đỏ, mà có ai đánh mình đâu!'],
      scenes: [{ who: 'Tư Nhớ', text: ['Nỗi sợ của Minh tràn xuống đây rồi. Ta nên làm gì với nó?'], opts: [{ t: 'Nghe nó, rồi gọi tên nó ra', fx: { tin: 6 }, say: 'Tư Nhớ ghi vào sổ: Sợ. Viết ra rồi, chữ ấy chỉ còn dài bằng một đốt tay.' }, { t: 'Đưa anh vào giấc ngủ', fx: { mo: 5 }, say: 'Điện thoại rơi xuống nệm. Ba tiếng ngủ, ít, nhưng là ngủ thật.' }] }],
      puzzle: { type: 'sort', title: 'Lọc thông tin', ask: 'Nguồn nào đáng tin hơn khi tìm về sức khỏe?', groups: ['Đáng tin hơn', 'Nên nghi ngờ'], items: [{ t: 'Trang của bệnh viện lớn', g: 0 }, { t: 'Bài bán thuốc cam kết khỏi 100%', g: 1 }, { t: 'Bác sĩ đã khám cho mình', g: 0 }, { t: 'Bình luận: người quen tôi bị y vậy', g: 1 }], why: 'Mạng không khám được cho ai. Đọc để biết nên hỏi gì, rồi mang câu hỏi đi khám.' },
      mini: { type: 'signal', title: 'Tín hiệu đầu tiên', ask: 'Khiến Minh để tâm, nhưng đừng làm anh hoảng.', max: 3, chu: 7, so: 3, items: [{ t: 'Vệt máu nhỏ buổi sáng', chu: 5, so: 4 }, { t: 'Cảm giác khô rát', chu: 3, so: 1 }, { t: 'Tim đập dồn', chu: 4, so: 5 }, { t: 'Nhớ lời Phúc rủ đi khám', chu: 3, so: 0 }, { t: 'Một hơi thở sâu', chu: 1, so: -2 }], why: ['Minh ngồi dậy, uống nước, viết lên mặt sau tờ lịch: hỏi Phúc chỗ khám.'] },
      night: { seed: 401, energy: 200, shifts: [{ units: N, mods: { hp: 1.1 }, waves: [w(14, 'virus', 12, 4), w(66, 'danh', 8, 5)] }, { units: N, mods: { hp: 1.1 }, waves: [w(12, 'phan', 14, 3), w(58, 'danh', 12, 4)] }] },
      outro: ['Tờ lịch nằm trên bàn cả ngày. Tối đến, Minh lật nó lại, úp mặt chữ xuống.']
    },
    {
      title: 'Bận lắm',
      intro: ['Minh nhận liền ba chuyến. Người ta không thấy sợ khi đang bận.', 'Hạnh: Anh vừa ốm dậy mà.', 'Minh: Cuối năm nhiều hàng, nghỉ sao được.'],
      scenes: [{ who: 'Bà Niêm', text: ['Ông Khang cũng thế. Dạo cuối ông ấy trực thay cho cả trạm. Ai cũng khen.'], opts: [{ t: 'Khen là sai ạ?', fx: { tin: 4 }, say: 'Bà Niêm: Không sai. Chỉ là chẳng ai hỏi ông ấy chạy trốn cái gì.' }, { t: 'Vậy cháu sẽ nghỉ đúng ca', fx: { mo: 5 }, say: 'Bà Niêm: Giỏi. Nghỉ cũng là giữ trạm.' }] }],
      puzzle: { type: 'pick', title: 'Lý do trì hoãn', ask: 'Câu nào là cách nỗi sợ hay nói?', items: [{ t: 'Để hết mùa hàng rồi tính', ok: 1 }, { t: 'Không đau thì chắc không sao', ok: 1 }, { t: 'Khám ra bệnh thì còn khổ hơn', ok: 1 }, { t: 'Thứ năm tôi trống, để tôi đặt lịch', ok: 0 }], why: 'Ung thư giai đoạn sớm thường không đau. Không đau chưa đủ để yên tâm.' },
      night: { seed: 402, energy: 200, shifts: [{ units: N, mods: { dry: 0.9, hp: 1.1 }, waves: [w(14, 'kho', 16, 3), w(66, 'danh', 9, 4.5)] }, { units: N, mods: { dry: 0.9, hp: 1.1 }, waves: [w(12, 'bui', 16, 2.5), w(55, 'khuan', 12, 4)] }] },
      outro: ['Chuyến thứ ba, Minh ngủ gật ở trạm nghỉ, đầu tựa vô lăng. Trong mơ có ai đó gõ cửa, ba nhịp.']
    },
    {
      title: 'Thư đếm',
      intro: ['Thư có thói quen đếm. Đếm bậc thang, đếm hắt hơi. Dạo này con đếm khăn giấy trong thùng rác.', 'Thư: Ba, sao khăn giấy có màu hồng?', 'Minh: Ba lau tương ớt.'],
      scenes: [{ who: 'An', text: ['Con bé đứng yên ở cửa bếp. Minh quay lưng lại.'], opts: [{ t: 'Gửi một chỗ nghẹn trong cổ', fx: { nha: 7, thubiet: 1 }, say: 'Minh: Thư này. Ba nói dối đấy. Ba hơi lo. Con bé gật đầu: Con cũng vậy.' }, { t: 'Để anh có thêm thời gian', fx: { mo: 3, nha: -2 }, say: 'Thư không hỏi nữa. Con viết vào vở: ngày thứ chín.' }] }],
      puzzle: { type: 'pick', title: 'Nói với con', ask: 'Khi người lớn có chuyện lo về sức khỏe, nên nói với con thế nào?', items: [{ t: 'Nói thật, vừa sức con hiểu', ok: 1 }, { t: 'Cho con biết không phải lỗi của con', ok: 1 }, { t: 'Để con hỏi, chưa biết thì nói chưa biết', ok: 1 }, { t: 'Giấu tuyệt đối, coi như không có gì', ok: 0 }], why: 'Trẻ thường nhận ra có chuyện. Im lặng dễ làm con tưởng tượng điều tệ hơn.' },
      night: { seed: 403, energy: 200, shifts: [{ units: N, mods: { hp: 1.15 }, waves: [w(14, 'danh', 10, 5), w(70, 'bui', 16, 2.4)] }, { units: N, mods: { hp: 1.15 }, waves: [w(12, 'virus', 14, 3.5), w(65, 'danh', 11, 4)] }] },
      outro: ['Đêm ấy có hai ngọn đèn cùng sáng muộn, cách nhau một bức tường.']
    },
    {
      title: 'Thuốc của người quen',
      intro: ['Một người quen mách loại lá uống ba ngày là tan hết. Minh mua ba gói.', 'Lông: Cái gì đổ xuống thế này? Đắng, mà quân tôi trượt ngã hết!'],
      scenes: [{ who: 'Hạnh, ngoài ô kính', text: ['Anh uống gì đấy? Có ai khám cho anh chưa mà uống?'], opts: [{ t: 'Gửi vị đắng thật gắt', fx: { mo: 5, nha: 3 }, say: 'Minh đổ phần còn lại vào bồn rửa. Hạnh đứng cạnh, không nói thêm.' }, { t: 'Gửi cảm giác muốn kể hết', fx: { nha: 8, hanhbiet: 1 }, say: 'Minh: Anh khạc ra máu. Mấy lần rồi. Hạnh nắm tay anh, chặt đến đau.' }] }],
      puzzle: { type: 'sort', title: 'Tin được không?', ask: 'Xếp các lời khuyên.', groups: ['Hợp lý', 'Nguy hiểm'], items: [{ t: 'Kể cho bác sĩ mọi thứ đang uống', g: 0 }, { t: 'Uống lá thay cho đi khám', g: 1 }, { t: 'Rửa mũi bằng nước muối sinh lý', g: 0 }, { t: 'Đừng động dao kéo kẻo khối u lan ra', g: 1 }], why: 'Sinh thiết là cách xác định bệnh. Tránh nó vì lời đồn có thể làm lỡ thời gian điều trị.' },
      night: { seed: 404, energy: 200, shifts: [{ units: N, mods: { dry: 0.7, hp: 1.15 }, waves: [w(14, 'nam', 8, 6), w(66, 'kho', 16, 2.5)] }, { units: N, mods: { hp: 1.15 }, waves: [w(12, 'danh', 12, 4.5), w(68, 'khuan', 10, 3.5)] }] },
      outro: ['Gói lá cuối cùng nằm trong thùng rác, cạnh những tờ khăn giấy.']
    },
    {
      title: 'Quay xe',
      intro: ['Minh lái tới cổng bệnh viện. Đỗ xe. Tắt máy. Ngồi.', 'Bốn mươi phút sau, anh nổ máy và quay về.', 'Lông: Tới nơi rồi mà! Sao lại quay?', 'Bà Niêm: Vì tới nơi rồi.'],
      scenes: [{ who: 'Lông', text: ['Tôi bực quá. Mình đánh đêm đánh hôm, còn ông ấy thì bỏ chạy.'], opts: [{ t: 'Hôm nay ông ấy đã đi được tới cổng', fx: { tin: 7 }, say: 'Lông im một lúc. Lông: Ừ. Tuần trước còn chưa dám nhìn cái cổng.' }, { t: 'Tôi cũng bực. Rồi đánh tiếp thôi', fx: { tin: 3, mo: 3 }, say: 'Lông bật cười. Hai người ngồi mài giáo tới tối.' }] }],
      puzzle: { type: 'order', title: 'Chia nhỏ việc khó', ask: 'Xếp các bước nhỏ để đi khám được.', items: ['Nói với một người mình tin', 'Gọi điện đặt lịch', 'Viết sẵn triệu chứng và câu hỏi', 'Rủ người đi cùng', 'Bước vào phòng khám'], why: 'Việc đáng sợ chia nhỏ ra thì mỗi lần chỉ phải can đảm một chút.' },
      mini: { type: 'signal', title: 'Trước cổng bệnh viện', ask: 'Tín hiệu lần này phải mạnh hơn, mà vẫn giữ anh bình tĩnh.', max: 4, chu: 11, so: 3, items: [{ t: 'Nhớ quyển vở của Thư', chu: 4, so: 1 }, { t: 'Vệt máu buổi sáng', chu: 5, so: 4 }, { t: 'Bàn tay Hạnh', chu: 3, so: -2 }, { t: 'Ù tai trái', chu: 4, so: 3 }, { t: 'Nhớ trang web lúc ba giờ sáng', chu: 5, so: 6 }, { t: 'Một hơi thở sâu', chu: 1, so: -2 }], why: ['Minh tấp vào lề, bấm số của Phúc.', 'Minh: Ông bảo đi khám chung, còn tính không?'] },
      night: { seed: 405, energy: 200, shifts: [{ units: N, mods: { hp: 1.2 }, waves: [w(14, 'danh', 11, 4.5), w(68, 'virus', 12, 3)] }, { units: N, mods: { hp: 1.2 }, waves: [w(12, 'khuan', 12, 4), w(64, 'danh', 12, 3.5)] }] },
      outro: ['Phúc: Còn chứ! Thứ năm nhé. Tôi sợ đi một mình muốn chết.']
    },
    {
      title: 'Thứ tư',
      intro: ['Đêm trước ngày khám. Hạnh để sẵn áo sơ mi, sổ khám bệnh, và một quả quýt.', 'Trong trạm, tiếng gõ dồn dập. Vách đông phồng lên từng nhịp.', 'Tư Nhớ: Nó biết sắp có người soi tới.'],
      scenes: [{ who: 'An', text: ['Cả trạm nhìn An. Lần đầu tiên An hiểu vì sao ông Khang không ngủ được.'], opts: [{ t: 'Kể cho họ nghe mình đang sợ gì', fx: { tin: 8, ansochung: 1 }, say: 'Từng người một kể nỗi sợ của mình. Đến lượt Lông, hóa ra nó sợ bóng tối.' }, { t: 'Phân công từng người thật rõ', fx: { mo: 6 }, say: 'Ai cũng có một chỗ đứng. Có chỗ đứng thì tay bớt run.' }] }],
      puzzle: { type: 'pick', title: 'Mang gì đi khám?', ask: 'Chọn những thứ có ích.', items: [{ t: 'Ghi chú ngày nào có máu', ok: 1 }, { t: 'Danh sách thuốc đang dùng', ok: 1 }, { t: 'Câu hỏi viết sẵn', ok: 1 }, { t: 'Kết luận tự tra trên mạng', ok: 0 }], why: 'Ghi chú ngắn giúp bác sĩ nắm nhanh diễn biến, và giúp mình khỏi quên khi run.' },
      night: { seed: 406, energy: 225, shifts: [{ units: N, mods: { hp: 1.2 }, waves: [w(14, 'danh', 12, 4), w(66, 'kho', 16, 2.4)] }, { units: N, mods: { hp: 1.2, dry: 0.7 }, waves: [w(12, 'nam', 8, 5), w(54, 'danh', 12, 4)] }, { units: N, mods: { hp: 1.25, dry: 0.7 }, waves: [w(12, 'khuan', 12, 3.6), w(56, 'danh', 16, 3)] }] },
      page: 'Trang 4. Đêm 30. Tôi đã đi tới cửa phòng Tư Nhớ ba lần để nói. Ba lần quay về. Lần nào tôi cũng tự nhủ mai hãy nói. Hóa ra mai là chỗ người ta cất những điều mình sợ.',
      outro: ['Sáng thứ năm, trời trong. Minh bóc quả quýt, đưa Hạnh một nửa.', 'Minh: Đi thôi.']
    }
  ] });
})();
