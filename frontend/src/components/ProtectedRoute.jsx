// components/ProtectedRoute.jsx
// Prevents unauthorized users from accessing certain pages

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// ProtectedRoute - if user is not logged in or not the right role, redirect them
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { userInfo } = useAuth();

  // If not logged in, redirect to customer login
  if (!userInfo) {
    return <Navigate to="/login-customer" />;
  }

  // If admin-only page but user is not admin, redirect
  if (adminOnly && userInfo.role !== 'admin') {
    return <Navigate to="/" />;
  }

  // User is authorized, show the page
  return children;
};

export default ProtectedRoute;
