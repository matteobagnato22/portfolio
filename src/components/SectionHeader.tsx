type Props = { label: string; title: string; intro?: string };

export function SectionHeader({ label, title, intro }: Props) {
  return (
    <header className="section-header">
      <p className="kicker">{label}</p>
      <div>
        <h2>{title}</h2>
        {intro ? <p>{intro}</p> : null}
      </div>
    </header>
  );
}
