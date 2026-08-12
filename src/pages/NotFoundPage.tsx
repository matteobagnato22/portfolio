import { Footer } from '../components/Footer';
import { useLang, useT } from '../i18n';

export function NotFoundPage() {
  const { notFound: t, siteText } = useT();
  const { lang, setLang } = useLang();

  return (
    <>
      <a className="skip-link" href="#main-content">{siteText.skipToContent}</a>
      <header className="case-nav" aria-label={siteText.navLabel}>
        <a href="/" className="nav-logo">{siteText.navLogo}</a>
        <div className="case-nav-actions">
          <button type="button" className="lang-toggle" aria-label={lang === 'en' ? siteText.switchToIt : siteText.switchToEn} title={siteText.languageLabel} onClick={() => setLang(lang === 'en' ? 'it' : 'en')}>
            {lang === 'en' ? 'IT' : 'EN'}
          </button>
        </div>
      </header>
      <main id="main-content" className="not-found-page section-shell">
        <p className="kicker">{t.label}</p>
        <h1>{t.title}</h1>
        <p>{t.text}</p>
        <a className="button button-primary" href="/">{t.back}</a>
      </main>
      <Footer />
    </>
  );
}
