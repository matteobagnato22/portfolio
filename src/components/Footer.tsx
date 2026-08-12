import { useT } from '../i18n';
export function Footer() {
  const { siteText } = useT();
  return <footer className="site-footer"><span>{siteText.footerCopyright}</span><span>{siteText.footerLocation}</span></footer>;
}
