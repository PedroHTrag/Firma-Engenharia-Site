import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateQuoteForm,
  hasValidationErrors,
  createQuoteSummary,
  countPhoneDigits,
  buildWhatsappQuoteUrl,
} from './quoteValidation';

test('countPhoneDigits extrai apenas dígitos numéricos', () => {
  assert.equal(countPhoneDigits('(71) 99272-7716'), 11);
  assert.equal(countPhoneDigits('+55 71 99272-7716'), 13);
  assert.equal(countPhoneDigits('abc-123'), 3);
});

test('validateQuoteForm identifica campos obrigatórios inválidos', () => {
  const errors = validateQuoteForm({
    name: 'A',
    email: 'email-invalido',
    phone: '123',
    service: '',
    city: '',
    details: '',
  });

  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.service);
});

test('validateQuoteForm aprova dados válidos de cliente da Bahia', () => {
  const errors = validateQuoteForm({
    name: 'Roberto Almeida',
    email: 'roberto@empresa.com.br',
    phone: '(71) 99272-7716',
    service: 'Impermeabilização',
    city: 'Salvador - BA',
    details: 'Impermeabilização de laje com 650 m²',
  });

  assert.equal(hasValidationErrors(errors), false);
});

test('createQuoteSummary gera protocolo FRM e buildWhatsappQuoteUrl codifica mensagem', () => {
  const fixedDate = new Date('2026-11-26T16:00:00.000Z');
  const summary = createQuoteSummary(
    {
      name: '  Carla Souza  ',
      email: ' carla@industria.ba.br ',
      phone: ' (71) 99272-7716 ',
      service: 'Galpões Metálicos',
      city: '',
      details: '',
    },
    fixedDate
  );

  assert.match(summary.referenceId, /^FRM-\d{5}$/);
  assert.equal(summary.name, 'Carla Souza');
  assert.equal(summary.city, 'Salvador – BA');

  const url = buildWhatsappQuoteUrl(summary);
  assert.ok(url.startsWith('https://wa.me/5571992727716?text='));
  assert.ok(url.includes(encodeURIComponent('Galpões Metálicos')));
});
