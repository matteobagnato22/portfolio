import { useLang, useT } from '../i18n';
import homeImage from '../assets/financeflow/home.png';
import transactionsImage from '../assets/financeflow/transazioni.png';
import reportImage from '../assets/financeflow/report.png';

export function FinanceFlowProduct() {
  const { financeflow: t } = useT();
  const { lang, setLang } = useLang();
  return (
    <main className="case-page">
      <header className="case-nav"><a href="/#work">← {t.back}</a><span>FinanceFlow</span><button type="button" className="lang-toggle" onClick={() => setLang(lang === 'en' ? 'it' : 'en')}>{lang === 'en' ? 'IT' : 'EN'}</button></header>
      <section className="case-hero section-shell">
        <p className="kicker">{t.label}</p><h1>{t.title}</h1><p className="case-lead">{t.lead}</p>
        <div className="hero-actions"><a className="button button-primary" href="#case-contact">{t.contact}</a><a className="text-link" target="_blank" rel="noreferrer" href="https://newdemo-financeflow.matteobagnato.dev/">{t.demo}</a></div>
      </section>
      <figure className="case-image case-image-wide"><img src={homeImage} alt={t.imageAlt.home} width="1600" height="1000" fetchPriority="high" /><figcaption>01 — {t.imageAlt.home}</figcaption></figure>
      <section className="case-section section-shell"><p className="kicker">{t.overviewLabel}</p><div className="case-two-col"><h2>{t.overviewTitle}</h2><div>{t.overview.map((p) => <p key={p}>{p}</p>)}</div></div></section>
      <section className="case-section section-shell"><p className="kicker">{t.decisionsLabel}</p><h2>{t.decisionsTitle}</h2><div className="decision-list">{t.decisions.map((decision, index) => <article key={decision.title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{decision.title}</h3><p>{decision.text}</p></article>)}</div></section>
      <figure className="case-image case-image-mid"><img src={transactionsImage} alt={t.imageAlt.transactions} width="1600" height="900" loading="lazy" /><figcaption>02 — {t.imageAlt.transactions}</figcaption></figure>
      <section className="case-section section-shell"><p className="kicker">{t.architectureLabel}</p><h2>{t.architectureTitle}</h2><div className="architecture-list">{t.architecture.map((item) => <article key={item.label}><span>{item.label}</span><h3>{item.value}</h3><p>{item.text}</p></article>)}</div></section>
      <section className="case-section section-shell interface-section"><div><p className="kicker">{t.interfaceLabel}</p><h2>{t.interfaceTitle}</h2><p>{t.interfaceText}</p></div><figure className="case-image"><img src={reportImage} alt={t.imageAlt.report} width="1200" height="1500" loading="lazy" /><figcaption>03 — {t.imageAlt.report}</figcaption></figure></section>
      <section className="case-section section-shell"><p className="kicker">{t.constraintsLabel}</p><h2>{t.constraintsTitle}</h2><ul className="constraint-list">{t.constraints.map((constraint) => <li key={constraint}>{constraint}</li>)}</ul></section>
      <section id="case-contact" className="case-closing"><div className="section-shell"><p className="kicker">{t.closingLabel}</p><h2>{t.closingTitle}</h2><p>{t.closingLead}</p><a className="button button-primary" href="mailto:contact@matteobagnato.dev">{t.contact}</a></div></section>
    </main>
  );
}
