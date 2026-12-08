const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// 1. Tạo mảng dữ liệu 10 sản phẩm (mã, tên, giá, danh mục)
const products = [
    { id: 1, code: 'SP001', name: 'Laptop Dell XPS 13', price: 28000000, category: 'Laptop' },
    { id: 2, code: 'SP002', name: 'MacBook Air M2', price: 24500000, category: 'Laptop' },
    { id: 3, code: 'SP003', name: 'iPhone 15 Pro Max', price: 32000000, category: 'Điện thoại' },
    { id: 4, code: 'SP004', name: 'Samsung Galaxy S24 Ultra', price: 29500000, category: 'Điện thoại' },
    { id: 5, code: 'SP005', name: 'Chuột Logitech MX Master 3S', price: 2300000, category: 'Phụ kiện' },
    { id: 6, code: 'SP006', name: 'Bàn phím cơ Keychron K2', price: 1850000, category: 'Phụ kiện' },
    { id: 7, code: 'SP007', name: 'Tai nghe Sony WH-1000XM5', price: 6900000, category: 'Âm thanh' },
    { id: 8, code: 'SP008', name: 'Màn hình LG UltraGear 27 inch', price: 7500000, category: 'Màn hình' },
    { id: 9, code: 'SP009', name: 'iPad Air 5 M1', price: 14200000, category: 'Máy tính bảng' },
    { id: 10, code: 'SP010', name: 'Loa Bluetooth JBL Charge 5', price: 3400000, category: 'Âm thanh' }
];

// Hàm hỗ trợ định dạng tiền tệ VNĐ
const formatPrice = (price) => price.toLocaleString('vi-VN') + ' VNĐ';

// Hàm tạo giao diện HTML chung cho các trang
const renderPage = (title, content) => `
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 20px; background: #f4f7f6; color: #333; }
        .container { max-width: 900px; margin: auto; background: #fff; padding: 25px; border-radius: 10px; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
        h1 { color: #0066cc; margin-top: 0; }
        .nav { margin-bottom: 20px; padding-bottom: 15px; border-bottom: 1px solid #eee; display: flex; gap: 10px; flex-wrap: wrap; }
        .nav a { text-decoration: none; background: #0066cc; color: white; padding: 8px 14px; border-radius: 5px; font-size: 14px; }
        .nav a:hover { background: #004c99; }
        .forms { display: flex; gap: 20px; margin-bottom: 20px; flex-wrap: wrap; background: #f9fbfd; padding: 15px; border-radius: 8px; border: 1px solid #e1e8ed; }
        form { display: flex; gap: 8px; align-items: center; }
        input { padding: 8px; border: 1px solid #ccc; border-radius: 4px; }
        button { padding: 8px 14px; background: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer; }
        button:hover { background: #218838; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
        th { background-color: #0066cc; color: white; }
        tr:hover { background-color: #f1f5f9; }
        .btn-detail { text-decoration: none; color: #0066cc; font-weight: bold; }
        .error-box { background: #fff3cd; color: #856404; padding: 15px; border: 1px solid #ffeeba; border-radius: 6px; margin-top: 15px; }
        .card { border: 1px solid #ddd; padding: 20px; border-radius: 8px; background: #fafafa; }
        .footer { margin-top: 25px; font-size: 13px; color: #777; text-align: center; }
    </style>
</head>
<body>
    <div class="container">
        <h1>Hệ Thống Quản Lý Sản Phẩm - ExpressJS</h1>
        <div class="nav">
            <a href="/products">Tất cả sản phẩm</a>
            <a href="/search?name=iPhone">Thử tìm: iPhone</a>
            <a href="/filter?maxPrice=10000000">Giá dưới 10 triệu</a>
        </div>
        <div class="forms">
            <form action="/search" method="GET">
                <input type="text" name="name" placeholder="Nhập tên sản phẩm..." required>
                <button type="submit">Tìm kiếm</button>
            </form>
            <form action="/filter" method="GET">
                <input type="number" name="maxPrice" placeholder="Giá tối đa (VNĐ)..." required>
                <button type="submit">Lọc theo giá</button>
            </form>
        </div>
        ${content}
        <div class="footer">Thực hành Express Framework - Sinh viên thực hiện: A Nguyên - Lớp CD_CNTT18B</div>
    </div>
</body>
</html>
`;

