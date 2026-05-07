import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import './CtaSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function CtaSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.cta-final__inner > *',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: '.cta-final', start: 'top 80%' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="cta-final" ref={sectionRef}>
      <div className="cta-final__glow" />
      <div className="cta-final__inner">
        <span className="cta-final__tag">¿Listo para optimizar?</span>
        <h2 className="cta-final__title">
          Eliminá la variabilidad.
          <br />
          <span className="cta-final__title-accent">Empezá por el material.</span>
        </h2>
        <p className="cta-final__desc">
          Contanos tu proceso y recibí una recomendación técnica personalizada sin costo.
        </p>
        <div className="cta-final__actions">
          <Link to="/contacto" className="cta-final__btn cta-final__btn--primary">
            <span>Evaluar mi material</span>
            <span className="cta-final__btn-icon">
              <ArrowUpRight size={18} strokeWidth={2} />
            </span>
          </Link>
          <a href="https://wa.me/525512345678" target="_blank" rel="noopener noreferrer" className="cta-final__btn cta-final__btn--secondary">
            <span>Contacto directo</span>
          </a>
        </div>
        <div className="cta-final__trust">
          <span className="cta-final__trust-item">15+ años de experiencia</span>
          <span className="cta-final__trust-dot" />
          <span className="cta-final__trust-item">200+ clientes industriales</span>
          <span className="cta-final__trust-dot" />
          <span className="cta-final__trust-item">99.2% consistencia por lote</span>
        </div>
      </div>
    </section>
  );
}
