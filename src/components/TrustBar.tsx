import { motion, useReducedMotion } from 'motion/react';
import { Building2, FileCheck2, ShieldCheck, CalendarCheck } from 'lucide-react';
import { TRUST_SIGNALS } from '../data/constructionData';
import { MOTION_TOKENS } from '../utils/motionHelpers';
import { HexagonBadge } from './FirmaBrand';

const TRUST_ICONS = [Building2, FileCheck2, ShieldCheck, CalendarCheck];

/**
 * Faixa compacta de autoridade e confiança técnica logo abaixo do Hero.
 */
export function TrustBar() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Credenciais técnicas da Firma Engenharia"
      className="bg-white border-b border-[#D5E0F2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {TRUST_SIGNALS.map((signal, idx) => {
            const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
            return (
              <motion.div
                key={signal.label}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 16 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: MOTION_TOKENS.medium,
                  delay: prefersReducedMotion ? 0 : idx * MOTION_TOKENS.stagger,
                  ease: MOTION_TOKENS.easeEntrance,
                }}
                className="flex items-center gap-3.5"
              >
                <HexagonBadge tone="ice" size="sm" className="w-10 h-10 shrink-0">
                  <Icon className="w-4 h-4 text-[#0A3D9E]" aria-hidden="true" />
                </HexagonBadge>
                <div className="min-w-0">
                  <p className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-[0.02em] text-[#0A3D9E] leading-tight">
                    {signal.label}
                  </p>
                  <p className="text-xs text-[#5B6475] mt-0.5 leading-snug">
                    {signal.sublabel}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
