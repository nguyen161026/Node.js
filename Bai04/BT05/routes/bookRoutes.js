const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const validateBook = require('../middlewares/validateBook');

router.get('/', bookController.index);
router.get('/books/create', bookController.showCreateForm);
router.post('/books', validateBook(true), bookController.createBook);
router.get('/books/:ma', bookController.showDetail);
router.get('/books/:ma/edit', bookController.showEditForm);
router.post('/books/:ma/edit', validateBook(false), bookController.updateBook);
router.post('/books/:ma/delete', bookController.deleteBook);

module.exports = router;