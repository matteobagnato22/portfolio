import { ContactLink, Experience, NavItem, Project, SkillBar, Stat } from '../types';

export const siteText = {
  navLogo: 'matteobagnato.dev',
  footerCopyright: '© 2026 Matteo Bagnato · Fatto a mano a botte di caffè',
  footerLocation: 'Roma, IT',
};

export const heroText = {
  roleChip: 'Fullstack Developer',
  firstName: 'Matteo',
  lastName: 'Bagnato',
  ctaProjects: 'Guarda cosa ho fatto',
  ctaContact: 'Scrivimi ↗',
  scrollLabel: 'scroll',
};

export const aboutSectionText = {
  label: 'Chi sono',
  title: 'Sviluppo software.\nSenza complicarlo.',
  paragraphs: [
    'Sono uno sviluppatore software, principalmente backend con <strong>Java & Spring Boot</strong>, ma lavoro anche lato frontend con <strong>React + TypeScript</strong> quando serve.',

    'Nel lavoro quotidiano sto su applicazioni enterprise, spesso già esistenti. Questo significa leggere codice scritto da altri, capirlo velocemente e sistemarlo: performance, bug, integrazioni, quello che serve per farlo funzionare meglio.',

    'Mi interessa capire cosa c\'è <i> under the hood</i>: dalle query SQL ai flussi applicativi. Negli ultimi anni ho lavorato su integrazioni con la PA, ottimizzazioni e delivery, dove se qualcosa si rompe lo vedi subito.',

    'Fuori dal lavoro continuo a smanettare su progetti personali. Vivo a <strong>Roma</strong>.',
  ],
};

export const skillBars: SkillBar[] = [
  { label: 'Java / Spring', value: 93, tone: 'orange' },
  { label: 'React / TS', value: 90, tone: 'blue' },
  { label: 'PostgreSQL', value: 82, tone: 'green' },
  { label: 'Docker / K8s', value: 75, tone: 'blue' },
];

export const skillsSectionText = {
  label: 'Stack tecnico',
  title: 'Cosa so usare',
  proficiencyTitle: 'Proficiency',
  quote:
      '"Scrivo codice per chi dovrà leggerlo, non solo per la macchina. Se tra sei mesi ci rimetto mano e non capisco nulla, ho fallito io, non il computer."',
  architectureTitle: 'Architetture',
  devopsTitle: 'DevOps & Tools',
  testingTitle: 'Testing',
};

export const projectsSectionText = {
  label: 'Portfolio',
  title: 'Progetti (quelli che ho finito)',
  openProjectAriaLabel: 'Apri',
};

export const experienceSectionText = {
  label: 'Carriera',
  title: 'Dove ho sbattuto\nla testa finora.',
  timelineLabel: 'TIMELINE',
  activeBadge: '● in corso',
};

export const contactSectionText = {
  label: 'Contatti',
  title: 'Hai un progetto?\nParliamone.',
  subtitle:
      'Niente form noiosi. Scrivimi direttamente, di solito rispondo entro 24h.',
};

export const navItems: NavItem[] = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Stack' },
  { href: '#projects', label: 'Progetti' },
  { href: '#experience', label: 'Carriera' },
  { href: '#contact', label: 'Contatti' },
];

export const typewriterPhrases = [
  'Java Backend Developer.',
  'Spring Boot Developer.',
  'React TypeScript Developer.',
  'Risolvo problemi.',
];

export const tickerItems = [
  '@RestController public class UserController',
  'const useStore = create<T>((set) => ({ ... }))',
  '@Service public class OrderService implements IOrderService',
  "type ApiResponse<T> = { data: T; status: 'ok' | 'error' }",
  'SELECT u.*, o.total FROM users u JOIN orders o ON u.id = o.user_id',
  'docker compose up --build -d',
  '@KafkaListener(topics = "order-events")',
  'git commit -m "feat: implement CQRS pattern for orders"',
  '@Test givenValidUser_whenCreate_thenReturnCreated()',
];

export const stats: Stat[] = [
  { value: '3+', label: 'Anni di esperienza' },
  { value: '6+', label: 'Progetti sviluppati' },
  { value: '∞', label: 'Caffè consumati' },
  { value: '0', label: 'Bug in prod*' },
];
Sono uno sviluppatore software, principalmente backend con Java & Spring Boot, ma lavoro anche lato frontend con React + TypeScript quando serve.

    Nel lavoro quotidiano sto su applicazioni enterprise, spesso già esistenti. Questo significa leggere codice scritto da altri, capirlo velocemente e sistemarlo: performance, bug, integrazioni, quello che serve per farlo funzionare meglio.

    Mi interessa capire cosa c'è under the hood: dalle query SQL ai flussi applicativi. Negli ultimi anni ho lavorato su integrazioni con la PA, ottimizzazioni e delivery, dove se qualcosa si rompe lo vedi subito.

Fuori dal lavoro sviluppo progetti personali per sperimentare nuove soluzioni e strumenti.
export const architectureItems = [
  'Monolitico',
  'Modulare (moduli applicativi)',
  'BPM / Workflow (Camunda)',
  'RESTful API',
  'Integrazioni con sistemi esterni',
];

export const devopsTools = ['Docker', 'Docker Compose', 'GitLab CI / Jenkins', 'Nginx'];

export const testingTools = ['JUnit 5', 'Mockito', 'Testcontainers'];

export const marqueePrimary = [
  'Java 17',
  'Spring Boot',
  'React',
  'TypeScript',
  'PostgreSQL',
  'Docker',
  'Git',
];

export const marqueeSecondary = [
  'Spring Security',
  'Camunda',
  'SQL Avanzato',
  'Kafka',
  'Next.js',
  'Vite',
  'Tailwind CSS',
  'JUnit 5',
];

export const projects: Project[] = [
  {
    id: '01',
    title: 'FinanceFlow',
    kind: 'Fullstack',
    description:
        'Mi serviva un\'app per tenere traccia dei miei soldi senza impazzire. L\'ho fatta. Backend solido in Java/Spring, frontend pulito in React/TS. I dati stanno al sicuro su PostgreSQL.',
    tech: ['Java 17', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
    href: 'https://newdemo-financeflow.matteobagnato.dev/',
  },
  {
    id: '02',
    title: 'Leave Manager API',
    kind: 'Fullstack',
    description:
        'Un\'API REST nuda e cruda per gestire ferie e permessi. Calcola i residui, salta le feste e valida le richieste senza battere ciglio. Tutta logica di dominio e zero scuse.',
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
    href: '#',
  },
  {
    id: '03',
    title: 'SupportDesk - Ticketing System',
    kind: 'Fullstack',
    description:
        'Un sistema di ticketing. Backend Spring Boot role based. Frontend React a doppia faccia: utente e dashboard admin.',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'React', 'TypeScript', 'PostgreSQL'],
    href: '#',
  },
];

export const experiences: Experience[] = [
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
];

export const contactLinks: ContactLink[] = [
  { label: 'Email', href: 'mailto:contact@matteobagnato.dev' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/matteo-bagnato/', external: true },
  { label: 'GitHub', href: 'https://github.com/matteobagnato22', external: true },
];
