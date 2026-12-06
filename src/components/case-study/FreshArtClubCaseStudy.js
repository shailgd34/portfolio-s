'use client';

import React from 'react';
import './caseStudy.css';
import CaseStudyLayout from './CaseStudyLayout';
import CaseStudyHero from './CaseStudyHero';
import CaseStudyNarrativeSections from './CaseStudyNarrativeSections';
import CaseStudySystemsSections from './CaseStudySystemsSections';
import CaseStudyFinalUI from './CaseStudyFinalUI';
import CaseStudyClosingSections from './CaseStudyClosingSections';
import { FRESH_ART_CLUB_STUDY } from '@/data/freshArtClubCaseStudy';
import { portfolioProjects } from '@/data/portfolioCatalog';

export default function FreshArtClubCaseStudy() {
  const idx = portfolioProjects.findIndex(
    (p) => p.slug === FRESH_ART_CLUB_STUDY.slug || p.id === FRESH_ART_CLUB_STUDY.id
  );
  const total = portfolioProjects.length;
  const prevProject =
    idx >= 0 ? portfolioProjects[(idx - 1 + total) % total] : portfolioProjects[total - 1];
  const nextProject =
    idx >= 0 ? portfolioProjects[(idx + 1) % total] : portfolioProjects[1];

  return (
    <CaseStudyLayout prevProject={prevProject} nextProject={nextProject}>
      <CaseStudyHero data={FRESH_ART_CLUB_STUDY} />
      <CaseStudyNarrativeSections
        overview={FRESH_ART_CLUB_STUDY.overview}
        ecosystem={FRESH_ART_CLUB_STUDY.ecosystem}
        challenges={FRESH_ART_CLUB_STUDY.challenges}
        research={FRESH_ART_CLUB_STUDY.research}
        personas={FRESH_ART_CLUB_STUDY.personas}
      />
      <CaseStudySystemsSections
        ia={FRESH_ART_CLUB_STUDY.informationArchitecture}
        flows={FRESH_ART_CLUB_STUDY.userFlows}
        wireframes={FRESH_ART_CLUB_STUDY.wireframes}
        visualIdentity={FRESH_ART_CLUB_STUDY.visualIdentity}
        designSystem={FRESH_ART_CLUB_STUDY.designSystem}
      />
      <CaseStudyFinalUI ui={FRESH_ART_CLUB_STUDY.finalUI} />
      <CaseStudyClosingSections
        prototype={FRESH_ART_CLUB_STUDY.prototype}
        validation={FRESH_ART_CLUB_STUDY.validation}
        outcomes={FRESH_ART_CLUB_STUDY.outcomes}
      />
    </CaseStudyLayout>
  );
}
