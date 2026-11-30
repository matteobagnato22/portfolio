import { siteName, useLang, useT } from '../i18n';

export function LanguageToggle() {
  const { lang, setLang } = useLang();
  const { siteText } = useT();
  const target = lang === 'en' ? 'it' : 'en';

  return (
    <button className="lang-toggle" type="button" aria-label={siteText.switchLanguage} onClick={() => setLang(target)}>
      {target.toUpperCase()}
    </button>
  );
}

export function Navbar() {
  const { siteText, navLabels } = useT();
  const destinations = ['#work', '#experience', '#contact'];

  return (
    <header className="shell site-header">
      <nav className="site-nav" aria-label={siteText.navLabel}>
        <a className="site-name" href="#top">{siteName}</a>
        <ul className="nav-links">
          {destinations.map((href, index) => (
            <li key={href}><a href={href}>{navLabels[index]}</a></li>
          ))}
        </ul>
        <LanguageToggle />
      </nav>
    </header>
  );
}
