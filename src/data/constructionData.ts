export type GalleryCategory =
  | 'Todas'
  | 'Construção Civil'
  | 'Reformas'
  | 'Impermeabilização'
  | 'Serralheria & Galpões'
  | 'Combate a Incêndio';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconKey: 'building' | 'wrench' | 'droplets' | 'hammer' | 'warehouse' | 'flame';
  highlights: [string, string];
}

export interface ProblemSolutionItem {
  id: string;
  number: string;
  problemTitle: string;
  problemDetail: string;
  solutionTitle: string;
  solutionDetail: string;
}

export interface DifferentialItem {
  number: string;
  title: string;
  description: string;
  iconKey: 'shield' | 'clock' | 'award' | 'mapPin';
}

export interface GalleryProject {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'Todas'>;
  location: string;
  area: string;
  date: string;
  image: string;
  imageAlt: string;
  summary: string;
}

export interface StatMetric {
  value: string;
  label: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  detail: string;
}

export const CONTACT_INFO = {
  companyName: 'FIRMA ENGENHARIA',
  phoneDisplay: '(71) 99272-7716',
  phoneHref: 'tel:+5571992727716',
  whatsappHref:
    'https://wa.me/5571992727716?text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento.',
  whatsappBase: 'https://wa.me/5571992727716',
  email: 'comercial@firmaengenharia.com.br',
  emailHref: 'mailto:comercial@firmaengenharia.com.br',
  region: 'Salvador e toda a Bahia',
  address: 'Salvador – Bahia | Atendimento em todo o estado',
} as const;

const assetPath = (filename: string) =>
  `${import.meta.env.BASE_URL}src/assets/images/${filename}`;

export const ASSETS = {
  heroSkyline: assetPath('hero_skyline_cranes_1795710376460.jpg'),
  heroEngineer: assetPath('hero_engineer_side_1795710377129.jpg'),
  aboutConcretePour: assetPath('about_trowel_slab_1795710378050.jpg'),
  aboutVerticalWorker: assetPath('about_concrete_chute_1795710377694.jpg'),
  serviceSupervision: assetPath('service_site_supervision_1795710378167.jpg'),
  serviceRenovation: assetPath('service_renovation_interior_1795710378818.jpg'),
  serviceRoofing: assetPath('service_structural_roof_1795710379118.jpg'),
  projectGlassTower: assetPath('project_glass_tower_1795710379449.jpg'),
  quoteArchitect: assetPath('quote_female_engineer_1795710427896.jpg'),
  teamBlueHelmet: assetPath('team_engineer_blue_1795710381749.jpg'),
  calloutNightSite: assetPath('callout_night_site_1795710382781.jpg'),
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'construcao-civil',
    number: '01',
    title: 'Construção Civil',
    iconKey: 'building',
    description:
      'Execução completa de obras comerciais, industriais e residenciais de alto padrão, da fundação ao acabamento com rigor técnico e controle de prazo.',
    highlights: [
      'Acompanhamento técnico de engenharia em todas as etapas',
      'Gestão de materiais, mão de obra e cronograma físico-financeiro',
    ],
  },
  {
    id: 'reformas-adequacoes',
    number: '02',
    title: 'Reformas e Adequações',
    iconKey: 'wrench',
    description:
      'Modernização de escritórios, lojas, condomínios e plantas operacionais com planejamento limpo, reforço estrutural e entrega chave na mão.',
    highlights: [
      'Execução por fases sem interromper a operação do cliente',
      'Adequação normativa, elétrica, hidráulica e acabamentos',
    ],
  },
  {
    id: 'impermeabilizacao',
    number: '03',
    title: 'Impermeabilização',
    iconKey: 'droplets',
    description:
      'Tratamento definitivo de lajes, coberturas, reservatórios e áreas molhadas contra infiltrações, umidade e desgaste estrutural.',
    highlights: [
      'Mantas asfálticas, sistemas acrílicos e cristalizantes técnicos',
      'Testes de estanqueidade com garantia documentada de serviço',
    ],
  },
  {
    id: 'serralheria-estrutural',
    number: '04',
    title: 'Serralheria Estrutural',
    iconKey: 'hammer',
    description:
      'Fabricação e montagem de estruturas metálicas, mezaninos, portões industriais, escadas técnicas, guarda-corpos e gradis sob medida.',
    highlights: [
      'Soldagem qualificada e proteção anticorrosiva para clima litorâneo',
      'Precisão dimensional integrada ao projeto arquitetônico',
    ],
  },
  {
    id: 'galpoes-metalicos',
    number: '05',
    title: 'Galpões Metálicos',
    iconKey: 'warehouse',
    description:
      'Projeto e construção de galpões industriais, centros logísticos e coberturas de grande vão livre com alta durabilidade e rapidez de montagem.',
    highlights: [
      'Fundações, piso industrial nivelado e fechamento metálico completo',
      'Engenharia otimizada para redução de prazo e custo por m²',
    ],
  },
  {
    id: 'combate-a-incendio',
    number: '06',
    title: 'Combate a Incêndio',
    iconKey: 'flame',
    description:
      'Instalação e adequação de redes de hidrantes, sprinklers, alarmes, sinalização de emergência e assessoria completa para aprovação do AVCB.',
    highlights: [
      'Projetos alinhados às exigências do Corpo de Bombeiros da Bahia',
      'Testes de pressão, bombas, central de alarme e laudos técnicos',
    ],
  },
];

