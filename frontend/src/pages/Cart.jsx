// pages/Cart.jsx
// Shopping cart page - shows items, allows quantity change, and place order

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import '../assets/styles/cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, clearCart, refreshStockFromServer, addToCart, decreaseQuantity } = useCart();
  const { userInfo } = useAuth();
  const navigate = useNavigate();
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [orderMsg, setOrderMsg] = useState('');
  const [loading, setLoading] = useState(false);
  // Calculate total dynamically from context state
  const items = cartItems;
  const cartTotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handlePlaceOrder = async () => {
    if (!address || !city || !pincode) {
      setOrderMsg('Please fill in all shipping details');
      return;
    }
    try {
      setLoading(true);
      const orderItems = items.map(item => ({
        book: item._id,
        title: item.title,
        price: item.price,
        quantity: item.quantity
      }));
      await api.post('/orders', {
        orderItems,
        shippingAddress: { address, city, pincode }
      });
      clearCart();
      await refreshStockFromServer();
      setOrderMsg('Order placed successfully! 🎉');
      setTimeout(() => navigate('/my-orders'), 2000);
    } catch (err) {
      setOrderMsg(err.response?.data?.message || 'Order failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  // Increment quantity handler
  const handleIncrement = (itemId) => {
    const item = items.find(i => i._id === itemId);
    if (!item) return;
    addToCart(item);
  };

  // Decrement quantity handler
  const handleDecrement = (itemId) => {
    decreaseQuantity(itemId);
  };

  if (items.length === 0) {
    return (
      <div className="page-wrapper cart-empty">
        <h2>Your Cart is Empty 🛒</h2>
        <p>Add some books to get started!</p>
        <button className="btn-primary" onClick={() => navigate('/')}>Browse Books</button>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <h1>Shopping Cart</h1>

      {orderMsg && (
        <p className={orderMsg.includes('success') ? 'success-msg' : 'error-msg'}>{orderMsg}</p>
      )}

      <div className="cart-layout">
        {/* Left: Items list */}
        <div>
          {items.map(item => (
            <div key={item._id} className="cart-item-card">
              <img
                src={item.coverImage || 'https://via.placeholder.com/80x100'}
                alt={item.title}
                className="cart-item-img"
              />
              <div className="cart-item-info">
                <h3 className="cart-item-title">{item.title}</h3>
                <p className="cart-item-author">by {item.author}</p>
                <p className="cart-item-price">₹{item.price}</p>
                <div className="cart-item-qty">
                  Qty:
                  <button
                    className="qty-btn"
                    onClick={() => handleDecrement(item._id)}
                    disabled={item.quantity <= 1}
                    style={{ margin: '0 5px' }}
                  >-</button>
                  {item.quantity}
                  <button
                    className="qty-btn"
                    onClick={() => handleIncrement(item._id)}
                    style={{ margin: '0 5px' }}
                  >+</button>
                </div>
                <p className="cart-item-subtotal">Subtotal: ₹{(item.price * item.quantity).toFixed(2)}</p>
              </div>
              <button className="btn-danger" onClick={() => removeFromCart(item._id)}>Remove</button>
            </div>
          ))}
        </div>

        {/* Right: Summary & Shipping */}
        <div>
          <div className="order-summary-box">
            <h3>Order Summary</h3>
            <p className="order-summary-items">Items: {items.length}</p>
            <p className="order-summary-total">Total: ₹{cartTotal.toFixed(2)}</p>
          </div>

          <div className="shipping-box">
            <h3>Shipping Address</h3>
            <input
              type="text"
              className="form-input"
              placeholder="Street Address"
              value={address}
              onChange={e => setAddress(e.target.value)}
            />
            <input
              type="text"
              className="form-input"
              placeholder="City"
              value={city}
              onChange={e => setCity(e.target.value)}
            />
            <input
              type="text"
              className="form-input"
              placeholder="PIN Code"
              value={pincode}
              onChange={e => setPincode(e.target.value)}
            />
            <button
              className="btn-primary place-order-btn"
              onClick={handlePlaceOrder}
              disabled={loading}
            >
              {loading ? 'Placing Order...' : '✓ Place Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
