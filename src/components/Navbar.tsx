import { useMemo } from 'react';
import { siteText } from '../data/texts';
import type { NavItem } from '../types';
import { useNavSpy } from '../hooks/useNavSpy';

type NavbarProps = {
  items: NavItem[];
};

export function Navbar({ items }: NavbarProps) {
  const hrefs = useMemo(() => items.map((item) => item.href), [items]);
  useNavSpy(hrefs);

  return (
    <nav className="site-nav">
      <a href="#hero" className="nav-logo">
        <span className="nav-logo-dot" />
        {siteText.navLogo}
      </a>
      <ul className="nav-links">
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
        <li className="nav-spy" aria-hidden="true" />
      </ul>
    </nav>
  );
}
