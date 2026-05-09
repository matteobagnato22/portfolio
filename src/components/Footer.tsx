import { useT } from '../i18n';

export function Footer() {
  const { siteText } = useT();
  return (
    <footer className="site-footer">
      <p>{siteText.footerCopyright}</p>
      <span className="footer-mono">{siteText.footerLocation}</span>
    </footer>
  );
}
