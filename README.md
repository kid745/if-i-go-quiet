# If I Go Quiet

Ứng dụng thử nghiệm giúp bạn soạn lời nhắn trước và xem chuyện gì xảy ra nếu bạn bỏ lỡ lịch xác nhận mình vẫn ổn.

**Chỉ dùng dữ liệu giả.** Thư và tệp được lưu trong trình duyệt, chưa mã hóa. Xóa dữ liệu trang có thể làm mất bản nháp. Ứng dụng chưa gửi email, SMS, tin riêng hay đăng bài thật lên X.

## Chạy trên máy

Cần Git, Python 3 và trình duyệt hiện đại. Không cần cài thư viện, tạo tài khoản hay mua API.

```sh
git clone https://github.com/kid745/if-i-go-quiet.git
cd if-i-go-quiet
python3 -m http.server 3000 --bind 127.0.0.1
```

Mở [ứng dụng](http://127.0.0.1:3000/) hoặc [trang thử giao diện](http://127.0.0.1:3000/mau/). Giữ cửa sổ lệnh mở khi dùng. Nhấn Ctrl+C để dừng.

## Thử trong một phút

Trang chủ có **SMS**, **Email**, **X** và **Xem thêm** (chỉ hiển thị). X có hai chế độ **Tin riêng** và **Đăng tin**. Nút cờ lưu mã quốc gia trên trình duyệt, giao diện vẫn dùng tiếng Việt.

Bấm **Tiếp** sau khi soạn. Bạn có thể chọn người xác nhận thay bằng số điện thoại, Gmail hoặc tên X và nhập OTP mô phỏng hiện trên màn hình. **Bỏ qua** lưu bản nháp không có người xác nhận. Không có mã thật nào được gửi.

Trong **Danh sách đã soạn**, chạm vào nội dung để sửa hoặc chọn **Chạy thử** cạnh bản nháp. Bấm **Tiếp** để giả lập việc bạn không ổn, hoặc **Bỏ qua** để hủy. Xem lịch nhắc và lịch sử chạy thử trong **Thông báo**.

Trong **Tin riêng X**, bấm **+** để chọn ảnh, tệp hoặc Camera. **Gửi (↑)** thêm bong bóng nháp trên thiết bị. Chạm để sửa, nhấn giữ hoặc bấm **•••** để sắp xếp rồi chọn **Tiếp** rồi xác minh hoặc chọn **Bỏ qua**. SMS hiển thị số đoạn và chỉ nhận chữ.

Trong **Tài khoản → Tạm dừng tất cả**, bạn có thể loại mọi lời nhắn khỏi Chạy thử và bật lại sau. Lịch xác nhận vẫn chạy; đây chỉ là dữ liệu thử trên thiết bị.

Trong **Tài khoản → Dữ liệu trên thiết bị**, bạn có thể xuất bản sao lưu JSON, nhập để **thay thế** dữ liệu hiện tại, hoặc xóa toàn bộ. Bản sao lưu chứa cả tệp đính kèm nhưng **không mã hóa**; ai có tệp có thể đọc nội dung. Giới hạn nhập là 15 MB. Khi xóa, thư mẫu không tự xuất hiện lại.

- [Quy trình hoạt động và cách kiểm tra](docs/quy-trinh.md)
- [Lộ trình phát triển và ý tưởng Super VIP](docs/lo-trinh.md)

## Tài khoản thử nghiệm

Mở **Tài khoản → Đăng ký** bằng email hoặc số điện thoại giả và mật khẩu thử từ 8 ký tự. Đăng nhập để mở **Bảng quản lý**. Phiên được giữ trên trình duyệt đến khi đăng xuất hoặc xóa dữ liệu. Dùng localhost hoặc HTTPS để WebCrypto hoạt động.

Khách và các tài khoản trên cùng trình duyệt dùng chung bản nháp. Đây chỉ là giao diện thử nghiệm. SHA-256 kèm salt không cung cấp bảo mật đăng nhập thực tế. Tệp sao lưu không chứa tài khoản, mật khẩu, salt, giá trị băm hay phiên. Xóa toàn bộ dữ liệu sẽ xóa cả tài khoản thử trên thiết bị.

Chạy `node tests/local-prototype.cjs` để kiểm tra định dạng tài khoản, giá trị băm và dữ liệu người xác nhận bằng Node.js 18 trở lên.

## Cấu trúc dự án

| Tệp | Vai trò |
|---|---|
| [index.html](index.html) | Giao diện, CSS, JavaScript và dữ liệu mẫu |
| [loop.webp](loop.webp) | Hình minh họa trên Trang chủ |
| [mau/index.html](mau/index.html) | Trang tham khảo giao diện |

## Hai công cụ nghiên cứu tùy chọn

Ứng dụng chạy độc lập. Hai kho dưới đây hỗ trợ nghiên cứu sản phẩm và được liên kết để tra cứu khi cần.

| Kho nguồn | Thư mục chứa SKILL.md | Công dụng |
|---|---|---|
| [highstat/product-opportunity](https://github.com/highstat/product-opportunity) | `.` | Tìm nhu cầu người dùng và cơ hội phát triển sản phẩm |
| [gabrieldejesusrodrigues/agent-skills](https://github.com/gabrieldejesusrodrigues/agent-skills) | `skills/startup-idea-validator` | Kiểm tra giả định về khách hàng và ý tưởng kinh doanh |

Nếu đã cài trong Codex, gọi `$product-opportunity` hoặc `$startup-idea-validator` kèm câu hỏi nghiên cứu. Chỉ dùng tình huống giả định, tránh đưa thư riêng vào câu hỏi.
