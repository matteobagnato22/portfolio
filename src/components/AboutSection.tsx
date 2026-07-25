import { useT } from '../i18n';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  const { aboutSectionText: t } = useT();
  return <section id="approach" className="section-shell method-section"><SectionHeader label={t.label} title={t.title} /><div className="method-copy">{t.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></section>;
}
