import { Reveal } from './Reveal';

type SectionHeaderProps = {
  label: string;
  title: string;
  centered?: boolean;
};

export function SectionHeader({ label, title, centered = false }: SectionHeaderProps) {
  return (
    <Reveal className={`reveal ${centered ? 'section-header-centered' : ''}`}>
      <p className={`label ${centered ? 'label-centered' : ''}`}>{label}</p>
      <h2
        className="section-title"
        dangerouslySetInnerHTML={{ __html: title.replace(/\n/g, '<br />') }}
      />
    </Reveal>
  );
}
