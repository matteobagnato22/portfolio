import { siteName, useT } from '../i18n';

export function Footer() {
  const { siteText } = useT();
  return <footer className="shell site-footer"><span>© 2026 {siteName}</span><span>{siteText.location}</span></footer>;
}
