'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ProjectCover from './ProjectCover';
import { EASE_EDITORIAL } from './Motion';

export default function ProjectCard({
  project,
  index = 0,
  showTypeBadge = false,
  priority = false,
}) {
  const href = project.isVisualArtifact
    ? '/graphics'
    : `/work/${project.slug}`;

  const actionLabel = project.hasCaseStudy
    ? 'View case study'
    : 'View project';

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.34,
        delay: Math.min((index % 3) * 0.06, 0.18),
        ease: EASE_EDITORIAL,
      }}
      className="pf-project-card"
    >
      <Link href={href} className="pf-project-link-block">
        <div className="pf-project-cover-wrap">
          <ProjectCover
            src={project.coverImage}
            fallbackSrc={project.fallbackImage}
            alt={`${project.title} preview`}
            ratio="4 / 3"
            priority={priority}
          />
        </div>

        <div className="pf-project-meta-row">
          <span className="pf-project-cat">{project.category}</span>
          {showTypeBadge && (
            <span className={`pf-project-type ${project.hasCaseStudy ? 'is-case' : ''}`}>
              {project.hasCaseStudy ? 'Case Study' : 'Project Showcase'}
            </span>
          )}
        </div>

        <h3 className="pf-project-title">{project.title}</h3>
        <p className="pf-project-desc">{project.shortDescription}</p>

        {project.documentationNote && (
          <p className="pf-project-note">{project.documentationNote}</p>
        )}

        <span className="pf-project-cta">
          <span>{actionLabel}</span>
          <ArrowRight size={15} strokeWidth={1.75} className="pf-project-cta-arrow" />
        </span>
      </Link>
    </motion.article>
  );
}
