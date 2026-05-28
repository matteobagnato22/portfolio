import { useT } from '../i18n';
import { Reveal } from './Reveal';

export function ContactSection() {
  const { contactLinks } = useT();
  return (
    <section id="contact" className="section section-surface contact-section">
      <div className="contact-bg" />
      <div className="container">
        <Reveal className="contact-inner reveal">
          <div className="contact-links">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="c-link"
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noreferrer' : undefined}
                data-cursor-label={link.label.toLowerCase()}
              >
                {link.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
