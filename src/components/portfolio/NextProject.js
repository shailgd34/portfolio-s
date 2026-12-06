import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Container from './Container';
import ProjectCover from './ProjectCover';
import { FadeIn } from './Motion';

export default function NextProject({ project }) {
  if (!project) return null;

  return (
    <section className="pf-next-section">
      <Container>
        <FadeIn>
          <div className="pf-next-wrap">
            <div className="pf-next-info">
              <p className="pf-eyebrow">Next Project</p>
              <h2 className="pf-h-section pf-serif">{project.title}</h2>
              <p className="pf-next-desc">{project.shortDescription}</p>
              <div className="pf-next-actions">
                <Link href={`/work/${project.slug}`} className="pf-btn pf-btn--primary">
                  <span>
                    {project.hasCaseStudy ? 'Read case study' : 'View project'}
                  </span>
                  <ArrowRight size={16} strokeWidth={1.75} />
                </Link>
                <Link href="/work" className="pf-back-link">
                  <ArrowLeft size={16} strokeWidth={1.75} />
                  <span>Back to work</span>
                </Link>
              </div>
            </div>

            <Link
              href={`/work/${project.slug}`}
              className="pf-next-cover"
              aria-label={`View ${project.title}`}
            >
              <ProjectCover
                src={project.coverImage}
                fallbackSrc={project.fallbackImage}
                alt={project.title}
                ratio="4 / 3"
              />
            </Link>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
