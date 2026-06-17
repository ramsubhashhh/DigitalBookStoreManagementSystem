// routes/reviewRoutes.js
const express = require('express');
const router = express.Router();
const { addReview, getBookReviews, deleteReview } = require('../controllers/reviewController');
const { protect } = require('../middlewares/authMiddleware');
const { admin } = require('../middlewares/adminMiddleware');

// POST /api/reviews - Add a review (logged in customers)
router.post('/', protect, addReview);

// GET /api/reviews/:bookId - Get reviews for a book (public)
router.get('/:bookId', getBookReviews);

// DELETE /api/reviews/:id - Delete review (admin)
router.delete('/:id', protect, admin, deleteReview);

module.exports = router;
