'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Maximize2, X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { GALLERY_EASE } from './CaseStudyReveal';

export default function ScreenshotViewer({
  previewSrc,
  fullSrc,
  alt,
  caption,
  subtitle,
  bgTone = 'ivory', // 'ivory' | 'beige' | 'grey'
  aspectRatio,
  enableHoverScroll = false,
  bentoTall = false,
  className = '',
}) {
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [isTall, setIsTall] = useState(false);
  const [scrollDuration, setScrollDuration] = useState('8s');
  const prefersReduced = useReducedMotion();

  const modalSrc = fullSrc || previewSrc;

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setZoom((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))));
      } else if (e.key === '-') {
        e.preventDefault();
        setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))));
      } else if (e.key === '0') {
        e.preventDefault();
        setZoom(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const handleImgLoad = (e) => {
    if (!enableHoverScroll) return;
    const img = e.currentTarget;
    if (!img?.naturalWidth || !img?.naturalHeight) return;
    const ratio = img.naturalHeight / img.naturalWidth;
    if (ratio > 1.02) {
      setIsTall(true);
      const sec = Math.min(11, Math.max(4, Number((ratio * 2.2).toFixed(1))));
      setScrollDuration(`${sec}s`);
    } else {
      setIsTall(false);
    }
  };

  return (
    <>
      <figure className={`ed-sv-figure ${className}`.trim()}>
        <div
          className={`ed-sv-frame is-${bgTone} ${
            enableHoverScroll && isTall ? 'is-hover-scrollable' : ''
          }`.trim()}
        >
          <div
            className={`ed-sv-media ${bentoTall ? 'is-bento-tall' : ''}`}
            style={{
              ...(aspectRatio && !bentoTall ? { aspectRatio } : {}),
              '--sv-scroll-duration': scrollDuration,
            }}
          >
            <img
              src={enableHoverScroll && fullSrc ? fullSrc : previewSrc}
              alt={alt || caption || 'Product design interface'}
              loading="lazy"
              onLoad={handleImgLoad}
            />
          </div>

          {enableHoverScroll && isTall && (
            <span className="ed-sv-scroll-hint" aria-hidden="true">
              Hover to scroll
            </span>
          )}

          <motion.button
            type="button"
            className="ed-sv-launch"
            onClick={() => {
              setZoom(1);
              setOpen(true);
            }}
            whileTap={prefersReduced ? undefined : { scale: 0.95 }}
            aria-label={`View full screen: ${alt || caption || 'Screen'}`}
          >
            <Maximize2 size={13} strokeWidth={1.9} />
            <span>View full screen</span>
          </motion.button>
        </div>

        {(caption || subtitle) && (
          <figcaption className="ed-sv-caption">
            {caption && <strong>{caption}</strong>}
            {subtitle && <span>{subtitle}</span>}
          </figcaption>
        )}
      </figure>

      <AnimatePresence>
        {open && (
          <motion.div
            className="ed-sv-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={alt || caption || 'Full screen view'}
            data-lenis-prevent
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <motion.div
              className="ed-sv-modal"
              onClick={(e) => e.stopPropagation()}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.26, ease: GALLERY_EASE }}
            >
              <div className="ed-sv-toolbar">
                <div className="ed-sv-toolbar-title">
                  <strong>{alt || caption || 'Screen Preview'}</strong>
                  {subtitle && <span>{subtitle}</span>}
                </div>

                <div className="ed-sv-controls">
                  <motion.button
                    type="button"
                    className="ed-sv-tool-btn"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))}
                    aria-label="Zoom out"
                  >
                    <ZoomOut size={15} />
                  </motion.button>
                  <span className="ed-sv-zoom-pct">{Math.round(zoom * 100)}%</span>
                  <motion.button
                    type="button"
                    className="ed-sv-tool-btn"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setZoom((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))))}
                    aria-label="Zoom in"
                  >
                    <ZoomIn size={15} />
                  </motion.button>
                  <motion.button
                    type="button"
                    className="ed-sv-tool-btn"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setZoom(1)}
                    aria-label="Reset zoom"
                  >
                    <RotateCcw size={14} />
                  </motion.button>
                  <motion.button
                    type="button"
                    className="ed-sv-tool-btn is-close"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setOpen(false)}
                    aria-label="Close modal"
                  >
                    <X size={16} />
                  </motion.button>
                </div>
              </div>

              <div className="ed-sv-scroll" data-lenis-prevent>
                <div
                  className="ed-sv-canvas"
                  style={{ width: `${Math.round(zoom * 100)}%` }}
                >
                  <img src={modalSrc} alt={alt || caption || 'Full screen preview'} />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
