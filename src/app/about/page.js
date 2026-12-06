import React from 'react';
import {
  Briefcase,
  Clock,
  Compass,
  Layers,
  PenTool,
  CheckCircle2,
  Circle,
  Waypoints,
  Handshake,
  ArrowUpRight,
} from 'lucide-react';
import MenoaHeader from '@/components/menoa/MenoaHeader';
import MenoaFooter from '@/components/menoa/MenoaFooter';
import MenoaButton from '@/components/menoa/MenoaButton';
import MenoaToolsCarousel from '@/components/menoa/MenoaToolsCarousel';
import { HeroEntrance } from '@/components/portfolio/Motion';
import {
  PROFILE,
  ABOUT_CONTENT,
  VERIFIED_EXPERIENCE,
  EDUCATION,
} from '@/data/portfolioContent';

export const metadata = {
  title: 'About me',
  description:
    'About Sheelash Singh Bhadoriya — Senior Product Designer in Indore, India with 6 years of experience.',
};

export default function AboutPage() {
  return (
    <>
      <MenoaHeader />
      <main className="mn-main">
        <div className="mn-container">
          <HeroEntrance>
            <div className="mn-page-hero">
              <span className="mn-eyebrow">About me</span>
              <h1 className="mn-h1" style={{ maxWidth: 680 }}>
                The designer behind the work.
              </h1>
              <p className="mn-lead-p" style={{ maxWidth: 600 }}>
                {ABOUT_CONTENT.intro}
              </p>
            </div>
          </HeroEntrance>

          {/* Menoa /about-me 2-Row Bento Grid */}
          <section className="mn-bento-wrap">
            {/* Row 1 */}
            <div className="mn-bento-row-1">
              <div className="mn-bento-card">
                <div className="mn-bento-bio-top">
                  <img
                    src={PROFILE.portrait}
                    alt={PROFILE.name}
                    className="mn-bento-avatar"
                  />
                  <div className="mn-bento-pills">
                    <span className="mn-inner-pill">
                      <Briefcase size={15} strokeWidth={1.75} />
                      <span>40+ Projects</span>
                    </span>
                    <span className="mn-inner-pill">
                      <Clock size={15} strokeWidth={1.75} />
                      <span>6+ years of experience</span>
                    </span>
                  </div>
                </div>
                <div>
                  <p className="mn-body-p">{ABOUT_CONTENT.journey[0]}</p>
                  <p className="mn-body-p" style={{ marginBottom: 0 }}>
                    {ABOUT_CONTENT.journey[1]}
                  </p>
                </div>
              </div>

              <div className="mn-bento-card">
                <div className="mn-process-pills">
                  <div className="mn-process-step-pill">
                    <Compass size={16} />
                    <span>01 · Product discovery</span>
                  </div>
                  <div className="mn-process-step-pill">
                    <Layers size={16} />
                    <span>02 · IA &amp; user flows</span>
                  </div>
                  <div className="mn-process-step-pill">
                    <PenTool size={16} />
                    <span>03 · Figma UI &amp; tokens</span>
                  </div>
                  <div className="mn-process-step-pill">
                    <CheckCircle2 size={16} />
                    <span>04 · Developer handoff</span>
                  </div>
                </div>
                <div>
                  <h2 className="mn-project-title" style={{ marginBottom: 4 }}>
                    How I work
                  </h2>
                  <p className="mn-body-p" style={{ marginBottom: 0 }}>
                    Structured discovery and reusable components from day one.
                  </p>
                </div>
              </div>
            </div>

            {/* Row 2 */}
            <div className="mn-bento-row-2">
              <div className="mn-bento-card">
                <MenoaToolsCarousel />
                <div>
                  <h2 className="mn-project-title" style={{ marginBottom: 4 }}>
                    Tools I use daily
                  </h2>
                  <p className="mn-body-p" style={{ marginBottom: 0 }}>
                    The tools I use daily to bring your ideas to life.
                  </p>
                </div>
              </div>

              <div className="mn-bento-card">
                <div className="mn-process-pills">
                  <div className="mn-process-step-pill">
                    <Circle size={17} strokeWidth={1.75} />
                    <span>Clarity over complexity</span>
                  </div>
                  <div className="mn-process-step-pill">
                    <Waypoints size={17} strokeWidth={1.75} />
                    <span>Strategy over trends</span>
                  </div>
                  <div className="mn-process-step-pill">
                    <Handshake size={17} strokeWidth={1.75} />
                    <span>Partnerships over one-off</span>
                  </div>
                </div>
                <div>
                  <h2 className="mn-project-title" style={{ marginBottom: 4 }}>
                    What I stand for
                  </h2>
                  <p className="mn-body-p" style={{ marginBottom: 0 }}>
                    Great design solves problems first, looks beautiful second.
                  </p>
                </div>
              </div>

              <div className="mn-bento-photo-card">
                <img src={PROFILE.portrait} alt={PROFILE.name} />
              </div>
            </div>
          </section>

          {/* Verified Experience Section */}
          <section className="mn-sec" style={{ paddingTop: 24 }}>
            <div className="mn-sec-head">
              <span className="mn-eyebrow">Experience</span>
              <h2 className="mn-h2">Career &amp; Education</h2>
            </div>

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
                  </div>
                </div>
              ))}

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

            <div style={{ marginTop: 40, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <MenoaButton href="/work" label="View my work" variant="primary" />
              <MenoaButton
                href={PROFILE.resumePdf}
                label="Open Resume PDF"
                variant="secondary"
                external
                icon={<ArrowUpRight size={15} />}
              />
            </div>
          </section>
        </div>
      </main>
      <MenoaFooter />
    </>
  );
}
