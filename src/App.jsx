import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useLenis } from './hooks/useLenis';
import useSEO from './hooks/useSEO';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import ProcessPage from './pages/ProcessPage';
import ProductsPage from './pages/ProductsPage';
import LabPage from './pages/LabPage';
import EngineeringPage from './pages/EngineeringPage';
import IndustriesPage from './pages/IndustriesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import CustomCursor from './components/ui/CustomCursor';
import CatalogPopup from './components/ui/CatalogPopup';
import PageTransition from './components/ui/PageTransition';
import './App.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useSEO();
  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
  }, [pathname]);
  return null;
}

export default function App() {
  useLenis();

  return (
    <div className="app">
      <CustomCursor />
      <PageTransition />
      <div className="noise-overlay" />
      <ScrollToTop />
      <Navbar />
      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/procesos" element={<ProcessPage />} />
          <Route path="/productos" element={<ProductsPage />} />
          <Route path="/laboratorio" element={<LabPage />} />
          <Route path="/ingenieria" element={<EngineeringPage />} />
          <Route path="/industrias" element={<IndustriesPage />} />
          <Route path="/nosotros" element={<AboutPage />} />
          <Route path="/contacto" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
      <CatalogPopup />
    </div>
  );
}
