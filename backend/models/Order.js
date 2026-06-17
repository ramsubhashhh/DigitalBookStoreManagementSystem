// models/Order.js
// This defines the structure of an Order in MongoDB

const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  // Reference to the user who placed the order
  user: {
    type: mongoose.Schema.Types.ObjectId, // Links to User model by ID
    ref: 'User',
    required: true
  },
  // Array of books in the order
  orderItems: [
    {
      book: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Book', // Links to Book model
        required: true
      },
      title: String,
      price: Number,
      quantity: {
        type: Number,
        required: true,
        min: 1
      }
    }
  ],
  totalPrice: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'],
    default: 'pending'
  },
  shippingAddress: {
    address: String,
    city: String,
    pincode: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Order', orderSchema);
