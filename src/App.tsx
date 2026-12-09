import { useCallback, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { FloatingQuickContact } from './components/FloatingQuickContact';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { QuoteSection } from './components/QuoteSection';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import type { ServiceOption } from './data/ryaffanData';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceOption>(
    'General home repairs'
  );
  const [selectionTimestamp, setSelectionTimestamp] = useState(0);

  const scrollToQuote = useCallback(() => {
    const quoteEl = document.getElementById('quote');
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (service: ServiceOption) => {
      setSelectedService(service);
      setSelectionTimestamp(Date.now());
      scrollToQuote();
    },
    [scrollToQuote]
  );

  return (
    <div className="min-h-screen bg-white text-[#252D36]">
      <Navbar onRequestQuoteClick={scrollToQuote} />

      <main>
        <Hero onRequestQuoteClick={scrollToQuote} />
        <Services onSelectService={handleSelectService} />
        <QuoteSection
          selectedService={selectedService}
          selectionTimestamp={selectionTimestamp}
          onServiceChange={setSelectedService}
        />
        <About />
        <Gallery onSelectService={handleSelectService} />
        <Testimonials />
        <Contact />
      </main>

      <Footer onSelectService={handleSelectService} />
      <FloatingQuickContact />
    </div>
  );
}
