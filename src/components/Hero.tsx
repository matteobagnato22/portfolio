import { useT } from '../i18n';

export function Hero() {
  const { heroText } = useT();
  return (
    <section id="top" className="hero section-shell">
      <div className="hero-index" aria-hidden="true">01</div>
      <div className="hero-copy">
        <p className="kicker">{heroText.kicker}</p>
        <h1>{heroText.title}</h1>
        <p className="hero-lead">{heroText.lead}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#contact">{heroText.ctaContact}</a>
          <a className="text-link" href="#work">{heroText.ctaWork}</a>
        </div>
      </div>
      <aside className="hero-note">
        <span>{heroText.noteLabel}</span>
        <p>{heroText.note}</p>
      </aside>
    </section>
  );
}
