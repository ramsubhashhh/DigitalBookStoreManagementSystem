// controllers/orderController.js
// Handles order placement and management

const Order = require('../models/Order');
const Book = require('../models/Book');

// @desc    Place a new order
// @route   POST /api/orders
// @access  Private (Customers)
const createOrder = async (req, res) => {
  try {
    const { orderItems, shippingAddress } = req.body;

    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ message: 'No order items provided' });
    }

    // Calculate total price and validate / decrement stock
    let totalPrice = 0;
    for (const item of orderItems) {
      totalPrice += item.price * item.quantity;

      // Validate stock availability and decrement atomically
      const book = await Book.findById(item.book);
      if (!book) {
        return res.status(404).json({ message: `Book not found: ${item.title}` });
      }
      if (book.stock < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for "${book.title}". Only ${book.stock} left.`
        });
      }
      // Decrement stock
      await Book.findByIdAndUpdate(item.book, { $inc: { stock: -item.quantity } });
    }

    // Create order linked to the logged-in user
    const order = await Order.create({
      user: req.user._id,
      orderItems,
      totalPrice,
      shippingAddress
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged-in user's orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res) => {
  try {
    // Find all orders where user field matches logged-in user's ID
    const orders = await Order.find({ user: req.user._id }).populate('orderItems.book', 'title coverImage');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all orders (Admin)
// @route   GET /api/orders
// @access  Private/Admin
const getAllOrders = async (req, res) => {
  try {
    // .populate() - replaces user ID with actual user data
    const orders = await Order.find({}).populate('user', 'name email');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update order status (Admin)
// @route   PUT /api/orders/:id
// @access  Private/Admin
const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (order) {
      res.json(order);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createOrder, getMyOrders, getAllOrders, updateOrderStatus };
