// context/CartContext.jsx
// Global state management for shopping cart + live stock tracking

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import api from '../services/api';

const CartContext = createContext();

const CART_KEY = 'cart';

const getInitialCart = () => {
  try {
    const raw = sessionStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  // cartItems is an array of books added to cart
  const [cartItems, setCartItems] = useState(() => getInitialCart());

  // stockMap: { [bookId]: currentStock } — mirrors server stock locally for live UI updates
  const [stockMap, setStockMap] = useState({});

  // Register a book's stock into the map (called by BookCard / Home when books are fetched)
  // Only seeds values not already locally tracked (preserves cart decrements during a session)
  const registerStock = useCallback((books) => {
    setStockMap(prev => {
      const next = { ...prev };
      books.forEach(b => {
        // Only set if not already tracked (don't overwrite local decrements)
        if (next[b._id] === undefined) next[b._id] = b.stock;
      });
      return next;
    });
  }, []);

  // Force-overwrite stockMap with fresh server values (used by admin to see true DB stock)
  const forceRegisterStock = useCallback((books) => {
    setStockMap(prev => {
      const next = { ...prev };
      books.forEach(b => {
        next[b._id] = b.stock; // always overwrite with real server value
      });
      return next;
    });
  }, []);

  // Force-refresh stock map from server (used after order placement)
  const refreshStockFromServer = useCallback(async () => {
    try {
      const { data } = await api.get('/books');
      const next = {};
      data.forEach(b => { next[b._id] = b.stock; });
      setStockMap(next);
    } catch (e) {
      // silent fail – UI will just not refresh
    }
  }, []);

  // Persist cart to sessionStorage whenever it changes
  useEffect(() => {
    try {
      sessionStorage.setItem(CART_KEY, JSON.stringify(cartItems));
    } catch (e) {
      // ignore storage errors
    }
  }, [cartItems]);

  // addToCart - adds a book to cart or increases quantity if already in cart
  // Also decrements local stockMap so button/badge updates immediately
  const addToCart = (book) => {
    const currentStock = stockMap[book._id] !== undefined ? stockMap[book._id] : book.stock;

    if (currentStock <= 0) return; // guard – button should already be disabled

    // Decrement local stock immediately for reactive UI
    setStockMap(prev => ({ ...prev, [book._id]: (prev[book._id] !== undefined ? prev[book._id] : book.stock) - 1 }));

    setCartItems(prev => {
      const existItem = prev.find(item => item._id === book._id);
      if (existItem) {
        return prev.map(item =>
          item._id === book._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...book, quantity: 1 }];
    });
  };

  // removeFromCart - removes a book from cart and restores its local stock
  const removeFromCart = (id) => {
    setCartItems(prev => {
      const item = prev.find(i => i._id === id);
      if (item) {
        setStockMap(prevStock => ({ ...prevStock, [id]: (prevStock[id] !== undefined ? prevStock[id] : 0) + item.quantity }));
      }
      return prev.filter(item => item._id !== id);
    });
  };

  // decreaseQuantity - reduces quantity by 1 (or removes item if quantity becomes 0)
  // Also restores local stock by 1 for the book
  const decreaseQuantity = (id) => {
    setCartItems(prev => {
      const item = prev.find(i => i._id === id);
      if (!item) return prev;

      if (item.quantity <= 1) {
        // remove the item and restore stock by 1
        setStockMap(prevStock => ({ ...prevStock, [id]: (prevStock[id] !== undefined ? prevStock[id] : 0) + 1 }));
        return prev.filter(i => i._id !== id);
      }

      // decrement quantity and restore stock by 1
      setStockMap(prevStock => ({ ...prevStock, [id]: (prevStock[id] !== undefined ? prevStock[id] : 0) + 1 }));
      return prev.map(i => i._id === id ? { ...i, quantity: i.quantity - 1 } : i);
    });
  };

  // clearCart - empties the entire cart (stock already decremented on server after order)
  const clearCart = () => {
    setCartItems([]);
    try { sessionStorage.removeItem(CART_KEY); } catch (e) { }
  };

  // Utility: get live stock for a book id
  const getLiveStock = (bookId, fallback) => {
    return stockMap[bookId] !== undefined ? stockMap[bookId] : fallback;
  };

  // Calculate total price of all items in cart
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      decreaseQuantity,
      removeFromCart,
      clearCart,
      cartTotal,
      stockMap,
      registerStock,
      forceRegisterStock,
      refreshStockFromServer,
      getLiveStock,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
