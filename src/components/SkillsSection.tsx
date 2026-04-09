import {
  architectureItems,
  devopsTools,
  marqueePrimary,
  marqueeSecondary,
  skillBars,
  testingTools,
} from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function SkillsSection() {
  return (
    <section id="skills" className="section section-bg">
      <div className="container">
        <SectionHeader label="Stack tecnico" title={'Strumenti che\npadroneggio.'} />
        <div className="bento">
          <article data-reveal className="bento-card b1 reveal reveal-delay-1">
            <p className="bento-title">Proficiency</p>
            <div className="skill-bars" id="skill-bars">
              {skillBars.map((skill) => (
                <div key={skill.label} className="sb-row">
                  <span className="sb-name">{skill.label}</span>
                  <div className="sb-track">
                    <div
                      className={`sb-fill fill-${skill.tone}`}
                      data-skill-fill={skill.value}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="sb-pct">{skill.value}%</span>
                </div>
              ))}
            </div>
          </article>

          <article data-reveal className="bento-card b2 reveal reveal-delay-2 quote-card">
            <p className="quote-text">
              "Il codice viene letto molto piu spesso di quanto venga scritto.
              <em> Scrivilo per le persone</em>, non per il compilatore."
            </p>
            <p className="quote-attr">Principio guida quotidiano</p>
          </article>

          <article data-reveal className="bento-card b3 reveal">
            <p className="bento-title">Architetture</p>
            <div className="arch-items">
              {architectureItems.map((item) => (
                <div key={item} className="arch-item">
                  <span>⬡</span>
                  {item}
                </div>
              ))}
            </div>
          </article>

          <article data-reveal className="bento-card b4 reveal reveal-delay-1">
            <p className="bento-title">DevOps &amp; Tools</p>
            <div className="tech-cloud">
              {devopsTools.map((item) => (
                <span key={item} className="t-pill">
                  {item}
                </span>
              ))}
            </div>
          </article>

          <article data-reveal className="bento-card b5 reveal reveal-delay-2">
            <p className="bento-title">Testing</p>
            <div className="tech-cloud">
              {testingTools.map((item) => (
                <span key={item} className="t-pill">
                  {item}
                </span>
              ))}
            </div>
          </article>

          <div data-reveal className="b6 reveal">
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
          </div>
        </div>
      </div>
    </section>
  );
}
