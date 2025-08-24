# English 1-1 MVP - Hướng dẫn cài đặt & chạy thử

## 1. Yêu cầu môi trường
- Node.js >= 18
- npm >= 9
- (Khuyến nghị) Git

## 2. Cài đặt dự án

### 2.1. Clone source code
```bash
# Clone về máy
# git clone https://github.com/your-org/your-repo.git
# cd your-repo
```

### 2.2. Cài đặt dependencies cho frontend (client)
```bash
cd client
npm install
```

### 2.3. Cài đặt dependencies cho backend (server)
```bash
cd server
npm install
```

## 3. Chạy dự án

### 3.1. Chạy backend (NestJS server)
```bash
cd server
npm run start:dev
```
- Server sẽ chạy ở http://localhost:3001

### 3.2. Chạy frontend (Vite + React)
Mở terminal mới:
```bash
cd client
npm run dev
```
- Frontend sẽ chạy ở http://localhost:5173

## 4. Test nhanh tính năng
- Đăng ký tài khoản student/teacher, đăng nhập, đặt lịch học thử, mua gói học, lọc giáo viên, v.v.
- Dữ liệu mẫu nằm trong `server/data/`

## 5. Một số lệnh hữu ích
```bash
# Cài lại toàn bộ dependencies
cd client && npm install
cd ../server && npm install

# Kiểm tra phiên bản tailwindcss
cd client && npm list tailwindcss
```

## 6. Lưu ý
- Nếu gặp lỗi port, hãy kiểm tra port 3001 (backend) và 5173 (frontend) có bị chiếm dụng không.
- Nếu sửa code frontend mà không thấy CSS, hãy chắc chắn đã import `index.css` trong `main.jsx`.
- Nếu gặp lỗi API, kiểm tra backend đã chạy chưa.

---

