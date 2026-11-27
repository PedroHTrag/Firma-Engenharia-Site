import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseCounterMetric,
  interpolateCounter,
  getNextCarouselIndex,
  clampComparisonPercent,
} from './motionHelpers';

test('parseCounterMetric extrai número e sufixo corretamente', () => {
  assert.deepEqual(parseCounterMetric('180+'), { target: 180, suffix: '+' });
  assert.deepEqual(parseCounterMetric('98%'), { target: 98, suffix: '%' });
  assert.deepEqual(parseCounterMetric('100%'), { target: 100, suffix: '%' });
});

test('interpolateCounter começa em 0 e atinge o alvo em progress=1', () => {
  assert.equal(interpolateCounter(180, 0), 0);
  assert.equal(interpolateCounter(180, 1), 180);
  const mid = interpolateCounter(100, 0.5);
  assert.ok(mid > 50 && mid < 100);
});

test('getNextCarouselIndex navega circularmente para frente e para trás', () => {
  assert.equal(getNextCarouselIndex(0, 3, 'prev'), 2);
  assert.equal(getNextCarouselIndex(2, 3, 'next'), 0);
  assert.equal(getNextCarouselIndex(1, 3, 'next'), 2);
});

test('clampComparisonPercent mantém valor dentro da faixa segura 5..95', () => {
  assert.equal(clampComparisonPercent(-10), 5);
  assert.equal(clampComparisonPercent(120), 95);
  assert.equal(clampComparisonPercent(47.6), 48);
  assert.equal(clampComparisonPercent(Number.NaN), 50);
});
