# Bài 4 - Bài tập 02: Xây dựng Web quản lý sản phẩm với Express Framework

Ứng dụng web quản lý và tra cứu danh sách sản phẩm được xây dựng bằng **Node.js** và **Express Framework**. Tài liệu này trình bày chi tiết các bước thiết lập môi trường, xây dựng các route xử lý dữ liệu, kiểm thử trên máy cá nhân (`localhost`), cấu trúc thư mục nộp bài trên GitHub cũng như quy trình triển khai ứng dụng lên nền tảng miễn phí (Free Host) và gắn đường link trực tuyến sau khi hoàn tất.

---

## Mục lục

1. [Tổng quan và yêu cầu bài toán](#tổng-quan-và-yêu-cầu-bài-toán)
2. [Thiết kế dữ liệu và các route chức năng](#thiết-kế-dữ-liệu-và-các-route-chức-năng)
3. [Cấu trúc thư mục nộp bài trên GitHub](#cấu-trúc-thư-mục-nộp-bài-trên-github)
4. [Phần 1: Thực hiện và kiểm thử trên máy cá nhân (Localhost)](#phần-1-thực-hiện-và-kiểm-thử-trên-máy-cá-nhân-localhost)
5. [Phần 2: Triển khai ứng dụng lên Free Host](#phần-2-triển-khai-ứng-dụng-lên-free-host)
6. [Xử lý lỗi thường gặp và lưu ý khi vận hành](#xử-lý-lỗi-thường-gặp-và-lưu-ý-khi-vận-hành)

---
---

## Đường link triển khai trên Render (Live Demo)

- **Link GitHub:https://github.com/nguyen161026/Node.js/edit/main/Bai04/BT02
- **Link website Render:https://expressjs-hqul.onrender.com/products

### Các đường dẫn kiểm tra trực tiếp trên Render

| STT | Chức năng | Đường dẫn |
|-----|-----------|-----------|
| 1 | Trang chủ (chuyển hướng về danh sách) | https://ten-du-an-bt02.onrender.com/ |
| 2 | Danh sách sản phẩm | https://ten-du-an-bt02.onrender.com/products |
| 3 | Xem chi tiết sản phẩm (ví dụ `id = 1`) | https://ten-du-an-bt02.onrender.com/products/1 |
| 4 | Tìm kiếm theo tên (ví dụ `Laptop`) | https://ten-du-an-bt02.onrender.com/search?name=Laptop |
| 5 | Lọc theo giá tối đa (ví dụ `20000000`) | https://ten-du-an-bt02.onrender.com/filter?maxPrice=20000000 |
| 6 | Kiểm tra lỗi 404 (không tìm thấy) | https://ten-du-an-bt02.onrender.com/products/999 |

### Ảnh chụp kết quả triển khai trên Render

![Deploy Render](images/07-render-deploy.png)
## Tổng quan và yêu cầu bài toán

Ứng dụng phục vụ nhu cầu quản lý danh mục sản phẩm cơ bản trên nền tảng web sử dụng Express:

- **Kho dữ liệu sản phẩm:** Chứa tối thiểu 10 sản phẩm mẫu, mỗi phần tử có đầy đủ mã sản phẩm (`code`), tên sản phẩm (`name`), giá bán (`price`) và danh mục (`category`).
- **Hiển thị danh sách (`/products`):** Trả về trang giao diện liệt kê toàn bộ sản phẩm hiện có, hiển thị rõ ràng từng cột thông tin và cung cấp liên kết chuyển sang trang chi tiết.
- **Xem chi tiết sản phẩm (`/products/:id`):** Lấy tham số `id` từ URL (`req.params.id`), tìm sản phẩm tương ứng và hiển thị chi tiết.
- **Tìm kiếm theo tên (`/search?name=...`):** Đọc chuỗi truy vấn `name` từ URL (`req.query.name`), lọc danh sách theo tên sản phẩm và hiển thị kết quả khớp.
- **Lọc theo giá tối đa (`/filter?maxPrice=...`):** Đọc tham số `maxPrice` từ URL (`req.query.maxPrice`), lọc các sản phẩm có mức giá nhỏ hơn hoặc bằng giá trị giới hạn.
- **Xử lý khi không tìm thấy sản phẩm:** Trả về phản hồi rõ ràng (kèm mã trạng thái HTTP phù hợp như `404` khi không tìm thấy theo `id` hoặc thông báo thân thiện khi danh sách tìm kiếm/lọc rỗng).

---

## Thiết kế dữ liệu và các route chức năng

### 1. Cấu trúc đối tượng sản phẩm trong mảng `products`

Mỗi sản phẩm trong mảng dữ liệu được tổ chức dưới dạng một object với các thuộc tính chính:

- `id`: Số định danh duy nhất dùng cho route chi tiết `/products/:id`.
- `code`: Mã sản phẩm (ví dụ: `SP001`, `SP002`...).
- `name`: Tên sản phẩm (ví dụ: `Laptop Dell XPS 13`, `iPhone 15 Pro Max`...).
- `price`: Giá bán dạng số (đơn vị VNĐ), thuận tiện cho việc định dạng số và so sánh khi lọc theo `maxPrice`.
- `category`: Danh mục phân loại sản phẩm (ví dụ: `Laptop`, `Điện thoại`, `Phụ kiện`, `Âm thanh`, `Màn hình`, `Máy tính bảng`).

### 2. Bảng tổng hợp các endpoint của ứng dụng

| Phương thức | Đường dẫn (Endpoint) | Mục đích sử dụng | Kết quả / Xử lý khi không tìm thấy |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Chuyển hướng mặc định về `/products` | Chuyển hướng sang trang danh sách sản phẩm |
| `GET` | `/products` | Hiển thị toàn bộ danh sách sản phẩm | Hiển thị bảng sản phẩm hoặc thông báo nếu mảng rỗng |
| `GET` | `/products/:id` | Xem thông tin chi tiết 1 sản phẩm theo `id` | Trả về trạng thái `404` và thông báo không tồn tại sản phẩm |
| `GET` | `/search?name=...` | Tìm sản phẩm có tên chứa từ khóa `name` | Hiển thị thông báo không có sản phẩm khớp từ khóa |
| `GET` | `/filter?maxPrice=...` | Lọc sản phẩm có `price <= maxPrice` | Báo lỗi tham số nếu không hợp lệ hoặc báo không có sản phẩm thỏa mãn |
| `ALL` / `USE` | Các route khác | Bắt các đường dẫn không được định nghĩa | Trả về trang `404 Not Found` thông báo đường dẫn không tồn tại |

---

## Cấu trúc thư mục nộp bài trên GitHub

Trong repository `NodeJS`, bài tập được tổ chức theo đường dẫn `Bai04/Bt02` cùng thư mục `images/` chứa ảnh chụp minh chứng thực tế:

```text
NodeJS/
├── .gitignore
└── Bai04/
    └── Bt02/
        ├── images/
        │   ├── 01-terminal-run.png
        │   ├── 02-list-products.png
        │   ├── 03-product-detail.png
        │   ├── 04-search-product.png
        │   ├── 05-filter-price.png
        │   ├── 06-not-found.png 
        ├── index.js
        ├── package.json
        ├── package-lock.json
        └── README.md
