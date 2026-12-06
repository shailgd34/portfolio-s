'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export type ScreenAnimationType = 'slide' | 'fade' | 'scroll';

export interface PreviewScreenItem {
  src: string;
  label?: string;
  animationType?: ScreenAnimationType;
  holdDuration?: number;
}

export interface MobileProjectPreviewProps {
  projectTitle: string;
  projectSlug: string;
  coverImage: string;
  backgroundColor?: string;
  deviceType?: 'iphone' | 'android';
  previewScreens: PreviewScreenItem[];
  transitionDuration?: number;
  screenHoldDuration?: number;
  animationType?: ScreenAnimationType;
  priority?: boolean;
  compact?: boolean;
}

export default function MobileProjectPreview({
  projectTitle,
  coverImage,
  backgroundColor = '#EEF3FB',
  deviceType = 'iphone',
  previewScreens,
  transitionDuration = 480,
  screenHoldDuration = 1750,
  animationType = 'slide',
  priority = false,
  compact = false,
}: MobileProjectPreviewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [canHover, setCanHover] = useState(false);
  const [screenIndex, setScreenIndex] = useState(0);
  const preloadedRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setCanHover(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCanHover(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const preloadScreens = () => {
    if (preloadedRef.current || typeof window === 'undefined') return;
    preloadedRef.current = true;
    previewScreens.forEach((item) => {
      const img = new window.Image();
      img.src = item.src;
    });
  };

  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (!hovered || !canHover || prefersReducedMotion || previewScreens.length <= 1) {
      return undefined;
    }

    // Hold final screen until mouse leaves
    if (screenIndex >= previewScreens.length - 1) {
      return undefined;
    }

    const current = previewScreens[screenIndex];
    const hold = current?.holdDuration ?? screenHoldDuration;

    timerRef.current = setTimeout(() => {
      setScreenIndex((prev) => Math.min(prev + 1, previewScreens.length - 1));
    }, hold + transitionDuration);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [hovered, canHover, prefersReducedMotion, screenIndex, previewScreens, screenHoldDuration, transitionDuration]);

  const handleMouseEnter = () => {
    preloadScreens();
    if (!canHover || prefersReducedMotion) return;
    setScreenIndex(0);
    setHovered(true);
  };

  const handleMouseLeave = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setHovered(false);
    setScreenIndex(0);
  };

  const activeScreen = previewScreens[screenIndex] || previewScreens[0];
  const activeMode = activeScreen?.animationType || animationType;
  const durSec = transitionDuration / 1000;

  return (
    <div
      className={`mn-project-thumb mn-mobile-preview-thumb ${compact ? 'is-compact' : ''}`.trim()}
      style={{ backgroundColor }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Static 4:3 default cover (always shown on touch, reduced motion, and default state) */}
      <img
        src={coverImage}
        alt={`${projectTitle} showcase preview`}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        className={`mn-card-cover-img ${hovered && canHover && !prefersReducedMotion ? 'is-hidden' : ''}`}
      />

      {/* Animated Phone Frame + Screen Viewport (only active on desktop hover) */}
      {canHover && !prefersReducedMotion && (
        <div
          className={`mn-mpp-stage ${hovered ? 'is-active' : ''}`}
          aria-hidden="true"
        >
          <motion.div
            className={`mn-mpp-phone ${deviceType === 'android' ? 'is-android' : 'is-iphone'}`}
            initial={false}
            animate={{ y: hovered ? -5 : 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {deviceType === 'iphone' && <span className="mn-mpp-notch" />}

            <div className="mn-mpp-viewport">
              <AnimatePresence mode="sync" initial={false}>
                {activeScreen && (
                  <motion.div
                    key={`${screenIndex}-${activeScreen.src}`}
                    className="mn-mpp-screen-layer"
                    initial={
                      activeMode === 'slide'
                        ? { x: '100%', opacity: 0.9 }
                        : { opacity: 0 }
                    }
                    animate={{ x: 0, opacity: 1 }}
                    exit={
                      activeMode === 'slide'
                        ? { x: '-35%', opacity: 0 }
                        : { opacity: 0 }
                    }
                    transition={{
                      duration: durSec,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <motion.img
                      src={activeScreen.src}
                      alt=""
                      className="mn-mpp-screen-img"
                      initial={{ y: '0%' }}
                      animate={
                        hovered && activeMode === 'scroll'
                          ? { y: '-24%' }
                          : { y: '0%' }
                      }
                      transition={
                        hovered && activeMode === 'scroll'
                          ? { duration: 1.7, ease: 'easeInOut', delay: 0.25 }
                          : { duration: 0.25 }
                      }
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          <span className="mn-mpp-view-pill">View Project</span>
        </div>
      )}
    </div>
  );
}
