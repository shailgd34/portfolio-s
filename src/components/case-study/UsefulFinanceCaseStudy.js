'use client';

import React from 'react';
import './caseStudy.css';
import CaseStudyLayout from './CaseStudyLayout';
import CaseStudyHero from './CaseStudyHero';
import CaseStudyNarrativeSections from './CaseStudyNarrativeSections';
import CaseStudySystemsSections from './CaseStudySystemsSections';
import CaseStudyFinalUI from './CaseStudyFinalUI';
import CaseStudyClosingSections from './CaseStudyClosingSections';
import { USEFUL_FINANCE_STUDY } from '@/data/usefulFinanceCaseStudy';
import { portfolioProjects } from '@/data/portfolioCatalog';

export default function UsefulFinanceCaseStudy() {
  const idx = portfolioProjects.findIndex(
    (p) => p.slug === USEFUL_FINANCE_STUDY.slug || p.id === USEFUL_FINANCE_STUDY.id
  );
  const total = portfolioProjects.length;
  const prevProject = idx >= 0 ? portfolioProjects[(idx - 1 + total) % total] : portfolioProjects[total - 1];
  const nextProject = idx >= 0 ? portfolioProjects[(idx + 1) % total] : portfolioProjects[1];

  return (
    <CaseStudyLayout prevProject={prevProject} nextProject={nextProject} pdfFilename="Useful-Finance-Case-Study">
      <CaseStudyHero data={USEFUL_FINANCE_STUDY} />
      <CaseStudyNarrativeSections
        overview={USEFUL_FINANCE_STUDY.overview}
        ecosystem={USEFUL_FINANCE_STUDY.ecosystem}
        challenges={USEFUL_FINANCE_STUDY.challenges}
        research={USEFUL_FINANCE_STUDY.research}
        personas={USEFUL_FINANCE_STUDY.personas}
      />
      <CaseStudySystemsSections
        ia={USEFUL_FINANCE_STUDY.informationArchitecture}
        flows={USEFUL_FINANCE_STUDY.userFlows}
        wireframes={USEFUL_FINANCE_STUDY.wireframes}
        visualIdentity={USEFUL_FINANCE_STUDY.visualIdentity}
        designSystem={USEFUL_FINANCE_STUDY.designSystem}
      />
      <CaseStudyFinalUI ui={USEFUL_FINANCE_STUDY.finalUI} />
      <CaseStudyClosingSections
        prototype={USEFUL_FINANCE_STUDY.prototype}
        validation={USEFUL_FINANCE_STUDY.validation}
        outcomes={USEFUL_FINANCE_STUDY.outcomes}
      />
    </CaseStudyLayout>
  );
}
