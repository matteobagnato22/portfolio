import { useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

export function useSkillJitter(base: number, range: number = 1.4) {
  const reduced = useReducedMotion();
  const [delta, setDelta] = useState(0);

  useEffect(() => {
    if (reduced) {
      setDelta(0);
      return;
    }
    let raf = 0;
    let target = 0;
    let current = 0;
    let lastChange = 0;

    const tick = (ts: number) => {
      if (ts - lastChange > 700 + Math.random() * 800) {
        target = (Math.random() - 0.5) * 2 * range;
        lastChange = ts;
      }
      current += (target - current) * 0.06;
      setDelta(current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [range, reduced]);

  const live = Math.max(0, Math.min(100, base + delta));
  return { live, delta };
}
