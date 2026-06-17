// components/Navbar.jsx
// Responsive, interactive navigation bar

import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import '../assets/styles/navbar.css';

const Navbar = () => {
  const { userInfo, logout } = useAuth();
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);

  // Shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  // Close menu on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [menuOpen]);

  // Prevent body scroll when menu is open on mobile
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleLogout = () => {
    // Clear session cart on logout (sessionStorage cleared by CartContext.clearCart)
    try { clearCart(); } catch (e) { }
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`} ref={menuRef}>
      {/* Brand */}
      <Link to="/" className="navbar-brand" onClick={() => setMenuOpen(false)}>
        <span className="navbar-brand-icon">📚</span>
        <span className="navbar-brand-text">BookStore</span>
      </Link>

      {/* Desktop Links */}
      <ul className="navbar-links navbar-links--desktop">
        <li>
          <Link to="/" className={`nav-link${isActive('/') ? ' nav-link--active' : ''}`}>
            Home
          </Link>
        </li>

        {userInfo?.role === 'customer' && (
          <>
            <li>
              <Link to="/cart" className={`nav-link cart-btn${isActive('/cart') ? ' cart-btn--active' : ''}`}>
                🛒
                <span>Cart</span>
                {cartItems.length > 0 && (
                  <span className="cart-badge">{cartItems.length}</span>
                )}
              </Link>
            </li>
            <li>
              <Link to="/my-orders" className={`nav-link${isActive('/my-orders') ? ' nav-link--active' : ''}`}>
                My Orders
              </Link>
            </li>
          </>
        )}

        {/* Admin link removed per request */}

        {userInfo ? (
          <>
            <li>
              <span className="user-greeting">
                <span className="user-avatar">{userInfo.name?.charAt(0).toUpperCase()}</span>
                <span className="user-name">Hi, {userInfo.name}</span>
              </span>
            </li>
            <li>
              <button className="logout-btn" onClick={handleLogout}>Logout</button>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link to="/login-customer" className={`nav-link${isActive('/login-customer') ? ' nav-link--active' : ''}`}>
                Login
              </Link>
            </li>
            <li>
              <Link to="/register-customer" className="nav-link nav-link--register">
                Sign Up
              </Link>
            </li>
            {/* Admin login removed from navbar */}
          </>
        )}
      </ul>

      {/* Mobile Right: Cart icon + Hamburger */}
      <div className="navbar-mobile-right">
        {userInfo?.role === 'customer' && (
          <Link to="/cart" className="mobile-cart-btn" onClick={() => setMenuOpen(false)}>
            🛒
            {cartItems.length > 0 && (
              <span className="cart-badge">{cartItems.length}</span>
            )}
          </Link>
        )}

        <button
          className={`hamburger${menuOpen ? ' hamburger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer${menuOpen ? ' mobile-drawer--open' : ''}`}>
        {userInfo && (
          <div className="mobile-user-header">
            <span className="user-avatar user-avatar--lg">{userInfo.name?.charAt(0).toUpperCase()}</span>
            <div>
              <p className="mobile-user-name">{userInfo.name}</p>
              <p className="mobile-user-role">{userInfo.role}</p>
            </div>
          </div>
        )}

        <ul className="mobile-nav-list">
          <li>
            <Link to="/" className={`mobile-nav-link${isActive('/') ? ' mobile-nav-link--active' : ''}`}>
              🏠 Home
            </Link>
          </li>

          {userInfo?.role === 'customer' && (
            <>
              <li>
                <Link to="/cart" className={`mobile-nav-link${isActive('/cart') ? ' mobile-nav-link--active' : ''}`}>
                  🛒 Cart {cartItems.length > 0 && <span className="cart-badge">{cartItems.length}</span>}
                </Link>
              </li>
              <li>
                <Link to="/my-orders" className={`mobile-nav-link${isActive('/my-orders') ? ' mobile-nav-link--active' : ''}`}>
                  📦 My Orders
                </Link>
              </li>
            </>
          )}

          {/* Admin dashboard link removed from mobile drawer */}

          {!userInfo && (
            <>
              <li>
                <Link to="/login-customer" className="mobile-nav-link">🔐 Customer Login</Link>
              </li>
              <li>
                <Link to="/register-customer" className="mobile-nav-link">✏️ Sign Up</Link>
              </li>
              {/* Admin login removed from mobile drawer */}
            </>
          )}

          {userInfo && (
            <li>
              <button className="mobile-logout-btn" onClick={handleLogout}>
                🚪 Logout
              </button>
            </li>
          )}
        </ul>
      </div>

      {/* Overlay */}
      {menuOpen && <div className="mobile-overlay" onClick={() => setMenuOpen(false)} />}
    </nav>
  );
};

export default Navbar;
