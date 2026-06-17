// pages/RegisterAdmin.jsx
// Registration page for admins

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import '../assets/styles/auth.css';

const RegisterAdmin = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    // clear errors
    setError('');
    setNameError('');
    setEmailError('');
    setPasswordError('');
    setLoading(true);

    // Client-side validation so multiple field errors can be shown
    const isValidName = (name) => /^[A-Za-z\s]+$/.test(name);
    const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const isValidPassword = (password) => typeof password === 'string' && password.length >= 6;

    let hasError = false;
    if (!isValidName(name)) { setNameError('Name must contain only letters and spaces.'); hasError = true; }
    if (!isValidEmail(email)) { setEmailError('Invalid email format.'); hasError = true; }
    if (!isValidPassword(password)) { setPasswordError('Password must be at least 6 characters.'); hasError = true; }
    if (hasError) { setLoading(false); return; }

    try {
      // POST /api/auth/register-admin
      const { data } = await api.post('/auth/register-admin', { name, email, password });
      login(data);
      navigate('/admin');
    } catch (err) {
      const msg = err.response?.data?.message || 'Admin registration failed.';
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
        <h2 className="auth-title">🔐 Admin Registration</h2>
        <p className="auth-subtitle">Create an admin account</p>

        {error && <p className="error-msg">{error}</p>}

        <div>
          <label className="auth-label">Admin Name</label>
          <input type="text" className={`form-input ${nameError ? 'input-error' : ''}`} placeholder="Enter admin name"
            value={name} onChange={(e) => setName(e.target.value)} />
          {nameError && <p className="field-error">{nameError}</p>}

          <label className="auth-label">Admin Email</label>
          <input type="email" className={`form-input ${emailError ? 'input-error' : ''}`} placeholder="Enter admin email"
            value={email} onChange={(e) => setEmail(e.target.value)} />
          {emailError && <p className="field-error">{emailError}</p>}

          <label className="auth-label">Password</label>
          <input type="password" className={`form-input ${passwordError ? 'input-error' : ''}`} placeholder="Create a strong password"
            value={password} onChange={(e) => setPassword(e.target.value)} />
          {passwordError && <p className="field-error">{passwordError}</p>}

          <button className="auth-btn" onClick={handleSubmit} disabled={loading}>
            {loading ? 'Creating Admin...' : 'Register Admin'}
          </button>
        </div>

        <div className="auth-footer">
          <p>Already registered? <Link to="/login-admin">Admin Login</Link></p>
        </div>
      </div>
    </div>
  );
};

export default RegisterAdmin;
