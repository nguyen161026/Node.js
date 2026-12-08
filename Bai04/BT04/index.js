const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình Pug template engine
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Middleware đọc dữ liệu từ biểu mẫu POST (application/x-www-form-urlencoded) và JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Hàm xếp loại học tập dựa trên điểm trung bình thang 10
const getAcademicGrade = (avg) => {
  if (avg >= 8.5) return 'Giỏi';
  if (avg >= 7.0) return 'Khá';
  if (avg >= 5.0) return 'Trung bình';
  return 'Yếu';
};

// Hàm kiểm tra và chuẩn hóa dữ liệu đầu vào
const validateStudentInput = ({ fullName, regularScore, midtermScore, finalScore }) => {
  const errors = [];
  const trimmedName = typeof fullName === 'string' ? fullName.trim() : '';

  if (!trimmedName) {
    errors.push('Họ và tên không được để trống.');
  } else if (trimmedName.length < 2) {
    errors.push('Họ và tên phải có ít nhất 2 ký tự.');
  }

  const parseScore = (rawValue, label) => {
    if (rawValue === undefined || rawValue === null || String(rawValue).trim() === '') {
      errors.push(`${label} không được để trống.`);
      return null;
    }
    const num = Number(String(rawValue).trim().replace(',', '.'));
    if (Number.isNaN(num) || !Number.isFinite(num)) {
      errors.push(`${label} phải là một giá trị số hợp lệ.`);
      return null;
    }
    if (num < 0 || num > 10) {
      errors.push(`${label} phải nằm trong khoảng từ 0 đến 10.`);
      return null;
    }
    return num;
  };

  const reg = parseScore(regularScore, 'Điểm thường xuyên');
  const mid = parseScore(midtermScore, 'Điểm giữa kỳ');
  const fin = parseScore(finalScore, 'Điểm cuối kỳ');

  return {
    errors,
    cleanData: {
      fullName: trimmedName,
      regularScore: reg,
      midtermScore: mid,
      finalScore: fin
    }
  };
};

// Route GET /: Hiển thị biểu mẫu nhập điểm
app.get('/', (req, res) => {
  res.render('index', {
    title: 'Nhập điểm sinh viên',
    formData: {},
    errors: [],
    result: null
  });
});

// Route POST /calculate: Tiếp nhận dữ liệu biểu mẫu, tính điểm trung bình và xếp loại
app.post('/calculate', (req, res, next) => {
  try {
    const { errors, cleanData } = validateStudentInput(req.body);

    if (errors.length > 0) {
      return res.status(400).render('index', {
        title: 'Kiểm tra lại dữ liệu nhập',
        formData: req.body,
        errors,
        result: null
      });
    }

    const rawAverage =
      cleanData.regularScore * 0.2 +
      cleanData.midtermScore * 0.3 +
      cleanData.finalScore * 0.5;

    const averageScore = Number(rawAverage.toFixed(2));
    const grade = getAcademicGrade(averageScore);

    return res.status(200).render('index', {
      title: 'Kết quả tính điểm',
      formData: cleanData,
      errors: [],
      result: {
        fullName: cleanData.fullName,
        regularScore: cleanData.regularScore,
        midtermScore: cleanData.midtermScore,
        finalScore: cleanData.finalScore,
        averageScore,
        grade
      }
    });
  } catch (err) {
    next(err);
  }
});

// Middleware xử lý đường dẫn không tồn tại (404)
app.use((req, res, next) => {
  const err = new Error(`Không tìm thấy đường dẫn: ${req.originalUrl}`);
  err.statusCode = 404;
  next(err);
});

// Middleware xử lý lỗi tập trung (Error-handling Middleware)
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  console.error(`[ERROR ${statusCode}] ${err.message}`);

  res.status(statusCode).render('error', {
    title: `Lỗi ${statusCode}`,
    statusCode,
    message: statusCode === 404
      ? `Đường dẫn "${req.originalUrl}" không tồn tại trên hệ thống.`
      : 'Đã xảy ra lỗi trong quá trình xử lý dữ liệu trên máy chủ.'
  });
});

app.listen(PORT, () => {
  console.log(`Server Bt04 đang chạy tại http://localhost:${PORT}`);
});