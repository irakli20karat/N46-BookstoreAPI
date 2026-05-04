const express = require('express');
const router = express.Router();
const { createBooks, getBooks, getBooksByID, updateBooksByID, deleteBooksByID } = require('../controllers/bookController')

router.post('/books', createBooks)
router.get('/books', getBooks)
router.get('/books/:id', getBooksByID)
router.put('/books/:id', updateBooksByID)
router.delete('/books/:id', deleteBooksByID)

module.exports = router;
