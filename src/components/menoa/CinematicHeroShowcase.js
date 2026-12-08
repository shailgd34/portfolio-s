'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

const GALLERY_SCREENS = [
  {
    id: 'nk',
    title: 'Neuro Kaizen',
    category: 'SaaS · Performance Dashboard',
    slug: 'cognitive-performance-saas-platform',
    image: '/images/projects/cognitive-performance-saas-platform/screens/01-dashboard-overview.webp',
    isMobile: false,
  },
  {
    id: 'fac',
    title: 'Fresh Art Club',
    category: 'Product Design · Art Marketplace',
    slug: 'artwork-e-commerce-platform',
    image: '/images/projects/artwork-e-commerce-platform/screens/home-cream-full.webp',
    isMobile: false,
  },
  {
    id: 'nzl',
    title: 'NZL App',
    category: 'Mobile App · Reverse Bidding',
    slug: 'reverse-bidding-services-marketplace',
    image: '/images/projects/reverse-bidding-services-marketplace/screens/01-mobile-feed.webp',
    isMobile: true,
  },
  {
    id: 'morrow',
    title: 'Morrow AI',
    category: 'AI Workspace · Dashboard',
    slug: 'morrow-ai',
    image: '/images/projects/morrow-ai/screens/01-workspace-home.webp',
    isMobile: false,
  },
  {
    id: 'useful',
    title: 'Useful Finance',
    category: 'Fintech SaaS · Banking',
    slug: 'financial-management-saas-platform',
    image: '/images/projects/financial-management-saas-platform/screens/ai-assistant.webp',
    isMobile: false,
  },
  {
    id: 'medvita',
    title: 'Medvita',
    category: 'Healthcare SaaS · Portal',
    slug: 'health-management-platform',
    image: '/images/projects/health-management-platform/screens/homepage.webp',
    isMobile: false,
  },
];

export default function CinematicHeroShowcase() {
  const reduced = useReducedMotion();

  return (
    <div className="mn-cinematic-gallery" aria-label="Product UI showcase">
      <div className="mn-cg-track">
        {GALLERY_SCREENS.map((item, idx) => (
          <motion.div
            key={item.id}
            className={`mn-cg-item ${item.isMobile ? 'is-mobile' : ''}`}
            initial={reduced ? false : { opacity: 0, y: 28, scale: 0.97 }}
            animate={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15 + idx * 0.07, ease: EASE }}
          >
            <Link href={`/work/${item.slug}`} className="mn-cg-link">
              <div className="mn-cg-frame">
                <img src={item.image} alt={`${item.title} UI`} loading="eager" />
              </div>
              <div className="mn-cg-caption">
                <span className="mn-cg-title">{item.title}</span>
                <span className="mn-cg-cat">{item.category}</span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
