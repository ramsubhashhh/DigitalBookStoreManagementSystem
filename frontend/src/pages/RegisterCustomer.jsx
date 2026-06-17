// pages/RegisterCustomer.jsx
// Registration page for customers

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import '../assets/styles/auth.css';

const RegisterCustomer = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    // clear global and field errors
    setError('');
    setNameError('');
    setEmailError('');
    setPasswordError('');
    setConfirmPasswordError('');

    // Client-side validation for all fields (so multiple errors can be shown at once)
    const isValidName = (name) => /^[A-Za-z\s]+$/.test(name);
    const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    // Password rule checks (we will surface only the first failing rule)
    const passwordRules = [
      { test: (p) => typeof p === 'string' && p.length >= 6, msg: 'Password must be at least 6 characters long.' },
      { test: (p) => /[a-z]/.test(p), msg: 'Password must contain at least one lowercase.' },
      { test: (p) => /[A-Z]/.test(p), msg: 'Password must contain at least one uppercase.' },
      { test: (p) => /\d/.test(p), msg: 'Password must contain at least one number.' },
      { test: (p) => /[@$!%*?&]/.test(p), msg: 'Password must contain at least one special character (@, $, !, %, *, ?, &).' }
    ];

    let hasError = false;
    if (!isValidName(name)) {
      setNameError('Name must contain only letters and spaces.');
      hasError = true;
    }
    if (!isValidEmail(email)) {
      setEmailError('Invalid email format.');
      hasError = true;
    }
    // Validate password and set the first failing rule message (if any)
    for (const rule of passwordRules) {
      if (!rule.test(password)) {
        setPasswordError(rule.msg);
        hasError = true;
        break; // only show one error even if multiple rules fail
      }
    }
    if (password !== confirmPassword) {
      setConfirmPasswordError('Passwords do not match!');
      hasError = true;
    }
    if (hasError) return;

    setLoading(true);
    try {
      // POST /api/auth/register
      const { data } = await api.post('/auth/register', { name, email, password });
      login(data);     // Auto-login after registration
      navigate('/');
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed.';
      // map server message to the appropriate field where possible (adds to any existing client-side errors)
      if (/name/i.test(msg)) setNameError(prev => prev || msg);
      else if (/email/i.test(msg) || /exists/i.test(msg)) setEmailError(prev => prev || msg);
      else if (/password/i.test(msg)) setPasswordError(prev => prev || msg);
      else setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">📚 Customer Registration</h2>
        <p className="auth-subtitle">Create your account to start shopping</p>

        {error && <p className="error-msg">{error}</p>}

        <div>
          <label className="auth-label">Full Name</label>
          <input type="text" className={`form-input ${nameError ? 'input-error' : ''}`} placeholder="Enter your full name"
            value={name} onChange={(e) => setName(e.target.value)} />
          {nameError && <p className="field-error">{nameError}</p>}

          <label className="auth-label">Email Address</label>
          <input type="email" className={`form-input ${emailError ? 'input-error' : ''}`} placeholder="Enter your email"
            value={email} onChange={(e) => setEmail(e.target.value)} />
          {emailError && <p className="field-error">{emailError}</p>}

          <label className="auth-label">Password</label>
          <input type="password" className={`form-input ${passwordError ? 'input-error' : ''}`} placeholder="Create a password (min 6 chars)"
            value={password} onChange={(e) => setPassword(e.target.value)} />
          {passwordError && <p className="field-error">{passwordError}</p>}

          <label className="auth-label">Confirm Password</label>
          <input type="password" className={`form-input ${confirmPasswordError ? 'input-error' : ''}`} placeholder="Confirm your password"
            value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
          {confirmPasswordError && <p className="field-error">{confirmPasswordError}</p>}

          <button className="auth-btn" onClick={handleSubmit} disabled={loading}>
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </div>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login-customer">Login here</Link></p>
        </div>
      </div>
    </div>
  );
};

export default RegisterCustomer;
