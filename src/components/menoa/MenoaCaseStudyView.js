'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import MenoaHeader from './MenoaHeader';
import MenoaFooter from './MenoaFooter';
import MenoaProjectCard from './MenoaProjectCard';
import MenoaButton from './MenoaButton';
import FreshArtClubCaseStudy from '@/components/case-study/FreshArtClubCaseStudy';
import NeuroKaizenCaseStudy from '@/components/case-study/NeuroKaizenCaseStudy';
import ActiveCommunitiesCaseStudy from '@/components/case-study/ActiveCommunitiesCaseStudy';
import NzlAppCaseStudy from '@/components/case-study/NzlAppCaseStudy';
import SeductiveSeekerCaseStudy from '@/components/case-study/SeductiveSeekerCaseStudy';
import UsefulFinanceCaseStudy from '@/components/case-study/UsefulFinanceCaseStudy';
import RichCaseStudyTemplate from '@/components/case-study/RichCaseStudyTemplate';
import { RICH_CASE_STUDIES } from '@/data/richCaseStudies';
import { findCaseStudy } from '@/data/caseStudies';
import { portfolioProjects, findProjectBySlug } from '@/data/portfolioCatalog';

export default function MenoaCaseStudyView({ slug }) {
  const catalogProject = findProjectBySlug(slug);
  const resolvedCheck = catalogProject?.slug || slug;

  if (
    resolvedCheck === 'artwork-e-commerce-platform' ||
    resolvedCheck === 'fresh-art-club'
  ) {
    return <FreshArtClubCaseStudy />;
  }

  if (
    resolvedCheck === 'cognitive-performance-saas-platform' ||
    resolvedCheck === 'neuro-kaizen'
  ) {
    return <NeuroKaizenCaseStudy />;
  }

  if (
    resolvedCheck === 'civic-community-engagement-platform' ||
    resolvedCheck === 'active-communities'
  ) {
    return <ActiveCommunitiesCaseStudy />;
  }

  if (
    resolvedCheck === 'reverse-bidding-services-marketplace' ||
    resolvedCheck === 'nzl-app'
  ) {
    return <NzlAppCaseStudy />;
  }

  if (
    resolvedCheck === 'lifestyle-dating-discovery-platform' ||
    resolvedCheck === 'seductive-seeker'
  ) {
    return <SeductiveSeekerCaseStudy />;
  }

  if (
    resolvedCheck === 'financial-management-saas-platform' ||
    resolvedCheck === 'useful-finance-management-saas-platform'
  ) {
    return <UsefulFinanceCaseStudy />;
  }

  if (RICH_CASE_STUDIES[resolvedCheck]) {
    return <RichCaseStudyTemplate study={RICH_CASE_STUDIES[resolvedCheck]} />;
  }

  const study = findCaseStudy(catalogProject?.slug || slug);

  if (!catalogProject && !study) {
    return (
      <>
        <MenoaHeader />
        <main className="mn-main">
          <div className="mn-container-narrow" style={{ padding: '180px 0 96px' }}>
            <h1 className="mn-h1">Project not found</h1>
            <p className="mn-lead-p" style={{ marginTop: 16 }}>
              The requested project could not be found.
            </p>
            <div style={{ marginTop: 28 }}>
              <MenoaButton href="/work" label="Back to projects" variant="primary" />
            </div>
          </div>
        </main>
        <MenoaFooter />
      </>
    );
  }

  const resolvedSlug = study?.slug || catalogProject?.slug;
  const resolvedTitle = study?.title || catalogProject?.title;
  const currentIdx = portfolioProjects.findIndex((p) => p.slug === resolvedSlug);
  const nextProjects = [
    portfolioProjects[(currentIdx + 1) % portfolioProjects.length],
    portfolioProjects[(currentIdx + 2) % portfolioProjects.length],
  ].filter(Boolean);

  const heroImage =
    study?.heroImage || catalogProject?.heroImage || catalogProject?.fallbackImage;
  const extLinks = study?.externalLinks || catalogProject?.externalLinks || {};

  // Detailed Case Study (Exact Menoa /projects/auten 880px Editorial Architecture)
  return (
    <>
      <MenoaHeader />
      <main className="mn-main">
        {/* Hero */}
        <section className="mn-cs-hero">
          <div className="mn-container-narrow">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href="/work" className="mn-cs-back">
                <ArrowLeft size={16} strokeWidth={1.75} />
                <span>All projects</span>
              </Link>

              <h1 className="mn-h1" style={{ marginTop: 20 }}>
                {resolvedTitle}
              </h1>
              <p className="mn-lead-p" style={{ marginTop: 16, maxWidth: 680 }}>
                {study?.subtitle || catalogProject?.shortDescription}
              </p>

              {(extLinks.live || extLinks.figma || extLinks.adminFigma) && (
                <div className="mn-cs-ext-links">
                  {extLinks.live && (
                    <MenoaButton
                      href={extLinks.live}
                      label="View live site"
                      variant="primary"
                      external
                      icon={<ArrowUpRight size={15} />}
                    />
                  )}
                  {extLinks.figma && (
                    <MenoaButton
                      href={extLinks.figma}
                      label="Figma prototype"
                      variant="secondary"
                      external
                      icon={<ArrowUpRight size={15} />}
                    />
                  )}
                  {extLinks.adminFigma && (
                    <MenoaButton
                      href={extLinks.adminFigma}
                      label="Admin prototype"
                      variant="secondary"
                      external
                      icon={<ArrowUpRight size={15} />}
                    />
                  )}
                </div>
              )}

              {heroImage && (
                <div className="mn-cs-hero-img">
                  <img
                    src={heroImage}
                    alt={`${resolvedTitle} cover presentation`}
                  />
                </div>
              )}

              {/* 4-Column Metadata Card with 1px Vertical Dividers */}
              <dl className="mn-cs-meta-bar">
                <div>
                  <dt>Category</dt>
                  <dd>{study?.category || catalogProject?.category}</dd>
                </div>
                <div>
                  <dt>Role</dt>
                  <dd>{study?.role || catalogProject?.role || 'Product Designer'}</dd>
                </div>
                <div>
                  <dt>Timeline</dt>
                  <dd>{study?.duration || catalogProject?.projectType}</dd>
                </div>
                <div>
                  <dt>Scope</dt>
                  <dd>
                    {study?.responsibilities?.slice(0, 2).join(', ') ||
                      (catalogProject?.technologies?.slice(0, 3).join(', ') || 'Product UI & UX')}
                  </dd>
                </div>
              </dl>
            </motion.div>
          </div>
        </section>

        {/* Body */}
        {study ? (
          <section className="mn-cs-body">
            <div className="mn-container-narrow">
              <div className="mn-cs-stack">
                {study.overview?.length > 0 && (
                  <div className="mn-cs-sec">
                    <h3 className="mn-h3">Overview</h3>
                    {study.overview.map((p, i) => (
                      <p key={i} className="mn-body-p">{p}</p>
                    ))}
                  </div>
                )}

                {study.problem && (
                  <div className="mn-cs-sec">
                    <h3 className="mn-h3">The Challenge</h3>
                    {study.problem.intro && <p className="mn-body-p">{study.problem.intro}</p>}
                    <ul className="mn-cs-bullets">
                      {study.problem.points?.map((pt, i) => (
                        <li key={i}>
                          <strong>{pt.title}:</strong> {pt.detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {study.approach?.length > 0 && (
                  <div className="mn-cs-sec">
                    <h3 className="mn-h3">The Approach</h3>
                    {study.approach.map((p, i) => (
                      <p key={i} className="mn-body-p">{p}</p>
                    ))}
                  </div>
                )}

                {study.architecture && (
                  <div className="mn-cs-sec">
                    <h3 className="mn-h3">Structure &amp; Flows</h3>
                    {study.architecture.label && (
                      <p className="mn-note-box">{study.architecture.label}</p>
                    )}
                    <div className="mn-ia-grid">
                      {study.architecture.iaPillars?.map((pil, idx) => (
                        <div key={idx} className="mn-ia-card">
                          <h4>{pil.pillar}</h4>
                          <ul>
                            {pil.items.map((it, k) => (
                              <li key={k}>{it}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {study.designDecisions?.length > 0 && (
                  <div className="mn-cs-sec">
                    <h3 className="mn-h3">Key Design Decisions</h3>
                    <div className="mn-decisions-list">
                      {study.designDecisions.map((dec, idx) => (
                        <div key={idx} className="mn-decision-item">
                          <h4>{dec.title}</h4>
                          <p className="mn-body-p">
                            <strong>Problem:</strong> {dec.problem}
                          </p>
                          <p className="mn-body-p">
                            <strong>What I designed:</strong> {dec.decision}
                          </p>
                          <p className="mn-body-p">
                            <strong>Why:</strong> {dec.why}
                          </p>
                          {dec.image && (
                            <figure className="mn-cs-figure">
                              <img src={dec.image} alt={dec.title} loading="lazy" />
                              {dec.caption && <figcaption>{dec.caption}</figcaption>}
                            </figure>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {study.designSystem && (
                  <div className="mn-cs-sec">
                    <h3 className="mn-h3">Design System &amp; Tokens</h3>
                    <p className="mn-body-p">{study.designSystem.summary}</p>
                    {study.designSystem.colors?.length > 0 && (
                      <div className="mn-swatch-grid">
                        {study.designSystem.colors.map((c, idx) => (
                          <div key={idx} className="mn-swatch-card">
                            <span className="mn-swatch-dot" style={{ background: c.hex }} />
                            <div>
                              <strong>{c.name}</strong>
                              <code>{c.hex}</code>
                              <p>{c.usage}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {study.screensGallery?.length > 0 && (
                  <div className="mn-cs-sec">
                    <h3 className="mn-h3">Product Screens</h3>
                    <div className="mn-gallery-stack">
                      {study.screensGallery.map((scr, idx) => (
                        <figure key={idx} className="mn-cs-figure">
                          <img src={scr.src} alt={scr.title} loading="lazy" />
                          <figcaption>
                            <strong>{scr.title}</strong> — {scr.caption}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                )}

                {study.outcome?.length > 0 && (
                  <div className="mn-cs-sec">
                    <h3 className="mn-h3">Outcome &amp; Learnings</h3>
                    {study.outcome.map((p, i) => (
                      <p key={i} className="mn-body-p">{p}</p>
                    ))}
                    {study.verificationNote && (
                      <p className="mn-note-box">
                        <strong>Verification note:</strong> {study.verificationNote}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>
        ) : (
          <section className="mn-cs-body">
            <div className="mn-container-narrow">
              <div className="mn-cs-stack">
                <div className="mn-cs-sec">
                  <h3 className="mn-h3">Project Type &amp; Overview</h3>
                  <p className="mn-body-p">
                    <strong>{catalogProject.projectType || catalogProject.category}</strong> — {catalogProject.shortDescription}
                  </p>
                </div>

                <div className="mn-cs-sec">
                  <h3 className="mn-h3">UX Research &amp; Approach</h3>
                  <ul className="mn-cs-bullets">
                    <li><strong>Primary Goal:</strong> Streamline core user flows for {catalogProject.title} with clear visual hierarchy and minimal friction.</li>
                    <li><strong>Architecture:</strong> Structured key screens and navigation patterns tailored for {catalogProject.category} users.</li>
                    <li><strong>Tools &amp; Stack:</strong> {(catalogProject.technologies?.length ? catalogProject.technologies.join(', ') : 'Figma, Design System')}.</li>
                  </ul>
                </div>

                <div className="mn-cs-sec">
                  <h3 className="mn-h3">Typography &amp; Colour System</h3>
                  <p className="mn-body-p">
                    Clean sans-serif UI typography paired with high-contrast neutral surfaces and a focused brand accent palette.
                  </p>
                  <div className="mn-swatch-grid">
                    <div className="mn-swatch-card">
                      <span className="mn-swatch-dot" style={{ background: catalogProject.coverBgColor || '#111827' }} />
                      <div>
                        <strong>Surface Accent</strong>
                        <code>{catalogProject.coverBgColor || '#111827'}</code>
                      </div>
                    </div>
                    <div className="mn-swatch-card">
                      <span className="mn-swatch-dot" style={{ background: '#111111' }} />
                      <div>
                        <strong>Primary Ink</strong>
                        <code>#111111</code>
                      </div>
                    </div>
                    <div className="mn-swatch-card">
                      <span className="mn-swatch-dot" style={{ background: '#F8FAFC' }} />
                      <div>
                        <strong>Canvas</strong>
                        <code>#F8FAFC</code>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mn-cs-sec">
                  <h3 className="mn-h3">Tools &amp; Stack Used</h3>
                  <div className="ed-tools-row" style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    {(catalogProject.technologies?.some((t) => /react|next/i.test(t))
                      ? ['React', 'Next.js', 'API Integration', 'Figma', 'Notion']
                      : catalogProject.category === 'WordPress'
                      ? ['WordPress', 'Figma', 'Notion', 'Hotjar']
                      : ['Figma', 'FigJam', 'Miro', 'Notion', 'Teams', 'ProtoPie', 'Hotjar']
                    ).map((tool) => (
                      <span
                        key={tool}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 8,
                          padding: '7px 14px',
                          borderRadius: 999,
                          border: '1px solid #E2E8F0',
                          background: '#FFFFFF',
                          fontSize: 13,
                          fontWeight: 500,
                          color: '#111111',
                        }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: 999,
                            background:
                              tool === 'Figma' || tool === 'FigJam'
                                ? '#F24E1E'
                                : tool === 'React' || tool === 'Next.js'
                                ? '#0062FD'
                                : tool === 'Miro'
                                ? '#FFD02F'
                                : tool === 'ProtoPie'
                                ? '#FF5E6C'
                                : tool === 'Hotjar'
                                ? '#FF3C00'
                                : '#111111',
                          }}
                        />
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {(catalogProject.hoverScrollImage || heroImage) && (
                  <div className="mn-cs-sec">
                    <h3 className="mn-h3">Product Screen</h3>
                    <figure className="mn-cs-figure">
                      <img
                        src={catalogProject.hoverScrollImage || heroImage}
                        alt={`${resolvedTitle} full screen`}
                        loading="lazy"
                      />
                    </figure>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* See Other Projects */}
        <section className="mn-cs-other">
          <div className="mn-container-narrow">
            <h2 className="mn-h2-sub">See other projects</h2>
            <div className="mn-other-grid">
              {nextProjects.map((p, idx) => (
                <MenoaProjectCard key={p.id} project={p} index={idx} compact />
              ))}
            </div>
          </div>
        </section>
      </main>
      <MenoaFooter />
    </>
  );
}
