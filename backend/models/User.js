// models/User.js
// This defines the structure of a User in MongoDB

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Define what fields a User document will have
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'], // Name is mandatory
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true, // No two users can have same email
    lowercase: true
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6
  },
  role: {
    type: String,
    enum: ['customer', 'admin'], // Role can only be 'customer' or 'admin'
    default: 'customer'
  }
}, {
  timestamps: true // Automatically adds createdAt and updatedAt fields
});

// Before saving user, encrypt the password (called a "pre-save hook")
userSchema.pre('save', async function (next) {
  // Only hash password if it was modified
  if (!this.isModified('password')) return next();

  // bcrypt.genSalt() - generates a random salt (extra security)
  const salt = await bcrypt.genSalt(10);

  // bcrypt.hash() - hashes the password with the salt
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare entered password with stored hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Create and export the User model
module.exports = mongoose.model('User', userSchema);
