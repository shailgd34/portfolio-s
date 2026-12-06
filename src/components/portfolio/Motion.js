'use client';

import React from 'react';
import { MotionConfig, motion } from 'framer-motion';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function FadeIn({
  children,
  delay = 0,
  duration = 0.34,
  y = 12,
  className = '',
  style,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: EASE_EDITORIAL }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function HeroEntrance({ children, delay = 0, className = '', style }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, delay, ease: EASE_EDITORIAL }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
