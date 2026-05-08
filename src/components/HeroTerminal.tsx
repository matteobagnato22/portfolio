import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

type Line =
  | { kind: 'prompt'; text: string }
  | { kind: 'out'; text: string; tone?: 'ok' | 'warn' | 'dim' | 'accent' }
  | { kind: 'spacer' };

const SCRIPT: Array<
  | { type: 'cmd'; text: string; pause?: number }
  | { type: 'out'; text: string; tone?: 'ok' | 'warn' | 'dim' | 'accent'; pause?: number }
  | { type: 'spacer'; pause?: number }
> = [
  { type: 'cmd', text: 'whoami', pause: 320 },
  { type: 'out', text: 'matteo@dev → fullstack, Roma · IT', tone: 'dim', pause: 220 },
  { type: 'spacer', pause: 120 },
  { type: 'cmd', text: 'cat ~/.stack', pause: 360 },
  { type: 'out', text: 'java 17 · spring-boot · postgres', tone: 'accent', pause: 90 },
  { type: 'out', text: 'react 19 · typescript · vite', tone: 'accent', pause: 90 },
  { type: 'out', text: 'docker · k8s · camunda', tone: 'accent', pause: 220 },
  { type: 'spacer', pause: 140 },
  { type: 'cmd', text: 'systemctl status matteo.service', pause: 380 },
  { type: 'out', text: '● matteo.service - available for hire', tone: 'ok', pause: 60 },
  { type: 'out', text: '   Active: running (since 2023)', tone: 'dim', pause: 60 },
  { type: 'out', text: '   Loaded: ~/principles/keep-it-simple.md', tone: 'dim', pause: 240 },
  { type: 'spacer', pause: 200 },
  { type: 'cmd', text: 'echo "scrivimi ↗"', pause: 240 },
  { type: 'out', text: 'scrivimi ↗', tone: 'warn', pause: 1400 },
];

const PROMPT_PREFIX = 'matteo@portfolio:~$ ';

export function HeroTerminal() {
  const [lines, setLines] = useState<Line[]>([]);
  const [typing, setTyping] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [booted, setBooted] = useState(false);
  const reduced = useReducedMotion();
  const stepRef = useRef(0);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) {
      setLines([
        { kind: 'prompt', text: 'whoami' },
        { kind: 'out', text: 'matteo@dev → fullstack, Roma · IT', tone: 'dim' },
        { kind: 'prompt', text: 'cat ~/.stack' },
        { kind: 'out', text: 'java 17 · spring-boot · postgres', tone: 'accent' },
        { kind: 'out', text: 'react 19 · typescript · vite', tone: 'accent' },
        { kind: 'out', text: 'systemctl status matteo.service' },
        { kind: 'out', text: '● running (since 2023) — available for hire', tone: 'ok' },
      ]);
      setBooted(true);
      return;
    }

    const bootDelay = window.setTimeout(() => setBooted(true), 800);
    return () => window.clearTimeout(bootDelay);
  }, [reduced]);

  useEffect(() => {
    if (!booted || reduced) {
      return;
    }

    let cancelled = false;
    let timer: number | undefined;

    const runStep = async () => {
      if (cancelled || stepRef.current >= SCRIPT.length) {
        if (stepRef.current >= SCRIPT.length) {
          stepRef.current = 0;
          setLines([]);
          timer = window.setTimeout(runStep, 1200);
        }
        return;
      }

      const step = SCRIPT[stepRef.current];

      if (step.type === 'cmd') {
        for (let i = 0; i <= step.text.length; i++) {
          if (cancelled) return;
          setTyping(step.text.slice(0, i));
          await wait(38 + Math.random() * 40);
        }
        await wait(step.pause ?? 200);
        if (cancelled) return;
        setLines((prev) => [...prev, { kind: 'prompt', text: step.text }]);
        setTyping('');
      } else if (step.type === 'out') {
        await wait(step.pause ?? 100);
        if (cancelled) return;
        setLines((prev) => [...prev, { kind: 'out', text: step.text, tone: step.tone }]);
      } else {
        await wait(step.pause ?? 100);
        if (cancelled) return;
        setLines((prev) => [...prev, { kind: 'spacer' }]);
      }

      stepRef.current += 1;
      timer = window.setTimeout(runStep, 30);
    };

    runStep();

    return () => {
      cancelled = true;
      if (timer) window.clearTimeout(timer);
    };
  }, [booted, reduced]);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setShowCursor((c) => !c), 540);
    return () => window.clearInterval(id);
  }, [reduced]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [lines.length, typing]);

  return (
    <div className="hero-term" aria-hidden="true">
      <header className="ht-bar">
        <div className="ht-dots">
          <span className="ht-dot d-r" />
          <span className="ht-dot d-y" />
          <span className="ht-dot d-g" />
        </div>
        <span className="ht-title">~ /matteo · zsh</span>
        <span className="ht-meta">
          <span className="ht-led" />
          live
        </span>
      </header>
      <div ref={bodyRef} className="ht-body">
        {!booted && !reduced && (
          <div className="ht-boot">
            <span className="ht-boot-line">[OK] init session</span>
            <span className="ht-boot-line">[OK] mounting /home/matteo</span>
            <span className="ht-boot-line">[OK] loading shell</span>
          </div>
        )}
        {lines.map((line, idx) => {
          if (line.kind === 'spacer') {
            return <div key={idx} className="ht-spacer" />;
          }
          if (line.kind === 'prompt') {
            return (
              <div key={idx} className="ht-line ht-cmd">
                <span className="ht-prompt">{PROMPT_PREFIX}</span>
                <span>{line.text}</span>
              </div>
            );
          }
          return (
            <div key={idx} className={`ht-line ht-out tone-${line.tone ?? 'normal'}`}>
              {line.text}
            </div>
          );
        })}
        {booted && !reduced && (
          <div className="ht-line ht-cmd ht-active">
            <span className="ht-prompt">{PROMPT_PREFIX}</span>
            <span>{typing}</span>
            <span className={`ht-caret ${showCursor ? 'on' : ''}`} />
          </div>
        )}
      </div>
    </div>
  );
}

function wait(ms: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, ms));
}
