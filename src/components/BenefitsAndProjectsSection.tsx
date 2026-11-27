import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ShieldCheck, Clock, Award, MapPin, ArrowRight, Ruler, Calendar, X } from 'lucide-react';
import {
  DIFFERENTIALS,
  DifferentialItem,
  GALLERY_CATEGORIES,
  GALLERY_PROJECTS,
  GalleryCategory,
  GalleryProject,
  STATS,
} from '../data/constructionData';
import { MOTION_TOKENS } from '../utils/motionHelpers';
import { SafeImage } from './SafeImage';
import { HexagonBadge } from './FirmaBrand';
import { AnimatedCounter } from './AnimatedCounter';

interface BenefitsAndProjectsSectionProps {
  onRequestProjectQuote: (serviceName: string) => void;
}

const DIFFERENTIAL_ICONS: Record<DifferentialItem['iconKey'], typeof ShieldCheck> = {
  shield: ShieldCheck,
  clock: Clock,
  award: Award,
  mapPin: MapPin,
};

export function BenefitsAndProjectsSection({
  onRequestProjectQuote,
}: BenefitsAndProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('Todas');
  const [selectedProject, setSelectedProject] = useState<GalleryProject | null>(null);

  const visibleProjects =
    activeCategory === 'Todas'
      ? GALLERY_PROJECTS
      : GALLERY_PROJECTS.filter((project) => project.category === activeCategory);

  const mapProjectToService = (cat: GalleryProject['category']): string => {
    if (cat === 'Serralheria & Galpões') return 'Galpões Metálicos';
    if (cat === 'Reformas') return 'Reformas e Adequações';
    return cat;
  };

  return (
    <div>
      {/* ==================== SEÇÃO 5: DIFERENCIAIS (#diferenciais — Fundo Azul Firma) ==================== */}
      <section
        id="diferenciais"
        className="relative bg-[#0A3D9E] bg-diagonal-stripes text-white py-20 lg:py-24 overflow-hidden"
      >
        {/* Hexágonos decorativos em baixa opacidade */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 240"
          className="pointer-events-none select-none hidden lg:block absolute right-6 bottom-6 w-64 h-64 text-white opacity-[0.07]"
          fill="none"
        >
          <polygon
            points="110,8 205,62 205,178 110,232 15,178 15,62"
            stroke="currentColor"
            strokeWidth="3"
          />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-6 h-[2px] bg-white" aria-hidden="true" />
              <span className="font-display text-xs font-bold tracking-[0.18em] uppercase text-[#EAF0FA]">
                POR QUE ESCOLHER A FIRMA
              </span>
              <span className="w-6 h-[2px] bg-white" aria-hidden="true" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[0.03em] text-white leading-tight mb-4 text-balance">
              Diferenciais de engenharia que protegem seu investimento
            </h2>
            <p className="text-base sm:text-[17px] text-[#EAF0FA] leading-[1.6]">
              Organização de canteiro, controle de qualidade e compromisso com o resultado final em
              cada metro quadrado executado.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {DIFFERENTIALS.map((item, idx) => {
              const Icon = DIFFERENTIAL_ICONS[item.iconKey];
              return (
                <motion.article
                  key={item.number}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: MOTION_TOKENS.distance }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: MOTION_TOKENS.medium,
                    delay: prefersReducedMotion ? 0 : idx * MOTION_TOKENS.stagger,
                    ease: MOTION_TOKENS.easeEntrance,
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                  className="group bg-[#0B2A6B]/55 border border-white/15 card-tech p-6 flex flex-col hover:border-white/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-3 mb-5">
                    {/* Ícones em hexágono branco conforme regra */}
                    <HexagonBadge
                      tone="white"
                      size="md"
                      className="transition-transform duration-200 group-hover:scale-110"
                    >
                      <Icon className="w-6 h-6 text-[#0A3D9E]" aria-hidden="true" />
                    </HexagonBadge>
                    <span className="font-display text-2xl font-bold text-white/40 tabular-nums">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold uppercase tracking-[0.02em] text-white mb-2.5">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#EAF0FA] leading-[1.6]">{item.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== SEÇÃO 6: OBRAS / GALERIA (#obras — Fundo Branco) ==================== */}
      <section id="obras" className="bg-white py-20 lg:py-24">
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
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
          >
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="w-6 h-[2px] bg-[#0A3D9E]" aria-hidden="true" />
                <span className="font-display text-xs font-bold tracking-[0.18em] uppercase text-[#1F5BC4]">
                  OBRAS E PROJETOS
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[0.03em] text-[#0A3D9E] leading-tight">
                Portfólio executado na Bahia
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#5B6475] max-w-md">
              Filtre por especialidade para conferir obras entregues em Salvador, Região
              Metropolitana e polos industriais.
            </p>
          </motion.div>

          {/* Filtros / Abas por categoria */}
          <div
            role="tablist"
            aria-label="Filtrar obras por categoria"
            className="flex flex-wrap gap-2.5 mb-10"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`btn-tech text-xs px-4 py-2.5 border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4] ${
                    isSelected
                      ? 'bg-[#0A3D9E] border-[#0A3D9E] text-white'
                      : 'bg-[#EAF0FA] border-[#D5E0F2] text-[#0A3D9E] hover:border-[#1F5BC4]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Grid de Galeria com Lazy Loading, Zoom-out na entrada e Alt Descritivo */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-16">
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout={!prefersReducedMotion}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: MOTION_TOKENS.distance }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: MOTION_TOKENS.medium,
                  delay: prefersReducedMotion ? 0 : (idx % 3) * MOTION_TOKENS.stagger,
                  ease: MOTION_TOKENS.easeEntrance,
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                className="group bg-white card-tech border border-[#D5E0F2] overflow-hidden flex flex-col justify-between hover:border-[#1F5BC4] hover:shadow-lg transition-[border-color,box-shadow] duration-200"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-[#0B2A6B] overflow-hidden">
                    <motion.div
                      initial={prefersReducedMotion ? false : { scale: 1.07 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.65, ease: MOTION_TOKENS.easeEntrance }}
                      className="w-full h-full"
                    >
                      <SafeImage
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </motion.div>
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(11,42,107,0.08) 40%, rgba(11,42,107,0.75) 100%)',
                      }}
                    />
                    <span className="absolute bottom-3 left-3 bg-[#0A3D9E] text-white font-display text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-[4px]">
                      {project.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#5B6475] mb-2">
                      <span>{project.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.area}</span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#0A3D9E] mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#1E2533] leading-[1.6]">{project.summary}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#EAF0FA] flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#5B6475] tabular-nums">
                    Ano: {project.date}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-[#0A3D9E] hover:text-[#1F5BC4] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BC4] rounded-[4px] py-1"
                  >
                    <span>VER DETALHES</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Faixa de Métricas com Contadores Animados */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-[#EAF0FA] card-tech border border-[#D5E0F2] p-7 sm:p-9">
            {STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 18 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: MOTION_TOKENS.medium,
                  delay: prefersReducedMotion ? 0 : idx * MOTION_TOKENS.stagger,
                  ease: MOTION_TOKENS.easeEntrance,
                }}
                className="text-center sm:text-left"
              >
                <div className="font-display text-4xl sm:text-5xl font-extrabold text-[#0A3D9E] tabular-nums leading-none mb-2">
                  <AnimatedCounter value={stat.value} />
                </div>
                <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#5B6475]">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal de Detalhes Técnicos da Obra */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0B2A6B]/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="bg-white rounded-[8px] max-w-2xl w-full overflow-hidden shadow-2xl border border-[#D5E0F2]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64 bg-[#0B2A6B]">
                <SafeImage
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Fechar detalhes da obra"
                  className="absolute top-4 right-4 w-10 h-10 rounded-[6px] bg-[#0B2A6B]/85 text-white hover:bg-[#1F5BC4] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <span className="font-display text-xs font-bold tracking-[0.16em] uppercase text-[#1F5BC4]">
                  {selectedProject.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A3D9E] mt-1 mb-4"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-sm sm:text-base text-[#1E2533] leading-[1.6] mb-6">
                  {selectedProject.summary}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-[#EAF0FA] rounded-[6px] border border-[#D5E0F2] mb-6 text-xs">
                  <div className="flex items-center gap-2 text-[#1E2533] font-semibold">
                    <MapPin className="w-4 h-4 text-[#0A3D9E] shrink-0" aria-hidden="true" />
                    <span>{selectedProject.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#1E2533] font-semibold">
                    <Ruler className="w-4 h-4 text-[#0A3D9E] shrink-0" aria-hidden="true" />
                    <span>{selectedProject.area}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#1E2533] font-semibold">
                    <Calendar className="w-4 h-4 text-[#0A3D9E] shrink-0" aria-hidden="true" />
                    <span>Entrega {selectedProject.date}</span>
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-5 py-3 font-display text-xs font-semibold uppercase tracking-wider text-[#5B6475] hover:text-[#1E2533] cursor-pointer"
                  >
                    Fechar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const mappedService = mapProjectToService(selectedProject.category);
                      setSelectedProject(null);
                      onRequestProjectQuote(mappedService);
                    }}
                    className="inline-flex items-center gap-2 bg-[#0A3D9E] hover:bg-[#1F5BC4] text-white btn-tech text-xs px-6 py-3 transition-colors cursor-pointer"
                  >
                    <span>ORÇAR PROJETO SEMELHANTE</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
