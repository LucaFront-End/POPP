import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useMagnetic } from '../../hooks/useMagnetic';
import { heroContent, problemContent, solutionContent } from '../../data/content';
import LucideIcon from '../ui/LucideIcon';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

/* ─── Interactive 3D Core ─── */
function AbstractCore() {
  const coreRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!coreRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const xPos = (clientX / innerWidth - 0.5) * 60;
      const yPos = (clientY / innerHeight - 0.5) * 60;
      gsap.to(coreRef.current, {
        rotateY: xPos,
        rotateX: -yPos,
        duration: 1.5,
        ease: 'power3.out',
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="hero-visual">
      <div className="hero-visual__inner" ref={coreRef}>
        <div className="core-glow" />
        <div className="core-ring core-ring--1" />
        <div className="core-ring core-ring--2" />
        <div className="core-ring core-ring--3" />
        <div className="core-ring core-ring--4" />
        <div className="core-particle" />
      </div>
    </div>
  );
}

/* ─── Spotlight Bento Cell ─── */
function BentoCell({ children, className, delay = 0 }) {
  const cellRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cellRef.current) return;
    const rect = cellRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cellRef.current.style.setProperty('--mouse-x', `${x}px`);
    cellRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div
      ref={cellRef}
      className={`bento-cell ${className}`}
      onMouseMove={handleMouseMove}
      style={{ '--animation-order': delay }}
    >
      <div className="bento-cell__spotlight" />
      <div className="bento-cell__content">{children}</div>
    </div>
  );
}

