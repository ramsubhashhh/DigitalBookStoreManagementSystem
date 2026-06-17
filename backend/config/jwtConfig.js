// config/jwtConfig.js
// JWT (JSON Web Token) configuration settings

module.exports = {
  // Secret key used to sign the token (keep this private!)
  secret: process.env.JWT_SECRET || 'bookstore_secret_key',

  // Token expires in 7 days
  expiresIn: process.env.JWT_EXPIRE || '7d'
};
