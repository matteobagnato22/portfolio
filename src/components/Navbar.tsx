import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { useLang, useT } from '../i18n';

export function Navbar() {
  const { siteText, navItems } = useT();
  const { lang, setLang } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const firstLink = navRef.current?.querySelector<HTMLAnchorElement>('.nav-links a');
    firstLink?.focus();
  }, [menuOpen]);

  function handleMenuKeyDown(event: ReactKeyboardEvent<HTMLElement>) {
    if (!menuOpen || event.key !== 'Tab') return;
    const focusable = Array.from(navRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <nav ref={navRef} className={`site-nav ${menuOpen ? 'menu-open' : ''}`} aria-label={siteText.navLabel} onKeyDown={handleMenuKeyDown}>
      <a href="#top" className="nav-logo">{siteText.navLogo}</a>
      <div className="nav-actions">
        <button ref={menuButtonRef} type="button" className="nav-menu-toggle" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? siteText.closeMenuLabel : siteText.menuLabel} onClick={() => setMenuOpen((open) => !open)}>
          <span /><span />
        </button>
        <ul id="primary-navigation" className="nav-links">
          {navItems.map((item) => <li key={item.href}><a href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a></li>)}
        </ul>
        <button type="button" className="lang-toggle" aria-label={lang === 'en' ? siteText.switchToIt : siteText.switchToEn} title={siteText.languageLabel} onClick={() => setLang(lang === 'en' ? 'it' : 'en')}>
          {lang === 'en' ? 'IT' : 'EN'}
        </button>
      </div>
    </nav>
  );
}
