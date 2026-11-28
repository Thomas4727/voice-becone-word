# 🎙️ Ghi Bài Giảng – Chuyển giọng nói thành văn bản

Web nhỏ giúp ghi lại lời giảng viên thành văn bản **theo thời gian thực**, ngay trên trình duyệt.

## Tính năng
- Nhận dạng **tiếng Việt** (và tiếng Anh) liên tục, tự khởi động lại khi trình duyệt ngắt do im lặng.
- Chèn **mốc thời gian** `[00:12:30]` cho từng đoạn, dễ tra lại khi ôn bài.
- **Tự động lưu** vào trình duyệt; danh sách các buổi học đã lưu ở cột bên phải.
- Sửa trực tiếp văn bản sau khi ghi.
- Xuất file **.txt**, **Word (.doc)**, sao chép nhanh.
- **Ghi âm dự phòng** (.webm) để nghe lại những đoạn máy nhận sai.
- Giữ màn hình sáng khi đang ghi.
- **Hai bộ nhận dạng**: *Google* (nhanh, chữ hiện ngay, cần mạng) hoặc *Whisper* (chạy ngay trên máy bằng
  [transformers.js](https://github.com/huggingface/transformers.js), không cần dịch vụ Google; lần đầu tải mô hình
  ~80–250 MB, sau đó trình duyệt lưu lại; chữ hiện sau mỗi câu).
- Nguồn âm thanh: micro hoặc âm thanh của một tab (YouTube…); lọc tiếng ồn, bỏ qua tiếng nhỏ, thử micro, ô chẩn đoán.

## Cách dùng
1. Mở `index.html` bằng **Google Chrome** hoặc **Microsoft Edge** (cần Internet).
   Để micro hoạt động, trang phải chạy qua `https://` hoặc `localhost`. Cách dễ nhất là bật **GitHub Pages**
   cho repo này (Settings → Pages → Branch), hoặc chạy thử trên máy:
   ```bash
   python3 -m http.server 8000
   ```
   rồi mở http://localhost:8000
2. Nhập tên buổi học, chọn ngôn ngữ, bấm **Bắt đầu ghi** và cho phép dùng micro.
3. Bấm **Kết thúc** khi hết giờ, rồi tải file về.

## Lưu ý
- Web dùng Web Speech API của trình duyệt (Chrome gửi âm thanh tới máy chủ nhận dạng của Google), nên cần mạng ổn định.
- Safari/Firefox chưa hỗ trợ đầy đủ.
- Văn bản chỉ lưu trong trình duyệt của thiết bị đang dùng, nên hãy tải file về để lưu lâu dài.
