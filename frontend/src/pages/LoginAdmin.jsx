// pages/LoginAdmin.jsx
// Login page specifically for admins

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import '../assets/styles/auth.css';

const LoginAdmin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // POST /api/auth/login with role 'admin'
      const { data } = await api.post('/auth/login', {
        email,
        password,
        role: 'admin' // Important: specifies this is an admin login
      });

      login(data);
      navigate('/admin'); // Redirect to admin dashboard
    } catch (err) {
      // Always show a generic message for login failures
      console.error('Admin login error:', err?.response?.data || err.message || err);
      setError('Invalid Credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">🔐 Admin Login</h2>
        <p className="auth-subtitle">Access the Admin Control Panel</p>

        {error && <p className="error-msg">{error}</p>}

        <div>
          <label className="auth-label">Admin Email</label>
          <input
            type="email"
            className="form-input"
            placeholder="Enter admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="auth-label">Password</label>
          <input
            type="password"
            className="form-input"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="auth-btn" onClick={handleSubmit} disabled={loading}>
            {loading ? 'Signing in...' : 'Admin Login'}
          </button>
        </div>

        <div className="auth-footer">
          <p>New admin? <Link to="/register-admin">Register Admin</Link></p>
          <p className="auth-footer-link">Not an admin? <Link to="/login-customer">Customer Login</Link></p>
        </div>
      </div>
    </div>
  );
};

export default LoginAdmin;
