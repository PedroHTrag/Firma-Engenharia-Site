import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ASSETS, CONTACT_INFO } from '../data/constructionData';
import { MOTION_TOKENS } from '../utils/motionHelpers';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './FirmaBrand';

interface HeroSectionProps {
  onNavigateQuote: () => void;
}

const HERO_TITLE_WORDS = [
  'Engenharia',
  'sólida',
  'para',
  'sua',
  'obra',
  'na',
  'Bahia',
];

export function HeroSection({ onNavigateQuote }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const visualParallaxY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    /* ==================== SEÇÃO 1: HERO (#inicio) ==================== */
    <section ref={heroRef} id="inicio" className="relative bg-white overflow-hidden">
      <div className="relative bg-[#0B2A6B] hero-clip-diagonal overflow-hidden min-h-[580px] lg:min-h-[640px] flex items-center">
        {/* Foto real de obra ao fundo */}
        <SafeImage
          src={ASSETS.heroSkyline}
          alt="Obra estrutural e construção civil na Bahia – Firma Engenharia"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
        />

        {/* Overlay gradiente obrigatório: #0B2A6B (80%) para #0A3D9E (40%) */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(110deg, rgba(11,42,107,0.88) 0%, rgba(11,42,107,0.78) 55%, rgba(10,61,158,0.45) 100%)',
          }}
        />

        {/* Textura sutil de faixas diagonais paralelas (~30°) */}
        <div aria-hidden="true" className="absolute inset-0 bg-diagonal-stripes" />

        {/* Formas hexagonais decorativas em baixa opacidade (5–10%) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 240"
          className="pointer-events-none select-none hidden lg:block absolute -left-16 bottom-8 w-56 h-60 text-white opacity-[0.07]"
          fill="none"
        >
          <polygon
            points="110,8 205,62 205,178 110,232 15,178 15,62"
            stroke="currentColor"
            strokeWidth="3"
          />
          <polygon
            points="110,36 180,76 180,164 110,204 40,164 40,76"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-14 pb-24 lg:pt-20 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Coluna Esquerda (7 cols): Sequência título -> subtítulo -> CTA */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <motion.div
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: MOTION_TOKENS.easeEntrance }}
                className="flex items-center gap-3 mb-4"
              >
                <span className="w-8 h-[2px] bg-white" aria-hidden="true" />
                <span className="font-display text-xs font-bold tracking-[0.18em] uppercase text-[#EAF0FA]">
                  SALVADOR E TODA A BAHIA
                </span>
              </motion.div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.45rem] font-extrabold uppercase tracking-[0.02em] leading-[1.08] text-white mb-5 text-balance">
                {HERO_TITLE_WORDS.map((word, idx) => (
                  <motion.span
                    key={`${word}-${idx}`}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: prefersReducedMotion ? 0 : 0.08 + idx * 0.045,
                      ease: MOTION_TOKENS.easeEntrance,
                    }}
                    className="inline-block mr-[0.26em]"
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>

              <motion.p
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: MOTION_TOKENS.medium,
                  delay: prefersReducedMotion ? 0 : 0.42,
                  ease: MOTION_TOKENS.easeEntrance,
                }}
                className="text-base sm:text-lg text-[#EAF0FA] max-w-xl leading-[1.6] mb-8"
              >
                Construção civil, reformas, impermeabilização, serralheria, galpões metálicos e
                combate a incêndio com ART e prazo garantido.
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: MOTION_TOKENS.medium,
                  delay: prefersReducedMotion ? 0 : 0.56,
                  ease: MOTION_TOKENS.easeEntrance,
                }}
                className="flex flex-wrap items-center gap-4"
              >
                <motion.a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className="relative overflow-hidden inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1FB857] text-white btn-tech text-xs sm:text-sm px-6 py-4 shadow-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
                >
                  <span aria-hidden="true" className="cta-sheen-overlay" />
                  <WhatsAppIcon className="w-4 h-4 shrink-0 relative z-10" />
                  <span className="relative z-10">ORÇAMENTO NO WHATSAPP</span>
                </motion.a>

                <button
                  type="button"
                  onClick={onNavigateQuote}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-[#1F5BC4] border border-white/30 text-white btn-tech text-xs sm:text-sm px-6 py-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
                >
                  <span>PEDIR PROPOSTA</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </motion.div>
            </div>

            {/* Coluna Direita (5 cols): Fotografia com parallax + flutuação sutil */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: MOTION_TOKENS.slow,
                delay: prefersReducedMotion ? 0 : 0.35,
                ease: MOTION_TOKENS.easeEntrance,
              }}
              style={prefersReducedMotion ? undefined : { y: visualParallaxY }}
              className="lg:col-span-5 relative flex justify-center lg:justify-end"
            >
              <div className="hero-float relative w-full max-w-[440px] lg:max-w-none h-[320px] sm:h-[400px] lg:h-[460px] overflow-hidden rounded-[8px] border border-white/20 shadow-2xl">
                <SafeImage
                  src={ASSETS.heroEngineer}
                  alt="Engenheiro civil em campo supervisionando obra – Firma Engenharia"
                  loading="eager"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(10,61,158,0.18) 0%, rgba(11,42,107,0.72) 100%)',
                  }}
                />
                <div className="absolute bottom-4 left-4 right-4 bg-[#0B2A6B]/90 border border-white/20 rounded-[6px] px-4 py-3 text-white">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.04em]">
                    Atuação completa com ART
                  </p>
                  <p className="text-xs text-[#EAF0FA] mt-0.5">
                    Salvador, RMS e principais polos industriais da Bahia
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
