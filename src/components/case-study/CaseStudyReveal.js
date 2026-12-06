'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const GALLERY_EASE = [0.22, 1, 0.36, 1];

export default function CaseStudyReveal({ children, className = '', delay = 0 }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
      whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.52, delay, ease: GALLERY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function CaseStudyStagger({ children, className = '', delay = 0.04, stagger = 0.06 }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.06 }}
      variants={{
        hidden: {},
        visible: {
          transition: prefersReduced
            ? { duration: 0.2 }
            : { staggerChildren: stagger, delayChildren: delay },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function CaseStudyStaggerItem({
  children,
  className = '',
  hoverLift = false,
  yOffset = 14,
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      variants={{
        hidden: prefersReduced ? { opacity: 0 } : { opacity: 0, y: yOffset },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: GALLERY_EASE },
        },
      }}
      whileHover={
        hoverLift && !prefersReduced
          ? { y: -3, transition: { duration: 0.22, ease: GALLERY_EASE } }
          : undefined
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
