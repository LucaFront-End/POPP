import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { labContent } from '../data/content';
import LucideIcon from '../components/ui/LucideIcon';
import { ArrowUpRight } from 'lucide-react';
import './LabPage.css';

gsap.registerPlugin(ScrollTrigger);

export default function LabPage() {
  const pageRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero
      gsap.fromTo('.lab-hero__inner > *',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.15 }
      );

      // Pipeline steps
      labContent.pipeline.forEach((_, i) => {
        ScrollTrigger.create({
          trigger: `.pipeline__step[data-step="${i}"]`,
          start: 'top 60%',
          onEnter: () => setActiveStep(i),
          onEnterBack: () => setActiveStep(i),
        });
      });

      gsap.fromTo('.pipeline__step',
        { opacity: 0, x: -40 },
        {
          opacity: 1, x: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.pipeline', start: 'top 80%' },
        }
      );

      // Stats
      gsap.fromTo('.lab-stat',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.lab-stats', start: 'top 85%' },
        }
      );
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="lab-page" ref={pageRef}>
      {/* ─── Hero ─── */}
      <section className="lab-hero">
        <div className="lab-hero__scanline" />
        <div className="lab-hero__noise" />
        <div className="lab-hero__inner">
          <span className="tag tag--accent">{labContent.tag}</span>
          <h1 className="lab-hero__title">
            {labContent.title} <span className="lab-hero__accent">{labContent.titleAccent}</span>
          </h1>
          <p className="lab-hero__subtitle">{labContent.subtitle}</p>
          <div className="lab-hero__statement">
            <span className="lab-hero__bracket">{'{'}</span>
            <p className="lab-hero__statement-text">{labContent.statement}</p>
            <span className="lab-hero__bracket">{'}'}</span>
            <span className="lab-hero__cursor">_</span>
          </div>
        </div>
      </section>

      {/* ─── Pipeline ─── */}
      <section className="section">
        <div className="container">
          <div className="pipeline__header">
            <span className="pipeline__header-tag">Pipeline de aprobación</span>
            <h2 className="pipeline__header-title">Cada lote, 4 etapas de validación</h2>
          </div>

          <div className="pipeline">
            {/* Progress bar */}
            <div className="pipeline__track">
              <div className="pipeline__track-fill" style={{ height: `${((activeStep + 1) / labContent.pipeline.length) * 100}%` }} />
              {labContent.pipeline.map((s, i) => (
                <div key={i} className={`pipeline__track-dot ${i <= activeStep ? 'pipeline__track-dot--active' : ''}`}
                  style={{ top: `${(i / (labContent.pipeline.length - 1)) * 100}%` }} />
              ))}
            </div>

            {/* Steps */}
            <div className="pipeline__steps">
              {labContent.pipeline.map((step, i) => (
                <div key={i} className={`pipeline__step ${i === activeStep ? 'pipeline__step--active' : ''}`} data-step={i}>
                  <div className="pipeline__step-header">
                    <span className="pipeline__step-number">{step.step}</span>
                    <span className="pipeline__step-icon"><LucideIcon name={step.icon} size={22} strokeWidth={1.8} /></span>
                    <h3 className="pipeline__step-title">{step.title}</h3>
                  </div>
                  <p className="pipeline__step-desc">{step.description}</p>
                  <p className="pipeline__step-detail">{step.detail}</p>
                  <div className="pipeline__step-metric">
                    <span className="pipeline__step-metric-value">{step.metric.value}</span>
                    <span className="pipeline__step-metric-label">{step.metric.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ─── Stats ─── */}
          <div className="lab-stats">
            {labContent.stats.map((stat, i) => (
              <div key={i} className="lab-stat">
                <span className="lab-stat__value">{stat.value}</span>
                <span className="lab-stat__label">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* ─── CTA ─── */}
          <div className="lab-cta-wrap">
            <Link to="/contacto" className="btn btn--primary btn--lg">
              Solicitar reporte de calidad
              <ArrowUpRight size={16} strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
