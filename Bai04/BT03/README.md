# Bài 4 - Bài tập 03: Middleware, Kiểm soát truy cập và Giám sát Logs với Express

Ứng dụng web xây dựng bằng **Node.js** và **Express Framework**, minh họa kiến trúc xử lý yêu cầu thông qua hệ thống Middleware tùy chỉnh. Tài liệu ghi chép đầy đủ quá trình thiết lập dự án, triển khai các route `/`, `/news`, `/admin`, `/stats`, cơ chế ghi nhật ký truy cập, bộ đếm số lượng yêu cầu gửi đến máy chủ, phân quyền truy cập trang quản trị bằng mã giả lập, xử lý mã trạng thái HTTP `200`, `403`, `404`, kiểm thử trên môi trường `localhost` cũng như quy trình triển khai lên Free Host và quan sát Server Logs trực tiếp.

---
---

## Đường link triển khai trên Render (Live Demo & Server Logs)

- **Link GitHub:https://github.com/nguyen161026/Node.js/edit/main/Bai04/BT03/
- **Link website Render:https://logs-voi-express.onrender.com/
### Các đường dẫn kiểm tra trực tiếp trên Render

| STT | Chức năng | Mã HTTP | Đường dẫn |
|-----|-----------|---------|-----------|
| 1 | Trang chủ | `200` | https://ten-du-an-bt03.onrender.com/ |
| 2 | Trang tin tức | `200` | https://ten-du-an-bt03.onrender.com/news |
| 3 | Trang quản trị (chặn quyền) | `403` | https://ten-du-an-bt03.onrender.com/admin |
| 4 | Trang quản trị (đúng mã) | `200` | https://ten-du-an-bt03.onrender.com/admin?token=ADMIN2026 |
| 5 | Thống kê lưu lượng & log | `200` | https://ten-du-an-bt03.onrender.com/stats |
| 6 | Đường dẫn không tồn tại | `404` | https://ten-du-an-bt03.onrender.com/khong-ton-tai |

### Ảnh chụp kết quả triển khai & Server Logs trên Render

![Render Logs and Live](images/07-render-logs-and-live.png)
## Mục lục

