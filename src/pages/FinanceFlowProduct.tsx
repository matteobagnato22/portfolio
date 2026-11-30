import { Footer } from '../components/Footer';
import { LanguageToggle } from '../components/Navbar';
import { demoUrl, financeFlowName, useT } from '../i18n';

export function FinanceFlowProduct() {
  const { financeflow, siteText } = useT();

  return (
    <>
      <a className="skip-link" href="#case-main">{siteText.skipToContent}</a>
      <header className="shell site-header">
        <nav className="page-nav" aria-label={siteText.navLabel}>
          <a href="/#work">{financeflow.back}</a>
          <LanguageToggle />
        </nav>
      </header>
      <main id="case-main" className="shell" tabIndex={-1}>
        <article className="case-article">
          <header className="intro case-intro">
            <h1>{financeFlowName}</h1>
            <div>
              <p className="lede">{financeflow.lead}</p>
              <div className="link-row">
                <a className="action" href={demoUrl} target="_blank" rel="noreferrer">{financeflow.demo}</a>
              </div>
            </div>
          </header>
          {financeflow.sections.map(({ heading, text }) => (
            <section className="section case-section" key={heading}>
              <h2>{heading}</h2>
              <p>{text}</p>
            </section>
          ))}
          <footer className="section">
            <a className="action" href="/#work">{financeflow.back}</a>
          </footer>
        </article>
      </main>
      <Footer />
    </>
  );
}
