'use client';

import React from 'react';
import './caseStudy.css';
import CaseStudyLayout from './CaseStudyLayout';
import CaseStudyHero from './CaseStudyHero';
import CaseStudyNarrativeSections from './CaseStudyNarrativeSections';
import CaseStudySystemsSections from './CaseStudySystemsSections';
import CaseStudyFinalUI from './CaseStudyFinalUI';
import CaseStudyClosingSections from './CaseStudyClosingSections';
import { NZL_APP_STUDY } from '@/data/nzlAppCaseStudy';
import { portfolioProjects } from '@/data/portfolioCatalog';

export default function NzlAppCaseStudy() {
  const idx = portfolioProjects.findIndex(
    (p) => p.slug === NZL_APP_STUDY.slug || p.id === NZL_APP_STUDY.id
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
      pdfFilename="NZL-App-Case-Study"
    >
      <CaseStudyHero data={NZL_APP_STUDY} />
      <CaseStudyNarrativeSections
        overview={NZL_APP_STUDY.overview}
        ecosystem={NZL_APP_STUDY.ecosystem}
        challenges={NZL_APP_STUDY.challenges}
        research={NZL_APP_STUDY.research}
        personas={NZL_APP_STUDY.personas}
      />
      <CaseStudySystemsSections
        ia={NZL_APP_STUDY.informationArchitecture}
        flows={NZL_APP_STUDY.userFlows}
        wireframes={NZL_APP_STUDY.wireframes}
        visualIdentity={NZL_APP_STUDY.visualIdentity}
        designSystem={NZL_APP_STUDY.designSystem}
      />
      <CaseStudyFinalUI ui={NZL_APP_STUDY.finalUI} />
      <CaseStudyFinalUI ui={NZL_APP_STUDY.adminUI} sectionId="admin-panel" />
      <CaseStudyClosingSections
        prototype={NZL_APP_STUDY.prototype}
        validation={NZL_APP_STUDY.validation}
        outcomes={NZL_APP_STUDY.outcomes}
      />
    </CaseStudyLayout>
  );
}
