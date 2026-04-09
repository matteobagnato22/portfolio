import { useEffect } from 'react';

export function useSkillBarAnimation() {
  useEffect(() => {
    const skillBars = document.getElementById('skill-bars');
    if (!skillBars) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }

          document.querySelectorAll<HTMLElement>('[data-skill-fill]').forEach((bar) => {
            const value = bar.dataset.skillFill ?? '0';
            bar.style.width = `${value}%`;
          });
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(skillBars);
    return () => observer.disconnect();
  }, []);
}
