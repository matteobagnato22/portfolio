import { useT } from '../i18n';

export function ContactSection() {
  const { contactText: t, contactLinks } = useT();
  return <section id="contact" className="contact-section"><div className="section-shell"><p className="kicker">{t.label}</p><h2>{t.title}</h2><p className="contact-lead">{t.lead}</p><div className="contact-links">{contactLinks.map((link) => <a key={link.label} href={link.href} target={link.external ? '_blank' : undefined} rel={link.external ? 'noreferrer' : undefined}>{link.label}<span aria-hidden="true">↗</span></a>)}</div><p className="availability">{t.availability}</p></div></section>;
}
