'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export type CoverDeviceType = 'browser' | 'desktop-app' | 'mobile' | 'tablet';
export type CoverAnimationType =
  | 'vertical-scroll'
  | 'horizontal-slide'
  | 'crossfade'
  | 'combined';

export interface CoverPreviewScreen {
  src: string;
  label?: string;
  animationType?: 'slide' | 'fade' | 'scroll';
  holdDuration?: number;
}

export interface AnimatedProjectCoverProps {
  projectId: string;
  projectTitle: string;
  projectSlug: string;
  coverImage: string;
  fullPageImage?: string | null;
  previewScreens?: CoverPreviewScreen[] | null;
  backgroundColor?: string;
  deviceType?: CoverDeviceType;
  animationType?: CoverAnimationType;
  scrollSpeed?: number; // px per second
  viewportAspectRatio?: string;
  mockupPosition?: 'center' | 'bottom';
  mockupScale?: number;
  priority?: boolean;
  compact?: boolean;
  onImageError?: () => void;
}

export default function AnimatedProjectCover({
  projectTitle,
  coverImage,
  fullPageImage,
  previewScreens,
  backgroundColor = '#EAECEF',
  deviceType = 'browser',
  animationType = 'vertical-scroll',
  scrollSpeed = 180,
  viewportAspectRatio = '4 / 3',
  mockupScale = 1,
  priority = false,
  compact = false,
  onImageError,
}: AnimatedProjectCoverProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const preloadedRef = useRef(false);

  const [canHover, setCanHover] = useState(false);
  const [inView, setInView] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [screenIndex, setScreenIndex] = useState(0);
  const [scrollDistance, setScrollDistance] = useState(0);
  const [scrollDuration, setScrollDuration] = useState(8);
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setCanHover(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCanHover(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Preload preview assets when approaching viewport & pause when offscreen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && !preloadedRef.current) {
          preloadedRef.current = true;
          if (fullPageImage) {
            const img = new window.Image();
            img.src = fullPageImage;
          }
          previewScreens?.forEach((s) => {
            const img = new window.Image();
            img.src = s.src;
          });
        }
      },
      { rootMargin: '200px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [fullPageImage, previewScreens]);

  // Multi-screen sequence timer
  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (
      !hovered ||
      !inView ||
      !canHover ||
      prefersReducedMotion ||
      !previewScreens ||
      previewScreens.length <= 1
    ) {
      return undefined;
    }
    if (screenIndex >= previewScreens.length - 1) return undefined;

    const current = previewScreens[screenIndex];
    const hold = current?.holdDuration ?? 1750;
    timerRef.current = setTimeout(() => {
      setScreenIndex((prev) => Math.min(prev + 1, previewScreens.length - 1));
    }, hold + 480);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [hovered, inView, canHover, prefersReducedMotion, screenIndex, previewScreens]);

  const handleFullPageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    const vp = viewportRef.current;
    if (!img?.naturalWidth || !img?.naturalHeight || !vp) return;
    const renderedH = (vp.clientWidth / img.naturalWidth) * img.naturalHeight;
    const dist = Math.max(0, Math.round(renderedH - vp.clientHeight));
    setScrollDistance(dist);
    const dur = Math.min(18, Math.max(6, Number((dist / Math.max(80, scrollSpeed)).toFixed(1))));
    setScrollDuration(dur);
  };

  const handleMouseEnter = () => {
    if (!canHover || prefersReducedMotion) return;
    setScreenIndex(0);
    setHovered(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canHover || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setHovered(false);
    setScreenIndex(0);
    setCursor((c) => ({ ...c, active: false }));
  };

  const hasScreens = Boolean(previewScreens && previewScreens.length > 0);
  const hasInteractivePreview = Boolean(fullPageImage || hasScreens);
  const activeScreen = hasScreens ? previewScreens![screenIndex] || previewScreens![0] : null;
  const activeMode = activeScreen?.animationType || (animationType === 'crossfade' ? 'fade' : 'slide');

  return (
    <div
      ref={containerRef}
      className={`mn-project-thumb mn-apc-root ${compact ? 'is-compact' : ''}`.trim()}
      style={{ backgroundColor, aspectRatio: viewportAspectRatio }}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Static 4:3 Default Cover */}
      <img
        src={coverImage}
        alt={`${projectTitle} showcase preview`}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onError={onImageError}
        className={`mn-card-cover-img ${
          hovered && hasInteractivePreview && canHover && !prefersReducedMotion ? 'is-hidden' : ''
        }`}
      />

      {/* Stationary Mockup + Animated Screen Content */}
      {hasInteractivePreview && canHover && !prefersReducedMotion && (
        <div className={`mn-apc-stage ${hovered ? 'is-active' : ''}`} aria-hidden="true">
          <div
            className={`mn-apc-device is-${deviceType}`}
            style={mockupScale !== 1 ? { transform: `scale(${mockupScale})` } : undefined}
          >
            {(deviceType === 'browser' || deviceType === 'desktop-app') && (
              <div className="mn-apc-chrome">
                <i />
                <i />
                <i />
              </div>
            )}
            {deviceType === 'mobile' && <span className="mn-apc-notch" />}

            <div ref={viewportRef} className="mn-apc-viewport">
              {hasScreens && activeScreen ? (
                <AnimatePresence mode="sync" initial={false}>
                  <motion.div
                    key={`${screenIndex}-${activeScreen.src}`}
                    className="mn-apc-screen-layer"
                    initial={activeMode === 'slide' ? { x: '100%', opacity: 0.9 } : { opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={activeMode === 'slide' ? { x: '-35%', opacity: 0 } : { opacity: 0 }}
                    transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <motion.img
                      src={activeScreen.src}
                      alt=""
                      className="mn-apc-screen-img"
                      initial={{ y: '0%' }}
                      animate={hovered && activeMode === 'scroll' ? { y: '-24%' } : { y: '0%' }}
                      transition={
                        hovered && activeMode === 'scroll'
                          ? { duration: 1.7, ease: 'easeInOut', delay: 0.25 }
                          : { duration: 0.25 }
                      }
                    />
                  </motion.div>
                </AnimatePresence>
              ) : fullPageImage ? (
                <img
                  src={fullPageImage}
                  alt=""
                  loading="lazy"
                  onLoad={handleFullPageLoad}
                  className={`mn-apc-fullpage-img ${hovered && inView ? 'is-scrolling' : ''}`}
                  style={{
                    '--apc-scroll-duration': `${scrollDuration || 9}s`,
                  } as React.CSSProperties}
                />
              ) : null}
            </div>
          </div>
        </div>
      )}

      {/* Minimal Circular View Project Cursor */}
      {canHover && !prefersReducedMotion && (
        <span
          className={`mn-apc-cursor ${cursor.active && hovered ? 'is-visible' : ''}`}
          style={{ transform: `translate3d(${cursor.x - 38}px, ${cursor.y - 38}px, 0)` }}
          aria-hidden="true"
        >
          View
          <br />
          Project
        </span>
      )}
    </div>
  );
}
