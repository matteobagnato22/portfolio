import { contactLinks, contactSectionText } from '../data/texts';
import { SectionHeader } from './SectionHeader';

export function ContactSection() {
  return (
    <section id="contact" className="section section-surface contact-section">
      <div className="contact-bg" />
      <div className="container">
        <div data-reveal className="contact-inner reveal">
          <SectionHeader
            centered
            label={contactSectionText.label}
            title={contactSectionText.title}
          />
          <p className="contact-subtitle">{contactSectionText.subtitle}</p>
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
        </div>
      </div>
    </section>
  );
}
