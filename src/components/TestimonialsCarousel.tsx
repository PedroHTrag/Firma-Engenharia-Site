import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/constructionData';
import { getNextCarouselIndex, MOTION_TOKENS } from '../utils/motionHelpers';

interface TestimonialsCarouselProps {
  isTabHidden: boolean;
}

/**
 * Carrossel de depoimentos com autoplay pausável (hover/foco/aba oculta), setas, indicadores e swipe.
 */
export function TestimonialsCarousel({ isTabHidden }: TestimonialsCarouselProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { amount: 0.25 });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const pointerStartX = useRef<number | null>(null);

  const total = TESTIMONIALS.length;
  const activeItem = TESTIMONIALS[activeIndex];

  useEffect(() => {
    if (prefersReducedMotion || isPaused || isTabHidden || !isInView || total <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => getNextCarouselIndex(prev, total, 'next'));
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isInView, isPaused, isTabHidden, prefersReducedMotion, total]);

  const handleNext = () => {
    setActiveIndex((prev) => getNextCarouselIndex(prev, total, 'next'));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => getNextCarouselIndex(prev, total, 'prev'));
  };

  return (
    <section ref={sectionRef} id="depoimentos" className="bg-white py-20 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: MOTION_TOKENS.distance }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: MOTION_TOKENS.medium,
            ease: MOTION_TOKENS.easeEntrance,
          }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-6 h-[2px] bg-[#0A3D9E]" aria-hidden="true" />
            <span className="font-display text-xs font-bold tracking-[0.18em] uppercase text-[#1F5BC4]">
              PROVA SOCIAL NA BAHIA
            </span>
            <span className="w-6 h-[2px] bg-[#0A3D9E]" aria-hidden="true" />
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[0.03em] text-[#0A3D9E] leading-tight mb-4 text-balance">
            Quem contrata a Firma recomenda
          </h2>

          <p className="text-base sm:text-[17px] text-[#5B6475] leading-[1.6]">
            Relatos de síndicos, gestores operacionais e diretores atendidos em Salvador, Região
            Metropolitana e interior.
          </p>
        </motion.div>

        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          onPointerDown={(e) => {
            pointerStartX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (pointerStartX.current === null) return;
            const delta = e.clientX - pointerStartX.current;
            pointerStartX.current = null;
            if (delta < -45) handleNext();
            if (delta > 45) handlePrev();
          }}
          className="max-w-4xl mx-auto"
          aria-roledescription="carousel"
          aria-label="Depoimentos de clientes"
        >
          <div className="relative bg-[#EAF0FA] card-tech border border-[#D5E0F2] p-7 sm:p-10 lg:p-12">
            <Quote
              className="w-10 h-10 text-[#0A3D9E]/20 mb-4"
              aria-hidden="true"
            />

            <AnimatePresence mode="wait">
              <motion.blockquote
                key={activeItem.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: 20 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: -20 }
                }
                transition={{
                  duration: 0.32,
                  ease: MOTION_TOKENS.easeEntrance,
                }}
              >
                <div className="flex items-center gap-1 mb-4" aria-label={`Avaliação ${activeItem.rating} de 5 estrelas`}>
                  {Array.from({ length: activeItem.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 text-[#0A3D9E] fill-[#0A3D9E]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="text-base sm:text-xl font-medium text-[#1E2533] leading-[1.65] mb-6">
                  “{activeItem.quote}”
                </p>

                <footer className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-5 border-t border-[#D5E0F2]">
                  <div>
                    <cite className="not-italic font-display text-base font-extrabold uppercase text-[#0A3D9E] block">
                      {activeItem.name}
                    </cite>
                    <span className="text-xs sm:text-sm text-[#5B6475]">
                      {activeItem.role} · {activeItem.company}
                    </span>
                  </div>
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-[#1F5BC4]">
                    {activeItem.city}
                  </span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            {/* Controles Setas + Indicadores */}
            <div className="flex items-center justify-between gap-4 mt-8 pt-4">
              <div className="flex items-center gap-2" role="tablist" aria-label="Selecionar depoimento">
                {TESTIMONIALS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Ver depoimento ${idx + 1} de ${total}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2.5 rounded-full transition-transform cursor-pointer ${
                        isActive
                          ? 'w-7 bg-[#0A3D9E] scale-105'
                          : 'w-2.5 bg-[#0A3D9E]/30 hover:bg-[#1F5BC4]'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Depoimento anterior"
                  className="w-10 h-10 rounded-[6px] bg-white border border-[#D5E0F2] hover:border-[#0A3D9E] text-[#0A3D9E] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Próximo depoimento"
                  className="w-10 h-10 rounded-[6px] bg-white border border-[#D5E0F2] hover:border-[#0A3D9E] text-[#0A3D9E] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
