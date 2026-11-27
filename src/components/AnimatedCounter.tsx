import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { interpolateCounter, parseCounterMetric } from '../utils/motionHelpers';

interface AnimatedCounterProps {
  value: string;
  durationMs?: number;
}

/**
 * Contador animado que parte de 0 até o número final quando entra na viewport (1x).
 * Respeita prefers-reduced-motion exibindo o valor final imediatamente.
 */
export function AnimatedCounter({ value, durationMs = 1350 }: AnimatedCounterProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const { target, suffix } = parseCounterMetric(value);

  const [displayNumber, setDisplayNumber] = useState<number>(
    prefersReducedMotion ? target : 0
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayNumber(target);
      return;
    }
    if (!isInView) return;

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      setDisplayNumber(interpolateCounter(target, progress));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [durationMs, isInView, prefersReducedMotion, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayNumber}
      {suffix}
    </span>
  );
}
