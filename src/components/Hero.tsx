import { useT } from '../i18n';

export function Hero() {
  const { heroText } = useT();
  return (
    <section id="top" className="hero">
      <div className="hero-copy hero-inner">
        <p className="kicker">{heroText.kicker}</p>
        <h1>{heroText.title}</h1>
        <div className="hero-actions">
          <a className="button button-primary" href="#contact">{heroText.ctaContact}</a>
        </div>
      </div>
    </section>
  );
}
