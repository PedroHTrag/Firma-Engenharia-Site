import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MoveHorizontal } from 'lucide-react';
import { BEFORE_AFTER_DATA } from '../data/constructionData';
import { clampComparisonPercent, MOTION_TOKENS } from '../utils/motionHelpers';
import { SafeImage } from './SafeImage';

/**
 * Comparativo interativo Antes / Depois com arraste via pointer e acessibilidade por teclado.
 * Usa clip-path e transform (GPU-only, sem animar width/left com layout thrashing).
 */
export function BeforeAfterSection() {
  const prefersReducedMotion = useReducedMotion();
  const [percent, setPercent] = useState<number>(52);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const updatePositionFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPercent(clampComparisonPercent(raw));
  };

  return (
    <section className="bg-[#EAF0FA] border-y border-[#D5E0F2] py-20 lg:py-24 overflow-hidden">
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
              {BEFORE_AFTER_DATA.eyebrow}
            </span>
            <span className="w-6 h-[2px] bg-[#0A3D9E]" aria-hidden="true" />
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[0.03em] text-[#0A3D9E] leading-tight mb-4 text-balance">
            {BEFORE_AFTER_DATA.title}
          </h2>

          <p className="text-base sm:text-[17px] text-[#1E2533] leading-[1.6]">
            {BEFORE_AFTER_DATA.subtitle}
          </p>
        </motion.div>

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
            delay: prefersReducedMotion ? 0 : 0.08,
            ease: MOTION_TOKENS.easeEntrance,
          }}
          className="max-w-5xl mx-auto"
        >
          <div
            ref={containerRef}
            onPointerDown={(e) => {
              setIsDragging(true);
              e.currentTarget.setPointerCapture(e.pointerId);
              updatePositionFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!isDragging) return;
              updatePositionFromClientX(e.clientX);
            }}
            onPointerUp={() => setIsDragging(false)}
            onPointerCancel={() => setIsDragging(false)}
            className="relative aspect-[16/10] sm:aspect-[16/9] card-tech overflow-hidden border-2 border-[#D5E0F2] shadow-lg select-none touch-none cursor-ew-resize bg-[#0B2A6B]"
          >
            {/* Imagem DEPOIS (base completa) */}
            <SafeImage
              src={BEFORE_AFTER_DATA.afterImage}
              alt={BEFORE_AFTER_DATA.afterAlt}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            {/* Imagem ANTES (recortada via clip-path sem alterar dimensões do DOM) */}
            <div
              aria-hidden="true"
              style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
              className="absolute inset-0 pointer-events-none"
            >
              <SafeImage
                src={BEFORE_AFTER_DATA.beforeImage}
                alt={BEFORE_AFTER_DATA.beforeAlt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0B2A6B]/20" />
            </div>

            {/* Rótulos fixos sobre o container (nunca cortados pelo clipPath) */}
            <span className="absolute bottom-3.5 left-3.5 z-10 max-w-[44%] bg-[#1E2533]/92 text-white font-display text-[10px] sm:text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-[6px] border border-white/20 pointer-events-none">
              <span className="sm:hidden">Antes</span>
              <span className="hidden sm:inline">{BEFORE_AFTER_DATA.beforeLabel}</span>
            </span>

            <span className="absolute bottom-3.5 right-3.5 z-10 max-w-[44%] text-right bg-[#0A3D9E]/95 text-white font-display text-[10px] sm:text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-[6px] border border-white/20 pointer-events-none">
              <span className="sm:hidden">Depois</span>
              <span className="hidden sm:inline">{BEFORE_AFTER_DATA.afterLabel}</span>
            </span>

            {/* Linha divisória vertical + manípulo */}
            <div
              aria-hidden="true"
              style={{ left: `${percent}%`, transform: 'translateX(-50%)' }}
              className="absolute inset-y-0 z-20 flex items-center justify-center pointer-events-none"
            >
              <div className="w-[3px] h-full bg-white shadow-md" />
              <div className="absolute w-11 h-11 rounded-full bg-[#0A3D9E] border-2 border-white text-white shadow-xl flex items-center justify-center">
                <MoveHorizontal className="w-5 h-5" />
              </div>
            </div>

            {/* Input range acessível sobreposto para teclado e leitores de tela */}
            <input
              type="range"
              min={5}
              max={95}
              value={percent}
              aria-label="Comparador antes e depois da execução técnica"
              onChange={(e) => setPercent(clampComparisonPercent(Number(e.target.value)))}
              onPointerDown={(e) => e.stopPropagation()}
              className="sr-only"
            />
          </div>

          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5B6475]">
            <span>
              Arraste para a esquerda ou direita para comparar o estado inicial e o acabamento final.
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPercent((p) => clampComparisonPercent(p - 15))}
                className="px-3 py-1.5 rounded-[4px] bg-white border border-[#D5E0F2] font-display font-bold text-[#0A3D9E] hover:border-[#1F5BC4] cursor-pointer"
              >
                Ver mais Depois
              </button>
              <button
                type="button"
                onClick={() => setPercent((p) => clampComparisonPercent(p + 15))}
                className="px-3 py-1.5 rounded-[4px] bg-white border border-[#D5E0F2] font-display font-bold text-[#0A3D9E] hover:border-[#1F5BC4] cursor-pointer"
              >
                Ver mais Antes
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
