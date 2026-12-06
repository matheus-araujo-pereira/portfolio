import type { Locale } from "@/context/LanguageContext";

export const PROFILE = {
  name: "Matheus Araujo Pereira",
  shortName: "Matheus Araujo",
  email: "matharaupere@gmail.com",
  whatsappDisplay: "(79) 99998-4882",
  whatsappNumber: "5579999984882",
  githubUrl: "https://github.com/matheus-araujo-pereira",
  linkedinUrl: "https://www.linkedin.com/in/matheus-araujo-pereira",
  freelasUrl: "https://www.99freelas.com.br/user/matheusaraujopereira",
  resumePath: "/curriculo-matheus-araujo-pereira.pdf",
  resumePathPt: "/curriculo-matheus-araujo-pereira-pt.pdf",
  resumePathEn: "/curriculo-matheus-araujo-pereira-en.pdf",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  tags: string[];
  whatsappMessage: string;
}

export type ProjectGroupId = "interactive-demos" | "production-research";

export interface ProjectGroupNote {
  badge: string;
  textBeforeCode: string;
  codeRef: string;
  textAfterCode: string;
}

export interface ProjectGroupMeta {
  id: ProjectGroupId;
  title: string;
  subtitle: string;
  note?: ProjectGroupNote;
}

export interface ProjectItem {
  id: string;
  group: ProjectGroupId;
  category: string;
  badge: string;
  title: string;
  description: string;
  tags: string[];
  link: string;
  linkLabel: string;
  secondaryLink?: string;
  secondaryLinkLabel?: string;
}

export interface StackCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  current?: boolean;
  role: string;
  organization: string;
  location: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  status: string;
}

export interface LanguageItem {
  name: string;
  level: string;
  detail: string;
}

export interface ResumeDownload {
  href: string;
  downloadName: string;
}

export interface PortfolioContent {
  meta: {
    title: string;
    description: string;
  };
  nav: NavItem[];
  resume: ResumeDownload;
  header: {
    cta: string;
    openMenu: string;
    closeMenu: string;
    toggleTheme: string;
  };
  whatsappDefaultMessage: string;
  hero: {
    availability: string;
    headline: string;
    summary: string;
    primaryCta: string;
    secondaryCta: string;
    copyEmailLabel: string;
    copiedLabel: string;
    profileRole: string;
    profileLocation: string;
    profileExperienceTag: string;
    profileHighlights: {
      label: string;
      value: string;
    }[];
  };
  servicesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaLabel: string;
    items: ServiceItem[];
  };
  projectsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    a11y: {
      projectsCountLabel: string;
      showcaseNoteLabel: string;
      technologiesLabel: string;
      opensInNewTab: string;
    };
    groups: ProjectGroupMeta[];
    items: ProjectItem[];
  };
  reviewAndStack: {
    reviewEyebrow: string;
    reviewTitle: string;
    reviewBadge: string;
    quote: string;
    author: string;
    authorRole: string;
    reviewOriginNote: string;
    prototypeCta: string;
    prototypeUrl: string;
    stackEyebrow: string;
    stackTitle: string;
    stackSubtitle: string;
    categories: StackCategory[];
  };
  experienceSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    currentBadge: string;
    items: ExperienceItem[];
    educationTitle: string;
    education: EducationItem[];
    languagesTitle: string;
    languages: LanguageItem[];
  };
  footer: {
    eyebrow: string;
    title: string;
    subtitle: string;
    whatsappCta: string;
    resumeCta: string;
    copyEmailPrompt: string;
    copiedLabel: string;
    copyButton: string;
    openMailClient: string;
    backToTop: string;
    rights: string;
  };
}

