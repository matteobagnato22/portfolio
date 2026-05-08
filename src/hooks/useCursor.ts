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
    const chairH = document.getElementById('chair-h');
    const chairV = document.getElementById('chair-v');
    const coords = document.getElementById('ccoords');
    if (!cursor || !dot || !ring || !label || !chairH || !chairV || !coords) {
      return;
    }

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let frameId = 0;

    const lerp = (start: number, end: number, alpha: number) => start + (end - start) * alpha;

    const animate = () => {
      ringX = lerp(ringX, mouseX, 0.16);
      ringY = lerp(ringY, mouseY, 0.16);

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
      chairH.style.top = `${mouseY}px`;
      chairV.style.left = `${mouseX}px`;
      coords.style.left = `${mouseX}px`;
      coords.style.top = `${mouseY}px`;
      coords.textContent = `${mouseX.toString().padStart(4, '0')}, ${mouseY.toString().padStart(4, '0')}`;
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

    const onCodeEnter = () => cursor.classList.add('cursor-code');
    const onCodeLeave = () => cursor.classList.remove('cursor-code');

    const interactiveTargets = Array.from(
      document.querySelectorAll<HTMLElement>('a, button, [data-tilt]'),
    );

    const codeTargets = Array.from(document.querySelectorAll<HTMLElement>('[data-cursor-code]'));

    interactiveTargets.forEach((target) => {
      target.addEventListener('mouseenter', onHoverStart);
      target.addEventListener('mouseleave', onHoverEnd);
    });

    codeTargets.forEach((target) => {
      target.addEventListener('mouseenter', onCodeEnter);
      target.addEventListener('mouseleave', onCodeLeave);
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
      codeTargets.forEach((target) => {
        target.removeEventListener('mouseenter', onCodeEnter);
        target.removeEventListener('mouseleave', onCodeLeave);
      });
    };
  }, []);
}
