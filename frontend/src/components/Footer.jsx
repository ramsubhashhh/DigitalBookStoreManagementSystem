// components/Footer.jsx
import React from 'react';
import '../assets/styles/footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <p className="footer-icon">📚</p>
      <p className="footer-title">Digital Bookstore Management System</p>
      <p className="footer-copy">© {new Date().getFullYear()} · Built with the MERN Stack</p>
    </footer>
  );
};

export default Footer;