export const PORTFOLIO_CONTENT: Record<Locale, PortfolioContent> = {
  pt: {
    meta: {
      title:
        "Matheus Araujo Pereira — Engenheiro de Software Full Stack & UI/UX",
      description:
        "Engenharia de software e produtos digitais sob medida em Aracaju, SE. Java, Spring Boot, Angular, Next.js, bancos relacionais e UI/UX Design.",
    },
    nav: [
      { label: "Serviços", href: "#servicos", id: "servicos" },
      { label: "Projetos", href: "#projetos", id: "projetos" },
      { label: "Trajetória", href: "#trajetoria", id: "trajetoria" },
      { label: "Stack", href: "#stack", id: "stack" },
      { label: "Contato", href: "#contato", id: "contato" },
    ],
    resume: {
      href: "/curriculo-matheus-araujo-pereira-pt.pdf",
      downloadName: "Curriculo-Matheus-Araujo-Pereira-PT.pdf",
    },
    header: {
      cta: "Contato",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
      toggleTheme: "Alternar tema claro e escuro",
    },
    whatsappDefaultMessage:
      "Olá, Matheus! Vi seu site e gostaria de conversar sobre um projeto.",
    hero: {
      availability: "Disponível para projetos e oportunidades",
      headline: "Engenharia de software e produtos digitais sob medida.",
      summary:
        "Sou Matheus Araujo Pereira, Engenheiro de Software Full Stack com atuação desde 2020 em Java, Spring Boot, Angular, Next.js e bancos relacionais — com experiência comprovada na implantação da arrecadação tributária via PIX na SEMFAZ Aracaju, mestrando em Ciência da Computação e graduando em Engenharia de Computação pela UFS.",
      primaryCta: "Solicitar orçamento",
      secondaryCta: "Baixar currículo (PDF)",
      copyEmailLabel: "Copiar e-mail",
      copiedLabel: "Copiado!",
      profileRole: "Engenheiro de Software Java Pleno • Full Stack",
      profileLocation: "Aracaju, SE — Brasil",
      profileExperienceTag: "Java desde 2020",
      profileHighlights: [
        {
          label: "Atuação atual",
          value: "SEMFAZ Aracaju — Engenheiro de Software Java Pleno",
        },
        {
          label: "Stack principal",
          value: "Java, Spring Boot, Angular, Next.js & SQL",
        },
        {
          label: "Formação",
          value: "Mestrado em CC & Eng. de Computação (UFS)",
        },
        {
          label: "Avaliação",
          value: "5,0 ★ em projetos freelance (99Freelas)",
        },
      ],
    },
    servicesSection: {
      eyebrow: "Carta de Serviços",
      title: "Soluções sob medida para o seu projeto",
      subtitle:
        "Do planejamento técnico e design de interface ao deploy em produção, com foco em estabilidade, clareza e resultado.",
      ctaLabel: "Solicitar proposta",
      items: [
        {
          id: "sistemas-web",
          title: "Sistemas Web Full Stack & APIs",
          description:
            "Desenvolvimento de plataformas completas, APIs REST seguras, painéis administrativos, controle de acesso por perfis (RBAC/JWT), relatórios gerenciais e integração com bancos relacionais.",
          deliverables: [
            "Arquitetura backend escalável e regras de negócio complexas",
            "Painéis administrativos modernos e responsivos",
            "Modelagem relacional, otimização SQL e testes automatizados",
          ],
          tags: [
            "Java",
            "Spring Boot",
            "Angular",
            "Next.js",
            "PostgreSQL",
            "Oracle DB",
          ],
          whatsappMessage:
            "Olá, Matheus! Gostaria de solicitar uma proposta para Sistemas Web Full Stack & APIs.",
        },
        {
          id: "sites-landing",
          title: "Sites Institucionais & Landing Pages",
          description:
            "Páginas rápidas, modernas e responsivas para empresas, escritórios, clínicas e especialistas — projetadas com SEO técnico, performance e foco direto em conversão.",
          deliverables: [
            "Layout sob medida pensado para credibilidade e leitura",
            "SEO técnico, metadados sociais (Open Graph) e carregamento rápido",
            "Captação direta via WhatsApp e canais de atendimento",
          ],
          tags: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "SEO Técnico",
            "Alta Conversão",
          ],
          whatsappMessage:
            "Olá, Matheus! Gostaria de solicitar uma proposta para Sites Institucionais & Landing Pages.",
        },
        {
          id: "lojas-plataformas",
          title: "Lojas Virtuais & Plataformas Digitais",
          description:
            "E-commerces e plataformas para produtos físicos ou digitais com checkout integrado (PIX e Cartão), área restrita do cliente, entrega segura de arquivos e gestão autônoma.",
          deliverables: [
            "Checkout integrado com PIX e Cartão de Crédito",
            "Área do cliente com proteção de arquivos digitais",
            "Painel administrativo intuitivo sem depender de código",
          ],
          tags: [
            "Next.js",
            "PostgreSQL",
            "Checkout PIX/Cartão",
            "Storage Privado",
          ],
          whatsappMessage:
            "Olá, Matheus! Gostaria de solicitar uma proposta para Lojas Virtuais & Plataformas Digitais.",
        },
        {
          id: "design-abnt",
          title: "UI/UX Design, Identidade Visual & Diagramação ABNT",
          description:
            "Protótipos navegáveis, bibliotecas de componentes no Figma, identidade visual para marcas e diagramação rigorosa de documentos técnicos e acadêmicos em LaTeX.",
          deliverables: [
            "Design Systems e protótipos navegáveis no Figma",
            "Identidade visual e guia prático de uso da marca",
            "Diagramação técnica e científica nas normas ABNT com abnTeX2",
          ],
          tags: ["Figma", "Design Systems", "Identidade Visual", "LaTeX / abnTeX2"],
          whatsappMessage:
            "Olá, Matheus! Gostaria de solicitar uma proposta para UI/UX Design, Identidade Visual & Diagramação ABNT.",
        },
      ],
    },
    projectsSection: {
      eyebrow: "Portfólio",
      title: "Projetos em destaque",
      subtitle:
        "Aplicações web interativas publicadas na Vercel e entregas consolidadas em produção governamental, pesquisa universitária, consultoria freelance e engenharia documental.",
      a11y: {
        projectsCountLabel: "projetos",
        showcaseNoteLabel: "Nota técnica sobre o modo vitrine",
        technologiesLabel: "Tecnologias utilizadas",
        opensInNewTab: "abre em nova aba",
      },
      groups: [
        {
          id: "interactive-demos",
          title: "Aplicações Web & Cases Interativos",
          subtitle:
            "Quatro projetos publicados na Vercel com demonstração navegável, código aberto no GitHub e suítes de testes automatizados.",
          note: {
            badge: "demo_vitrine",
            textBeforeCode:
              "Operam em modo vitrine autossuficiente na Vercel, sem depender de banco externo ou chaves obrigatórias, mantendo ",
            codeRef: "supabase/schema.sql",
            textAfterCode:
              " documentado em cada repositório como referência de produção.",
          },
        },
        {
          id: "production-research",
          title: "Produção, Pesquisa, UI/UX & Engenharia Documental",
          subtitle:
            "Cases reais entregues em produção governamental, pesquisa clínica universitária, design de produto freelance e diagramação científica.",
        },
      ],
      items: [
        {
          id: "lp-cms-tracker",
          group: "interactive-demos",
          category: "CMS & Conversão • Next.js",
          badge: "Demo • Painel /admin",
          title:
            "LP CMS Tracker — Landing Page Dinâmica com CMS e Rastreamento",
          description:
            "Landing page dinâmica em Next.js, TypeScript e Tailwind CSS com painel /admin para edição sem código de seções, cases, SEO e links dinâmicos de WhatsApp com preservação de UTMs, além de camada configurável para Google Analytics 4, Meta Pixel e dataLayer, validada com Vitest e Playwright.",
          tags: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "GA4 / Meta Pixel",
            "UTMs & dataLayer",
            "Vitest",
            "Playwright",
          ],
          link: "https://lp-cms-tracker.vercel.app/",
          linkLabel: "Abrir demo na Vercel",
          secondaryLink:
            "https://github.com/matheus-araujo-pereira/lp-cms-tracker",
          secondaryLinkLabel: "Código no GitHub",
        },
        {
          id: "prontuario-diario-mvp",
          group: "interactive-demos",
          category: "HealthTech • Mobile-First",
          badge: "Demo • Auditoria & PDF",
          title:
            "Prontuário Diário MVP — Gestão de Residentes, Auditoria e Exportação em PDF",
          description:
            "Aplicação web mobile-first em Next.js 16, TypeScript e Tailwind CSS v4 para registro diário de rotinas assistenciais, contagem de fraldas, ocorrências e rastreabilidade automática por perfil (enfermeiro, cuidador e gestor), com histórico mensal e geração de relatório em PDF via jsPDF, validada com Playwright.",
          tags: [
            "Next.js 16",
            "TypeScript",
            "Tailwind CSS v4",
            "jsPDF",
            "Auditoria por Perfil",
            "Playwright",
          ],
          link: "https://prontuario-diario-mvp.vercel.app/",
          linkLabel: "Abrir demo na Vercel",
          secondaryLink:
            "https://github.com/matheus-araujo-pereira/prontuario-diario-mvp",
          secondaryLinkLabel: "Código no GitHub",
        },
        {
          id: "rag-docs-studio",
          group: "interactive-demos",
          category: "IA Aplicada & RAG • Busca Documental",
          badge: "Demo • Citações & Fallback",
          title:
            "RAG Docs Studio — Assistente com RAG, Citações e Fallback Controlado",
          description:
            "Aplicação em Next.js 16.5, TypeScript e Tailwind CSS v4 para consulta documental baseada em recuperação ranqueada (RAG) com exibição de citações de trechos/chunks, pontuação de confiança, fallback controlado contra alucinações, rate limiting com Retry-After e suporte opcional a OpenAI e Gemini com fallback local, validada com Vitest e Playwright.",
          tags: [
            "Next.js 16.5",
            "TypeScript",
            "Tailwind CSS v4",
            "RAG",
            "OpenAI / Gemini",
            "Vitest",
            "Playwright",
          ],
          link: "https://rag-docs-studio.vercel.app/",
          linkLabel: "Abrir demo na Vercel",
          secondaryLink:
            "https://github.com/matheus-araujo-pereira/rag-docs-studio",
          secondaryLinkLabel: "Código no GitHub",
        },
        {
          id: "checkout-crm-webhook",
          group: "interactive-demos",
          category: "Pagamentos, Webhooks & CRM",
          badge: "Demo • HMAC & Idempotência",
          title:
            "Checkout CRM Webhook — Captura Pré-Checkout, Webhooks Idempotentes e CRM",
          description:
            "Aplicação em Next.js 15, TypeScript estrito e Tailwind CSS para captura pré-checkout com atribuição UTM, processamento seguro de webhooks com assinatura HMAC-SHA256 (crypto.timingSafeEqual) e idempotência por event_id, auditoria/reprocessamento e CRM com segmentação automática e linha do tempo, validada com Vitest e Playwright.",
          tags: [
            "Next.js 15",
            "TypeScript",
            "Tailwind CSS",
            "HMAC-SHA256",
            "Idempotência",
            "Vitest",
            "Playwright",
          ],
          link: "https://checkout-crm-webhook.vercel.app/",
          linkLabel: "Abrir demo na Vercel",
          secondaryLink:
            "https://github.com/matheus-araujo-pereira/checkout-crm-webhook",
          secondaryLinkLabel: "Código no GitHub",
        },
        {
          id: "sigea",
          group: "production-research",
          category: "Pesquisa & Saúde • UFS",
          badge: "100% Cobertura de Testes",
          title:
            "SIGEA — Sistema Inteligente de Gestão de Eventos Adversos (UFS)",
          description:
            "Plataforma educacional e clínica interdisciplinar (DCOMP e Enfermagem/UFS) baseada na metodologia IHI-GTT (6 módulos e 53 gatilhos), classificação NCC MERP, ferramentas de qualidade hospitalar (Ishikawa 6M, PDCA, GUT, SWOT, 5W2H), dashboards epidemiológicos e Quality Gate de 100% de cobertura.",
          tags: [
            "Java 21",
            "Spring Boot 3.3",
            "PostgreSQL 16 (JSONB)",
            "Angular 18+",
            "Tailwind CSS",
            "JWT/RBAC",
          ],
          link: "https://github.com/matheus-araujo-pereira/SIGEA",
          linkLabel: "Ver repositório no GitHub",
        },
        {
          id: "thomas-clay",
          group: "production-research",
          category: "UI/UX & Catálogo Web • Freelance",
          badge: "Avaliação 5,0 ★",
          title: "Thomas Clay — Catálogo Web, Design System & Guia Editorial",
          description:
            "Entrega completa com avaliação 5,0 estrelas: arquitetura de identidade visual, biblioteca de componentes no Figma, protótipo web responsivo com filtros dinâmicos e tabela de medidas, além de Guia Editorial de Uso em 7 pranchas A4.",
          tags: [
            "UI/UX Design",
            "Figma",
            "HTML5/CSS3/JS",
            "Design System",
            "Vercel",
          ],
          link: "https://thomas-clay-design.vercel.app/",
          linkLabel: "Abrir projeto na Vercel",
        },
        {
          id: "semfaz-pix",
          group: "production-research",
          category: "Setor Público • Alta Criticidade",
          badge: "Produção em Larga Escala",
          title:
            "Arrecadação Tributária via PIX & Integrações Governamentais (SEMFAZ Aracaju)",
          description:
            "Participação ativa na engenharia, implantação e sustentação da liquidação financeira instantânea via PIX para a totalidade dos tributos municipais de Aracaju (IPTU, ITBI, ISS, taxas e certidões) e barramentos de integração (REDESIM, GOV.BR, SEFAZ, 1Doc e Correios).",
          tags: [
            "Java",
            "Spring Boot",
            "Oracle DB",
            "Microsserviços",
            "JasperReports",
            "Jenkins",
          ],
          link: "https://www.linkedin.com/in/matheus-araujo-pereira",
          linkLabel: "Ver histórico no LinkedIn",
        },
        {
          id: "diagramacao-latex",
          group: "production-research",
          category: "Engenharia Documental • ABNT",
          badge: "LaTeX / abnTeX2",
          title: "Diagramação Técnica & Científica (ABNT / LaTeX)",
          description:
            "Estruturação de documentação técnica e científica de alta complexidade com geração automatizada de sumários, referências, tabelas, diagramas de Gantt e rigor tipográfico integral nas normas ABNT.",
          tags: [
            "LaTeX",
            "abnTeX2",
            "Normas ABNT",
            "Documentação Técnica",
          ],
          link: "https://github.com/matheus-araujo-pereira/SIGEA/blob/main/projeto_departamental/projeto_departamental.pdf",
          linkLabel: "Abrir PDF no GitHub",
        },
      ],
    },
    reviewAndStack: {
      reviewEyebrow: "Avaliação de Cliente",
      reviewTitle: "O que dizem sobre meu trabalho",
      reviewBadge: "5,0 ★ no 99Freelas",
      quote:
        "Contratei o Matheus para desenhar o site de catálogo da minha marca de vestuário, com briefing detalhado e seis páginas. Ele entregou antes do prazo que eu tinha estabelecido e antecipou o cronograma. Ouviu cada alteração que pedi e aplicou tudo prontamente, demonstrando entendimento perfeito. A comunicação foi clara do começo ao fim, e o Figma veio como pedi: biblioteca de componentes e um guia prático para uso no dia a dia.",
      author: "Márcio R.",
      authorRole: "Fundador, Thomas Clay",
      reviewOriginNote: "Avaliação original verificada no 99Freelas",
      prototypeCta: "Ver protótipo publicado",
      prototypeUrl: "https://thomas-clay-design.vercel.app/",
      stackEyebrow: "Competências Técnicas",
      stackTitle: "Stack tecnológica e ferramentas",
      stackSubtitle:
        "Experiência prática em todo o ciclo de desenvolvimento, de backends financeiros críticos a interfaces web modernas.",
      categories: [
        {
          id: "backend",
          title: "Backend & APIs",
          description:
            "Sistemas corporativos, regras fiscais críticas e serviços assíncronos.",
          items: [
            "Java (8, 11, 17, 21)",
            "Spring Boot (2.x / 3.x)",
            "Spring Data JPA",
            "Spring Security",
            "APIs RESTful",
            "Microsserviços",
            "JasperReports",
          ],
        },
        {
          id: "frontend",
          title: "Frontend & UI/UX",
          description:
            "Aplicações responsivas, design systems e interfaces focadas em conversão.",
          items: [
            "Angular (7+ a 18+)",
            "React",
            "Next.js",
            "TypeScript",
            "JavaScript",
            "Tailwind CSS",
            "HTML5 & CSS3",
            "Figma",
          ],
        },
        {
          id: "databases",
          title: "Bancos de Dados",
          description:
            "Modelagem relacional, indexação, tuning de consultas e documentos JSONB.",
          items: [
            "PostgreSQL",
            "Oracle Database",
            "MySQL",
            "Modelagem Relacional",
            "Tuning SQL",
            "JSONB",
          ],
        },
        {
          id: "quality",
          title: "Qualidade, DevOps & Engenharia",
          description:
            "Testes automatizados, pipelines de entrega contínua e documentação rigorosa.",
          items: [
            "JUnit 4/5",
            "TestNG",
            "JaCoCo",
            "Vitest",
            "Playwright",
            "Jenkins (CI/CD)",
            "Docker",
            "Git & GitHub",
            "Linux (Fedora)",
            "UML",
            "Scrum / Kanban",
            "LaTeX / abnTeX2",
          ],
        },
      ],
    },
    experienceSection: {
      eyebrow: "Trajetória & Formação",
      title: "Experiência profissional e formação acadêmica",
      subtitle:
        "Atuação progressiva em engenharia de software no setor público fazendário, liderança tecnológica e pesquisa acadêmica.",
      currentBadge: "Atual",
      items: [
        {
          id: "semfaz-pleno",
          period: "2026 – Atual",
          current: true,
          role: "Engenheiro de Software Java Pleno",
          organization:
            "Secretaria Municipal da Fazenda de Aracaju (SEMFAZ)",
          location: "Aracaju, SE",
          highlights: [
            "Levantamento técnico e definição de regras de negócio em sistemas arrecadatórios críticos (IPTU e ITBI).",
            "Arquitetura de serviços assíncronos e emissão de demonstrativos fiscais via JasperReports.",
            "Modelagem relacional, diagramas UML, homologação via Jenkins, mentoria técnica de estagiários e cerimônias ágeis.",
          ],
        },
        {
          id: "semfaz-junior",
          period: "2025 – 2026",
          role: "Engenheiro de Software Java Júnior",
          organization:
            "Secretaria Municipal da Fazenda de Aracaju (SEMFAZ)",
          location: "Aracaju, SE",
          highlights: [
            "Implementação de barramentos de integração e suítes de testes para órgãos externos (REDESIM, STM, ITBI, IPTU, SEFAZ, GOV.BR, 1Doc, Asterisk, PAFE, MAPAJU e Correios).",
            "Desenvolvimento full stack em Java, Spring Boot e Angular/TypeScript e treinamento de estagiários efetivados.",
            "Otimização de consultas e estruturas em Oracle DB, PostgreSQL e MySQL.",
          ],
        },
        {
          id: "semfaz-estagio",
          period: "2023 – 2025",
          role: "Estágio em Desenvolvimento de Software Full Stack",
          organization:
            "Secretaria Municipal da Fazenda de Aracaju (SEMFAZ)",
          location: "Aracaju, SE",
          highlights: [
            "Concepção e implantação da liquidação financeira em tempo real via PIX para todos os tributos municipais (IPTU, ITBI, ISS, TLF, certidões e taxas).",
            "Modernização de sistemas legados de atendimento e requerimentos digitais.",
            "Suítes de testes automatizados com TestNG e cobertura de código com JaCoCo.",
          ],
        },
        {
          id: "softeam",
          period: "2022 – 2025",
          role: "Diretor de Tecnologia & Engenheiro de Software",
          organization: "SOFTEAM — Empresa Júnior de Computação (UFS)",
          location: "São Cristóvão, SE",
          highlights: [
            "Liderança da diretoria de tecnologia e capacitação full stack em Java, Spring Boot, PostgreSQL e Angular.",
            "Desenvolvimento de sistemas em Java 17 e portais institucionais, culminando na premiação nacional \"EJ Foguete\" do Movimento Empresa Júnior.",
          ],
        },
      ],
      educationTitle: "Formação Acadêmica",
      education: [
        {
          id: "mestrado-ufs",
          period: "2026 – Atual",
          degree: "Mestrado em Ciência da Computação (M.Sc.)",
          institution: "Universidade Federal de Sergipe (UFS)",
          status: "Em andamento",
        },
        {
          id: "graduacao-ufs",
          period: "2022 – 2027 (Previsão)",
          degree: "Bacharelado em Engenharia de Computação",
          institution: "Universidade Federal de Sergipe (UFS)",
          status: "Em andamento",
        },
      ],
      languagesTitle: "Idiomas",
      languages: [
        {
          name: "Português",
          level: "Nativo",
          detail: "Comunicação técnica, executiva e redação científica ABNT",
        },
        {
          name: "Inglês",
          level: "Intermediário",
          detail: "Wizard — módulos W2, W4 e W6 concluídos; cursando W8",
        },
      ],
    },
    footer: {
      eyebrow: "Contato Direto",
      title: "Vamos conversar sobre seu próximo projeto ou oportunidade?",
      subtitle:
        "Atendo empresas, recrutadores e empreendedores com foco em comunicação clara, arquitetura sólida e entregas no prazo.",
      whatsappCta: "Chamar no WhatsApp",
      resumeCta: "Baixar currículo (PDF)",
      copyEmailPrompt: "E-mail direto",
      copiedLabel: "Copiado!",
      copyButton: "Copiar",
      openMailClient: "Abrir no aplicativo de e-mail",
      backToTop: "Voltar ao topo",
      rights: "Todos os direitos reservados.",
    },
  },
  en: {
    meta: {
      title:
        "Matheus Araujo Pereira — Full Stack Software Engineer & UI/UX",
      description:
        "Software engineering and bespoke digital products based in Aracaju, Brazil. Java, Spring Boot, Angular, Next.js, relational databases, and UI/UX Design.",
    },
    nav: [
      { label: "Services", href: "#servicos", id: "servicos" },
      { label: "Projects", href: "#projetos", id: "projetos" },
      { label: "Experience", href: "#trajetoria", id: "trajetoria" },
      { label: "Stack", href: "#stack", id: "stack" },
      { label: "Contact", href: "#contato", id: "contato" },
    ],
    resume: {
      href: "/curriculo-matheus-araujo-pereira-en.pdf",
      downloadName: "Resume-Matheus-Araujo-Pereira-EN.pdf",
    },
    header: {
      cta: "Contact",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      toggleTheme: "Toggle light and dark theme",
    },
    whatsappDefaultMessage:
      "Hi Matheus! I visited your portfolio and would like to talk about a project.",
    hero: {
      availability: "Available for projects & opportunities",
      headline: "Software engineering and bespoke digital products.",
      summary:
        "I am Matheus Araujo Pereira, a Full Stack Software Engineer working since 2020 with Java, Spring Boot, Angular, Next.js, and relational databases — with proven experience deploying real-time PIX tax collection at SEMFAZ Aracaju, currently pursuing an M.Sc. in Computer Science and a B.Eng. in Computer Engineering at UFS.",
      primaryCta: "Request a quote",
      secondaryCta: "Download resume (PDF)",
      copyEmailLabel: "Copy email",
      copiedLabel: "Copied!",
      profileRole: "Mid-Level Java Software Engineer • Full Stack",
      profileLocation: "Aracaju, SE — Brazil",
      profileExperienceTag: "Java since 2020",
      profileHighlights: [
        {
          label: "Current role",
          value: "SEMFAZ Aracaju — Mid-Level Java Software Engineer",
        },
        {
          label: "Core stack",
          value: "Java, Spring Boot, Angular, Next.js & SQL",
        },
        {
          label: "Education",
          value: "M.Sc. in CS & B.Eng. in Computer Eng. (UFS)",
        },
        {
          label: "Client rating",
          value: "5.0 ★ verified freelance delivery (99Freelas)",
        },
      ],
    },
    servicesSection: {
      eyebrow: "Services",
      title: "Tailored engineering and design solutions",
      subtitle:
        "From technical architecture and interface design to production deployment, focused on reliability, clarity, and business impact.",
      ctaLabel: "Request a proposal",
      items: [
        {
          id: "sistemas-web",
          title: "Full Stack Web Systems & APIs",
          description:
            "End-to-end web platforms, secure REST APIs, administrative dashboards, role-based access control (RBAC/JWT), management reports, and relational database integrations.",
          deliverables: [
            "Scalable backend architecture and complex domain rules",
            "Clean, responsive administrative interfaces",
            "Relational data modeling, SQL tuning, and automated testing",
          ],
          tags: [
            "Java",
            "Spring Boot",
            "Angular",
            "Next.js",
            "PostgreSQL",
            "Oracle DB",
          ],
          whatsappMessage:
            "Hi Matheus! I would like to request a proposal for Full Stack Web Systems & APIs.",
        },
        {
          id: "sites-landing",
          title: "Corporate Websites & Landing Pages",
          description:
            "Fast, modern, responsive websites for companies, offices, clinics, and specialists — built with technical SEO, high performance, and a clear path to conversion.",
          deliverables: [
            "Bespoke layout designed for trust and readability",
            "Technical SEO, Open Graph previews, and fast load times",
            "Direct lead capture via WhatsApp and contact flows",
          ],
          tags: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Technical SEO",
            "High Conversion",
          ],
          whatsappMessage:
            "Hi Matheus! I would like to request a proposal for Corporate Websites & Landing Pages.",
        },
        {
          id: "lojas-plataformas",
          title: "E-Commerce & Digital Platforms",
          description:
            "Online stores and platforms for physical or digital products with integrated checkout (PIX & Card), private customer area, protected file delivery, and self-service admin panel.",
          deliverables: [
            "Integrated PIX and Credit Card checkout flows",
            "Customer area with secure digital file delivery",
            "Intuitive admin panel requiring zero code to manage",
          ],
          tags: [
            "Next.js",
            "PostgreSQL",
            "PIX/Card Checkout",
            "Private Storage",
          ],
          whatsappMessage:
            "Hi Matheus! I would like to request a proposal for E-Commerce & Digital Platforms.",
        },
        {
          id: "design-abnt",
          title: "UI/UX Design, Visual Identity & Technical Typesetting",
          description:
            "Interactive prototypes, Figma component libraries, brand visual identity, and rigorous typesetting of technical and academic documents using LaTeX and ABNT standards.",
          deliverables: [
            "Figma Design Systems and interactive prototypes",
            "Visual identity and practical brand usage guide",
            "Academic and technical typesetting with LaTeX / abnTeX2",
          ],
          tags: ["Figma", "Design Systems", "Visual Identity", "LaTeX / abnTeX2"],
          whatsappMessage:
            "Hi Matheus! I would like to request a proposal for UI/UX Design, Visual Identity & Technical Typesetting.",
        },
      ],
    },
    projectsSection: {
      eyebrow: "Portfolio",
      title: "Featured projects",
      subtitle:
        "Interactive web applications deployed on Vercel alongside real-world work across government finance, university clinical research, freelance product design, and document engineering.",
      a11y: {
        projectsCountLabel: "projects",
        showcaseNoteLabel: "Technical note on showcase mode",
        technologiesLabel: "Technologies used",
        opensInNewTab: "opens in a new tab",
      },
      groups: [
        {
          id: "interactive-demos",
          title: "Interactive Web Applications & Live Cases",
          subtitle:
            "Four projects deployed on Vercel with navigable live demos, open-source GitHub repositories, and automated test suites.",
          note: {
            badge: "demo_vitrine",
            textBeforeCode:
              "All four projects run in self-contained showcase mode on Vercel without external database dependencies or required API keys, while keeping ",
            codeRef: "supabase/schema.sql",
            textAfterCode:
              " documented in each repository as a production reference.",
          },
        },
        {
          id: "production-research",
          title: "Production, Research, UI/UX & Document Engineering",
          subtitle:
            "Proven deliveries across municipal tax systems, university clinical research, freelance product design, and scientific typesetting.",
        },
      ],
      items: [
        {
          id: "lp-cms-tracker",
          group: "interactive-demos",
          category: "CMS & Conversion • Next.js",
          badge: "Live Demo • /admin CMS",
          title:
            "LP CMS Tracker — Dynamic Landing Page with CMS & Tracking",
          description:
            "Dynamic landing page built with Next.js, TypeScript, and Tailwind CSS featuring an /admin panel for no-code editing of sections, cases, SEO, and UTM-preserving WhatsApp links, plus a configurable layer for Google Analytics 4, Meta Pixel, and dataLayer, validated with Vitest and Playwright.",
          tags: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "GA4 / Meta Pixel",
            "UTMs & dataLayer",
            "Vitest",
            "Playwright",
          ],
          link: "https://lp-cms-tracker.vercel.app/",
          linkLabel: "Open demo on Vercel",
          secondaryLink:
            "https://github.com/matheus-araujo-pereira/lp-cms-tracker",
          secondaryLinkLabel: "View code on GitHub",
        },
        {
          id: "prontuario-diario-mvp",
          group: "interactive-demos",
          category: "HealthTech • Mobile-First",
          badge: "Live Demo • Audit & PDF",
          title:
            "Prontuário Diário MVP — Resident Care, Audit Trail & PDF Export",
          description:
            "Mobile-first web application built with Next.js 16, TypeScript, and Tailwind CSS v4 for daily care routines, diaper counts, incidents, and automatic role-based traceability (nurse, caregiver, and manager), featuring monthly history and PDF report generation via jsPDF, validated with Playwright.",
          tags: [
            "Next.js 16",
            "TypeScript",
            "Tailwind CSS v4",
            "jsPDF",
            "Role-Based Audit",
            "Playwright",
          ],
          link: "https://prontuario-diario-mvp.vercel.app/",
          linkLabel: "Open demo on Vercel",
          secondaryLink:
            "https://github.com/matheus-araujo-pereira/prontuario-diario-mvp",
          secondaryLinkLabel: "View code on GitHub",
        },
        {
          id: "rag-docs-studio",
          group: "interactive-demos",
          category: "Applied AI & RAG • Document Search",
          badge: "Live Demo • Citations & Fallback",
          title:
            "RAG Docs Studio — RAG Assistant with Citations & Controlled Fallback",
          description:
            "Built with Next.js 16.5, TypeScript, and Tailwind CSS v4 for document Q&A using ranked retrieval (RAG) with chunk citations, confidence scoring, controlled anti-hallucination fallback, Retry-After rate limiting, and optional OpenAI and Gemini support with local fallback, validated with Vitest and Playwright.",
          tags: [
            "Next.js 16.5",
            "TypeScript",
            "Tailwind CSS v4",
            "RAG",
            "OpenAI / Gemini",
            "Vitest",
            "Playwright",
          ],
          link: "https://rag-docs-studio.vercel.app/",
          linkLabel: "Open demo on Vercel",
          secondaryLink:
            "https://github.com/matheus-araujo-pereira/rag-docs-studio",
          secondaryLinkLabel: "View code on GitHub",
        },
        {
          id: "checkout-crm-webhook",
          group: "interactive-demos",
          category: "Payments, Webhooks & CRM",
          badge: "Live Demo • HMAC & Idempotency",
          title:
            "Checkout CRM Webhook — Pre-Checkout Capture, Idempotent Webhooks & CRM",
          description:
            "Built with Next.js 15, strict TypeScript, and Tailwind CSS for pre-checkout lead capture with UTM attribution, secure webhook processing via HMAC-SHA256 verification (crypto.timingSafeEqual) and event_id idempotency, audit/reprocessing, and CRM with automatic segmentation and timeline, validated with Vitest and Playwright.",
          tags: [
            "Next.js 15",
            "TypeScript",
            "Tailwind CSS",
            "HMAC-SHA256",
            "Idempotency",
            "Vitest",
            "Playwright",
          ],
          link: "https://checkout-crm-webhook.vercel.app/",
          linkLabel: "Open demo on Vercel",
          secondaryLink:
            "https://github.com/matheus-araujo-pereira/checkout-crm-webhook",
          secondaryLinkLabel: "View code on GitHub",
        },
        {
          id: "sigea",
          group: "production-research",
          category: "Research & Healthcare • UFS",
          badge: "100% Test Coverage",
          title:
            "SIGEA — Intelligent Adverse Event Management System (UFS)",
          description:
            "Interdisciplinary clinical and educational platform (Computer Science & Nursing departments at UFS) built on the IHI-GTT methodology (6 modules, 53 triggers), NCC MERP classification, hospital quality tools (Ishikawa 6M, PDCA, GUT, SWOT, 5W2H), epidemiological dashboards, and a 100% test coverage Quality Gate.",
          tags: [
            "Java 21",
            "Spring Boot 3.3",
            "PostgreSQL 16 (JSONB)",
            "Angular 18+",
            "Tailwind CSS",
            "JWT/RBAC",
          ],
          link: "https://github.com/matheus-araujo-pereira/SIGEA",
          linkLabel: "View repository on GitHub",
        },
        {
          id: "thomas-clay",
          group: "production-research",
          category: "UI/UX & Web Catalog • Freelance",
          badge: "5.0 ★ Rating",
          title: "Thomas Clay — Web Catalog, Design System & Brand Guide",
          description:
            "End-to-end delivery rated 5.0 stars: visual identity architecture, modular Figma component library, responsive web prototype with dynamic filters and size chart, plus a 7-sheet A4 Editorial Brand Guide.",
          tags: [
            "UI/UX Design",
            "Figma",
            "HTML5/CSS3/JS",
            "Design System",
            "Vercel",
          ],
          link: "https://thomas-clay-design.vercel.app/",
          linkLabel: "Open live project on Vercel",
        },
        {
          id: "semfaz-pix",
          group: "production-research",
          category: "GovTech • Mission-Critical",
          badge: "Large-Scale Production",
          title:
            "PIX Municipal Tax Collection & Government Integrations (SEMFAZ Aracaju)",
          description:
            "Key contributor to engineering, launching, and maintaining real-time PIX financial settlement across all municipal taxes in Aracaju (IPTU, ITBI, ISS, fees, and certificates), alongside integration buses for REDESIM, GOV.BR, SEFAZ, 1Doc, and Correios.",
          tags: [
            "Java",
            "Spring Boot",
            "Oracle DB",
            "Microservices",
            "JasperReports",
            "Jenkins",
          ],
          link: "https://www.linkedin.com/in/matheus-araujo-pereira",
          linkLabel: "View career details on LinkedIn",
        },
        {
          id: "diagramacao-latex",
          group: "production-research",
          category: "Document Engineering • ABNT",
          badge: "LaTeX / abnTeX2",
          title: "Technical & Scientific Typesetting (ABNT / LaTeX)",
          description:
            "Structured complex technical and academic documentation with automated tables of contents, citations, tables, Gantt charts, and strict typographic compliance with ABNT standards.",
          tags: [
            "LaTeX",
            "abnTeX2",
            "ABNT Standards",
            "Technical Documentation",
          ],
          link: "https://github.com/matheus-araujo-pereira/SIGEA/blob/main/projeto_departamental/projeto_departamental.pdf",
          linkLabel: "Open PDF on GitHub",
        },
      ],
    },
    reviewAndStack: {
      reviewEyebrow: "Client Review",
      reviewTitle: "What clients say",
      reviewBadge: "5.0 ★ on 99Freelas",
      quote:
        "I hired Matheus to design the catalog website for my clothing brand, based on a detailed six-page brief. He delivered ahead of the deadline I had set and stayed ahead of schedule. He listened to every change I requested and applied everything promptly with complete understanding. Communication was clear from start to finish, and the Figma handoff came exactly as requested: a component library and a practical guide for everyday use.",
      author: "Márcio R.",
      authorRole: "Founder, Thomas Clay",
      reviewOriginNote:
        "Translated from the original verified 5.0 ★ review in Portuguese on 99Freelas",
      prototypeCta: "View live prototype",
      prototypeUrl: "https://thomas-clay-design.vercel.app/",
      stackEyebrow: "Technical Skills",
      stackTitle: "Tech stack & engineering tools",
      stackSubtitle:
        "Hands-on experience across the full delivery lifecycle, from mission-critical financial backends to modern web interfaces.",
      categories: [
        {
          id: "backend",
          title: "Backend & APIs",
          description:
            "Enterprise systems, mission-critical tax rules, and asynchronous services.",
          items: [
            "Java (8, 11, 17, 21)",
            "Spring Boot (2.x / 3.x)",
            "Spring Data JPA",
            "Spring Security",
            "RESTful APIs",
            "Microservices",
            "JasperReports",
          ],
        },
        {
          id: "frontend",
          title: "Frontend & UI/UX",
          description:
            "Responsive web apps, design systems, and conversion-focused interfaces.",
          items: [
            "Angular (7+ to 18+)",
            "React",
            "Next.js",
            "TypeScript",
            "JavaScript",
            "Tailwind CSS",
            "HTML5 & CSS3",
            "Figma",
          ],
        },
        {
          id: "databases",
          title: "Databases",
          description:
            "Relational modeling, indexing, SQL query tuning, and JSONB workflows.",
          items: [
            "PostgreSQL",
            "Oracle Database",
            "MySQL",
            "Relational Modeling",
            "SQL Tuning",
            "JSONB",
          ],
        },
        {
          id: "quality",
          title: "Quality, DevOps & Engineering",
          description:
            "Automated testing, CI/CD delivery pipelines, and structured documentation.",
          items: [
            "JUnit 4/5",
            "TestNG",
            "JaCoCo",
            "Vitest",
            "Playwright",
            "Jenkins (CI/CD)",
            "Docker",
            "Git & GitHub",
            "Linux (Fedora)",
            "UML",
            "Scrum / Kanban",
            "LaTeX / abnTeX2",
          ],
        },
      ],
    },
    experienceSection: {
      eyebrow: "Experience & Education",
      title: "Professional journey and academic background",
      subtitle:
        "Steady progression across public-sector financial engineering, technical leadership, and computer science research.",
      currentBadge: "Current",
      items: [
        {
          id: "semfaz-pleno",
          period: "2026 – Present",
          current: true,
          role: "Mid-Level Java Software Engineer",
          organization:
            "Municipal Treasury Department of Aracaju (SEMFAZ)",
          location: "Aracaju, SE",
          highlights: [
            "Technical discovery and business-rule definition for mission-critical municipal tax systems (IPTU and ITBI).",
            "Asynchronous service architecture and tax statement generation using JasperReports.",
            "Relational modeling, UML diagrams, Jenkins staging deployments, intern mentorship, and agile ceremonies.",
          ],
        },
        {
          id: "semfaz-junior",
          period: "2025 – 2026",
          role: "Junior Java Software Engineer",
          organization:
            "Municipal Treasury Department of Aracaju (SEMFAZ)",
          location: "Aracaju, SE",
          highlights: [
            "Built integration buses and test suites for external public agencies (REDESIM, STM, ITBI, IPTU, SEFAZ, GOV.BR, 1Doc, Asterisk, PAFE, MAPAJU, and Correios).",
            "Full stack development with Java, Spring Boot, and Angular/TypeScript, plus technical onboarding of interns later hired full-time.",
            "Query tuning and schema optimization across Oracle DB, PostgreSQL, and MySQL.",
          ],
        },
        {
          id: "semfaz-estagio",
          period: "2023 – 2025",
          role: "Full Stack Software Development Intern",
          organization:
            "Municipal Treasury Department of Aracaju (SEMFAZ)",
          location: "Aracaju, SE",
          highlights: [
            "Designed and launched real-time PIX financial settlement for all municipal taxes (IPTU, ITBI, ISS, TLF, certificates, and fees).",
            "Modernized legacy citizen-service and digital request portals.",
            "Built automated test suites with TestNG and code coverage analysis with JaCoCo.",
          ],
        },
        {
          id: "softeam",
          period: "2022 – 2025",
          role: "Director of Technology & Software Engineer",
          organization: "SOFTEAM — Computer Science Junior Enterprise (UFS)",
          location: "São Cristóvão, SE",
          highlights: [
            "Led the technology board and full stack training programs in Java, Spring Boot, PostgreSQL, and Angular.",
            "Delivered Java 17 applications and institutional portals, earning the national \"EJ Foguete\" award from Brazil's Junior Enterprise Movement.",
          ],
        },
      ],
      educationTitle: "Academic Education",
      education: [
        {
          id: "mestrado-ufs",
          period: "2026 – Present",
          degree: "M.Sc. in Computer Science",
          institution: "Federal University of Sergipe (UFS)",
          status: "In progress",
        },
        {
          id: "graduacao-ufs",
          period: "2022 – 2027 (Expected)",
          degree: "B.Eng. in Computer Engineering",
          institution: "Federal University of Sergipe (UFS)",
          status: "In progress",
        },
      ],
      languagesTitle: "Languages",
      languages: [
        {
          name: "Portuguese",
          level: "Native",
          detail: "Technical, executive, and scientific writing (ABNT)",
        },
        {
          name: "English",
          level: "Intermediate",
          detail: "Wizard — W2, W4, and W6 completed; currently studying W8",
        },
      ],
    },
    footer: {
      eyebrow: "Direct Contact",
      title: "Ready to start your next project or discuss an opportunity?",
      subtitle:
        "I work with companies, recruiters, and founders who value clear communication, solid architecture, and on-time delivery.",
      whatsappCta: "Chat on WhatsApp",
      resumeCta: "Download resume (PDF)",
      copyEmailPrompt: "Direct email",
      copiedLabel: "Copied!",
      copyButton: "Copy",
      openMailClient: "Open in email app",
      backToTop: "Back to top",
      rights: "All rights reserved.",
    },
  },
};
