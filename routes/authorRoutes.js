const express = require('express');
const router = express.Router();
const { createAuthors, getAuthors, getAuthorsByID, updateAuthorsByID, deleteAuthorsByID } = require('../controllers/authorController')

router.post('/authors', createAuthors)
router.get('/authors', getAuthors)
router.get('/authors/:id', getAuthorsByID)
router.put('/authors/:id', updateAuthorsByID)
router.delete('/authors/:id', deleteAuthorsByID)

module.exports = router;