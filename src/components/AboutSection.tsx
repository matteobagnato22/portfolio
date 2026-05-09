import { useT } from '../i18n';
import { SectionHeader } from './SectionHeader';
import { CoffeeCounter } from './CoffeeCounter';
import { Reveal } from './Reveal';

export function AboutSection() {
  const { aboutSectionText, stats } = useT();
  return (
    <section id="about" className="section section-surface">
      <div className="container">
        <SectionHeader label={aboutSectionText.label} title={aboutSectionText.title} />
        <div className="about-grid">
          <Reveal className="about-bio reveal reveal-delay-1">
            {aboutSectionText.paragraphs.map((paragraph) => (
                <p key={paragraph} dangerouslySetInnerHTML={{__html: paragraph}}/>
            ))}
          </Reveal>
          <Reveal className="stat-grid reveal reveal-delay-2">
            {stats.map((stat) => (
                <article key={stat.label} className="stat-card">
                  <div className="stat-num">{stat.value}<sup>{stat.sup}</sup></div>
                  <div className="stat-label">{stat.label}</div>
                </article>
            ))}
            <CoffeeCounter />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
