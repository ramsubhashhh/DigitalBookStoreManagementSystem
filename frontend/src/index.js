// index.js
// Entry point of the React application
// This file renders our React app into the HTML <div id="root"> in public/index.html

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Create root and render the App component
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