export const PROBLEMS_SOLUTIONS: ProblemSolutionItem[] = [
  {
    id: 'ps-1',
    number: '01',
    problemTitle: 'Infiltrações recorrentes em lajes e fachadas',
    problemDetail:
      'Reparos paliativos apenas mascaram fissuras e agravam a corrosão das armaduras ao longo do tempo.',
    solutionTitle: 'Diagnóstico técnico e impermeabilização definitiva',
    solutionDetail:
      'Remoção da camada comprometida, tratamento das juntas estruturais e aplicação do sistema adequado com teste de carga hídrica.',
  },
  {
    id: 'ps-2',
    number: '02',
    problemTitle: 'Obras atrasadas e aditivos inesperados',
    problemDetail:
      'Falta de planejamento prévio gera retrabalho de equipes, desperdício de insumos e estouro de orçamento.',
    solutionTitle: 'Cronograma fechado e transparência contratual',
    solutionDetail:
      'Planilha orçamentária detalhada antes do início, marcos semanais acompanhados por engenheiro e prestação de contas clara.',
  },
  {
    id: 'ps-3',
    number: '03',
    problemTitle: 'Estruturas metálicas sem resistência à maresia',
    problemDetail:
      'Na faixa litorânea da Bahia, aços sem tratamento adequado oxidam rapidamente e comprometem a segurança.',
    solutionTitle: 'Serralheria calculada com proteção anticorrosiva',
    solutionDetail:
      'Dimensionamento estrutural rigoroso, preparação de superfície e pintura industrial de alta resistência para ambientes agressivos.',
  },
  {
    id: 'ps-4',
    number: '04',
    problemTitle: 'Pendências para emissão ou renovação de AVCB',
    problemDetail:
      'Sistemas de combate a incêndio fora de norma impedem o funcionamento regular de empresas e galpões.',
    solutionTitle: 'Adequação completa às normas do CBMBA',
    solutionDetail:
      'Execução de hidrantes, bombas, iluminação e sinalização conforme projeto aprovado até a liberação final da vistoria.',
  },
];

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    number: '01',
    title: 'Engenharia com Responsabilidade Técnica',
    description:
      'Todas as frentes de obra contam com supervisão direta de engenharia, ART registrada e cumprimento rigoroso das normas ABNT.',
    iconKey: 'shield',
  },
  {
    number: '02',
    title: 'Prazo e Orçamento Previsíveis',
    description:
      'Planejamento executivo realista e compras programadas para entregar a obra no prazo acordado, sem surpresas no fechamento.',
    iconKey: 'clock',
  },
  {
    number: '03',
    title: 'Solução Integrada em Um Só Parceiro',
    description:
      'Da alvenaria e impermeabilização à serralheria, galpão metálico e sistema de incêndio, reduzindo conflitos entre fornecedores.',
    iconKey: 'award',
  },
  {
    number: '04',
    title: 'Atuação em Salvador e Toda a Bahia',
    description:
      'Equipes móveis preparadas para atender demandas comerciais, condomínios e indústrias na capital, RMS e interior baiano.',
    iconKey: 'mapPin',
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Todas',
  'Construção Civil',
  'Reformas',
  'Impermeabilização',
  'Serralheria & Galpões',
  'Combate a Incêndio',
];

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: 'obra-impermeabilizacao-salvador',
    title: 'Impermeabilização de Laje Corporativa',
    category: 'Impermeabilização',
    location: 'Salvador – BA',
    area: '2.400 m²',
    date: '2025',
    image: ASSETS.aboutConcretePour,
    imageAlt: 'Impermeabilização de laje em Salvador – Firma Engenharia',
    summary:
      'Regularização de caimento, tratamento de juntas de dilatação e aplicação de sistema impermeabilizante de alto desempenho em cobertura comercial.',
  },
  {
    id: 'obra-galpao-lauro-freitas',
    title: 'Galpão Logístico em Estrutura Metálica',
    category: 'Serralheria & Galpões',
    location: 'Lauro de Freitas – BA',
    area: '4.800 m²',
    date: '2025',
    image: ASSETS.serviceRoofing,
    imageAlt: 'Montagem de estrutura metálica de galpão na Bahia – Firma Engenharia',
    summary:
      'Fabricação e montagem de tesouras metálicas de grande vão, fechamento lateral, cobertura termoacústica e proteção anticorrosiva marítima.',
  },
  {
    id: 'obra-reforma-comercial-caminho-arvores',
    title: 'Reforma e Retrofit Corporativo',
    category: 'Reformas',
    location: 'Caminho das Árvores, Salvador – BA',
    area: '1.350 m²',
    date: '2024',
    image: ASSETS.serviceRenovation,
    imageAlt: 'Reforma comercial com estrutura metálica aparente em Salvador – Firma Engenharia',
    summary:
      'Adequação completa de pavimento corporativo com reforço metálico de mezanino, divisórias acústicas, piso técnico e renovação elétrica.',
  },
  {
    id: 'obra-edificio-empresarial-iguatemi',
    title: 'Construção Civil e Estrutura em Concreto',
    category: 'Construção Civil',
    location: 'Região Metropolitana de Salvador – BA',
    area: '6.200 m²',
    date: '2024',
    image: ASSETS.projectGlassTower,
    imageAlt: 'Edificação comercial executada pela Firma Engenharia em Salvador',
    summary:
      'Execução estrutural em concreto armado, fachada envidraçada de alto desempenho e entrega coordenada de instalações prediais.',
  },
  {
    id: 'obra-incendio-polo-camacari',
    title: 'Sistema de Combate a Incêndio e AVCB',
    category: 'Combate a Incêndio',
    location: 'Polo Industrial de Camaçari – BA',
    area: '3.900 m²',
    date: '2024',
    image: ASSETS.calloutNightSite,
    imageAlt: 'Adequação industrial e sistema de combate a incêndio em Camaçari – Firma Engenharia',
    summary:
      'Implantação de rede de hidrantes, casa de bombas automatizada, central de detecção e aprovação integral junto ao Corpo de Bombeiros.',
  },
  {
    id: 'obra-concretagem-industrial-feira',
    title: 'Piso Industrial e Fundações Pesadas',
    category: 'Construção Civil',
    location: 'Feira de Santana – BA',
    area: '3.100 m²',
    date: '2024',
    image: ASSETS.aboutVerticalWorker,
    imageAlt: 'Concretagem estrutural e piso industrial na Bahia – Firma Engenharia',
    summary:
      'Concretagem técnica com controle tecnológico de fck, armadura dupla e acabamento nivelado para operação de empilhadeiras de alta carga.',
  },
];

