# Lộ trình đề xuất

Bản hiện tại hỗ trợ soạn, lưu cục bộ và mô phỏng. Các bước dưới đây chưa triển khai.

Đã thêm nút tạm dừng toàn bộ Chạy thử. Đây không phải cơ chế chặn gửi trên máy chủ vì bản thử chưa gửi thật.

Đã thêm sao lưu JSON cục bộ, nhập thay thế có kiểm tra và xóa dữ liệu trên trình duyệt. Bản sao lưu chưa mã hóa và giới hạn nhập 15 MB. Hai người xác minh trong Chạy thử vẫn chỉ là vai giả lập, không phải người độc lập.

Hội thoại X và SMS đã dùng bong bóng nháp. Nút **Gửi** thêm tin cục bộ, **+** mở tùy chọn đính kèm trên X, nhấn giữ hoặc bấm **•••** để quản lý tin. Các bản nháp cũ được chuyển theo thứ tự khi đọc. Cần thử Camera và bàn phím trên điện thoại thật.

Đã tách SMS, Email, Tin riêng X và Đăng tin X. Lựa chọn quốc gia được lưu cục bộ. OTP chỉ minh họa quy trình xác nhận thay. Kiểm thử tiếp trên máy thật với bàn phím số và trình đọc màn hình.

Bản mẫu đăng ký, đăng nhập và bảng quản lý chỉ chạy trên thiết bị. Tài khoản chia sẻ cùng kho dữ liệu khách. Chưa hỗ trợ cách ly dữ liệu, xác thực trên máy chủ hoặc lấy lại mật khẩu.

1. **Kiểm tra trải nghiệm.** Cho người dùng thử bằng dữ liệu giả. Kiểm tra họ có hiểu lúc nào thư bị giữ lại và cách dừng quy trình hay không.
2. **Bảo vệ dữ liệu.** Thiết kế xác thực trên máy chủ, mã hóa, quản lý khóa và khôi phục dữ liệu. Kiểm chứng ai đọc được nội dung ở từng giai đoạn trước khi đưa ra cam kết riêng tư.
3. **Thử lịch trên máy chủ.** Mô phỏng nhắc lại, hai người xác minh độc lập và thời gian chờ. Kiểm tra hủy gửi khi người dùng quay lại, mất mạng và tránh gửi trùng.
4. **Đánh giá từng kênh.** Xác minh quyền gửi, sự đồng ý của người nhận, giới hạn tệp và chi phí của email, SMS và X. Làm rõ với X việc ủy quyền khi chủ tài khoản qua đời. Chưa bật gửi thật hoặc dùng API trả phí khi chưa được phê duyệt.

## Super VIP — Hẹn theo sự kiện

Để dành khi có kinh phí. Một người cha có thể viết thư cho con gái và nhờ đọc trong lễ cưới dù chưa biết ngày cưới, hoặc vào một sinh nhật cụ thể nếu ông không còn ở đó.

Trước khi phát triển, cần xác định người xác nhận sự kiện, cách đổi hoặc hủy lời nhắn, chi phí lưu giữ lâu dài và cách xin phép người nhận trước khi đọc công khai.
