import { Cursor } from '../components/Cursor';
import { Reveal } from '../components/Reveal';
import { useCursor } from '../hooks/useCursor';
import { useLang, useT } from '../i18n';
import homeImage from '../assets/financeflow/home.png';
import reportImage from '../assets/financeflow/report.png';
import transactionsImage from '../assets/financeflow/transazioni.png';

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
  const { financeflow: t } = useT();
  const { lang, setLang } = useLang();

  return (
    <>
      <Cursor />
      <div className="ff-page">
      <div className="container">
        <div className="ff-topbar">
          <a className="ff-back" href="/">
            {t.topbarBack}
          </a>
          <span className="ff-topbar-title">FinanceFlow</span>
          <button
            type="button"
            className="lang-toggle ff-lang-toggle"
            onClick={() => setLang(lang === 'en' ? 'it' : 'en')}
            aria-label={lang === 'en' ? 'Switch to Italian' : 'Switch to English'}
            data-cursor-label={lang === 'en' ? 'IT' : 'EN'}
          >
            <span className={`lang-opt ${lang === 'en' ? 'active' : ''}`}>EN</span>
            <span className="lang-sep">/</span>
            <span className={`lang-opt ${lang === 'it' ? 'active' : ''}`}>IT</span>
          </button>
        </div>
      </div>

      <section className="ff-hero">
        <span className="ff-hero-bg-text" aria-hidden>
          FF
        </span>
        <Reveal className="container ff-hero-inner ff-reveal">
          <div>
            <span className="ff-chip">
              <span className="ff-chip-dot" />
              {t.productLabel}
            </span>

            <p className="ff-eyebrow">{t.eyebrowProduct}</p>

            <h1 className="ff-h1">
              {t.heroLine1}
              <br />
              <span className="word-accent">{t.heroLine2}</span>
            </h1>

            <p className="ff-lead">{t.heroLead}</p>

            <div className="ff-btn-row">
              <a className="ff-btn ff-btn-primary" href="#panoramica">
                {t.ctaExplore}
              </a>
              <a className="ff-btn ff-btn-outline" href="#tecnologia">
                {t.ctaArchitecture}
              </a>
            </div>
          </div>

          <ImageSlot label={t.altDashboard} aspectRatio="4/3" src={homeImage} />
        </Reveal>
      </section>

      <hr className="ff-divider" />

      <section id="panoramica" className="ff-section">
        <Reveal className="container ff-reveal">
          <p className="ff-eyebrow">{t.visionEyebrow}</p>
          <h2 className="ff-h2">
            {t.visionTitleLine1}
            <br />
            {t.visionTitleLine2}
          </h2>
          <div className="ff-body">
            {t.visionParas.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </Reveal>
      </section>

      <hr className="ff-divider" />

      <section id="funzionalita" className="ff-section">
        <div className="container">
          <Reveal className="ff-section-head ff-reveal">
            <div>
              <p className="ff-eyebrow">{t.featuresEyebrow}</p>
              <h2 className="ff-h2">{t.featuresTitle}</h2>
            </div>
            <p className="ff-body">{t.featuresLead}</p>
          </Reveal>

          <ul className="ff-features">
            {t.platformFeatures.map((feature, index) => (
              <Reveal
                as="li"
                key={feature.index}
                className={`ff-feature-item ff-reveal ff-reveal-d${Math.min(index + 1, 3)}`}
              >
                <span className="ff-feature-num">{feature.index}</span>
                <h3 className="ff-feature-title">{feature.title}</h3>
                <p className="ff-feature-desc">{feature.description}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal className="ff-reveal ff-media">
            <ImageSlot label={t.altTransactions} aspectRatio="16/9" src={transactionsImage} />
          </Reveal>
        </div>
      </section>

      <hr className="ff-divider" />

      <section id="tecnologia" className="ff-section">
        <div className="container">
          <Reveal className="ff-reveal ff-section-head">
            <div>
              <p className="ff-eyebrow">{t.techEyebrow}</p>
              <h2 className="ff-h2">{t.techTitle}</h2>
            </div>
          </Reveal>

          <Reveal className="ff-arch-grid ff-reveal ff-reveal-d1">
            {t.architectureItems.map((item) => (
              <div key={item.label} className="ff-arch-cell">
                <p className="ff-arch-label">{item.label}</p>
                <p className="ff-arch-value">{item.value}</p>
                <p className="ff-arch-desc">{item.description}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <hr className="ff-divider" />

      <section className="ff-section">
        <div className="container">
          <Reveal className="ff-reveal ff-section-head">
            <div>
              <p className="ff-eyebrow">{t.audienceEyebrow}</p>
              <h2 className="ff-h2">{t.audienceTitle}</h2>
            </div>
          </Reveal>

          <div className="ff-audience-grid">
            {t.audiences.map((audience, index) => (
              <Reveal
                as="article"
                key={audience.title}
                className={`ff-audience-card ff-reveal ff-reveal-d${index + 1}`}
              >
                <span className="ff-audience-bg-num" aria-hidden>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="ff-audience-title">{audience.title}</h3>
                <p className="ff-audience-desc">{audience.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <hr className="ff-divider" />

      <section className="ff-section">
        <Reveal className="container ff-philosophy ff-reveal">
          <div>
            <p className="ff-eyebrow">{t.philosophyEyebrow}</p>
            <blockquote className="ff-blockquote">{t.philosophyQuote}</blockquote>
            <div className="ff-body">
              {t.philosophyParas.map((para) => (
                <p key={para} dangerouslySetInnerHTML={{ __html: para }} />
              ))}
            </div>
          </div>
          <ImageSlot label={t.altReport} aspectRatio="4/5" src={reportImage} />
        </Reveal>
      </section>

      <hr className="ff-divider" />

      <Reveal as="section" className="ff-cta ff-reveal">
        <div className="container">
          <p className="ff-eyebrow">{t.ctaSectionEyebrow}</p>
          <h2 className="ff-cta-title">
            {t.ctaTitleLine1}
            <br />
            <span className="word-accent">{t.ctaTitleLine2}</span>
          </h2>
          <div className="ff-btn-row ff-cta-actions">
            <a className="ff-btn ff-btn-primary" href="/#projects">
              {t.ctaBack}
            </a>
            <a
              className="ff-btn ff-btn-outline"
              href="https://newdemo-financeflow.matteobagnato.dev/"
              target="_blank"
              rel="noreferrer"
            >
              {t.ctaTryProduct}
            </a>
          </div>
        </div>
      </Reveal>
      </div>
    </>
  );
}
