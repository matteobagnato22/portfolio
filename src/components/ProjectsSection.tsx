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

  return (
    <article
      data-reveal
      data-tilt
      className={`proj-card reveal reveal-delay-${delay}`}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const rotateX = -(((event.clientY - rect.top) / rect.height - 0.5) * 9);
        const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 9;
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
        <a
          href={project.href}
          className="proj-arrow"
          aria-label={`${projectsSectionText.openProjectAriaLabel} ${project.title}`}
        >
            ↗︎
        </a>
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
    </article>
  );
}
