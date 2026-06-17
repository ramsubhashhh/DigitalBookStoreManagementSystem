// middlewares/adminMiddleware.js
// This middleware checks if the logged-in user is an admin

// admin - only allows users with role 'admin' to proceed
const admin = (req, res, next) => {
  // req.user is set by authMiddleware (protect)
  if (req.user && req.user.role === 'admin') {
    next(); // User is admin, allow access
  } else {
    // User is not admin, deny access
    res.status(403).json({ message: 'Access denied. Admins only.' });
  }
};

module.exports = { admin };
