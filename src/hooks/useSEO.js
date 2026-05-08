import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const seoData = {
  '/': {
    title: 'POPP Plásticos | Distribuidor de Polímeros y Resinas Plásticas en México',
    description: 'En POPP Plásticos somos distribuidores de polímeros y resinas plásticas en México. Soluciones industriales en materiales vírgenes y reciclados para distintos procesos productivos.',
  },
  '/procesos': {
    title: 'Procesos Industriales de Plásticos | POPP Plásticos México',
    description: 'Conoce las soluciones de POPP Plásticos para procesos de inyección, extrusión y soplado. Distribuidor de polímeros en México con enfoque técnico e industrial.',
  },
  '/productos': {
    title: 'Resinas Plásticas y Polímeros Industriales | POPP Plásticos',
    description: 'Distribuidor de polímeros en México especializado en polipropileno, polietileno y resinas plásticas vírgenes y recicladas para la industria manufacturera.',
  },
  '/laboratorio': {
    title: 'Laboratorio y Control de Calidad de Polímeros | POPP Plásticos',
    description: 'Evaluación y control de calidad en resinas plásticas industriales. POPP Plásticos garantiza materiales consistentes para procesos productivos en México.',
  },
  '/ingenieria': {
    title: 'Ingeniería de Materiales Plásticos | POPP Plásticos México',
    description: 'Desarrollo y ajuste de polímeros industriales para procesos de producción. Ingeniería especializada en resinas plásticas y materiales industriales en México.',
  },
  '/industrias': {
    title: 'Polímeros para la Industria en México | POPP Plásticos',
    description: 'Soluciones en resinas plásticas para industrias de empaque, construcción, automotriz y manufactura. Distribuidor de polímeros industriales en México.',
  },
  '/nosotros': {
    title: 'Sobre POPP Plásticos | Expertos en Polímeros Industriales',
    description: 'POPP Plásticos es una empresa mexicana especializada en distribución de polímeros y resinas plásticas industriales con enfoque en calidad y desempeño.',
  },
  '/contacto': {
    title: 'Contacto | Distribuidor de Polímeros en México | POPP Plásticos',
    description: 'Solicita información y cotizaciones de resinas plásticas industriales. POPP Plásticos ofrece soluciones en polímeros vírgenes y reciclados en México.',
  },
};

const defaultSEO = seoData['/'];

export default function useSEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = seoData[pathname] || defaultSEO;

    // Title
    document.title = seo.title;

    // Meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', seo.description);

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `https://popplasticos.com${pathname === '/' ? '' : pathname}`);

    // Open Graph
    setMeta('og:title', seo.title);
    setMeta('og:description', seo.description);
    setMeta('og:url', `https://popplasticos.com${pathname === '/' ? '' : pathname}`);
    setMeta('og:type', 'website');
    setMeta('og:site_name', 'POPP Plásticos');

  }, [pathname]);
}

function setMeta(property, content) {
  let el = document.querySelector(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('property', property);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}
