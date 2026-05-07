import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { industriesContent } from '../data/content';
import LucideIcon from '../components/ui/LucideIcon';
import { ArrowUpRight } from 'lucide-react';
import './IndustriesPage.css';

gsap.registerPlugin(ScrollTrigger);

export default function IndustriesPage() {
  const pageRef = useRef(null);
  const [activeCase, setActiveCase] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.ind-hero__inner > *',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.15 }
      );

      gsap.fromTo('.case-card',
        { opacity: 0, y: 50, scale: 0.97 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.cases__grid', start: 'top 85%' },
        }
      );
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="ind-page" ref={pageRef}>
      {/* ─── Hero ─── */}
      <section className="ind-hero">
        <div className="ind-hero__dots" />
        <div className="ind-hero__inner">
          <span className="tag tag--accent">{industriesContent.tag}</span>
          <h1 className="ind-hero__title">
            {industriesContent.title} <span className="ind-hero__accent">{industriesContent.titleAccent}</span>
          </h1>
          <p className="ind-hero__subtitle">{industriesContent.subtitle}</p>
        </div>
      </section>

      {/* ─── Cases ─── */}
      <section className="section">
        <div className="container">
          <div className="cases__header">
            <span className="cases__tag">Casos de aplicación</span>
            <h2 className="cases__title">El reto → El material → El resultado</h2>
          </div>

          <div className="cases__grid">
            {industriesContent.cases.map((c, i) => (
              <div key={c.id} className={`case-card ${activeCase === i ? 'case-card--expanded' : ''}`}
                style={{ '--case-color': c.color }}
                onClick={() => setActiveCase(activeCase === i ? -1 : i)}
              >
                {/* Header */}
                <div className="case-card__header">
                  <div className="case-card__icon">
                    <LucideIcon name={c.icon} size={22} strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3 className="case-card__title">{c.title}</h3>
                    <span className="case-card__subtitle">{c.subtitle}</span>
                  </div>
                  <span className="case-card__result-badge" style={{ color: c.color }}>
                    {c.result.value}
                  </span>
                </div>

                {/* Expandable body */}
                <div className="case-card__body">
                  {/* Challenge */}
                  <div className="case-card__section">
                    <span className="case-card__section-tag case-card__section-tag--challenge">El reto</span>
                    <p className="case-card__section-text">{c.challenge}</p>
                  </div>

                  {/* Material */}
                  <div className="case-card__section">
                    <span className="case-card__section-tag case-card__section-tag--material">Material</span>
                    <p className="case-card__section-text case-card__section-text--mono">{c.material}</p>
                  </div>

                  {/* Result */}
                  <div className="case-card__result">
                    <span className="case-card__result-value" style={{ color: c.color }}>{c.result.value}</span>
                    <div>
                      <span className="case-card__result-label">{c.result.label}</span>
                      <span className="case-card__result-extra">{c.result.extra}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="ind-cta-wrap">
            <Link to="/contacto" className="btn btn--primary btn--lg">
              Ver cómo aplicamos esto a tu industria
              <ArrowUpRight size={16} strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
