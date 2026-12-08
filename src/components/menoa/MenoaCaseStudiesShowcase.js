'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import AnimatedProjectCover from './AnimatedProjectCover';

const EASE = [0.22, 1, 0.36, 1];

export default function MenoaCaseStudiesShowcase({ studies }) {
  const reduced = useReducedMotion();
  const [activeCat, setActiveCat] = useState('All Projects');

  const categories = useMemo(() => {
    const set = new Set(studies.map((s) => s.category).filter(Boolean));
    return ['All Projects', ...Array.from(set)];
  }, [studies]);

  const filtered = useMemo(() => {
    if (activeCat === 'All Projects') return studies;
    return studies.filter((s) => s.category === activeCat);
  }, [studies, activeCat]);

  return (
    <div className="mn-ed-cs-wrap">
      <div className="mn-ed-cs-top">
        <span className="mn-ed-cs-count">
          {String(filtered.length).padStart(2, '0')} Case Studies
        </span>
        <div className="mn-filter-row" role="tablist" aria-label="Filter case studies">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCat === cat}
              className={`mn-filter-pill ${activeCat === cat ? 'is-active' : ''}`}
              onClick={() => setActiveCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mn-ed-cs-list">
        <AnimatePresence mode="popLayout">
          {filtered.map((cs, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <motion.article
                key={cs.slug}
                layout={!reduced}
                className={`mn-ed-cs-row ${isReversed ? 'is-reversed' : ''}`}
                initial={reduced ? false : { opacity: 0, y: 24 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: 12 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.65, ease: EASE }}
              >
                <Link href={`/work/${cs.slug}`} className="mn-ed-cs-card-link">
                  <div className="mn-ed-cs-media" data-project-card="true">
                    <AnimatedProjectCover
                      coverImage={cs.coverImage}
                      title={cs.title}
                      desktopPreview={cs.desktopPreview}
                      mobilePreview={cs.mobilePreview}
                      priority={idx < 2}
                    />
                    <span className="mn-ed-cs-pill">View project</span>
                  </div>

                  <div className="mn-ed-cs-content">
                    <div className="mn-ed-cs-num-row">
                      <span className="mn-ed-cs-num">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="mn-ed-cs-cat">{cs.category}</span>
                    </div>

                    <h2 className="mn-ed-cs-title">{cs.title}</h2>
                    <p className="mn-ed-cs-sub">{cs.subtitle}</p>

                    <div className="mn-ed-cs-cta">
                      <span className="mn-ed-cs-cta-text">Read case study</span>
                      <ArrowUpRight size={16} className="mn-ed-cs-arrow" />
                    </div>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
