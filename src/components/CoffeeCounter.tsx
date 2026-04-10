import { useEffect, useRef } from 'react';

export function CoffeeCounter() {
    const numRef = useRef<HTMLDivElement>(null);
    const supRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        let val = 0;
        let elapsed = 0;
        let timer: ReturnType<typeof setTimeout>;

        const MAX = 600;
        const RAMP_UP_MS = 800;
        const RAMP_DOWN_MS = 1200;
        const TOTAL_RAMP_MS = RAMP_UP_MS + RAMP_DOWN_MS;

        const SPEED_START = 100;
        const SPEED_PEAK  = 18;
        const SPEED_END   = 50;

        const tick = () => {
            let delay: number;

            if (elapsed < RAMP_UP_MS) {
                const t = elapsed / RAMP_UP_MS;
                delay = SPEED_START + (SPEED_PEAK - SPEED_START) * (t * t);
            } else if (elapsed < TOTAL_RAMP_MS) {
                const t = (elapsed - RAMP_UP_MS) / RAMP_DOWN_MS;
                delay = SPEED_PEAK + (SPEED_END - SPEED_PEAK) * (1 - (1 - t) * (1 - t));
            } else {
                delay = SPEED_END;
            }

            const blurAmount = Math.max(0, ((SPEED_END - delay) / (SPEED_END - SPEED_PEAK)) * 5);

            const step = Math.max(1, Math.floor((SPEED_START / delay) * 4));
            val = Math.min(val + step, MAX);

            if (numRef.current) {
                numRef.current.textContent = val.toLocaleString();
                numRef.current.classList.remove('digit-tick');
                void numRef.current.offsetWidth;
                numRef.current.classList.add('digit-tick');
                numRef.current.style.filter = blurAmount > 0.3
                    ? `blur(${blurAmount.toFixed(1)}px)`
                    : 'none';
            }

            if (val >= MAX) {
                if (numRef.current) numRef.current.style.filter = 'none';
                if (supRef.current) supRef.current.classList.add('sup-visible');
                return;
            }

            elapsed += delay;
            timer = setTimeout(tick, delay);
        };

        tick();
        return () => clearTimeout(timer);
    }, []);

    return (
        <article className="stat-card">
            <div className="stat-num">
                <div style={{ display: 'flex', gap: '4px' }}>
                    <div ref={numRef}>0</div>
                    <sup ref={supRef} className="coffee-sup">+</sup>
                </div>
            </div>
            <div className="stat-label">Caffè consumati</div>
        </article>
    );
}