# 📚 Digital Bookstore Management System

A full-stack MERN (MongoDB, Express, React, Node.js) bookstore application with separate Admin and Customer interfaces.

---

## 🚀 Getting Started

### Backend Setup
```bash
cd backend
npm install
# Configure your .env file (see backend/.env)
npm start
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

---n

## 🌱 Seed Sample Books (10 Books)

To populate the database with 10 ready-made books, run:
```bash
cd backend
node seedBooks.js
```

This inserts 10 books across categories: Fiction, Non-Fiction, Science, Technology, History, Biography, and Children.

---

## 🔑 Key Features

### Admin
- Add, edit, and delete books
- Manage inventory (stock levels)
- View and update order statuses
- **Admin users do NOT see "Add to Cart"** — the button is hidden on all pages when logged in as admin

### Customer
- Browse and search books
- Add books to cart
- Place and track orders
- Write reviews

---

## 🐛 Bug Fixes (Latest)

### Admin "Add to Cart" Issue — FIXED
**Problem:** When an admin clicked "Add to Cart" in the book listing, it was also updating the customer cart context.

**Root Cause:** The `BookCard` component used a shared `CartContext` without checking the user's role.

**Fix:** Added a role check in `BookCard.jsx`:
- If `userInfo.role === 'admin'` → hide the "Add to Cart" button and show an "👁️ Admin View Only" badge instead
- Admin dashboard books table only shows Edit and Delete actions
- A clear notice banner is displayed in the admin books tab explaining cart access is customer-only

---

## 📁 Project Structure

```
Digital-Bookstore-Management-System/
├── backend/
│   ├── config/          # DB and JWT config
│   ├── controllers/     # Route handlers
│   ├── middlewares/     # Auth & admin guards
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routes
│   ├── seedBooks.js     # ← Seed 10 sample books
│   └── server.js
└── frontend/
    └── src/
        ├── components/  # Reusable UI (BookCard, Navbar…)
        ├── context/     # Auth & Cart context
        ├── pages/       # Page components
        └── services/    # API client
```
