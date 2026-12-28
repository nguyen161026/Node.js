# Bài 4 - Bài tập 04: Xây dựng Web tính điểm và xếp loại học tập với Express & Pug

Ứng dụng web xây dựng bằng **Node.js**, **Express Framework** và **Pug** template engine, phục vụ nhập họ tên và các cột điểm thành phần (điểm thường xuyên trọng số `20%`, điểm giữa kỳ trọng số `30%`, điểm cuối kỳ trọng số `50%`), tiếp nhận dữ liệu qua phương thức `POST`, tính điểm trung bình và xếp loại học tập, kiểm tra tính hợp lệ của dữ liệu đầu vào, xử lý lỗi thông qua Middleware tập trung, kiểm thử trên máy cá nhân (`localhost`) cũng như triển khai lên nền tảng hosting miễn phí và cập nhật lại ứng dụng thông qua việc đẩy mã nguồn mới lên GitHub.

---

## Đường link triển khai trên Render (Live Demo & Auto-Deploy)

- **Link GitHub:https://github.com/nguyen161026/Node.js/edit/main/Bai04/BT04
- **Link website Render:https://express-and-pug.onrender.com

### Các đường dẫn kiểm tra trực tiếp trên Render

| STT | Chức năng | Phương thức | Đường dẫn |
|-----|-----------|-------------|-----------|
| 1 | Trang biểu mẫu nhập điểm | `GET` | https://ten-du-an-bt04.onrender.com/ |
| 2 | Gửi điểm & tính xếp loại | `POST` | https://ten-du-an-bt04.onrender.com/calculate |
| 3 | Kiểm tra lỗi 404 (đường dẫn sai) | `GET` | https://ten-du-an-bt04.onrender.com/khong-ton-tai |

### Ảnh chụp kết quả triển khai & cập nhật qua GitHub

- **Triển khai lần đầu:** ![Deploy First](images/05-deploy-first.png)
- **Cập nhật sau khi push GitHub:** ![Deploy Updated](images/06-deploy-updated.png)

## Mục lục

