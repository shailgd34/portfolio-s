'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, FileDown } from 'lucide-react';
import ScreenshotViewer from './ScreenshotViewer';
import ToolLogoStrip from './ToolLogo';
import { GALLERY_EASE } from './CaseStudyReveal';
import { exportSinglePagePdf } from './exportSinglePagePdf';

export default function CaseStudyHero({ data }) {
  const prefersReduced = useReducedMotion();
  const [preparingPdf, setPreparingPdf] = useState(false);

  const handleDownloadPdf = async () => {
    if (preparingPdf) return;
    setPreparingPdf(true);
    try {
      const slugName = (data.title || 'Case-Study').trim().replace(/\s+/g, '-') + '-Case-Study';
      await exportSinglePagePdf(slugName);
    } finally {
      setPreparingPdf(false);
    }
  };

  const itemVariants = {
    hidden: prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.48, ease: GALLERY_EASE },
    },
  };

  return (
    <section id="introduction" className="ed-sec ed-hero-sec">
      <div className="ed-hero-grid">
        <motion.div
          className="ed-hero-main"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: prefersReduced
                ? { duration: 0.2 }
                : { staggerChildren: 0.055, delayChildren: 0.03 },
            },
          }}
        >
          <motion.div variants={itemVariants}>
            <Link href="/case-studies" className="ed-back-link">
              <ArrowLeft size={15} strokeWidth={1.75} />
              <span>All case studies</span>
            </Link>
          </motion.div>

          {data.sectionTag && (
            <motion.p variants={itemVariants} className="ed-project-kicker">
              {data.sectionTag}
            </motion.p>
          )}
          <motion.h1 variants={itemVariants} className="ed-h1">
            {data.title}
          </motion.h1>
          <motion.p variants={itemVariants} className="ed-subtitle">
            {data.subtitle}
          </motion.p>
          <motion.p variants={itemVariants} className="ed-intro-p">
            {data.intro}
          </motion.p>

          <motion.div variants={itemVariants} className="ed-hero-links">
            <motion.a
              href={data.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-text-cta is-primary"
              whileHover={prefersReduced ? undefined : { y: -1 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            >
              <span>Live website</span>
              <ArrowUpRight size={15} />
            </motion.a>
            <motion.a
              href={data.links.prototype}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-text-cta"
              whileHover={prefersReduced ? undefined : { y: -1 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            >
              <span>Figma prototype</span>
              <ArrowUpRight size={15} />
            </motion.a>
            {data.links.adminFigma && (
              <motion.a
                href={data.links.adminFigma}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-text-cta"
                whileHover={prefersReduced ? undefined : { y: -1 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              >
                <span>Admin panel</span>
                <ArrowUpRight size={15} />
              </motion.a>
            )}
            <motion.button
              type="button"
              onClick={handleDownloadPdf}
              disabled={preparingPdf}
              className="ed-text-cta ed-pdf-btn"
              whileHover={prefersReduced ? undefined : { y: -1 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            >
              <FileDown size={15} />
              <span>{preparingPdf ? 'Preparing PDF...' : 'Download PDF'}</span>
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.dl
          className="ed-meta-ledger"
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14, ease: GALLERY_EASE }}
        >
          {data.meta.map((item) => (
            <div
              key={item.label}
              className={`ed-meta-row ${item.label === 'Tools Used' ? 'is-tools' : ''}`}
            >
              <dt>{item.label}</dt>
              <dd>
                {item.label === 'Tools Used' && data.tools?.length > 0 ? (
                  <ToolLogoStrip tools={data.tools} />
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Main Editorial Hero Presentation */}
      <motion.div
        className="ed-hero-composition"
        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.988 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.18, ease: GALLERY_EASE }}
      >
        <div className="ed-hero-stage-main">
          <ScreenshotViewer
            previewSrc={data.heroImage}
            fullSrc={data.heroFullImage}
            alt={`${data.title} interface overview`}
            caption={data.heroCaption || `${data.title} product overview`}
            bgTone={data.heroBgTone || 'ivory'}
            aspectRatio="16 / 9"
          />
        </div>
      </motion.div>
    </section>
  );
}
