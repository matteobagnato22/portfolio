import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { ContactLink, Experience, NavItem, PageMeta, Project } from './types';

export type Lang = 'en' | 'it';

type Dictionary = {
  siteText: {
    navLogo: string;
    navLabel: string;
    menuLabel: string;
    closeMenuLabel: string;
    languageLabel: string;
    switchToIt: string;
    switchToEn: string;
    skipToContent: string;
    footerCopyright: string;
    footerLocation: string;
  };
  pageMeta: {
    home: PageMeta;
    financeflow: PageMeta;
    notFound: PageMeta;
  };
  navItems: NavItem[];
  heroText: {
    kicker: string;
    title: string;
    ctaContact: string;
  };
  projectsSectionText: {
    label: string;
    title: string;
    intro: string;
    caseStudy: string;
    demo: string;
    overview: string;
    decisions: string;
    outcome: string;
    role: string;
    noPublicDemo: string;
  };
  aboutSectionText: { label: string; title: string; paragraphs: string[] };
  skillsSectionText: { label: string; title: string; practices: { title: string; text: string }[] };
  experienceSectionText: { label: string; title: string; intro: string; activeBadge: string };
  contactText: { label: string; title: string; lead: string; availability: string };
  projects: Project[];
  experiences: Experience[];
  contactLinks: ContactLink[];
  financeflow: {
    back: string;
    label: string;
    title: string;
    lead: string;
    contact: string;
    demo: string;
    overviewLabel: string;
    overviewTitle: string;
    overview: string[];
    decisionsLabel: string;
    decisionsTitle: string;
    decisions: { title: string; text: string }[];
    architectureLabel: string;
    architectureTitle: string;
    architecture: { label: string; value: string; text: string }[];
    interfaceLabel: string;
    interfaceTitle: string;
    interfaceText: string;
    constraintsLabel: string;
    constraintsTitle: string;
    constraints: string[];
    closingLabel: string;
    closingTitle: string;
    closingLead: string;
  };
  notFound: { label: string; title: string; text: string; back: string };
};

const projectsIt: Project[] = [
  {
    id: '01',
    title: 'FinanceFlow',
    kind: 'Prodotto full stack',
    status: 'Case study',
    problem: 'Rendere la gestione finanziaria leggibile, senza trasformarla in una sequenza di dati isolati.',
    role: 'Progettazione e sviluppo end-to-end.',
    decisions: ['Dati e flussi al centro dell’interfaccia.', 'Backend Spring Boot e API REST separati.', 'Report, calendario e transazioni come un unico sistema.'],
    outcome: 'Una piattaforma dimostrabile con dashboard, analisi e un’architettura pensata per evolvere.',
    tech: ['Java 17', 'Spring Boot', 'React', 'PostgreSQL', 'Docker'],
    href: '/financeflow',
    demoHref: 'https://newdemo-financeflow.matteobagnato.dev/',
  },
  {
    id: '02',
    title: 'LeaveManager',
    kind: 'Prodotto full stack',
    status: 'Overview',
    problem: 'Dare a team e responsabili una vista condivisa su ferie, permessi e approvazioni.',
    role: 'Architettura applicativa e sviluppo full stack.',
    decisions: ['Calendario condiviso come punto di orientamento.', 'Flusso di approvazione esplicito.', 'Notifiche e stato sempre tracciabili.'],
    outcome: 'Un flusso operativo più leggibile per richiesta, revisione e comunicazione interna.',
    tech: ['Node.js', 'React', 'TypeScript', 'PostgreSQL'],
    linkNote: 'Scheda tecnica disponibile su richiesta.',
  },
  {
    id: '03',
    title: 'CoachTracker',
    kind: 'Prodotto full stack',
    status: 'In corso',
    problem: 'Ridurre la frammentazione tra chat, fogli di calcolo e PDF utilizzati dai personal trainer per seguire i propri clienti.',
    role: 'Backend, dashboard amministrativa e area utente.',
    decisions: ['Editor dedicato alla creazione di schede di allenamento personalizzate.', 'Storico completo dei progressi con confronto nel tempo.', 'Architettura progettata per supportare più coach e più clienti.'],
    outcome: 'Una piattaforma pensata per semplificare gestione clienti, programmi di allenamento e monitoraggio continuo dei risultati.',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'React', 'PostgreSQL'],
    linkNote: 'Progetto in sviluppo; demo privata non pubblicata.',
  },
  {
    id: '04',
    title: 'Ticketing System',
    kind: 'Sistema in sviluppo',
    status: 'In corso',
    problem: 'Collegare richiesta utente, priorità, SLA e lavoro amministrativo in un unico percorso.',
    role: 'Backend, sicurezza e dashboard amministrativa.',
    decisions: ['Ruoli e permessi trattati come requisito di prodotto.', 'Priorità e SLA visibili nel flusso.', 'Dashboard orientata alle eccezioni.'],
    outcome: 'Una base applicativa pronta a far crescere workflow e controllo operativo.',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'React', 'PostgreSQL'],
    linkNote: 'Progetto in sviluppo; demo privata non pubblicata.',
  },
];

