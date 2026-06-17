// pages/BookDetails.jsx
// Shows detailed info about a single book + reviews

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReviewCard from '../components/ReviewCard';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import '../assets/styles/book.css';

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, getLiveStock } = useCart();
  const { userInfo } = useAuth();

  const isAdmin = userInfo && userInfo.role === 'admin';

  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewMsg, setReviewMsg] = useState('');
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Always fetch fresh book data from DB so stock is accurate
        const { data: bookData } = await api.get(`/books/${id}`);
        setBook(bookData);
        const { data: reviewData } = await api.get(`/reviews/${id}`);
        setReviews(reviewData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  // Admin always sees the real DB stock (book.stock fetched fresh from server above).
  // Customer sees live stock adjusted for items already added to their cart this session.
  const liveStock = book
    ? (isAdmin ? book.stock : getLiveStock(book._id, book.stock))
    : 0;

  const handleAddToCart = () => {
    if (!userInfo) {
      navigate('/login-customer');
      return;
    }
    if (liveStock <= 0) return;
    addToCart(book);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    try {
      await api.post('/reviews', { bookId: id, rating, comment });
      setReviewMsg('Review submitted successfully!');
      setComment('');
      const { data } = await api.get(`/reviews/${id}`);
      setReviews(data);
    } catch (err) {
      setReviewMsg(err.response?.data?.message || 'Failed to submit review');
    }
  };

  const renderStars = (r) => '★'.repeat(Math.floor(r || 0)) + '☆'.repeat(5 - Math.floor(r || 0));

  if (loading) return (
    <div className="loading-screen">
      <div className="loading-spinner"></div>
      <p>Loading book details...</p>
    </div>
  );
  if (!book) return <p className="loading">Book not found.</p>;

  return (
    <div className="page-wrapper">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span onClick={() => navigate('/')} className="breadcrumb-link">🏠 Home</span>
        <span className="breadcrumb-sep">›</span>
        <span className="breadcrumb-current">{book.title}</span>
      </div>

      {/* Book Detail Card */}
      <div className="book-detail-card">
        <div className="book-detail-img-wrap">
          <img
            src={book.coverImage || 'https://via.placeholder.com/280x380?text=Book'}
            alt={book.title}
            className="book-detail-img"
          />
          {!isAdmin && liveStock === 0 && <div className="out-of-stock-overlay">Out of Stock</div>}
        </div>

        <div className="book-detail-info">
          {/* Category badge */}
          <span className="category-badge">{book.category}</span>

          <h1 className="book-detail-title">{book.title}</h1>
          <p className="book-detail-author">by <strong>{book.author}</strong></p>

          {/* Rating */}
          {(book.ratings > 0) && (
            <div className="rating-row">
              <span className="stars-display">{renderStars(book.ratings)}</span>
              <span className="rating-count">{book.ratings?.toFixed(1)} ({book.numReviews} review{book.numReviews !== 1 ? 's' : ''})</span>
            </div>
          )}

          <div className="price-tag">₹{book.price}</div>

          <p className="book-detail-description">{book.description}</p>

          {/* Stock Status and Cart — hidden for admin */}
          {!isAdmin && (
            <>
              <div className={`stock-status ${liveStock > 0 ? 'in-stock' : 'no-stock'}`}>
                {liveStock > 0 ? `✓ In Stock — ${liveStock} copies available` : '✗ Out of Stock'}
              </div>

              {/* Action Area */}
              <div className="cart-action-row">
                <button
                  className={`btn-add-cart ${addedToCart ? 'added' : ''}`}
                  onClick={handleAddToCart}
                  disabled={liveStock === 0}
                >
                  {addedToCart ? '✓ Added to Cart!' : liveStock > 0 ? '🛒 Add to Cart' : 'Out of Stock'}
                </button>
                {!userInfo && (
                  <p className="login-hint">
                    <span onClick={() => navigate('/login-customer')} className="link-text">Login</span> to add to cart
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="reviews-section">
        <h2 className="section-title">
          Customer Reviews
          {reviews.length > 0 && <span className="review-count-badge">{reviews.length}</span>}
        </h2>

        {reviews.length === 0 ? (
          <div className="no-reviews">
            <p>📖 No reviews yet. Be the first to share your thoughts!</p>
          </div>
        ) : (
          <div className="reviews-list">
            {reviews.map(review => <ReviewCard key={review._id} review={review} />)}
          </div>
        )}

        {/* Write a Review — only for logged-in customers */}
        {userInfo && userInfo.role === 'customer' && (
          <div className="review-form-card">
            <h3>✍️ Write a Review</h3>
            {reviewMsg && (
              <p className={reviewMsg.includes('success') ? 'success-msg' : 'error-msg'}>{reviewMsg}</p>
            )}
            <div className="review-form-grid">
              <div className="form-group">
                <label>Your Rating</label>
                <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="form-input">
                  {[5, 4, 3, 2, 1].map(r => (
                    <option key={r} value={r}>{'★'.repeat(r)} {r} Star{r > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>
              <div className="form-group form-group-full">
                <label>Your Review</label>
                <textarea
                  className="form-input"
                  placeholder="Share your thoughts about this book..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={4}
                />
              </div>
            </div>
            <button className="btn-primary" onClick={handleSubmitReview}>Submit Review</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookDetails;
