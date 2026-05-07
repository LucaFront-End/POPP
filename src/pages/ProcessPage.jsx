import { useEffect, useRef, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { processContent } from '../data/content';
import { Thermometer, Gauge, Timer, Minimize2, ArrowUpRight, Calculator, ChevronRight } from 'lucide-react';
import './ProcessPage.css';

gsap.registerPlugin(ScrollTrigger);

/* ─── Waste Calculator ─── */
function WasteCalculator({ data }) {
  const [waste, setWaste] = useState(data.defaults.wastePercent);
  const kg = data.defaults.kgPerMonth;
  const cost = data.defaults.costPerKg;
  const loss = useMemo(() => ((waste / 100) * kg * cost).toFixed(0), [waste, kg, cost]);
  const saved = useMemo(() => (((waste - Math.max(waste * 0.55, 1.5)) / 100) * kg * cost).toFixed(0), [waste, kg, cost]);

  return (
    <div className="calc">
      <div className="calc__header">
        <div className="calc__icon"><Calculator size={20} strokeWidth={1.8} /></div>
        <div>
          <h3 className="calc__title">{data.title}</h3>
          <p className="calc__subtitle">{data.subtitle}</p>
        </div>
      </div>
      <div className="calc__body">
        <div className="calc__input-group">
          <label className="calc__label">
            Tu desperdicio actual
            <span className="calc__label-value">{waste}%</span>
          </label>
          <input
            type="range" min="1" max="25" step="0.5"
            value={waste}
            onChange={(e) => setWaste(Number(e.target.value))}
            className="calc__slider"
            style={{ '--fill': `${(waste / 25) * 100}%` }}
          />
          <div className="calc__range-labels">
            <span>1%</span><span>25%</span>
          </div>
        </div>
        <div className="calc__results">
          <div className="calc__result calc__result--loss">
            <span className="calc__result-label">Pérdida mensual estimada</span>
            <span className="calc__result-value">${Number(loss).toLocaleString('es-MX')} USD</span>
          </div>
          <div className="calc__result calc__result--save">
            <span className="calc__result-label">Ahorro potencial con POPP</span>
            <span className="calc__result-value">${Number(saved).toLocaleString('es-MX')} USD</span>
          </div>
        </div>
        <Link to="/contacto" className="calc__cta">
          <span>Estabilizar mi proceso</span>
          <ArrowUpRight size={16} strokeWidth={2} />
        </Link>
      </div>
    </div>
  );
}

/* ─── Page ─── */
export default function ProcessPage() {
  const [active, setActive] = useState(0);
  const pageRef = useRef(null);
  const proc = processContent.processes[active];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.pp-hero__inner > *',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.15 }
      );

      gsap.fromTo('.blueprint',
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: '.blueprint', start: 'top 85%' },
        }
      );

      gsap.fromTo('.calc',
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: '.calc', start: 'top 85%' },
        }
      );
    }, pageRef);
    return () => ctx.revert();
  }, []);

  /* Animate panel change */
  useEffect(() => {
    gsap.fromTo('.blueprint__panel',
      { opacity: 0, x: 30 },
      { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' }
    );
  }, [active]);

  const paramIcons = {
    temp: <Thermometer size={16} strokeWidth={1.8} />,
    pressure: <Gauge size={16} strokeWidth={1.8} />,
    cycle: <Timer size={16} strokeWidth={1.8} />,
    shrinkage: <Minimize2 size={16} strokeWidth={1.8} />,
  };
  const paramLabels = { temp: 'Temperatura', pressure: 'Presión', cycle: 'Ciclo', shrinkage: 'Contracción' };

  return (
    <div className="process-page" ref={pageRef}>
      {/* ─── Hero ─── */}
      <section className="pp-hero">
        <div className="pp-hero__grid-bg" />
        <div className="pp-hero__glow" />
        <div className="pp-hero__inner">
          <span className="tag tag--accent">{processContent.tag}</span>
          <h1 className="pp-hero__title">
            {processContent.title} <span className="pp-hero__accent">{processContent.titleAccent}</span>
          </h1>
          <p className="pp-hero__subtitle">{processContent.subtitle}</p>
        </div>
      </section>

      {/* ─── Blueprint Console ─── */}
      <section className="section">
        <div className="container">
          <div className="blueprint">
            {/* Tabs */}
            <div className="blueprint__tabs">
              {processContent.processes.map((p, i) => (
                <button
                  key={p.id}
                  className={`blueprint__tab ${active === i ? 'blueprint__tab--active' : ''}`}
                  style={{ '--tab-color': p.color }}
                  onClick={() => setActive(i)}
                >
                  <span className="blueprint__tab-symbol">{p.symbol}</span>
                  <span className="blueprint__tab-name">{p.name}</span>
                  <span className="blueprint__tab-line" />
                </button>
              ))}
            </div>

            {/* Panel */}
            <div className="blueprint__panel" key={active}>
              {/* Hero line */}
              <p className="blueprint__hero-line" style={{ color: proc.color }}>{proc.heroLine}</p>
              <p className="blueprint__desc">{proc.description}</p>

              <div className="blueprint__grid">
                {/* Params */}
                <div className="blueprint__params">
                  <h4 className="blueprint__section-title">Parámetros de Proceso</h4>
                  <div className="blueprint__params-grid">
                    {Object.entries(proc.params).map(([key, val]) => (
                      <div key={key} className="blueprint__param">
                        <span className="blueprint__param-icon" style={{ color: proc.color }}>{paramIcons[key]}</span>
                        <div>
                          <span className="blueprint__param-label">{paramLabels[key]}</span>
                          <span className="blueprint__param-value">{val}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Specs */}
                <div className="blueprint__specs">
                  <h4 className="blueprint__section-title">Ventajas Técnicas</h4>
                  <ul className="blueprint__specs-list">
                    {proc.specs.map((spec, i) => (
                      <li key={i} className="blueprint__spec">
                        <ChevronRight size={14} strokeWidth={2.5} style={{ color: proc.color }} />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Benchmarks */}
              <div className="blueprint__benchmarks">
                <h4 className="blueprint__section-title">Resultados Medidos</h4>
                <div className="blueprint__bench-grid">
                  {proc.benchmarks.map((b, i) => (
                    <div key={i} className="blueprint__bench">
                      <span className="blueprint__bench-value" style={{ color: proc.color }}>{b.value}</span>
                      <span className="blueprint__bench-label">{b.label}</span>
                      <span className="blueprint__bench-desc">{b.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Materials */}
              <div className="blueprint__materials">
                <h4 className="blueprint__section-title">Materiales Recomendados</h4>
                <div className="blueprint__mat-list">
                  {proc.materials.map((m, i) => (
                    <Link key={i} to="/productos" className="blueprint__mat" style={{ '--mat-color': proc.color }}>
                      {m}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ─── Calculator ─── */}
          <WasteCalculator data={processContent.calculator} />

          {/* ─── CTA ─── */}
          <div className="pp-cta-wrap">
            <Link to="/contacto" className="btn btn--primary btn--lg">
              {processContent.cta}
              <ArrowUpRight size={16} strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
