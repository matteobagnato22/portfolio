import { useT } from '../i18n';
import { SectionHeader } from './SectionHeader';

export function ExperienceSection() {
  const { experiences, experienceSectionText: t } = useT();
  return <section id="experience" className="section-shell experience-section"><SectionHeader label={t.label} title={t.title} intro={t.intro} /><div className="experience-list">{experiences.map((item) => <article key={item.period}><div className="experience-period">{item.period}<span>{item.active ? t.activeBadge : ''}</span></div><div><h3>{item.role}</h3><p className="experience-company">{item.company}</p><p>{item.description}</p><div className="tech-list">{item.tech.map((tech) => <span key={tech}>{tech}</span>)}</div></div></article>)}</div></section>;
}
