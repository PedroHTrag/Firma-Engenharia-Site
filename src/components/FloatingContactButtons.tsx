import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Phone, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/constructionData';
import { MOTION_TOKENS } from '../utils/motionHelpers';
import { WhatsAppIcon } from './FirmaBrand';

export function FloatingContactButtons() {
  const prefersReducedMotion = useReducedMotion();
  const [showTooltip, setShowTooltip] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const timer = window.setTimeout(() => {
      setShowTooltip(true);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [dismissed]);

  return (
    /* ==================== BOTÕES FLUTUANTES (WhatsApp Verde + Ligação Azul Firma) ==================== */
    <div
      aria-label="Atalhos rápidos de contato"
      className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5"
    >
      <a
        href={CONTACT_INFO.phoneHref}
        aria-label={`Ligar para Firma Engenharia: ${CONTACT_INFO.phoneDisplay}`}
        title={`Ligar: ${CONTACT_INFO.phoneDisplay}`}
        className="w-12 h-12 rounded-[8px] bg-[#0A3D9E] hover:bg-[#1F5BC4] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
      >
        <Phone className="w-5 h-5" aria-hidden="true" />
      </a>

      <div className="flex items-center gap-2.5">
        <AnimatePresence>
          {showTooltip && !dismissed && (
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: 14, scale: 0.96 }
              }
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: 10, scale: 0.96 }
              }
              transition={{ duration: 0.25, ease: MOTION_TOKENS.easeEntrance }}
              className="hidden sm:flex items-center gap-2 bg-white text-[#0A3D9E] border border-[#D5E0F2] shadow-lg rounded-[6px] pl-3 pr-2 py-2"
            >
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-xs font-bold whitespace-nowrap hover:text-[#1F5BC4]"
              >
                Fale com a gente
              </a>
              <button
                type="button"
                aria-label="Fechar aviso do WhatsApp"
                onClick={() => setDismissed(true)}
                className="text-[#5B6475] hover:text-[#0A3D9E] p-0.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <a
          href={CONTACT_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Solicitar orçamento pelo WhatsApp"
          title="Orçamento pelo WhatsApp"
          className="w-12 h-12 rounded-[8px] bg-[#25D366] hover:bg-[#1FB857] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
        >
          <WhatsAppIcon className="w-6 h-6" />
        </a>
      </div>
    </div>
  );
}
