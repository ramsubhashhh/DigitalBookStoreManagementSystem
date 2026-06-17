// seedBooks.js
// Run this script to populate the database with 10 sample books
// Usage: node seedBooks.js

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Book = require('./models/Book');
const connectDB = require('./config/db');



dotenv.config();



const sampleBooks = [
  {
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    description: 'A philosophical novel about following your dreams.',
    price: 299,
    category: 'Fiction',
    coverImage: 'https://images-na.ssl-images-amazon.com/images/I/71aFt4%2BOTOL.jpg',
    stock: 50,
    ratings: 4.7,
    numReviews: 230
  },
  {
    title: 'Atomic Habits',
    author: 'James Clear',
    description: 'Practical guide to building good habits and breaking bad ones.',
    price: 499,
    category: 'Non-Fiction',
    coverImage: 'https://m.media-amazon.com/images/I/91bYsX41DVL.jpg',
    stock: 35,
    ratings: 4.9,
    numReviews: 410
  },
  {
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    description: 'Explains the universe from Big Bang to black holes.',
    price: 399,
    category: 'Science',
    coverImage: 'https://m.media-amazon.com/images/I/71UypkUjStL.jpg',
    stock: 20,
    ratings: 4.8,
    numReviews: 175
  },
  {
    title: 'Clean Code',
    author: 'Robert C. Martin',
    description: 'Handbook of agile software craftsmanship.',
    price: 649,
    category: 'Technology',
    coverImage: 'https://m.media-amazon.com/images/I/41xShlnTZTL.jpg',
    stock: 28,
    ratings: 4.6,
    numReviews: 198
  },
  {
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    description: 'Explores history and evolution of humans.',
    price: 549,
    category: 'History',
    coverImage: 'https://m.media-amazon.com/images/I/713jIoMO3UL.jpg',
    stock: 40,
    ratings: 4.8,
    numReviews: 320
  },
  {
    title: 'Steve Jobs',
    author: 'Walter Isaacson',
    description: 'Biography of Steve Jobs based on interviews.',
    price: 599,
    category: 'Biography',
    coverImage: 'https://images-na.ssl-images-amazon.com/images/I/81VStYnDGrL.jpg',
    stock: 22,
    ratings: 4.5,
    numReviews: 260
  },
  {
    title: 'Harry Potter and the Philosopher\'s Stone',
    author: 'J.K. Rowling',
    description: 'Story of a young wizard discovering magic.',
    price: 349,
    category: 'Fiction',
    coverImage: 'https://m.media-amazon.com/images/I/81YOuOGFCJL.jpg',
    stock: 60,
    ratings: 4.9,
    numReviews: 520
  },
  
  {
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    description: 'Lessons on wealth, greed, and financial behavior.',
    price: 449,
    category: 'Non-Fiction',
    coverImage: 'https://m.media-amazon.com/images/I/71TRUbzcvaL.jpg',
    stock: 38,
    ratings: 4.7,
    numReviews: 285
  },

{
  title: 'The Pragmatic Programmer',
  author: 'Andrew Hunt',
  description: 'A book about best practices and mindset for becoming a better programmer.',
  price: 599,
  category: 'Technology',
  coverImage: 'https://m.media-amazon.com/images/I/41as+WafrFL.jpg',
  stock: 25,
  ratings: 4.7,
  numReviews: 210
},
{
  title: 'Long Walk to Freedom',
  author: 'Nelson Mandela',
  description: 'Autobiography of Nelson Mandela and his struggle against apartheid.',
  price: 499,
  category: 'Biography',
  coverImage: 'https://m.media-amazon.com/images/I/81h2gWPTYJL.jpg',
  stock: 30,
  ratings: 4.8,
  numReviews: 275
}
];


const seedData = async () => {
  try {
    await connectDB();

    // Remove existing books (optional — comment out to keep existing books)
    await Book.deleteMany({});
    console.log('Existing books cleared.');

    // Insert sample books
    const insertedBooks = await Book.insertMany(sampleBooks);
    console.log(`✅ Successfully seeded ${insertedBooks.length} books!`);

    insertedBooks.forEach((book, i) => {
      console.log(`  ${i + 1}. ${book.title} by ${book.author} — ₹${book.price}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
};
seedData();

