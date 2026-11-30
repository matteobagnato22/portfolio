import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { notFoundCopy, type Lang } from './notFoundCopy';

export const siteName = 'Matteo Bagnato';
export const financeFlowName = 'FinanceFlow';
export const financeFlowTech = ['Java', 'Spring Boot', 'React', 'PostgreSQL'];
export const demoUrl = 'https://newdemo-financeflow.matteobagnato.dev/';
export const emailAddress = 'contact@matteobagnato.dev';
export const profileLinks = {
  GitHub: 'https://github.com/matteobagnato22',
  LinkedIn: 'https://linkedin.com/in/matteo-bagnato/',
};

type PageMeta = { title: string; description: string };
type Dictionary = {
  siteText: { navLabel: string; switchLanguage: string; skipToContent: string; location: string };
  pageMeta: { home: PageMeta; financeflow: PageMeta };
  navLabels: [string, string, string];
  intro: { text: string; email: string };
  featured: { heading: string; description: string; link: string };
  experience: { heading: string; role: string; period: string; description: string; approach: string };
  otherProjects: { heading: string; items: { title: string; status: string | null; description: string }[] };
  contact: { heading: string; lead: string };
  financeflow: { back: string; lead: string; demo: string; sections: { heading: string; text: string }[] };
};

const it: Dictionary = {
  "siteText": {
    "navLabel": "Navigazione principale",
    "switchLanguage": "Passa all’inglese",
    "skipToContent": "Vai al contenuto",
    "location": "Roma, IT"
  },
  "pageMeta": {
    "home": {
      "title": "Matteo Bagnato · Sviluppatore software",
      "description": "Sviluppatore software a Roma. Lavoro su backend Java e Spring Boot, integrazioni e database."
    },
    "financeflow": {
      "title": "FinanceFlow · Matteo Bagnato",
      "description": "Come ho sviluppato un’app per registrare i movimenti e confrontare le spese nel tempo."
    }
  },
  "navLabels": [
    "Progetti",
    "Esperienza",
    "Contatti"
  ],
  "intro": {
    "text": "Sono uno sviluppatore software a Roma. Lavoro soprattutto su backend Java e Spring Boot, integrazioni tra applicazioni e database.",
    "email": "Scrivimi"
  },
  "featured": {
    "heading": "Progetti",
    "description": "Segnavo entrate e spese in un foglio di calcolo. Riuscivo a tenere il conto del saldo, ma facevo fatica a capire dove andassero i soldi. Ho progettato e sviluppato FinanceFlow per registrare i movimenti, rivederli nel calendario e confrontare le spese tra periodi diversi.",
    "link": "Come ho sviluppato FinanceFlow"
  },
  "experience": {
    "heading": "Esperienza",
    "role": "Software developer in Dedagroup",
    "period": "Dal 2023 · Roma, ibrido",
    "description": "Sviluppo applicazioni per la Pubblica Amministrazione. Mi occupo di backend Java e Spring Boot, integrazioni con sistemi esterni, query SQL e workflow Camunda. Seguo anche i test, i rilasci e il supporto dopo la messa in produzione.",
    "approach": "Quando intervengo su un’applicazione già in uso, parto dal codice e seguo il flusso che devo modificare. Voglio capire cosa succede oggi prima di decidere dove intervenire."
  },
  "otherProjects": {
    "heading": "Altri progetti",
    "items": [
      {
        "title": "LeaveManager",
        "status": null,
        "description": "Un calendario condiviso per ferie e permessi, con richieste, approvazioni e notifiche. Mi sono occupato di architettura e sviluppo full stack."
      },
      {
        "title": "CoachTracker",
        "status": "In sviluppo",
        "description": "Un’app per personal trainer che riunisce schede di allenamento e storico dei progressi dei clienti. Lavoro sul backend, sulla dashboard amministrativa e sull’area utente."
      },
      {
        "title": "Ticketing System",
        "status": "In sviluppo",
        "description": "Un sistema per gestire le richieste di assistenza e seguirne priorità e SLA. Lavoro sul backend, sui permessi e sulla dashboard amministrativa."
      }
    ]
  },
  "contact": {
    "heading": "Contatti",
    "lead": "Se hai un progetto di cui vuoi parlarmi, scrivimi a "
  },
  "financeflow": {
    "back": "Torna ai progetti",
    "lead": "Ho sviluppato FinanceFlow per tenere traccia delle mie entrate e delle mie spese. Nel foglio di calcolo vedevo il saldo, ma dovevo ricostruire a mano come ci ero arrivato. Volevo poter guardare i movimenti giorno per giorno e confrontare le spese di periodi diversi.",
    "demo": "Apri la demo",
    "sections": [
      {
        "heading": "Come uso gli stessi dati in tre viste",
        "text": "La dashboard riassume la situazione, il calendario mostra entrate e uscite per giorno e i report permettono di confrontare periodi e abitudini di spesa. Le tre viste partono dallo stesso modello di dati, così le cifre restano coerenti quando passo da una vista all’altra."
      },
      {
        "heading": "Come ho costruito l’app",
        "text": "Il backend in Java e Spring Boot espone API REST e gestisce transazioni, ricorrenze e calcoli. L’interfaccia in React e TypeScript presenta i dati. PostgreSQL conserva i movimenti, le categorie e i metodi di pagamento. I servizi girano in container Docker, con Nginx come reverse proxy."
      },
      {
        "heading": "Query e calcoli",
        "text": "Con uno storico più lungo, le query per periodo e le aggregazioni diventano più costose. Ho lavorato sulle query e sugli indici per contenere i tempi di risposta. Per i calcoli finanziari ho dato particolare attenzione ai casi limite: una cifra può sembrare plausibile anche quando la logica è sbagliata."
      }
    ]
  }
};

