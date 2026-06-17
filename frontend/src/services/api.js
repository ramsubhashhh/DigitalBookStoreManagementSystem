// services/api.js
// All API calls to the backend are made from here using axios

import axios from 'axios';

// Base URL of our backend server
const BASE_URL = 'http://localhost:5000/api';

// Create an axios instance with default settings
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor - Before every request, automatically add the JWT token from sessionStorage
api.interceptors.request.use((config) => {
  const userInfo = sessionStorage.getItem('userInfo');
  if (userInfo) {
    const { token } = JSON.parse(userInfo);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`; // Attach token to header
    }
  }
  return config;
});

export default api;
