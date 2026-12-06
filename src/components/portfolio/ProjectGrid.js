import React from 'react';
import ProjectCard from './ProjectCard';

export default function ProjectGrid({
  projects,
  columns = 2,
  showTypeBadge = false,
}) {
  return (
    <div
      className={`pf-project-grid ${
        columns === 3 ? 'pf-project-grid--3' : 'pf-project-grid--2'
      }`}
    >
      {projects.map((project, idx) => (
        <ProjectCard
          key={project.id || project.slug}
          project={project}
          index={idx}
          showTypeBadge={showTypeBadge}
          priority={idx < 2}
        />
      ))}
    </div>
  );
}
