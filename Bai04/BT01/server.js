
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Sử dụng CSS trong thư mục public
app.use(express.static(path.join(__dirname, "public")));

// Hàm tạo giao diện chung
function renderPage(title, content, activePage) {
    const menu = [
        { name: "Trang chủ", url: "/", id: "home" },
        { name: "Giới thiệu", url: "/about", id: "about" },
        { name: "Kỹ năng", url: "/skills", id: "skills" },
        { name: "Sở thích", url: "/hobbies", id: "hobbies" },
        { name: "Liên hệ", url: "/contact", id: "contact" }
    ];

    const navigation = menu.map(item => `
        <a href="${item.url}"
           class="${activePage === item.id ? "active" : ""}">
           ${item.name}
        </a>
    `).join("");

    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title}</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>
        <header>
            <div class="logo">MY PORTFOLIO</div>
            <nav>${navigation}</nav>
        </header>

        <main class="container">
            ${content}
        </main>

        <footer>
            <p>© 2026 - Website cá nhân | Xây dựng bằng Node.js và Express</p>
        </footer>
    </body>
    </html>
    `;
}

// Route trang chủ
app.get("/", (req, res) => {
    res.send(renderPage("Trang chủ", `
        <section class="hero">
            <p class="subtitle">WELCOME TO MY WEBSITE</p>
            <h1>Xin chào! Tôi là A Nguyên</h1>
            <h2>Sinh viên Công nghệ thông tin</h2>
            <p>
                Chào mừng bạn đến với website cá nhân của tôi.
                Đây là nơi giới thiệu bản thân, kỹ năng và sở thích.
            </p>
            <a href="/about" class="btn">Khám phá ngay</a>
        </section>
    `, "home"));
});

// Route giới thiệu
app.get("/about", (req, res) => {
    res.send(renderPage("Giới thiệu", `
        <section class="card">
            <h1>Giới thiệu bản thân</h1>
            <p><strong>Họ và tên:</strong> A Nguyên</p>
            <p><strong>Nghề nghiệp:</strong> Sinh viên</p>
            <p><strong>Chuyên ngành:</strong> Công nghệ thông tin</p>
            <p><strong>Định hướng:</strong> Trở thành lập trình viên Web</p>
            <p>
                Tôi là người yêu thích công nghệ, ham học hỏi
                và luôn muốn phát triển kiến thức lập trình.
            </p>
        </section>
    `, "about"));
});

// Route kỹ năng
app.get("/skills", (req, res) => {
    res.send(renderPage("Kỹ năng", `
        <section class="card">
            <h1>Kỹ năng của tôi</h1>
            <div class="skill">
                <p>HTML & CSS</p>
                <div class="progress"><span style="width:75%"></span></div>
            </div>
            <div class="skill">
                <p>JavaScript</p>
                <div class="progress"><span style="width:60%"></span></div>
            </div>
            <div class="skill">
                <p>Node.js & Express</p>
                <div class="progress"><span style="width:50%"></span></div>
            </div>
            <div class="skill">
                <p>SQL Server</p>
                <div class="progress"><span style="width:65%"></span></div>
            </div>
            <p class="note">Các mức hiển thị mang tính minh họa.</p>
        </section>
    `, "skills"));
});

// Route sở thích
app.get("/hobbies", (req, res) => {
    res.send(renderPage("Sở thích", `
        <section class="card">
            <h1>Sở thích của tôi</h1>
            <div class="hobby-grid">
                <div class="hobby">⚽<h3>Bóng đá</h3>
                    <p>Rèn luyện sức khỏe và tinh thần đồng đội.</p>
                </div>
                <div class="hobby">💻<h3>Lập trình</h3>
                    <p>Khám phá công nghệ và xây dựng website.</p>
                </div>
                <div class="hobby">📚<h3>Đọc sách</h3>
                    <p>Học hỏi thêm kiến thức mới.</p>
                </div>
                <div class="hobby">🎵<h3>Âm nhạc</h3>
                    <p>Thư giãn sau những giờ học tập.</p>
                </div>
            </div>
        </section>
    `, "hobbies"));
});

// Route liên hệ
app.get("/contact", (req, res) => {
    res.send(renderPage("Liên hệ", `
        <section class="card">
            <h1>Thông tin liên hệ</h1>
            <p><strong>Họ tên:</strong> A Nguyên</p>
            <p><strong>Email:</strong> example@gmail.com</p>
            <p><strong>Địa chỉ:</strong> Việt Nam</p>
            <p><strong>Chuyên ngành:</strong> Công nghệ thông tin</p>
            <p class="note">
                Đây là thông tin mẫu. Bạn hãy thay bằng thông tin
                liên hệ mà bạn muốn công khai.
            </p>
        </section>
    `, "contact"));
});

// Xử lý đường dẫn không tồn tại - HTTP 404
app.use((req, res) => {
    res.status(404).send(renderPage("404 - Không tìm thấy", `
        <section class="card error">
            <h1>404</h1>
            <h2>Không tìm thấy trang!</h2>
            <p>Đường dẫn bạn truy cập không tồn tại.</p>
            <a href="/" class="btn">Quay về trang chủ</a>
        </section>
    `, ""));
});

// Khởi chạy máy chủ
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
