import {useT} from '../i18n';
import {SectionHeader} from './SectionHeader';

export function ProjectsSection() {
    const {projects, projectsSectionText: t} = useT();
    return (
        <section id="work" className="section-shell work-section">
            <SectionHeader label={t.label} title={t.title} intro={t.intro}/>
            <div className="project-list">
                {projects.map((project, index) => (
                    <article className={`project-entry ${index === 0 ? 'project-featured' : ''}`} key={project.id}>
                        <div className="project-main">
                            <div className="project-meta"><span>{project.id}</span><span>{project.kind}</span><span>{project.status}</span></div>
                            <h3>{project.title}</h3>
                            <p className="project-problem">{project.problem}</p>
                            <div className="project-details">
                                <div><span className="detail-label">{t.decisions}</span>
                                    <ul>{project.decisions.map((decision) => <li key={decision}>{decision}</li>)}</ul>
                                </div>
                                <div><span className="detail-label">{t.outcome}</span><p>{project.outcome}</p></div>
                            </div>
                            <div className="project-actions">
                                {project.href ? <a className="text-link" href={project.href}>{t.caseStudy}</a> : null}
                                {!project.href && project.demoHref ? <a className="text-link" href={project.demoHref} target="_blank" rel="noreferrer">{t.demo}</a> : null}
                                {!project.href && !project.demoHref ? <p className="project-link-note">{project.linkNote ?? t.noPublicDemo}</p> : null}
                            </div>
                        </div>
                        <aside className="project-note"><span>{t.role}</span><p>{project.role}</p>
                            <div className="tech-list">{project.tech.map((tech) => <span
                                key={tech}>{tech}</span>)}</div>
                        </aside>
                    </article>
                ))}
            </div>
        </section>
    );
}
