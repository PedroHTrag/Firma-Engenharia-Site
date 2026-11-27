import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/constructionData';
import { MOTION_TOKENS } from '../utils/motionHelpers';
import { HexagonBadge } from './FirmaBrand';

interface HowItWorksSectionProps {
  onNavigateQuote: () => void;
}

/**
 * Seção "Como Funciona" em 4 passos com linha conectora preenchida pelo scroll (scaleX/scaleY).
 */
export function HowItWorksSection({ onNavigateQuote }: HowItWorksSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 78%', 'end 65%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="como-funciona"
      className="bg-[#EAF0FA] border-y border-[#D5E0F2] py-20 lg:py-24 overflow-hidden"
    >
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
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-6 h-[2px] bg-[#0A3D9E]" aria-hidden="true" />
            <span className="font-display text-xs font-bold tracking-[0.18em] uppercase text-[#1F5BC4]">
              PROCESSO SIMPLES E TRANSPARENTE
            </span>
            <span className="w-6 h-[2px] bg-[#0A3D9E]" aria-hidden="true" />
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[0.03em] text-[#0A3D9E] leading-tight mb-4 text-balance">
            Como funciona do primeiro contato à entrega
          </h2>

          <p className="text-base sm:text-[17px] text-[#1E2533] leading-[1.6]">
            Quatro etapas objetivas para tirar sua obra, reforma ou adequação técnica do papel com
            previsibilidade total.
          </p>
        </motion.div>

        <div className="relative">
          {/* Linha conectora desktop (animada via scaleX conforme scroll) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-[3px] bg-[#D5E0F2] rounded-full overflow-hidden"
          >
            <motion.div
              style={{
                scaleX: prefersReducedMotion ? 1 : lineScale,
              }}
              className="w-full h-full bg-[#0A3D9E] origin-left"
            />
          </div>

          {/* Linha conectora vertical mobile/tablet (animada via scaleY conforme scroll) */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-6 bottom-6 left-7 w-[3px] bg-[#D5E0F2] rounded-full overflow-hidden"
          >
            <motion.div
              style={{
                scaleY: prefersReducedMotion ? 1 : lineScale,
              }}
              className="w-full h-full bg-[#0A3D9E] origin-top"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-7 relative z-10">
            {HOW_IT_WORKS_STEPS.map((step, idx) => (
              <motion.article
                key={step.step}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: MOTION_TOKENS.distance }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: MOTION_TOKENS.medium,
                  delay: prefersReducedMotion ? 0 : idx * MOTION_TOKENS.stagger,
                  ease: MOTION_TOKENS.easeEntrance,
                }}
                className="relative flex lg:flex-col items-start lg:items-center lg:text-center gap-4 lg:gap-5 pl-1 sm:pl-2 lg:pl-0"
              >
                <HexagonBadge
                  tone="blue"
                  size="lg"
                  className="w-14 h-16 lg:w-20 lg:h-22 shrink-0 shadow-md ring-4 ring-[#EAF0FA]"
                >
                  <span className="font-display text-lg lg:text-2xl font-extrabold tabular-nums">
                    {step.step}
                  </span>
                </HexagonBadge>

                <div className="bg-white card-tech border border-[#D5E0F2] p-5 lg:p-6 flex-1 w-full hover:border-[#1F5BC4] transition-colors">
                  <h3 className="font-display text-base lg:text-lg font-extrabold uppercase tracking-[0.02em] text-[#0A3D9E] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#1E2533] leading-[1.6]">{step.detail}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={onNavigateQuote}
            className="inline-flex items-center gap-2.5 bg-[#0A3D9E] hover:bg-[#1F5BC4] text-white btn-tech text-xs sm:text-sm px-7 py-4 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
          >
            <span>INICIAR PASSO 01 AGORA</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
