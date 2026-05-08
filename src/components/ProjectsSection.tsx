import { useState } from 'react';
import { projects, projectsSectionText } from '../data/texts';
import type { Project } from '../types';
import { SectionHeader } from './SectionHeader';

function getProjectTagClass(kind: Project['kind']) {
  if (kind === 'Backend') {
    return 'tag-be';
  }
  if (kind === 'Frontend') {
    return 'tag-fe';
  }
  return 'tag-fs';
}

export function ProjectsSection() {
  return (
    <section id="projects" className="section section-surface">
      <div className="container">
        <SectionHeader label={projectsSectionText.label} title={projectsSectionText.title} />
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} delay={index + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

type ProjectCardProps = {
  project: Project;
  delay: number;
};

function ProjectCard({ project, delay }: ProjectCardProps) {
  const [glowPosition, setGlowPosition] = useState({ x: '50%', y: '50%', opacity: 0 });
  const [expanded, setExpanded] = useState(false);

  const toggle = () => {
    const transition = (
      document as Document & {
        startViewTransition?: (cb: () => void) => { finished: Promise<void> };
      }
    ).startViewTransition;
    if (typeof transition === 'function') {
      transition.call(document, () => setExpanded((v) => !v));
      return;
    }
    setExpanded((v) => !v);
  };

  return (
    <article
      data-reveal
      data-tilt
      data-cursor-code
      className={`proj-card reveal reveal-delay-${delay} ${expanded ? 'expanded' : ''}`}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const rotateX = -(((event.clientY - rect.top) / rect.height - 0.5) * 7);
        const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 7;
        event.currentTarget.style.transform = `perspective(800px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) translateZ(6px)`;
        setGlowPosition({
          x: `${((event.clientX - rect.left) / rect.width) * 100}%`,
          y: `${((event.clientY - rect.top) / rect.height) * 100}%`,
          opacity: 1,
        });
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.transform = '';
        setGlowPosition((current) => ({ ...current, opacity: 0 }));
      }}
    >
      <div
        className="proj-glow"
        style={
          {
            '--gx': glowPosition.x,
            '--gy': glowPosition.y,
            opacity: glowPosition.opacity,
          } as React.CSSProperties
        }
      />
      <div className="proj-header">
        <span className={`proj-tag ${getProjectTagClass(project.kind)}`}>{project.kind}</span>
      </div>
      <p className="proj-num">{project.id} —</p>
      <h3 className="proj-title">{project.title}</h3>
      <p className="proj-desc">{project.description}</p>
      <div className="proj-tech">
        {project.tech.map((item) => (
          <span key={item} className="tech-tag">
            {item}
          </span>
        ))}
      </div>

      {project.commits && project.commits.length > 0 && (
        <div className="proj-git" aria-hidden={!expanded}>
          <div className="proj-git-inner">
            <div className="git-header">
              <span className="git-prompt">$ git log --oneline -4</span>
            </div>
            {project.commits.map((commit) => (
              <div key={commit.hash} className="git-line">
                <span className="git-hash">{commit.hash}</span>
                <span className="git-tag">{commit.tag ? `(${commit.tag})` : ''}</span>
                <span className="git-msg">{commit.message}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="proj-actions">
        <a
          href={project.href}
          className="proj-cta btn btn-primary"
          data-cursor-label="run ↵"
          onClick={(e) => e.stopPropagation()}
        >
          {projectsSectionText.ctaTry}
        </a>
        {project.commits && project.commits.length > 0 && (
          <button
            type="button"
            className="proj-toggle"
            onClick={(e) => {
              e.stopPropagation();
              toggle();
            }}
            aria-expanded={expanded}
            data-cursor-label={expanded ? 'collapse' : 'git log'}
          >
            <span className="proj-toggle-icon" aria-hidden="true" />
            {expanded ? 'collapse' : 'git log'}
          </button>
        )}
      </div>
    </article>
  );
}
