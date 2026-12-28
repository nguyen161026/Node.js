# Bài tập 05 (`Bai04/Bt05`) – Ứng Dụng Quản Lý Thư Viện Sách Theo Mô Hình MVC

Ứng dụng web quản lý danh sách sách xây dựng bằng **Node.js**, **Express**, **EJS** (`express-ejs-layouts`) và **HTML/CSS**, tổ chức mã nguồn theo kiến trúc **MVC** (`Models`, `Views`, `Controllers`, `Routes`) kết hợp các **Middleware** ghi nhật ký request, kiểm tra tính hợp lệ dữ liệu đầu vào và xử lý lỗi tập trung.

---

## Mục Lục

- [Tổng Quan Yêu Cầu & Kiến Trúc](#tổng-quan-yêu-cầu--kiến-trúc)
- [Cấu Trúc Thư Mục Dự Án](#cấu-trúc-thư-mục-dự-án)
- [Phần 1: Chạy Trên Máy Cá Nhân (`localhost`)](#phần-1-chạy-trên-máy-cá-nhân-localhost)
  - [1. Các lệnh thực hiện](#1-các-lệnh-thực-hiện)
  - [2. Quy trình kiểm thử chức năng & dữ liệu](#2-quy-trình-kiểm-thử-chức-năng--dữ-liệu)
  - [3. Ảnh chạy các bước và kết quả cuối cùng trên `localhost`](#3-ảnh-chạy-các-bước-và-kết-quả-cuối-cùng-trên-localhost)
- [Kiểm Thử Với 3 Bạn Học & Cải Tiến Sản Phẩm](#kiểm-thử-với-3-bạn-học--cải-tiến-sản-phẩm)
- [Phần 2: Triển Khai Lên Free Host](#phần-2-triển-khai-lên-free-host)
  - [1. Các bước triển khai trên Render (Free Tier)](#1-các-bước-triển-khai-trên-render-free-tier)
  - [2. Lưu ý khi chạy trên Free Host](#2-lưu-ý-khi-chạy-trên-free-host)
  - [3. Đường link ứng dụng đã triển khai thành công](#3-đường-link-ứng-dụng-đã-triển-khai-thành-công)
- [Quy Cách Nộp Bài Trên GitHub](#quy-cách-nộp-bài-trên-github)

---

## Tổng Quan Yêu Cầu & Kiến Trúc

- **Mô hình MVC**:
  - **Models (`models/bookModel.js`)**: Lưu trữ danh sách gồm ít nhất 10 quyển sách với đầy đủ các trường: `ma`, `ten`, `tacGia`, `theLoai`, `namXuatBan`, `soLuong`; cung cấp các hàm truy vấn, tìm kiếm, lọc thể loại, thêm, cập nhật và xóa.
  - **Views (`views/*.ejs` & `public/css/style.css`)**: Giao diện hiển thị bằng EJS kết hợp `layout.ejs` (`<%- body %>`) và CSS tùy chỉnh, gồm trang danh sách (`index.ejs`), trang chi tiết (`detail.ejs`), trang thêm sách (`create.ejs`), trang chỉnh sửa (`edit.ejs`) và trang báo lỗi (`error.ejs`).
  - **Controllers (`controllers/bookController.js`)**: Tiếp nhận yêu cầu từ Router, gọi Model xử lý dữ liệu và render View tương ứng.
  - **Routes (`routes/bookRoutes.js`)**: Định nghĩa các đường dẫn (`GET /`, `GET /books/create`, `POST /books`, `GET /books/:ma`, `GET /books/:ma/edit`, `POST /books/:ma/edit`, `POST /books/:ma/delete`) và gắn Middleware kiểm tra dữ liệu.
- **Middleware**:
  - `middlewares/logger.js`: Ghi log phương thức HTTP, đường dẫn, mã trạng thái phản hồi và thời gian xử lý (`ms`) ra console.
  - `middlewares/validateBook.js`: Kiểm tra tính hợp lệ của mã sách (không trống, không trùng khi thêm mới, đúng định dạng), tên sách, tác giả, thể loại, năm xuất bản (`1000` đến năm hiện tại) và số lượng (`>= 0`).
  - `middlewares/errorHandler.js`: Bắt lỗi không tìm thấy trang (`404`) và lỗi hệ thống (`500`), hiển thị trang lỗi thân thiện.

---

## Cấu Trúc Thư Mục Dự Án

```text
NodeJS/
└── Bai04/
    └── Bt05/
        ├── controllers/
        │   └── bookController.js
        ├── middlewares/
        │   ├── errorHandler.js
        │   ├── logger.js
        │   └── validateBook.js
        ├── models/
        │   └── bookModel.js
        ├── public/
        │   └── css/
        │       └── style.css
        ├── routes/
        │   └── bookRoutes.js
        ├── screenshots/
        │   ├── 01-terminal-install-start.png
        │   ├── 02-localhost-list-books.png
        │   ├── 03-localhost-search-filter.png
        │   ├── 04-localhost-detail-book.png
        │   ├── 05-localhost-create-validate.png
        │   ├── 06-localhost-edit-delete.png
        │   └── 07-render-deployed-live.png
        ├── views/
        │   ├── create.ejs
        │   ├── detail.ejs
        │   ├── edit.ejs
        │   ├── error.ejs
        │   ├── index.ejs
        │   └── layout.ejs
        ├── .gitignore
        ├── app.js
        ├── package.json
        └── README.md
```

---

## Phần 1: Chạy Trên Máy Cá Nhân (`localhost`)

### 1. Các lệnh thực hiện

Mở Terminal / PowerShell tại thư mục gốc chứa repository `NodeJS` và thực hiện lần lượt các lệnh sau:

```bash
# 1. Di chuyển vào thư mục bài thực hành Bt05
cd NodeJS/Bai04/Bt05

# 2. Cài đặt các thư viện phụ thuộc (express, ejs, express-ejs-layouts, nodemon)
npm install

# 3. Chạy ứng dụng ở chế độ thường (hoặc dùng `npm run dev` để tự reload khi sửa code)
npm start
```

Sau khi server khởi động thành công, terminal hiển thị:

```text
Server đang chạy tại http://localhost:3000
```

Mở trình duyệt và truy cập địa chỉ: **`http://localhost:3000`**

### 2. Quy trình kiểm thử chức năng & dữ liệu

1. **Xem danh sách mặc định**: Kiểm tra trang chủ tải đủ từ 10 quyển sách trở lên với đầy đủ cột Mã, Tên sách, Tác giả, Thể loại, Năm XB, Số lượng và các nút thao tác.
2. **Tìm kiếm và lọc thể loại**: Nhập từ khóa (tên sách, mã hoặc tác giả) hoặc chọn một thể loại cụ thể rồi bấm **Tìm kiếm**; sau đó bấm **Đặt lại** để khôi phục danh sách đầy đủ.
3. **Xem chi tiết sách**: Bấm nút **Chi tiết** ở một dòng sách bất kỳ để kiểm tra thông tin đầy đủ của sách đó.
4. **Thêm sách mới & kiểm tra dữ liệu hợp lệ**:
   - Thử nhập trùng mã sách, bỏ trống trường bắt buộc, nhập năm xuất bản vượt năm hiện tại hoặc số lượng âm -> kiểm tra thông báo lỗi hiển thị rõ ràng và dữ liệu không bị lưu sai.
   - Nhập đúng toàn bộ thông tin hợp lệ -> kiểm tra chuyển hướng về trang chủ, có thông báo thành công và sách mới xuất hiện trong bảng.
5. **Sửa và xóa sách**:
   - Bấm **Sửa**, cập nhật thông tin hợp lệ và lưu -> kiểm tra dữ liệu đã thay đổi.
   - Bấm **Xóa**, xác nhận hộp thoại -> kiểm tra sách đã bị xóa khỏi danh sách.
6. **Kiểm tra Middleware ghi log & xử lý lỗi**:
   - Quan sát log request/response trên terminal mỗi khi thao tác.
   - Truy cập đường dẫn không tồn tại (ví dụ `http://localhost:3000/khong-ton-tai`) để kiểm tra trang lỗi `404`.

### 3. Ảnh chạy các bước và kết quả cuối cùng trên `localhost`

> Thay thế hoặc đặt đúng file ảnh vào thư mục `./screenshots/` để hiển thị trên GitHub.

- **Bước 1 – Cài đặt thư viện và khởi động server (`npm install`, `npm start`) + log middleware:**

  ![Cài đặt và khởi động server trên localhost](./screenshots/01-terminal-install-start.png)

- **Bước 2 – Giao diện danh sách sách ban đầu trên `http://localhost:3000`:**

  ![Danh sách sách trên localhost](./screenshots/02-localhost-list-books.png)

- **Bước 3 – Tìm kiếm theo từ khóa và lọc theo thể loại:**

  ![Tìm kiếm và lọc sách](./screenshots/03-localhost-search-filter.png)

- **Bước 4 – Xem chi tiết một quyển sách:**

  ![Chi tiết sách](./screenshots/04-localhost-detail-book.png)

- **Bước 5 – Kiểm tra validate khi thêm sách mới (báo lỗi khi sai dữ liệu & thêm thành công khi đúng dữ liệu):**

  ![Thêm sách và kiểm tra dữ liệu hợp lệ](./screenshots/05-localhost-create-validate.png)

- **Bước 6 – Chỉnh sửa thông tin, xóa sách và kết quả cuối cùng trên `localhost`:**

  ![Chỉnh sửa, xóa và kết quả cuối cùng trên localhost](./screenshots/06-localhost-edit-delete.png)

---

## Kiểm Thử Với 3 Bạn Học & Cải Tiến Sản Phẩm

Ứng dụng đã được chia sẻ cho 3 bạn học kiểm thử thực tế các luồng sử dụng, giao diện và tính hợp lệ dữ liệu:

| STT | Bạn kiểm thử | Nội dung / Kịch bản kiểm thử | Phản hồi / Vấn đề ghi nhận | Cải tiến đã thực hiện trong mã nguồn |
| :-: | :--- | :--- | :--- | :--- |
| 1 | Bạn học 1 | Tìm kiếm sách & lọc theo thể loại | Tìm bằng từ khóa hoạt động nhưng khi chọn thể loại cần kết hợp mượt với từ khóa và có nút đặt lại nhanh. | Hoàn thiện hàm `search(keyword, category)` trong `bookModel.js` kết hợp cả từ khóa (`ma`, `ten`, `tacGia`) và `category`, thêm nút **Đặt lại** trên `index.ejs`. |
| 2 | Bạn học 2 | Nhập liệu form Thêm / Sửa sách (`validateBook`) | Dễ nhập nhầm năm xuất bản không hợp lệ hoặc số lượng âm nếu chỉ dựa vào trình duyệt. | Bổ sung kiểm tra chặt chẽ tại `middlewares/validateBook.js` cho `namXuatBan` (`1000` đến năm hiện tại), `soLuong` (số nguyên `>= 0`) và trùng mã sách khi tạo mới. |
| 3 | Bạn học 3 | Thao tác xóa sách & điều hướng giao diện | Bấm nhầm nút xóa có thể làm mất dữ liệu nhanh và thiếu thông báo trạng thái sau thao tác. | Thêm `confirm('Xóa sách này?')` trước khi gửi form xóa và hiển thị thông báo phản hồi (`alert-success` / `alert-error`) sau khi thêm, sửa, xóa. |

---

## Phần 2: Triển Khai Lên Free Host

### 1. Các bước triển khai trên Render (Free Tier)

1. Đẩy toàn bộ mã nguồn của thư mục `Bai04/Bt05` lên repository GitHub **`NodeJS`**.
2. Truy cập [https://render.com](https://render.com), đăng nhập bằng tài khoản GitHub và chọn **New +** -> **Web Service**.
3. Chọn repository **`NodeJS`** và cấp quyền truy cập nếu cần.
4. Điền các thông số cấu hình:
   - **Name**: `quan-ly-sach-mvc-bt05` (hoặc tên tùy chọn).
   - **Root Directory**: `Bai04/Bt05`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`
5. Bấm **Create Web Service** và đợi Render build + khởi chạy ứng dụng (`app.js` đã sử dụng `process.env.PORT || 3000` nên tương thích trực tiếp với cổng động của Render).
6. Kiểm tra lại toàn bộ chức năng trên đường link public do Render cấp và chụp ảnh kết quả.

![Ứng dụng chạy thành công trên Render](./screenshots/07-render-deployed-live.png)

### 2. Lưu ý khi chạy trên Free Host

- Gói miễn phí của Render có thể tạm nghỉ (spin down) khi không có traffic trong một khoảng thời gian; lần truy cập tiếp theo sau thời gian nghỉ có thể mất khoảng 30–60 giây để khởi động lại.
- Do dữ liệu hiện lưu trong mảng bộ nhớ (`books` trong `models/bookModel.js`), khi service restart hoặc redeploy thì dữ liệu sẽ quay về danh sách khởi tạo ban đầu.

### 3. Đường link ứng dụng đã triển khai thành công

### 3. Đường link ứng dụng đã triển khai thành công

- **Link repository GitHub (`Bai04/Bt05`):https://github.com/nguyen161026/Node.js/edit/main/Bai04/BT05


- **Link ứng dụng trực tuyến (Render):https://mvc-2eby.onrender.com




| STT | Chức năng kiểm thử | Đường dẫn trên Render |
| :-: | :--- | :--- |
| 1 | Trang danh sách sách | https://quan-ly-sach-mvc-bt05.onrender.com/ |
| 2 | Form thêm sách mới | https://quan-ly-sach-mvc-bt05.onrender.com/books/create |
| 3 | Chi tiết sách (ví dụ mã `S001`) | https://quan-ly-sach-mvc-bt05.onrender.com/books/S001 |
| 4 | Kiểm tra trang lỗi `404` | https://quan-ly-sach-mvc-bt05.onrender.com/khong-ton-tai |

## Quy Cách Nộp Bài Trên GitHub

Đảm bảo cấu trúc nộp đúng phân cấp yêu cầu:

- Repository chính: `NodeJS`
- Thư mục/repo con cấp 1: `Bai04`
- Thư mục/repo con cấp 2: `Bt05` (chứa đầy đủ mã nguồn MVC, thư mục `screenshots/`, file `README.md` gồm đủ 2 phần `localhost` và `Free Host`).

Các lệnh đẩy code cập nhật lên GitHub:

```bash
cd /duong/dan/toi/NodeJS
git status
git add Bai04/Bt05
git commit -m "Hoan thien Bai04/Bt05, kiem thu va cap nhat README.md"
git push origin main
```
