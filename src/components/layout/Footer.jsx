import { Link } from 'react-router-dom';
import { brand, nav } from '../../data/content';
import './Footer.css';

const marqueeItems = [
  'Polipropileno',
  'HDPE',
  'LDPE',
  'Poliestireno',
  'Inyección',
  'Extrusión',
  'Soplado',
  'Control de calidad',
  'Ingeniería de materiales',
  'Precisión en cada pellet',
];

export default function Footer() {
  return (
    <footer className="footer">
      {/* Marquee */}
      <div className="footer__marquee">
        <div className="footer__marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="footer__marquee-item">
              {item}
              <span className="footer__marquee-sep">◆</span>
            </span>
          ))}
        </div>
      </div>

      <div className="footer__body container">
        <div className="footer__grid">
          {/* Brand Column */}
          <div className="footer__col footer__col--brand">
            <div className="footer__brand">
              <span className="footer__logo">POPP</span>
              <span className="footer__logo-sub">plásticos</span>
            </div>
            <p className="footer__tagline">{brand.tagline}</p>
            <p className="footer__legal">{brand.legal}</p>
          </div>

          {/* Navigation */}
          <div className="footer__col">
            <h4 className="footer__col-title">Navegación</h4>
            {nav.links.slice(0, 4).map((link) => (
              <Link key={link.path} to={link.path} className="footer__link">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Empresa</h4>
            {nav.links.slice(4).map((link) => (
              <Link key={link.path} to={link.path} className="footer__link">
                {link.label}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contacto</h4>
            <a href={`mailto:${brand.email}`} className="footer__link">{brand.email}</a>
            <a href={`tel:${brand.phone}`} className="footer__link">{brand.phone}</a>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} {brand.legal}. Todos los derechos reservados.
          </p>
          <p className="footer__credits">
            Diseño y desarrollo con <span className="text-gradient">precisión industrial</span>
          </p>
        </div>
      </div>

      <div className="grid-bg" />
    </footer>
  );
}
