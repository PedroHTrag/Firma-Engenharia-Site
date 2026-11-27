import { motion, useReducedMotion } from 'motion/react';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../data/constructionData';
import { MOTION_TOKENS } from '../utils/motionHelpers';
import { FirmaLogo, WhatsAppIcon } from './FirmaBrand';

interface FooterProps {
  onSelectServiceAndQuote: (serviceTitle: string) => void;
}

const FOOTER_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Como Funciona', href: '#como-funciona' },
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Obras', href: '#obras' },
  { label: 'Dúvidas', href: '#faq' },
  { label: 'Contato', href: '#contato' },
];

export function Footer({ onSelectServiceAndQuote }: FooterProps) {
  const prefersReducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  return (
    /* ==================== SEÇÃO 9: RODAPÉ (Fundo Azul Profundo #0B2A6B, Logo Negativa) ==================== */
    <footer className="bg-[#0B2A6B] text-white border-t border-white/15">
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 20 }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{
          duration: MOTION_TOKENS.medium,
          ease: MOTION_TOKENS.easeEntrance,
        }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Coluna 1: Logo Negativa Toda Branca + Resumo */}
          <div className="lg:col-span-4">
            <a
              href="#inicio"
              aria-label="Firma Engenharia — Voltar ao topo"
              className="inline-block py-1 mb-5 rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
            >
              <FirmaLogo variant="negative" size="footer" />
            </a>

            <p className="text-sm text-[#EAF0FA] leading-[1.6] max-w-sm mb-6">
              Engenharia sólida para construção civil, reformas, impermeabilização, serralheria
              estrutural, galpões metálicos e sistemas de combate a incêndio em Salvador e em toda
              a Bahia.
            </p>

            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1FB857] text-white btn-tech text-xs px-5 py-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>ORÇAMENTO PELO WHATSAPP</span>
            </a>
          </div>

          {/* Coluna 2: Navegação */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.06em] text-white mb-5">
              Navegação
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#EAF0FA] hover:text-white hover:underline transition-colors inline-flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-[#1F5BC4] inline-block" aria-hidden="true" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3: Serviços */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.06em] text-white mb-5">
              Serviços
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectServiceAndQuote(service.title)}
                    className="text-sm text-[#EAF0FA] hover:text-white hover:underline transition-colors inline-flex items-center gap-2 text-left cursor-pointer"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-white/75 shrink-0" aria-hidden="true" />
                    <span>{service.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 4: Contato */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.06em] text-white mb-5">
              Contato Comercial
            </h3>
            <ul className="space-y-3.5 text-sm text-[#EAF0FA]">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-white shrink-0 mt-1" aria-hidden="true" />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-3 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
                  <span className="tabular-nums font-bold">{CONTACT_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="flex items-center gap-3 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Copyright */}
      <div className="border-t border-white/15 bg-[#081F50]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#EAF0FA]">
          <p>© {currentYear} Firma Engenharia. Todos os direitos reservados.</p>
          <p>Construção Civil, Reformas, Serralheria e Galpões na Bahia</p>
        </div>
      </div>
    </footer>
  );
}
