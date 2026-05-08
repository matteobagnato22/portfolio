import { useEffect } from 'react';

export function useNavSpy(itemHrefs: string[]) {
  useEffect(() => {
    const links = itemHrefs
      .map((href) => document.querySelector<HTMLAnchorElement>(`.nav-links a[href="${href}"]`))
      .filter((link): link is HTMLAnchorElement => link !== null);
    const spy = document.querySelector<HTMLDivElement>('.nav-spy');
    if (links.length === 0 || !spy) {
      return;
    }

    let activeIndex = -1;
    let targetX = 0;
    let targetW = 0;
    let currentX = 0;
    let currentW = 0;
    let velocityX = 0;
    let velocityW = 0;
    let raf = 0;

    const tension = 180;
    const damping = 22;

    const animate = (last: number) => {
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000);

      const ax = (targetX - currentX) * tension - velocityX * damping;
      const aw = (targetW - currentW) * tension - velocityW * damping;
      velocityX += ax * dt;
      velocityW += aw * dt;
      currentX += velocityX * dt;
      currentW += velocityW * dt;

      spy.style.transform = `translateX(${currentX}px)`;
      spy.style.width = `${currentW}px`;

      if (
        Math.abs(targetX - currentX) > 0.3 ||
        Math.abs(targetW - currentW) > 0.3 ||
        Math.abs(velocityX) > 0.3 ||
        Math.abs(velocityW) > 0.3
      ) {
        raf = requestAnimationFrame(() => animate(now));
      } else {
        currentX = targetX;
        currentW = targetW;
        spy.style.transform = `translateX(${currentX}px)`;
        spy.style.width = `${currentW}px`;
        raf = 0;
      }
    };

    const setActive = (index: number) => {
      if (index === activeIndex) return;
      links.forEach((link, i) => link.classList.toggle('active', i === index));
      activeIndex = index;

      if (index < 0) {
        spy.classList.remove('visible');
        return;
      }
      const link = links[index];
      const navList = link.closest('.nav-links') as HTMLElement | null;
      if (!navList) return;
      const navRect = navList.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();

      targetX = linkRect.left - navRect.left;
      targetW = linkRect.width;

      if (!spy.classList.contains('visible')) {
        currentX = targetX;
        currentW = targetW;
        spy.style.transform = `translateX(${currentX}px)`;
        spy.style.width = `${currentW}px`;
        spy.classList.add('visible');
        return;
      }
      if (!raf) {
        raf = requestAnimationFrame(() => animate(performance.now()));
      }
    };

    const sections = itemHrefs
      .map((href) => document.querySelector<HTMLElement>(href))
      .map((el, i) => (el ? { el, index: i } : null))
      .filter((entry): entry is { el: HTMLElement; index: number } => entry !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length === 0) return;
        const target = visible[0].target as HTMLElement;
        const found = sections.find((s) => s.el === target);
        if (found) setActive(found.index);
      },
      { threshold: [0.25, 0.5, 0.75], rootMargin: '-30% 0px -50% 0px' },
    );

    sections.forEach((section) => observer.observe(section.el));

    const onResize = () => {
      if (activeIndex < 0) return;
      const idx = activeIndex;
      activeIndex = -1;
      setActive(idx);
    };
    window.addEventListener('resize', onResize);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [itemHrefs]);
}
