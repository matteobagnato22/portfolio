import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { ContactLink, Experience, NavItem, Project, SkillBar, Stat } from './types';

export type Lang = 'en' | 'it';

type Dict = {
  siteText: {
    navLogo: string;
    footerCopyright: string;
    footerLocation: string;
  };
  heroText: {
    roleChip: string;
    firstName: string;
    lastName: string;
    ctaProjects: string;
    ctaContact: string;
    scrollLabel: string;
  };
  aboutSectionText: {
    label: string;
    title: string;
    paragraphs: string[];
  };
  skillBars: SkillBar[];
  skillsSectionText: {
    label: string;
    title: string;
    proficiencyTitle: string;
    quote: string;
    architectureTitle: string;
    devopsTitle: string;
    testingTitle: string;
  };
  projectsSectionText: {
    label: string;
    title: string;
    openProjectAriaLabel: string;
    ctaTry: string;
  };
  experienceSectionText: {
    label: string;
    title: string;
    timelineLabel: string;
    activeBadge: string;
  };
  contactSectionText: {
    label: string;
    title: string;
    subtitle: string;
  };
  navItems: NavItem[];
  typewriterPhrases: string[];
  tickerItems: string[];
  stats: Stat[];
  architectureItems: string[];
  devopsTools: string[];
  testingTools: string[];
  marqueePrimary: string[];
  marqueeSecondary: string[];
  projects: Project[];
  experiences: Experience[];
  contactLinks: ContactLink[];
  financeflow: {
    topbarBack: string;
    productLabel: string;
    eyebrowProduct: string;
    heroLine1: string;
    heroLine2: string;
    heroLead: string;
    ctaExplore: string;
    ctaArchitecture: string;
    visionEyebrow: string;
    visionTitleLine1: string;
    visionTitleLine2: string;
    visionParas: string[];
    featuresEyebrow: string;
    featuresTitle: string;
    featuresLead: string;
    platformFeatures: { index: string; title: string; description: string }[];
    techEyebrow: string;
    techTitle: string;
    architectureItems: { label: string; value: string; description: string }[];
    audienceEyebrow: string;
    audienceTitle: string;
    audiences: { title: string; description: string }[];
    philosophyEyebrow: string;
    philosophyQuote: string;
    philosophyParas: string[];
    ctaSectionEyebrow: string;
    ctaTitleLine1: string;
    ctaTitleLine2: string;
    ctaBack: string;
    ctaTryProduct: string;
    altDashboard: string;
    altTransactions: string;
    altReport: string;
  };
};

const sharedTickerItems = [
  "<span class='c'>@RestController</span> <span class='k'>public class</span> <span class='n'>UserController</span>",
  "<span class='k'>const</span> <span class='n'>useStore</span> = <span class='c'>create&lt;T&gt;</span>((set) =&gt; ({ ... }))",
  "<span class='c'>@Service</span> <span class='k'>public class</span> <span class='n'>OrderService</span> <span class='k'>implements</span> <span class='n'>IOrderService</span>",
  "<span class='k'>type</span> <span class='n'>ApiResponse&lt;T&gt;</span> = { data: T; status: <span class='s'>'ok'</span> | <span class='s'>'error'</span> }",
  "<span class='k'>SELECT</span> u.*, o.<span class='n'>total</span> <span class='k'>FROM</span> users u <span class='k'>JOIN</span> orders o <span class='k'>ON</span> u.id = o.user_id",
  "<span class='k'>docker</span> compose up <span class='c'>--build -d</span>",
  "<span class='c'>@KafkaListener</span>(topics = <span class='s'>\"order-events\"</span>)",
  "<span class='k'>git</span> commit -m <span class='s'>\"feat: implement CQRS pattern for orders\"</span>",
  "<span class='c'>@Test</span> <span class='n'>givenValidUser_whenCreate_thenReturnCreated</span>()",
];

const sharedDevopsTools = ['Docker', 'Docker Compose', 'GitLab CI / Jenkins', 'Nginx'];
const sharedTestingTools = ['JUnit 5', 'Mockito'];
const sharedMarqueePrimary = ['Java 17', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'Git'];
const sharedMarqueeSecondary = [
  'Spring Security',
  'Camunda',
  'SQL Avanzato',
  'Kafka',
  'Node.js',
  'Vite',
  'Tailwind CSS',
  'JUnit 5',
];

