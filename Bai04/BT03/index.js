const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Mã truy cập giả lập cho trang quản trị /admin
const ADMIN_ACCESS_CODE = process.env.ADMIN_CODE || 'ADMIN2026';

// Biến lưu thống kê số lượng yêu cầu gửi đến máy chủ
const statsData = {
    totalRequests: 0,
    startedAt: new Date().toISOString(),
    byRoute: {
        '/': 0,
        '/news': 0,
        '/admin': 0,
        '/stats': 0,
        other: 0
    },
    recentLogs: []
};

// Helper tạo khung HTML đồng nhất
const renderLayout = (title, statusCode, bodyContent) => `
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} - HTTP ${statusCode}</title>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f1f5f9; margin: 0; padding: 24px; color: #1e293b; }
        .box { max-width: 920px; margin: auto; background: #ffffff; border-radius: 10px; padding: 24px; box-shadow: 0 4px 14px rgba(15, 23, 42, 0.08); }
        .header { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 14px; }
        h1 { margin: 0; font-size: 22px; color: #0f172a; }
        .badge { padding: 5px 12px; border-radius: 999px; font-weight: bold; font-size: 13px; }
        .status-200 { background: #dcfce7; color: #166534; }
        .status-403 { background: #fef3c7; color: #92400e; }
        .status-404 { background: #fee2e2; color: #991b1b; }
        nav { display: flex; flex-wrap: wrap; gap: 10px; margin: 18px 0; }
        nav a { text-decoration: none; background: #2563eb; color: #fff; padding: 8px 14px; border-radius: 6px; font-size: 14px; }
        nav a:hover { background: #1d4ed8; }
        nav a.warn { background: #d97706; }
        nav a.ok { background: #059669; }
        table { width: 100%; border-collapse: collapse; margin-top: 12px; }
        th, td { border: 1px solid #e2e8f0; padding: 10px; text-align: left; font-size: 14px; }
        th { background: #f8fafc; }
        code { background: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-size: 13px; }
        .card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin-top: 12px; }
    </style>
</head>
<body>
    <div class="box">
        <div class="header">
            <h1>Express Middleware & Access Control (Bt03)</h1>
            <span class="badge status-${statusCode}">HTTP ${statusCode}</span>
        </div>
        <nav>
            <a href="/">Trang chủ (/)</a>
            <a href="/news">Tin tức (/news)</a>
            <a href="/admin" class="warn">Admin không mã (403)</a>
            <a href="/admin?token=ADMIN2026" class="ok">Admin có mã (200)</a>
            <a href="/stats">Thống kê (/stats)</a>
            <a href="/khong-ton-tai">Test 404</a>
        </nav>
        ${bodyContent}
    </div>
</body>
</html>
`;

// 1. Middleware ghi nhật ký (thời gian, phương thức HTTP, đường dẫn truy cập)
const requestLoggerMiddleware = (req, res, next) => {
    const timestamp = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
    const method = req.method;
    const url = req.originalUrl;

    console.log(`[LOG] [${timestamp}] ${method} ${url}`);

    res.on('finish', () => {
        console.log(`[RES] [${timestamp}] ${method} ${url} -> Status ${res.statusCode}`);
    });

    next();
};

// 2. Middleware đếm số lượng yêu cầu gửi đến máy chủ
const requestCounterMiddleware = (req, res, next) => {
    statsData.totalRequests += 1;

    const cleanPath = req.path;
    if (Object.prototype.hasOwnProperty.call(statsData.byRoute, cleanPath)) {
        statsData.byRoute[cleanPath] += 1;
    } else {
        statsData.byRoute.other += 1;
    }

    statsData.recentLogs.unshift({
        time: new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }),
        method: req.method,
        url: req.originalUrl
    });

    if (statsData.recentLogs.length > 15) {
        statsData.recentLogs.pop();
    }

    next();
};

// 3. Middleware kiểm soát truy cập trang /admin bằng mã truy cập giả lập
const adminAuthMiddleware = (req, res, next) => {
    const providedToken = req.query.token || req.headers['x-access-token'];

    if (!providedToken || providedToken !== ADMIN_ACCESS_CODE) {
        console.warn(`[AUTH-403] Từ chối truy cập /admin từ ${req.ip} - Token nhận được: "${providedToken || ''}"`);
        return res.status(403).send(renderLayout(
            'Truy cập bị từ chối',
            403,
            `
            <div class="card">
                <h2>403 - Forbidden (Không có quyền truy cập trang quản trị)</h2>
                <p>Bạn cần cung cấp mã truy cập quản trị hợp lệ qua tham số <code>?token=...</code> hoặc header <code>x-access-token</code>.</p>
                <p>Ví dụ truy cập hợp lệ: <a href="/admin?token=ADMIN2026">/admin?token=ADMIN2026</a></p>
            </div>
            `
        ));
    }

    console.log(`[AUTH-200] Xác thực thành công truy cập /admin`);
    next();
};

// Đăng ký Middleware toàn cục
app.use(requestLoggerMiddleware);
app.use(requestCounterMiddleware);

