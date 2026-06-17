// controllers/bookController.js
// Handles all book-related operations (CRUD)

const Book = require('../models/Book');

// @desc    Get all books (with optional search)
// @route   GET /api/books
// @access  Public
const getAllBooks = async (req, res) => {
  try {
    // Get search keyword from query params, e.g. /api/books?keyword=harry
    const keyword = req.query.keyword
      ? { title: { $regex: req.query.keyword, $options: 'i' } } // Case-insensitive search
      : {};

    const books = await Book.find({ ...keyword });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single book by ID
// @route   GET /api/books/:id
// @access  Public
const getBookById = async (req, res) => {
  try {
    // req.params.id - gets the :id from the URL
    const book = await Book.findById(req.params.id);
    if (book) {
      res.json(book);
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new book
// @route   POST /api/books
// @access  Private/Admin
const createBook = async (req, res) => {
  try {
    const { title, author, description, price, category, coverImage, stock } = req.body;

    // Create book in MongoDB
    const book = await Book.create({
      title, author, description, price, category, coverImage, stock
    });

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a book
// @route   PUT /api/books/:id
// @access  Private/Admin
const updateBook = async (req, res) => {
  try {
    // findByIdAndUpdate() - finds document and updates it
    // { new: true } - returns the updated document
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (book) {
      res.json(book);
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a book
// @route   DELETE /api/books/:id
// @access  Private/Admin
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (book) {
      res.json({ message: 'Book deleted successfully' });
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllBooks, getBookById, createBook, updateBook, deleteBook };
