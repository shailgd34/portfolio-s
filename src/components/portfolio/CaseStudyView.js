'use client';

import React from 'react';
import Link from 'next/link';
import Header from './Header';
import Footer from './Footer';
import Container from './Container';
import CaseStudyHero from './CaseStudyHero';
import CaseStudyNav from './CaseStudyNav';
import CaseStudySection from './CaseStudySection';
import DesignDecision from './DesignDecision';
import DiagramBlock from './DiagramBlock';
import ImageGallery from './ImageGallery';
import NextProject from './NextProject';
import { findCaseStudy } from '@/data/caseStudies';
import { portfolioProjects, findProjectBySlug } from '@/data/portfolioCatalog';

export default function CaseStudyView({ slug }) {
  const catalogProject = findProjectBySlug(slug);
  const study = findCaseStudy(catalogProject?.slug || slug);

  if (!catalogProject && !study) {
    return (
      <>
        <Header />
        <main className="pf-main">
          <Container>
            <div className="pf-empty-state">
              <h1 className="pf-h-page pf-serif">Project not found</h1>
              <p>The requested project could not be located in the archive.</p>
              <Link href="/work" className="pf-btn pf-btn--primary">
                Back to all work
              </Link>
            </div>
          </Container>
        </main>
        <Footer />
      </>
    );
  }

  const resolvedTitle = study?.title || catalogProject?.title;
  const resolvedSlug = study?.slug || catalogProject?.slug;
  const resolvedIndex = portfolioProjects.findIndex((p) => p.slug === resolvedSlug);
  const nextProject =
    portfolioProjects[(resolvedIndex + 1) % portfolioProjects.length] ||
    portfolioProjects[0];

  // Showcase View when detailed research / decisions aren't documented yet
  if (!study) {
    return (
      <>
        <Header />
        <main className="pf-main">
          <CaseStudyHero
            title={catalogProject.title}
            subtitle={catalogProject.shortDescription}
            category={catalogProject.category}
            projectType={catalogProject.projectType}
            role={catalogProject.role}
            heroImage={catalogProject.heroImage}
            fallbackImage={catalogProject.fallbackImage}
            externalLinks={catalogProject.externalLinks}
            isShowcaseOnly
          />

          <Container>
            <div className="pf-cs-reading-block pf-showcase-body">
              <CaseStudySection number="01" title="Project Showcase">
                <p>
                  {catalogProject.shortDescription}
                </p>
                {catalogProject.documentationNote && (
                  <p className="pf-honesty-note">
                    <strong>Documentation status:</strong> {catalogProject.documentationNote}. Rather than adding unverified research stories or retrospective filler, this page presents the available project preview and links cleanly as a showcase entry.
                  </p>
                )}
                {catalogProject.technologies?.length > 0 && (
                  <div className="pf-showcase-meta">
                    <h3>Focus Areas &amp; Tools</h3>
                    <p>{catalogProject.technologies.join(' · ')}</p>
                  </div>
                )}
              </CaseStudySection>
            </div>
          </Container>

          <NextProject project={nextProject} />
        </main>
        <Footer />
      </>
    );
  }

  // Build dynamic TOC entries only for populated sections
  const tocSections = [
    study.overview?.length > 0 && { id: 'overview', label: 'Overview' },
    study.problem && { id: 'problem', label: 'The problem' },
    study.challenges?.length > 0 && { id: 'challenges', label: 'Challenges' },
    study.approach?.length > 0 && { id: 'approach', label: 'My approach' },
    study.understandingUsers && { id: 'users', label: 'Understanding users' },
    study.architecture && { id: 'architecture', label: 'IA & user flows' },
    study.designDecisions?.length > 0 && { id: 'decisions', label: 'Key design decisions' },
    study.designSystem && { id: 'design-system', label: 'Design system' },
    study.screensGallery?.length > 0 && { id: 'solution', label: 'Final screens' },
    study.testing && { id: 'testing', label: 'Testing & feedback' },
    study.collaboration && { id: 'collaboration', label: 'Developer collaboration' },
    study.outcome?.length > 0 && { id: 'outcome', label: 'Outcome & learnings' },
  ].filter(Boolean);

  return (
    <>
      <Header />
      <main className="pf-main">
        <CaseStudyHero
          title={study.title}
          subtitle={study.subtitle}
          category={study.category}
          projectType={study.projectType}
          role={study.role}
          duration={study.duration}
          team={study.team}
          responsibilities={study.responsibilities}
          heroImage={study.heroImage}
          fallbackImage={catalogProject?.fallbackImage}
          externalLinks={study.externalLinks || catalogProject?.externalLinks}
        />

        <Container>
          <div className="pf-cs-layout">
            <CaseStudyNav sections={tocSections} />

            <div className="pf-cs-article">
              {study.overview?.length > 0 && (
                <CaseStudySection id="overview" number="01" title="Project overview">
                  {study.overview.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </CaseStudySection>
              )}

              {study.problem && (
                <CaseStudySection id="problem" number="02" title="The problem">
                  {study.problem.intro && <p>{study.problem.intro}</p>}
                  {study.problem.points?.map((pt, idx) => (
                    <div key={idx} className="pf-cs-subsection">
                      <h3>{pt.title}</h3>
                      <p>{pt.detail}</p>
                    </div>
                  ))}
                </CaseStudySection>
              )}

              {study.challenges?.length > 0 && (
                <CaseStudySection id="challenges" number="03" title="Challenges and constraints">
                  <ul className="pf-cs-list">
                    {study.challenges.map((ch, idx) => (
                      <li key={idx}>{ch}</li>
                    ))}
                  </ul>
                </CaseStudySection>
              )}

              {study.approach?.length > 0 && (
                <CaseStudySection id="approach" number="04" title="My approach">
                  {study.approach.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </CaseStudySection>
              )}

              {study.understandingUsers && (
                <CaseStudySection id="users" number="05" title="Understanding users">
                  {study.understandingUsers.note && (
                    <p className="pf-honesty-note">{study.understandingUsers.note}</p>
                  )}
                  <div className="pf-user-groups">
                    {study.understandingUsers.groups?.map((g, idx) => (
                      <div key={idx} className="pf-user-group">
                        <h3>{g.title}</h3>
                        <ul className="pf-cs-list">
                          {g.needs.map((n, nIdx) => (
                            <li key={nIdx}>{n}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </CaseStudySection>
              )}

              {study.architecture && (
                <CaseStudySection
                  id="architecture"
                  number="06"
                  title="Information architecture & user flows"
                  wide
                >
                  <DiagramBlock
                    label={study.architecture.label}
                    iaPillars={study.architecture.iaPillars}
                    flowTitle={study.architecture.flowTitle}
                    flowSteps={study.architecture.flowSteps}
                  />
                </CaseStudySection>
              )}

              {study.designDecisions?.length > 0 && (
                <CaseStudySection id="decisions" number="07" title="Key design decisions" wide>
                  <div className="pf-decisions-stack">
                    {study.designDecisions.map((dec, idx) => (
                      <DesignDecision key={idx} decision={dec} index={idx} />
                    ))}
                  </div>
                </CaseStudySection>
              )}

              {study.designSystem && (
                <CaseStudySection id="design-system" number="08" title="Visual design & design system">
                  {study.designSystem.summary && <p>{study.designSystem.summary}</p>}

                  {study.designSystem.fonts?.length > 0 && (
                    <div className="pf-ds-block">
                      <h3>Typography</h3>
                      <div className="pf-ds-type-list">
                        {study.designSystem.fonts.map((f, idx) => (
                          <div key={idx} className="pf-ds-type-row">
                            <span className="pf-ds-role">{f.role}</span>
                            <strong>{f.name}</strong>
                            <span className="pf-ds-sample">{f.sample}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {study.designSystem.colors?.length > 0 && (
                    <div className="pf-ds-block">
                      <h3>Colour Tokens</h3>
                      <div className="pf-ds-swatch-grid">
                        {study.designSystem.colors.map((c, idx) => (
                          <div key={idx} className="pf-ds-swatch">
                            <span
                              className="pf-ds-color-box"
                              style={{ background: c.hex }}
                            />
                            <div className="pf-ds-swatch-info">
                              <strong>{c.name}</strong>
                              <code>{c.hex}</code>
                              <span>{c.usage}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CaseStudySection>
              )}

              {study.screensGallery?.length > 0 && (
                <CaseStudySection id="solution" number="09" title="Final screens" wide>
                  <ImageGallery images={study.screensGallery} columns={2} />
                </CaseStudySection>
              )}

              {study.testing && (
                <CaseStudySection id="testing" number="10" title="Testing & feedback">
                  <p>{study.testing}</p>
                </CaseStudySection>
              )}

              {study.collaboration && (
                <CaseStudySection id="collaboration" number="11" title="Developer collaboration">
                  <p>{study.collaboration}</p>
                </CaseStudySection>
              )}

              {study.outcome?.length > 0 && (
                <CaseStudySection id="outcome" number="12" title="Outcome & learnings">
                  {study.outcome.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                  {study.verificationNote && (
                    <p className="pf-honesty-note">
                      <strong>Verification note:</strong> {study.verificationNote}
                    </p>
                  )}
                </CaseStudySection>
              )}
            </div>
          </div>
        </Container>

        <NextProject project={nextProject} />
      </main>
      <Footer />
    </>
  );
}
