// pages/LoginCustomer.jsx
// Login page specifically for customers

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import '../assets/styles/auth.css';

const LoginCustomer = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // POST /api/auth/login with role 'customer'
      const { data } = await api.post('/auth/login', {
        email,
        password,
        role: 'customer' // Important: specifies this is a customer login
      });

      login(data);           
      navigate('/');         // Redirect to home page
    } catch (err) {
      // Always show a generic message for login failures
      console.error('Login error:', err?.response?.data || err.message || err);
      setError('Invalid Credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">📚 Customer Login</h2>
        <p className="auth-subtitle">Welcome back! Sign in to your account</p>

        {error && <p className="error-msg">{error}</p>}

        <div>
          <label className="auth-label">Email Address</label>
          <input
            type="email"
            className="form-input"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="auth-label">Password</label>
          <input
            type="password"
            className="form-input"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="auth-btn"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </div>

        <div className="auth-footer">
          <p>Don't have an account? <Link to="/register-customer">Register here</Link></p>
        </div>
      </div>
    </div>
  );
};

export default LoginCustomer;
