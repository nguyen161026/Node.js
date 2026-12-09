const BookModel = require('../models/bookModel');

exports.index = (req, res, next) => {
  try {
    const q = (req.query.q || '').trim();
    const category = (req.query.category || 'all').trim();
    const books = BookModel.search(q, category);
    const categories = BookModel.getCategories();

    res.render('index', {
      title: 'Danh sách sách',
      books,
      categories,
      q,
      category,
      message: req.query.msg || null
    });
  } catch (err) {
    next(err);
  }
};

exports.showDetail = (req, res, next) => {
  try {
    const book = BookModel.findByMa(req.params.ma);
    if (!book) {
      return res.status(404).render('error', {
        title: 'Không tìm thấy sách',
        statusCode: 404,
        message: `Không tìm thấy sách có mã "${req.params.ma}".`
      });
    }
    res.render('detail', { title: `Chi tiết: ${book.ten}`, book });
  } catch (err) {
    next(err);
  }
};

exports.showCreateForm = (req, res) => {
  res.render('create', {
    title: 'Thêm sách mới',
    errors: [],
    formData: {}
  });
};

exports.createBook = (req, res, next) => {
  try {
    if (req.validationErrors && req.validationErrors.length > 0) {
      return res.status(400).render('create', {
        title: 'Thêm sách mới',
        errors: req.validationErrors,
        formData: req.body
      });
    }

    BookModel.create(req.validatedData);
    res.redirect('/?msg=' + encodeURIComponent('Đã thêm sách mới thành công.'));
  } catch (err) {
    next(err);
  }
};

exports.showEditForm = (req, res, next) => {
  try {
    const book = BookModel.findByMa(req.params.ma);
    if (!book) {
      return res.status(404).render('error', {
        title: 'Không tìm thấy sách',
        statusCode: 404,
        message: `Không tìm thấy sách có mã "${req.params.ma}" để chỉnh sửa.`
      });
    }

    res.render('edit', {
      title: `Sửa sách: ${book.ten}`,
      errors: [],
      formData: book
    });
  } catch (err) {
    next(err);
  }
};

exports.updateBook = (req, res, next) => {
  try {
    const existing = BookModel.findByMa(req.params.ma);
    if (!existing) {
      return res.status(404).render('error', {
        title: 'Không tìm thấy sách',
        statusCode: 404,
        message: `Không tìm thấy sách có mã "${req.params.ma}".`
      });
    }

    if (req.validationErrors && req.validationErrors.length > 0) {
      return res.status(400).render('edit', {
        title: `Sửa sách: ${existing.ten}`,
        errors: req.validationErrors,
        formData: { ...existing, ...req.body }
      });
    }

    BookModel.update(req.params.ma, req.validatedData);
    res.redirect('/?msg=' + encodeURIComponent('Đã cập nhật thông tin sách.'));
  } catch (err) {
    next(err);
  }
};

exports.deleteBook = (req, res, next) => {
  try {
    const deleted = BookModel.remove(req.params.ma);
    if (!deleted) {
      return res.status(404).render('error', {
        title: 'Không tìm thấy sách',
        statusCode: 404,
        message: `Không tìm thấy sách có mã "${req.params.ma}" để xóa.`
      });
    }

    res.redirect('/?msg=' + encodeURIComponent('Đã xóa sách thành công.'));
  } catch (err) {
    next(err);
  }
};