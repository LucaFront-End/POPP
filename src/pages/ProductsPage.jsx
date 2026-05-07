import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { productsContent } from '../data/content';
import { X, ArrowUpRight, Beaker, Layers, Thermometer } from 'lucide-react';
import './ProductsPage.css';

gsap.registerPlugin(ScrollTrigger);

/* ─── Radial Chart SVG ─── */
function RadialChart({ scores, color }) {
  const keys = Object.keys(scores);
  const labels = { rigidity: 'Rigidez', impact: 'Impacto', thermal: 'Térmica', flow: 'Fluidez', cost: 'Costo' };
  const n = keys.length;
  const cx = 100, cy = 100, maxR = 80;

  const getPoint = (i, val) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    const r = (val / 100) * maxR;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  };

  const pts = keys.map((k, i) => getPoint(i, scores[k]));
  const polyPoints = pts.map(p => `${p.x},${p.y}`).join(' ');

  return (
    <svg viewBox="0 0 200 200" className="radial-chart">
      {/* Grid rings */}
      {[20, 40, 60, 80].map(r => (
        <circle key={r} cx={cx} cy={cy} r={(r / 100) * maxR}
          fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      ))}
      {/* Axes */}
      {keys.map((_, i) => {
        const end = getPoint(i, 100);
        return <line key={i} x1={cx} y1={cy} x2={end.x} y2={end.y}
          stroke="rgba(255,255,255,0.08)" strokeWidth="1" />;
      })}
      {/* Shape */}
      <polygon points={polyPoints} fill={`${color}18`} stroke={color} strokeWidth="2" />
      {/* Dots + Labels */}
      {keys.map((k, i) => {
        const p = getPoint(i, scores[k]);
        const lp = getPoint(i, 115);
        return (
          <g key={k}>
            <circle cx={p.x} cy={p.y} r="4" fill={color} />
            <text x={lp.x} y={lp.y} textAnchor="middle" dominantBaseline="middle"
              fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="var(--font-mono)">
              {labels[k]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ─── Detail Drawer ─── */
function ProductDrawer({ item, onClose }) {
  const drawerRef = useRef(null);

  useEffect(() => {
    if (item) {
      gsap.fromTo(drawerRef.current,
        { x: '100%', opacity: 0 },
        { x: '0%', opacity: 1, duration: 0.5, ease: 'power3.out' }
      );
    }
  }, [item]);

  if (!item) return null;

  const handleClose = () => {
    gsap.to(drawerRef.current, {
      x: '100%', opacity: 0, duration: 0.35, ease: 'power2.in',
      onComplete: onClose,
    });
  };

  return (
    <div className="drawer-overlay" onClick={handleClose}>
      <div className="drawer" ref={drawerRef} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="drawer__header">
          <button className="drawer__close" onClick={handleClose}><X size={20} /></button>
          <span className="drawer__symbol" style={{ color: item.color }}>{item.symbol}</span>
          <h2 className="drawer__name">{item.fullName}</h2>
        </div>

        {/* Chart */}
        {item.scores && (
          <div className="drawer__chart">
            <RadialChart scores={item.scores} color={item.color} />
          </div>
        )}

        {/* Specs */}
        {item.temp && (
          <div className="drawer__section">
            <h4 className="drawer__section-title">Especificaciones</h4>
            <div className="drawer__specs-grid">
              <div className="drawer__spec">
                <Thermometer size={14} strokeWidth={1.8} />
                <span className="drawer__spec-label">Temp. Fusión</span>
                <span className="drawer__spec-value">{item.temp}</span>
              </div>
              <div className="drawer__spec">
                <Layers size={14} strokeWidth={1.8} />
                <span className="drawer__spec-label">Densidad</span>
                <span className="drawer__spec-value">{item.density} g/cm³</span>
              </div>
              {item.mfi && (
                <div className="drawer__spec">
                  <Beaker size={14} strokeWidth={1.8} />
                  <span className="drawer__spec-label">MFI</span>
                  <span className="drawer__spec-value">{item.mfi}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Properties */}
        <div className="drawer__section">
          <h4 className="drawer__section-title">Propiedades</h4>
          <ul className="drawer__props">
            {item.properties.map((p, i) => (
              <li key={i} className="drawer__prop">
                <span className="drawer__prop-dot" style={{ background: item.color }} />
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Applications */}
        {item.applications && (
          <div className="drawer__section">
            <h4 className="drawer__section-title">Aplicaciones</h4>
            <div className="drawer__tags">
              {item.applications.map((a, i) => (
                <span key={i} className="drawer__tag">{a}</span>
              ))}
            </div>
          </div>
        )}

        {/* Processes */}
        {item.processes && (
          <div className="drawer__section">
            <h4 className="drawer__section-title">Procesos Compatibles</h4>
            <div className="drawer__tags">
              {item.processes.map((p, i) => (
                <span key={i} className="drawer__tag drawer__tag--accent">{p}</span>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="drawer__cta-wrap">
          <Link to="/contacto" className="drawer__cta" onClick={handleClose}>
            <span>Solicitar ficha técnica</span>
            <ArrowUpRight size={16} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ─── Page ─── */
export default function ProductsPage() {
  const [selected, setSelected] = useState(null);
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.prod-hero__inner > *',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.15 }
      );

      gsap.fromTo('.element-cell',
        { opacity: 0, scale: 0.85, y: 20 },
        {
          opacity: 1, scale: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'back.out(1.4)',
          scrollTrigger: { trigger: '.ptable', start: 'top 85%' },
        }
      );
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const renderCell = (item) => (
    <div
      key={item.symbol}
      className={`element-cell ${selected?.symbol === item.symbol ? 'element-cell--active' : ''}`}
      style={{ '--el-color': item.color }}
      onClick={() => setSelected(item)}
    >
      <span className="element-cell__symbol">{item.symbol}</span>
      <span className="element-cell__name">{item.name}</span>
      <span className="element-cell__label">
        {item.temp ? item.density?.split('-')[0] : '—'}
      </span>
      <div className="element-cell__glow" />
    </div>
  );

  return (
    <div className="products-page" ref={pageRef}>
      {/* ─── Hero ─── */}
      <section className="prod-hero">
        <div className="prod-hero__dots" />
        <div className="prod-hero__inner">
          <span className="tag tag--accent">{productsContent.tag}</span>
          <h1 className="prod-hero__title">
            {productsContent.title} <span className="prod-hero__accent">{productsContent.titleAccent}</span>
          </h1>
          <p className="prod-hero__subtitle">{productsContent.intro}</p>
        </div>
      </section>

      {/* ─── Table ─── */}
      <section className="section">
        <div className="container">
          {/* Virgin */}
          <div className="ptable__group">
            <div className="ptable__group-header">
              <h2 className="ptable__group-title">{productsContent.virgin.title}</h2>
              <span className="ptable__group-sub">{productsContent.virgin.subtitle}</span>
            </div>
            <p className="ptable__group-desc">{productsContent.virgin.description}</p>
            <div className="ptable ptable--virgin">
              {productsContent.virgin.items.map(renderCell)}
            </div>
          </div>

          {/* Divider */}
          <div className="ptable__divider">
            <span className="ptable__divider-line" />
            <span className="ptable__divider-label">Sustentables</span>
            <span className="ptable__divider-line" />
          </div>

          {/* Recycled */}
          <div className="ptable__group">
            <div className="ptable__group-header">
              <h2 className="ptable__group-title">{productsContent.recycled.title}</h2>
              <span className="ptable__group-sub">{productsContent.recycled.subtitle}</span>
            </div>
            <p className="ptable__group-desc">{productsContent.recycled.description}</p>
            <div className="ptable ptable--recycled">
              {productsContent.recycled.items.map(renderCell)}
            </div>
          </div>
        </div>
      </section>

      {/* Drawer */}
      <ProductDrawer item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
