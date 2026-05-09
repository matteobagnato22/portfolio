import { useT } from '../i18n';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';

export function ExperienceSection() {
  const { experiences, experienceSectionText } = useT();
  return (
    <section id="experience" className="section section-bg">
      <div className="container">
        <SectionHeader label={experienceSectionText.label} title={experienceSectionText.title} />
        <div className="exp-grid">
          <Reveal className="exp-years reveal-left">
            <p className="timeline-label">{experienceSectionText.timelineLabel}</p>
            {experiences.map((experience) => (
              <div
                key={experience.period}
                className={`exp-year-item ${experience.active ? 'active' : ''}`}
              >
                {experience.period}
              </div>
            ))}
          </Reveal>
          <div className="exp-list">
            {experiences.map((experience, index) => (
              <Reveal
                as="article"
                key={experience.period}
                className={`exp-item reveal ${index > 0 ? `reveal-delay-${index}` : ''}`}
              >
                <div className="exp-meta">
                  <span className="exp-period">{experience.period}</span>
                  {experience.active ? (
                    <span className="exp-badge">{experienceSectionText.activeBadge}</span>
                  ) : null}
                </div>
                <div className="exp-role">{experience.role}</div>
                <div className="exp-company">{experience.company}</div>
                <div className="exp-desc">{experience.description}</div>
                <div className="exp-tags">
                  {experience.tech.map((item) => (
                    <span key={item} className="tech-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
