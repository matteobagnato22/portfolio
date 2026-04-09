import { useEffect } from 'react';

export function useCursor() {
  useEffect(() => {
    if (window.matchMedia('(max-width: 900px)').matches) {
      return;
    }

    const cursor = document.getElementById('cursor');
    const dot = document.getElementById('cdot');
    const ring = document.getElementById('cring');
    const label = document.getElementById('clabel');
    if (!cursor || !dot || !ring || !label) {
      return;
    }

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let frameId = 0;

    const lerp = (start: number, end: number, alpha: number) => start + (end - start) * alpha;

    const animate = () => {
      ringX = lerp(ringX, mouseX, 0.1);
      ringY = lerp(ringY, mouseY, 0.1);

      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      label.style.left = `${ringX}px`;
      label.style.top = `${ringY}px`;
      frameId = window.requestAnimationFrame(animate);
    };

    const onPointerMove = (event: PointerEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    };

    const onHoverStart = (event: Event) => {
      const target = event.currentTarget as HTMLElement;
      cursor.classList.add('cursor-hover');
      label.textContent = target.dataset.cursorLabel ?? target.textContent?.trim().slice(0, 14) ?? '';
    };

    const onHoverEnd = () => {
      cursor.classList.remove('cursor-hover');
      label.textContent = '';
    };

    const interactiveTargets = Array.from(
      document.querySelectorAll<HTMLElement>('a, button, [data-tilt]'),
    );

    interactiveTargets.forEach((target) => {
      target.addEventListener('mouseenter', onHoverStart);
      target.addEventListener('mouseleave', onHoverEnd);
    });

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      document.removeEventListener('pointermove', onPointerMove);
      interactiveTargets.forEach((target) => {
        target.removeEventListener('mouseenter', onHoverStart);
        target.removeEventListener('mouseleave', onHoverEnd);
      });
    };
  }, []);
}
