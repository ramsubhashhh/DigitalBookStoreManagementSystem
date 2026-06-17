// routes/inventoryRoutes.js
const express = require('express');
const router = express.Router();
const { getInventory, updateStock } = require('../controllers/inventoryController');
const { protect } = require('../middlewares/authMiddleware');
const { admin } = require('../middlewares/adminMiddleware');

// GET /api/inventory - View inventory (admin)
router.get('/', protect, admin, getInventory);

// PUT /api/inventory/:id - Update stock (admin)
router.put('/:id', protect, admin, updateStock);

module.exports = router;