1. [Tổng quan bài thực hành và yêu cầu chức năng](#tổng-quan-bài-thực-hành-và-yêu-cầu-chức-năng)
2. [Công thức tính điểm, quy tắc xếp loại và kiểm tra dữ liệu đầu vào](#công-thức-tính-điểm-quy-tắc-xếp-loại-và-kiểm-tra-dữ-liệu-đầu-vào)
3. [Cấu trúc thư mục và các tập tin mã nguồn](#cấu-trúc-thư-mục-và-các-tập-tin-mã-nguồn)
4. [Phần 1: Thực hiện và chạy thử nghiệm trên máy cá nhân (Localhost)](#phần-1-thực-hiện-và-chạy-thử-nghiệm-trên-máy-cá-nhân-localhost)
5. [Phần 2: Triển khai trên Free Host và cập nhật qua GitHub](#phần-2-triển-khai-trên-free-host-và-cập-nhật-qua-github)
6. [Xử lý lỗi, Middleware và kinh nghiệm vận hành](#xử-lý-lỗi-middleware-và-kinh-nghiệm-vận-hành)

---

## Tổng quan bài thực hành và yêu cầu chức năng

Ứng dụng được xây dựng nhằm giải quyết bài toán tính điểm tổng kết học phần và phân loại kết quả học tập theo thang điểm 10 trên nền web:

- **Giao diện template Pug:** Sử dụng Pug (`layout.pug`, `index.pug`, `error.pug`) kết hợp CSS giúp giao diện rõ ràng, dễ nhập liệu và hiển thị trực quan kết quả hoặc thông báo lỗi.
- **Biểu mẫu nhập liệu đầy đủ:** Cho phép người dùng nhập **Họ và tên**, **Điểm thường xuyên (20%)**, **Điểm giữa kỳ (30%)** và **Điểm cuối kỳ (50%)**.
- **Gửi dữ liệu qua phương thức POST:** Sử dụng `app.use(express.urlencoded({ extended: true }))` để đọc dữ liệu gửi lên từ biểu mẫu qua route `POST /calculate`.
- **Tính điểm trung bình theo trọng số:** Áp dụng công thức trọng số `20%` thường xuyên, `30%` giữa kỳ và `50%` cuối kỳ, làm tròn 2 chữ số thập phân.
- **Xếp loại học tập:** Tự động phân loại kết quả học tập dựa trên điểm trung bình sau khi tính toán.
- **Kiểm tra dữ liệu đầu vào & Middleware xử lý lỗi:** Phát hiện các trường hợp nhập thiếu, nhập sai định dạng hoặc ngoài khoảng điểm cho phép, đồng thời có Middleware xử lý đường dẫn không tồn tại (`404`) và lỗi phát sinh trên máy chủ (`500`).
- **Cập nhật trên hosting qua GitHub:** Thực hiện triển khai ban đầu và ít nhất một lần cập nhật mã nguồn lên GitHub để hệ thống hosting tự động cập nhật phiên bản mới.

---

## Công thức tính điểm, quy tắc xếp loại và kiểm tra dữ liệu đầu vào

### 1. Công thức tính điểm trung bình theo trọng số

Với các cột điểm thang điểm 10:
- $D_{tx}$: Điểm thường xuyên (trọng số `20%` = `0.2`)
- $D_{gk}$: Điểm giữa kỳ (trọng số `30%` = `0.3`)
- $D_{ck}$: Điểm cuối kỳ (trọng số `50%` = `0.5`)

Điểm trung bình được tính theo công thức:

$$D_{tb} = 0.2 \cdot D_{tx} + 0.3 \cdot D_{gk} + 0.5 \cdot D_{ck}$$

Kết quả $D_{tb}$ được làm tròn đến 2 chữ số thập phân để hiển thị gọn gàng và nhất quán.

### 2. Quy tắc xếp loại học tập

| Khoảng điểm trung bình ($D_{tb}$) | Xếp loại học tập |
| :--- | :--- |
| Từ `8.5` trở lên | **Giỏi** |
| Từ `7.0` đến dưới `8.5` | **Khá** |
| Từ `5.0` đến dưới `7.0` | **Trung bình** |
| Dưới `5.0` | **Yếu** |

### 3. Quy tắc kiểm tra dữ liệu đầu vào (Validation)

Trước khi tính điểm, hệ thống kiểm tra dữ liệu gửi từ biểu mẫu:
- **Họ và tên:** Không được để trống sau khi cắt khoảng trắng (`trim()`) và phải có tối thiểu 2 ký tự.
- **Các cột điểm (thường xuyên, giữa kỳ, cuối kỳ):** Không được để trống, phải chuyển đổi được sang kiểu số hợp lệ (không phải `NaN` hay vô cực) và phải nằm trong khoảng từ `0` đến `10`.
- Nếu vi phạm bất kỳ điều kiện nào, hệ thống giữ lại giá trị người dùng đã nhập (nếu có), hiển thị danh sách lỗi cụ thể ngay trên trang biểu mẫu và trả về mã trạng thái `400`.

---

## Cấu trúc thư mục và các tập tin mã nguồn

Trong repository `NodeJS`, bài tập được tổ chức tại đường dẫn `Bai04/Bt04`:

```text
NodeJS/
├── .gitignore
└── Bai04/
    └── Bt04/
        ├── images/
        │   ├── 01-terminal-run.png
        │   ├── 02-form-page.png
        │   ├── 03-result-grade.png
        │   ├── 04-validation-error.png
        │   ├── 05-deploy-first.png
        │   └── 06-deploy-updated.png
        ├── views/
        │   ├── layout.pug
        │   ├── index.pug
        │   └── error.pug
        ├── index.js
        ├── package.json
        ├── package-lock.json
        └── README.md
