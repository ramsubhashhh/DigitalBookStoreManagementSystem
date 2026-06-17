// models/Book.js
// This defines the structure of a Book in MongoDB

const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Book title is required'],
    trim: true
  },
  author: {
    type: String,
    required: [true, 'Author name is required']
  },
  description: {
    type: String,
    required: [true, 'Book description is required']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0
  },
  category: {
    type: String,
    required: true,
    enum: ['Fiction', 'Non-Fiction', 'Science', 'Technology', 'History', 'Biography', 'Children', 'Other']
  },
  coverImage: {
    type: String,
    default: 'https://via.placeholder.com/200x300?text=Book+Cover' // Default placeholder image
  },
  stock: {
    type: Number,
    default: 0,
    min: 0
  },
  ratings: {
    type: Number,
    default: 0
  },
  numReviews: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Book', bookSchema);
