import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Phone, Menu, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/constructionData';
import { MOTION_TOKENS } from '../utils/motionHelpers';
import { FirmaLogo, WhatsAppIcon } from './FirmaBrand';

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Obras', href: '#obras' },
  { label: 'Contato', href: '#contato' },
];

export function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#inicio');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    /* ==================== HEADER FIXO — FIRMA ENGENHARIA ==================== */
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        isScrolled
          ? 'bg-white/92 backdrop-blur-md border-[#D5E0F2] shadow-sm'
          : 'bg-white border-[#D5E0F2] shadow-xs'
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 transition-[height] duration-200 ${
          isScrolled ? 'h-16 lg:h-[76px]' : 'h-20 lg:h-24'
        }`}
      >
        {/* Logo positiva com área de respiro */}
        <a
          href="#inicio"
          aria-label="Firma Engenharia — Início"
          className="py-1.5 pr-2 shrink-0 rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
        >
          <FirmaLogo
            variant="positive"
            size="header"
            className={isScrolled ? '!h-12 sm:!h-14 lg:!h-[60px]' : ''}
          />
        </a>

        {/* Navegação principal com âncoras suaves, sublinhado animado e indicador ativo */}
        <nav aria-label="Navegação principal" className="hidden xl:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative font-display text-xs font-bold uppercase tracking-[0.05em] whitespace-nowrap shrink-0 py-1.5 rounded-[4px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4] ${
                  isActive ? 'text-[#0A3D9E]' : 'text-[#1E2533] hover:text-[#1F5BC4]'
                }`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#0A3D9E] origin-left transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Bloco de contato direto e WhatsApp */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={CONTACT_INFO.phoneHref}
            className="hidden md:flex items-center gap-2.5 group py-1 px-2 rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
          >
            <span className="w-9 h-9 rounded-[6px] bg-[#EAF0FA] text-[#0A3D9E] group-hover:bg-[#0A3D9E] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[11px] font-semibold text-[#5B6475] whitespace-nowrap">
                Fale com a engenharia
              </span>
              <span className="text-sm font-bold text-[#0A3D9E] tabular-nums whitespace-nowrap">
                {CONTACT_INFO.phoneDisplay}
              </span>
            </span>
          </a>

          <a
            href={CONTACT_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1FB857] text-white btn-tech text-xs px-4 py-2.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>ORÇAMENTO</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileMenuOpen}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-[6px] border border-[#D5E0F2] text-[#0A3D9E] hover:border-[#1F5BC4] hover:bg-[#EAF0FA] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menu Mobile com abertura suave e itens em stagger */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: MOTION_TOKENS.easeEntrance }}
            className="xl:hidden bg-white border-t border-[#D5E0F2] px-4 py-5 shadow-lg"
          >
            <nav aria-label="Navegação mobile" className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.href;
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.2,
                      delay: prefersReducedMotion ? 0 : idx * 0.04,
                      ease: MOTION_TOKENS.easeEntrance,
                    }}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`font-display text-sm font-bold uppercase tracking-[0.04em] py-2.5 border-b border-[#EAF0FA] ${
                      isActive ? 'text-[#0A3D9E]' : 'text-[#1E2533] hover:text-[#0A3D9E]'
                    }`}
                  >
                    {link.label}
                  </motion.a>
                );
              })}
              <div className="pt-3 flex flex-col gap-3">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-2.5 text-sm font-bold text-[#0A3D9E] py-1"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Ligar: {CONTACT_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1FB857] text-white btn-tech text-xs px-5 py-3.5 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>ORÇAMENTO PELO WHATSAPP</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
