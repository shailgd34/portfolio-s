'use client';

import React from 'react';
import './caseStudy.css';
import CaseStudyLayout from './CaseStudyLayout';
import CaseStudyHero from './CaseStudyHero';
import CaseStudyNarrativeSections from './CaseStudyNarrativeSections';
import CaseStudySystemsSections from './CaseStudySystemsSections';
import CaseStudyFinalUI from './CaseStudyFinalUI';
import CaseStudyClosingSections from './CaseStudyClosingSections';
import { ACTIVE_COMMUNITIES_STUDY } from '@/data/activeCommunitiesCaseStudy';
import { portfolioProjects } from '@/data/portfolioCatalog';

export default function ActiveCommunitiesCaseStudy() {
  const idx = portfolioProjects.findIndex(
    (p) =>
      p.slug === ACTIVE_COMMUNITIES_STUDY.slug ||
      p.id === ACTIVE_COMMUNITIES_STUDY.id
  );
  const total = portfolioProjects.length;
  const prevProject =
    idx >= 0
      ? portfolioProjects[(idx - 1 + total) % total]
      : portfolioProjects[total - 1];
  const nextProject =
    idx >= 0 ? portfolioProjects[(idx + 1) % total] : portfolioProjects[1];

  return (
    <CaseStudyLayout
      prevProject={prevProject}
      nextProject={nextProject}
      pdfFilename="Active-Communities-Case-Study"
    >
      <CaseStudyHero data={ACTIVE_COMMUNITIES_STUDY} />
      <CaseStudyNarrativeSections
        overview={ACTIVE_COMMUNITIES_STUDY.overview}
        ecosystem={ACTIVE_COMMUNITIES_STUDY.ecosystem}
        challenges={ACTIVE_COMMUNITIES_STUDY.challenges}
        research={ACTIVE_COMMUNITIES_STUDY.research}
        personas={ACTIVE_COMMUNITIES_STUDY.personas}
      />
      <CaseStudySystemsSections
        ia={ACTIVE_COMMUNITIES_STUDY.informationArchitecture}
        flows={ACTIVE_COMMUNITIES_STUDY.userFlows}
        wireframes={ACTIVE_COMMUNITIES_STUDY.wireframes}
        visualIdentity={ACTIVE_COMMUNITIES_STUDY.visualIdentity}
        designSystem={ACTIVE_COMMUNITIES_STUDY.designSystem}
      />
      <CaseStudyFinalUI ui={ACTIVE_COMMUNITIES_STUDY.finalUI} />
      <CaseStudyClosingSections
        prototype={ACTIVE_COMMUNITIES_STUDY.prototype}
        validation={ACTIVE_COMMUNITIES_STUDY.validation}
        outcomes={ACTIVE_COMMUNITIES_STUDY.outcomes}
      />
    </CaseStudyLayout>
  );
}
