import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <section id="contact-section">
    <footer className="footer">
      <div className="footer-container">
        {/* Brand Section */}
        <div className="footer-section about">
          <h2 className="footer-logo">DRIVE<span>SELECT</span></h2>
          <p>
            Find your dream car from our extensive collection of premium 
            used vehicles in Coimbatore and beyond.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#inventory">Inventory</a></li>
            <li><a href="#sell">Sell Your Car</a></li>
            <li><a href="#finance">Financing</a></li>
            <li><a href="#services">Services</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section contact">
          <h3>Contact Us</h3>
          <p>Email: info@driveselect.com</p>
          <p>Phone: +91 9363174263</p>
          <p>Location: Coimbatore, Tamil Nadu</p>
        </div>

        {/* Newsletter */}
        <div className="footer-section newsletter">
          <h3>Newsletter</h3>
          <p>Stay updated on the latest car arrivals.</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Your email address" />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 DriveSelect Automotive. All Rights Reserved.</p>
      </div>
    </footer>
    </section>
  );
};

export default Footer;