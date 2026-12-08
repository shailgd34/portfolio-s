import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import MenoaHeader from '@/components/menoa/MenoaHeader';
import MenoaFooter from '@/components/menoa/MenoaFooter';
import MenoaButton from '@/components/menoa/MenoaButton';
import MenoaCaseStudiesShowcase from '@/components/menoa/MenoaCaseStudiesShowcase';
import { MenoaCtaFaqSection } from '@/components/menoa/MenoaHomeSections';
import { HeroEntrance } from '@/components/portfolio/Motion';
import { CASE_STUDIES } from '@/data/caseStudies';
import { portfolioProjects } from '@/data/portfolioCatalog';

export const metadata = {
  title: 'Case Studies',
  description:
    'Detailed UX and product design case studies by Sheelash Singh Bhadoriya covering SaaS dashboards, marketplaces, AI workflows, and mobile apps.',
};

const CASE_STUDY_ORDER = [
  'artwork-e-commerce-platform',
  'cognitive-performance-saas-platform',
  'civic-community-engagement-platform',
  'reverse-bidding-services-marketplace',
  'lifestyle-dating-discovery-platform',
  'financial-management-saas-platform',
  'fine-art-investment-curation-platform',
  'e-commerce-stock-inventory-platform',
  'health-management-platform',
  'morrow-ai',
  'luxury-sensory-creative-experience',
];

export default function CaseStudiesPage() {
  const studies = CASE_STUDY_ORDER.map((slug) => {
    const cs = CASE_STUDIES[slug];
    const project = portfolioProjects.find((p) => p.slug === slug);
    if (!cs) return null;
    return {
      ...cs,
      coverImage: project?.coverImage || cs.heroImage,
      desktopPreview: project?.desktopPreview || null,
      mobilePreview: project?.mobilePreview || null,
    };
  }).filter(Boolean);

  return (
    <>
      <MenoaHeader />
      <main className="mn-main">
        <div className="mn-container">
          <HeroEntrance>
            <div className="mn-page-hero mn-cs-compact-hero">
              <span className="mn-eyebrow">Case studies</span>
              <h1 className="mn-h1" style={{ maxWidth: 740 }}>
                Deep dives into real product problems.
              </h1>
              <p className="mn-lead-p" style={{ maxWidth: 620 }}>
                Full product thinking across problem framing, information architecture, design systems, and developer handoff. Looking for the broader catalog of 59 UI projects or brand assets? Browse Work and Graphics too.
              </p>
            </div>
          </HeroEntrance>

          <section style={{ paddingBottom: 96, maxWidth: 1200, margin: '0 auto' }}>
            <MenoaCaseStudiesShowcase studies={studies} />
          </section>

          <section className="mn-cs-archive-banner">
            <div>
              <h2 className="mn-project-title" style={{ marginBottom: 4 }}>
                Want to explore more work &amp; visual craft?
              </h2>
              <p className="mn-body-p" style={{ marginBottom: 0 }}>
                Inspect all 59 web &amp; mobile product screens in Work, or browse 38 brand logos, posters, and banners in Graphics.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <MenoaButton href="/work" label="All Work (59)" variant="primary" />
              <MenoaButton href="/graphics" label="Logos & Banners" variant="secondary" />
            </div>
          </section>
        </div>

        <MenoaCtaFaqSection />
      </main>
      <MenoaFooter />
    </>
  );
}