export const STATS: StatMetric[] = [
  { value: '180+', label: 'Obras Entregues na Bahia' },
  { value: '98%', label: 'Cumprimento de Prazo' },
  { value: '12+', label: 'Anos de Experiência Técnica' },
  { value: '100%', label: 'Acompanhamento com ART' },
];

export interface TrustSignal {
  label: string;
  sublabel: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  city: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const TRUST_SIGNALS: TrustSignal[] = [
  { label: '+180 Obras Entregues', sublabel: 'Salvador e toda a Bahia' },
  { label: 'ART Registrada CREA-BA', sublabel: 'Responsabilidade técnica' },
  { label: 'Normas ABNT & CBMBA', sublabel: 'Aprovação AVCB garantida' },
  { label: 'Atendimento Direto', sublabel: 'Vistoria agendada na semana' },
];

export const HOW_IT_WORKS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Contato Rápido',
    detail: 'Você envia os detalhes pelo WhatsApp ou formulário em menos de 1 minuto.',
  },
  {
    step: '02',
    title: 'Vistoria Técnica',
    detail: 'Engenheiro vai até o imóvel em Salvador ou região para levantamento preciso.',
  },
  {
    step: '03',
    title: 'Proposta Fechada',
    detail: 'Receba escopo detalhado, materiais especificados e cronograma sem surpresas.',
  },
  {
    step: '04',
    title: 'Execução e Garantia',
    detail: 'Obra supervisionada com ART, limpeza de canteiro e entrega documentada.',
  },
];

