let books = [
  {
    ma: 'S001',
    ten: 'Clean Code',
    tacGia: 'Robert C. Martin',
    theLoai: 'Công nghệ thông tin',
    namXuatBan: 2008,
    soLuong: 12
  },
  {
    ma: 'S002',
    ten: 'The Pragmatic Programmer',
    tacGia: 'Andrew Hunt, David Thomas',
    theLoai: 'Công nghệ thông tin',
    namXuatBan: 1999,
    soLuong: 8
  },
  {
    ma: 'S003',
    ten: 'Design Patterns',
    tacGia: 'Erich Gamma',
    theLoai: 'Công nghệ thông tin',
    namXuatBan: 1994,
    soLuong: 6
  },
  {
    ma: 'S004',
    ten: 'Nhà Giả Kim',
    tacGia: 'Paulo Coelho',
    theLoai: 'Văn học',
    namXuatBan: 1988,
    soLuong: 20
  },
  {
    ma: 'S005',
    ten: 'Mắt Biếc',
    tacGia: 'Nguyễn Nhật Ánh',
    theLoai: 'Văn học',
    namXuatBan: 1990,
    soLuong: 15
  },
  {
    ma: 'S006',
    ten: 'Đắc Nhân Tâm',
    tacGia: 'Dale Carnegie',
    theLoai: 'Kỹ năng sống',
    namXuatBan: 1936,
    soLuong: 25
  },
  {
    ma: 'S007',
    ten: 'Tư Duy Nhanh Và Chậm',
    tacGia: 'Daniel Kahneman',
    theLoai: 'Tâm lý - Kinh tế',
    namXuatBan: 2011,
    soLuong: 9
  },
  {
    ma: 'S008',
    ten: 'Sapiens: Lược Sử Loài Người',
    tacGia: 'Yuval Noah Harari',
    theLoai: 'Lịch sử',
    namXuatBan: 2011,
    soLuong: 11
  },
  {
    ma: 'S009',
    ten: 'Atomic Habits',
    tacGia: 'James Clear',
    theLoai: 'Kỹ năng sống',
    namXuatBan: 2018,
    soLuong: 18
  },
  {
    ma: 'S010',
    ten: 'Lược Sử Thời Gian',
    tacGia: 'Stephen Hawking',
    theLoai: 'Khoa học',
    namXuatBan: 1988,
    soLuong: 7
  },
  {
    ma: 'S011',
    ten: 'Refactoring',
    tacGia: 'Martin Fowler',
    theLoai: 'Công nghệ thông tin',
    namXuatBan: 2018,
    soLuong: 5
  }
];

function getAll() {
  return books;
}

function findByMa(ma) {
  return books.find((b) => b.ma.toLowerCase() === ma.trim().toLowerCase());
}

function search(keyword = '', theLoai = '') {
  const kw = keyword.trim().toLowerCase();
  const tl = theLoai.trim().toLowerCase();

  return books.filter((b) => {
    const matchKeyword =
      !kw ||
      b.ma.toLowerCase().includes(kw) ||
      b.ten.toLowerCase().includes(kw) ||
      b.tacGia.toLowerCase().includes(kw);

    const matchCategory = !tl || tl === 'all' || b.theLoai.toLowerCase() === tl;
    return matchKeyword && matchCategory;
  });
}

function getCategories() {
  return [...new Set(books.map((b) => b.theLoai))];
}

function create(bookData) {
  books.push(bookData);
  return bookData;
}

function update(ma, updatedData) {
  const index = books.findIndex((b) => b.ma.toLowerCase() === ma.trim().toLowerCase());
  if (index === -1) return null;
  books[index] = { ...books[index], ...updatedData, ma: books[index].ma };
  return books[index];
}

function remove(ma) {
  const index = books.findIndex((b) => b.ma.toLowerCase() === ma.trim().toLowerCase());
  if (index === -1) return false;
  books.splice(index, 1);
  return true;
}

module.exports = {
  getAll,
  findByMa,
  search,
  getCategories,
  create,
  update,
  remove
};