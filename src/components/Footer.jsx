import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          <div className="footer-grid">
            {/* Company Info */}
            <div className="footer-section">
              <div className="footer-logo">
                <span className="logo-icon">🧲</span>
                <span className="logo-text">Magnet Logistics</span>
              </div>
              <p className="footer-tagline">Your Cargo, Our Commitment.</p>
              <p className="footer-description">
                Providing reliable, nationwide and international freight services with a focus on speed, safety, and customer satisfaction.
              </p>
              <div className="social-links">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">📘</a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">🐦</a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">💼</a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">📷</a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h3>Quick Links</h3>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/services">Our Services</Link></li>
                <li><Link to="/tracking">Track Shipment</Link></li>
                <li><Link to="/quote">Request Quote</Link></li>
                <li><Link to="/contact">Contact Us</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div className="footer-section">
              <h3>Our Services</h3>
              <ul>
                <li><Link to="/services">Road Freight</Link></li>
                <li><Link to="/services">Air Freight</Link></li>
                <li><Link to="/services">Sea Freight</Link></li>
                <li><Link to="/services">Warehousing</Link></li>
                <li><Link to="/services">Last-Mile Delivery</Link></li>
                <li><Link to="/services">Logistics Consultancy</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-section">
              <h3>Contact Us</h3>
              <ul className="contact-list">
                <li>
                  <span className="contact-icon">📍</span>
                  <span>1234 Logistics Avenue<br/>New York, NY 10001</span>
                </li>
                <li>
                  <span className="contact-icon">📞</span>
                  <a href="tel:+15551234567">+1 (555) 123-4567</a>
                </li>
                <li>
                  <span className="contact-icon">✉️</span>
                  <a href="mailto:info@magnetlogistics.com">info@magnetlogistics.com</a>
                </li>
                <li>
                  <span className="contact-icon">💬</span>
                  <a href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer">WhatsApp Support</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p>&copy; {currentYear} Magnet Logistics. All rights reserved.</p>
            <div className="footer-links">
              <a href="#">Privacy Policy</a>
              <span>•</span>
              <a href="#">Terms of Service</a>
              <span>•</span>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
