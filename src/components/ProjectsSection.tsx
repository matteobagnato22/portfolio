import {useT} from '../i18n';
import homeImage from '../assets/financeflow/home.png';
import {SectionHeader} from './SectionHeader';

export function ProjectsSection() {
    const {projects, projectsSectionText: t} = useT();
    return (
        <section id="work" className="section-shell work-section">
            <SectionHeader label={t.label} title={t.title} intro={t.intro}/>
            <div className="project-list">
                {projects.map((project, index) => (
                    <article className={`project-entry ${index === 0 ? 'project-featured' : ''}`} key={project.id}>
                        <div className="project-marker" aria-hidden="true">{project.id}</div>
                        <div className="project-main">
                            <div className="project-meta"><span>{project.kind}</span><span>{project.status}</span></div>
                            <h3>{project.title}</h3>
                            <p className="project-problem">{project.problem}</p>
                            {project.image ?
                                <img className="project-image" src={homeImage} alt="FinanceFlow dashboard" width="1600"
                                     height="1000" loading="lazy"/> : null}
                            <div className="project-details">
                                <div><span className="detail-label">{t.decisions}</span>
                                    <ul>{project.decisions.map((decision) => <li key={decision}>{decision}</li>)}</ul>
                                </div>
                                <div><span className="detail-label">{t.outcome}</span><p>{project.outcome}</p></div>
                            </div>
                            <div className="project-actions">
                                {project.href ? <a className="text-link" href={project.href}>{t.caseStudy}</a> : null}
                                {project.demoHref ? <a className="text-link" href={project.demoHref} target="_blank"
                                                       rel="noreferrer">{t.demo}</a> : null}
                            </div>
                        </div>
                        <aside className="project-note"><span>Ruolo</span><p>{project.role}</p>
                            <div className="tech-list">{project.tech.map((tech) => <span
                                key={tech}>{tech}</span>)}</div>
                        </aside>
                    </article>
                ))}
            </div>
        </section>
    );
}
