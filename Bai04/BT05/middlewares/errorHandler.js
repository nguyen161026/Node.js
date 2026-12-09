function notFoundHandler(req, res, next) {
  res.status(404).render('error', {
    title: 'Không tìm thấy trang (404)',
    statusCode: 404,
    message: `Không tìm thấy đường dẫn "${req.originalUrl}".`
  });
}

function errorHandler(err, req, res, next) {
  console.error('[ERROR]', err.stack || err);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).render('error', {
    title: 'Đã xảy ra lỗi hệ thống',
    statusCode,
    message: err.message || 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.'
  });
}

module.exports = { notFoundHandler, errorHandler };