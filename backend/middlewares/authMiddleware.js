// middlewares/authMiddleware.js
// This middleware checks if the user is logged in before allowing access

const jwt = require('jsonwebtoken');
const User = require('../models/User');
const jwtConfig = require('../config/jwtConfig');

// protect - checks if request has a valid JWT token
const protect = async (req, res, next) => {
  let token;

  // Check if token is in the Authorization header
  // Token format: "Bearer <token>"
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Extract the token from "Bearer <token>"
      token = req.headers.authorization.split(' ')[1];

      // jwt.verify() - checks if token is valid and not expired
      const decoded = jwt.verify(token, jwtConfig.secret);

      // Find the user from the token's user id
      // .select('-password') means don't include password in result
      req.user = await User.findById(decoded.id).select('-password');

      next(); // Allow request to continue
    } catch (error) {
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token provided' });
  }
};

module.exports = { protect };
