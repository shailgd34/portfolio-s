'use client';

import React from 'react';
import { ArrowUpRight, Printer } from 'lucide-react';
import MenoaHeader from '@/components/menoa/MenoaHeader';
import MenoaFooter from '@/components/menoa/MenoaFooter';
import MenoaButton from '@/components/menoa/MenoaButton';
import { HeroEntrance } from '@/components/portfolio/Motion';
import {
  PROFILE,
  ABOUT_CONTENT,
  VERIFIED_EXPERIENCE,
  EDUCATION,
} from '@/data/portfolioContent';

export default function ResumePage() {
  return (
    <>
      <MenoaHeader />
      <main className="mn-main">
        <div className="mn-container-narrow" style={{ paddingTop: 176, paddingBottom: 96 }}>
          <HeroEntrance>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, paddingBottom: 36, borderBottom: '1px solid var(--mn-border)' }}>
              <div>
                <span className="mn-eyebrow">Curriculum Vitae</span>
                <h1 className="mn-h1" style={{ marginTop: 16 }}>
                  {PROFILE.name}
                </h1>
                <p className="mn-lead-p" style={{ marginTop: 10 }}>
                  {PROFILE.role} &middot; {PROFILE.location}
                </p>
              </div>

              <div className="mn-cta-row">
                <MenoaButton
                  onClick={() => window.print()}
                  label="Print"
                  variant="secondary"
                  icon={<Printer size={15} />}
                />
                <MenoaButton
                  href={PROFILE.resumePdf}
                  label="Open PDF Resume"
                  variant="primary"
                  external
                  icon={<ArrowUpRight size={15} />}
                />
              </div>
            </div>
          </HeroEntrance>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 56, paddingTop: 44 }}>
            <section>
              <h2 className="mn-h3">Profile</h2>
              <p className="mn-body-p" style={{ fontSize: 17, lineHeight: '27px' }}>
                Product Designer with 6 years of experience driving product discovery, UX architecture, UI design and Figma design systems across SaaS platforms, web applications and mobile products. Practical background in React and Next.js enables smoother collaboration with engineering teams.
              </p>
            </section>

            <section>
              <h2 className="mn-h3">Experience</h2>
              <div className="mn-exp-list">
                {VERIFIED_EXPERIENCE.map((item) => (
                  <div key={item.id} className="mn-exp-row">
                    <div>
                      <p className="mn-exp-period">{item.period}</p>
                      <p className="mn-exp-loc">{item.location}</p>
                    </div>
                    <div>
                      <h3 className="mn-exp-role">{item.role}</h3>
                      <p className="mn-exp-company">{item.company}</p>
                      <p className="mn-body-p">{item.summary}</p>
                      {item.highlights?.length > 0 && (
                        <ul className="mn-cs-bullets">
                          {item.highlights.map((h, i) => (
                            <li key={i}>{h}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="mn-h3">Skills &amp; Capabilities</h2>
              <div className="mn-bento-pills">
                {[
                  ...ABOUT_CONTENT.designSkills,
                  ...ABOUT_CONTENT.frontendStrengths,
                  'Figma',
                  'FigJam',
                  'Framer',
                ].map((skill) => (
                  <span key={skill} className="mn-inner-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h2 className="mn-h3">Education</h2>
              <div className="mn-exp-list">
                {EDUCATION.map((ed, idx) => (
                  <div key={idx} className="mn-exp-row">
                    <div>
                      <p className="mn-exp-period">{ed.period}</p>
                      <p className="mn-exp-loc">{ed.location}</p>
                    </div>
                    <div>
                      <h3 className="mn-exp-role">{ed.degree}</h3>
                      <p className="mn-exp-company">{ed.institution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
      <MenoaFooter />
    </>
  );
}
