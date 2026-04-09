import type { ContactLink, Experience, NavItem, Project, SkillBar, Stat } from '../types';

export const navItems: NavItem[] = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Stack' },
  { href: '#projects', label: 'Progetti' },
  { href: '#experience', label: 'Carriera' },
  { href: '#contact', label: 'Contatti' },
];

export const typewriterPhrases = [
  'Java Backend Developer.',
  'React TypeScript Developer.',
  'Fullstack Architect.',
  'Problem Solver.',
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
  { value: '6+', label: 'Progetti completati' },
  { value: '∞', label: 'Caffe consumati' },
  { value: '0', label: 'Bug lasciati in prod*' },
];

export const skillBars: SkillBar[] = [
  { label: 'Java / Spring', value: 93, tone: 'orange' },
  { label: 'React / TS', value: 90, tone: 'blue' },
  { label: 'PostgreSQL', value: 82, tone: 'green' },
  { label: 'Docker / K8s', value: 75, tone: 'blue' },
];

export const architectureItems = [
  'Monolitico',
  'Modulare (moduli applicativi)',
  'BPM / Workflow (Camunda)',
  'RESTful API',
  'Integrazioni con sistemi esterni',
];

export const devopsTools = [
  'Docker',
  'Docker Compose',
  'GitLab CI / Jenkins',
  'Nginx',
];

export const testingTools = [
  'JUnit 5',
  'Mockito',
  'Testcontainers',
];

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
  'Testcontainers',
];

export const projects: Project[] = [
  {
    id: '01',
    title: 'FinanceFlow',
    kind: 'Fullstack',
    description:
        'Applicazione per la gestione delle spese personali con supporto a contanti, carte e transazioni ricorrenti. Backend Java/Spring Boot, frontend React + TypeScript e persistenza PostgreSQL.',
    tech: ['Java 17', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
    href: '#',
  },
  {
    id: '02',
    title: 'Leave Manager API',
    kind: 'Backend',
    description:
        'API REST per la gestione di ferie e permessi con calcolo automatico del residuo, esclusione festività e validazione delle richieste. Progettata con logica di dominio chiara e gestione dei casi limite.',
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
    href: '#',
  },
  {
    id: '03',
    title: 'Flowboard Timeline',
    kind: 'Frontend',
    description:
        'Timeline interattiva per visualizzare esperienze e progetti con filtri dinamici, animazioni smooth e gestione dello stato lato client. Focus su UX, performance e componenti riutilizzabili.',
    tech: ['React', 'TypeScript', 'Framer Motion', 'Vite'],
    href: '#',
  },
];

export const experiences: Experience[] = [
  {
    period: '2023 - Oggi',
    role: 'Junior Software Developer',
    company: 'Dedagroup · Rome (Hybrid)',
    description:
        'Sviluppo evolutive e manutenzione su sistemi enterprise per la Pubblica Amministrazione. Ho lavorato su integrazioni con sistemi di firma digitale remota, ottimizzazione di query SQL su dataset rilevanti e gestione del ciclo di rilascio in ambienti containerizzati. Forte esposizione a contesti reali di produzione, con focus su stabilità, performance e qualità del codice.',
    tech: ['Java 17', 'Spring Boot', 'React TS', 'Docker', 'SQL', 'Camunda'],
    active: true,
  },
];

export const contactLinks: ContactLink[] = [
  { label: 'Email', href: 'mailto:matteobagnato22@gmail.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/matteo-bagnato/', external: true },
  { label: 'GitHub', href: 'https://github.com/matteobagnato22', external: true },
];
