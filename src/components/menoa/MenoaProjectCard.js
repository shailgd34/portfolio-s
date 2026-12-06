'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import AnimatedProjectCover from './AnimatedProjectCover';

export default function MenoaProjectCard({
  project,
  index = 0,
  priority = false,
  compact = false,
}) {
  const [src, setSrc] = useState(project.coverImage || project.fallbackImage || '');
  const [scrollDuration, setScrollDuration] = useState('10s');
  const href = project.isVisualArtifact ? '/graphics' : `/work/${project.slug}`;

  const handleError = () => {
    if (project.fallbackImage && src !== project.fallbackImage) {
      setSrc(project.fallbackImage);
    }
  };

  const handleScrollImgLoad = (e) => {
    const img = e.currentTarget;
    if (!img?.naturalWidth || !img?.naturalHeight) return;
    const ratio = img.naturalHeight / img.naturalWidth;
    const sec = Math.min(10, Math.max(2.8, Number((ratio * 2.4).toFixed(1))));
    setScrollDuration(`${sec}s`);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.36,
        delay: Math.min((index % 2) * 0.08, 0.16),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="mn-project-card"
    >
      <Link
        href={href}
        className="mn-project-link"
        data-project-card="true"
      >
        <AnimatedProjectCover
          projectId={project.id}
          projectTitle={project.title}
          projectSlug={project.slug}
          coverImage={src}
          fullPageImage={project.hoverScrollImage}
          previewScreens={project.mobilePreview?.previewScreens || null}
          backgroundColor={project.coverBgColor}
          deviceType={project.deviceType}
          animationType={project.animationType}
          priority={priority}
          compact={compact}
          onImageError={handleError}
        />

        <div className="mn-project-caption">
          <h3 className="mn-project-title">{project.title}</h3>
          <p className="mn-project-cat">
            {project.category}
            {project.caseStudyStatus === 'detailed' ? ' · Case study' : ''}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}