/* ─── Accordion Card with Video ─── */
function AccordionCard({ point, index, videoSrc }) {
  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <div
      ref={cardRef}
      className={`accordion-card ${isHovered ? 'accordion-card--active' : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        className="ac-video"
        src={videoSrc}
        muted
        loop
        playsInline
        preload="metadata"
      />

      {/* Dark overlay (shows on hover) */}
      <div className="ac-overlay" />

      {/* Ghost number */}
      <span className="ac-num">0{index + 1}</span>

      {/* Collapsed: vertical title — shown by default */}
      <div className="ac-default">
        <div className="ac-icon"><LucideIcon name={point.icon} size={22} /></div>
        <p className="ac-vtitle">{point.title}</p>
      </div>

      {/* Expanded: full content — shown on hover */}
      <div className="ac-hover">
        <div className="ac-icon-lg"><LucideIcon name={point.icon} size={26} strokeWidth={2} /></div>
        <h3 className="ac-title">{point.title}</h3>
        <p className="ac-desc">{point.description}</p>
      </div>

      {/* Bottom accent bar */}
      <div className="ac-bar" />
    </div>
  );
}

/* ─── Hero Section ─── */
export default function Hero() {
  const heroRef = useRef(null);
  const problemRef = useScrollReveal();
  const primaryCtaRef = useMagnetic(0.2);
  const secondaryCtaRef = useMagnetic(0.2);

  // Video sources — placed in public/videos/
  const videoSources = [
    '/videos/sol1.mp4',
    '/videos/sol2.mp4',
    '/videos/sol3.mp4',
    '/videos/sol4.mp4',
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.fromTo('.hero__bg-grid', { opacity: 0 }, { opacity: 1, duration: 2 }, 0)
        .fromTo('.bento-cell', { opacity: 0, y: 40, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 1.2, stagger: 0.1 }, 0.2)
        .fromTo('.hero__title-word', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, stagger: 0.05 }, 0.4)
        .fromTo('.hero-visual__inner', { scale: 0.5, rotateX: 90, opacity: 0 }, { scale: 1, rotateX: 0, opacity: 1, duration: 2, ease: 'elastic.out(1, 0.5)' }, 0.6)
        .fromTo('.stat-card', { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.8, stagger: 0.1 }, 0.8);

      // Hero parallax
      gsap.to('.hero__bento', {
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.2 },
        y: 80, opacity: 0.2, scale: 0.98,
      });

      // Accordion entrance
      gsap.fromTo('.accordion-card',
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.accordion-grid', start: 'top 85%', toggleActions: 'play none none none' },
        }
      );

      // ═══ BLACKOUT — Pinned scroll timeline ═══
      const boTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.blackout',
          start: 'top top',
          end: '+=250%',
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
        },
      });

      // Phase 1: Darkness falls (0 → 0.15)
      boTl.fromTo('.blackout', { backgroundColor: '#f5f5f7' }, { backgroundColor: '#0A0A0F', duration: 0.15 }, 0);
      boTl.fromTo('.blackout__noise', { opacity: 0 }, { opacity: 0.04, duration: 0.15 }, 0);

      // Phase 2: Line 1 fades in — calm white (0.15 → 0.35)
      boTl.fromTo('.blackout__line1',
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 0.2 }, 0.15
      );

      // Phase 3: Line 2 SLAMS in — emergency (0.35 → 0.55)
      boTl.fromTo('.blackout__flash',
        { opacity: 0.8 },
        { opacity: 0, duration: 0.15 }, 0.35
      );
      boTl.fromTo('.blackout__line2',
        { opacity: 0, y: 80, scale: 1.1 },
        { opacity: 1, y: 0, scale: 1, duration: 0.2, ease: 'power4.out' }, 0.35
      );

      // Phase 4: Scanline sweep (0.4 → 0.6)
      boTl.fromTo('.blackout__scanline',
        { x: '-100%', opacity: 0.6 },
        { x: '200%', opacity: 0, duration: 0.2 }, 0.4
      );

      // Phase 5: Description + Metrics (0.55 → 0.8)
      boTl.fromTo('.blackout__desc',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.15 }, 0.55
      );
      boTl.fromTo('.blackout__metric',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.15, stagger: 0.05 }, 0.6
      );

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef}>

      {/* ═══ HERO ═══ */}
      <section className="hero">
        <div className="hero__bg-grid" />
        <div className="hero__container container">
          <div className="hero__bento">

            <BentoCell className="bento-main" delay={1}>
              <div className="hero__tag">
                <span className="hero__tag-dot" />
                <span className="hero__tag-text">{heroContent.tag}</span>
                <div className="hero__tag-line" />
              </div>
              <h1 className="hero__title">
                {heroContent.title.split(' ').map((word, i) => (
                  <span key={i} style={{ display: 'inline-block', marginRight: '0.25em' }}>
                    <span className="hero__title-word-wrap">
                      <span className="hero__title-word">
                        {i === 0 || i === 1 ? <span className="hero__title-accent">{word}</span> : word}
                      </span>
                    </span>
                  </span>
                ))}
              </h1>
              <p className="hero__subtitle">{heroContent.subtitle}</p>
              <div className="hero__actions">
                <Link to="/contacto" className="btn btn--primary magnetic" ref={primaryCtaRef}>
                  <span className="btn__text">{heroContent.ctaPrimary}</span>
                  <div className="btn__icon-wrap">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <path d="M1 15L15 1M15 1H5M15 1V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </Link>
                <Link to="/productos" className="btn btn--outline magnetic" ref={secondaryCtaRef}>
                  <span className="btn__text">{heroContent.ctaSecondary}</span>
                </Link>
              </div>
            </BentoCell>

            <BentoCell className="bento-visual-wrapper" delay={2}>
              <div className="bento-visual-corner bento-visual-corner--tl" />
              <div className="bento-visual-corner bento-visual-corner--tr" />
              <div className="bento-visual-corner bento-visual-corner--bl" />
              <div className="bento-visual-corner bento-visual-corner--br" />
              <AbstractCore />
            </BentoCell>

            <div className="bento-stats">
              {heroContent.stats.map((stat, i) => (
                <BentoCell key={i} className="stat-card group" delay={3 + i * 0.1}>
                  <div className="stat-card__icon">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M1 6H11M6 1V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <span className="stat-card__value">{stat.value}</span>
                  <span className="stat-card__label">{stat.label}</span>
                </BentoCell>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ═══ PROBLEM — Blackout de Máquina ═══ */}
      <section className="blackout" ref={problemRef}>
        {/* Noise overlay */}
        <div className="blackout__noise" />
        {/* Scanline sweep */}
        <div className="blackout__scanline" />

        <div className="blackout__content">
          {/* Line 1 — calm, white */}
          <h2 className="blackout__line1">
            {problemContent.title}
          </h2>

          {/* Line 2 — emergency red */}
          <h2 className="blackout__line2">
            <span className="blackout__flash" />
            <span className="blackout__accent">{problemContent.titleAccent}</span>
          </h2>

          {/* Description */}
          <p className="blackout__desc">{problemContent.description}</p>

          {/* Metrics */}
          <div className="blackout__metrics">
            {problemContent.metrics.map((m, i) => (
              <div key={i} className="blackout__metric">
                <span className="blackout__metric-value">{m.value}</span>
                <span className="blackout__metric-label">{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SOLUTION — Video Accordion ═══ */}
      <section className="solution-accordion section">
        <div className="container">

          <div className="solacc-header">
            <span className="tag tag--accent">{solutionContent.tag}</span>
            <h2 className="solacc-title">
              {solutionContent.title}{' '}
              <span className="text-gradient">{solutionContent.titleAccent}</span>
            </h2>
            <p className="solacc-sub">
              Cada aspecto de nuestro material está optimizado para eliminar la variabilidad en planta.
            </p>
          </div>

          <div className="accordion-grid">
            {solutionContent.points.map((point, i) => (
              <AccordionCard
                key={i}
                point={point}
                index={i}
                videoSrc={videoSources[i]}
              />
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
