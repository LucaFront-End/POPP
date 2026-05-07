import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { productsContent } from '../../data/content';
import './PortfolioSection.css';

gsap.registerPlugin(ScrollTrigger);

function ManifestRow({ item, hasSpecs }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`manifest-row ${hovered ? 'manifest-row--active' : ''}`}
      style={{ '--row-color': item.color }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Symbol + Name */}
      <div className="manifest-row__left">
        <div className="manifest-row__symbol">
          <span>{item.symbol}</span>
        </div>
        <div className="manifest-row__info">
          <span className="manifest-row__name">{item.name}</span>
          <div className="manifest-row__props">
            {item.properties.map((prop, i) => (
              <span key={i} className="manifest-row__prop">{prop}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Technical data — slides in on hover */}
      <div className="manifest-row__right">
        {hasSpecs ? (
          <>
            <div className="manifest-row__spec">
              <span className="manifest-row__spec-value">{item.temp}</span>
              <span className="manifest-row__spec-label">Temp</span>
            </div>
            <div className="manifest-row__spec">
              <span className="manifest-row__spec-value">{item.density}</span>
              <span className="manifest-row__spec-label">g/cm³</span>
            </div>
          </>
        ) : (
          <div className="manifest-row__spec">
            <span className="manifest-row__spec-value">♻</span>
            <span className="manifest-row__spec-label">Reciclado</span>
          </div>
        )}
      </div>
    </div>
  );
}

function ManifestColumn({ group, dotClass, hasSpecs }) {
  return (
    <div className="manifest-col">
      {/* Column header */}
      <div className="manifest-col__header">
        <div className="manifest-col__label">
          <div className={`manifest-col__dot ${dotClass}`} />
          <h3 className="manifest-col__title">{group.title}</h3>
        </div>
        <p className="manifest-col__sub">{group.subtitle}</p>
      </div>

      {/* Rows */}
      <div className="manifest-col__rows">
        {group.items.map((item, i) => (
          <ManifestRow key={i} item={item} hasSpecs={hasSpecs} />
        ))}
      </div>
    </div>
  );
}

export default function PortfolioSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.portfolio-header',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: '.portfolio-section', start: 'top 80%' } }
      );
      gsap.fromTo('.manifest-col',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.2, ease: 'power3.out',
          scrollTrigger: { trigger: '.manifest-grid', start: 'top 82%' } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="portfolio-section section" ref={sectionRef}>
      <div className="container">

        {/* Header */}
        <div className="portfolio-header">
          <span className="tag tag--accent">{productsContent.tag}</span>
          <div className="portfolio-header__row">
            <div>
              <h2 className="portfolio-title">{productsContent.title}</h2>
              <p className="portfolio-intro">{productsContent.intro}</p>
            </div>
            <Link to="/productos" className="portfolio-cta">
              <span>Ver catálogo completo</span>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M1 15L15 1M15 1H5M15 1V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </div>

        {/* Two-column Grid */}
        <div className="manifest-grid">
          <ManifestColumn
            group={productsContent.virgin}
            dotClass="manifest-col__dot--virgin"
            hasSpecs={true}
          />
          <ManifestColumn
            group={productsContent.recycled}
            dotClass="manifest-col__dot--recycled"
            hasSpecs={false}
          />
        </div>

      </div>
    </section>
  );
}
