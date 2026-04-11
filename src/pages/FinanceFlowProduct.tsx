import { useEffect } from 'react';
import { Cursor } from '../components/Cursor';
import { useCursor } from '../hooks/useCursor';
import homeImage from '../assets/financeflow/home.png';
import reportImage from '../assets/financeflow/report.png';
import transactionsImage from '../assets/financeflow/transazioni.png';

const platformFeatures = [
  {
    index: '01',
    title: 'Controllo delle spese',
    description:
      'Monitora ogni transazione e organizza le spese per categoria. Comprendi immediatamente dove va il denaro, mese dopo mese.',
  },
  {
    index: '02',
    title: 'Calendario finanziario',
    description:
      'Visualizza scadenze, addebiti ricorrenti e movimenti futuri. Anticipa le uscite e pianifica con più lucidità.',
  },
  {
    index: '03',
    title: 'Analisi dei dati',
    description:
      'Dashboard e report per individuare pattern di spesa, trend mensili e distribuzione delle categorie nel tempo.',
  },
  {
    index: '04',
    title: 'Gestione categorie',
    description:
      'Sistema flessibile per organizzare le operazioni e mantenere una struttura coerente dei dati finanziari.',
  },
];

const architectureItems = [
  {
    label: 'Backend',
    value: 'Java · Spring Boot',
    description: 'API REST per stabilità e gestione robusta dei dati.',
  },
  {
    label: 'Frontend',
    value: 'React',
    description: 'Interfaccia progettata per lettura immediata dei dati.',
  },
  {
    label: 'Database',
    value: 'Relazionale',
    description: 'Struttura ottimizzata per analisi temporali e insight.',
  },
  {
    label: 'Infrastruttura',
    value: 'Docker',
    description: 'Ambienti isolati e deploy rapidi e ripetibili.',
  },
];

const audiences = [
  {
    title: 'Utenti avanzati',
    description:
      'Chi vuole analizzare il proprio comportamento finanziario nel tempo e prendere decisioni basate sui dati.',
  },
  {
    title: 'Piccoli team',
    description:
      'Organizzazioni che necessitano di una visione chiara e condivisa delle finanze operative.',
  },
];

function useFinanceFlowReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.ff-reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function ImageSlot({
  label,
  aspectRatio = '16/9',
  className = '',
  src,
}: {
  label: string;
  aspectRatio?: string;
  className?: string;
  src: string;
}) {
  return (
    <div className={`ff-image-wrap ${className}`} style={{ aspectRatio }}>
      <img src={src} alt={label} />
    </div>
  );
}

