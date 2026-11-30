import { useT } from '../i18n';

export function ExperienceSection() {
  const { experience } = useT();

  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <h2 id="experience-title" className="section-label">{experience.heading}</h2>
      <div className="experience">
        <div>
          <h3>{experience.role}</h3>
          <p className="metadata">{experience.period}</p>
        </div>
        <div className="prose">
          <p>{experience.description}</p>
          <div id="practice"><p id="approach">{experience.approach}</p></div>
        </div>
      </div>
    </section>
  );
}
