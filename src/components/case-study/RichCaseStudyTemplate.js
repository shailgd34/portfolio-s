'use client';

import React from 'react';
import './caseStudy.css';
import CaseStudyLayout from './CaseStudyLayout';
import CaseStudyHero from './CaseStudyHero';
import CaseStudyNarrativeSections from './CaseStudyNarrativeSections';
import CaseStudySystemsSections from './CaseStudySystemsSections';
import CaseStudyFinalUI from './CaseStudyFinalUI';
import CaseStudyClosingSections from './CaseStudyClosingSections';
import { portfolioProjects } from '@/data/portfolioCatalog';

export default function RichCaseStudyTemplate({ study }) {
  const idx = portfolioProjects.findIndex(
    (p) => p.slug === study.slug || p.id === study.id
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
      pdfFilename={`${study.title.replace(/\s+/g, '-')}-Case-Study`}
    >
      <CaseStudyHero data={study} />
      <CaseStudyNarrativeSections
        overview={study.overview}
        ecosystem={study.ecosystem}
        challenges={study.challenges}
        research={study.research}
        personas={study.personas}
      />
      <CaseStudySystemsSections
        ia={study.informationArchitecture}
        flows={study.userFlows}
        wireframes={study.wireframes}
        visualIdentity={study.visualIdentity}
        designSystem={{ ...study.designSystem, theme: 'minimal' }}
      />
      <CaseStudyFinalUI ui={study.finalUI} />
      <CaseStudyClosingSections
        prototype={study.prototype}
        validation={study.validation}
        outcomes={study.outcomes}
      />
    </CaseStudyLayout>
  );
}
