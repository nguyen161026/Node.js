require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/quanlycv_db';

app.use(cors());
app.use(express.json());

const renderHtmlUi = () => `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>QuanlyCV — Quản lý công việc cá nhân</title>
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    body {
      min-height: 100vh;
      background:
        linear-gradient(135deg, rgba(10, 25, 47, 0.68), rgba(15, 52, 67, 0.68)),
        url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80')
        center / cover fixed no-repeat;
      color: #f8fafc;
      padding: 32px 16px;
    }

    .container {
      max-width: 980px;
      margin: 0 auto;
    }

    .glass {
      background: rgba(255, 255, 255, 0.14);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(255, 255, 255, 0.25);
      border-radius: 20px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);
    }

    header {
      padding: 24px 28px;
      margin-bottom: 24px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
    }

    header h1 {
      font-size: 1.75rem;
      font-weight: 700;
    }

    header p {
      color: rgba(248, 250, 252, 0.84);
      font-size: 0.92rem;
      margin-top: 4px;
    }

    .badge {
      background: rgba(255, 255, 255, 0.18);
      border: 1px solid rgba(255, 255, 255, 0.28);
      padding: 8px 14px;
      border-radius: 999px;
      font-size: 0.85rem;
      font-weight: 600;
    }

    .form-card {
      padding: 24px 28px;
      margin-bottom: 24px;
    }

    .form-card h2 {
      font-size: 1.15rem;
      margin-bottom: 16px;
    }

    .grid-form {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 14px;
    }

    .full-width {
      grid-column: 1 / -1;
    }

    label {
      display: block;
      font-size: 0.84rem;
      margin-bottom: 6px;
      color: rgba(248, 250, 252, 0.92);
    }

    input, select, textarea {
      width: 100%;
      padding: 11px 14px;
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.28);
      background: rgba(15, 23, 42, 0.48);
      color: #fff;
      font-size: 0.95rem;
      outline: none;
      transition: border-color 0.2s, background 0.2s;
    }

    input:focus, select:focus, textarea:focus {
      border-color: #38bdf8;
      background: rgba(15, 23, 42, 0.68);
    }

    textarea {
      resize: vertical;
      min-height: 72px;
    }

    .btn-gradient {
      background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #8b5cf6 100%);
      color: #fff;
      border: none;
      padding: 12px 22px;
      border-radius: 12px;
      font-size: 0.95rem;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.15s, box-shadow 0.2s;
      box-shadow: 0 6px 20px rgba(59, 130, 246, 0.4);
    }

    .btn-gradient:hover {
      transform: translateY(-1px);
      box-shadow: 0 8px 24px rgba(59, 130, 246, 0.55);
    }

    .toolbar {
      padding: 18px 24px;
      margin-bottom: 20px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
    }

    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .filter-btn {
      padding: 8px 14px;
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.25);
      background: rgba(255, 255, 255, 0.1);
      color: #fff;
      font-size: 0.86rem;
      cursor: pointer;
      transition: all 0.2s;
    }

    .filter-btn.active, .filter-btn:hover {
      background: linear-gradient(135deg, #10b981, #06b6d4);
      border-color: transparent;
      font-weight: 600;
    }

    .task-list {
      display: grid;
      gap: 14px;
    }

    .task-item {
      padding: 20px 24px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
    }

    .task-title {
      font-size: 1.1rem;
      font-weight: 700;
      margin-bottom: 6px;
    }

    .task-title.completed {
      text-decoration: line-through;
      opacity: 0.65;
    }

    .task-desc {
      font-size: 0.92rem;
      color: rgba(248, 250, 252, 0.86);
      margin-bottom: 10px;
    }

    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      font-size: 0.8rem;
    }

    .tag {
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.16);
      border: 1px solid rgba(255, 255, 255, 0.22);
    }

    .tag.high {
      background: rgba(239, 68, 68, 0.35);
      border-color: rgba(248, 113, 113, 0.6);
    }

    .tag.completed {
      background: rgba(16, 185, 129, 0.35);
      border-color: rgba(52, 211, 153, 0.6);
    }

    .actions {
      display: flex;
      gap: 8px;
    }

    .btn-sm {
      padding: 8px 12px;
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.25);
      background: rgba(255, 255, 255, 0.14);
      color: #fff;
      font-size: 0.84rem;
      cursor: pointer;
    }

    .btn-sm:hover {
      background: rgba(255, 255, 255, 0.26);
    }

    .btn-del:hover {
      background: rgba(239, 68, 68, 0.65);
    }

    .toast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      padding: 12px 18px;
      border-radius: 12px;
      background: rgba(15, 23, 42, 0.9);
      border: 1px solid rgba(255, 255, 255, 0.25);
      color: #fff;
      font-size: 0.9rem;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.25s;
      z-index: 99;
    }

    .toast.show {
      opacity: 1;
    }

    .empty {
      padding: 36px;
      text-align: center;
      color: rgba(248, 250, 252, 0.82);
    }
  </style>
</head>
<body>
  <div class="container">
    <header class="glass">
      <div>
        <h1>QuanlyCV — Quản lý công việc cá nhân</h1>
        <p>A Nguyên · Lớp CD_CNTT18B · RESTful API Node.js + MongoDB</p>
      </div>
      <div class="badge" id="taskCount">0 công việc</div>
    </header>

    <section class="glass form-card">
      <h2>Thêm công việc mới</h2>
      <form id="taskForm" class="grid-form">
        <div>
          <label for="title">Tiêu đề *</label>
          <input type="text" id="title" placeholder="VD: Làm bài tập Bài 5" required />
        </div>
        <div>
          <label for="dueDate">Thời hạn *</label>
          <input type="datetime-local" id="dueDate" required />
        </div>
        <div>
          <label for="priority">Mức độ ưu tiên</label>
          <select id="priority">
            <option value="low">Thấp (low)</option>
            <option value="medium" selected>Trung bình (medium)</option>
            <option value="high">Cao (high)</option>
          </select>
        </div>
        <div>
          <label for="status">Trạng thái</label>
          <select id="status">
            <option value="pending" selected>Chờ làm (pending)</option>
            <option value="in-progress">Đang làm (in-progress)</option>
            <option value="completed">Hoàn thành (completed)</option>
          </select>
        </div>
        <div class="full-width">
          <label for="description">Mô tả</label>
          <textarea id="description" placeholder="Chi tiết công việc..."></textarea>
        </div>
        <div class="full-width">
          <button type="submit" class="btn-gradient">+ Thêm công việc</button>
        </div>
      </form>
    </section>

    <section class="glass toolbar">
      <div class="filters">
        <button class="filter-btn active" data-query="">Tất cả</button>
        <button class="filter-btn" data-query="?status=completed">Đã hoàn thành</button>
        <button class="filter-btn" data-query="?priority=high">Ưu tiên cao</button>
      </div>
      <button class="btn-sm" id="refreshBtn">Làm mới</button>
    </section>

    <section class="task-list" id="taskList"></section>
  </div>

  <div class="toast" id="toast"></div>

  <script>
    const API_URL = '/api/tasks';
    let currentQuery = '';

    const showToast = (msg) => {
      const toast = document.getElementById('toast');
      toast.textContent = msg;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2600);
    };

    const escapeHtml = (str) =>
      String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const loadTasks = async (query = currentQuery) => {
      currentQuery = query;
      try {
        const res = await fetch(\`\${API_URL}\${query}\`);
        const json = await res.json();
        const tasks = json.data || [];
        document.getElementById('taskCount').textContent = \`\${tasks.length} công việc\`;

        const list = document.getElementById('taskList');
        if (!tasks.length) {
          list.innerHTML = '<div class="glass empty">Chưa có công việc nào phù hợp.</div>';
          return;
        }

        list.innerHTML = tasks
          .map((t) => {
            const due = new Date(t.dueDate).toLocaleString('vi-VN');
            const isDone = t.status === 'completed';
            return \`
              <div class="glass task-item">
                <div>
                  <div class="task-title \${isDone ? 'completed' : ''}">\${escapeHtml(t.title)}</div>
                  <div class="task-desc">\${escapeHtml(t.description || 'Không có mô tả')}</div>
                  <div class="meta">
                    <span class="tag">Hạn: \${due}</span>
                    <span class="tag \${t.priority === 'high' ? 'high' : ''}">Ưu tiên: \${t.priority}</span>
                    <span class="tag \${isDone ? 'completed' : ''}">Trạng thái: \${t.status}</span>
                  </div>
                </div>
                <div class="actions">
                  <button class="btn-sm" onclick="toggleComplete('\${t._id}', '\${t.status}')">
                    \${isDone ? 'Mở lại' : 'Hoàn thành'}
                  </button>
                  <button class="btn-sm btn-del" onclick="deleteTask('\${t._id}')">Xóa</button>
                </div>
              </div>
            \`;
          })
          .join('');
      } catch (err) {
        showToast('Không tải được danh sách công việc');
      }
    };

    document.getElementById('taskForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        title: document.getElementById('title').value.trim(),
        dueDate: document.getElementById('dueDate').value,
        priority: document.getElementById('priority').value,
        status: document.getElementById('status').value,
        description: document.getElementById('description').value.trim()
      };

      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (res.ok) {
        e.target.reset();
        showToast('Đã thêm công việc mới');
        loadTasks();
      } else {
        showToast(data.message || 'Dữ liệu không hợp lệ');
      }
    });

    window.toggleComplete = async (id, currentStatus) => {
      const nextStatus = currentStatus === 'completed' ? 'pending' : 'completed';
      const res = await fetch(\`\${API_URL}/\${id}\`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus })
      });
      if (res.ok) {
        showToast('Đã cập nhật trạng thái');
        loadTasks();
      }
    };

    window.deleteTask = async (id) => {
      const res = await fetch(\`\${API_URL}/\${id}\`, { method: 'DELETE' });
      if (res.ok) {
        showToast('Đã xóa công việc');
        loadTasks();
      }
    };

    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        loadTasks(btn.dataset.query);
      });
    });

    document.getElementById('refreshBtn').addEventListener('click', () => loadTasks());

    loadTasks();
  </script>
</body>
</html>`;

app.get('/', (req, res) => {
  res.status(200).type('html').send(renderHtmlUi());
});

app.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API Quản lý công việc cá nhân đang hoạt động',
    endpoints: [
      'GET /api/tasks',
      'GET /api/tasks/:id',
      'POST /api/tasks',
      'PUT /api/tasks/:id',
      'DELETE /api/tasks/:id',
      'GET /api/tasks?status=completed',
      'GET /api/tasks?priority=high'
    ]
  });
});

app.use('/api/tasks', taskRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Không tìm thấy đường dẫn yêu cầu'
  });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'JSON gửi lên không hợp lệ'
    });
  }
  return res.status(500).json({
    success: false,
    message: 'Lỗi hệ thống nội bộ',
    error: err.message
  });
});

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('Đã kết nối MongoDB thành công');
    app.listen(PORT, () => {
      console.log(`Server đang chạy tại http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Lỗi kết nối MongoDB:', err.message);
    process.exit(1);
  });