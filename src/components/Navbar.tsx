import type { NavItem } from '../types';

type NavbarProps = {
  items: NavItem[];
};

export function Navbar({ items }: NavbarProps) {
  return (
    <nav className="site-nav">
      <a href="#hero" className="nav-logo">
        <span className="nav-logo-dot" />
        MB.dev
      </a>
      <ul className="nav-links">
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
