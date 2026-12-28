
# BÀI 04 - BÀI TẬP 01
# XÂY DỰNG WEBSITE BẰNG EXPRESS FRAMEWORK

## 1. Thông tin bài tập

- Họ và tên: A Nguyên
- Lớp: CĐ-CNTT18B
- Khóa: 18
- Ngành: Công nghệ thông tin
- Bài thực hành: Bài 04 - Bài tập 01

## 2. Giới thiệu dự án

Xây dựng website cá nhân sử dụng nền tảng Node.js
và Express Framework.

Website giới thiệu thông tin cá nhân, kỹ năng,
sở thích và thông tin liên hệ.

## 3. Công nghệ sử dụng

- Node.js
- Express.js
- HTML5
- CSS3
- Visual Studio Code
- Git và GitHub

## 4. Cấu trúc thư mục

```text
Bt01/
├── public/
│   └── style.css
├── views/
│   ├── index.html
│   ├── about.html
│   ├── skills.html
│   ├── hobbies.html
│   ├── contact.html
│   └── 404.html
├── server.js
├── package.json
├── .gitignore
└── README.md
```

## 5. Các lệnh thực hiện

### Bước 1: Khởi tạo dự án

```bash
npm init -y
```

### Bước 2: Cài đặt Express

```bash
npm install express
```

### Bước 3: Chạy website

```bash
npm start
```

### Bước 4: Truy cập website

http://localhost:3000

## 6. Các chức năng đã xây dựng

| STT | Đường dẫn | Chức năng |
|-----|-----------|-----------|
| 1 | / | Trang chủ |
| 2 | /about | Giới thiệu |
| 3 | /skills | Kỹ năng |
| 4 | /hobbies | Sở thích |
| 5 | /contact | Liên hệ |
| 6 | Đường dẫn sai | Lỗi HTTP 404 |

## 7. Kết quả chạy trên máy cá nhân

### 7.1. Giao diện trang chủ

Chèn ảnh chụp màn hình tại đây.

### 7.2. Giao diện giới thiệu

Chèn ảnh chụp màn hình tại đây.

### 7.3. Giao diện kỹ năng

Chèn ảnh chụp màn hình tại đây.

### 7.4. Giao diện sở thích

Chèn ảnh chụp màn hình tại đây.

### 7.5. Giao diện liên hệ

Chèn ảnh chụp màn hình tại đây.

### 7.6. Kiểm tra lỗi 404

Chèn ảnh chụp màn hình tại đây.

### 7.7. Kết quả chạy Terminal

Chèn ảnh chụp màn hình tại đây.

## 8. Khảo sát dịch vụ Hosting miễn phí

### Render
- Hỗ trợ triển khai ứng dụng Node.js.
- Có thể kết nối trực tiếp với GitHub.
- Có gói miễn phí với giới hạn tài nguyên.

Website: https://render.com

### Koyeb
- Hỗ trợ triển khai ứng dụng Node.js.
- Có thể triển khai từ GitHub.
- Có các giới hạn theo gói dịch vụ.

Website: https://www.koyeb.com

### Railway
- Hỗ trợ triển khai ứng dụng Node.js.
- Có thể kết nối repository GitHub.
- Có hạn mức sử dụng và điều kiện thanh toán riêng.

Website: https://railway.com

## 9. Lựa chọn dịch vụ Hosting

Sau khi khảo sát các dịch vụ trên,
tôi lựa chọn Render để triển khai website.

Lý do:
- Hỗ trợ Node.js và Express.
- Kết nối GitHub thuận tiện.
- Có hướng dẫn triển khai rõ ràng.

## 10. Các bước triển khai trên Render

Bước 1: Đăng nhập Render bằng tài khoản GitHub.

Bước 2: Chọn New Web Service.

Bước 3: Kết nối repository chứa dự án.

Bước 4: Cấu hình:
- Root Directory: Bai04/Bt01
- Runtime: Node
- Build Command: npm install
- Start Command: npm start
- Instance Type: Free (nếu có).

Bước 5: Nhấn Deploy Web Service.

Bước 6: Chờ quá trình triển khai hoàn tất.

Bước 7: Truy cập địa chỉ website do Render cung cấp.

## 11. Kết quả triển khai

- Link GitHub: https://github.com/nguyen161026/Node.js/edit/main/Bai04/BT01
- Link website Render (Demo):https://my-portfolio-8mx1.onrender.com/
### Các đường dẫn kiểm tra trực tiếp trên Render
| STT | Chức năng | Đường dẫn |
|-----|-----------|-----------|
| 1 | Trang chủ | https://ten-du-an.onrender.com/ |
| 2 | Giới thiệu | https://ten-du-an.onrender.com/about |
| 3 | Kỹ năng | https://ten-du-an.onrender.com/skills |
| 4 | Sở thích | https://ten-du-an.onrender.com/hobbies |
| 5 | Liên hệ | https://ten-du-an.onrender.com/contact |
| 6 | Lỗi 404 | https://ten-du-an.onrender.com/khong-ton-tai |

**Ảnh chụp website sau khi triển khai:**
Chèn ảnh tại đây.

## 12. Kết luận

Qua bài thực hành, tôi đã tìm hiểu và thực hành
xây dựng website bằng Node.js và Express Framework.

Tôi đã biết cách khởi tạo dự án, cài đặt Express,
xây dựng các Route, thiết kế giao diện HTML/CSS,
xử lý lỗi HTTP 404 và tìm hiểu cách triển khai
ứng dụng lên dịch vụ Hosting miễn phí.

Bài thực hành giúp tôi củng cố kiến thức về
lập trình Web và hiểu rõ hơn cách hoạt động
của Express Framework.
