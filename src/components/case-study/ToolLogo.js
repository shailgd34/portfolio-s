'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GALLERY_EASE } from './CaseStudyReveal';

export function ToolLogo({ name }) {
  if (name === 'Figma') {
    return (
      <svg width="22" height="22" viewBox="0 0 38 57" fill="none" aria-hidden="true">
        <path d="M19 28.5C19 23.253 23.253 19 28.5 19S38 23.253 38 28.5 33.747 38 28.5 38 19 33.747 19 28.5Z" fill="#1ABCFE" />
        <path d="M0 47.5C0 42.253 4.253 38 9.5 38H19v9.5C19 52.747 14.747 57 9.5 57S0 52.747 0 47.5Z" fill="#0ACF83" />
        <path d="M19 0v19h9.5C33.747 19 38 14.747 38 9.5S33.747 0 28.5 0H19Z" fill="#FF7262" />
        <path d="M0 9.5C0 14.747 4.253 19 9.5 19H19V0H9.5C4.253 0 0 4.253 0 9.5Z" fill="#F24E1E" />
        <path d="M0 28.5C0 33.747 4.253 38 9.5 38H19V19H9.5C4.253 19 0 23.253 0 28.5Z" fill="#A259FF" />
      </svg>
    );
  }
  if (name === 'FigJam') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#9747FF" />
        <path d="M7 13.5c1.5-3 3.5-3 5 0s3.5 3 5 0" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        <circle cx="8" cy="8.5" r="1.5" fill="#FFCD29" />
      </svg>
    );
  }
  if (name === 'Notion') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="#0E1A26" strokeWidth="1.8" fill="#FFFFFF" />
        <path d="M8.5 16.5V7.8l7 8.4V7.8" stroke="#0E1A26" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === 'Microsoft Teams') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="5" width="12" height="14" rx="2.5" fill="#5059C9" />
        <path d="M5.5 9.5h5M8 9.5v5.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="17.5" cy="8" r="2.2" fill="#7B83EB" />
        <path d="M15 12h4.5a2 2 0 012 2v3a2 2 0 01-2 2H15" fill="#7B83EB" />
      </svg>
    );
  }
  if (name === 'Adobe Photoshop') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect width="24" height="24" rx="5" fill="#001E36" />
        <text x="4.5" y="16.5" fill="#31A8FF" fontSize="11" fontWeight="700" fontFamily="sans-serif">
          Ps
        </text>
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#0D63F3" />
      <path d="M5.5 16V8l4.5 5 4.5-5v8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="18.5" cy="15.5" r="1.4" fill="#FFFFFF" />
    </svg>
  );
}

export default function ToolLogoStrip({ tools }) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="ed-meta-tools" aria-label="Tools used in this project">
      {tools.map((tool) => (
        <motion.span
          key={tool.name}
          className="ed-meta-tool-badge"
          title={tool.name}
          aria-label={tool.name}
          whileHover={
            prefersReduced
              ? undefined
              : { y: -2, scale: 1.08, transition: { duration: 0.18, ease: GALLERY_EASE } }
          }
        >
          <ToolLogo name={tool.name} />
        </motion.span>
      ))}
    </div>
  );
}
