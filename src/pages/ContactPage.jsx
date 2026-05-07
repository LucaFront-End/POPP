import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { contactContent } from '../data/content';
import './ContactPage.css';

export default function ContactPage() {
  const pageRef = useRef(null);
  const [formData, setFormData] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact__header > *',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', delay: 0.2 }
      );

      gsap.fromTo('.contact__field',
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out', delay: 0.5 }
      );
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Future: Wix Forms API integration
  };

  return (
    <div className="contact-page" ref={pageRef}>
      <section className="section">
        <div className="grid-bg" />
        <div className="glow-orb" style={{ top: '20%', left: '10%' }} />
        <div className="container">
          <div className="contact__layout">
            <div className="contact__header">
              <span className="tag tag--accent">{contactContent.tag}</span>
              <h1 className="contact__title">{contactContent.title}</h1>
              <p className="contact__subtitle">{contactContent.subtitle}</p>

              <div className="contact__terminal-hint">
                <span className="contact__terminal-prompt">$</span>
                <span className="contact__terminal-cmd">popp --evaluar-material</span>
                <span className="contact__terminal-cursor">_</span>
              </div>
            </div>

            <form className="contact__form" onSubmit={handleSubmit}>
              {!submitted ? (
                <>
                  <div className="contact__form-header">
                    <span className="contact__form-dot" />
                    <span className="contact__form-dot" />
                    <span className="contact__form-dot" />
                    <span className="contact__form-title">formulario.config</span>
                  </div>

                  <div className="contact__fields">
                    {contactContent.fields.map((field) => (
                      <div key={field.name} className="contact__field">
                        <label className="contact__label">
                          <span className="contact__label-prefix">//</span>
                          {field.label}
                        </label>
                        {field.type === 'select' ? (
                          <select
                            name={field.name}
                            className="contact__input contact__select"
                            onChange={handleChange}
                            defaultValue=""
                          >
                            <option value="" disabled>Seleccionar...</option>
                            {field.options.map((opt) => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
                          </select>
                        ) : field.type === 'textarea' ? (
                          <textarea
                            name={field.name}
                            className="contact__input contact__textarea"
                            placeholder={field.placeholder}
                            rows={4}
                            onChange={handleChange}
                          />
                        ) : (
                          <input
                            type={field.type}
                            name={field.name}
                            className="contact__input"
                            placeholder={field.placeholder}
                            onChange={handleChange}
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  <button type="submit" className="btn btn--primary btn--lg contact__submit">
                    <span className="contact__submit-prefix">{`>`}</span>
                    {contactContent.cta}
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M1 15L15 1M15 1H5M15 1V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </>
              ) : (
                <div className="contact__success">
                  <div className="contact__success-icon">✓</div>
                  <h3 className="contact__success-title">Solicitud enviada</h3>
                  <p className="contact__success-text">
                    Nuestro equipo técnico revisará tu consulta y te contactará con una recomendación personalizada.
                  </p>
                  <div className="contact__success-code">
                    <span className="contact__terminal-prompt">$</span>
                    status: <span style={{ color: 'var(--color-accent)' }}>PROCESANDO</span>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
