import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import MenoaHeader from '@/components/menoa/MenoaHeader';
import MenoaFooter from '@/components/menoa/MenoaFooter';
import MenoaButton from '@/components/menoa/MenoaButton';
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
    };
  }).filter(Boolean);

  return (
    <>
      <MenoaHeader />
      <main className="mn-main">
        <div className="mn-container">
          <HeroEntrance>
            <div className="mn-page-hero">
              <span className="mn-eyebrow">Case studies</span>
              <h1 className="mn-h1" style={{ maxWidth: 740 }}>
                Deep dives into real product problems.
              </h1>
              <p className="mn-lead-p" style={{ maxWidth: 620 }}>
                Full product thinking across problem framing, information architecture, design systems, and developer handoff. Looking for the broader catalog of 59 UI projects or brand assets? Browse Work and Graphics too.
              </p>
            </div>
          </HeroEntrance>

          <section className="mn-cs-list-wrap" aria-label="Full product design case studies">
            {studies.map((cs, idx) => (
              <article key={cs.slug} className="mn-cs-list-card">
                <Link
                  href={`/work/${cs.slug}`}
                  className="mn-cs-list-media"
                  data-project-card="true"
                  aria-label={`Read ${cs.title} case study`}
                >
                  <img
                    src={cs.coverImage}
                    alt={`${cs.title} — ${cs.projectType}`}
                    loading={idx < 2 ? 'eager' : 'lazy'}
                  />
                </Link>

                <div className="mn-cs-list-info">
                  <div className="mn-cs-list-meta">
                    <span className="mn-eyebrow">{cs.category}</span>
                    <span className="mn-cs-list-role">{cs.role}</span>
                  </div>

                  <h2 className="mn-cs-list-title">
                    <Link href={`/work/${cs.slug}`}>{cs.title}</Link>
                  </h2>

                  <p className="mn-body-p">{cs.subtitle}</p>

                  {Array.isArray(cs.responsibilities) && cs.responsibilities.length > 0 && (
                    <ul className="mn-cs-list-tags" aria-label="Key contributions">
                      {cs.responsibilities.slice(0, 4).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}

                  <div className="mn-cs-list-actions">
                    <MenoaButton
                      href={`/work/${cs.slug}`}
                      label="Read case study"
                      variant="primary"
                    />
                    {cs.externalLinks?.live && (
                      <MenoaButton
                        href={cs.externalLinks.live}
                        label="Live site"
                        variant="secondary"
                        external
                        icon={<ArrowUpRight size={15} />}
                      />
                    )}
                  </div>
                </div>
              </article>
            ))}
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
