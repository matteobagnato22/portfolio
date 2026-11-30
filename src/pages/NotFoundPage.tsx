import { Footer } from '../components/Footer';
import { LanguageToggle } from '../components/Navbar';
import { siteName, useT } from '../i18n';

export function NotFoundPage() {
  const { notFound, siteText } = useT();

  return (
    <>
      <a className="skip-link" href="#main-content">{siteText.skipToContent}</a>
      <header className="shell site-header">
        <nav className="page-nav" aria-label={siteText.navLabel}>
          <a className="site-name" href="/">{siteName}</a>
          <LanguageToggle />
        </nav>
      </header>
      <main id="main-content" className="shell intro" tabIndex={-1}>
        <h1>{notFound.heading}</h1>
        <div className="link-row"><a className="action" href="/">{notFound.back}</a></div>
      </main>
      <Footer />
    </>
  );
}