export function FinanceFlowProduct() {
  useCursor();
  useFinanceFlowReveal();

  return (
    <>
      <Cursor />
      <div className="ff-page">
      <div className="container">
        <div className="ff-topbar">
          <a className="ff-back" href="/">
            ← Torna al portfolio
          </a>
          <span className="ff-topbar-title">FinanceFlow</span>
        </div>
      </div>

      <section className="ff-hero">
        <span className="ff-hero-bg-text" aria-hidden>
          FF
        </span>
        <div className="container ff-hero-inner ff-reveal">
          <div>
            <span className="ff-chip">
              <span className="ff-chip-dot" />
              Prodotto · 2023
            </span>

            <p className="ff-eyebrow">Finance Flow</p>

            <h1 className="ff-h1">
              Finance
              <br />
              <span className="word-accent">Flow.</span>
            </h1>

            <p className="ff-lead">
              Una piattaforma per trasformare la gestione finanziaria in un sistema leggibile,
              strutturato e orientato alle decisioni.
            </p>

            <div className="ff-btn-row">
              <a className="ff-btn ff-btn-primary" href="#panoramica">
                Esplora la piattaforma
              </a>
              <a className="ff-btn ff-btn-outline" href="#tecnologia">
                Architettura
              </a>
            </div>
          </div>

          <ImageSlot label="Dashboard" aspectRatio="4/3" src={homeImage} />
        </div>
      </section>

      <hr className="ff-divider" />

      <section id="panoramica" className="ff-section">
        <div className="container ff-reveal">
          <p className="ff-eyebrow">Visione</p>
          <h2 className="ff-h2">
            Dati chiari.
            <br />
            Decisioni migliori.
          </h2>
          <div className="ff-body">
            <p>
              Molti strumenti permettono di registrare entrate e uscite, ma pochi riescono a
              raccontare con precisione come cambia il comportamento finanziario nel tempo.
            </p>
            <p>
              FinanceFlow è progettato attorno ai dati: transazioni, categorie, calendario e report
              collaborano per creare un ambiente operativo leggibile, ordinato e utile anche nella
              pianificazione futura.
            </p>
            <p>
              L&apos;obiettivo non è solo registrare, ma anche capire. E capire significa poter decidere
              meglio.
            </p>
          </div>
        </div>
      </section>

      <hr className="ff-divider" />

      <section id="funzionalita" className="ff-section">
        <div className="container">
          <div className="ff-section-head ff-reveal">
            <div>
              <p className="ff-eyebrow">Funzionalità</p>
              <h2 className="ff-h2">Cosa puoi fare con FinanceFlow</h2>
            </div>
            <p className="ff-body">
              Ogni area del prodotto è pensata per rendere più semplice il controllo delle
              operazioni, la lettura dei movimenti e la comprensione dei dati nel tempo.
            </p>
          </div>

          <ul className="ff-features">
            {platformFeatures.map((feature, index) => (
              <li
                key={feature.index}
                className={`ff-feature-item ff-reveal ff-reveal-d${Math.min(index + 1, 3)}`}
              >
                <span className="ff-feature-num">{feature.index}</span>
                <h3 className="ff-feature-title">{feature.title}</h3>
                <p className="ff-feature-desc">{feature.description}</p>
              </li>
            ))}
          </ul>

          <div className="ff-reveal ff-media">
            <ImageSlot label="Transazioni" aspectRatio="16/9" src={transactionsImage}/>
          </div>
        </div>
      </section>

      <hr className="ff-divider" />

      <section id="tecnologia" className="ff-section">
        <div className="container">
          <div className="ff-reveal ff-section-head">
            <div>
              <p className="ff-eyebrow">Tecnologia</p>
              <h2 className="ff-h2">Architettura della piattaforma</h2>
            </div>
          </div>

          <div className="ff-arch-grid ff-reveal ff-reveal-d1">
            {architectureItems.map((item) => (
              <div key={item.label} className="ff-arch-cell">
                <p className="ff-arch-label">{item.label}</p>
                <p className="ff-arch-value">{item.value}</p>
                <p className="ff-arch-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="ff-divider" />

      <section className="ff-section">
        <div className="container">
          <div className="ff-reveal ff-section-head">
            <div>
              <p className="ff-eyebrow">Destinatari</p>
              <h2 className="ff-h2">Per chi è FinanceFlow</h2>
            </div>
          </div>

          <div className="ff-audience-grid">
            {audiences.map((audience, index) => (
              <article
                key={audience.title}
                className={`ff-audience-card ff-reveal ff-reveal-d${index + 1}`}
              >
                <span className="ff-audience-bg-num" aria-hidden>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="ff-audience-title">{audience.title}</h3>
                <p className="ff-audience-desc">{audience.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <hr className="ff-divider" />

      <section className="ff-section">
        <div className="container ff-philosophy ff-reveal">
          <div>
            <p className="ff-eyebrow">Filosofia</p>
            <blockquote className="ff-blockquote">
              &quot;Le decisioni finanziarie migliori nascono da dati chiari.&quot;
            </blockquote>
            <div className="ff-body">
              <p>
                FinanceFlow non è progettato soltanto per registrare spese, ma per trasformare i
                dati economici in informazioni utili e azionabili.
              </p>
              <p>
                L&apos;obiettivo è rendere immediatamente leggibili i pattern che influenzano la
                gestione del denaro, e farlo con un&apos;interfaccia che <strong>non richiede formazione</strong>.
              </p>
            </div>
          </div>
          <ImageSlot label="Report" aspectRatio="4/5" src={reportImage} />
        </div>
      </section>

      <hr className="ff-divider" />

      <section className="ff-cta ff-reveal">
        <div className="container">
          <p className="ff-eyebrow">Inizia</p>
          <h2 className="ff-cta-title">
            Prendi il controllo
            <br />
            <span className="word-accent">delle tue finanze.</span>
          </h2>
          <div className="ff-btn-row ff-cta-actions">
            <a className="ff-btn ff-btn-primary" href="/#projects">
              Torna ai progetti
            </a>
            <a
              className="ff-btn ff-btn-outline"
              href="https://newdemo-financeflow.matteobagnato.dev/"
              target="_blank"
              rel="noreferrer"
            >
              Prova il prodotto
            </a>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}