// Hàm tạo bảng danh sách sản phẩm
const renderProductTable = (list) => {
    if (list.length === 0) {
        return `<div class="error-box"><strong>Thông báo:</strong> Không tìm thấy sản phẩm nào phù hợp với yêu cầu!</div>`;
    }
    const rows = list.map(p => `
        <tr>
            <td>${p.code}</td>
            <td>${p.name}</td>
            <td>${formatPrice(p.price)}</td>
            <td>${p.category}</td>
            <td><a class="btn-detail" href="/products/${p.id}">Xem chi tiết</a></td>
        </tr>
    `).join('');

    return `
        <table>
            <thead>
                <tr>
                    <th>Mã SP</th>
                    <th>Tên sản phẩm</th>
                    <th>Giá bán</th>
                    <th>Danh mục</th>
                    <th>Hành động</th>
                </tr>
            </thead>
            <tbody>${rows}</tbody>
        </table>
    `;
};

// Trang chủ điều hướng sang /products
app.get('/', (req, res) => {
    res.redirect('/products');
});

// 2. Hiển thị danh sách sản phẩm tại /products
app.get('/products', (req, res) => {
    const html = `
        <h2>Danh sách toàn bộ sản phẩm (${products.length} sản phẩm)</h2>
        ${renderProductTable(products)}
    `;
    res.send(renderPage('Danh sách sản phẩm', html));
});

// 3. Xem chi tiết sản phẩm tại /products/:id
app.get('/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const product = products.find(p => p.id === productId);

    if (!product) {
        return res.status(404).send(renderPage('Không tìm thấy', `
            <div class="error-box">
                <h3>Lỗi 404 - Không tìm thấy sản phẩm</h3>
                <p>Sản phẩm có ID = <strong>${req.params.id}</strong> không tồn tại trong hệ thống.</p>
                <a href="/products">← Quay lại danh sách sản phẩm</a>
            </div>
        `));
    }

    const html = `
        <h2>Chi tiết sản phẩm</h2>
        <div class="card">
            <p><strong>ID hệ thống:</strong> ${product.id}</p>
            <p><strong>Mã sản phẩm:</strong> ${product.code}</p>
            <p><strong>Tên sản phẩm:</strong> ${product.name}</p>
            <p><strong>Giá niêm yết:</strong> <span style="color: #d9534f; font-weight: bold;">${formatPrice(product.price)}</span></p>
            <p><strong>Danh mục:</strong> ${product.category}</p>
            <br>
            <a href="/products">← Quay lại danh sách</a>
        </div>
    `;
    res.send(renderPage(product.name, html));
});

// 4. Tìm kiếm theo tên tại /search?name=....
app.get('/search', (req, res) => {
    const keyword = (req.query.name || '').trim().toLowerCase();
    const results = products.filter(p => p.name.toLowerCase().includes(keyword));

    const html = `
        <h2>Kết quả tìm kiếm cho từ khóa: "${req.query.name || ''}"</h2>
        ${renderProductTable(results)}
    `;
    res.send(renderPage('Tìm kiếm sản phẩm', html));
});

// 5. Lọc sản phẩm theo giá tại /filter?maxPrice=....
app.get('/filter', (req, res) => {
    const maxPrice = parseFloat(req.query.maxPrice);

    if (isNaN(maxPrice)) {
        return res.status(400).send(renderPage('Lỗi tham số', `
            <div class="error-box">Vui lòng nhập mức giá tối đa hợp lệ (ví dụ: <code>/filter?maxPrice=15000000</code>).</div>
        `));
    }

    const results = products.filter(p => p.price <= maxPrice);
    const html = `
        <h2>Sản phẩm có giá từ ${formatPrice(maxPrice)} trở xuống</h2>
        ${renderProductTable(results)}
    `;
    res.send(renderPage('Lọc sản phẩm theo giá', html));
});

// 6. Xử lý các đường dẫn không tồn tại (404 chung)
app.use((req, res) => {
    res.status(404).send(renderPage('404 Not Found', `
        <div class="error-box">Đường dẫn <code>${req.originalUrl}</code> không tồn tại!</div>
    `));
});

app.listen(PORT, () => {
    console.log(`Server đang chạy tại: http://localhost:${PORT}/products`);
});