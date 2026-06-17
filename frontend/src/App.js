// App.js
// Main application file - sets up all page routes

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Context Providers
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import BookDetails from './pages/BookDetails';
import Cart from './pages/Cart';
import LoginCustomer from './pages/LoginCustomer';
import LoginAdmin from './pages/LoginAdmin';
import RegisterCustomer from './pages/RegisterCustomer';
import RegisterAdmin from './pages/RegisterAdmin';
import AdminDashboard from './pages/AdminDashboard';
import MyOrders from './pages/MyOrders';

// Global CSS
import './assets/styles/main.css';

function App() {
  return (
    // AuthProvider wraps everything so auth state is available everywhere
    <AuthProvider>
      {/* CartProvider wraps everything so cart state is available everywhere */}
      <CartProvider>
        <Router>
          {/* Navbar shows on every page */}
          <Navbar />

          {/* Routes - each Route maps a URL path to a page component */}
          <Routes>
            {/* Public Routes - anyone can visit */}
            <Route path="/" element={<Home />} />
            <Route path="/books/:id" element={<BookDetails />} />
            <Route path="/login-customer" element={<LoginCustomer />} />
            <Route path="/login-admin" element={<LoginAdmin />} />
            <Route path="/register-customer" element={<RegisterCustomer />} />
            <Route path="/register-admin" element={<RegisterAdmin />} />

            {/* Protected Routes - only logged-in customers */}
            <Route path="/cart" element={
              <ProtectedRoute><Cart /></ProtectedRoute>
            } />
            <Route path="/my-orders" element={
              <ProtectedRoute><MyOrders /></ProtectedRoute>
            } />

            {/* Admin-Only Route */}
            <Route path="/admin" element={
              <ProtectedRoute adminOnly={true}><AdminDashboard /></ProtectedRoute>
            } />
          </Routes>

          {/* Footer shows on every page */}
          <Footer />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
