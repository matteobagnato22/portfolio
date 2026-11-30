import { financeFlowName, financeFlowTech, useT } from '../i18n';

export function ProjectsSection() {
  const { featured } = useT();

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <h2 id="work-title" className="section-label">{featured.heading}</h2>
      <article className="featured-project">
        <h3 className="featured-title">{financeFlowName}</h3>
        <p>{featured.description}</p>
        <ul className="tech-list">
          {financeFlowTech.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <a className="action" href="/financeflow">{featured.link}</a>
      </article>
    </section>
  );
}

export function OtherProjects() {
  const { otherProjects } = useT();

  return (
    <section className="section" aria-labelledby="other-projects-title">
      <h2 id="other-projects-title" className="section-label">{otherProjects.heading}</h2>
      <ul className="project-list">
        {otherProjects.items.map(({ title, status, description }) => (
          <li key={title}>
            <div>
              <h3>{title}</h3>
              {status && <p className="metadata">{status}</p>}
            </div>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
