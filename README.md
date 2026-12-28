# Mốc Chương

Soạn mốc chương cho video ngoại tuyến. Dải màu biểu diễn thời lượng và cho phép chọn nhanh dòng cần sửa.

**[Tải bản một tệp HTML](https://github.com/soisangnew/moc-chuong/releases/latest/download/Moc-Chuong.html)** hoặc mở `index.html` trong thư mục mã nguồn. Không cần tài khoản. Mọi dữ liệu được xử lý trong trình duyệt.

## Bắt đầu

Đặt thời lượng video, ví dụ 10:00, rồi dán các mốc tăng dần.

```
00:00 Mở đầu
00:35 Chợ sớm
04:05.500 Chuyến tàu
08:10 Kết
```

Dịch mốc bằng số giây âm hoặc dương, ví dụ -0.5. Mốc bắt đầu bằng 0 và thời lượng video được giữ cố định.

- Văn bản thuần làm tròn xuống giây cho phần mô tả. Mốc trùng giây sẽ hiện cảnh báo.
- WebVTT giữ mili giây. Kết thúc mỗi chương là mốc kế tiếp hoặc cuối video.
- FFmetadata dùng đơn vị 1/1000 giây. Đây là tệp dữ liệu chương, công cụ không sửa video gốc.

## Phát triển

Node.js 20 trở lên, không có gói phụ thuộc. Chạy `node --test` và `node build.js` để tạo `dist/Moc-Chuong.html`. Mời gửi ví dụ nhỏ về dữ liệu đầu vào và kết quả mong đợi khi báo lỗi. Tránh đưa thông tin riêng tư vào ví dụ.

GitHub Actions kiểm thử trên nhánh main và chỉ phát hành khi có số phiên bản chưa công bố. Giấy phép MIT.
