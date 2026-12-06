'use client';

import React from 'react';
import './caseStudy.css';
import CaseStudyLayout from './CaseStudyLayout';
import CaseStudyHero from './CaseStudyHero';
import CaseStudyNarrativeSections from './CaseStudyNarrativeSections';
import CaseStudySystemsSections from './CaseStudySystemsSections';
import CaseStudyFinalUI from './CaseStudyFinalUI';
import CaseStudyClosingSections from './CaseStudyClosingSections';
import { SEDUCTIVE_SEEKER_STUDY } from '@/data/seductiveSeekerCaseStudy';
import { portfolioProjects } from '@/data/portfolioCatalog';

export default function SeductiveSeekerCaseStudy() {
  const idx = portfolioProjects.findIndex(
    (p) => p.slug === SEDUCTIVE_SEEKER_STUDY.slug || p.id === SEDUCTIVE_SEEKER_STUDY.id
  );
  const total = portfolioProjects.length;
  const prevProject = idx >= 0 ? portfolioProjects[(idx - 1 + total) % total] : portfolioProjects[total - 1];
  const nextProject = idx >= 0 ? portfolioProjects[(idx + 1) % total] : portfolioProjects[1];

  return (
    <CaseStudyLayout prevProject={prevProject} nextProject={nextProject} pdfFilename="Seductive-Seeker-Case-Study">
      <CaseStudyHero data={SEDUCTIVE_SEEKER_STUDY} />
      <CaseStudyNarrativeSections
        overview={SEDUCTIVE_SEEKER_STUDY.overview}
        ecosystem={SEDUCTIVE_SEEKER_STUDY.ecosystem}
        challenges={SEDUCTIVE_SEEKER_STUDY.challenges}
        research={SEDUCTIVE_SEEKER_STUDY.research}
        personas={SEDUCTIVE_SEEKER_STUDY.personas}
      />
      <CaseStudySystemsSections
        ia={SEDUCTIVE_SEEKER_STUDY.informationArchitecture}
        flows={SEDUCTIVE_SEEKER_STUDY.userFlows}
        wireframes={SEDUCTIVE_SEEKER_STUDY.wireframes}
        visualIdentity={SEDUCTIVE_SEEKER_STUDY.visualIdentity}
        designSystem={SEDUCTIVE_SEEKER_STUDY.designSystem}
      />
      <CaseStudyFinalUI ui={SEDUCTIVE_SEEKER_STUDY.finalUI} />
      <CaseStudyClosingSections
        prototype={SEDUCTIVE_SEEKER_STUDY.prototype}
        validation={SEDUCTIVE_SEEKER_STUDY.validation}
        outcomes={SEDUCTIVE_SEEKER_STUDY.outcomes}
      />
    </CaseStudyLayout>
  );
}
