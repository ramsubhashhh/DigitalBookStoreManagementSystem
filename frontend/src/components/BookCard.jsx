// components/BookCard.jsx
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import '../assets/styles/book.css';

const BookCard = ({ book }) => {
  const { addToCart, getLiveStock } = useCart();
  const { userInfo } = useAuth();
  const navigate = useNavigate();

  const isAdmin = userInfo && userInfo.role === 'admin';
  const liveStock = getLiveStock(book._id, book.stock);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (!userInfo) { navigate('/login-customer'); return; }
    if (liveStock <= 0) return;
    addToCart(book);
  };

  const handleCardClick = () => navigate(`/books/${book._id}`);

  const renderStars = (rating) =>
    '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating));

  return (
    <div className="book-card" onClick={handleCardClick}>
      <div className="book-card-img-wrap">
        <img
          src={book.coverImage || 'https://via.placeholder.com/200x300?text=Book'}
          alt={book.title}
          className="book-card-img"
        />
        {liveStock === 0 && <div className="card-out-of-stock">Out of Stock</div>}
        {liveStock > 0 && liveStock <= 5 && <div className="card-low-stock">Only {liveStock} left!</div>}
      </div>

      <div className="book-card-body">
        <p className="book-card-title" title={book.title}>{book.title}</p>
        <p className="book-card-author">by {book.author}</p>

        {book.ratings > 0 && (
          <p className="stars book-card-stars">
            {renderStars(book.ratings)}
            <span className="book-card-review-count">({book.numReviews})</span>
          </p>
        )}

        <p className="book-card-price">₹{book.price}</p>

        {!isAdmin ? (
          <button
            className="book-card-btn"
            onClick={handleAddToCart}
            disabled={liveStock === 0}
          >
            {liveStock > 0 ? '🛒 Add to Cart' : 'Out of Stock'}
          </button>
        ) : (
          <div className="admin-card-label">
            <span>View Details</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookCard;
