import { useEffect, useState } from 'react';
import { useT } from '../i18n';
import type { SkillBar } from '../types';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';

export function SkillsSection() {
  const {
    architectureItems,
    devopsTools,
    marqueePrimary,
    marqueeSecondary,
    skillBars,
    skillsSectionText,
    testingTools,
  } = useT();
  return (
    <section id="skills" className="section section-bg">
      <div className="container">
        <SectionHeader label={skillsSectionText.label} title={skillsSectionText.title} />
        <div className="bento">
          <Reveal as="article" data-cursor-code className="bento-card b1 reveal reveal-delay-1">
            <div className="skill-meta">
              <span className="skill-meta-left">
                <span className="skill-meta-led" />
                ~/proficiency.log
              </span>
              <UptimeMeta />
            </div>
            <div className="skill-bars" id="skill-bars">
              {skillBars.map((skill) => (
                <SkillBarRow key={skill.label} skill={skill} />
              ))}
            </div>
          </Reveal>

          <Reveal as="article" className="bento-card b2 reveal reveal-delay-2 quote-card">
            <p className="quote-text" dangerouslySetInnerHTML={{ __html: skillsSectionText.quote }} />
          </Reveal>

          <Reveal as="article" className="bento-card b3 reveal">
            <p className="bento-title">{skillsSectionText.architectureTitle}</p>
            <div className="arch-items">
              {architectureItems.map((item) => (
                <div key={item} className="arch-item">
                  <span>⬡</span>
                  {item}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal as="article" className="bento-card b4 reveal reveal-delay-1">
            <p className="bento-title">{skillsSectionText.devopsTitle}</p>
            <div className="tech-cloud">
              {devopsTools.map((item) => (
                <span key={item} className="t-pill">
                  {item}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal as="article" className="bento-card b5 reveal reveal-delay-2">
            <p className="bento-title">{skillsSectionText.testingTitle}</p>
            <div className="tech-cloud">
              {testingTools.map((item) => (
                <span key={item} className="t-pill">
                  {item}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal className="b6 reveal">
            <div className="marquee-wrap">
              <div className="skills-row sr1">
                {[...marqueePrimary, ...marqueePrimary].map((item, index) => (
                  <span key={`${item}-${index}`} className="s-pill">
                    {item}
                  </span>
                ))}
              </div>
              <div className="skills-row sr2">
                {[...marqueeSecondary, ...marqueeSecondary].map((item, index) => (
                  <span key={`${item}-${index}`} className="s-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function SkillBarRow({ skill }: { skill: SkillBar }) {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const node = document.getElementById('skill-bars');
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setArmed(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const displayValue = armed ? skill.value : 0;

  return (
    <div className="sb-row">
      <span className="sb-name">{skill.label}</span>
      <div className="sb-track">
        <div
          className={`sb-fill fill-${skill.tone}`}
          style={{ width: `${displayValue}%` }}
          aria-hidden="true"
        />
      </div>
      <span className="sb-pct">
        <span className="sb-pct-num">{skill.value}%</span>
      </span>
    </div>
  );
}

function UptimeMeta() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 1000);
    return () => window.clearInterval(id);
  }, []);
  void tick;
  const now = new Date();
  const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  return <span className="skill-meta-right">uptime · {time}</span>;
}

function pad(value: number) {
  return value.toString().padStart(2, '0');
}
