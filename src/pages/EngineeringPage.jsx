import { useEffect, useRef, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { engineeringContent } from '../data/content';
import LucideIcon from '../components/ui/LucideIcon';
import { ArrowUpRight, Zap } from 'lucide-react';
import './EngineeringPage.css';

gsap.registerPlugin(ScrollTrigger);

/* ─── Mixer Component ─── */
function PropertyMixer({ data }) {
  const [values, setValues] = useState(
    Object.fromEntries(data.sliders.map(s => [s.id, s.default]))
  );

  const recommendation = useMemo(() => {
    const match = data.recommendations.find(r => r.condition(values));
    return match || data.fallback;
  }, [values, data]);

  const handleChange = (id, val) => {
    setValues(prev => ({ ...prev, [id]: Number(val) }));
  };

  const typeColors = {
    compound: '#00E5A0', blend: '#00B4D8', recycled: '#34D399',
    filled: '#8B5CF6', custom: '#F472B6',
  };

  return (
    <div className="mixer">
      <div className="mixer__header">
        <div className="mixer__icon"><Zap size={20} strokeWidth={1.8} /></div>
        <div>
          <h3 className="mixer__title">{data.title}</h3>
          <p className="mixer__subtitle">{data.subtitle}</p>
        </div>
      </div>

      <div className="mixer__body">
        <div className="mixer__sliders">
          {data.sliders.map(slider => (
            <div key={slider.id} className="mixer__slider-group">
              <div className="mixer__slider-header">
                <span className="mixer__slider-icon"><LucideIcon name={slider.icon} size={16} strokeWidth={1.8} /></span>
                <span className="mixer__slider-label">{slider.label}</span>
                <span className="mixer__slider-value">{values[slider.id]}%</span>
              </div>
              <input
                type="range" min={slider.min} max={slider.max}
                value={values[slider.id]}
                onChange={(e) => handleChange(slider.id, e.target.value)}
                className="mixer__slider"
                style={{ '--fill': `${values[slider.id]}%` }}
              />
            </div>
          ))}
        </div>

        <div className="mixer__result">
          <span className="mixer__result-label">Recomendación</span>
          <div className="mixer__result-card" style={{ '--rec-color': typeColors[recommendation.type] || '#00E5A0' }}>
            <span className="mixer__result-type">{recommendation.type}</span>
            <span className="mixer__result-name">{recommendation.name}</span>
          </div>
          <Link to="/contacto" className="mixer__cta">
            <span>Consultar esta formulación</span>
            <ArrowUpRight size={16} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ─── Page ─── */
export default function EngineeringPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.eng-hero__inner > *',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.15 }
      );

      gsap.fromTo('.mixer',
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: '.mixer', start: 'top 85%' },
        }
      );

      gsap.fromTo('.eng-cap',
        { opacity: 0, y: 40, rotateY: -10, transformOrigin: 'left center' },
        {
          opacity: 1, y: 0, rotateY: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: '.eng-caps', start: 'top 85%' },
        }
      );
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="eng-page" ref={pageRef}>
      {/* ─── Hero ─── */}
      <section className="eng-hero">
        <div className="eng-hero__grid-bg" />
        <div className="eng-hero__glow" />
        <div className="eng-hero__inner">
          <span className="tag tag--accent">{engineeringContent.tag}</span>
          <h1 className="eng-hero__title">
            {engineeringContent.title} <span className="eng-hero__accent">{engineeringContent.titleAccent}</span>
          </h1>
          <p className="eng-hero__subtitle">{engineeringContent.subtitle}</p>
        </div>
      </section>

      {/* ─── Mixer ─── */}
      <section className="section">
        <div className="container">
          <PropertyMixer data={engineeringContent.mixer} />

          {/* ─── Capabilities ─── */}
          <div className="eng-caps__header">
            <span className="eng-caps__tag">Servicios de ingeniería</span>
            <h2 className="eng-caps__title">Capacidades técnicas</h2>
          </div>

          <div className="eng-caps">
            {engineeringContent.capabilities.map((cap, i) => (
              <div key={i} className="eng-cap">
                <div className="eng-cap__icon-wrap">
                  <LucideIcon name={cap.icon} size={24} strokeWidth={1.8} />
                </div>
                <div className="eng-cap__content">
                  <h3 className="eng-cap__title">{cap.title}</h3>
                  <p className="eng-cap__desc">{cap.description}</p>
                </div>
                <span className="eng-cap__number">{String(i + 1).padStart(2, '0')}</span>
              </div>
            ))}
          </div>

          {/* ─── CTA ─── */}
          <div className="eng-cta-wrap">
            <Link to="/contacto" className="btn btn--primary btn--lg">
              {engineeringContent.cta}
              <ArrowUpRight size={16} strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
