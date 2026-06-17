// models/Review.js
// Customer reviews and ratings for books

const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  book: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Book',
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1, // Minimum rating is 1 star
    max: 5  // Maximum rating is 5 stars
  },
  comment: {
    type: String,
    required: [true, 'Review comment is required']
  }
}, {
  timestamps: true
});

// A user can only review a book once
reviewSchema.index({ user: 1, book: 1 }, { unique: true });

module.exports = mongoose.model('Review', reviewSchema);
