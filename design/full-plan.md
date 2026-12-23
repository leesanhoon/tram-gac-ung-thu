# Trạm Gác Ung Thư: bản thiết kế

Game web 2D, tiếng Việt, chơi bằng chuột hoặc chạm. 10 chương x 6 ngày = 60 ngày.
Mục tiêu 10-20 giờ. Thời lượng phải ĐO bằng tools/length.cjs, không tự nhận.

## Thông điệp
- Sợ là bình thường. Đi khám sớm cho mình cơ hội.
- Phần lớn người có triệu chứng giống Minh KHÔNG bị ung thư. Phúc, đồng nghiệp của Minh,
  có triệu chứng y hệt, đi khám và lành tính. Chương 5 phải nói rõ điều này.
- Không ai có lỗi vì mắc bệnh. Không nói "tinh thần tốt thì khỏi", không nói miễn dịch thay được điều trị.
- Không có kết thúc Minh qua đời. Không hù dọa, không hình máu me.
- Mở đầu và kết thúc đều ghi: game không thay thế khám bác sĩ.

## Nhân vật chính bên ngoài
Minh là nhân vật hư cấu: 46 tuổi, tài xế xe tải đường dài, vợ là Hạnh, con gái là Thư 15 tuổi.

## Nhân vật trong trạm
- An: lính gác mới, người chơi.
- Bà Niêm: thợ vá niêm mạc, thẳng tính, nhớ hết chuyện cũ.
- Lông: đội trưởng quét dọn (lông chuyển), nói nhanh, hay đùa.
- Tư Nhớ: thủ thư (tế bào nhớ), giữ hồ sơ các trận ốm.
- Trạm trưởng Khang: mất tích, để lại nhật ký.
- Vô Danh: tế bào từng của trạm, quên cách dừng lại. Kẻ địch, không phải quỷ dữ.

## Chương
1. Mùa khô: máy lạnh, niêm mạc nứt. Học thủ trạm và giữ độ ẩm.
2. Trận ốm: virus cảm. Thêm đội quét dọn, sốt là con dao hai lưỡi.
3. Vệt máu: Minh thấy máu. Thêm giải manh mối, trang nhật ký đầu.
4. Người lảng tránh: Minh tra mạng, trốn khám. Thêm gửi tín hiệu cho Minh.
5. Ống soi: Phúc lành tính. Minh nội soi, sinh thiết. Màn lái ống soi.
6. Tên của nó: chờ kết quả, giai đoạn sớm. Lần theo Vô Danh.
7. Nhật ký Khang: sự thật về trạm trưởng. Lập kế hoạch xạ, chữa răng trước.
8. Ba mươi lăm ngày, nửa đầu: màn chiếu tia, giữ mô lành.
9. Ba mươi lăm ngày, nửa sau: loét miệng, sụt cân, nhờ người khác giúp.
10. Bình minh: đánh giá sau khoảng 3 tháng, tái khám, sống tiếp.

## Vòng chơi một ngày
Sáng: cảnh truyện và lựa chọn. Ngày: chia công việc, đi các khu, giải một câu đố.
Đêm: thủ trạm thời gian thực, đặt đội gác, vá vách, dùng kỹ năng. Sau đó tổng kết và nâng cấp.
Mỗi ngày phải có ít nhất một điều chưa gặp: địch, luật, địa hình, câu đố hoặc bước ngoặt.

Đo ngày 23/12: một ca dài 2-3,5 phút, 60 đêm một ca chỉ được khoảng 3 giờ. Vì vậy mỗi đêm có
2-3 ca nối tiếp, giữ đội hình, mỗi ca đổi điều kiện (khô, sốt, chiếu tia). Vẫn phải đo lại cả game.

## Kết thúc
Bốn kết thúc theo Niềm tin, Mô lành và số trang nhật ký tìm được. Tất cả Minh đều sống;
khác nhau ở di chứng, quan hệ gia đình và việc An hiểu được Khang.

## Kỹ thuật
- Script thường, không module. sim.js không DOM để node chạy thử; ui.js/gfx.js lo hiển thị.
- Mỗi chương một file dữ liệu ch1.js..ch10.js. Tự lưu, ảnh chụp đầu mỗi ngày để chơi lại.
- Hướng dẫn hiện một lần, sau đó nằm trong menu.

## Kiểm trước khi giao
- Bot chơi trọn 60 ngày theo nhiều kiểu, tới đủ 4 kết thúc.
- Bot kém phải thua một số đêm; bot khá phải qua được mọi đêm.
- Chromium: chơi thật chương 1, nhảy tới từng cơ chế mới và cảnh kết, 0 lỗi trang.
- Ảnh 1920x1080 và điện thoại ngang; quét Impeccable.

## Số đo
Bot: khoảng 6,5 giờ cốt truyện ở tốc độ x1, thêm khoảng 3,9 giờ đêm khó. Ước tính, chưa có người chơi trọn.
