import { useEffect } from 'react';
import { FinanceFlowProduct } from './pages/FinanceFlowProduct';
import { AboutSection } from './components/AboutSection';
import { CanvasTicker } from './components/CanvasTicker';
import { ContactSection } from './components/ContactSection';
import { Cursor } from './components/Cursor';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { navItems } from './data/texts';
import { useCursor } from './hooks/useCursor';
import { useReveal } from './hooks/useReveal';
import { useSkillBarAnimation } from './hooks/useSkillBarAnimation';

export default function App() {
  if (window.location.pathname === '/financeflow') {
    return <FinanceFlowProduct />;
  }

  useCursor();
  useReveal();
  useSkillBarAnimation();

  useEffect(() => {
    const handleScroll = () => {
      const nav = document.querySelector<HTMLElement>('.site-nav');
      if (!nav) {
        return;
      }
      nav.style.background = window.scrollY > 40 ? 'rgba(0, 0, 0, 0.88)' : 'rgba(0, 0, 0, 0.6)';
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <Cursor />
      <Navbar items={navItems} />
      <main>
        <Hero />
        <CanvasTicker />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
