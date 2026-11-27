export interface QuoteFormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  city: string;
  details: string;
}

export interface QuoteFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
}

export interface QuoteSubmissionSummary {
  referenceId: string;
  submittedAt: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  city: string;
  details: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function countPhoneDigits(phone: string): number {
  return phone.replace(/\D/g, '').length;
}

export function validateQuoteForm(values: QuoteFormValues): QuoteFormErrors {
  const errors: QuoteFormErrors = {};

  const trimmedName = values.name.trim();
  if (trimmedName.length < 2) {
    errors.name = 'Informe seu nome completo (mínimo de 2 caracteres).';
  }

  const trimmedEmail = values.email.trim();
  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Informe um endereço de e-mail válido.';
  }

  const phoneDigits = countPhoneDigits(values.phone);
  if (phoneDigits < 8) {
    errors.phone = 'Informe um telefone ou WhatsApp válido com DDD.';
  }

  if (!values.service.trim()) {
    errors.service = 'Selecione o serviço desejado.';
  }

  return errors;
}

export function hasValidationErrors(errors: QuoteFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function createQuoteSummary(
  values: QuoteFormValues,
  now: Date = new Date()
): QuoteSubmissionSummary {
  const suffix = String(now.getTime()).slice(-5);
  return {
    referenceId: `FRM-${suffix}`,
    submittedAt: now.toISOString(),
    name: values.name.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    service: values.service.trim(),
    city: values.city.trim() || 'Salvador – BA',
    details: values.details.trim() || 'Solicitação de vistoria técnica e orçamento.',
  };
}

export function buildWhatsappQuoteUrl(summary: QuoteSubmissionSummary): string {
  const message = `Olá, Firma Engenharia! Solicitei o orçamento ${summary.referenceId} pelo site.\nNome: ${summary.name}\nServiço: ${summary.service}\nCidade: ${summary.city}\nDetalhes: ${summary.details}`;
  return `https://wa.me/5571992727716?text=${encodeURIComponent(message)}`;
}
