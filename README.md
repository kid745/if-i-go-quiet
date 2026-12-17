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

Chọn **Chạy thử** trên Trang chủ, chọn thư mẫu rồi bấm **Bỏ lỡ lịch xác nhận**. Làm theo từng bước đến **Kết thúc** và mở **Giao dịch** để xem kết quả. Bạn có thể xem từng tính năng ở **Khám phá** rồi bấm **Thử ngay**.

Trong **Tin riêng X**, bấm **+** để chọn ảnh, tệp hoặc Camera. **Gửi (↑)** thêm bong bóng nháp trên thiết bị. Chạm để sửa, nhấn giữ hoặc bấm **•••** để sắp xếp rồi chọn **Lưu nháp**. SMS hiển thị số đoạn và chỉ nhận chữ.

Trong **Tài khoản → Tạm dừng tất cả**, bạn có thể loại mọi lời nhắn khỏi Chạy thử và bật lại sau. Lịch xác nhận vẫn chạy; đây chỉ là dữ liệu thử trên thiết bị.

Trong **Tài khoản → Dữ liệu trên thiết bị**, bạn có thể xuất bản sao lưu JSON, nhập để **thay thế** dữ liệu hiện tại, hoặc xóa toàn bộ. Bản sao lưu chứa cả tệp đính kèm nhưng **không mã hóa**; ai có tệp có thể đọc nội dung. Giới hạn nhập là 15 MB. Khi xóa, thư mẫu không tự xuất hiện lại.

- [Quy trình hoạt động và cách kiểm tra](docs/quy-trinh.md)
- [Lộ trình phát triển và ý tưởng Super VIP](docs/lo-trinh.md)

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
