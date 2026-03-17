import { Link } from 'react-router-dom';
import products from '../data/products';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = ({ onToast }) => {
  const featured = products.slice(0, 6);

  return (
    <main>
      {/* ---- HERO ---- */}
      <section className="hero" id="hero">
        <div className="hero__overlay"></div>
        <div className="hero__content">
          <h1 className="hero__title">TOPE DE GAMA</h1>
          <p className="hero__badge">EL VERDADERO LUJO ADQUIRIBLE</p>
          <p className="hero__subtitle">
            Hamburguesas artesanales con los mejores ingredientes, preparadas con pasión en cada bocado.
          </p>
          <Link to="/productos" className="hero__cta">Ver Menú</Link>
        </div>
        <div className="hero__scroll-indicator">
          <span>Deslizá para conocernos!</span>
          <div className="scroll-arrows">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="7 13 12 18 17 13"></polyline>
            </svg>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="7 13 12 18 17 13"></polyline>
            </svg>
          </div>
        </div>
      </section>

      {/* ---- ABOUT BRIEF ---- */}
      <section className="about" id="about">
        <div className="container">
          <div className="about__grid">
            <div className="about__image">
              <img src="/img/local.jpg" alt="Local de Mostachos Beibi" className="about__image-img" />
            </div>
            <div className="about__content">
              <h2 className="section-title">
                Sobre <span className="text-accent">Nosotros</span>
              </h2>
              <p className="about__text">
                En <strong>Mostachos Beibi</strong> nacimos con una idea clara: llevar la hamburguesa artesanal a otro nivel.
                Desde nuestro primer local en Corrientes, nos dedicamos a crear combinaciones únicas con ingredientes de primera calidad.
              </p>
              <p className="about__text">
                Cada hamburguesa es preparada al momento con medallones 100% carne vacuna, pan artesanal y salsas caseras.
                No es solo comida, es una experiencia.
              </p>
              <div className="about__stats">
                <div className="stat">
                  <span className="stat__number">5+</span>
                  <span className="stat__label">Sucursales</span>
                </div>
                <div className="stat">
                  <span className="stat__number">50K+</span>
                  <span className="stat__label">Clientes felices</span>
                </div>
              </div>
              <Link to="/nosotros" className="about__more-btn">Conocé más sobre nosotros →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---- FEATURED PRODUCTS ---- */}
      <section className="productos" id="productos-destacados">
        <div className="container">
          <h2 className="section-title text-center">
            Nuestro <span className="text-accent">Menú</span>
          </h2>
          <p className="section-subtitle text-center">Productos destacados</p>

          <div className="productos__grid">
            {featured.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} onToast={onToast} />
            ))}
          </div>

          <div className="text-center" style={{ marginTop: '3rem' }}>
            <Link to="/productos" className="hero__cta">Ver todos los productos</Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
