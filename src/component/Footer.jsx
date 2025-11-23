// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-light text-center py-3 mt-4">
      <p className="mb-0">© {new Date().getFullYear()} URL Shortener. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
