import { motion, useReducedMotion } from 'motion/react';
import { AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import { PROBLEMS_SOLUTIONS, CONTACT_INFO } from '../data/constructionData';
import { MOTION_TOKENS } from '../utils/motionHelpers';
import { WhatsAppIcon } from './FirmaBrand';

interface SolutionsSectionProps {
  onNavigateQuote: () => void;
}

export function SolutionsSection({ onNavigateQuote }: SolutionsSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    /* ==================== SEÇÃO 4: PROBLEMAS x SOLUÇÕES (#solucoes — Fundo Branco) ==================== */
    <section id="solucoes" className="bg-white py-20 lg:py-24">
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
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-6 h-[2px] bg-[#0A3D9E]" aria-hidden="true" />
              <span className="font-display text-xs font-bold tracking-[0.18em] uppercase text-[#1F5BC4]">
                PROBLEMAS X SOLUÇÕES
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[0.03em] text-[#0A3D9E] leading-tight text-balance">
              Resolvemos os principais gargalos da sua obra
            </h2>
          </div>

          <button
            type="button"
            onClick={onNavigateQuote}
            className="inline-flex items-center gap-2 bg-[#EAF0FA] hover:bg-[#0A3D9E] text-[#0A3D9E] hover:text-white btn-tech text-xs px-5 py-3.5 transition-colors self-start lg:self-auto whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
          >
            <span>SOLICITAR DIAGNÓSTICO TÉCNICO</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </motion.div>

        {/* Cards brancos com borda esquerda em Azul Firma (#0A3D9E) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {PROBLEMS_SOLUTIONS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: MOTION_TOKENS.distance }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: MOTION_TOKENS.medium,
                delay: prefersReducedMotion ? 0 : idx * MOTION_TOKENS.stagger,
                ease: MOTION_TOKENS.easeEntrance,
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              className="bg-white card-tech border border-[#D5E0F2] border-l-4 border-l-[#0A3D9E] p-6 sm:p-7 flex flex-col justify-between gap-5 hover:shadow-md transition-shadow"
            >
              {/* Problema */}
              <div className="pb-5 border-b border-[#EAF0FA]">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-[0.06em] text-[#5B6475]">
                    <AlertTriangle className="w-4 h-4 text-[#0A3D9E]" aria-hidden="true" />
                    <span>Desafio Comum</span>
                  </span>
                  <span className="font-display text-sm font-bold text-[#5B6475] tabular-nums">
                    {item.number}
                  </span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#1E2533] mb-1.5">
                  {item.problemTitle}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#5B6475] leading-[1.6]">
                  {item.problemDetail}
                </p>
              </div>

              {/* Solução Firma Engenharia */}
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-[0.06em] text-[#1F5BC4] mb-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0A3D9E]" aria-hidden="true" />
                  <span>Solução Firma Engenharia</span>
                </div>
                <h4 className="font-display text-base sm:text-lg font-extrabold text-[#0A3D9E] mb-1.5">
                  {item.solutionTitle}
                </h4>
                <p className="text-sm sm:text-[15px] text-[#1E2533] leading-[1.6]">
                  {item.solutionDetail}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={CONTACT_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1FB857] text-white btn-tech text-xs sm:text-sm px-7 py-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>FALAR COM UM ENGENHEIRO NO WHATSAPP</span>
          </a>
        </div>
      </div>
    </section>
  );
}