// Route /: Trang chủ (HTTP 200)
app.get('/', (req, res) => {
    res.status(200).send(renderLayout(
        'Trang chủ',
        200,
        `
        <div class="card">
            <h2>Chào mừng đến với trang chủ (/)</h2>
            <p>Ứng dụng minh họa Middleware ghi nhật ký, Middleware đếm số yêu cầu, phân quyền giả lập trang <code>/admin</code> và xử lý mã trạng thái HTTP <code>200</code>, <code>403</code>, <code>404</code>.</p>
            <p>Mã truy cập quản trị giả lập hiện tại: <code>${ADMIN_ACCESS_CODE}</code></p>
        </div>
        `
    ));
});

// Route /news: Trang tin tức (HTTP 200)
app.get('/news', (req, res) => {
    const articles = [
        { title: 'Cập nhật kiến trúc Middleware trong Express', date: '08/12/2026', summary: 'Thứ tự đăng ký middleware quyết định luồng xử lý request và response.' },
        { title: 'Theo dõi Server Logs khi triển khai ứng dụng Node.js', date: '08/12/2026', summary: 'Giám sát log trực tiếp trên nền tảng hosting giúp phát hiện lỗi và hành vi truy cập nhanh chóng.' },
        { title: 'Phân biệt mã trạng thái HTTP 200, 403 và 404', date: '08/12/2026', summary: '200 báo thành công, 403 báo bị từ chối quyền truy cập, 404 báo không tìm thấy tài nguyên.' }
    ];

    const listHtml = articles.map(item => `
        <div class="card">
            <h3>${item.title}</h3>
            <small>Ngày đăng: ${item.date}</small>
            <p>${item.summary}</p>
        </div>
    `).join('');

    res.status(200).send(renderLayout('Bản tin', 200, `<h2>Danh sách tin tức (/news)</h2>${listHtml}`));
});

// Route /admin: Trang quản trị được bảo vệ bởi adminAuthMiddleware (HTTP 200 nếu hợp lệ, 403 nếu sai)
app.get('/admin', adminAuthMiddleware, (req, res) => {
    res.status(200).send(renderLayout(
        'Quản trị hệ thống',
        200,
        `
        <div class="card">
            <h2>Khu vực quản trị (/admin) - Đã xác thực</h2>
            <p>Chào quản trị viên! Mã truy cập hợp lệ đã được xác minh.</p>
            <p>Tổng số yêu cầu máy chủ đã ghi nhận: <strong>${statsData.totalRequests}</strong></p>
        </div>
        `
    ));
});

// Route /stats: Thống kê số lượng yêu cầu gửi đến máy chủ (HTTP 200)
app.get('/stats', (req, res) => {
    const recentRows = statsData.recentLogs.map((entry, idx) => `
        <tr>
            <td>${idx + 1}</td>
            <td>${entry.time}</td>
            <td><code>${entry.method}</code></td>
            <td><code>${entry.url}</code></td>
        </tr>
    `).join('');

    res.status(200).send(renderLayout(
        'Thống kê máy chủ',
        200,
        `
        <h2>Thống kê yêu cầu gửi đến máy chủ (/stats)</h2>
        <div class="card">
            <p><strong>Tổng số yêu cầu (Total Requests):</strong> ${statsData.totalRequests}</p>
            <p><strong>Thời điểm khởi động server:</strong> ${statsData.startedAt}</p>
            <ul>
                <li>Trang chủ (<code>/</code>): <strong>${statsData.byRoute['/']}</strong> lượt</li>
                <li>Tin tức (<code>/news</code>): <strong>${statsData.byRoute['/news']}</strong> lượt</li>
                <li>Quản trị (<code>/admin</code>): <strong>${statsData.byRoute['/admin']}</strong> lượt</li>
                <li>Thống kê (<code>/stats</code>): <strong>${statsData.byRoute['/stats']}</strong> lượt</li>
                <li>Đường dẫn khác / 404: <strong>${statsData.byRoute.other}</strong> lượt</li>
            </ul>
        </div>
        <h3>15 yêu cầu gần nhất</h3>
        <table>
            <thead>
                <tr>
                    <th>#</th>
                    <th>Thời gian</th>
                    <th>Phương thức</th>
                    <th>Đường dẫn</th>
                </tr>
            </thead>
            <tbody>
                ${recentRows || '<tr><td colspan="4">Chưa có dữ liệu</td></tr>'}
            </tbody>
        </table>
        `
    ));
});

// Xử lý đường dẫn không tồn tại -> HTTP 404
app.use((req, res) => {
    res.status(404).send(renderLayout(
        'Không tìm thấy trang',
        404,
        `
        <div class="card">
            <h2>404 - Not Found</h2>
            <p>Đường dẫn <code>${req.originalUrl}</code> không tồn tại trên máy chủ.</p>
        </div>
        `
    ));
});

app.listen(PORT, () => {
    console.log(`Server Bt03 đang chạy tại http://localhost:${PORT}`);
    console.log(`Mã truy cập giả lập cho /admin: ${ADMIN_ACCESS_CODE}`);
});