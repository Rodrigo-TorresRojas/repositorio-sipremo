import Image from 'next/image';
import Link from 'next/link';
import logo from '../components/Logo.png';
import { getLatestWebinarImage } from '../lib/getLatestWebinar';

export default function Home() {
  const latestWebinar = getLatestWebinarImage();

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand-slot">
            <Image src={logo} alt="Logo SIPREMO" className="brand-logo" width={124} height={44} priority />
            <div>
              <p className="brand-text">SIPREMO</p>
            </div>
          </div>

          <nav className="nav-links" aria-label="Navegación principal">
            <a href="#inicio">Inicio</a>
            <a href="#investigaciones">Investigaciones</a>
          </nav>

          <div className="topbar-actions">
            <div className="social-links" aria-label="Redes sociales">
              <a href="#" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a>
              <a href="#" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in" /></a>
              <a href="#" aria-label="YouTube"><i className="fa-brands fa-youtube" /></a>
            </div>
            <Link className="admin-btn" href="/admin/login" aria-label="Acceso de administradores">
              <i className="fa-solid fa-user" />
              <span>Admin</span>
            </Link>
            <a className="contact-btn" href="#contactanos">Contáctanos</a>
          </div>
        </div>
      </header>

      <main className="page-shell">
        <section id="inicio" className="hero">
          <div className="hero-media">
            {latestWebinar ? (
              <Image
                src={latestWebinar.publicPath}
                alt="Última noticia de webinar"
                fill
                priority
                className="hero-image"
                unoptimized
              />
            ) : (
              <div className="hero-placeholder" />
            )}
            <div className="hero-overlay">
              <h1>Inteligencia Artificial y Analítica Avanzada Aplicada a Banca y Seguros</h1>
              <p>
                Descubre cómo la IA está transformando el sector financiero en nuestro último webinar.
              </p>
              <div className="hero-cta">
                <a className="primary-btn" href="#noticias-destacadas">Ver noticias destacadas</a>
              </div>
            </div>
          </div>
        </section>

        <section id="noticias-destacadas" className="content-section spotlight">
          <div className="section-heading">
            <span className="section-tag">Noticias destacadas</span>
            <h2>Lo más relevante del momento</h2>
          </div>

          <div className="news-list">
            <article className="news-item">
              <span className="card-label">Destacado principal</span>
              <h3>Titular principal de noticia</h3>
              <p>Una pieza más grande para abrir la portada y dar jerarquía al contenido institucional.</p>
            </article>

            <article className="news-item">
              <span className="card-label">Actualidad</span>
              <h3>Noticia secundaria</h3>
              <p>Resumen corto de una nota que irá debajo del principal.</p>
            </article>

            <article className="news-item">
              <span className="card-label">Actualidad</span>
              <h3>Otra nota destacada</h3>
              <p>Espacio para otra noticia breve sin usar tarjetas pesadas.</p>
            </article>
          </div>
        </section>

        <section id="convocatorias" className="content-section split-section">
          <div className="section-heading">
            <span className="section-tag">Convocatorias y eventos</span>
            <h2>Agenda y oportunidades</h2>
          </div>

          <div className="split-grid">
            <article className="info-panel">
              <h3>Convocatorias</h3>
              <p>Espacio para becas, llamados, inscripciones o publicaciones institucionales.</p>
              <ul>
                <li>Convocatoria abierta 01</li>
                <li>Convocatoria abierta 02</li>
                <li>Convocatoria abierta 03</li>
              </ul>
            </article>

            <article className="info-panel">
              <h3>Eventos</h3>
              <p>Agenda de seminarios, conversatorios, lanzamientos y actividades académicas.</p>
              <ul>
                <li>Evento próximo 01</li>
                <li>Evento próximo 02</li>
                <li>Evento próximo 03</li>
              </ul>
            </article>
          </div>
        </section>

        <section id="investigaciones" className="content-section institutions">
          <div className="section-heading">
            <span className="section-tag">Aliados institucionales</span>
            <h2>Red de colaboración</h2>
          </div>

          <div className="partners-row" aria-label="Aliados institucionales">
            <div className="partner-logo">Logo</div>
            <div className="partner-logo">Logo</div>
            <div className="partner-logo">Logo</div>
            <div className="partner-logo">Logo</div>
          </div>
        </section>

        <section id="contactanos" className="content-section contact-strip">
          <h2>Contáctanos</h2>
          <p>Este bloque queda listo para conectar luego con correo, formulario o WhatsApp.</p>
        </section>
      </main>
    </>
  );
}
