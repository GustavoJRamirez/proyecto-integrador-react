import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__social">
            <a href="#" className="social-link" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            <a href="#" className="social-link" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>
          <Link to="/contacto" className="footer__work-link">TRABAJÁ CON NOSOTROS</Link>
        </div>

        <div className="footer__brand">
          <span className="logo-icon-lg">🍔</span>
          <div className="footer__logo-text">
            <span className="logo-name-lg">Mostachos</span>
            <span className="logo-sub-lg">Beibi</span>
          </div>
        </div>

        <div className="footer__info">
          <p>Corrientes, 3400, Argentina</p>
          <span className="footer__separator">•</span>
          <p>Teléfono: 3794860914</p>
        </div>

        <p className="footer__copy">Copyright &copy; 2026 Mostachos Beibi. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