const it: Dict = {
  siteText: {
    navLogo: 'matteobagnato.dev',
    footerCopyright: '© 2026 Matteo Bagnato · Fatto a mano a botte di caffè',
    footerLocation: 'Roma, IT',
  },
  heroText: {
    roleChip: 'Fullstack Developer',
    firstName: 'Matteo',
    lastName: 'Bagnato',
    ctaProjects: 'Guarda cosa ho fatto',
    ctaContact: 'Scrivimi ↗︎',
    scrollLabel: 'scroll',
  },
  aboutSectionText: {
    label: 'Chi sono',
    title: 'Sviluppo software.\nSenza complicarlo.',
    paragraphs: [
      'Sono uno sviluppatore software, principalmente backend con <strong>Java & Spring Boot</strong>, ma lavoro anche lato frontend con <strong>React + TypeScript</strong> quando serve.',
      'Nel lavoro quotidiano sto su applicazioni enterprise, spesso già esistenti. Questo significa leggere codice scritto da altri, capirlo velocemente e sistemarlo: performance, bug, integrazioni, quello che serve per farlo funzionare meglio.',
      "Mi interessa capire cosa c'è <i> under the hood</i>: dalle query SQL ai flussi applicativi. Negli ultimi anni ho lavorato su integrazioni con la PA, ottimizzazioni e delivery, dove se qualcosa si rompe lo vedi subito.",
      'Fuori dal lavoro sviluppo progetti personali per sperimentare nuove soluzioni e strumenti.',
    ],
  },
  skillBars: [
    { label: 'Java / Spring', value: 93, tone: 'orange' },
    { label: 'React / TS', value: 90, tone: 'blue' },
    { label: 'PostgreSQL', value: 82, tone: 'green' },
    { label: 'Docker / K8s', value: 75, tone: 'blue' },
  ],
  skillsSectionText: {
    label: 'Stack tecnico',
    title: 'Cosa so usare',
    proficiencyTitle: 'Proficiency',
    quote:
      '"Scrivo codice per chi dovrà leggerlo, non solo per la macchina. Se tra sei mesi ci rimetto mano e non capisco nulla, ho fallito io, non il computer."',
    architectureTitle: 'Architetture',
    devopsTitle: 'DevOps & Tools',
    testingTitle: 'Testing',
  },
  projectsSectionText: {
    label: 'Portfolio',
    title: 'Progetti personali',
    openProjectAriaLabel: 'Apri',
    ctaTry: 'Esplora',
  },
  experienceSectionText: {
    label: 'Carriera',
    title: 'Sistemi su cui ho lavorato',
    timelineLabel: 'TIMELINE',
    activeBadge: '● in corso',
  },
  contactSectionText: {
    label: 'Contatti',
    title: 'Hai un progetto?\nParliamone.',
    subtitle: 'Niente form noiosi. Scrivimi direttamente, di solito rispondo entro 24h.',
  },
  navItems: [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Stack' },
    { href: '#projects', label: 'Progetti' },
    { href: '#experience', label: 'Carriera' },
    { href: '#contact', label: 'Contatti' },
  ],
  typewriterPhrases: [
    'Java Backend Developer.',
    'Spring Boot Developer.',
    'React TypeScript Developer.',
    'Risolvo problemi.',
  ],
  tickerItems: sharedTickerItems,
  stats: [
    { value: '3', sup: '+', label: 'Anni di esperienza' },
    { value: '6', sup: '+', label: 'Progetti sviluppati' },
    { value: '0', sup: '', label: 'Bug in prod*' },
  ],
  architectureItems: [
    'Monolitico',
    'Architettura a Microservizi',
    'BPM / Workflow (Camunda)',
    'RESTful API',
    'Integrazioni con sistemi esterni',
  ],
  devopsTools: sharedDevopsTools,
  testingTools: sharedTestingTools,
  marqueePrimary: sharedMarqueePrimary,
  marqueeSecondary: sharedMarqueeSecondary,
  projects: [
    {
      id: '01',
      title: 'FinanceFlow',
      kind: 'Fullstack',
      description: 'Gestionale per monitorare e tracciare le spese quotidiane.',
      tech: ['Java 17', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
      href: '/financeflow',
      commits: [
        { hash: 'a1f2c8e', tag: 'v1.2', message: 'feat: report mensile con export PDF' },
        { hash: '7d34b91', message: 'perf: query aggregate con index su date_idx' },
        { hash: 'c92ee04', message: 'fix: timezone su transazioni pre-mezzanotte' },
        { hash: 'b1e7a32', tag: 'v1.0', message: 'init: API REST + dashboard React' },
      ],
    },
    {
      id: '02',
      title: 'LeaveManager',
      kind: 'Fullstack',
      description: "Applicativo di gestione per ferie e permessi. Tutto a colpo d'occhio.",
      tech: ['NodeJS', 'React', 'TypeScript', 'PostgreSQL'],
      href: 'https://leavemanager.matteobagnato.dev/',
      commits: [
        { hash: '4e8d2a1', tag: 'live', message: 'feat: calendario condiviso team' },
        { hash: 'f0bc619', message: 'feat: notifiche email su approvazione' },
        { hash: '2a91c4d', message: 'refactor: state management con zustand' },
        { hash: '9b1e08f', message: 'init: schema DB + auth JWT' },
      ],
    },
    {
      id: '03',
      title: 'Ticketing System',
      kind: 'Fullstack',
      description: 'Un sistema di ticketing. doppia faccia: utente e dashboard admin.',
      tech: ['Java', 'Spring Boot', 'Spring Security', 'React', 'TypeScript', 'PostgreSQL'],
      href: '#',
      commits: [
        { hash: '6f3a8d2', tag: 'WIP', message: 'feat: priorità + SLA tracking' },
        { hash: 'e4c19b7', message: 'feat: dashboard admin con filtri avanzati' },
        { hash: '8d2a05c', message: 'feat: ruoli + permessi via Spring Security' },
        { hash: '1b9e7f4', message: 'init: backend Spring Boot + frontend React' },
      ],
    },
  ],
  experiences: [
    {
      period: '2023 - Oggi',
      role: 'Software Developer',
      company: 'Dedagroup · Roma (Ibrido)',
      description:
        'Lavoro su applicazioni enterprise per la Pubblica Amministrazione, principalmente lato backend con Java/Spring Boot.\n\n' +
        'Mi occupo di evolutive, integrazioni con servizi esterni, e ottimizzazione di query SQL anche su flussi Camunda. Una buona parte del lavoro è su codice già esistente: capire come funziona, sistemarlo e migliorarlo senza rompere nulla.\n\n' +
        'Seguo tutto il ciclo: sviluppo, test, rilascio su ambienti containerizzati e supporto post-deploy. Spesso lavorando direttamente su ambienti reali, dove stabilità e performance non sono opzionali.',
      tech: ['Java 17', 'Spring Boot', 'React TS', 'Docker', 'SQL', 'Camunda', 'PostgreSQL', 'REST API'],
      active: true,
    },
  ],
  contactLinks: [
    { label: 'Email', href: 'mailto:contact@matteobagnato.dev' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/matteo-bagnato/', external: true },
    { label: 'GitHub', href: 'https://github.com/matteobagnato22', external: true },
  ],
  financeflow: {
    topbarBack: '← Torna al portfolio',
    productLabel: 'Prodotto · 2023',
    eyebrowProduct: 'Finance Flow',
    heroLine1: 'Finance',
    heroLine2: 'Flow.',
    heroLead:
      'Una piattaforma per trasformare la gestione finanziaria in un sistema leggibile, strutturato e orientato alle decisioni.',
    ctaExplore: 'Esplora la piattaforma',
    ctaArchitecture: 'Architettura',
    visionEyebrow: 'Visione',
    visionTitleLine1: 'Dati chiari.',
    visionTitleLine2: 'Decisioni migliori.',
    visionParas: [
      'Molti strumenti permettono di registrare entrate e uscite, ma pochi riescono a raccontare con precisione come cambia il comportamento finanziario nel tempo.',
      'FinanceFlow è progettato attorno ai dati: transazioni, categorie, calendario e report collaborano per creare un ambiente operativo leggibile, ordinato e utile anche nella pianificazione futura.',
      "L'obiettivo non è solo registrare, ma anche capire. E capire significa poter decidere meglio.",
    ],
    featuresEyebrow: 'Funzionalità',
    featuresTitle: 'Cosa puoi fare con FinanceFlow',
    featuresLead:
      'Ogni area del prodotto è pensata per rendere più semplice il controllo delle operazioni, la lettura dei movimenti e la comprensione dei dati nel tempo.',
    platformFeatures: [
      {
        index: '01',
        title: 'Controllo delle spese',
        description:
          'Monitora ogni transazione e organizza le spese per categoria. Comprendi immediatamente dove va il denaro, mese dopo mese.',
      },
      {
        index: '02',
        title: 'Calendario finanziario',
        description:
          'Visualizza scadenze, addebiti ricorrenti e movimenti futuri. Anticipa le uscite e pianifica con più lucidità.',
      },
      {
        index: '03',
        title: 'Analisi dei dati',
        description:
          'Dashboard e report per individuare pattern di spesa, trend mensili e distribuzione delle categorie nel tempo.',
      },
      {
        index: '04',
        title: 'Gestione categorie',
        description:
          'Sistema flessibile per organizzare le operazioni e mantenere una struttura coerente dei dati finanziari.',
      },
    ],
    techEyebrow: 'Tecnologia',
    techTitle: 'Architettura della piattaforma',
    architectureItems: [
      {
        label: 'Backend',
        value: 'Java · Spring Boot',
        description: 'API REST per stabilità e gestione robusta dei dati.',
      },
      {
        label: 'Frontend',
        value: 'React',
        description: 'Interfaccia progettata per lettura immediata dei dati.',
      },
      {
        label: 'Database',
        value: 'Relazionale',
        description: 'Struttura ottimizzata per analisi temporali e insight.',
      },
      {
        label: 'Infrastruttura',
        value: 'Docker',
        description: 'Ambienti isolati e deploy rapidi e ripetibili.',
      },
    ],
    audienceEyebrow: 'Destinatari',
    audienceTitle: 'Per chi è FinanceFlow',
    audiences: [
      {
        title: 'Utenti avanzati',
        description:
          'Chi vuole analizzare il proprio comportamento finanziario nel tempo e prendere decisioni basate sui dati.',
      },
      {
        title: 'Piccoli team',
        description:
          'Organizzazioni che necessitano di una visione chiara e condivisa delle finanze operative.',
      },
    ],
    philosophyEyebrow: 'Filosofia',
    philosophyQuote: '"Le decisioni finanziarie migliori nascono da dati chiari."',
    philosophyParas: [
      'FinanceFlow non è progettato soltanto per registrare spese, ma per trasformare i dati economici in informazioni utili e azionabili.',
      "L'obiettivo è rendere immediatamente leggibili i pattern che influenzano la gestione del denaro, e farlo con un'interfaccia che <strong>non richiede formazione</strong>.",
    ],
    ctaSectionEyebrow: 'Inizia',
    ctaTitleLine1: 'Prendi il controllo',
    ctaTitleLine2: 'delle tue finanze.',
    ctaBack: 'Torna ai progetti',
    ctaTryProduct: 'Prova il prodotto',
    altDashboard: 'Dashboard',
    altTransactions: 'Transazioni',
    altReport: 'Report',
  },
};

const en: Dict = {
  siteText: {
    navLogo: 'matteobagnato.dev',
    footerCopyright: '© 2026 Matteo Bagnato · Handcrafted and fueled by caffeine',
    footerLocation: 'Rome, IT',
  },
  heroText: {
    roleChip: 'Fullstack Developer',
    firstName: 'Matteo',
    lastName: 'Bagnato',
    ctaProjects: 'See what I’ve built',
    ctaContact: 'Get in touch ↗︎',
    scrollLabel: 'scroll',
  },
  aboutSectionText: {
    label: 'About',
    title: 'Building software.\nWithout overengineering it.',
    paragraphs: [
      'I’m a software developer, primarily focused on backend engineering with <strong>Java & Spring Boot</strong>, while also working on frontend applications with <strong>React + TypeScript</strong> when needed.',
      'Most of my daily work revolves around enterprise applications, often existing and already in production. That means reading other people’s code, understanding it quickly, and improving it: performance, bugs, integrations — whatever is needed to make the system more reliable.',
      'I like understanding what happens <i>under the hood</i>: from SQL queries to application workflows. Over the years I’ve worked on integrations with public administration systems, optimization tasks, and delivery processes, where if something breaks, you notice immediately.',
      'Outside of work, I build personal projects to experiment with new ideas, tools, and architectures.',
    ],
  },
  skillBars: [
    { label: 'Java / Spring', value: 93, tone: 'orange' },
    { label: 'React / TS', value: 90, tone: 'blue' },
    { label: 'PostgreSQL', value: 82, tone: 'green' },
    { label: 'Docker / K8s', value: 75, tone: 'blue' },
  ],
  skillsSectionText: {
    label: 'Tech Stack',
    title: 'What I work with',
    proficiencyTitle: 'Proficiency',
    quote:
        '"I write code for the people who will maintain it, not just for the machine executing it. If I revisit it six months later and can’t understand it anymore, then I failed — not the computer."',
    architectureTitle: 'Architectures',
    devopsTitle: 'DevOps & Tooling',
    testingTitle: 'Testing',
  },
  projectsSectionText: {
    label: 'Portfolio',
    title: 'Personal Projects',
    openProjectAriaLabel: 'Open',
    ctaTry: 'Explore',
  },
  experienceSectionText: {
    label: 'Experience',
    title: 'Real-world Systems',
    timelineLabel: 'TIMELINE',
    activeBadge: '● ongoing',
  },
  contactSectionText: {
    label: 'Contact',
    title: 'Have a project?\nLet’s talk.',
    subtitle: 'No bloated contact forms. Just send me a message — I usually reply within 24 hours.',
  },
  navItems: [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Stack' },
    { href: '#projects', label: 'Projects' },
    { href: '#experience', label: 'Experience' },
    { href: '#contact', label: 'Contact' },
  ],
  typewriterPhrases: [
    'Java Backend Developer.',
    'Spring Boot Developer.',
    'React TypeScript Developer.',
    'I solve problems.',
  ],
  tickerItems: sharedTickerItems,
  stats: [
    { value: '3', sup: '+', label: 'Years of experience' },
    { value: '6', sup: '+', label: 'Projects delivered' },
    { value: '0', sup: '', label: 'Production bugs*' },
  ],
  architectureItems: [
    'Monolithic Architecture',
    'Microservices Architecture',
    'BPM / Workflow (Camunda)',
    'RESTful APIs',
    'Third-party System Integrations',
  ],
  devopsTools: sharedDevopsTools,
  testingTools: sharedTestingTools,
  marqueePrimary: sharedMarqueePrimary,
  marqueeSecondary: sharedMarqueeSecondary,
  projects: [
    {
      id: '01',
      title: 'FinanceFlow',
      kind: 'Fullstack',
      description: 'Financial management platform for tracking and monitoring daily expenses.',
      tech: ['Java 17', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
      href: '/financeflow',
      commits: [
        { hash: 'a1f2c8e', tag: 'v1.2', message: 'feat: monthly reporting with PDF export' },
        { hash: '7d34b91', message: 'perf: optimized aggregate queries with date indexes' },
        { hash: 'c92ee04', message: 'fix: timezone handling for pre-midnight transactions' },
        { hash: 'b1e7a32', tag: 'v1.0', message: 'init: REST API + React dashboard' },
      ],
    },
    {
      id: '02',
      title: 'LeaveManager',
      kind: 'Fullstack',
      description: 'Leave and time-off management platform. Everything at a glance.',
      tech: ['NodeJS', 'React', 'TypeScript', 'PostgreSQL'],
      href: 'https://leavemanager.matteobagnato.dev/',
      commits: [
        { hash: '4e8d2a1', tag: 'live', message: 'feat: shared team calendar' },
        { hash: 'f0bc619', message: 'feat: approval email notifications' },
        { hash: '2a91c4d', message: 'refactor: migrated state management to Zustand' },
        { hash: '9b1e08f', message: 'init: DB schema + JWT auth' },
      ],
    },
    {
      id: '03',
      title: 'Ticketing System',
      kind: 'Fullstack',
      description: 'A ticketing platform with both user-facing and admin-side workflows.',
      tech: ['Java', 'Spring Boot', 'Spring Security', 'React', 'TypeScript', 'PostgreSQL'],
      href: '#',
      commits: [
        { hash: '6f3a8d2', tag: 'WIP', message: 'feat: priority management + SLA tracking' },
        { hash: 'e4c19b7', message: 'feat: admin dashboard with advanced filters' },
        { hash: '8d2a05c', message: 'feat: role-based permissions via Spring Security' },
        { hash: '1b9e7f4', message: 'init: Spring Boot backend + React frontend' },
      ],
    },
  ],
  experiences: [
    {
      period: '2023 - Present',
      role: 'Software Developer',
      company: 'Dedagroup · Rome (Hybrid)',
      description:
          'I work on enterprise applications for the Italian Public Administration, mainly focused on backend development with Java and Spring Boot.\n\n' +
          'My work includes feature development, third-party integrations, and SQL query optimization, often within Camunda-based workflow systems. A large part of the job involves existing codebases: understanding how they work, improving them safely, and making changes without breaking production flows.\n\n' +
          'I’m involved throughout the entire lifecycle: development, testing, deployments on containerized environments, and post-release support. Most of the time this happens directly on real systems, where reliability and performance are not optional.',
      tech: ['Java 17', 'Spring Boot', 'React TS', 'Docker', 'SQL', 'Camunda', 'PostgreSQL', 'REST API'],
      active: true,
    },
  ],
  contactLinks: [
    { label: 'Email', href: 'mailto:contact@matteobagnato.dev' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/matteo-bagnato/', external: true },
    { label: 'GitHub', href: 'https://github.com/matteobagnato22', external: true },
  ],
  financeflow: {
    topbarBack: '← Back to portfolio',
    productLabel: 'Product · 2023',
    eyebrowProduct: 'Finance Flow',
    heroLine1: 'Finance',
    heroLine2: 'Flow.',
    heroLead:
      'A platform that turns financial management into a readable, structured, decision-oriented system.',
    ctaExplore: 'Explore the platform',
    ctaArchitecture: 'Architecture',
    visionEyebrow: 'Vision',
    visionTitleLine1: 'Clear data.',
    visionTitleLine2: 'Better decisions.',
    visionParas: [
      'Many tools let you record income and expenses, but few accurately tell you how your financial behavior changes over time.',
      'FinanceFlow is built around the data: transactions, categories, calendar, and reports work together to create a readable, ordered operating environment that supports planning ahead.',
      "The goal isn't just to record — it's to understand. And understanding means making better decisions.",
    ],
    featuresEyebrow: 'Features',
    featuresTitle: 'What you can do with FinanceFlow',
    featuresLead:
      'Every area of the product is designed to simplify operational control, transaction reading, and understanding data over time.',
    platformFeatures: [
      {
        index: '01',
        title: 'Spending control',
        description:
          'Track every transaction and organize spending by category. Understand instantly where your money goes, month after month.',
      },
      {
        index: '02',
        title: 'Financial calendar',
        description:
          'View deadlines, recurring charges, and upcoming activity. Anticipate outflows and plan with greater clarity.',
      },
      {
        index: '03',
        title: 'Data analysis',
        description:
          'Dashboards and reports to spot spending patterns, monthly trends, and category distribution over time.',
      },
      {
        index: '04',
        title: 'Category management',
        description:
          'Flexible system to organize entries and keep the financial data structure consistent.',
      },
    ],
    techEyebrow: 'Technology',
    techTitle: 'Platform architecture',
    architectureItems: [
      {
        label: 'Backend',
        value: 'Java · Spring Boot',
        description: 'REST APIs for stability and robust data handling.',
      },
      {
        label: 'Frontend',
        value: 'React',
        description: 'Interface designed for instant data readability.',
      },
      {
        label: 'Database',
        value: 'Relational',
        description: 'Structure optimized for time-based analysis and insights.',
      },
      {
        label: 'Infrastructure',
        value: 'Docker',
        description: 'Isolated environments and fast, repeatable deployments.',
      },
    ],
    audienceEyebrow: 'Audience',
    audienceTitle: 'Who FinanceFlow is for',
    audiences: [
      {
        title: 'Power users',
        description:
          'People who want to analyze their financial behavior over time and make data-driven decisions.',
      },
      {
        title: 'Small teams',
        description:
          'Organizations that need a clear, shared view of their operating finances.',
      },
    ],
    philosophyEyebrow: 'Philosophy',
    philosophyQuote: '"The best financial decisions come from clear data."',
    philosophyParas: [
      'FinanceFlow isn\'t built only to record expenses — it transforms financial data into useful, actionable information.',
      "The goal is to make the patterns that drive money management immediately readable, with an interface that <strong>requires no training</strong>.",
    ],
    ctaSectionEyebrow: 'Get started',
    ctaTitleLine1: 'Take control',
    ctaTitleLine2: 'of your finances.',
    ctaBack: 'Back to projects',
    ctaTryProduct: 'Try the product',
    altDashboard: 'Dashboard',
    altTransactions: 'Transactions',
    altReport: 'Report',
  },
};
const dictionaries: Record<Lang, Dict> = { en, it };

const STORAGE_KEY = 'portfolio.lang';

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'en';
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === 'it' || stored === 'en' ? stored : 'en';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LangContextValue>(() => ({ lang, setLang: setLangState }), [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}

export function useT(): Dict {
  const { lang } = useLang();
  return dictionaries[lang];
}

export const tickerItems = sharedTickerItems;
