import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Container from './Container';
import { HeroEntrance } from './Motion';
import ProjectMetadata from './ProjectMetadata';
import ProjectCover from './ProjectCover';

export default function CaseStudyHero({
  title,
  subtitle,
  category,
  projectType,
  role,
  duration,
  team,
  responsibilities = [],
  heroImage,
  fallbackImage,
  externalLinks = {},
  isShowcaseOnly = false,
}) {
  const metaItems = [
    projectType && { label: 'Project Type', value: projectType },
    role && { label: 'Role', value: role },
    duration && { label: 'Timeline', value: duration },
    team && { label: 'Collaboration', value: team },
  ].filter(Boolean);

  return (
    <section className="pf-cs-hero">
      <Container>
        <HeroEntrance>
          <Link href="/work" className="pf-back-link">
            <ArrowLeft size={16} strokeWidth={1.75} />
            <span>Back to work</span>
          </Link>

          <div className="pf-cs-hero-head">
            <div className="pf-cs-kicker">
              <span>{category}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{isShowcaseOnly ? 'Project Showcase' : 'Case Study'}</span>
            </div>

            <h1 className="pf-h-page pf-serif pf-cs-title">{title}</h1>
            {subtitle && <p className="pf-cs-subtitle">{subtitle}</p>}

            {(externalLinks?.live || externalLinks?.figma || externalLinks?.adminFigma) && (
              <div className="pf-cs-links">
                {externalLinks.live && (
                  <a
                    href={externalLinks.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pf-btn pf-btn--primary"
                  >
                    <span>View Live Product</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}
                {externalLinks.figma && (
                  <a
                    href={externalLinks.figma}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pf-btn pf-btn--secondary"
                  >
                    <span>Figma Prototype</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}
                {externalLinks.adminFigma && (
                  <a
                    href={externalLinks.adminFigma}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pf-btn pf-btn--secondary"
                  >
                    <span>Admin Prototype</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            )}
          </div>

          <ProjectMetadata items={metaItems} />

          {responsibilities.length > 0 && (
            <div className="pf-cs-resp">
              <span className="pf-cs-resp-label">Main Responsibilities</span>
              <p className="pf-cs-resp-list">{responsibilities.join(' · ')}</p>
            </div>
          )}

          {heroImage && (
            <div className="pf-cs-hero-media">
              <ProjectCover
                src={heroImage}
                fallbackSrc={fallbackImage}
                alt={`${title} overview presentation`}
                ratio="16 / 9"
                priority
              />
            </div>
          )}
        </HeroEntrance>
      </Container>
    </section>
  );
}
