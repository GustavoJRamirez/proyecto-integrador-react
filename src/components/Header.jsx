import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartTotalItems } from '../store/cartSlice';
import './Header.css';

const Header = ({ onCartClick }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const totalItems = useSelector(selectCartTotalItems);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.style.overflow = '';
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => {
      document.body.style.overflow = !prev ? 'hidden' : '';
      return !prev;
    });
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`} id="header">
      <div className="header__container">
        <Link to="/" className="header__logo" onClick={closeMenu}>
          <span className="logo-icon">🍔</span>
          <div className="logo-text">
            <span className="logo-name">Mostachos</span>
            <span className="logo-sub">Beibi</span>
          </div>
        </Link>

        <nav className={`header__nav ${menuOpen ? 'active' : ''}`} id="nav">
          <ul className="nav__list">
            <li><NavLink to="/" className="nav__link" onClick={closeMenu}>Inicio</NavLink></li>
            <li><NavLink to="/nosotros" className="nav__link" onClick={closeMenu}>Nosotros</NavLink></li>
            <li><NavLink to="/productos" className="nav__link" onClick={closeMenu}>Productos</NavLink></li>
            <li><NavLink to="/contacto" className="nav__link" onClick={closeMenu}>Contacto</NavLink></li>
          </ul>
        </nav>

        <div className="header__actions">
          <button className="cart-btn" id="cartBtn" aria-label="Abrir carrito" onClick={onCartClick}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            <span className="cart-badge" id="cartBadge">{totalItems}</span>
          </button>

          <button
            className={`hamburger ${menuOpen ? 'active' : ''}`}
            id="hamburger"
            aria-label="Abrir menú"
            onClick={toggleMenu}
          >
            <span className="hamburger__line"></span>
            <span className="hamburger__line"></span>
            <span className="hamburger__line"></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
