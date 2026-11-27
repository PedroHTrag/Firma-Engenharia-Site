import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Phone, Play, ArrowRight, X, Check } from 'lucide-react';
import { ASSETS, CONTACT_INFO, PROCESS_STEPS } from '../data/constructionData';
import { MOTION_TOKENS } from '../utils/motionHelpers';
import { SafeImage } from './SafeImage';
import { HexagonBadge } from './FirmaBrand';

interface AboutSectionProps {
  onNavigateQuote: () => void;
}

export function AboutSection({ onNavigateQuote }: AboutSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [processModalOpen, setProcessModalOpen] = useState(false);

  return (
    /* ==================== SEÇÃO 2: SOBRE (#sobre — Fundo Branco) ==================== */
    <section id="sobre" className="relative bg-white py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Coluna Esquerda (6 cols) */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: MOTION_TOKENS.distance }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: MOTION_TOKENS.medium,
              ease: MOTION_TOKENS.easeEntrance,
            }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="w-6 h-[2px] bg-[#0A3D9E]" aria-hidden="true" />
              <span className="font-display text-xs font-bold tracking-[0.16em] uppercase text-[#1F5BC4]">
                SOBRE A FIRMA ENGENHARIA
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[0.03em] text-[#0A3D9E] leading-[1.12] mb-5 text-balance">
              Precisão técnica da fundação ao acabamento
            </h2>

            <p className="text-[#1E2533] text-base sm:text-[17px] leading-[1.6] mb-6 max-w-xl">
              A Firma Engenharia atua em Salvador e em toda a Bahia executando obras civis,
              reformas corporativas, impermeabilização de lajes, serralheria pesada, galpões
              metálicos e sistemas de combate a incêndio com equipe própria e gestão transparente.
            </p>

            {/* Marcadores Hexagonais */}
            <ul className="space-y-3.5 mb-8">
              <li className="flex items-center gap-3">
                <HexagonBadge tone="blue" size="sm">
                  <Check className="w-3 h-3 text-white" aria-hidden="true" />
                </HexagonBadge>
                <span className="text-sm sm:text-base font-semibold text-[#1E2533]">
                  Supervisão direta de engenheiros civis e emissão de ART
                </span>
              </li>
              <li className="flex items-center gap-3">
                <HexagonBadge tone="blue" size="sm">
                  <Check className="w-3 h-3 text-white" aria-hidden="true" />
                </HexagonBadge>
                <span className="text-sm sm:text-base font-semibold text-[#1E2533]">
                  Orçamento detalhado por etapa e cumprimento rigoroso de prazos
                </span>
              </li>
              <li className="flex items-center gap-3">
                <HexagonBadge tone="blue" size="sm">
                  <Check className="w-3 h-3 text-white" aria-hidden="true" />
                </HexagonBadge>
                <span className="text-sm sm:text-base font-semibold text-[#1E2533]">
                  Conformidade integral com normas ABNT e Corpo de Bombeiros (AVCB)
                </span>
              </li>
            </ul>

            {/* Contato direto */}
            <div className="flex flex-wrap items-center gap-5 pb-8 mb-8 border-b border-[#D5E0F2]">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-3 group rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
              >
                <span className="w-11 h-11 rounded-[6px] bg-[#0A3D9E] group-hover:bg-[#1F5BC4] text-white flex items-center justify-center transition-colors shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5B6475]">
                    Atendimento Direto Bahia
                  </span>
                  <span className="text-base font-bold text-[#0A3D9E] tabular-nums">
                    {CONTACT_INFO.phoneDisplay}
                  </span>
                </span>
              </a>

              <div className="text-xs text-[#5B6475] border-l border-[#D5E0F2] pl-5">
                <p className="font-bold text-[#1E2533]">Comercial &amp; Vistorias</p>
                <p>{CONTACT_INFO.email}</p>
              </div>
            </div>

            {/* Prévia visual com modal de metodologia */}
            <div className="relative card-tech overflow-hidden border border-[#D5E0F2] group aspect-[16/9.5]">
              <SafeImage
                src={ASSETS.aboutConcretePour}
                alt="Impermeabilização e regularização de laje em Salvador – Firma Engenharia"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(10,61,158,0.22) 0%, rgba(11,42,107,0.75) 100%)',
                }}
              />
              <button
                type="button"
                onClick={() => setProcessModalOpen(true)}
                aria-label="Conhecer nosso método de execução em 3 etapas"
                className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1F5BC4]"
              >
                <span className="w-16 h-16 rounded-full bg-white text-[#0A3D9E] shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                </span>
                <span className="font-display text-xs font-bold tracking-[0.06em] uppercase text-white bg-[#0B2A6B]/90 px-4 py-1.5 rounded-[6px]">
                  VER METODOLOGIA EM 3 ETAPAS
                </span>
              </button>
            </div>
          </motion.div>

          {/* Coluna Direita (6 cols) com zoom-out reveal na foto */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: MOTION_TOKENS.distance }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: MOTION_TOKENS.medium,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: MOTION_TOKENS.easeEntrance,
            }}
            className="lg:col-span-6 flex flex-col"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 1.07 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7, ease: MOTION_TOKENS.easeEntrance }}
              className="card-tech overflow-hidden border border-[#D5E0F2] mb-7 aspect-[4/4.4] relative"
            >
              <SafeImage
                src={ASSETS.aboutVerticalWorker}
                alt="Concretagem estrutural supervisionada na Bahia – Firma Engenharia"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(10,61,158,0.08) 50%, rgba(11,42,107,0.65) 100%)',
                }}
              />
            </motion.div>

            <p className="text-[#1E2533] text-base sm:text-[17px] leading-[1.6] mb-6">
              Cada serviço é executado com especificação técnica clara, controle rigoroso de
              materiais e foco total em durabilidade, evitando retrabalhos e garantindo segurança
              jurídica e estrutural para empresas, indústrias e condomínios.
            </p>

            <div>
              <motion.button
                type="button"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                onClick={onNavigateQuote}
                className="inline-flex items-center gap-2.5 bg-[#0A3D9E] hover:bg-[#1F5BC4] text-white btn-tech text-xs sm:text-sm px-7 py-4 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
              >
                <span>SOLICITAR ORÇAMENTO</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Modal de Metodologia em 3 Etapas */}
      <AnimatePresence>
        {processModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0B2A6B]/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setProcessModalOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="process-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-[8px] max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-[#D5E0F2]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-[#D5E0F2]">
                <div>
                  <span className="font-display text-xs font-bold tracking-[0.16em] uppercase text-[#1F5BC4]">
                    MÉTODO DE TRABALHO
                  </span>
                  <h3
                    id="process-modal-title"
                    className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-[#0A3D9E] mt-1"
                  >
                    Como conduzimos sua obra
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setProcessModalOpen(false)}
                  aria-label="Fechar janela de metodologia"
                  className="w-10 h-10 rounded-[6px] border border-[#D5E0F2] flex items-center justify-center text-[#5B6475] hover:text-[#0A3D9E] hover:border-[#0A3D9E] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="space-y-4 mb-7">
                {PROCESS_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="flex items-start gap-4 p-4 bg-[#EAF0FA] rounded-[8px] border border-[#D5E0F2]"
                  >
                    <HexagonBadge tone="blue" size="md">
                      <span className="font-display text-lg font-bold tabular-nums">
                        {item.step}
                      </span>
                    </HexagonBadge>
                    <div>
                      <h4 className="font-display text-base sm:text-lg font-bold text-[#0A3D9E] mb-1">
                        {item.title}
                      </h4>
                      <p className="text-sm text-[#1E2533] leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setProcessModalOpen(false)}
                  className="px-5 py-3 font-display text-xs font-semibold uppercase tracking-wider text-[#5B6475] hover:text-[#1E2533] cursor-pointer"
                >
                  Fechar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProcessModalOpen(false);
                    onNavigateQuote();
                  }}
                  className="inline-flex items-center gap-2 bg-[#0A3D9E] hover:bg-[#1F5BC4] text-white btn-tech text-xs px-6 py-3 transition-colors cursor-pointer"
                >
                  <span>AGENDAR VISTORIA TÉCNICA</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
