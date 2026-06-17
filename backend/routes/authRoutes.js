// routes/authRoutes.js
// Defines URL endpoints for authentication

const express = require('express');
const router = express.Router();
const { registerCustomer, registerAdmin, loginUser, getUserProfile } = require('../controllers/authController');
const { protect } = require('../middlewares/authMiddleware');

// POST /api/auth/register - Register new customer
router.post('/register', registerCustomer);

// POST /api/auth/register-admin - Register new admin
router.post('/register-admin', registerAdmin);

// POST /api/auth/login - Login (customer or admin)
router.post('/login', loginUser);

// GET /api/auth/profile - Get current user profile (must be logged in)
router.get('/profile', protect, getUserProfile);

module.exports = router;
