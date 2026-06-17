// routes/orderRoutes.js
const express = require('express');
const router = express.Router();
const { createOrder, getMyOrders, getAllOrders, updateOrderStatus } = require('../controllers/orderController');
const { protect } = require('../middlewares/authMiddleware');
const { admin } = require('../middlewares/adminMiddleware');

// POST /api/orders - Create order (logged in users)
router.post('/', protect, createOrder);

// GET /api/orders/myorders - Get my orders
router.get('/myorders', protect, getMyOrders);

// GET /api/orders - Get all orders (admin)
router.get('/', protect, admin, getAllOrders);

// PUT /api/orders/:id - Update order status (admin)
router.put('/:id', protect, admin, updateOrderStatus);

module.exports = router;
