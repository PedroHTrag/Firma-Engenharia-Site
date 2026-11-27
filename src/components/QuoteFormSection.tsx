import { FormEvent, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { ASSETS, CONTACT_INFO, SERVICES } from '../data/constructionData';
import {
  QuoteFormErrors,
  QuoteSubmissionSummary,
  buildWhatsappQuoteUrl,
  createQuoteSummary,
  hasValidationErrors,
  validateQuoteForm,
} from '../utils/quoteValidation';
import { MOTION_TOKENS } from '../utils/motionHelpers';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './FirmaBrand';

interface QuoteFormSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

type ValidatedField = 'name' | 'email' | 'phone' | 'service';

export function QuoteFormSection({
  selectedService,
  onServiceChange,
}: QuoteFormSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Salvador – BA');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ValidatedField, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<QuoteSubmissionSummary | null>(null);

  const validateSingleField = (
    field: ValidatedField,
    overrides?: Partial<{ name: string; email: string; phone: string; service: string }>
  ) => {
    const nextValues = {
      name: overrides?.name ?? name,
      email: overrides?.email ?? email,
      phone: overrides?.phone ?? phone,
      service: overrides?.service ?? selectedService,
      city,
      details,
    };
    const allErrors = validateQuoteForm(nextValues);
    setErrors((prev) => ({
      ...prev,
      [field]: allErrors[field],
    }));
  };

  const handleFieldBlur = (field: ValidatedField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateSingleField(field);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = {
      name,
      email,
      phone,
      service: selectedService,
      city,
      details,
    };
    const nextErrors = validateQuoteForm(values);
    setTouched({ name: true, email: true, phone: true, service: true });
    setErrors(nextErrors);

    if (hasValidationErrors(nextErrors)) {
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedSummary(createQuoteSummary(values));
    }, 220);
  };

  const handleReset = () => {
    setSubmittedSummary(null);
    setName('');
    setEmail('');
    setPhone('');
    setCity('Salvador – BA');
    setDetails('');
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  };

  const isFieldValid = (field: ValidatedField, value: string): boolean =>
    Boolean(touched[field] && !errors[field] && value.trim().length > 0);

  return (
    /* ==================== SEÇÃO 8: CONTATO (#contato — Fundo Azul Gelo) ==================== */
    <section id="contato" className="bg-[#EAF0FA] py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Coluna Esquerda (5 cols): Foto + Canais Diretos */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: MOTION_TOKENS.distance }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: MOTION_TOKENS.medium,
              ease: MOTION_TOKENS.easeEntrance,
            }}
            className="lg:col-span-5 flex flex-col justify-between gap-6"
          >
            <div className="relative card-tech overflow-hidden border border-[#D5E0F2] min-h-[300px] flex-1">
              <SafeImage
                src={ASSETS.quoteArchitect}
                alt="Engenheira técnica em vistoria de obra – Firma Engenharia"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(10,61,158,0.1) 45%, rgba(11,42,107,0.82) 100%)',
                }}
              />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#EAF0FA]">
                  ATENDIMENTO TÉCNICO
                </span>
                <p className="font-display text-xl font-bold mt-1">
                  Salvador e toda a Bahia
                </p>
              </div>
            </div>

            {/* Cartão de canais diretos */}
            <div className="bg-white card-tech border border-[#D5E0F2] p-6 space-y-4">
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-3 text-sm font-bold text-[#0A3D9E] hover:text-[#1F5BC4] transition-colors"
              >
                <span className="w-9 h-9 rounded-[6px] bg-[#EAF0FA] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="tabular-nums">{CONTACT_INFO.phoneDisplay}</span>
              </a>

              <a
                href={CONTACT_INFO.emailHref}
                className="flex items-center gap-3 text-sm font-semibold text-[#1E2533] hover:text-[#0A3D9E] transition-colors break-all"
              >
                <span className="w-9 h-9 rounded-[6px] bg-[#EAF0FA] text-[#0A3D9E] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>{CONTACT_INFO.email}</span>
              </a>

              <div className="flex items-center gap-3 text-sm text-[#5B6475]">
                <span className="w-9 h-9 rounded-[6px] bg-[#EAF0FA] text-[#0A3D9E] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>{CONTACT_INFO.address}</span>
              </div>
            </div>
          </motion.div>

          {/* Coluna Direita (7 cols): Formulário de Orçamento com validação em tempo real */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: MOTION_TOKENS.distance }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: MOTION_TOKENS.medium,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: MOTION_TOKENS.easeEntrance,
            }}
            className="lg:col-span-7 bg-white card-tech border border-[#D5E0F2] p-7 sm:p-10 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="w-6 h-[2px] bg-[#0A3D9E]" aria-hidden="true" />
              <span className="font-display text-xs font-bold tracking-[0.18em] uppercase text-[#1F5BC4]">
                CONTATO E ORÇAMENTOS
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[0.03em] text-[#0A3D9E] leading-tight mb-3">
              Solicite seu orçamento
            </h2>
            <p className="text-sm sm:text-base text-[#5B6475] mb-8">
              Preencha os dados da sua demanda ou envie diretamente pelo WhatsApp. Nossa equipe de
              engenharia retorna rapidamente com agendamento de vistoria técnica.
            </p>

            <AnimatePresence mode="wait">
              {submittedSummary ? (
                <motion.div
                  key="confirmation"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.97, y: 12 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: MOTION_TOKENS.easeEntrance }}
                  data-testid="quote-confirmation"
                  className="bg-[#EAF0FA] border border-[#D5E0F2] card-tech p-6 sm:p-8"
                >
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-12 h-12 rounded-[6px] bg-[#0A3D9E] text-white flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-display text-xs font-bold tracking-widest uppercase text-[#1F5BC4]">
                        SOLICITAÇÃO REGISTRADA · {submittedSummary.referenceId}
                      </span>
                      <h3 className="font-display text-2xl font-extrabold text-[#0A3D9E] mt-1">
                        Obrigado, {submittedSummary.name}
                      </h3>
                      <p className="text-sm text-[#1E2533] mt-1">
                        Recebemos seu pedido de orçamento. Para agilizar ainda mais, envie este
                        resumo diretamente para nosso WhatsApp comercial.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-[#D5E0F2] text-sm mb-6">
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#5B6475]">
                        Serviço Selecionado
                      </dt>
                      <dd className="font-bold text-[#0A3D9E] mt-0.5">{submittedSummary.service}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#5B6475]">
                        Cidade / Contato
                      </dt>
                      <dd className="font-semibold text-[#1E2533] mt-0.5">
                        {submittedSummary.city} · {submittedSummary.phone}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#5B6475]">
                        Resumo da Demanda
                      </dt>
                      <dd className="text-[#1E2533] mt-0.5">{submittedSummary.details}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsappQuoteUrl(submittedSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1FB857] text-white btn-tech text-xs px-6 py-3.5 transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>ENVIAR RESUMO NO WHATSAPP</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 bg-white border border-[#D5E0F2] hover:border-[#0A3D9E] text-[#0A3D9E] btn-tech text-xs px-5 py-3.5 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>NOVA SOLICITAÇÃO</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.12 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="quote-name"
                        className="block font-display text-xs font-bold uppercase tracking-wider text-[#0A3D9E] mb-2"
                      >
                        Nome Completo*
                      </label>
                      <div className="relative">
                        <input
                          id="quote-name"
                          name="name"
                          type="text"
                          required
                          value={name}
                          onBlur={() => handleFieldBlur('name')}
                          onChange={(e) => {
                            const val = e.target.value;
                            setName(val);
                            if (touched.name) validateSingleField('name', { name: val });
                          }}
                          placeholder="Ex.: Roberto Almeida"
                          aria-invalid={Boolean(errors.name)}
                          className={`w-full bg-[#EAF0FA]/55 border rounded-[6px] pl-4 pr-10 py-3.5 text-sm text-[#1E2533] placeholder:text-[#5B6475] focus:outline-none focus:bg-white focus:border-[#1F5BC4] focus:ring-2 focus:ring-[#1F5BC4]/25 transition-colors ${
                            errors.name
                              ? 'border-red-600'
                              : isFieldValid('name', name)
                                ? 'border-emerald-600'
                                : 'border-[#D5E0F2]'
                          }`}
                        />
                        {errors.name && (
                          <AlertCircle
                            className="w-4 h-4 text-red-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                          />
                        )}
                        {isFieldValid('name', name) && (
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      {errors.name && (
                        <p role="alert" className="text-xs font-semibold text-red-700 mt-1.5">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-email"
                        className="block font-display text-xs font-bold uppercase tracking-wider text-[#0A3D9E] mb-2"
                      >
                        E-mail Corporativo ou Pessoal*
                      </label>
                      <div className="relative">
                        <input
                          id="quote-email"
                          name="email"
                          type="email"
                          required
                          value={email}
                          onBlur={() => handleFieldBlur('email')}
                          onChange={(e) => {
                            const val = e.target.value;
                            setEmail(val);
                            if (touched.email) validateSingleField('email', { email: val });
                          }}
                          placeholder="nome@empresa.com.br"
                          aria-invalid={Boolean(errors.email)}
                          className={`w-full bg-[#EAF0FA]/55 border rounded-[6px] pl-4 pr-10 py-3.5 text-sm text-[#1E2533] placeholder:text-[#5B6475] focus:outline-none focus:bg-white focus:border-[#1F5BC4] focus:ring-2 focus:ring-[#1F5BC4]/25 transition-colors ${
                            errors.email
                              ? 'border-red-600'
                              : isFieldValid('email', email)
                                ? 'border-emerald-600'
                                : 'border-[#D5E0F2]'
                          }`}
                        />
                        {errors.email && (
                          <AlertCircle
                            className="w-4 h-4 text-red-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                          />
                        )}
                        {isFieldValid('email', email) && (
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      {errors.email && (
                        <p role="alert" className="text-xs font-semibold text-red-700 mt-1.5">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="quote-phone"
                        className="block font-display text-xs font-bold uppercase tracking-wider text-[#0A3D9E] mb-2"
                      >
                        Telefone / WhatsApp*
                      </label>
                      <div className="relative">
                        <input
                          id="quote-phone"
                          name="phone"
                          type="tel"
                          required
                          value={phone}
                          onBlur={() => handleFieldBlur('phone')}
                          onChange={(e) => {
                            const val = e.target.value;
                            setPhone(val);
                            if (touched.phone) validateSingleField('phone', { phone: val });
                          }}
                          placeholder="(71) 99999-9999"
                          aria-invalid={Boolean(errors.phone)}
                          className={`w-full bg-[#EAF0FA]/55 border rounded-[6px] pl-4 pr-10 py-3.5 text-sm text-[#1E2533] placeholder:text-[#5B6475] focus:outline-none focus:bg-white focus:border-[#1F5BC4] focus:ring-2 focus:ring-[#1F5BC4]/25 transition-colors ${
                            errors.phone
                              ? 'border-red-600'
                              : isFieldValid('phone', phone)
                                ? 'border-emerald-600'
                                : 'border-[#D5E0F2]'
                          }`}
                        />
                        {errors.phone && (
                          <AlertCircle
                            className="w-4 h-4 text-red-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                          />
                        )}
                        {isFieldValid('phone', phone) && (
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      {errors.phone && (
                        <p role="alert" className="text-xs font-semibold text-red-700 mt-1.5">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-service"
                        className="block font-display text-xs font-bold uppercase tracking-wider text-[#0A3D9E] mb-2"
                      >
                        Serviço Desejado*
                      </label>
                      <select
                        id="quote-service"
                        name="service"
                        required
                        value={selectedService}
                        onChange={(e) => {
                          onServiceChange(e.target.value);
                          if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                        }}
                        aria-invalid={Boolean(errors.service)}
                        className={`w-full bg-[#EAF0FA]/55 border rounded-[6px] px-4 py-3.5 text-sm font-semibold text-[#1E2533] focus:outline-none focus:bg-white focus:border-[#1F5BC4] focus:ring-2 focus:ring-[#1F5BC4]/25 transition-colors cursor-pointer ${
                          errors.service ? 'border-red-600' : 'border-[#D5E0F2]'
                        }`}
                      >
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p role="alert" className="text-xs font-semibold text-red-700 mt-1.5">
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-city"
                      className="block font-display text-xs font-bold uppercase tracking-wider text-[#0A3D9E] mb-2"
                    >
                      Cidade / Região (Bahia)
                    </label>
                    <input
                      id="quote-city"
                      name="city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Salvador, Lauro de Freitas, Camaçari, Feira de Santana..."
                      className="w-full bg-[#EAF0FA]/55 border border-[#D5E0F2] rounded-[6px] px-4 py-3.5 text-sm text-[#1E2533] placeholder:text-[#5B6475] focus:outline-none focus:bg-white focus:border-[#1F5BC4] focus:ring-2 focus:ring-[#1F5BC4]/25 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-details"
                      className="block font-display text-xs font-bold uppercase tracking-wider text-[#0A3D9E] mb-2"
                    >
                      Detalhes da Obra / Metragem Aproximada
                    </label>
                    <textarea
                      id="quote-details"
                      name="details"
                      rows={3}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Descreva o tipo de serviço, metragem aproximada e prazo desejado..."
                      className="w-full bg-[#EAF0FA]/55 border border-[#D5E0F2] rounded-[6px] px-4 py-3.5 text-sm text-[#1E2533] placeholder:text-[#5B6475] focus:outline-none focus:bg-white focus:border-[#1F5BC4] focus:ring-2 focus:ring-[#1F5BC4]/25 transition-colors resize-y"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={prefersReducedMotion || isSubmitting ? undefined : { scale: 1.01 }}
                      whileTap={prefersReducedMotion || isSubmitting ? undefined : { scale: 0.99 }}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-[#0A3D9E] hover:bg-[#1F5BC4] disabled:opacity-75 text-white btn-tech text-xs sm:text-sm px-6 py-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          <span>ENVIANDO SOLICITAÇÃO...</span>
                        </>
                      ) : (
                        <>
                          <span>ENVIAR SOLICITAÇÃO</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </>
                      )}
                    </motion.button>

                    <a
                      href={CONTACT_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1FB857] text-white btn-tech text-xs sm:text-sm px-6 py-4 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>WHATSAPP DIRETO</span>
                    </a>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
