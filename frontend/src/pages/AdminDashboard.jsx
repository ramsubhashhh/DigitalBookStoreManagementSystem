// pages/AdminDashboard.jsx
// Admin control panel - manage books, orders, inventory, users, reviews

import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import '../assets/styles/admin.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('books');
  const [books, setBooks] = useState([]);
  const [orders, setOrders] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [stockValues, setStockValues] = useState({});
  const [stockMsg, setStockMsg] = useState({});
  const [bookForm, setBookForm] = useState({
    title: '', author: '', description: '', price: '',
    category: 'Fiction', coverImage: '', stock: ''
  });
  const [editingBookId, setEditingBookId] = useState(null);
  const [formMsg, setFormMsg] = useState('');

  const { forceRegisterStock, getLiveStock, stockMap } = useCart();

  useEffect(() => {
    fetchBooks();
    fetchOrders();
    fetchInventory();
  }, []);

  useEffect(() => {
    if (activeTab === 'books') fetchBooks();
    if (activeTab === 'inventory') fetchInventory();
    if (activeTab === 'orders') fetchOrders();
  }, [activeTab]);

  const fetchBooks = async () => {
    const { data } = await api.get('/books');
    setBooks(data);
    forceRegisterStock(data);
  };

  const fetchOrders = async () => {
    const { data } = await api.get('/orders');
    setOrders(data);
  };

  const fetchInventory = async () => {
    const { data } = await api.get('/inventory');
    setInventory(data);
    const initialStocks = {};
    data.forEach(book => { initialStocks[book._id] = book.stock; });
    setStockValues(initialStocks);
    forceRegisterStock(data);
  };

  const handleStockChange = (bookId, value) => {
    setStockValues(prev => ({ ...prev, [bookId]: value }));
  };

  const handleFormChange = (e) => {
    setBookForm({ ...bookForm, [e.target.name]: e.target.value });
  };

  const handleBookSubmit = async () => {
    try {
      if (editingBookId) {
        await api.put(`/books/${editingBookId}`, bookForm);
        setFormMsg('Book updated successfully!');
      } else {
        await api.post('/books', bookForm);
        setFormMsg('Book added successfully!');
      }
      setBookForm({ title: '', author: '', description: '', price: '', category: 'Fiction', coverImage: '', stock: '' });
      setEditingBookId(null);
      fetchBooks();
      fetchInventory();
    } catch (err) {
      setFormMsg('Error: ' + (err.response?.data?.message || 'Operation failed'));
    }
  };

  const handleEditBook = (book) => {
    setBookForm({
      title: book.title, author: book.author, description: book.description,
      price: book.price, category: book.category, coverImage: book.coverImage || '', stock: book.stock
    });
    setEditingBookId(book._id);
    setActiveTab('books');
    window.scrollTo(0, 0);
  };

  const handleDeleteBook = async (id) => {
    if (window.confirm('Delete this book?')) {
      await api.delete(`/books/${id}`);
      fetchBooks();
      fetchInventory();
    }
  };

  const handleOrderStatus = async (orderId, status) => {
    await api.put(`/orders/${orderId}`, { status });
    fetchOrders();
  };

  const handleStockUpdate = async (bookId) => {
    const newStock = Number(stockValues[bookId]);
    if (isNaN(newStock) || newStock < 0) {
      setStockMsg(prev => ({ ...prev, [bookId]: 'Invalid stock value' }));
      return;
    }
    try {
      await api.put(`/inventory/${bookId}`, { stock: newStock });
      setStockMsg(prev => ({ ...prev, [bookId]: '✓ Updated!' }));
      setBooks(prev => prev.map(b => b._id === bookId ? { ...b, stock: newStock } : b));
      setInventory(prev => prev.map(b => b._id === bookId ? { ...b, stock: newStock } : b));
      setStockValues(prev => ({ ...prev, [bookId]: newStock }));
      forceRegisterStock([{ _id: bookId, stock: newStock }]);
      setTimeout(() => setStockMsg(prev => ({ ...prev, [bookId]: '' })), 2000);
    } catch (err) {
      setStockMsg(prev => ({ ...prev, [bookId]: 'Error updating stock' }));
    }
  };

  const getStockClass = (stock) => stock > 10 ? 'stock-high' : stock > 0 ? 'stock-medium' : 'stock-none';

  return (
    <div className="admin-page">
      {/* Header */}
      <div className="admin-header">
        <h1>🏛️ Admin Dashboard</h1>
        <p>Manage your Digital Bookstore</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Books</h3>
          <p className="stat-number">{books.length}</p>
        </div>
        <div className="stat-card stat-card-red">
          <h3>Total Orders</h3>
          <p className="stat-number">{orders.length}</p>
        </div>
        <div className="stat-card stat-card-green">
          <h3>Revenue</h3>
          <p className="stat-number">₹{orders.reduce((s, o) => s + o.totalPrice, 0)}</p>
        </div>
        <div className="stat-card stat-card-amber">
          <h3>Pending Orders</h3>
          <p className="stat-number">{orders.filter(o => o.status === 'pending').length}</p>
        </div>
        <div className="stat-card stat-card-purple">
          <h3>Total Stock</h3>
          <p className="stat-number">{books.reduce((sum, b) => sum + getLiveStock(b._id, b.stock), 0)}</p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="admin-tabs">
        {['books', 'orders', 'inventory'].map(tab => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === 'books' ? '📚 Books' : tab === 'orders' ? '📦 Orders' : '📊 Inventory'}
          </button>
        ))}
      </div>

      {/* BOOKS TAB */}
      {activeTab === 'books' && (
        <>
          <div className="admin-form">
            <h3>{editingBookId ? '✏️ Edit Book' : '➕ Add New Book'}</h3>
            {formMsg && <p className={formMsg.includes('Error') ? 'error-msg' : 'success-msg'}>{formMsg}</p>}

            <div className="form-grid">
              <div className="form-group">
                <label>Title *</label>
                <input name="title" value={bookForm.title} onChange={handleFormChange} placeholder="Book Title" />
              </div>
              <div className="form-group">
                <label>Author *</label>
                <input name="author" value={bookForm.author} onChange={handleFormChange} placeholder="Author Name" />
              </div>
              <div className="form-group">
                <label>Price (₹) *</label>
                <input type="number" name="price" value={bookForm.price} onChange={handleFormChange} placeholder="e.g. 299" />
              </div>
              <div className="form-group">
                <label>Stock *</label>
                <input type="number" name="stock" value={bookForm.stock} onChange={handleFormChange} placeholder="e.g. 50" />
              </div>
              <div className="form-group">
                <label>Category *</label>
                <select name="category" value={bookForm.category} onChange={handleFormChange}>
                  {['Fiction', 'Non-Fiction', 'Science', 'Technology', 'History', 'Biography', 'Children', 'Other'].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Cover Image URL</label>
                <input name="coverImage" value={bookForm.coverImage} onChange={handleFormChange} placeholder="https://..." />
              </div>
              <div className="form-group form-group-full">
                <label>Description *</label>
                <textarea name="description" value={bookForm.description} onChange={handleFormChange} placeholder="Book description..." />
              </div>
            </div>

            <div className="form-action-row">
              <button className="btn-primary" onClick={handleBookSubmit}>
                {editingBookId ? 'Update Book' : 'Add Book'}
              </button>
              {editingBookId && (
                <button className="btn-danger" onClick={() => {
                  setEditingBookId(null);
                  setBookForm({ title: '', author: '', description: '', price: '', category: 'Fiction', coverImage: '', stock: '' });
                }}>
                  Cancel
                </button>
              )}
            </div>
          </div>

          {/* Books Table */}
          <table className="admin-table">
            <thead>
              <tr>
                <th>Cover</th><th>Title</th><th>Author</th><th>Category</th>
                <th>Price</th><th>Stock</th><th>Rating</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map(book => (
                <tr key={book._id}>
                  <td>
                    <img
                      src={book.coverImage || 'https://via.placeholder.com/40x60?text=Book'}
                      alt={book.title}
                      className="book-thumb"
                    />
                  </td>
                  <td className="book-title-cell">{book.title}</td>
                  <td>{book.author}</td>
                  <td><span className="category-pill">{book.category}</span></td>
                  <td><strong>₹{book.price}</strong></td>
                  <td className={getStockClass(getLiveStock(book._id, book.stock))}>
                    {getLiveStock(book._id, book.stock)}
                  </td>
                  <td>
                    {book.ratings > 0 ? (
                      <span className="rating-stars-cell">
                        {'★'.repeat(Math.floor(book.ratings))}{'☆'.repeat(5 - Math.floor(book.ratings))}
                        <span className="rating-count-small">({book.numReviews})</span>
                      </span>
                    ) : '—'}
                  </td>
                  <td>
                    <button className="btn-primary btn-sm-edit"
                      onClick={() => handleEditBook(book)}>✏️ Edit</button>
                    <button className="btn-danger btn-sm-delete"
                      onClick={() => handleDeleteBook(book._id)}>🗑️ Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {/* ORDERS TAB */}
      {activeTab === 'orders' && (
        <table className="admin-table">
          <thead>
            <tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Date</th><th>Status</th><th>Update</th></tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order._id}>
                <td className="order-id-cell">{order._id.slice(-8)}</td>
                <td>{order.user?.name || 'N/A'}</td>
                <td>₹{order.totalPrice}</td>
                <td>{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
                <td><span className={`status-badge status-${order.status}`}>{order.status}</span></td>
                <td>
                  <select
                    className="order-status-select"
                    value={order.status}
                    onChange={(e) => handleOrderStatus(order._id, e.target.value)}
                  >
                    {['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* INVENTORY TAB */}
      {activeTab === 'inventory' && (
        <>
          <div className="inventory-header-row">
            <h3>📊 Live Stock — refreshed from database each time you open this tab</h3>
            <button className="btn-primary btn-sm-refresh" onClick={fetchInventory}>
              🔄 Refresh Stock
            </button>
          </div>

          <table className="admin-table">
            <thead>
              <tr><th>Book Title</th><th>Author</th><th>Category</th><th>Price</th><th>Current Stock</th><th>Update Stock</th></tr>
            </thead>
            <tbody>
              {inventory.map(book => (
                <tr key={book._id}>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.category}</td>
                  <td>₹{book.price}</td>
                  <td className={getStockClass(book.stock)}>
                    {stockValues[book._id] !== undefined ? stockValues[book._id] : book.stock}
                  </td>
                  <td>
                    <div className="stock-update-row">
                      <input
                        type="number"
                        min="0"
                        className="stock-input"
                        value={stockValues[book._id] !== undefined ? stockValues[book._id] : book.stock}
                        onChange={(e) => handleStockChange(book._id, e.target.value)}
                      />
                      <button
                        className="btn-success btn-sm-stock"
                        onClick={() => handleStockUpdate(book._id)}
                      >
                        Update
                      </button>
                      {stockMsg[book._id] && (
                        <span className={stockMsg[book._id].includes('✓') ? 'stock-msg-ok' : 'stock-msg-err'}>
                          {stockMsg[book._id]}
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
