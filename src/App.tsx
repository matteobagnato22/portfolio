import { useEffect } from 'react';
import { FinanceFlowProduct } from './pages/FinanceFlowProduct';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { NotFoundPage } from './pages/NotFoundPage';
import { useLang, useT } from './i18n';
import { normalizePath, resolveRoute } from './routes';

const SITE_URL = 'https://matteobagnato.dev';

function updateMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

function updateCanonical(href: string) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.rel = 'canonical';
    document.head.appendChild(element);
  }
  element.href = href;
}

export default function App() {
  const t = useT();
  const { lang } = useLang();
  const route = resolveRoute(window.location.pathname);

  useEffect(() => {
    const normalizedPath = normalizePath(window.location.pathname);
    if (window.location.pathname !== normalizedPath) {
      window.history.replaceState(null, '', `${normalizedPath}${window.location.search}${window.location.hash}`);
    }

    const meta = route === 'financeflow' ? t.pageMeta.financeflow : route === 'not-found' ? t.pageMeta.notFound : t.pageMeta.home;
    const canonicalPath = route === 'financeflow' ? '/financeflow' : route === 'not-found' ? '/404' : '/';
    document.title = meta.title;
    document.documentElement.lang = lang;
    updateMeta('name', 'description', meta.description);
    updateMeta('property', 'og:title', meta.title);
    updateMeta('property', 'og:description', meta.description);
    updateMeta('property', 'og:type', 'website');
    updateMeta('property', 'og:url', `${SITE_URL}${canonicalPath}`);
    updateMeta('property', 'og:locale', document.documentElement.lang === 'it' ? 'it_IT' : 'en_US');
    updateCanonical(`${SITE_URL}${canonicalPath}`);
  }, [lang, route, t]);

  if (route === 'financeflow') return <FinanceFlowProduct />;
  if (route === 'not-found') return <NotFoundPage />;

  return (
    <>
      <a className="skip-link" href="#main-content">{t.siteText.skipToContent}</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <ProjectsSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
