import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/image.png";
import "./Navbar.css";

function Navbar() {
  // WhatsApp Configuration 
  const phoneNumber = "9363174263";
  const message = "Hi! I'm interested in buying or selling a car.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <nav className="nav">
      <div className="nav-container">
        
        {/* Logo */}
        <Link to="/" className="logo-box">
          <img src={logo} alt="logo" className="logo" />
          <span className="brand-text">MC</span>
        </Link>

        {/* Menu */}
        <div className="menu">
          <a href="#about">ABOUT</a>
          
          {/* Changed from <Link> to <a> for direct WhatsApp access */}
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            BUY & SELLING
          </a>
          
          <a href="#service-section">SERVICE</a>
          <a href="#contact-section">CONTACT</a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;