const en: Dictionary = {
  "siteText": {
    "navLabel": "Primary navigation",
    "switchLanguage": "Switch to Italian",
    "skipToContent": "Skip to content",
    "location": "Rome, IT"
  },
  "pageMeta": {
    "home": {
      "title": "Matteo Bagnato · Software developer",
      "description": "Software developer in Rome working with Java and Spring Boot backends, integrations, and databases."
    },
    "financeflow": {
      "title": "FinanceFlow · Matteo Bagnato",
      "description": "How I built an app to record transactions and compare spending over time."
    }
  },
  "navLabels": [
    "Projects",
    "Experience",
    "Contact"
  ],
  "intro": {
    "text": "I’m a software developer based in Rome. I work mainly with Java and Spring Boot backends, integrations, and databases.",
    "email": "Email me"
  },
  "featured": {
    "heading": "Projects",
    "description": "I used to track income and expenses in a spreadsheet. I could see my balance, but it was hard to tell where the money went. I designed and built FinanceFlow to record transactions, view them on a calendar, and compare spending across periods.",
    "link": "How I built FinanceFlow"
  },
  "experience": {
    "heading": "Experience",
    "role": "Software developer at Dedagroup",
    "period": "Since 2023 · Rome, hybrid",
    "description": "I develop applications for Italy’s public administration. My work includes Java and Spring Boot backends, integrations with external systems, SQL queries, and Camunda workflows. I also work on testing, releases, and support after deployment.",
    "approach": "When I work on an application that’s already in use, I read the code and trace the workflow I need to change. That helps me decide where to make the change."
  },
  "otherProjects": {
    "heading": "Other projects",
    "items": [
      {
        "title": "LeaveManager",
        "status": null,
        "description": "A shared calendar for time off, with requests, approvals, and notifications. I worked on the application architecture and full stack development."
      },
      {
        "title": "CoachTracker",
        "status": "In development",
        "description": "An app for personal trainers to manage workout plans and track client progress. I work on the backend, admin dashboard, and client area."
      },
      {
        "title": "Ticketing System",
        "status": "In development",
        "description": "A system for handling support requests and tracking priorities and SLAs. I work on the backend, permissions, and admin dashboard."
      }
    ]
  },
  "contact": {
    "heading": "Contact",
    "lead": "If you have a project you’d like to discuss, email me at "
  },
  "financeflow": {
    "back": "Back to projects",
    "lead": "I built FinanceFlow to track my income and expenses. I could see my balance in a spreadsheet, but I had to work out how I got there by hand. I wanted to see transactions day by day and compare what I spent across different periods.",
    "demo": "Open the demo",
    "sections": [
      {
        "heading": "Three views of the same data",
        "text": "The dashboard gives me an overview, the calendar shows income and expenses by day, and the reports let me compare periods and spending habits. All three views use the same data model, so the numbers stay consistent when I switch between them."
      },
      {
        "heading": "How I built it",
        "text": "The Java and Spring Boot backend exposes REST APIs and handles transactions, recurring payments, and calculations. The React and TypeScript interface presents the data. PostgreSQL stores transactions, categories, and payment methods. The services run in Docker containers behind an Nginx reverse proxy."
      },
      {
        "heading": "Queries and calculations",
        "text": "As the transaction history grows, date range queries and aggregations get more expensive. I worked on the queries and indexes to keep response times predictable. Financial calculations need particular care around edge cases, because a number can look right even when the logic is wrong."
      }
    ]
  }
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
  const { lang } = useLang();
  return { ...dictionaries[lang], notFound: notFoundCopy[lang] };
}
