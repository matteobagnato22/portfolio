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
    decisions: ['Dati e flussi al centro dell\'interfaccia.', 'Backend Spring Boot e API REST separati.', 'Report, calendario e transazioni come un unico sistema.'],
    outcome: 'Una piattaforma dimostrabile con dashboard, analisi e un\'architettura pensata per evolvere.',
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
  period: '2023 - oggi',
  role: 'Software Developer',
  company: 'Dedagroup · Roma (ibrido)',
  description: 'Sviluppo ed evolvo applicazioni enterprise per la Pubblica Amministrazione. Lavoro su backend Java/Spring Boot, integrazioni esterne, query SQL e workflow Camunda, seguendo sviluppo, test, rilascio e supporto post-deploy.',
  tech: ['Java 17', 'Spring Boot', 'SQL', 'Camunda', 'Docker', 'PostgreSQL'],
  active: true,
}];

const experiencesEn: Experience[] = [{
  period: '2023 - present',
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
    switchToIt: 'Passa all\'italiano',
    switchToEn: 'Passa all\'inglese',
    skipToContent: 'Vai al contenuto',
    footerCopyright: '© 2026 Matteo Bagnato',
    footerLocation: 'Roma, IT',
  },
  pageMeta: {
    home: { title: 'Matteo Bagnato - Software Developer', description: 'Software developer per sistemi chiari, manutenibili e pronti a reggere problemi reali.' },
    financeflow: { title: 'FinanceFlow - Case study di Matteo Bagnato', description: 'Case study di FinanceFlow: dati finanziari, dashboard e decisioni progettati come un unico sistema.' },
    notFound: { title: 'Pagina non trovata - Matteo Bagnato', description: 'La pagina richiesta non esiste.' },
  },
  navItems: [{ href: '#work', label: 'Lavori' }, { href: '#approach', label: 'Approccio' }, { href: '#experience', label: 'Esperienza' }, { href: '#contact', label: 'Contatti' }],
  heroText: {
    kicker: 'Software developer · Roma',
    title: 'Sviluppo sistemi che funzionano quando serve davvero.',
    ctaContact: 'Parliamone',
  },
  projectsSectionText: {
    label: 'Lavori',
    title: 'Cosa ho costruito e perché.',
    intro: 'Quattro sistemi nati da problemi reali. Raccontati attraverso cosa cercavo di risolvere e come ho scelto di farlo.',
    caseStudy: 'Leggi il case study',
    demo: 'Apri la demo',
    overview: 'Contesto',
    decisions: 'Come ho scelto',
    outcome: 'Quello che è venuto fuori',
    role: 'Mio ruolo',
    noPublicDemo: 'Demo non pubblica',
  },
  aboutSectionText: {
    label: 'Come lavoro',
    title: 'Capire il sistema prima di cambiarlo.',
    paragraphs: ['Preferisco lavorare in sistemi che già funzionano e che devo migliorare. Leggo il codice, seguo i flussi, trovo dove crepa. Intervengo senza distruggere quello che già regge.', 'Mi importa il confine tra tecnico e utile. Le architetture, le query, le integrazioni devono servire a rendere il lavoro delle persone più comprensibile. Non più complicato.'],
  },
  skillsSectionText: {
    label: 'Quello che faccio',
    title: 'Tre aree dove mi sento solido.',
    practices: [{ title: 'Backend', text: 'Java, Spring Boot, API REST. Costruisco servizi che si capisce cosa fanno e si riesce a cambiarli senza paura.' }, { title: 'Dati', text: 'PostgreSQL, SQL, modelli temporali. Li tratto come parte del prodotto, non come dettaglio che arriva alla fine.' }, { title: 'Rilascio', text: 'Docker, test, ambienti che si replicano. Arrivare a produzione senza sorprese.' }],
  },
  experienceSectionText: {
    label: 'Esperienza',
    title: 'Sistemi con conseguenze reali.',
    intro: 'Lavoro su applicazioni enterprise per la Pubblica Amministrazione, dove affidabilità e performance sono requisiti quotidiani.',
    activeBadge: 'In corso',
  },
  contactText: {
    label: 'Contatto',
    title: 'Se stai cercando qualcuno per un lavoro tecnico, contattami.',
    lead: 'Descrivimi il problema e il contesto. Parliamo di quello, non della tecnologia.',
    availability: 'Aperto a progetti e collaborazioni.',
  },
  projects: projectsIt,
  experiences: experiencesIt,
  contactLinks: [{ label: 'Email', href: 'mailto:contact@matteobagnato.dev' }, { label: 'LinkedIn', href: 'https://linkedin.com/in/matteo-bagnato/', external: true }, { label: 'GitHub', href: 'https://github.com/matteobagnato22', external: true }],
  financeflow: {
    back: 'Torna ai lavori',
    label: 'Case study · FinanceFlow',
    title: 'Da un foglio di calcolo a un sistema che si capisce.',
    lead: 'Ho costruito un prodotto personale per non perdere il controllo sui miei soldi. Registrazione, calendario e analisi che parlano una stessa lingua.',
    contact: 'Parliamone',
    demo: 'Apri la demo',
    overviewLabel: 'Contesto',
    overviewTitle: 'Scrivere un numero non serve se non puoi capire cosa significa.',
    overview: ['Ho iniziato annotando operazioni su un foglio. Dopo un po\' è diventato caos: sapevo quanto avevo, ma non capivo dove andavano i soldi o se potevo permettermi qualcosa.', 'Volevo un posto dove registrare movimenti, vederli nel tempo, confrontarli per periodo, capire i pattern. Un unico flusso: scrivi, leggi, confronta, decidi.'],
    decisionsLabel: 'Scelte progettuali',
    decisionsTitle: 'Le principali decisioni prese durante lo sviluppo.',
    decisions: [
      {
        title: 'Trattare il tempo come parte del dominio',
        text: 'Le transazioni non rappresentano soltanto lo stato attuale delle finanze. Ho strutturato il modello per analizzarne l’evoluzione, confrontare periodi diversi e individuare pattern ricorrenti.'
      },
      {
        title: 'Mantenere una fonte dati coerente',
        text: 'Dashboard, calendario e report sono rappresentazioni diverse delle stesse informazioni. Le elaborazioni partono quindi dallo stesso modello, evitando duplicazioni e risultati incoerenti tra le varie sezioni.'
      },
      {
        title: 'Separare le responsabilità',
        text: 'Ho mantenuto backend, frontend e database come componenti distinti, con confini espliciti. Questo rende più semplice modificare, testare e distribuire ogni parte del sistema.'
      }
    ],

    architectureLabel: 'Architettura',
    architectureTitle: 'Struttura tecnica del progetto.',
    architecture: [
      {
        label: 'Backend',
        value: 'Java · Spring Boot',
        text: 'Espone API REST e concentra le regole di dominio, dalla gestione delle transazioni al calcolo delle ricorrenze e delle statistiche.'
      },
      {
        label: 'Frontend',
        value: 'React · TypeScript',
        text: 'Gestisce l’interazione e la rappresentazione dei dati, lasciando al backend la business logic.'
      },
      {
        label: 'Database',
        value: 'PostgreSQL',
        text: 'Conserva transazioni, categorie, strumenti di pagamento e dati storici attraverso un modello relazionale.'
      },
      {
        label: 'Deployment',
        value: 'Docker · Nginx',
        text: 'I servizi vengono eseguiti in container e pubblicati tramite reverse proxy, mantenendo una configurazione riproducibile tra gli ambienti.'
      }
    ],

    interfaceLabel: 'Interfaccia',
    interfaceTitle: 'Tre modi per leggere gli stessi dati.',
    interfaceText: 'La dashboard sintetizza la situazione generale, il calendario permette di osservare entrate e spese giorno per giorno, mentre i report confrontano periodi e abitudini di spesa. Le tre viste utilizzano lo stesso modello, ma rispondono a domande diverse.',

    constraintsLabel: 'Problemi affrontati',
    constraintsTitle: 'Gli aspetti che hanno richiesto più attenzione.',
    constraints: [
      'Con la crescita dello storico, alcune query temporali e aggregazioni diventano più costose. Ho lavorato sulla struttura delle query e sugli indici per mantenere tempi di risposta prevedibili.',
      'Le metriche finanziarie devono essere verificabili: una query può restituire un risultato plausibile anche quando la logica è sbagliata. Per questo i casi limite e i test sui calcoli sono particolarmente importanti.',
      'L’evoluzione delle API deve rimanere compatibile con i diversi client. Contratti chiari, validazione e test di integrazione riducono il rischio di introdurre regressioni.'
    ],
    closingLabel: 'Prossimo passo',
    closingTitle: 'Cosa ho imparato da questo lavoro.',
    closingLead: 'Un sistema solido nasce dall\'idea, non dal codice. Se sai bene cosa stai risolvendo e perché, il resto viene facile. Se non lo sai, nessuna architettura ti salva.',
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
    home: { title: 'Matteo Bagnato - Software Developer', description: 'Software developer building clear, maintainable systems that hold when problems become real.' },
    financeflow: { title: 'FinanceFlow - Case study by Matteo Bagnato', description: 'FinanceFlow case study: financial data, dashboards, and decisions designed as one coherent system.' },
    notFound: { title: 'Page not found - Matteo Bagnato', description: 'The requested page does not exist.' },
  },
  navItems: [{ href: '#work', label: 'Work' }, { href: '#approach', label: 'Approach' }, { href: '#experience', label: 'Experience' }, { href: '#contact', label: 'Contact' }],
  heroText: {
    kicker: 'Software developer · Rome',
    title: 'I build software that works when it actually has to.',
    ctaContact: 'Let\'s talk',
  },
  projectsSectionText: {
    label: 'Work',
    title: 'What I\'ve built and why.',
    intro: 'Four systems born from real problems. Told through what I was trying to solve and how I chose to do it.',
    caseStudy: 'Read the case study',
    demo: 'Open the demo',
    overview: 'Context',
    decisions: 'How I chose',
    outcome: 'What came out',
    role: 'My role',
    noPublicDemo: 'Demo not public',
  },
  aboutSectionText: {
    label: 'How I work',
    title: 'Read the system before you change it.',
    paragraphs: ['I prefer working in systems that are already running and that need to get better. I read the code, follow the flows, find where it breaks. I fix things without destroying what already works.', 'I care about the line between technical and useful. Architecture, queries, integrations should make people\'s work easier to understand. Not harder.'],
  },
  skillsSectionText: {
    label: 'What I do',
    title: 'Three areas where I feel solid.',
    practices: [{ title: 'Backend', text: 'Java, Spring Boot, REST APIs. I build services where you can tell what they do and change them without fear.' }, { title: 'Data', text: 'PostgreSQL, SQL, time-based models. I treat them as part of the product, not something that arrives last.' }, { title: 'Release', text: 'Docker, tests, environments that replicate. Getting to production without surprises.' }],
  },
  experienceSectionText: {
    label: 'Experience',
    title: 'Systems with real consequences.',
    intro: 'I work on enterprise applications for the Italian Public Administration, where reliability and performance are daily requirements.',
    activeBadge: 'Current',
  },
  contactText: {
    label: 'Contact',
    title: 'Looking for someone to work on a technical problem?',
    lead: 'Describe the problem and the context. Let\'s talk about that, not the technology.',
    availability: 'Open to projects and collaborations.',
  },
  projects: projectsEn,
  experiences: experiencesEn,
  contactLinks: [{ label: 'Email', href: 'mailto:contact@matteobagnato.dev' }, { label: 'LinkedIn', href: 'https://linkedin.com/in/matteo-bagnato/', external: true }, { label: 'GitHub', href: 'https://github.com/matteobagnato22', external: true }],
  financeflow: {
    back: 'Back to selected work',
    label: 'Case study · FinanceFlow',
    title: 'From a spreadsheet to a system that makes sense.',
    lead: 'I built a personal product so I wouldn\'t lose track of my money. Recording, calendar, and analytics that speak the same language.',
    contact: 'Start a conversation',
    demo: 'Open the demo',
    overviewLabel: 'Context',
    overviewTitle: 'Writing down a number is useless if you can\'t understand what it means.',
    overview: ['I started tracking money in a notebook. After a while it became chaos: I knew my balance, but had no idea where the money was going or if I could afford something.', 'I wanted one place where I could record transactions, see them over time, compare by period, notice patterns. One flow: write, read, compare, decide.'],
    decisionsLabel: 'Engineering decisions',
    decisionsTitle: 'The main decisions I made while building the project.',
    decisions: [
      {
        title: 'Treating time as part of the domain',
        text: 'Transactions do not only describe the current financial position. I designed the data model to track changes over time, compare different periods, and identify recurring patterns.'
      },
      {
        title: 'Maintaining a single source of truth',
        text: 'The dashboard, calendar, and reports are different representations of the same information. They are built on a shared data model to avoid duplication and inconsistent results across the application.'
      },
      {
        title: 'Keeping responsibilities separate',
        text: 'I kept the backend, frontend, and database as distinct components with clear boundaries. This makes each part of the system easier to change, test, and deploy independently.'
      }
    ],

    architectureLabel: 'Architecture',
    architectureTitle: 'The project’s technical structure.',
    architecture: [
      {
        label: 'Backend',
        value: 'Java · Spring Boot',
        text: 'Exposes REST APIs and contains the domain rules, from transaction management to recurring payments and financial analytics.'
      },
      {
        label: 'Frontend',
        value: 'React · TypeScript',
        text: 'Handles user interaction and data presentation, while keeping business logic within the backend.'
      },
      {
        label: 'Database',
        value: 'PostgreSQL',
        text: 'Stores transactions, categories, payment methods, and historical data through a relational model.'
      },
      {
        label: 'Deployment',
        value: 'Docker · Nginx',
        text: 'Services run in containers and are exposed through a reverse proxy, providing a reproducible configuration across environments.'
      }
    ],

    interfaceLabel: 'Interface',
    interfaceTitle: 'Three ways to explore the same data.',
    interfaceText: 'The dashboard provides an overview, the calendar shows income and expenses day by day, and the reports compare periods and spending habits. Each view uses the same underlying model while answering a different set of questions.',

    constraintsLabel: 'Challenges',
    constraintsTitle: 'The areas that required the most attention.',
    constraints: [
      'As the transaction history grows, time-based queries and aggregations become more expensive. I worked on query design and indexing to maintain predictable response times.',
      'Financial metrics need to be verifiable: an incorrect query can still return plausible results. Edge cases and automated tests are therefore especially important.',
      'API changes must remain compatible with multiple clients. Clear contracts, input validation, and integration tests help reduce the risk of regressions.'
    ],
    closingLabel: 'Next step',
    closingTitle: 'What I learned from this.',
    closingLead: 'A solid system starts with a clear idea, not code. If you know what you\'re solving and why, the rest comes easy. If you don\'t, no architecture saves you.',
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
