# Career Compass – bản chạy và chia sẻ qua server

## 1. Chạy thử trên máy tính
- Cài Node.js 20 trở lên.
- Mở Terminal/CMD tại thư mục này.
- Chạy `npm start`.
- Mở `http://localhost:3000` trên trình duyệt.
- Kiểm tra server tại `http://localhost:3000/health`.

## 2. Chạy trên OneCompiler
1. Mở https://onecompiler.com/html.
2. Mở `index.html` bằng Notepad/VS Code, sao chép toàn bộ nội dung.
3. Dán vào khung HTML của OneCompiler.
4. Nhấn Run và thử điền hồ sơ, phân tích, mở phần trò chuyện.

Đây là HTML độc lập, không cần cài package, API key hay server để chạy trên OneCompiler.

## 3. Chia sẻ bằng đường link server (Render)
1. Giải nén thư mục này.
2. Đưa 4 file `index.html`, `server.js`, `package.json`, `render.yaml` lên một repository GitHub mới.
3. Đăng nhập Render, chọn New > Web Service và kết nối repository.
4. Render nhận cấu hình từ `render.yaml`; nếu cần nhập thủ công: Runtime Node, Build Command `npm install`, Start Command `npm start`.
5. Chọn gói phù hợp, triển khai và đợi trạng thái Live. Render sẽ cấp URL dạng `https://ten-du-an.onrender.com` để chia sẻ.

Lưu ý: dịch vụ miễn phí có thể tự ngủ khi không hoạt động và lần mở đầu có thể chậm. Không tải API key hay thông tin cá nhân lên repository.

## Giới hạn của bản hiện tại
Phần tư vấn và trò chuyện dùng quy tắc/từ khóa chạy trong trình duyệt, không gọi mô hình AI trực tuyến. Dữ liệu đánh giá không gửi lên server; server chỉ phục vụ file HTML.
