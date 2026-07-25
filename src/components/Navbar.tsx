import { useMemo } from 'react';
import { useLang, useT } from '../i18n';
import { useNavSpy } from '../hooks/useNavSpy';

export function Navbar() {
  const { siteText, navItems } = useT();
  const { lang, setLang } = useLang();
  const hrefs = useMemo(() => navItems.map((item) => item.href), [navItems]);
  useNavSpy(hrefs);

  return (
    <nav className="site-nav" aria-label="Primary">
      <a href="#top" className="nav-logo">{siteText.navLogo}</a>
      <div className="nav-actions">
        <ul className="nav-links">
          {navItems.map((item) => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}
        </ul>
        <button type="button" className="lang-toggle" onClick={() => setLang(lang === 'en' ? 'it' : 'en')}>
          {lang === 'en' ? 'IT' : 'EN'}
        </button>
      </div>
    </nav>
  );
}