1. [Tổng quan bài thực hành và mục tiêu kỹ thuật](#tổng-quan-bài-thực-hành-và-mục-tiêu-kỹ-thuật)
2. [Kiến trúc luồng xử lý và các thành phần Middleware](#kiến-trúc-luồng-xử-lý-và-các-thành-phần-middleware)
3. [Danh sách route và quy tắc phản hồi HTTP (200, 403, 404)](#danh-sách-route-và-quy-tắc-phản-hồi-http-200-403-404)
4. [Cấu trúc thư mục nộp bài trên GitHub](#cấu-trúc-thư-mục-nộp-bài-trên-github)
5. [Phần 1: Thực hiện và chạy thử nghiệm trên máy cá nhân (Localhost)](#phần-1-thực-hiện-và-chạy-thử-nghiệm-trên-máy-cá-nhân-localhost)
6. [Phần 2: Triển khai trên Free Host và quan sát Server Logs](#phần-2-triển-khai-trên-free-host-và-quan-sát-server-logs)
7. [Kinh nghiệm vận hành, bảo mật cơ bản và lưu ý kiểm thử](#kinh-nghiệm-vận-hành-bảo-mật-cơ-bản-và-lưu-ý-kiểm-thử)

---

## Tổng quan bài thực hành và mục tiêu kỹ thuật

Bài thực hành tập trung vào việc kiểm soát luồng đi của HTTP request và HTTP response trong ứng dụng Express thông qua Middleware:

- **Tổ chức đa trang:** Xây dựng các trang chức năng rõ ràng gồm trang chủ (`/`), trang tin tức (`/news`), trang quản trị (`/admin`) và trang thống kê lưu lượng truy cập (`/stats`).
- **Middleware ghi nhật ký (Logger Middleware):** Tự động ghi lại thời điểm phát sinh yêu cầu, phương thức HTTP (`GET`, `POST`...) và đường dẫn truy cập (`req.originalUrl`) mỗi khi có request đi vào máy chủ.
- **Middleware đếm số lượng yêu cầu (Request Counter Middleware):** Theo dõi tổng số lượt yêu cầu gửi tới máy chủ, thống kê số lượt theo từng endpoint và lưu danh sách các yêu cầu gần nhất để phục vụ xem trực quan tại `/stats`.
- **Kiểm soát truy cập trang quản trị (`/admin`):** Áp dụng middleware kiểm tra mã truy cập giả lập (truyền qua query `?token=...` hoặc header `x-access-token`), từ chối các yêu cầu thiếu hoặc sai mã.
- **Chuẩn hóa mã trạng thái HTTP:** Phản hồi chính xác mã `200 OK` khi thao tác thành công, `403 Forbidden` khi không đủ quyền truy cập khu vực quản trị và `404 Not Found` khi tài nguyên hoặc đường dẫn không tồn tại.
- **Giám sát Server Logs trên môi trường triển khai:** Theo dõi log sinh ra từ ứng dụng trên hệ thống hosting khi có người dùng truy cập thực tế.

---

## Kiến trúc luồng xử lý và các thành phần Middleware

### 1. Thứ tự thực thi của Middleware trong Express

Trong Express, các middleware được thực thi theo đúng thứ tự đăng ký bằng `app.use()` hoặc gắn trực tiếp vào từng route:

1. **Middleware ghi nhật ký (`requestLoggerMiddleware`):** Chạy đầu tiên cho mọi yêu cầu để ghi nhận thời gian, phương thức HTTP và đường dẫn trước khi đi tiếp (`next()`).
2. **Middleware đếm yêu cầu (`requestCounterMiddleware`):** Chạy tiếp theo để cộng dồn tổng số request, phân loại theo route và lưu lịch sử truy cập gần đây.
3. **Middleware kiểm soát truy cập `/admin` (`adminAuthMiddleware`):** Gắn riêng cho route `/admin`. Nếu mã truy cập hợp lệ thì gọi `next()` để vào trang quản trị (`200`); nếu không hợp lệ thì dừng chuỗi xử lý và trả về trạng thái `403`.
4. **Route handlers & Middleware xử lý 404:** Khớp đường dẫn tương ứng (`/`, `/news`, `/admin`, `/stats`); nếu không khớp route nào sẽ rơi xuống middleware cuối cùng để trả về `404`.

### 2. Chi tiết từng thành phần Middleware

- **Middleware ghi nhật ký:**
  - Lấy thời gian hiện tại theo múi giờ Việt Nam (`Asia/Ho_Chi_Minh`), phương thức `req.method` và đường dẫn đầy đủ `req.originalUrl`.
  - In thông tin ra `console.log(...)` khi nhận request và lắng nghe sự kiện `finish` của `res` để ghi nhận mã trạng thái phản hồi.
- **Middleware đếm số lượng yêu cầu:**
  - Tăng biến `totalRequests` thêm `1` cho mỗi yêu cầu đến máy chủ.
  - Tăng bộ đếm tương ứng cho route hiện tại (`/`, `/news`, `/admin`, `/stats` hoặc `other`).
  - Ghi bản ghi vào `recentLogs` (giới hạn tối đa 15 bản ghi mới nhất để giữ bộ nhớ gọn gàng).
- **Middleware kiểm soát truy cập trang quản trị:**
  - Đọc mã truy cập giả lập từ `req.query.token` hoặc `req.headers['x-access-token']`.
  - So sánh với mã giả lập quy định (`ADMIN2026` hoặc biến môi trường `ADMIN_CODE`).
  - Ghi cảnh báo `[AUTH-403]` vào log và trả về HTTP `403` nếu không khớp.

---

## Danh sách route và quy tắc phản hồi HTTP (200, 403, 404)

| Phương thức | Đường dẫn | Chức năng chính | Mã HTTP | Mô tả hành vi xử lý |
| :--- | :--- | :--- | :---: | :--- |
| `GET` | `/` | Trang chủ | `200` | Hiển thị tổng quan ứng dụng và thanh điều hướng nhanh |
| `GET` | `/news` | Trang tin tức | `200` | Hiển thị danh sách bản tin và cập nhật bộ đếm `/news` |
| `GET` | `/admin` | Trang quản trị (không có/sai mã) | `403` | Bị chặn bởi middleware xác thực, báo lỗi không có quyền truy cập |
| `GET` | `/admin?token=ADMIN2026` | Trang quản trị (đúng mã giả lập) | `200` | Vượt qua xác thực và hiển thị nội dung khu vực quản trị |
| `GET` | `/stats` | Trang thống kê yêu cầu | `200` | Hiển thị tổng số request, số lượt từng route và log gần nhất |
| `ANY` | Đường dẫn khác | Xử lý route không tồn tại | `404` | Trả về trang thông báo không tìm thấy tài nguyên/đường dẫn |

---

## Cấu trúc thư mục nộp bài trên GitHub

Trong repository `NodeJS`, bài tập được đặt đúng tại đường dẫn `Bai04/Bt03` kèm thư mục `images/` chứa ảnh chụp minh chứng quá trình làm bài và triển khai:

```text
NodeJS/
├── .gitignore
└── Bai04/
    └── Bt03/
        ├── images/
        │   ├── 01-terminal-start.png
        │   ├── 02-home-and-news-200.png
        │   ├── 03-admin-403.png
        │   ├── 04-admin-200.png
        │   ├── 05-stats-200.png
        │   ├── 06-not-found-404.png
        │   └── 07-render-logs-and-live.png
        ├── index.js
        ├── package.json
        ├── package-lock.json
        └── README.md
