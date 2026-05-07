import Hero from '../components/sections/Hero';
import ProcessSection from '../components/sections/ProcessSection';
import PortfolioSection from '../components/sections/PortfolioSection';
import LabSection from '../components/sections/LabSection';
import CtaSection from '../components/sections/CtaSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProcessSection />
      <PortfolioSection />
      <LabSection />
      <CtaSection />
    </>
  );
}
