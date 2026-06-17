// config/db.js
// This file connects our app to MongoDB database

const mongoose = require('mongoose');

// connectDB function - connects to MongoDB
const connectDB = async () => {
  try {
    // mongoose.connect() - establishes connection to MongoDB
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // If connection fails, print error and stop the app
    console.error(`Error: ${error.message}`);
    process.exit(1); // Exit with failure
  }
};

module.exports = connectDB;
