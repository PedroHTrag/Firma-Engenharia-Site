import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

/**
 * Barra discreta de progresso de leitura no topo da viewport (GPU-only via scaleX).
 */
export function ReadingProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#1F5BC4] origin-left z-[60] pointer-events-none"
    />
  );
}