/* Nota: Depoimentos demonstrativos do segmento na Bahia — substitua por nomes reais de clientes quando desejar. */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'dep-1',
    name: 'Marcelo Barreto',
    role: 'Síndico Profissional',
    company: 'Condomínio Empresarial Pituba',
    city: 'Salvador – BA',
    quote:
      'Tínhamos infiltrações antigas na laje de cobertura que nenhuma equipe resolvia em definitivo. A Firma Engenharia fez o diagnóstico técnico, aplicou a manta correta e entregou antes do prazo.',
    rating: 5,
  },
  {
    id: 'dep-2',
    name: 'Fernanda Queiroz',
    role: 'Gerente de Operações',
    company: 'Bahia Logística & Armazenagem',
    city: 'Lauro de Freitas – BA',
    quote:
      'Contratamos a montagem do galpão metálico e a adequação completa de combate a incêndio para o AVCB. Organização impecável de canteiro e documentação aprovada de primeira.',
    rating: 5,
  },
  {
    id: 'dep-3',
    name: 'André Vasconcelos',
    role: 'Diretor Administrativo',
    company: 'Grupo Saúde Integrada',
    city: 'Feira de Santana – BA',
    quote:
      'Fizemos a reforma corporativa da nossa clínica sem paralisar os atendimentos. O cronograma fechado e a transparência no orçamento fizeram toda a diferença.',
    rating: 5,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'A Firma Engenharia atende apenas Salvador ou também o interior da Bahia?',
    answer:
      'Atendemos Salvador, toda a Região Metropolitana (Lauro de Freitas, Camaçari, Simões Filho, Candeias) e também executamos obras comerciais, galpões e adequações no interior da Bahia mediante agendamento técnico.',
  },
  {
    id: 'faq-2',
    question: 'As obras e serviços contam com ART e acompanhamento de engenheiro?',
    answer:
      'Sim. Todas as frentes de construção civil, reforço estrutural, serralheria pesada, galpões metálicos e sistemas de combate a incêndio possuem responsabilidade técnica de engenheiro habilitado e emissão de ART junto ao CREA-BA.',
  },
  {
    id: 'faq-3',
    question: 'Quanto tempo leva para receber o orçamento após a vistoria?',
    answer:
      'Após a visita técnica em campo, entregamos a proposta detalhada com memorial descritivo de materiais e cronograma físico em até 48 horas úteis para reformas e impermeabilizações, ou conforme a complexidade de projetos industriais.',
  },
  {
    id: 'faq-4',
    question: 'Vocês também realizam todo o processo para aprovação do AVCB nos Bombeiros?',
    answer:
      'Sim. Executamos a adequação física completa (hidrantes, bombas, iluminação de emergência, alarmes e sinalização) alinhada às exigências do Corpo de Bombeiros da Bahia até a vistoria de liberação.',
  },
  {
    id: 'faq-5',
    question: 'Como funciona o pagamento para empresas, indústrias e condomínios?',
    answer:
      'Trabalhamos com cronograma de medições por etapa concluída, faturamento com nota fiscal de engenharia e condições planejadas para pessoas jurídicas, condomínios e clientes particulares.',
  },
];

export const BEFORE_AFTER_DATA = {
  eyebrow: 'COMPARATIVO TÉCNICO DE EXECUÇÃO',
  title: 'Do desgaste estrutural à entrega com garantia',
  subtitle:
    'Arraste o controle central para comparar a recuperação técnica de uma laje e área estrutural antes e depois da intervenção da Firma Engenharia.',
  beforeLabel: 'Antes: Laje com desgaste e risco de infiltração',
  afterLabel: 'Depois: Regularização, impermeabilização e acabamento',
  beforeImage: ASSETS.aboutVerticalWorker,
  afterImage: ASSETS.aboutConcretePour,
  beforeAlt: 'Estrutura em fase bruta e intervenção técnica antes do acabamento – Firma Engenharia',
  afterAlt: 'Superfície regularizada e impermeabilizada com acabamento técnico – Firma Engenharia',
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Vistoria Técnica e Levantamento em Campo',
    detail:
      'Nossa equipe avalia o local em Salvador ou no interior da Bahia, identifica patologias ou interferências e define a melhor solução técnica.',
  },
  {
    step: '02',
    title: 'Orçamento Detalhado e Cronograma Fechado',
    detail:
      'Apresentamos escopo completo por etapa, especificação de materiais e prazos reais para contratação transparente.',
  },
  {
    step: '03',
    title: 'Execução Supervisionada e Entrega Garantida',
    detail:
      'Obra conduzida por equipe própria e supervisão de engenharia até a conferência final e emissão da documentação técnica.',
  },
];
