const BookModel = require('../models/bookModel');

function validateBook(isCreate = true) {
  return (req, res, next) => {
    const errors = [];
    const currentYear = new Date().getFullYear();

    const ma = (req.body.ma || '').trim();
    const ten = (req.body.ten || '').trim();
    const tacGia = (req.body.tacGia || '').trim();
    const theLoai = (req.body.theLoai || '').trim();
    const namXuatBan = Number(req.body.namXuatBan);
    const soLuong = Number(req.body.soLuong);

    if (isCreate) {
      if (!ma) {
        errors.push('Mã sách không được để trống.');
      } else if (!/^[A-Za-z0-9_-]{2,15}$/.test(ma)) {
        errors.push('Mã sách chỉ gồm chữ, số, gạch ngang hoặc gạch dưới (2-15 ký tự).');
      } else if (BookModel.findByMa(ma)) {
        errors.push(`Mã sách "${ma}" đã tồn tại.`);
      }
    }

    if (!ten || ten.length < 2) {
      errors.push('Tên sách phải có ít nhất 2 ký tự.');
    }

    if (!tacGia || tacGia.length < 2) {
      errors.push('Tên tác giả phải có ít nhất 2 ký tự.');
    }

    if (!theLoai) {
      errors.push('Thể loại không được để trống.');
    }

    if (!Number.isInteger(namXuatBan) || namXuatBan < 1000 || namXuatBan > currentYear) {
      errors.push(`Năm xuất bản phải là số nguyên từ 1000 đến ${currentYear}.`);
    }

    if (!Number.isInteger(soLuong) || soLuong < 0) {
      errors.push('Số lượng phải là số nguyên lớn hơn hoặc bằng 0.');
    }

    req.validatedData = {
      ma,
      ten,
      tacGia,
      theLoai,
      namXuatBan,
      soLuong
    };

    if (errors.length > 0) {
      req.validationErrors = errors;
    }

    next();
  };
}

module.exports = validateBook;