const projectsEn: Project[] = [
  {
    id: '01',
    title: 'FinanceFlow',
    kind: 'Full-stack product',
    status: 'Case study',
    problem: 'Make financial management readable without turning it into disconnected data.',
    role: 'End-to-end product design and development.',
    decisions: ['Data and flows drive the interface.', 'Spring Boot backend with separate REST APIs.', 'Reports, calendar, and transactions act as one system.'],
    outcome: 'A demonstrable platform with dashboards, analysis, and an architecture designed to evolve.',
    tech: ['Java 17', 'Spring Boot', 'React', 'PostgreSQL', 'Docker'],
    href: '/financeflow',
    demoHref: 'https://newdemo-financeflow.matteobagnato.dev/',
  },
  {
    id: '02',
    title: 'LeaveManager',
    kind: 'Full-stack product',
    status: 'Overview',
    problem: 'Give teams and managers a shared view of time off, approvals, and availability.',
    role: 'Application architecture and full-stack development.',
    decisions: ['A shared calendar provides orientation.', 'Approval is an explicit workflow.', 'Notifications and state remain traceable.'],
    outcome: 'A clearer operational flow for requests, review, and internal communication.',
    tech: ['Node.js', 'React', 'TypeScript', 'PostgreSQL'],
    linkNote: 'Technical overview available on request.',
  },
  {
    id: '03',
    title: 'CoachTracker',
    kind: 'Full-stack product',
    status: 'In progress',
    problem: 'Centralize client management, workout plans, progress tracking, and coach-athlete communication in one platform.',
    role: 'Backend, frontend, security, and admin dashboard.',
    decisions: ['A dedicated workout plan builder is a core product feature.', 'Progress history and performance trends are first-class citizens.', 'The architecture supports multiple coaches and clients.'],
    outcome: 'A coaching platform that helps personal trainers manage clients, create programs, and monitor progress from one application.',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'React', 'PostgreSQL'],
    linkNote: 'Work in progress; private demo not published.',
  },
  {
    id: '04',
    title: 'Ticketing System',
    kind: 'System in progress',
    status: 'In progress',
    problem: 'Connect user requests, priority, SLAs, and administration in one workflow.',
    role: 'Backend, security, and admin dashboard.',
    decisions: ['Roles and permissions are product requirements.', 'Priority and SLAs remain visible in the flow.', 'The dashboard focuses on exceptions.'],
    outcome: 'An application foundation ready to grow workflows and operational control.',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'React', 'PostgreSQL'],
    linkNote: 'Work in progress; private demo not published.',
  },
];

const experiencesIt: Experience[] = [{
  period: '2023 — oggi',
  role: 'Software Developer',
  company: 'Dedagroup · Roma (ibrido)',
  description: 'Sviluppo ed evolvo applicazioni enterprise per la Pubblica Amministrazione. Lavoro su backend Java/Spring Boot, integrazioni esterne, query SQL e workflow Camunda, seguendo sviluppo, test, rilascio e supporto post-deploy.',
  tech: ['Java 17', 'Spring Boot', 'SQL', 'Camunda', 'Docker', 'PostgreSQL'],
  active: true,
}];

const experiencesEn: Experience[] = [{
  period: '2023 — present',
  role: 'Software Developer',
  company: 'Dedagroup · Rome (hybrid)',
  description: 'I develop and evolve enterprise applications for the Italian Public Administration. I work on Java/Spring Boot backends, external integrations, SQL queries, and Camunda workflows across development, testing, release, and post-deploy support.',
  tech: ['Java 17', 'Spring Boot', 'SQL', 'Camunda', 'Docker', 'PostgreSQL'],
  active: true,
}];

