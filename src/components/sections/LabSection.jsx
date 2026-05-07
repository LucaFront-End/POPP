import { useState, useRef, useEffect, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { labContent } from '../../data/content';
import LucideIcon from '../ui/LucideIcon';
import './LabSection.css';

gsap.registerPlugin(ScrollTrigger);

/* Scramble text effect — reveals real text from random characters */
function useScrambleText(targetRef, text, trigger) {
  useEffect(() => {
    if (!targetRef.current || trigger === null) return;
    const el = targetRef.current;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&';
    let frame = 0;
    const totalFrames = 20;
    const interval = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const revealed = Math.floor(progress * text.length);
      let output = '';
      for (let i = 0; i < text.length; i++) {
        if (text[i] === ' ') { output += ' '; continue; }
        output += i < revealed ? text[i] : chars[Math.floor(Math.random() * chars.length)];
      }
      el.textContent = output;
      if (frame >= totalFrames) {
        clearInterval(interval);
        el.textContent = text;
      }
    }, 30);
    return () => clearInterval(interval);
  }, [targetRef, text, trigger]);
}

/* Capability Node */
function CapNode({ cap, index, isActive, onEnter, onLeave, position }) {
  return (
    <button
      className={`hud-node hud-node--${position} ${isActive ? 'hud-node--active' : ''}`}
      onMouseEnter={() => onEnter(index)}
      onMouseLeave={onLeave}
      style={{ '--node-delay': `${index * 0.1}s` }}
    >
      <div className="hud-node__icon">
        <LucideIcon name={cap.icon} size={22} strokeWidth={1.8} />
      </div>
      <span className="hud-node__title">{cap.title}</span>
      <div className="hud-node__ping" />
    </button>
  );
}

export default function LabSection() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  // Start with first module active, but unlock after first interaction
  const [activeIdx, setActiveIdx] = useState(0);
  const hasInteracted = useRef(false);

  const activeCap = activeIdx !== null ? labContent.capabilities[activeIdx] : null;

  useScrambleText(titleRef, activeCap?.title || '', activeIdx);
  useScrambleText(descRef, activeCap?.description || '', activeIdx);

  const handleEnter = useCallback((idx) => {
    hasInteracted.current = true;
    setActiveIdx(idx);
  }, []);

  const handleLeave = useCallback(() => {
    // After first interaction, go to idle. Before that, stay on module 0.
    if (hasInteracted.current) {
      setActiveIdx(null);
    }
  }, []);

  // Entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.lab-header',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: '.lab-section', start: 'top 80%' } }
      );
      gsap.fromTo('.hud-container',
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: '.hud-container', start: 'top 82%' } }
      );
      gsap.fromTo('.hud-node',
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.7)',
          scrollTrigger: { trigger: '.hud-container', start: 'top 78%' } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Node positions: top-left, top-right, bottom-left, bottom-right
  const positions = ['tl', 'tr', 'bl', 'br'];

  return (
    <section className="lab-section section" ref={sectionRef}>
      <div className="container">

        {/* Header */}
        <div className="lab-header">
          <span className="tag tag--accent">{labContent.tag}</span>
          <h2 className="lab-title">{labContent.title}</h2>
          <p className="lab-statement">
            <span className="lab-statement__em">{labContent.statement}</span>
          </p>
        </div>

        {/* HUD Container */}
        <div className="hud-container">

          {/* SVG Connection Lines */}
          <svg className="hud-lines" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet">
            <line x1="160" y1="120" x2="340" y2="210" className={`hud-line ${activeIdx === 0 ? 'hud-line--active' : ''}`} />
            <line x1="640" y1="120" x2="460" y2="210" className={`hud-line ${activeIdx === 1 ? 'hud-line--active' : ''}`} />
            <line x1="160" y1="380" x2="340" y2="290" className={`hud-line ${activeIdx === 2 ? 'hud-line--active' : ''}`} />
            <line x1="640" y1="380" x2="460" y2="290" className={`hud-line ${activeIdx === 3 ? 'hud-line--active' : ''}`} />
            <line x1="400" y1="180" x2="400" y2="320" className="hud-line hud-line--cross" />
            <line x1="320" y1="250" x2="480" y2="250" className="hud-line hud-line--cross" />
          </svg>

          {/* 4 Nodes */}
          {labContent.capabilities.map((cap, i) => (
            <CapNode
              key={i}
              cap={cap}
              index={i}
              position={positions[i]}
              isActive={activeIdx === i}
              onEnter={handleEnter}
              onLeave={handleLeave}
            />
          ))}

          {/* Central Display Screen */}
          <div className={`hud-screen ${activeIdx !== null ? 'hud-screen--active' : ''}`}>
            <div className="hud-screen__border" />

            {activeIdx !== null ? (
              <div className="hud-screen__content" key={activeIdx}>
                <div className="hud-screen__status">
                  <div className="hud-screen__status-dot" />
                  <span>DIAGNÓSTICO ACTIVO</span>
                </div>
                <div className="hud-screen__icon">
                  <LucideIcon name={activeCap.icon} size={36} strokeWidth={1.5} />
                </div>
                <h4 className="hud-screen__title" ref={titleRef}>{activeCap.title}</h4>
                <p className="hud-screen__desc" ref={descRef}>{activeCap.description}</p>
                <div className="hud-screen__code">
                  <span>CAP-0{activeIdx + 1}</span>
                  <span className="hud-screen__blink">█</span>
                </div>
              </div>
            ) : (
              <div className="hud-screen__idle">
                <div className="hud-screen__pulse" />
                <span className="hud-screen__idle-text">Hover sobre un módulo</span>
                <span className="hud-screen__idle-sub">para inspeccionar capacidad</span>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
