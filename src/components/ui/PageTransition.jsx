import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import './PageTransition.css';

export default function PageTransition() {
  const { pathname } = useLocation();
  const overlayRef = useRef(null);

  useEffect(() => {
    const el = overlayRef.current;
    
    // When pathname changes, we run the "animate out" transition
    // (We assume the routing was instantaneous, so the new page is already mounted under this overlay)
    
    // Reset overlay to cover screen
    gsap.set(el, { scaleY: 1, transformOrigin: 'top' });
    
    // Animate it away
    gsap.to(el, {
      scaleY: 0,
      transformOrigin: 'bottom',
      duration: 0.8,
      ease: 'power4.inOut',
      delay: 0.1 // Brief delay to let React render the new DOM
    });
    
  }, [pathname]);

  return (
    <div ref={overlayRef} className="page-transition-overlay" />
  );
}
