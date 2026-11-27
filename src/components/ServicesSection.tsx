import { motion, useReducedMotion } from 'motion/react';
import {
  Building2,
  Wrench,
  Droplets,
  Hammer,
  Warehouse,
  Flame,
  ArrowRight,
  Check,
} from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/constructionData';
import { MOTION_TOKENS } from '../utils/motionHelpers';
import { HexagonBadge } from './FirmaBrand';

interface ServicesSectionProps {
  onSelectServiceAndQuote: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<ServiceItem['iconKey'], typeof Building2> = {
  building: Building2,
  wrench: Wrench,
  droplets: Droplets,
  hammer: Hammer,
  warehouse: Warehouse,
  flame: Flame,
};

export function ServicesSection({ onSelectServiceAndQuote }: ServicesSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    /* ==================== SEÇÃO 3: SERVIÇOS (#servicos — Fundo Azul Gelo) ==================== */
    <section
      id="servicos"
      className="relative bg-[#EAF0FA] bg-diagonal-stripes-light py-20 lg:py-24 overflow-hidden"
    >
      {/* Hexágono decorativo de fundo em baixa opacidade */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 240"
        className="pointer-events-none select-none hidden lg:block absolute -right-12 top-10 w-64 h-64 text-[#0A3D9E] opacity-[0.06]"
        fill="none"
      >
        <polygon
          points="110,8 205,62 205,178 110,232 15,178 15,62"
          stroke="currentColor"
          strokeWidth="3"
        />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              NOSSOS SERVIÇOS
            </span>
            <span className="w-6 h-[2px] bg-[#0A3D9E]" aria-hidden="true" />
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[0.03em] text-[#0A3D9E] leading-tight mb-4 text-balance">
            Soluções completas em engenharia e construção
          </h2>

          <p className="text-[#1E2533] text-base sm:text-[17px] leading-[1.6]">
            Um único parceiro técnico para executar, reformar, impermeabilizar e adequar seu
            empreendimento em Salvador e em toda a Bahia.
          </p>
        </motion.div>

        {/* Um card por serviço com stagger, lift -6px e zoom no ícone hexagonal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconKey];
            return (
              <motion.article
                key={service.id}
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
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                className="group relative bg-white card-tech border border-[#D5E0F2] p-7 flex flex-col justify-between overflow-hidden hover:border-[#1F5BC4] hover:shadow-lg transition-[border-color,box-shadow] duration-200"
              >
                {/* Detalhe diagonal sutil no canto superior direito */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 w-24 h-24 opacity-20"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(-30deg, #0A3D9E 0px, #0A3D9E 4px, transparent 4px, transparent 12px)',
                    maskImage: 'linear-gradient(225deg, black 0%, transparent 72%)',
                    WebkitMaskImage: 'linear-gradient(225deg, black 0%, transparent 72%)',
                  }}
                />

                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <HexagonBadge
                      tone="blue"
                      size="md"
                      className="transition-transform duration-200 group-hover:scale-110"
                    >
                      <Icon className="w-6 h-6 text-white" aria-hidden="true" />
                    </HexagonBadge>
                    <span className="font-display text-xl font-bold text-[#5B6475] tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-extrabold uppercase tracking-[0.02em] text-[#0A3D9E] mb-3">
                    {service.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-[#1E2533] leading-[1.6] mb-5">
                    {service.description}
                  </p>

                  <ul className="space-y-2.5 mb-6 pt-4 border-t border-[#EAF0FA]">
                    {service.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <HexagonBadge tone="ice" size="sm" className="mt-0.5">
                          <Check className="w-3 h-3 text-[#0A3D9E]" aria-hidden="true" />
                        </HexagonBadge>
                        <span className="text-xs sm:text-sm font-medium text-[#5B6475]">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectServiceAndQuote(service.title)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#0A3D9E] hover:bg-[#1F5BC4] text-white btn-tech text-xs px-5 py-3.5 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
                >
                  <span>Solicitar orçamento</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
