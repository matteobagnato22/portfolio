import { emailAddress, siteName, useT } from '../i18n';
import { ProfileLink } from './ContactSection';

export function Hero() {
  const { intro } = useT();

  return (
    <section id="top" className="intro" aria-labelledby="intro-title">
      <h1 id="intro-title">{siteName}</h1>
      <p className="lede">{intro.text}</p>
      <div className="link-row">
        <a className="action" href={'mailto:' + emailAddress}>{intro.email}</a>
        <ProfileLink name="GitHub" />
        <ProfileLink name="LinkedIn" />
      </div>
    </section>
  );
}
