import React from 'react';
import { ArrowUpRight, Linkedin, Github, Mail, FileText } from 'lucide-react';
import MenoaHeader from '@/components/menoa/MenoaHeader';
import MenoaFooter from '@/components/menoa/MenoaFooter';
import MenoaButton from '@/components/menoa/MenoaButton';
import MenoaProjectCard from '@/components/menoa/MenoaProjectCard';
import AnimatedGridBackground from '@/components/menoa/AnimatedGridBackground';
import {
  MenoaAvailabilityPill,
  MenoaLogoMarquee,
  MenoaShowcaseMarquee,
  MenoaServicesMarquee,
  MenoaStepsSection,
  MenoaCtaFaqSection,
} from '@/components/menoa/MenoaHomeSections';
import { HeroEntrance } from '@/components/portfolio/Motion';
import { TextReveal, MagneticButton } from '@/components/portfolio/MotionPrimitives';
import { PROFILE } from '@/data/portfolioContent';
import { featuredHomeProjects } from '@/data/portfolioCatalog';

export default function HomePage() {
  // Show Menoa's exact 2x2 Featured Grid (Top 4 strongest case studies)
  const topFour = featuredHomeProjects.slice(0, 7);

  return (
    <>
      <MenoaHeader />

      <main className="mn-main">
        {/* 1. Hero Section */}
        <section className="mn-hero">
          <AnimatedGridBackground />
          <div className="mn-container mn-hero-layer">
            <HeroEntrance>
              <div className="mn-hero-center">
                <MenoaAvailabilityPill />

                <h1 className="mn-h1" style={{ maxWidth: 920 }}>
                  <TextReveal delay={0.05} duration={0.8}>Making complex products</TextReveal>
                  <br />
                  <TextReveal delay={0.18} duration={0.8}>simpler for people.</TextReveal>
                </h1>

                <p className="mn-hero-sub">
                  I&apos;m a Senior Product Designer with 6 years of experience designing SaaS products, web platforms and mobile apps.
                  <br />
                  I enjoy understanding user needs, solving problems and making digital products easier to use.
                </p>

                <div className="mn-cta-row">
                  <MagneticButton>
                    <MenoaButton
                      href="/work"
                      label="Explore my work"
                      variant="primary"
                      icon={<ArrowUpRight size={15} strokeWidth={2} />}
                    />
                  </MagneticButton>
                  <MenoaButton
                    href="/resume"
                    label="View resume"
                    variant="secondary"
                    icon={<FileText size={15} strokeWidth={1.85} />}
                  />
                </div>

                <MenoaLogoMarquee />
              </div>
            </HeroEntrance>
          </div>

          <div className="mn-hero-layer">
            <MenoaShowcaseMarquee />
          </div>
        </section>

        {/* 2. Selected Projects (2x2 Grid) */}
        <section className="mn-sec">
          <div className="mn-container">
            <div className="mn-sec-head is-center">
              <span className="mn-eyebrow">Selected projects</span>
              <h2 className="mn-h2" style={{ maxWidth: 960 }}>
                Projects built on strategy, finished with craft.
              </h2>
            </div>

            <div className="mn-projects-grid mn-home-editorial-grid">
              {topFour.map((project, idx) => (
                <div
                  key={project.id}
                  className={
                    project.slug === 'cognitive-performance-saas-platform'
                      ? 'mn-home-featured-lead'
                      : undefined
                  }
                >
                  <MenoaProjectCard
                    project={project}
                    index={idx}
                    priority={idx < 2}
                  />
                </div>
              ))}
            </div>

            <div className="mn-center-cta" style={{ gap: 12, flexWrap: 'wrap' }}>
              <MenoaButton href="/case-studies" label="View case studies" variant="primary" />
              <MenoaButton href="/work" label="View all projects" variant="secondary" />
            </div>
          </div>
        </section>

        {/* 3. About Me (2-Column Split + Stat Cards + Portrait) */}
        <section className="mn-sec">
          <div className="mn-container">
            <div className="mn-about-split">
              <div className="mn-about-left">
                <span className="mn-eyebrow">About</span>
                <h2 className="mn-h2">Hi, I am {PROFILE.shortName}</h2>

                <div className="mn-social-pills">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mn-social-pill"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={15} />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mn-social-pill"
                    aria-label="GitHub"
                  >
                    <Github size={15} />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mn-social-pill"
                    aria-label="Email"
                  >
                    <Mail size={15} />
                  </a>
                  <a
                    href={PROFILE.resumePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mn-social-pill"
                    aria-label="Resume PDF"
                  >
                    <FileText size={15} />
                  </a>
                </div>

                <p className="mn-lead-p">
                  A Senior Product Designer in Indore with 6 years of experience crafting SaaS platforms, design systems and mobile apps, including 4 years in a lead role at Savo Technology.
                </p>

                <div className="mn-stat-grid">
                  <div className="mn-stat-card">
                    <p className="mn-stat-num">6+ years</p>
                    <p className="mn-stat-lbl">Design experience</p>
                  </div>
                  <div className="mn-stat-card">
                    <p className="mn-stat-num">40+</p>
                    <p className="mn-stat-lbl">Projects delivered</p>
                  </div>
                </div>
              </div>

              <div className="mn-about-portrait-box">
                <img src={PROFILE.portrait} alt={PROFILE.name} loading="lazy" />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Services Dual Marquee */}
        <section className="mn-sec">
          <div className="mn-container">
            <div className="mn-sec-head is-center">
              <span className="mn-eyebrow">What I do</span>
              <h2 className="mn-h2" style={{ maxWidth: 700 }}>
                Everything your product needs to ship right
              </h2>
            </div>

            <MenoaServicesMarquee />
          </div>
        </section>

        {/* 5. How It Works (3 Tilted Cards with Curved Arrows) */}
        <MenoaStepsSection />

        {/* 6. CTA & FAQ Split */}
        <MenoaCtaFaqSection />
      </main>

      <MenoaFooter />
    </>
  );
}
