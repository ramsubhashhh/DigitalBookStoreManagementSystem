// controllers/authController.js
// Handles user registration and login logic

const User = require('../models/User');
const jwt = require('jsonwebtoken');
const jwtConfig = require('../config/jwtConfig');

// Helper function to generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, jwtConfig.secret, { expiresIn: jwtConfig.expiresIn });
};

// Helper validation functions
const isValidName = (name) => /^[A-Za-z\s]+$/.test(name);
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isValidPassword = (password) => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/.test(password);

// @desc    Register a new user (Customer)
// @route   POST /api/auth/register
// @access  Public
const registerCustomer = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!isValidName(name)) {
      return res.status(400).json({ message: 'Name must contain only letters and spaces.' });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Invalid email format.' });
    }
    if (!isValidPassword(password)) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Create new user with role 'customer'
    const user = await User.create({ name, email, password, role: 'customer' });

    // Send back user info and token
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Register a new Admin
// @route   POST /api/auth/register-admin
// @access  Public (In real app, this would be restricted)
const registerAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!isValidName(name)) {
      return res.status(400).json({ message: 'Name must contain only letters and spaces.' });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Invalid email format.' });
    }
    if (!isValidPassword(password)) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'Admin already exists with this email' });
    }

    // Create new user with role 'admin'
    const user = await User.create({ name, email, password, role: 'admin' });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Login user (Customer or Admin)
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // Validation - always respond with a generic message to avoid leaking details
    if (!isValidEmail(email)) {
      return res.status(401).json({ message: 'Invalid Credentials' });
    }
    if (!isValidPassword(password)) {
      return res.status(401).json({ message: 'Invalid Credentials' });
    }

    // Find user by email
    const user = await User.findOne({ email });

    // Check if user exists AND password matches AND role matches
    if (user && (await user.matchPassword(password)) && user.role === role) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id)
      });
    } else {
      res.status(401).json({ message: 'Invalid Credentials' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged-in user's profile
// @route   GET /api/auth/profile
// @access  Private
const getUserProfile = async (req, res) => {
  try {
    // req.user is set by authMiddleware
    const user = await User.findById(req.user._id).select('-password');
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerCustomer, registerAdmin, loginUser, getUserProfile };
