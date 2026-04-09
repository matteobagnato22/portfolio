import { useEffect, useRef } from 'react';

type Point = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
};

export function useHeroParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext('2d');
    if (!context) {
      return;
    }

    const points: Point[] = [];
    const pointCount = 90;
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let animationFrameId = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createPoints = () => {
      points.length = 0;
      for (let index = 0; index < pointCount; index += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 0.3 + 0.08;
        points.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 2.5 + 0.5,
          alpha: Math.random() * 0.5 + 0.1,
        });
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };

    const render = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);

      points.forEach((point) => {
        point.x += point.vx;
        point.y += point.vy;

        if (point.x < 0 || point.x > canvas.width) {
          point.vx *= -1;
        }
        if (point.y < 0 || point.y > canvas.height) {
          point.vy *= -1;
        }

        const dx = point.x - mouse.x;
        const dy = point.y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy) || 1;

        if (distance < 130) {
          point.vx += (dx / distance) * 0.01;
          point.vy += (dy / distance) * 0.01;
        }

        context.beginPath();
        context.fillStyle = `rgba(255, 255, 255, ${point.alpha})`;
        context.arc(point.x, point.y, point.size, 0, Math.PI * 2);
        context.fill();
      });

      animationFrameId = window.requestAnimationFrame(render);
    };

    resize();
    createPoints();
    render();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return canvasRef;
}
