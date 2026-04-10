import { siteText } from '../data/texts';

export function Footer() {
  return (
    <footer className="site-footer">
      <p>{siteText.footerCopyright}</p>
      <span className="footer-mono">{siteText.footerLocation}</span>
    </footer>
  );
}
