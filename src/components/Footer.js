import React from 'react';

const Footer = ({ onContact }) => (
  <footer>
    <p>Live News Hub &copy; 2026 &bull; Made in India with ❤️</p>
    <button onClick={onContact} className="contact-link">📧 Contact / Advertise</button>
  </footer>
);

export default Footer;