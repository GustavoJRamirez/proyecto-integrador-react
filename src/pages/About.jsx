import './About.css';

const About = () => {
  return (
    <main className="about-page">
      {/* ---- INTRO ---- */}
      <section className="about-hero">
        <div className="container">
          <h1 className="section-title text-center">
            Sobre <span className="text-accent">Nosotros</span>
          </h1>
          <p className="section-subtitle text-center">
            Conocé la historia detrás de las mejores hamburguesas de Corrientes
          </p>
        </div>
      </section>

      {/* ---- HISTORIA ---- */}
      <section className="about-section">
        <div className="container">
          <div className="about__grid">
            <div className="about__image">
              <img src="/img/local.jpg" alt="Local de Mostachos Beibi" className="about__image-img" />
            </div>
            <div className="about__content">
              <h2 className="section-title">
                Nuestra <span className="text-accent">Historia</span>
              </h2>
              <p className="about__text">
                En <strong>Mostachos Beibi</strong> nacimos con una idea clara: llevar la hamburguesa artesanal a otro nivel.
                Desde nuestro primer local en Corrientes, nos dedicamos a crear combinaciones únicas con ingredientes de primera calidad.
              </p>
              <p className="about__text">
                Cada hamburguesa es preparada al momento con medallones 100% carne vacuna, pan artesanal y salsas caseras.
                No es solo comida, es una experiencia.
              </p>
              <p className="about__text">
                Lo que comenzó como un sueño en un pequeño local, hoy se convirtió en una marca reconocida con más de 5 sucursales
                en toda la ciudad. Nuestro compromiso sigue siendo el mismo: calidad, sabor y pasión en cada bocado.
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
                <div className="stat">
                  <span className="stat__number">21+</span>
                  <span className="stat__label">Productos</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---- VALORES ---- */}
      <section className="about-values">
        <div className="container">
          <h2 className="section-title text-center">
            Nuestros <span className="text-accent">Valores</span>
          </h2>
          <div className="values__grid">
            <div className="value-card">
              <span className="value-card__icon">🔥</span>
              <h3>Pasión</h3>
              <p>Ponemos el corazón en cada hamburguesa que preparamos. La cocina es nuestra pasión.</p>
            </div>
            <div className="value-card">
              <span className="value-card__icon">⭐</span>
              <h3>Calidad</h3>
              <p>Solo usamos ingredientes de primera calidad. Medallones 100% carne vacuna y pan artesanal.</p>
            </div>
            <div className="value-card">
              <span className="value-card__icon">❤️</span>
              <h3>Comunidad</h3>
              <p>Somos parte de Corrientes. Crecimos gracias a nuestros clientes y vecinos.</p>
            </div>
            <div className="value-card">
              <span className="value-card__icon">🚀</span>
              <h3>Innovación</h3>
              <p>Siempre buscamos sorprenderte con nuevos sabores y combinaciones únicas.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- UBICACIONES ---- */}
      <section className="ubicaciones">
        <div className="container">
          <h2 className="section-title text-center">
            ¿Dónde <span className="text-accent">estamos?</span>
          </h2>
          <div className="ubicaciones__grid">
            <div className="ubicacion-card">
              <div className="ubicacion-icon">📍</div>
              <h3>Lavalle y Artaza</h3>
              <p className="ubicacion-barrio">(B° 17 de Agosto)</p>
              <p>Martes a Domingo</p>
              <p>19:30 a 01:30 hs</p>
            </div>
            <div className="ubicacion-card">
              <div className="ubicacion-icon">📍</div>
              <h3>Avenida Artigas 1390</h3>
              <p className="ubicacion-takeaway">(TAKE AWAY)</p>
              <p>Martes a Domingo</p>
              <p>19:30 a 01:30 hs</p>
            </div>
            <div className="ubicacion-card">
              <div className="ubicacion-icon">📍</div>
              <h3>Caá Guazú y Costanera</h3>
              <p>Lunes a Lunes</p>
              <p>19:30 a 01:30 hs</p>
            </div>
            <div className="ubicacion-card">
              <div className="ubicacion-icon">📍</div>
              <h3>Bolívar 1620</h3>
              <p>Lunes a Lunes</p>
              <p>19:30 a 01:00 hs</p>
            </div>
            <div className="ubicacion-card">
              <div className="ubicacion-icon">📍</div>
              <h3>Santa Ana</h3>
              <p className="ubicacion-barrio">(Ruta 43 y Ex Vía)</p>
              <p>Lunes a Lunes</p>
              <p>19:00 a 00:30 hs</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
