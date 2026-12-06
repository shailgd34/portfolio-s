'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUp, FileDown } from 'lucide-react';
import MenoaHeader from '@/components/menoa/MenoaHeader';
import MenoaFooter from '@/components/menoa/MenoaFooter';
import { exportSinglePagePdf } from './exportSinglePagePdf';

export default function CaseStudyLayout({
  prevProject = null,
  nextProject = null,
  pdfFilename = 'Fresh-Art-Club-Case-Study',
  children,
}) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  const [showTop, setShowTop] = useState(false);
  const [preparingPdf, setPreparingPdf] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadPdf = async () => {
    if (preparingPdf) return;
    setPreparingPdf(true);
    try {
      await exportSinglePagePdf(pdfFilename);
    } finally {
      setPreparingPdf(false);
    }
  };

  return (
    <>
      <MenoaHeader editorial />

      <div className="ed-progress-track" aria-hidden="true">
        <motion.div className="ed-progress-fill" style={{ scaleX }} />
      </div>

      <main className="ed-page">
        <article className="ed-container">{children}</article>

        {(prevProject || nextProject) && (
          <section className="ed-pager-band" aria-label="More projects">
            <div className="ed-container">
              <div className="ed-pager-grid">
                {prevProject ? (
                  <Link href={`/work/${prevProject.slug}`} className="ed-pager-item">
                    <span className="ed-pager-dir">
                      <ArrowLeft size={14} /> Previous
                    </span>
                    <strong>{prevProject.title}</strong>
                    <span className="ed-pager-cat">{prevProject.category}</span>
                  </Link>
                ) : (
                  <div />
                )}

                {nextProject && (
                  <Link href={`/work/${nextProject.slug}`} className="ed-pager-item is-next">
                    <span className="ed-pager-dir">
                      Next <ArrowRight size={14} />
                    </span>
                    <strong>{nextProject.title}</strong>
                    <span className="ed-pager-cat">{nextProject.category}</span>
                  </Link>
                )}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Sticky Footer-Area Floating Action Dock (Download PDF + Back to Top) */}
      <div className="ed-floating-dock" aria-label="Page actions">
        <motion.button
          type="button"
          onClick={handleDownloadPdf}
          disabled={preparingPdf}
          className="ed-dock-btn is-primary"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
        >
          <FileDown size={15} />
          <span>{preparingPdf ? 'Preparing PDF...' : 'Download PDF'}</span>
        </motion.button>

        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              onClick={handleBackToTop}
              className="ed-dock-btn"
              aria-label="Back to top"
              initial={{ opacity: 0, scale: 0.9, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 8 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              <ArrowUp size={15} />
              <span>Back to top</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <MenoaFooter editorial />
    </>
  );
}