const it: Dictionary = {
  siteText: {
    navLogo: 'matteo bagnato',
    navLabel: 'Navigazione principale',
    menuLabel: 'Apri navigazione',
    closeMenuLabel: 'Chiudi navigazione',
    languageLabel: 'Lingua',
    switchToIt: 'Passa all’italiano',
    switchToEn: 'Passa all’inglese',
    skipToContent: 'Vai al contenuto',
    footerCopyright: '© 2026 Matteo Bagnato',
    footerLocation: 'Roma, IT',
  },
  pageMeta: {
    home: { title: 'Matteo Bagnato — Software Developer', description: 'Software developer per sistemi chiari, manutenibili e pronti a reggere problemi reali.' },
    financeflow: { title: 'FinanceFlow — Case study di Matteo Bagnato', description: 'Case study di FinanceFlow: dati finanziari, dashboard e decisioni progettati come un unico sistema.' },
    notFound: { title: 'Pagina non trovata — Matteo Bagnato', description: 'La pagina richiesta non esiste.' },
  },
  navItems: [{ href: '#work', label: 'Lavori' }, { href: '#approach', label: 'Approccio' }, { href: '#experience', label: 'Esperienza' }, { href: '#contact', label: 'Contatti' }],
  heroText: {
    kicker: 'Software developer · Roma',
    title: 'Costruisco software che regge quando il problema diventa reale.',
    ctaContact: 'Parliamone',
  },
  projectsSectionText: {
    label: 'Lavori selezionati',
    title: 'Il prodotto prima del rumore.',
    intro: 'Quattro sistemi diversi, raccontati attraverso problemi, vincoli e decisioni tecniche.',
    caseStudy: 'Leggi il case study',
    demo: 'Apri la demo',
    overview: 'Panoramica',
    decisions: 'Decisioni',
    outcome: 'Esito',
    role: 'Ruolo',
    noPublicDemo: 'Nessuna demo pubblica',
  },
  aboutSectionText: {
    label: 'Metodo',
    title: 'Capire prima di aggiungere.',
    paragraphs: ['Lavoro bene nei sistemi che hanno già una storia: leggo i flussi, individuo i punti fragili e intervengo senza spezzare ciò che funziona.', 'Mi interessa il confine tra dettaglio tecnico e utilità concreta. Architettura, query, integrazioni e interfacce devono rendere il lavoro delle persone più leggibile, non più complicato.'],
  },
  skillsSectionText: {
    label: 'Pratica',
    title: 'Aree in cui porto metodo e responsabilità.',
    practices: [{ title: 'Sistemi backend', text: 'Java, Spring Boot, API REST e integrazioni costruite per restare osservabili e modificabili.' }, { title: 'Dati e performance', text: 'PostgreSQL, query e modelli temporali trattati come parte del prodotto, non come dettaglio finale.' }, { title: 'Consegna', text: 'Docker, test e ambienti ripetibili per arrivare al rilascio con meno sorprese.' }],
  },
  experienceSectionText: {
    label: 'Esperienza',
    title: 'Sistemi con conseguenze reali.',
    intro: 'Lavoro su applicazioni enterprise per la Pubblica Amministrazione, dove affidabilità e performance sono requisiti quotidiani.',
    activeBadge: 'In corso',
  },
  contactText: {
    label: 'Contatto',
    title: 'Hai un sistema da rendere più chiaro?',
    lead: 'Scrivimi: parliamo del problema prima ancora della tecnologia.',
    availability: 'Disponibile per confronti e collaborazioni.',
  },
  projects: projectsIt,
  experiences: experiencesIt,
  contactLinks: [{ label: 'Email', href: 'mailto:contact@matteobagnato.dev' }, { label: 'LinkedIn', href: 'https://linkedin.com/in/matteo-bagnato/', external: true }, { label: 'GitHub', href: 'https://github.com/matteobagnato22', external: true }],
  financeflow: {
    back: 'Torna ai lavori',
    label: 'Case study · FinanceFlow',
    title: 'Trasformare dati finanziari in decisioni leggibili.',
    lead: 'Un prodotto personale che unisce registrazione, calendario e report in un ambiente operativo coerente.',
    contact: 'Parliamone',
    demo: 'Apri la demo',
    overviewLabel: 'Contesto',
    overviewTitle: 'Non basta registrare: bisogna poter capire.',
    overview: ['FinanceFlow nasce dall’idea che la gestione personale non debba essere una successione di dati isolati.', 'Transazioni, categorie, calendario e report sono stati progettati come parti dello stesso percorso: registrare, leggere, confrontare, decidere.'],
    decisionsLabel: 'Decisioni di progetto',
    decisionsTitle: 'Dare struttura prima di aggiungere funzionalità.',
    decisions: [{ title: 'Un modello temporale', text: 'Le operazioni e gli aggregati rendono leggibile l’evoluzione nel tempo, non solo il saldo di oggi.' }, { title: 'Un’interfaccia operativa', text: 'Dashboard, calendario e report sono punti di vista sullo stesso dato, non moduli indipendenti.' }, { title: 'Un rilascio ripetibile', text: 'Containerizzazione e servizi separati mantengono sviluppo e deploy comprensibili.' }],
    architectureLabel: 'Architettura',
    architectureTitle: 'Una base semplice da estendere.',
    architecture: [{ label: 'Backend', value: 'Java · Spring Boot', text: 'API REST, servizi applicativi e regole di dominio.' }, { label: 'Frontend', value: 'React · TypeScript', text: 'Interfaccia focalizzata sulla lettura del dato.' }, { label: 'Dati', value: 'PostgreSQL', text: 'Modello relazionale per operazioni e analisi temporali.' }, { label: 'Consegna', value: 'Docker', text: 'Ambienti isolati e ripetibili.' }],
    interfaceLabel: 'Interfaccia',
    interfaceTitle: 'La complessità resta nei dati, non nel gesto.',
    interfaceText: 'Il prodotto copre tre livelli della stessa esperienza: quadro generale, operatività quotidiana e lettura retrospettiva.',
    constraintsLabel: 'Vincoli e apprendimento',
    constraintsTitle: 'Le parti che richiedono più attenzione.',
    constraints: ['Mantenere le analisi temporali veloci quando cresce lo storico.', 'Evitare che il reporting perda la chiarezza operativa.', 'Far evolvere API e interfaccia senza rompere i flussi esistenti.'],
    closingLabel: 'Prossimo passo',
    closingTitle: 'Un buon sistema parte da una domanda ben posta.',
    closingLead: 'Se stai lavorando a un prodotto o a un processo difficile da leggere, confrontiamoci.',
  },
  notFound: { label: 'Errore 404', title: 'Questa pagina non esiste.', text: 'Il percorso richiesto non porta a un contenuto pubblicato.', back: 'Torna al portfolio' },
};

