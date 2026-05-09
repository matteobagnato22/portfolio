import { useEffect, useRef } from 'react';
import { tickerItems } from '../i18n';
import { useReducedMotion } from '../hooks/useReducedMotion';

const COLOR_MAP: Record<string, string> = {
  k: '#bf5af2',
  s: '#32d74b',
  c: '#2997ff',
  n: '#e5c07b',
  base: 'rgba(245, 245, 247, 0.42)',
};

function parseSnippet(html: string): Array<{ text: string; color: string }> {
  const tokens: Array<{ text: string; color: string }> = [];
  const tmp = document.createElement('div');
  tmp.innerHTML = html;

  const walk = (node: ChildNode, color: string) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent ?? '';
      if (text) tokens.push({ text, color });
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el = node as HTMLElement;
    const cls = el.classList[0];
    const nextColor = cls && COLOR_MAP[cls] ? COLOR_MAP[cls] : color;
    el.childNodes.forEach((child) => walk(child, nextColor));
  };

  tmp.childNodes.forEach((child) => walk(child, COLOR_MAP.base));
  return tokens;
}

type TickerCanvas = HTMLCanvasElement & {
  __tickerWorker?: Worker;
  __tickerTransferred?: boolean;
  __tickerFallbackRendered?: boolean;
};

export function CanvasTicker() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current as TickerCanvas | null;
    const container = containerRef.current;
    if (!canvas || !container) return;

    if (reduced || typeof canvas.transferControlToOffscreen !== 'function') {
      renderFallback(canvas, container);
      let raf = 0;
      const redraw = () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => renderFallback(canvas, container));
      };
      const ro = new ResizeObserver(redraw);
      ro.observe(container);
      if (typeof document.fonts?.ready?.then === 'function') {
        document.fonts.ready.then(redraw);
      }
      return () => {
        ro.disconnect();
        cancelAnimationFrame(raf);
      };
    }

    if (!canvas.__tickerTransferred) {
      canvas.__tickerTransferred = true;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const offscreen = canvas.transferControlToOffscreen();

      const worker = new Worker(new URL('../workers/ticker.worker.ts', import.meta.url), {
        type: 'module',
      });
      canvas.__tickerWorker = worker;

      const snippets = tickerItems.map(parseSnippet);

      worker.postMessage(
        {
          type: 'init',
          canvas: offscreen,
          dpr,
          width: rect.width,
          height: rect.height,
          snippets,
          font: '12px "JetBrains Mono", ui-monospace, monospace',
          baseColor: COLOR_MAP.base,
        },
        [offscreen],
      );
    }

    const worker = canvas.__tickerWorker;
    if (!worker) return;

    let resizeRaf = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        const r = canvas.getBoundingClientRect();
        worker.postMessage({
          type: 'resize',
          width: r.width,
          height: r.height,
          dpr: Math.min(2, window.devicePixelRatio || 1),
        });
      });
    };

    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    if (typeof document.fonts?.ready?.then === 'function') {
      document.fonts.ready.then(() => onResize());
    }

    let lastScrollY = window.scrollY;
    let scrollRaf = 0;
    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        const dy = window.scrollY - lastScrollY;
        lastScrollY = window.scrollY;
        if (Math.abs(dy) > 1) {
          worker.postMessage({ type: 'velocity', value: dy * 6 });
        }
        scrollRaf = 0;
      });
    };

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        worker.postMessage({ type: 'pause', paused: !entry.isIntersecting });
      },
      { threshold: 0 },
    );
    visibilityObserver.observe(container);

    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(resizeRaf);
      cancelAnimationFrame(scrollRaf);
      visibilityObserver.disconnect();
      ro.disconnect();
    };
  }, [reduced]);

  return (
    <div id="code-ticker" ref={containerRef}>
      <canvas ref={canvasRef} className="ticker-canvas" aria-hidden="true" />
      <div className="ticker-edge ticker-edge-l" aria-hidden="true" />
      <div className="ticker-edge ticker-edge-r" aria-hidden="true" />
    </div>
  );
}

function renderFallback(canvas: HTMLCanvasElement, _container: HTMLElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.floor(rect.width * dpr);
  canvas.height = Math.floor(rect.height * dpr);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.scale(dpr, dpr);
  ctx.font = '12px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = COLOR_MAP.base;
  ctx.textBaseline = 'middle';
  const text = tickerItems
    .map((html) => {
      const tmp = document.createElement('div');
      tmp.innerHTML = html;
      return tmp.textContent ?? '';
    })
    .join('     ·     ');
  ctx.fillText(text, 16, rect.height / 2);
}
