import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CalendarCheck } from 'lucide-react';
import { ASSETS, CONTACT_INFO } from '../data/constructionData';
import { MOTION_TOKENS } from '../utils/motionHelpers';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './FirmaBrand';

interface FinalCtaBannerProps {
  onNavigateQuote: () => void;
}

export function FinalCtaBanner({ onNavigateQuote }: FinalCtaBannerProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    /* ==================== SEÇÃO 7: CTA FINAL (Gradiente Azul + Faixas Diagonais) ==================== */
    <section className="relative bg-[#0B2A6B] py-20 lg:py-24 overflow-hidden">
      <SafeImage
        src={ASSETS.calloutNightSite}
        alt="Canteiro de obras iluminado da Firma Engenharia na Bahia"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(120deg, rgba(11,42,107,0.88) 0%, rgba(10,61,158,0.72) 100%)',
        }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-diagonal-stripes" />

      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: MOTION_TOKENS.distance }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: MOTION_TOKENS.medium,
          ease: MOTION_TOKENS.easeEntrance,
        }}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <span className="font-display text-xs font-bold tracking-[0.2em] uppercase text-[#EAF0FA] block mb-3">
          ORÇAMENTO SEM COMPROMISSO NA BAHIA
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-[0.02em] text-white leading-tight mb-5 text-balance">
          Pronto para tirar sua obra ou reforma do papel?
        </h2>
        <p className="text-base sm:text-lg text-[#EAF0FA] max-w-2xl mx-auto leading-[1.6] mb-4">
          Converse diretamente com nossa equipe técnica em Salvador e receba uma proposta clara
          para construção civil, impermeabilização, serralheria, galpões ou combate a incêndio.
        </p>

        {/* Urgência honesta sem contadores fictícios */}
        <p className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-white/95 bg-white/10 border border-white/20 rounded-[6px] px-4 py-2 mb-8">
          <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            Agenda semanal de vistorias técnicas em Salvador e RMS — solicite sua avaliação sem
            compromisso
          </span>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <motion.a
            href={CONTACT_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            className="relative overflow-hidden inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1FB857] text-white btn-tech text-xs sm:text-sm px-7 py-4 shadow-xl transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
          >
            <span aria-hidden="true" className="cta-sheen-overlay" />
            <WhatsAppIcon className="w-4 h-4 relative z-10" />
            <span className="relative z-10">SOLICITAR ORÇAMENTO PELO WHATSAPP</span>
          </motion.a>

          <button
            type="button"
            onClick={onNavigateQuote}
            className="inline-flex items-center gap-2 bg-white text-[#0A3D9E] hover:bg-[#EAF0FA] btn-tech text-xs sm:text-sm px-6 py-4 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
          >
            <span>PREENCHER FORMULÁRIO</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
