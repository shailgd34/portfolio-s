'use client';

import React, { useState, useMemo } from 'react';
import MenoaHeader from '@/components/menoa/MenoaHeader';
import MenoaFooter from '@/components/menoa/MenoaFooter';
import MenoaProjectCard from '@/components/menoa/MenoaProjectCard';
import { HeroEntrance } from '@/components/portfolio/Motion';
import { portfolioProjects } from '@/data/portfolioCatalog';

const CATEGORIES = [
  'All',
  'SaaS',
  'Mobile Apps',
  'Product Design',
  'Websites',
  'WordPress',
  'Framer',
];

export default function WorkArchivePage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(12);

  const WORK_TOP_SLUGS = [
    'katyayani-partner-app',
    'fine-art-investment-curation-platform',
    'e-commerce-stock-inventory-platform',
    'athletic-coaching-mentorship-platform',
    'smart-living-iot-automation-app',
    'luxury-beauty-salon-booking-platform',
  ];

  const allItems = useMemo(() => {
    return [...portfolioProjects].sort((a, b) => {
      const ia = WORK_TOP_SLUGS.indexOf(a.slug);
      const ib = WORK_TOP_SLUGS.indexOf(b.slug);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return 0;
    });
  }, []);

  const availableCategories = useMemo(
    () =>
      CATEGORIES.filter(
        (cat) => cat === 'All' || allItems.some((item) => item.category === cat)
      ),
    [allItems]
  );

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return allItems;
    return allItems.filter((item) => item.category === activeCategory);
  }, [activeCategory, allItems]);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <>
      <MenoaHeader />
      <main className="mn-main">
        <div className="mn-container">
          <HeroEntrance>
            <div className="mn-page-hero">
              <span className="mn-eyebrow">Projects</span>
              <h1 className="mn-h1" style={{ maxWidth: 680 }}>
                Projects I&apos;ve worked on
              </h1>
            </div>
          </HeroEntrance>

          <div className="mn-filter-row" role="tablist" aria-label="Filter projects">
            {availableCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setVisibleCount(8);
                }}
                className={`mn-filter-pill ${activeCategory === cat ? 'is-active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <section style={{ paddingBottom: 96 }}>
            <div className="mn-projects-grid">
              {visibleItems.map((project, idx) => (
                <MenoaProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  priority={idx < 2}
                />
              ))}
            </div>

            {hasMore && (
              <div className="mn-center-cta">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 12)}
                  className="mn-load-more"
                >
                  Load More
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
      <MenoaFooter />
    </>
  );
}
