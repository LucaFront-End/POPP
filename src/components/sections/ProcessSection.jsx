import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { processContent } from '../../data/content';
import './ProcessSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function ProcessSection() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);
  const displayRef = useRef(null);
  const prevActive = useRef(0);

  const proc = processContent.processes[active];

  // Entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.proc-section', 
        { opacity: 0 },
        { opacity: 1, duration: 0.6, scrollTrigger: { trigger: '.proc-section', start: 'top 85%' } }
      );
      gsap.fromTo('.proc-header',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.proc-section', start: 'top 80%' } }
      );
      gsap.fromTo('.proc-console',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.15, ease: 'power3.out', scrollTrigger: { trigger: '.proc-section', start: 'top 75%' } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Morph transition on tab change
  useEffect(() => {
    if (!displayRef.current) return;
    const dir = active > prevActive.current ? 1 : -1;
    prevActive.current = active;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Quick exit
    tl.to(displayRef.current, { opacity: 0, x: dir * -30, duration: 0.15 });
    // Re-enter from opposite side
    tl.set(displayRef.current, { x: dir * 30 });
    tl.to(displayRef.current, { opacity: 1, x: 0, duration: 0.45 });

    // Stagger the spec items
    tl.fromTo('.proc-spec-item',
      { opacity: 0, x: dir * 20 },
      { opacity: 1, x: 0, duration: 0.35, stagger: 0.06 },
      '-=0.25'
    );
  }, [active]);

  return (
    <section className="proc-section section" ref={sectionRef}>
      <div className="container">

        {/* Header */}
        <div className="proc-header">
          <span className="tag tag--accent">{processContent.tag}</span>
          <h2 className="proc-title">
            {processContent.title}
          </h2>
        </div>

        {/* Console Layout */}
        <div className="proc-console">

          {/* Left: Tab Buttons */}
          <div className="proc-tabs">
            {processContent.processes.map((p, i) => (
              <button
                key={p.id}
                className={`proc-tab ${i === active ? 'proc-tab--active' : ''}`}
                onClick={() => setActive(i)}
                style={{ '--tab-color': p.color }}
              >
                {/* Active indicator bar */}
                <div className="proc-tab__bar" />

                <div className="proc-tab__content">
                  <span className="proc-tab__symbol">{p.symbol}</span>
                  <span className="proc-tab__name">{p.name}</span>
                </div>

                {/* Arrow indicator */}
                <svg className="proc-tab__arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ))}

            {/* CTA below tabs */}
            <Link to="/contacto" className="proc-cta">
              <span>{processContent.cta}</span>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M1 15L15 1M15 1H5M15 1V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>

          {/* Right: Display Panel */}
          <div className="proc-display" style={{ '--display-color': proc.color }}>

            {/* Decorative grid background */}
            <div className="proc-display__grid" />

            {/* Floating symbol watermark */}
            <span className="proc-display__watermark">{proc.symbol}</span>

            {/* Actual content */}
            <div className="proc-display__content" ref={displayRef}>

              {/* Top: badge + title */}
              <div className="proc-display__header">
                <div className="proc-display__badge" style={{ background: proc.color }}>
                  {proc.symbol}
                </div>
                <div>
                  <h3 className="proc-display__name">{proc.name}</h3>
                  <p className="proc-display__desc">{proc.description}</p>
                </div>
              </div>

              {/* Spec list */}
              <div className="proc-specs">
                <span className="proc-specs__label">Especificaciones técnicas</span>
                <ul className="proc-specs__list">
                  {proc.specs.map((spec, i) => (
                    <li key={i} className="proc-spec-item">
                      <div className="proc-spec-item__dot" style={{ background: proc.color }} />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom status bar */}
              <div className="proc-display__status">
                <div className="proc-status__dot" style={{ background: proc.color }} />
                <span>Proceso validado</span>
                <span className="proc-status__sep">•</span>
                <span>Material disponible</span>
              </div>
            </div>

            {/* Scanline effect */}
            <div className="proc-display__scanline" />
          </div>

        </div>
      </div>
    </section>
  );
}
