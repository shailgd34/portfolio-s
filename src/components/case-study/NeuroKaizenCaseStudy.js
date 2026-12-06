'use client';

import React from 'react';
import './caseStudy.css';
import CaseStudyLayout from './CaseStudyLayout';
import CaseStudyHero from './CaseStudyHero';
import CaseStudyNarrativeSections from './CaseStudyNarrativeSections';
import CaseStudySystemsSections from './CaseStudySystemsSections';
import CaseStudyFinalUI from './CaseStudyFinalUI';
import CaseStudyClosingSections from './CaseStudyClosingSections';
import { NEURO_KAIZEN_STUDY } from '@/data/neuroKaizenCaseStudy';
import { portfolioProjects } from '@/data/portfolioCatalog';

export default function NeuroKaizenCaseStudy() {
  const idx = portfolioProjects.findIndex(
    (p) => p.slug === NEURO_KAIZEN_STUDY.slug || p.id === NEURO_KAIZEN_STUDY.id
  );
  const total = portfolioProjects.length;
  const prevProject =
    idx >= 0 ? portfolioProjects[(idx - 1 + total) % total] : portfolioProjects[total - 1];
  const nextProject =
    idx >= 0 ? portfolioProjects[(idx + 1) % total] : portfolioProjects[1];

  return (
    <CaseStudyLayout
      prevProject={prevProject}
      nextProject={nextProject}
      pdfFilename="Neuro-Kaizen-Case-Study"
    >
      <CaseStudyHero data={NEURO_KAIZEN_STUDY} />
      <CaseStudyNarrativeSections
        overview={NEURO_KAIZEN_STUDY.overview}
        ecosystem={NEURO_KAIZEN_STUDY.ecosystem}
        challenges={NEURO_KAIZEN_STUDY.challenges}
        research={NEURO_KAIZEN_STUDY.research}
        personas={NEURO_KAIZEN_STUDY.personas}
      />
      <CaseStudySystemsSections
        ia={NEURO_KAIZEN_STUDY.informationArchitecture}
        flows={NEURO_KAIZEN_STUDY.userFlows}
        wireframes={NEURO_KAIZEN_STUDY.wireframes}
        visualIdentity={NEURO_KAIZEN_STUDY.visualIdentity}
        designSystem={NEURO_KAIZEN_STUDY.designSystem}
      />
      <CaseStudyFinalUI ui={NEURO_KAIZEN_STUDY.finalUI} />
      <CaseStudyClosingSections
        prototype={NEURO_KAIZEN_STUDY.prototype}
        validation={NEURO_KAIZEN_STUDY.validation}
        outcomes={NEURO_KAIZEN_STUDY.outcomes}
      />
    </CaseStudyLayout>
  );
}
