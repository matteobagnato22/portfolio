import { aboutSectionText, stats } from '../data/texts';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  return (
    <section id="about" className="section section-surface">
      <div className="container">
        <SectionHeader label={aboutSectionText.label} title={aboutSectionText.title} />
        <div className="about-grid">
          <div data-reveal className="about-bio reveal reveal-delay-1">
            {aboutSectionText.paragraphs.map((paragraph) => (
              <p key={paragraph} dangerouslySetInnerHTML={{ __html: paragraph }} />
            ))}
          </div>
          <div data-reveal className="stat-grid reveal reveal-delay-2">
            {stats.map((stat) => (
              <article key={stat.label} className="stat-card">
                <div className="stat-num">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