const en: Dictionary = {
  siteText: {
    navLogo: 'matteo bagnato',
    navLabel: 'Primary navigation',
    menuLabel: 'Open navigation',
    closeMenuLabel: 'Close navigation',
    languageLabel: 'Language',
    switchToIt: 'Switch to Italian',
    switchToEn: 'Switch to English',
    skipToContent: 'Skip to content',
    footerCopyright: '© 2026 Matteo Bagnato',
    footerLocation: 'Rome, IT',
  },
  pageMeta: {
    home: { title: 'Matteo Bagnato — Software Developer', description: 'Software developer building clear, maintainable systems that hold when problems become real.' },
    financeflow: { title: 'FinanceFlow — Case study by Matteo Bagnato', description: 'FinanceFlow case study: financial data, dashboards, and decisions designed as one coherent system.' },
    notFound: { title: 'Page not found — Matteo Bagnato', description: 'The requested page does not exist.' },
  },
  navItems: [{ href: '#work', label: 'Work' }, { href: '#approach', label: 'Approach' }, { href: '#experience', label: 'Experience' }, { href: '#contact', label: 'Contact' }],
  heroText: {
    kicker: 'Software developer · Rome',
    title: 'I build software that holds when the problem becomes real.',
    ctaContact: 'Start a conversation',
  },
  projectsSectionText: {
    label: 'Selected work',
    title: 'The product before the noise.',
    intro: 'Four different systems, told through problems, constraints, and technical decisions.',
    caseStudy: 'Read the case study',
    demo: 'Open the demo',
    overview: 'Overview',
    decisions: 'Decisions',
    outcome: 'Outcome',
    role: 'Role',
    noPublicDemo: 'No public demo',
  },
  aboutSectionText: {
    label: 'Method',
    title: 'Understand before adding.',
    paragraphs: ['I work well in systems that already have a history: I read the flows, find fragile points, and improve them without breaking what works.', 'I care about the boundary between technical detail and practical value. Architecture, queries, integrations, and interfaces should make people’s work easier to read, not harder.'],
  },
  skillsSectionText: {
    label: 'Practice',
    title: 'Areas where I bring method and ownership.',
    practices: [{ title: 'Backend systems', text: 'Java, Spring Boot, REST APIs, and integrations built to remain observable and changeable.' }, { title: 'Data and performance', text: 'PostgreSQL, queries, and time-based models treated as part of the product, not a last detail.' }, { title: 'Delivery', text: 'Docker, tests, and repeatable environments for releases with fewer surprises.' }],
  },
  experienceSectionText: {
    label: 'Experience',
    title: 'Systems with real consequences.',
    intro: 'I work on enterprise applications for the Italian Public Administration, where reliability and performance are daily requirements.',
    activeBadge: 'Current',
  },
  contactText: {
    label: 'Contact',
    title: 'Do you have a system that needs to become clearer?',
    lead: 'Write to me: let’s discuss the problem before the technology.',
    availability: 'Available for conversations and collaborations.',
  },
  projects: projectsEn,
  experiences: experiencesEn,
  contactLinks: [{ label: 'Email', href: 'mailto:contact@matteobagnato.dev' }, { label: 'LinkedIn', href: 'https://linkedin.com/in/matteo-bagnato/', external: true }, { label: 'GitHub', href: 'https://github.com/matteobagnato22', external: true }],
  financeflow: {
    back: 'Back to selected work',
    label: 'Case study · FinanceFlow',
    title: 'Turning financial data into readable decisions.',
    lead: 'A personal product that brings recording, calendar, and reporting into one coherent operating environment.',
    contact: 'Start a conversation',
    demo: 'Open the demo',
    overviewLabel: 'Context',
    overviewTitle: 'Recording is not enough: the data must become understandable.',
    overview: ['FinanceFlow started from the idea that personal finance should not be a sequence of isolated numbers.', 'Transactions, categories, calendar, and reports were designed as parts of the same path: record, read, compare, decide.'],
    decisionsLabel: 'Design decisions',
    decisionsTitle: 'Create structure before adding features.',
    decisions: [{ title: 'A time-based model', text: 'Operations and aggregates make change over time readable, not just today’s balance.' }, { title: 'An operational interface', text: 'Dashboard, calendar, and reports are views of the same data, not separate modules.' }, { title: 'A repeatable release', text: 'Containerized, separated services keep development and deployment understandable.' }],
    architectureLabel: 'Architecture',
    architectureTitle: 'A simple base that can grow.',
    architecture: [{ label: 'Backend', value: 'Java · Spring Boot', text: 'REST APIs, application services, and domain rules.' }, { label: 'Frontend', value: 'React · TypeScript', text: 'An interface focused on reading the data.' }, { label: 'Data', value: 'PostgreSQL', text: 'A relational model for operations and time-based analysis.' }, { label: 'Delivery', value: 'Docker', text: 'Isolated and repeatable environments.' }],
    interfaceLabel: 'Interface',
    interfaceTitle: 'Complexity belongs in the data, not in the gesture.',
    interfaceText: 'The product covers three levels of the same experience: the overview, daily operations, and retrospective reading.',
    constraintsLabel: 'Constraints and learning',
    constraintsTitle: 'The parts that need the most care.',
    constraints: ['Keep time-based analysis fast as history grows.', 'Keep reporting operationally clear.', 'Evolve APIs and interfaces without breaking existing flows.'],
    closingLabel: 'Next step',
    closingTitle: 'A good system starts with a well-formed question.',
    closingLead: 'If you are working on a product or process that is difficult to read, let’s compare notes.',
  },
  notFound: { label: '404 error', title: 'This page does not exist.', text: 'The requested path does not lead to published content.', back: 'Back to the portfolio' },
};

const dictionaries: Record<Lang, Dictionary> = { it, en };
const STORAGE_KEY = 'portfolio.lang';
type LangContextValue = { lang: Lang; setLang: (lang: Lang) => void };
const LangContext = createContext<LangContextValue | null>(null);

function detectInitialLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'it' || stored === 'en') return stored;
  } catch {
    // Storage can be unavailable in privacy-restricted browsers.
  }
  return window.navigator.language.toLowerCase().startsWith('it') ? 'it' : 'en';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitialLang);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // The UI still works when persistence is unavailable.
    }
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang: setLangState }), [lang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const value = useContext(LangContext);
  if (!value) throw new Error('Missing LangProvider');
  return value;
}

export function useT() {
  return dictionaries[useLang().lang];
}
