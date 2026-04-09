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
  'Microservizi',
  'Event Driven',
  'Domain-Driven Design',
  'RESTful / GraphQL',
];

export const devopsTools = [
  'Docker',
  'Kubernetes',
  'GitHub Actions',
];

export const testingTools = [
  'JUnit 5',
  'Mockito',
  'Testcontainers',
  'Vitest',
  'React Testing Library',
];

export const marqueePrimary = [
  'Java 21',
  'Spring Boot',
  'React 18',
  'TypeScript',
  'PostgreSQL',
  'Docker',
  'Git',
  'Node.js',
  'GraphQL',
];

export const marqueeSecondary = [
  'Spring Security',
  'Kafka',
  'Redis',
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
      'Piattaforma SaaS con architettura monolitica. Backend Java/Spring Boot, frontend React TS e design system custom.',
    tech: ['Java 21', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
    href: '#',
  },
  {
    id: '02',
    title: 'Nome Progetto Beta',
    kind: 'Backend',
    description:
      'API RESTful ad alta disponibilita per sistema di gestione ordini. Pattern CQRS, event sourcing con Kafka, caching Redis e pipeline CI/CD su AWS ECS.',
    tech: ['Java', 'Spring Boot', 'Kafka', 'Redis', 'AWS', 'Terraform'],
    href: '#',
  },
  {
    id: '03',
    title: 'Nome Progetto Gamma',
    kind: 'Frontend',
    description:
      'Dashboard analytics real-time con visualizzazioni D3.js, filtri interattivi, export multi-formato e design system con 40+ componenti riusabili e test E2E Playwright.',
    tech: ['React 18', 'TypeScript', 'D3.js', 'Vite', 'Playwright'],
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
  { label: 'LinkedIn', href: 'https://linkedin.com/in/tuoprofilo', external: true },
  { label: 'GitHub', href: 'https://github.com/matteobagnato22', external: true },
  { label: 'Download CV', href: '#', external: false },
];
