# video-lite

## Đưa lên Cloudflare (không cần cài gì trên máy)
1. Đưa cả thư mục này lên một repo GitHub (giữ nguyên `src/` và `public/`).
2. Cloudflare Dashboard → Workers & Pages → Create → Import a repository → chọn repo → Deploy.
3. Worker → Settings → Variables and Secrets → thêm **Secret** tên `APP_KEY` (mật khẩu dài, tự đặt).
4. Mở địa chỉ *.workers.dev trên Windows hoặc iPhone (Safari).

## Dùng
Chọn video, chờ xong (giữ màn hình mở), gửi REPORT.md và frames_*.jpg cho AI.

## Giới hạn
- Link YouTube/TikTok không dùng được; chỉ link trực tiếp tới file cho phép tải từ web khác.
- Phát hiện cắt cảnh lấy mẫu 0,5 giây, chỉ là ước tính.
- Chưa phân tích nhạc nền và hiệu ứng chuyển động.
