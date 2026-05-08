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
  ctaContact: 'Scrivimi ↗︎',
  scrollLabel: 'scroll',
};

export const aboutSectionText = {
  label: 'Chi sono',
  title: 'Sviluppo software.\nSenza complicarlo.',
  paragraphs: [
    'Sono uno sviluppatore software, principalmente backend con <strong>Java & Spring Boot</strong>, ma lavoro anche lato frontend con <strong>React + TypeScript</strong> quando serve.',

    'Nel lavoro quotidiano sto su applicazioni enterprise, spesso già esistenti. Questo significa leggere codice scritto da altri, capirlo velocemente e sistemarlo: performance, bug, integrazioni, quello che serve per farlo funzionare meglio.',

    'Mi interessa capire cosa c\'è <i> under the hood</i>: dalle query SQL ai flussi applicativi. Negli ultimi anni ho lavorato su integrazioni con la PA, ottimizzazioni e delivery, dove se qualcosa si rompe lo vedi subito.',

    'Fuori dal lavoro sviluppo progetti personali per sperimentare nuove soluzioni e strumenti.',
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
  title: 'Progetti personali',
  openProjectAriaLabel: 'Apri',
  ctaTry: 'Esplora',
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


export const stats: Stat[] = [
  { value: '3',sup: '+', label: 'Anni di esperienza' },
  { value: '6',sup: '+', label: 'Progetti sviluppati' },
  { value: '0',sup: '', label: 'Bug in prod*' },
];

export const architectureItems = [
  'Monolitico',
  'Architettura a Microservizi',
  'BPM / Workflow (Camunda)',
  'RESTful API',
  'Integrazioni con sistemi esterni',
];

export const devopsTools = ['Docker', 'Docker Compose', 'GitLab CI / Jenkins', 'Nginx'];

export const testingTools = ['JUnit 5', 'Mockito'];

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
  'Node.js',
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
        'Gestionale per monitorare e tracciare le spese quotidiane.',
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
    description:
        'Applicativo di gestione per ferie e permessi. Tutto a colpo d\'occhio.',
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
    description:
        'Un sistema di ticketing. doppia faccia: utente e dashboard admin.',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'React', 'TypeScript', 'PostgreSQL'],
    href: '#',
    commits: [
      { hash: '6f3a8d2', tag: 'WIP', message: 'feat: priorità + SLA tracking' },
      { hash: 'e4c19b7', message: 'feat: dashboard admin con filtri avanzati' },
      { hash: '8d2a05c', message: 'feat: ruoli + permessi via Spring Security' },
      { hash: '1b9e7f4', message: 'init: backend Spring Boot + frontend React' },
    ],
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
