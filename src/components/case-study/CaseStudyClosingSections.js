'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Play, FlaskConical, Accessibility, Lightbulb, Compass } from 'lucide-react';
import ScreenshotViewer from './ScreenshotViewer';
import CaseStudyReveal from './CaseStudyReveal';

export default function CaseStudyClosingSections({
  prototype,
  validation,
  outcomes,
}) {
  const [embedOpen, setEmbedOpen] = useState(false);

  return (
    <>
      {/* 12. Interactive prototype */}
      <section id="prototype" className="ed-sec">
        <CaseStudyReveal>
          <div className="ed-split-5-7" style={{ alignItems: 'center' }}>
            <div>
              <h2 className="ed-h2">{prototype.heading}</h2>
              <p className="ed-lead-muted">{prototype.text}</p>

              <div className="ed-hero-links" style={{ marginTop: 24 }}>
                {prototype.url && (
                  <a
                    href={prototype.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-text-cta is-primary"
                  >
                    <span>{prototype.primaryCta || 'View Figma Prototype'}</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}
                {prototype.liveUrl && (
                  <a
                    href={prototype.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-text-cta"
                  >
                    <span>Open Live Portal</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}
                {prototype.adminUrl && (
                  <a
                    href={prototype.adminUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-text-cta"
                  >
                    <span>View Admin Figma</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}
                {!embedOpen && prototype.embedUrl && (
                  <button
                    type="button"
                    onClick={() => setEmbedOpen(true)}
                    className="ed-text-cta is-btn"
                  >
                    <Play size={13} />
                    <span>Load inline preview</span>
                  </button>
                )}
              </div>
            </div>

            <div>
              {embedOpen && prototype.embedUrl ? (
                <div className="ed-proto-iframe-box">
                  <iframe
                    title={prototype.iframeTitle || 'Figma Interactive Prototype'}
                    src={prototype.embedUrl}
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              ) : (
                <ScreenshotViewer
                  previewSrc={prototype.previewImage}
                  fullSrc={prototype.fullImage}
                  alt={prototype.previewAlt || 'Interactive prototype preview'}
                  bgTone={prototype.bgTone || 'ivory'}
                  aspectRatio="16 / 9"
                />
              )}
            </div>
          </div>
        </CaseStudyReveal>
      </section>

      {/* 14. Usability Testing & Accessibility */}
      <section id="validation" className="ed-sec">
        <CaseStudyReveal>
          <div className="ed-reading">
            <h2 className="ed-h2">{validation.heading}</h2>
            <p className="ed-disclosure">{validation.disclosure}</p>
          </div>

          <div className="ed-split-6-6" style={{ marginTop: 32 }}>
            <div>
              <div className="ed-role-head">
                <span className="ed-role-icon" aria-hidden="true">
                  <FlaskConical size={20} strokeWidth={1.65} />
                </span>
                <h3 className="ed-h3" style={{ margin: 0 }}>{validation.testingHeading || 'Proposed Usability Testing'}</h3>
              </div>
              <ul className="ed-plain-list">
                {validation.testingAreas.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="ed-role-head">
                <span className="ed-role-icon" aria-hidden="true">
                  <Accessibility size={20} strokeWidth={1.65} />
                </span>
                <h3 className="ed-h3" style={{ margin: 0 }}>{validation.accessibilityHeading || 'Accessibility'}</h3>
              </div>
              <ul className="ed-plain-list">
                {validation.accessibilityNotes.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </div>
        </CaseStudyReveal>
      </section>

      {/* 15. Outcomes & Learnings */}
      <section id="outcomes" className="ed-sec is-last">
        <CaseStudyReveal>
          <div className="ed-reading">
            <h2 className="ed-h2">{outcomes.heading}</h2>
            <h3 className="ed-h3">{outcomes.outcomesHeading || 'Design Outcomes'}</h3>
            <div className="ed-reading-flow">
              {outcomes.reflection.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="ed-split-6-6" style={{ marginTop: 40 }}>
            <div>
              <div className="ed-role-head">
                <span className="ed-role-icon" aria-hidden="true">
                  <Lightbulb size={20} strokeWidth={1.65} />
                </span>
                <h3 className="ed-h3" style={{ margin: 0 }}>{outcomes.learningsHeading || 'Key Learnings'}</h3>
              </div>
              <ul className="ed-plain-list">
                {outcomes.learnings.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="ed-role-head">
                <span className="ed-role-icon" aria-hidden="true">
                  <Compass size={20} strokeWidth={1.65} />
                </span>
                <h3 className="ed-h3" style={{ margin: 0 }}>{outcomes.nextStepsHeading || 'Next Steps'}</h3>
              </div>
              <ul className="ed-plain-list">
                {outcomes.nextSteps.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          </div>
        </CaseStudyReveal>
      </section>
    </>
  );
}
