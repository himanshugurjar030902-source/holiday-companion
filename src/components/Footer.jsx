import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-about">
          <h2>Holiday Companion</h2>
          <p>
            Discover new destinations, connect with travellers
            and make unforgettable travel memories.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/create-trip">Create a Trip</Link></li>
            <li><Link to="/find-companion">Find a Companion</Link></li>
            <li><Link to="/subscription">Subscription Plans</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms-conditions">Terms & Conditions</Link></li>
            <li><Link to="/safety-guidelines">Safety Guidelines</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: support@holidaycompanion.com</p>
          <p>India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Holiday Companion. All Rights Reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;