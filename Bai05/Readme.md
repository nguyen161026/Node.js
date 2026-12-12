# Bài 5: Xây dựng RESTful API quản lý công việc cá nhân (`QuanlyCV`)

- **Sinh viên:** A Nguyên
- **Lớp:** CD_CNTT18B
- **Ngành:** Công nghệ Thông tin — Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Công nghệ sử dụng:** Node.js, Express, MongoDB (Mongoose), dotenv, cors, Postman

---

## Tổng quan hệ thống & Cấu trúc thư mục

Ứng dụng xây dựng hệ thống RESTful API quản lý công việc hằng ngày, trao đổi dữ liệu dưới dạng JSON và lưu trữ trong MongoDB. Mỗi công việc bao gồm:
- `title` (Tiêu đề — bắt buộc)
- `description` (Mô tả)
- `dueDate` (Thời hạn — bắt buộc)
- `priority` (Mức độ ưu tiên: `low`, `medium`, `high`)
- `status` (Trạng thái: `pending`, `in-progress`, `completed`)

Cấu trúc thư mục trong repository:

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