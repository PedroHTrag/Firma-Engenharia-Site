/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { SERVICES } from './data/constructionData';
import { ReadingProgressBar } from './components/ReadingProgressBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustBar } from './components/TrustBar';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { SolutionsSection } from './components/SolutionsSection';
import { BenefitsAndProjectsSection } from './components/BenefitsAndProjectsSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { TestimonialsCarousel } from './components/TestimonialsCarousel';
import { FaqSection } from './components/FaqSection';
import { FinalCtaBanner } from './components/FinalCtaBanner';
import { QuoteFormSection } from './components/QuoteFormSection';
import { Footer } from './components/Footer';
import { FloatingContactButtons } from './components/FloatingContactButtons';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);
  const [isTabHidden, setIsTabHidden] = useState<boolean>(
    typeof document !== 'undefined' ? document.hidden : false
  );

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  const scrollToQuoteAndFocus = useCallback(() => {
    const formSection = document.getElementById('contato');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      const nameInput = document.getElementById('quote-name') as HTMLInputElement | null;
      if (nameInput) {
        nameInput.focus({ preventScroll: true });
      }
    }, 450);
  }, []);

  const handleSelectServiceAndQuote = useCallback(
    (serviceTitle: string) => {
      setSelectedService(serviceTitle);
      scrollToQuoteAndFocus();
    },
    [scrollToQuoteAndFocus]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`min-h-screen flex flex-col bg-white text-[#1E2533] overflow-x-clip ${
          isTabHidden ? 'motion-paused' : ''
        }`}
      >
        <ReadingProgressBar />
        <Navbar />

        <main className="flex-1">
          <HeroSection onNavigateQuote={scrollToQuoteAndFocus} />
          <TrustBar />
          <AboutSection onNavigateQuote={scrollToQuoteAndFocus} />
          <ServicesSection onSelectServiceAndQuote={handleSelectServiceAndQuote} />
          <HowItWorksSection onNavigateQuote={scrollToQuoteAndFocus} />
          <SolutionsSection onNavigateQuote={scrollToQuoteAndFocus} />
          <BenefitsAndProjectsSection onRequestProjectQuote={handleSelectServiceAndQuote} />
          <BeforeAfterSection />
          <TestimonialsCarousel isTabHidden={isTabHidden} />
          <FaqSection />
          <FinalCtaBanner onNavigateQuote={scrollToQuoteAndFocus} />
          <QuoteFormSection
            selectedService={selectedService}
            onServiceChange={setSelectedService}
          />
        </main>

        <Footer onSelectServiceAndQuote={handleSelectServiceAndQuote} />
        <FloatingContactButtons />
      </div>
    </MotionConfig>
  );
}
