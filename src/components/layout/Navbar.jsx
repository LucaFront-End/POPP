import { useState, useEffect, forwardRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { brand, nav } from '../../data/content';
import { useMagnetic } from '../../hooks/useMagnetic';
import './Navbar.css';

// Magnetic wrapper for navigation links
const MagneticLink = ({ to, className, children, ...props }) => {
  const ref = useMagnetic(0.3); // Gentle strength
  return (
    <Link to={to} className={className} ref={ref} {...props}>
      {children}
    </Link>
  );
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const ctaRef = useMagnetic(0.2); // Even gentler for the bigger CTA button

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${menuOpen ? 'navbar--open' : ''}`}>
      <div className="navbar__inner container">
        <Link to="/" className="navbar__brand">
          <span className="navbar__logo">POPP</span>
          <span className="navbar__logo-sub">plásticos</span>
        </Link>

        <nav className={`navbar__nav ${menuOpen ? 'navbar__nav--open' : ''}`}>
          {nav.links.map((link) => (
            <MagneticLink
              key={link.path}
              to={link.path}
              className={`navbar__link magnetic ${location.pathname === link.path ? 'navbar__link--active' : ''}`}
            >
              {link.label}
              <span className="navbar__link-line" />
            </MagneticLink>
          ))}
          <Link to="/contacto" className="navbar__cta-mobile">
            {brand.tagline}
          </Link>
        </nav>

        <Link to="/contacto" className="navbar__cta magnetic" ref={ctaRef}>
          Contacto
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 13L13 1M13 1H3M13 1V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>

        <button
          className={`navbar__burger ${menuOpen ? 'navbar__burger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
