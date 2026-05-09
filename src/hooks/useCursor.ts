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

    const HOVER_SELECTOR = 'a, button, [data-tilt]';
    const CODE_SELECTOR = '[data-cursor-code]';

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let frameId = 0;
    let initialized = false;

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
      if (!initialized) {
        ringX = mouseX;
        ringY = mouseY;
        initialized = true;
      }
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
      chairH.style.top = `${mouseY}px`;
      chairV.style.left = `${mouseX}px`;
      coords.style.left = `${mouseX}px`;
      coords.style.top = `${mouseY}px`;
      coords.textContent = `${mouseX.toString().padStart(4, '0')}, ${mouseY.toString().padStart(4, '0')}`;
    };

    const findHoverTarget = (target: EventTarget | null): HTMLElement | null => {
      if (!(target instanceof Element)) return null;
      return target.closest<HTMLElement>(HOVER_SELECTOR);
    };

    const findCodeTarget = (target: EventTarget | null): HTMLElement | null => {
      if (!(target instanceof Element)) return null;
      return target.closest<HTMLElement>(CODE_SELECTOR);
    };

    const onPointerOver = (event: PointerEvent) => {
      const hover = findHoverTarget(event.target);
      if (hover) {
        cursor.classList.add('cursor-hover');
        label.textContent = hover.dataset.cursorLabel ?? hover.textContent?.trim().slice(0, 14) ?? '';
      }
      if (findCodeTarget(event.target)) {
        cursor.classList.add('cursor-code');
      }
    };

    const onPointerOut = (event: PointerEvent) => {
      const related = event.relatedTarget;
      const fromHover = findHoverTarget(event.target);
      const toHover = findHoverTarget(related);
      if (fromHover && fromHover !== toHover) {
        cursor.classList.remove('cursor-hover');
        label.textContent = '';
      }
      const fromCode = findCodeTarget(event.target);
      const toCode = findCodeTarget(related);
      if (fromCode && fromCode !== toCode) {
        cursor.classList.remove('cursor-code');
      }
    };

    const onWindowBlur = () => {
      cursor.classList.remove('cursor-hover', 'cursor-code');
      label.textContent = '';
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerover', onPointerOver, { passive: true });
    document.addEventListener('pointerout', onPointerOut, { passive: true });
    window.addEventListener('blur', onWindowBlur);
    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('pointerout', onPointerOut);
      window.removeEventListener('blur', onWindowBlur);
    };
  }, []);
}
