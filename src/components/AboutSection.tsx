import { stats } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  return (
    <section id="about" className="section section-surface">
      <div className="container">
        <SectionHeader label="Chi sono" title={'Sviluppatore software.\nApplicazioni che funzionano.'} />
        <div className="about-grid">
          <div data-reveal className="about-bio reveal reveal-delay-1">
            <p>
              Sono uno sviluppatore software con focus su <strong>Java &amp; Spring Boot</strong> lato backend e{' '}
              <strong>React + TypeScript</strong> lato frontend. Lavoro principalmente su applicazioni
              enterprise, dove oltre a sviluppare nuove funzionalità mi capita spesso di mettere mano a
              codice esistente e migliorarlo.
            </p>

            <p>
              Mi piace capire come funzionano davvero le cose: dalle query SQL fino ai flussi applicativi.
              Negli ultimi progetti ho lavorato su integrazioni, ottimizzazioni e rilasci in ambienti reali,
              dove stabilità e performance fanno la differenza.
            </p>

            <p>
              Fuori dal lavoro continuo a sperimentare con progetti personali. Sono di <strong>Roma</strong> e
              quando capita mi fa sempre piacere confrontarmi su idee, codice o soluzioni.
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
