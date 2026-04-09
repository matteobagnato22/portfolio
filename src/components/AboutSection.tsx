import { stats } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  return (
    <section id="about" className="section section-surface">
      <div className="container">
        <SectionHeader label="Chi sono" title={'Ingegneria solida.\nDesign che respira.'} />
        <div className="about-grid">
          <div data-reveal className="about-bio reveal reveal-delay-1">
            <p>
              Sono uno sviluppatore software con una solida base su{' '}
              <strong>Java &amp; Spring Boot</strong> per architetture backend scalabili e{' '}
              <strong>React + TypeScript</strong> per interfacce utente che funzionano davvero.
            </p>
            <p>
              Credo nel <strong>clean code</strong>, nei test automatizzati e nel fatto che ogni
              decisione tecnica debba avere un perche. Ho lavorato su sistemi in produzione con
              milioni di richieste al giorno e su side project che mi hanno insegnato piu di
              qualsiasi corso.
            </p>
            <p>
              Sono di <strong>Roma</strong>, lavoro in remoto e sono sempre disponibile per una
              buona conversazione tecnica.
            </p>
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
