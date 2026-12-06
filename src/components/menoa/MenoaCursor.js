'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function MenoaCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hoverProject, setHoverProject] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 360, mass: 0.4 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    setEnabled(true);

    const onMove = (e) => {
      setVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target;
      if (target && target.closest) {
        setHoverProject(Boolean(target.closest('[data-project-card="true"]')));
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className={`mn-cursor ${hoverProject ? 'is-project' : ''}`}
      style={{
        x: smoothX,
        y: smoothY,
      }}
      animate={{
        width: hoverProject ? 86 : 10,
        height: hoverProject ? 86 : 10,
        marginLeft: hoverProject ? -43 : -5,
        marginTop: hoverProject ? -43 : -5,
      }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      {hoverProject && (
        <span className="mn-cursor-text">
          View
          <br />
          project
        </span>
      )}
    </motion.div>
  );
}
