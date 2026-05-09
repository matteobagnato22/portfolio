import { useMemo } from 'react';
import { useLang, useT } from '../i18n';
import { useNavSpy } from '../hooks/useNavSpy';

export function Navbar() {
  const { siteText, navItems } = useT();
  const { lang, setLang } = useLang();
  const hrefs = useMemo(() => navItems.map((item) => item.href), [navItems]);
  useNavSpy(hrefs);

  return (
    <nav className="site-nav">
      <a href="#hero" className="nav-logo">
        <span className="nav-logo-dot" />
        {siteText.navLogo}
      </a>
      <ul className="nav-links">
        {navItems.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
        <li className="nav-spy" aria-hidden="true" />
      </ul>
      <button
        type="button"
        className="lang-toggle"
        onClick={() => setLang(lang === 'en' ? 'it' : 'en')}
        aria-label={lang === 'en' ? 'Switch to Italian' : 'Switch to English'}
        data-cursor-label={lang === 'en' ? 'IT' : 'EN'}
      >
        <span className={`lang-opt ${lang === 'en' ? 'active' : ''}`}>EN</span>
        <span className="lang-sep">/</span>
        <span className={`lang-opt ${lang === 'it' ? 'active' : ''}`}>IT</span>
      </button>
    </nav>
  );
}
