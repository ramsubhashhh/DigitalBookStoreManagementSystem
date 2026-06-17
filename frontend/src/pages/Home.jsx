// pages/Home.jsx
import { useState, useEffect } from 'react';
import BookCard from '../components/BookCard';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import '../assets/styles/book.css';
import '../assets/styles/main.css';
import '../assets/styles/home.css';

const Home = () => {
  const [books, setBooks] = useState([]);
  const [allBooks, setAllBooks] = useState([]);
  const [displayedBooks, setDisplayedBooks] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { registerStock } = useCart();

  useEffect(() => { fetchBooks(); }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/books');
      setBooks(data);
      setAllBooks(data);
      setDisplayedBooks(data);
      registerStock(data);
    } catch (err) {
      setError('Failed to load books. Please check if the server is running.');
    } finally {
      setLoading(false);
    }
  };

  // Live client-side filtering while typing (case-insensitive)
  const doFilter = (kw) => {
    const q = (kw || '').trim().toLowerCase();
    if (!q) {
      setDisplayedBooks(allBooks);
      return;
    }
    const filtered = allBooks.filter(b =>
      (b.title || '').toLowerCase().includes(q) ||
      (b.author || '').toLowerCase().includes(q)
    );
    setDisplayedBooks(filtered);
  };

  // Keep a simple search handler for button / Enter key (delegates to doFilter)
  const handleSearch = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    doFilter(keyword);
  };

  const handleClearSearch = () => {
    setKeyword('');
    setDisplayedBooks(allBooks);
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-inner">
          <h1 className="hero-title">📚 Digital Bookstore</h1>
          <p className="hero-subtitle">
            Discover your next great read from our curated collection of books across every genre.
          </p>

          {/* Search Bar */}
          <div className="search-bar">
            <input
              type="text"
              className="search-input"
              placeholder="Search books by title..."
              value={keyword}
              onChange={(e) => { setKeyword(e.target.value); doFilter(e.target.value); }}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch(e)}
            />
            <button className="search-btn" onClick={handleSearch}>
              🔍 Search
            </button>
            {keyword && (
              <button className="search-clear-btn" onClick={handleClearSearch}>✕</button>
            )}
          </div>
        </div>
      </div>

      {/* Books Section */}
      <div className="page-wrapper">
        {loading ? (
          <div className="loading-screen">
            <div className="loading-spinner"></div>
            <p>Loading books...</p>
          </div>
        ) : error ? (
          <p className="error-msg">{error}</p>
        ) : displayedBooks.length === 0 ? (
          <div className="no-reviews">
            <p>No books found matching your search. Try a different keyword.</p>
          </div>
        ) : (
          <>
            <div className="books-meta-row">
              <p className="books-count-text">
                Showing <strong>{displayedBooks.length}</strong> book{displayedBooks.length !== 1 ? 's' : ''}
              </p>
            </div>
            <div className="books-grid">
              {displayedBooks.map(book => (
                <BookCard key={book._id} book={book} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
