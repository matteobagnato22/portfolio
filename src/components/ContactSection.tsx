import { emailAddress, profileLinks, useT } from '../i18n';

export function ProfileLink({ name }: { name: keyof typeof profileLinks }) {
  return <a href={profileLinks[name]} target="_blank" rel="noreferrer">{name}</a>;
}

export function ContactSection() {
  const { contact } = useT();

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <h2 id="contact-title" className="section-label">{contact.heading}</h2>
      <p className="contact-copy">
        {contact.lead}<a href={'mailto:' + emailAddress}>{emailAddress}</a>.
      </p>
      <div className="link-row">
        <ProfileLink name="LinkedIn" />
        <ProfileLink name="GitHub" />
      </div>
    </section>
  );
}
