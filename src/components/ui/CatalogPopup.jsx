import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { X, BookOpen, ArrowUpRight } from 'lucide-react';
import './CatalogPopup.css';

const ESTADOS_MX = [
  'Aguascalientes','Baja California','Baja California Sur','Campeche','Chiapas',
  'Chihuahua','Ciudad de México','Coahuila','Colima','Durango','Estado de México',
  'Guanajuato','Guerrero','Hidalgo','Jalisco','Michoacán','Morelos','Nayarit',
  'Nuevo León','Oaxaca','Puebla','Querétaro','Quintana Roo','San Luis Potosí',
  'Sinaloa','Sonora','Tabasco','Tamaulipas','Tlaxcala','Veracruz','Yucatán','Zacatecas',
];

export default function CatalogPopup() {
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ nombre: '', telefono: '', correo: '', estado: '' });
  const overlayRef = useRef(null);
  const panelRef = useRef(null);

  // Auto-open after 3s — only once per session
  useEffect(() => {
    const seen = sessionStorage.getItem('popp_catalog_shown');
    if (seen) return;
    const timer = setTimeout(() => {
      setVisible(true);
      sessionStorage.setItem('popp_catalog_shown', '1');
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Animate in when visible becomes true
  useEffect(() => {
    if (!visible || !overlayRef.current || !panelRef.current) return;
    // Force initial state then animate
    gsap.set(overlayRef.current, { opacity: 0 });
    gsap.set(panelRef.current, { y: 40, opacity: 0, scale: 0.96 });
    gsap.to(overlayRef.current, { opacity: 1, duration: 0.35 });
    gsap.to(panelRef.current, {
      y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.5)', delay: 0.1
    });
  }, [visible]);

  const handleClose = () => {
    if (!overlayRef.current || !panelRef.current) return;
    gsap.to(panelRef.current, { y: 20, opacity: 0, scale: 0.97, duration: 0.25, ease: 'power2.in' });
    gsap.to(overlayRef.current, {
      opacity: 0, duration: 0.3, delay: 0.1,
      onComplete: () => { setVisible(false); setSubmitted(false); }
    });
  };

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent('Solicitud de Catálogo — POPP Plásticos');
    const body = encodeURIComponent(
      `Nombre: ${form.nombre}\nTeléfono: ${form.telefono}\nCorreo: ${form.correo}\nEstado: ${form.estado}`
    );
    window.open(`mailto:contacto@popplasticos.com?subject=${subject}&body=${body}`, '_blank');
    setSubmitted(true);
  };

  if (!visible) return null;

  return (
    <div className="catalog-overlay" ref={overlayRef} onClick={handleClose}>
      <div className="catalog-popup" ref={panelRef} onClick={e => e.stopPropagation()}>
        <button className="catalog-popup__close" onClick={handleClose}>
          <X size={18} />
        </button>

        {!submitted ? (
          <>
            <div className="catalog-popup__header">
              <div className="catalog-popup__icon">
                <BookOpen size={24} strokeWidth={1.8} />
              </div>
              <h3 className="catalog-popup__title">Recibí nuestro catálogo</h3>
              <p className="catalog-popup__desc">
                Completá tus datos y te enviamos el catálogo completo de resinas con fichas técnicas.
              </p>
            </div>

            <form className="catalog-form" onSubmit={handleSubmit}>
              <div className="catalog-form__field">
                <label htmlFor="cat-nombre">Nombre completo</label>
                <input id="cat-nombre" name="nombre" type="text" required
                  placeholder="Tu nombre" value={form.nombre} onChange={handleChange} />
              </div>
              <div className="catalog-form__field">
                <label htmlFor="cat-telefono">Teléfono</label>
                <input id="cat-telefono" name="telefono" type="tel" required
                  placeholder="+52 55 1234 5678" value={form.telefono} onChange={handleChange} />
              </div>
              <div className="catalog-form__field">
                <label htmlFor="cat-correo">Correo electrónico</label>
                <input id="cat-correo" name="correo" type="email" required
                  placeholder="tu@empresa.com" value={form.correo} onChange={handleChange} />
              </div>
              <div className="catalog-form__field">
                <label htmlFor="cat-estado">Estado de la República</label>
                <select id="cat-estado" name="estado" required value={form.estado} onChange={handleChange}>
                  <option value="" disabled>Selecciona tu estado</option>
                  {ESTADOS_MX.map(e => <option key={e} value={e}>{e}</option>)}
                </select>
              </div>
              <button type="submit" className="catalog-form__submit">
                <span>Solicitar catálogo</span>
                <ArrowUpRight size={16} strokeWidth={2} />
              </button>
            </form>
          </>
        ) : (
          <div className="catalog-popup__success">
            <div className="catalog-popup__check">✓</div>
            <h3 className="catalog-popup__title">¡Solicitud enviada!</h3>
            <p className="catalog-popup__desc">
              Recibirás el catálogo en tu correo en las próximas horas. Gracias por tu interés.
            </p>
            <button className="catalog-form__submit" onClick={handleClose}>
              <span>Cerrar</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
