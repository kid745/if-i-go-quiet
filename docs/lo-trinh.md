# Lộ trình đề xuất

Bản hiện tại hỗ trợ soạn, lưu cục bộ và mô phỏng. Các bước dưới đây chưa triển khai.

1. **Kiểm tra trải nghiệm.** Cho người dùng thử bằng dữ liệu giả. Kiểm tra họ có hiểu lúc nào thư bị giữ lại và cách dừng quy trình hay không.
2. **Bảo vệ dữ liệu.** Thiết kế đăng nhập, mã hóa, quản lý khóa và khôi phục dữ liệu. Kiểm chứng ai đọc được nội dung ở từng giai đoạn trước khi đưa ra cam kết riêng tư.
3. **Thử lịch trên máy chủ.** Mô phỏng nhắc lại, hai người xác minh độc lập và thời gian chờ. Kiểm tra hủy gửi khi người dùng quay lại, mất mạng và tránh gửi trùng.
4. **Đánh giá từng kênh.** Xác minh quyền gửi, sự đồng ý của người nhận, giới hạn tệp và chi phí của email, SMS và X. Làm rõ với X việc ủy quyền khi chủ tài khoản qua đời. Chưa bật gửi thật hoặc dùng API trả phí khi chưa được phê duyệt.

## Super VIP — Hẹn theo sự kiện

Để dành khi có kinh phí. Một người cha có thể viết thư cho con gái và nhờ đọc trong lễ cưới dù chưa biết ngày cưới, hoặc vào một sinh nhật cụ thể nếu ông không còn ở đó.

Trước khi phát triển, cần xác định người xác nhận sự kiện, cách đổi hoặc hủy lời nhắn, chi phí lưu giữ lâu dài và cách xin phép người nhận trước khi đọc công khai.
