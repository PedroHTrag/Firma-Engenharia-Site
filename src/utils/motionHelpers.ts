/**
 * Constantes e funções puras do sistema de motion e utilitários numéricos.
 * Ajuste os valores abaixo para alterar velocidade, atraso e intensidade globalmente.
 */

export const MOTION_TOKENS = {
  fast: 0.18,        // 150–200ms: hover e micro-feedback
  medium: 0.5,       // 400–600ms: entradas no scroll
  slow: 0.95,        // 800–1200ms: carregamento do Hero
  stagger: 0.075,    // 60–100ms entre elementos irmãos
  distance: 28,      // 24–40px de deslocamento vertical
  easeEntrance: [0.22, 1, 0.36, 1] as const,
  easeExit: 'easeOut' as const,
};

export interface ParsedCounterValue {
  target: number;
  suffix: string;
}

/**
 * Extrai número inteiro e sufixo de métricas como "180+", "98%", "12+", "100%".
 */
export function parseCounterMetric(raw: string): ParsedCounterValue {
  const match = raw.trim().match(/^(\d+)(.*)$/);
  if (!match) {
    return { target: 0, suffix: raw };
  }
  return {
    target: Number.parseInt(match[1], 10),
    suffix: match[2] || '',
  };
}

/**
 * Calcula valor interpolado com ease-out cúbico para contadores animados.
 */
export function interpolateCounter(target: number, progress: number): number {
  const clamped = Math.max(0, Math.min(1, progress));
  const eased = 1 - Math.pow(1 - clamped, 3);
  return Math.round(target * eased);
}

/**
 * Calcula novo índice circular para carrosséis com swipe/setas.
 */
export function getNextCarouselIndex(
  current: number,
  total: number,
  direction: 'next' | 'prev'
): number {
  if (total <= 0) return 0;
  if (direction === 'next') {
    return (current + 1) % total;
  }
  return (current - 1 + total) % total;
}

/**
 * Limita porcentagem do comparativo antes/depois entre 5% e 95%.
 */
export function clampComparisonPercent(value: number): number {
  if (Number.isNaN(value)) return 50;
  return Math.max(5, Math.min(95, Math.round(value)));
}
