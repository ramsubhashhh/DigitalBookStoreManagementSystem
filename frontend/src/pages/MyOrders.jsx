// pages/MyOrders.jsx
// Shows the logged-in customer's order history

import React, { useState, useEffect } from 'react';
import api from '../services/api';
import '../assets/styles/myorders.css';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get('/orders/myorders');
        setOrders(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const statusColor = {
    pending: '#f39c12',
    confirmed: '#27ae60',
    shipped: '#2980b9',
    delivered: '#1abc9c',
    cancelled: '#e74c3c'
  };

  if (loading) return <p className="loading">Loading your orders...</p>;

  return (
    <div className="page-wrapper">
      <h1>📦 My Orders</h1>

      {orders.length === 0 ? (
        <div className="my-orders-empty">
          <p>You haven't placed any orders yet.</p>
        </div>
      ) : (
        orders.map(order => (
          <div key={order._id} className="order-card">
            {/* Order Header */}
            <div className="order-card-header">
              <div>
                <p className="order-meta-label">ORDER ID</p>
                <p className="order-meta-id">{order._id}</p>
              </div>
              <div>
                <p className="order-meta-label">PLACED ON</p>
                <p className="order-meta-date">
                  {new Date(order.createdAt).toLocaleDateString('en-IN')}
                </p>
              </div>
              <div>
                <p className="order-meta-label">TOTAL</p>
                <p className="order-meta-total">₹{order.totalPrice}</p>
              </div>
              <span
                className="order-status-badge"
                style={{
                  background: statusColor[order.status] + '20',
                  color: statusColor[order.status]
                }}
              >
                {order.status}
              </span>
            </div>

            {/* Order Items */}
            <div className="order-items-list">
              {order.orderItems.map((item, idx) => (
                <div key={idx} className="order-item-row">
                  <span>📖 {item.title}</span>
                  <span>Qty: {item.quantity} × ₹{item.price} = <strong>₹{item.quantity * item.price}</strong></span>
                </div>
              ))}
            </div>

            {/* Shipping Address */}
            {order.shippingAddress && (
              <p className="order-shipping-address">
                📍 {order.shippingAddress.address}, {order.shippingAddress.city} - {order.shippingAddress.pincode}
              </p>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default MyOrders;
