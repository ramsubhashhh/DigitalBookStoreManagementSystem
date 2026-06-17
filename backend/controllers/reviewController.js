// controllers/reviewController.js
// Handles book reviews and ratings

const Review = require('../models/Review');
const Book = require('../models/Book');

// @desc    Add a review for a book
// @route   POST /api/reviews
// @access  Private (Customers)
const addReview = async (req, res) => {
  try {
    const { bookId, rating, comment } = req.body;

    // Check if user already reviewed this book
    const alreadyReviewed = await Review.findOne({
      user: req.user._id,
      book: bookId
    });

    if (alreadyReviewed) {
      return res.status(400).json({ message: 'You have already reviewed this book' });
    }

    // Create new review
    const review = await Review.create({
      user: req.user._id,
      book: bookId,
      rating,
      comment
    });

    // Update book's average rating
    const allReviews = await Review.find({ book: bookId });
    const totalRating = allReviews.reduce((sum, r) => sum + r.rating, 0);
    const avgRating = totalRating / allReviews.length;

    // Update book with new average rating and review count
    await Book.findByIdAndUpdate(bookId, {
      ratings: avgRating,
      numReviews: allReviews.length
    });

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all reviews for a book
// @route   GET /api/reviews/:bookId
// @access  Public
const getBookReviews = async (req, res) => {
  try {
    // .populate('user', 'name') - replaces user ID with user's name
    const reviews = await Review.find({ book: req.params.bookId })
      .populate('user', 'name');
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a review (Admin only)
// @route   DELETE /api/reviews/:id
// @access  Private/Admin
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (review) {
      res.json({ message: 'Review deleted' });
    } else {
      res.status(404).json({ message: 'Review not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addReview, getBookReviews, deleteReview };
