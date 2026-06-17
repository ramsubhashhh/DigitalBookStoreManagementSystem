// controllers/inventoryController.js
// Manages book stock/inventory

const Book = require('../models/Book');

// @desc    Get inventory (all books with stock info)
// @route   GET /api/inventory
// @access  Private/Admin
const getInventory = async (req, res) => {
  try {
    // Get all books and show title, stock, author, price
    const books = await Book.find({}).select('title author stock price category');
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update stock for a book
// @route   PUT /api/inventory/:id
// @access  Private/Admin
const updateStock = async (req, res) => {
  try {
    const { stock } = req.body;

    // Find book and update its stock
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { stock },
      { new: true }
    );

    if (book) {
      res.json({ message: 'Stock updated successfully', book });
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getInventory, updateStock };
