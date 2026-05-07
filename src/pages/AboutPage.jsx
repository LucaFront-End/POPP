import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { aboutContent } from '../data/content';
import LucideIcon from '../components/ui/LucideIcon';
import { ArrowUpRight, X, Check } from 'lucide-react';
import './AboutPage.css';

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-hero__inner > *',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.15 }
      );

      gsap.fromTo('.manifesto__col',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out',
          scrollTrigger: { trigger: '.manifesto', start: 'top 80%' },
        }
      );

      gsap.fromTo('.about-value',
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: '.about-values', start: 'top 85%' },
        }
      );

      gsap.fromTo('.about-diff',
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1, scale: 1, duration: 0.6, stagger: 0.15, ease: 'back.out(1.5)',
          scrollTrigger: { trigger: '.about-diffs', start: 'top 85%' },
        }
      );
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="about-page" ref={pageRef}>
      {/* ─── Hero ─── */}
      <section className="about-hero">
        <div className="about-hero__inner">
          <span className="tag tag--accent">{aboutContent.tag}</span>
          <h1 className="about-hero__title">
            {aboutContent.title}<br />
            <span className="about-hero__accent">{aboutContent.titleAccent}</span>
          </h1>
          <p className="about-hero__desc">{aboutContent.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* ─── Manifesto ─── */}
          <div className="manifesto__header">
            <span className="manifesto__tag">Manifiesto</span>
            <h2 className="manifesto__title">¿Qué nos diferencia?</h2>
          </div>

          <div className="manifesto">
            {/* Traditional */}
            <div className="manifesto__col manifesto__col--trad">
              <h3 className="manifesto__col-title">{aboutContent.manifesto.traditional.title}</h3>
              <ul className="manifesto__list">
                {aboutContent.manifesto.traditional.points.map((p, i) => (
                  <li key={i} className="manifesto__item manifesto__item--trad">
                    <X size={14} strokeWidth={2.5} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* VS */}
            <div className="manifesto__vs">VS</div>

            {/* POPP */}
            <div className="manifesto__col manifesto__col--popp">
              <h3 className="manifesto__col-title">{aboutContent.manifesto.popp.title}</h3>
              <ul className="manifesto__list">
                {aboutContent.manifesto.popp.points.map((p, i) => (
                  <li key={i} className="manifesto__item manifesto__item--popp">
                    <Check size={14} strokeWidth={2.5} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ─── Philosophy ─── */}
          <div className="about-philosophy">
            <blockquote className="about-philosophy__quote">
              <span className="about-philosophy__mark">"</span>
              {aboutContent.philosophy}
              <span className="about-philosophy__mark">"</span>
            </blockquote>
          </div>

          {/* ─── Differentials ─── */}
          <div className="about-diffs">
            {aboutContent.differentials.map((d, i) => (
              <div key={i} className="about-diff">
                <span className="about-diff__icon"><LucideIcon name={d.icon} size={22} strokeWidth={1.8} /></span>
                <span className="about-diff__text">{d.text}</span>
              </div>
            ))}
          </div>

          {/* ─── Values ─── */}
          <div className="about-values__header">
            <span className="about-values__tag">Principios</span>
            <h2 className="about-values__title">Nuestros valores</h2>
          </div>

          <div className="about-values">
            {aboutContent.values.map((val, i) => (
              <div key={i} className="about-value">
                <div className="about-value__indicator">
                  <div className="about-value__icon">
                    <LucideIcon name={val.icon} size={18} strokeWidth={1.8} />
                  </div>
                  {i < aboutContent.values.length - 1 && <div className="about-value__line" />}
                </div>
                <div className="about-value__content">
                  <h3 className="about-value__title">{val.title}</h3>
                  <p className="about-value__desc">{val.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* ─── CTA ─── */}
          <div className="about-cta-wrap">
            <Link to="/contacto" className="btn btn--primary btn--lg">
              Conversemos sobre tu proceso
              <ArrowUpRight size={16} strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
