import { Footer } from '../components/Footer';
import { useLang, useT } from '../i18n';

export function FinanceFlowProduct() {
  const { financeflow: t, siteText } = useT();
  const { lang, setLang } = useLang();

  return (
    <>
      <a className="skip-link" href="#case-main">{siteText.skipToContent}</a>
      <main id="case-main" className="case-page">
        <header className="case-nav" aria-label={siteText.navLabel}>
          <a href="/#work">← {t.back}</a>
          <span>FinanceFlow</span>
          <button type="button" className="lang-toggle" aria-label={lang === 'en' ? siteText.switchToIt : siteText.switchToEn} title={siteText.languageLabel} onClick={() => setLang(lang === 'en' ? 'it' : 'en')}>
            {lang === 'en' ? 'IT' : 'EN'}
          </button>
        </header>

        <section className="case-hero section-shell">
          <p className="kicker">{t.label}</p>
          <h1>{t.title}</h1>
          <p className="case-lead">{t.lead}</p>
          <div className="hero-actions">
            <a className="button button-primary" target="_blank" rel="noreferrer" href="https://newdemo-financeflow.matteobagnato.dev/">{t.demo}</a>
            <a className="text-link" href="mailto:contact@matteobagnato.dev">{t.contact}</a>
          </div>
        </section>

        <section className="case-section section-shell">
          <p className="kicker">{t.overviewLabel}</p>
          <div className="case-two-col">
            <h2>{t.overviewTitle}</h2>
            <div>{t.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </div>
        </section>

        <section className="case-section section-shell">
          <p className="kicker">{t.decisionsLabel}</p>
          <h2>{t.decisionsTitle}</h2>
          <div className="decision-list">{t.decisions.map((decision, index) => <article key={decision.title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{decision.title}</h3><p>{decision.text}</p></article>)}</div>
        </section>

        <section className="case-section section-shell">
          <p className="kicker">{t.architectureLabel}</p>
          <h2>{t.architectureTitle}</h2>
          <div className="architecture-list">{t.architecture.map((item) => <article key={item.label}><span>{item.label}</span><h3>{item.value}</h3><p>{item.text}</p></article>)}</div>
        </section>

        <section className="case-section section-shell">
          <p className="kicker">{t.interfaceLabel}</p>
          <h2>{t.interfaceTitle}</h2>
          <p className="case-lead">{t.interfaceText}</p>
        </section>

        <section className="case-section section-shell">
          <p className="kicker">{t.constraintsLabel}</p>
          <h2>{t.constraintsTitle}</h2>
          <ul className="constraint-list">{t.constraints.map((constraint) => <li key={constraint}>{constraint}</li>)}</ul>
        </section>

        <section id="case-contact" className="case-closing">
          <div className="section-shell">
            <p className="kicker">{t.closingLabel}</p>
            <h2>{t.closingTitle}</h2>
            <p>{t.closingLead}</p>
            <a className="button button-primary" href="mailto:contact@matteobagnato.dev">{t.contact}</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
