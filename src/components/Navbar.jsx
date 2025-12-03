import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import './Navbar.css';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-logo" onClick={closeMenu}>
            <span className="logo-icon">🧲</span>
            <span className="logo-text">Magnet Logistics</span>
          </Link>

          <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
            <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>

          <ul className={`navbar-menu ${isMenuOpen ? 'open' : ''}`}>
            <li><Link to="/" className={isActive('/')} onClick={closeMenu}>Home</Link></li>
            <li><Link to="/about" className={isActive('/about')} onClick={closeMenu}>About Us</Link></li>
            <li><Link to="/services" className={isActive('/services')} onClick={closeMenu}>Services</Link></li>
            <li><Link to="/tracking" className={isActive('/tracking')} onClick={closeMenu}>Track Shipment</Link></li>
            <li><Link to="/quote" className={isActive('/quote')} onClick={closeMenu}>Get Quote</Link></li>
            <li><Link to="/contact" className={isActive('/contact')} onClick={closeMenu}>Contact</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
