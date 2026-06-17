// routes/bookRoutes.js
// Defines URL endpoints for book operations

const express = require('express');
const router = express.Router();
const { getAllBooks, getBookById, createBook, updateBook, deleteBook } = require('../controllers/bookController');
const { protect } = require('../middlewares/authMiddleware');
const { admin } = require('../middlewares/adminMiddleware');

// GET /api/books - Get all books (public)
// POST /api/books - Create book (admin only)
router.route('/')
  .get(getAllBooks)
  .post(protect, admin, createBook); // protect + admin means: must be logged in AND be admin

// GET /api/books/:id - Get single book (public)
// PUT /api/books/:id - Update book (admin only)
// DELETE /api/books/:id - Delete book (admin only)
router.route('/:id')
  .get(getBookById)
  .put(protect, admin, updateBook)
  .delete(protect, admin, deleteBook);

module.exports = router;
