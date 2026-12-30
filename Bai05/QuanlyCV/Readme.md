# Bài 5: Xây dựng RESTful API quản lý công việc cá nhân (`QuanlyCV`)

- **Sinh viên:** A Nguyên
- **Lớp:** CD_CNTT18B
- **Ngành:** Công nghệ Thông tin — Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Môn học / Bài thực hành:** Bài 5 — Xây dựng ứng dụng web hướng máy chủ (`RESTful API`)
- **Công nghệ sử dụng:** Node.js, Express, MongoDB (Mongoose), dotenv, cors, Postman

---

## Mục lục

1. [Tổng quan hệ thống & Mô hình dữ liệu](#1-tổng-quan-hệ-thống--mô-hình-dữ-liệu)
2. [Kiến trúc phân tầng & Cấu trúc thư mục trên GitHub](#2-kiến-trúc-phân-tầng--cấu-trúc-thư-mục-trên-github)
3. [Đặc tả chi tiết các API Endpoints & Mã trạng thái HTTP](#3-đặc-tả-chi-tiết-các-api-endpoints--mã-trạng-thái-http)
4. [Phần 1: Thực thi trên máy cá nhân (`localhost`) & Kiểm thử Postman](#4-phần-1-thực-thi-trên-máy-cá-nhân-localhost--kiểm-thử-postman)
5. [Phần 2: Triển khai trên Free Host & Đường link ứng dụng](#5-phần-2-triển-khai-trên-free-host--đường-link-ứng-dụng)

---

## 1. Tổng quan hệ thống & Mô hình dữ liệu

Hệ thống **QuanlyCV** cung cấp bộ **RESTful API** quản lý các công việc hằng ngày, giao tiếp qua định dạng **JSON** và lưu trữ dữ liệu bền vững trong **MongoDB** thông qua thư viện **Mongoose**.

### Các trường dữ liệu của một công việc (`Task`)

| Tên trường | Kiểu dữ liệu | Bắt buộc | Giá trị hợp lệ / Mặc định | Ý nghĩa |
| :--- | :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Tự sinh | MongoDB sinh tự động | Mã định danh duy nhất của công việc |
| `title` | `String` | Có (`required`) | Chuỗi tối đa 150 ký tự, `trim: true` | Tiêu đề công việc |
| `description` | `String` | Không | Mặc định `""`, tối đa 1000 ký tự | Mô tả chi tiết công việc |
| `dueDate` | `Date` | Có (`required`) | Định dạng ngày/giờ hợp lệ (ISO / Date) | Thời hạn hoàn thành công việc |
| `priority` | `String` | Không | `"low"`, `"medium"`, `"high"` (mặc định `"medium"`) | Mức độ ưu tiên của công việc |
| `status` | `String` | Không | `"pending"`, `"in-progress"`, `"completed"` (mặc định `"pending"`) | Trạng thái xử lý công việc |
| `createdAt` | `Date` | Tự động | `timestamps: true` | Thời điểm tạo bản ghi |
| `updatedAt` | `Date` | Tự động | `timestamps: true` | Thời điểm cập nhật bản ghi gần nhất |

---

## 2. Triển khai trên Free Host & Đường link ứng dụng

- **Link repository GitHub (`Bai05/QuanlyCV`): https://github.com/nguyen161026/Node.js/edit/main/Bai05/QuanlyCV
- **Link API / Website trên Render: https://restful-api-0n9c.onrender.com/
### Các endpoint kiểm tra trực tiếp trên Render

| STT | Chức năng | Phương thức | Đường dẫn |
| :-: | :--- | :---: | :--- |
| 1 | Giao diện web (nếu có) | `GET` | `https://quanlycv-api.onrender.com/` |
| 2 | Lấy danh sách công việc | `GET` | `https://quanlycv-api.onrender.com/api/tasks` |
| 3 | Lọc theo trạng thái / độ ưu tiên | `GET` | `https://quanlycv-api.onrender.com/api/tasks?status=pending&priority=high` |
| 4 | Tạo công việc mới | `POST` | `https://quanlycv-api.onrender.com/api/tasks` |
| 5 | Xem chi tiết công việc | `GET` | `https://quanlycv-api.onrender.com/api/tasks/<id>` |
| 6 | Cập nhật công việc | `PUT` | `https://quanlycv-api.onrender.com/api/tasks/<id>` |
| 7 | Xóa công việc | `DELETE` | `https://quanlycv-api.onrender.com/api/tasks/<id>` |

### Lưu ý cấu hình khi deploy `QuanlyCV` trên Render
- **Environment Variables:** Thêm `MONGODB_URI` (chuỗi kết nối MongoDB Atlas, không dùng `localhost`) và `PORT` (nếu cần).
- **MongoDB Atlas Network Access:** Cho phép `0.0.0.0/0` (hoặc IP outbound của Render) để server không bị lỗi từ chối kết nối.
- **Ảnh chụp minh chứng:** Chèn ảnh kết quả deploy Render & test Postman tại đây.

## 3. Kiến trúc phân tầng & Cấu trúc thư mục trên GitHub

Mã nguồn được tổ chức tách biệt rõ ràng theo mô hình phân tầng giúp dễ bảo trì, mở rộng và kiểm thử độc lập từng thành phần.

### Vai trò các thành phần trong hệ thống

| Thành phần / Tệp | Vai trò | Nhiệm vụ chính |
| :--- | :--- | :--- |
| `models/Task.js` | Tầng dữ liệu (Model) | Định nghĩa Schema và ràng buộc kiểm tra dữ liệu (`required`, `enum`, `maxlength`) với Mongoose |
| `controllers/taskController.js` | Tầng xử lý (Controller) | Xử lý logic CRUD, lọc dữ liệu (`status`, `priority`), kiểm tra `ObjectId` hợp lệ và trả về mã HTTP + JSON |
| `routes/taskRoutes.js` | Tầng định tuyến (Router) | Khai báo các endpoint `GET`, `POST`, `PUT`, `DELETE` và ánh xạ tới hàm xử lý tương ứng trong Controller |
| `server.js` | Tầng khởi tạo (Server) | Cấu hình Express, middleware (`cors`, `express.json`), phục vụ giao diện tĩnh, xử lý lỗi tập trung và kết nối MongoDB |
| `public/index.html` | Giao diện trực quan (UI) | Giao diện web tương tác trực tiếp với các API công việc thông qua `fetch` |

### Cấu trúc thư mục nộp bài trên GitHub

```text
NodeJS/
└── Bai05/
    └── QuanlyCV/
        ├── controllers/
        │   └── taskController.js
        ├── models/
        │   └── Task.js
        ├── public/
        │   └── index.html
        ├── routes/
        │   └── taskRoutes.js
        ├── .env.example
        ├── .gitignore
        ├── package.json
        ├── README.md
        └── server.js
        ---

## 5. Phần 2: Triển khai trên Free Host & Đường link ứng dụng

- **Link repository GitHub (`Bai05/QuanlyCV`): https://github.com/nguyen161026/Node.js/edit/main/Bai05/QuanlyCV
- **Link API / Website trên Render: https://restful-api-0n9c.onrender.com/
### Các endpoint kiểm tra trực tiếp trên Render

| STT | Chức năng | Phương thức | Đường dẫn |
| :-: | :--- | :---: | :--- |
| 1 | Giao diện web (nếu có) | `GET` | `https://quanlycv-api.onrender.com/` |
| 2 | Lấy danh sách công việc | `GET` | `https://quanlycv-api.onrender.com/api/tasks` |
| 3 | Lọc theo trạng thái / độ ưu tiên | `GET` | `https://quanlycv-api.onrender.com/api/tasks?status=pending&priority=high` |
| 4 | Tạo công việc mới | `POST` | `https://quanlycv-api.onrender.com/api/tasks` |
| 5 | Xem chi tiết công việc | `GET` | `https://quanlycv-api.onrender.com/api/tasks/<id>` |
| 6 | Cập nhật công việc | `PUT` | `https://quanlycv-api.onrender.com/api/tasks/<id>` |
| 7 | Xóa công việc | `DELETE` | `https://quanlycv-api.onrender.com/api/tasks/<id>` |

### Lưu ý cấu hình khi deploy `QuanlyCV` trên Render
- **Environment Variables:** Thêm `MONGODB_URI` (chuỗi kết nối MongoDB Atlas, không dùng `localhost`) và `PORT` (nếu cần).
- **MongoDB Atlas Network Access:** Cho phép `0.0.0.0/0` (hoặc IP outbound của Render) để server không bị lỗi từ chối kết nối.
- **Ảnh chụp minh chứng:** Chèn ảnh kết quả deploy Render & test Postman tại đây.
