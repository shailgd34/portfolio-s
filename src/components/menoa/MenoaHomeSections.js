'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  Compass,
  Layout,
  Layers,
  Smartphone,
  Sparkles,
  Code2,
  Cpu,
  PhoneCall,
  Plus,
} from 'lucide-react';
import MenoaButton, { MenoaChatIcon } from './MenoaButton';
import { PROFILE } from '@/data/portfolioContent';
import { defaultReviews } from '@/components/voss/siteData';

export function MenoaAvailabilityPill({
  desktopText = 'Senior Product Designer · Available for projects',
  mobileText = 'Available for projects',
}) {
  return (
    <div className="mn-status-pill">
      <span className="mn-pulse-wrap" aria-hidden="true">
        <span className="mn-pulse-ring" />
        <span className="mn-pulse-dot" />
      </span>
      <span className="mn-status-desktop">{desktopText}</span>
      <span className="mn-status-mobile">{mobileText}</span>
    </div>
  );
}

const CLIENT_BRANDS = [
  { name: 'Fresh Art Club', mark: 'frame' },
  { name: 'Neuro Kaizen', mark: 'pulse' },
  { name: 'Morrow AI', mark: 'spark' },
  { name: 'NZL App', mark: 'grid' },
  { name: 'Medvita', mark: 'cross' },
  { name: 'TugaTrades', mark: 'bars' },
  { name: 'EasyRide', mark: 'route' },
  { name: 'Pace Pulse', mark: 'dot' },
];

function BrandMark({ type }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      {type === 'frame' && <rect x="2.5" y="2.5" width="11" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.5" />}
      {type === 'pulse' && <path d="M2 8h3l2-4 2.5 8 2-4H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />}
      {type === 'spark' && <path d="M8 2v12M2 8h12M3.8 3.8l8.4 8.4M12.2 3.8l-8.4 8.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />}
      {type === 'grid' && <path d="M2.5 2.5h4.5v4.5H2.5zM9 2.5h4.5v4.5H9zM2.5 9h4.5v4.5H2.5zM9 9h4.5v4.5H9z" stroke="currentColor" strokeWidth="1.4" />}
      {type === 'cross' && <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />}
      {type === 'bars' && <path d="M3 13V9M8 13V5M13 13V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />}
      {type === 'route' && <path d="M3 12c0-4 10-4 10-8M3 12h.01M13 4h.01" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />}
      {type === 'dot' && <circle cx="8" cy="8" r="4.5" stroke="currentColor" strokeWidth="1.8" />}
    </svg>
  );
}

export function MenoaLogoMarquee() {
  const loop = [...CLIENT_BRANDS, ...CLIENT_BRANDS];
  return (
    <div className="mn-logo-marquee" aria-label="Selected client platforms">
      <div className="mn-logo-track">
        {loop.map((brand, i) => (
          <span key={i} className="mn-logo-item">
            <BrandMark type={brand.mark} />
            <span>{brand.name}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

const SHOWCASE_SLIDES = [
  {
    src: '/herobanner/1.jpg',
    width: 461,
    slug: 'morrow-ai',
    title: 'Morrow AI',
  },
  {
    src: '/herobanner/2.jpg',
    width: 461,
    slug: 'artwork-e-commerce-platform',
    title: 'Fresh Art Club',
  },
  {
    src: '/herobanner/3.avif',
    width: 570,
    slug: 'event-catering-hospitality-platform',
    title: 'Caters Platform',
  },
  {
    src: '/herobanner/4.png',
    width: 461,
    slug: 'trading-financial-analytics-platform',
    title: 'TugaTrades',
  },
  {
    src: '/herobanner/5.jpg',
    width: 300,
    href: '/graphics',
    title: 'Brand Logos',
  },
  {
    src: '/herobanner/6.png',
    width: 380,
    href: '/graphics',
    title: 'Banners & Visual Design',
  },
];

export function MenoaShowcaseMarquee() {
  const slides = [...SHOWCASE_SLIDES, ...SHOWCASE_SLIDES];
  return (
    <div className="mn-showcase-marquee" aria-label="Featured work showcase reel">
      <div className="mn-showcase-track">
        {slides.map((slide, i) => (
          <Link
            key={i}
            href={slide.href || `/work/${slide.slug}`}
            className="mn-showcase-slide"
            style={{ width: slide.width }}
            data-project-card="true"
            aria-label={`View ${slide.title}`}
          >
            <img src={slide.src} alt={slide.title} loading={i < 6 ? 'eager' : 'lazy'} />
          </Link>
        ))}
      </div>
    </div>
  );
}

const SERVICE_ROW_1 = [
  { label: 'Product design', icon: Briefcase },
  { label: 'UX architecture', icon: Compass },
  { label: 'UI design', icon: Layout },
  { label: 'Design systems', icon: Layers },
];

const SERVICE_ROW_2 = [
  { label: 'SaaS dashboards', icon: Cpu },
  { label: 'Mobile apps', icon: Smartphone },
  { label: 'Prototyping', icon: Sparkles },
  { label: 'React & Next.js', icon: Code2 },
];

export function MenoaServicesMarquee() {
  const r1 = [...SERVICE_ROW_1, ...SERVICE_ROW_1, ...SERVICE_ROW_1];
  const r2 = [...SERVICE_ROW_2, ...SERVICE_ROW_2, ...SERVICE_ROW_2];

  return (
    <div className="mn-services-marquee">
      <div className="mn-services-row">
        <div className="mn-services-track is-left">
          {r1.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="mn-service-pill">
                <Icon size={20} strokeWidth={1.6} />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mn-services-row">
        <div className="mn-services-track is-right">
          {r2.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="mn-service-pill">
                <Icon size={20} strokeWidth={1.6} />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const STEPS = [
  {
    num: '01',
    title: 'Understand your product goals',
    desc: 'We walk through your users, business constraints and core workflows so everyone agrees on the real problem first.',
    tilt: 'is-tilt-left',
  },
  {
    num: '02',
    title: 'Structure flows & design system',
    desc: 'I map the information architecture, key user journeys and reusable Figma components cleanly before visual polish.',
    tilt: 'is-center',
  },
  {
    num: '03',
    title: 'Design UI & handoff to build',
    desc: 'You get responsive screens, edge states and clear specifications ready for React, Next.js or native engineers.',
    tilt: 'is-tilt-right',
  },
];

export function MenoaStepsSection() {
  return (
    <section className="mn-sec">
      <div className="mn-container">
        <div className="mn-sec-head is-center">
          <span className="mn-eyebrow">How it works</span>
          <h2 className="mn-h2" style={{ maxWidth: 700 }}>
            Three steps to your next shipped product.
          </h2>
        </div>

        <div className="mn-steps-stage">
          {/* Decorative curved SVG arrow 1 (Card 01 -> Card 02 top) */}
          <svg
            className="mn-step-arrow mn-step-arrow--1"
            viewBox="0 0 82 44"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3 36C22 10 52 6 76 18M76 18L66 10M76 18L66 25"
              stroke="#050505"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Decorative curved SVG arrow 2 (Card 02 -> Card 03 bottom) */}
          <svg
            className="mn-step-arrow mn-step-arrow--2"
            viewBox="0 0 86 54"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 12C24 40 54 44 80 28M80 28L70 22M80 28L72 38"
              stroke="#050505"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="mn-steps-grid">
            {STEPS.map((s) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className={`mn-step-card ${s.tilt}`}
              >
                <div>
                  <span className="mn-step-num">{s.num}</span>
                  <h3 className="mn-step-title">{s.title}</h3>
                </div>
                <p className="mn-step-desc">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const TESTIMONIAL_AVATARS = ['/ijart.png', '/portfolio/Nzl App/mainone.png', '/portfolio/Out App/mainone.png', '/portfolio/Crconi Digital/mainone.png', '/portfolio/fresh art club/mainone.png'];

export function MenoaTestimonialsSection() {
  const items = defaultReviews.slice(0, 6);
  // Keep authentic entries without inventing synthetic quotes
  return (
    <section id="testimonials" className="mn-sec">
      <div className="mn-container">
        <div className="mn-sec-head is-center">
          <span className="mn-eyebrow">Kind words</span>
          <h2 className="mn-h2" style={{ maxWidth: 700 }}>
            Words from people I&apos;ve worked with.
          </h2>
        </div>

        <div className="mn-testimonials-grid">
          {items.map((rev, idx) => (
            <motion.article
              key={rev.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.32, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="mn-testimonial-card"
            >
              <p className="mn-testimonial-quote">&ldquo;{rev.f4}&rdquo;</p>
              <div className="mn-testimonial-author">
                <div className="mn-testimonial-avatar">
                  <span>{rev.f1.split(' ').map((w) => w[0]).join('').slice(0, 2)}</span>
                </div>
                <div>
                  <p className="mn-testimonial-name">{rev.f1}</p>
                  <p className="mn-testimonial-role">
                    {rev.f2} &middot; {rev.f5}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}

          {/* 6th Balanced Summary Card pointing to Verified Experience */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.32, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mn-testimonial-card is-highlight"
          >
            <div>
              <p className="mn-testimonial-quote">
                4 years leading UI/UX systems and client product delivery at Savo Technology, plus 2 years prior across web and product teams in Indore.
              </p>
            </div>
            <div className="mn-testimonial-author">
              <img
                src={PROFILE.portrait}
                alt={PROFILE.name}
                className="mn-testimonial-avatar-img"
              />
              <div>
                <p className="mn-testimonial-name">{PROFILE.name}</p>
                <p className="mn-testimonial-role">Senior Product Designer &middot; Experience</p>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: 'What roles and projects are you currently open to?',
    a: 'I am open to Senior Product Designer, Product Designer, and Senior UI/UX Designer roles, as well as select end-to-end product design collaborations.',
  },
  {
    q: 'How many years of design experience do you have?',
    a: 'I have 6 years of total experience (2020–2026) in Indore, India, including 4 years as Senior Product Designer / Frontend Developer at Savo Technology Pvt. Ltd.',
  },
  {
    q: 'What does your product design process look like?',
    a: 'I start by clarifying business rules and user roles, structure the information architecture and flows in FigJam, validate layouts with wireframes, and ship responsive Figma components with full handoff documentation.',
  },
  {
    q: 'Do you also work on design systems in Figma?',
    a: 'Yes. I organise typography scales, colour variables, auto-layout components, and responsive states so engineers can reuse patterns consistently across web and mobile.',
  },
  {
    q: 'How does your frontend background help your design work?',
    a: 'Knowing React, Next.js, and CSS means I account for real responsive constraints, edge states, and component reusability early on, which makes developer collaboration much smoother.',
  },
  {
    q: 'Where can I view your resume and detailed case studies?',
    a: 'You can inspect case studies directly under Projects or open my formatted PDF resume from the navigation bar and footer.',
  },
];

export function MenoaCtaFaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="mn-sec">
      <div className="mn-container">
        <div className="mn-cta-faq-grid">
          <div className="mn-cta-col">
            <MenoaAvailabilityPill />
            <h2 className="mn-h2" style={{ marginTop: 12 }}>
              Have a project or role in mind? Let&apos;s make it real.
            </h2>
            <p className="mn-lead-p">
              Tell me about your product team, timeline, or design requirements. I&apos;d be glad to connect and walk through my work.
            </p>
            <div className="mn-cta-row">
              <MenoaButton
                href={`mailto:${PROFILE.email}`}
                label="Email directly"
                variant="primary"
                icon={<PhoneCall size={15} strokeWidth={2} />}
              />
              <MenoaButton
                href="/contact"
                label="Let's chat"
                variant="secondary"
                icon={<MenoaChatIcon size={20} />}
              />
            </div>
          </div>

          <div className="mn-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={idx} className={`mn-faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="mn-faq-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="mn-faq-plus"
                      aria-hidden="true"
                    >
                      <Plus size={18} strokeWidth={1.75} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="mn-faq-divider" />
                        <p className="mn-faq-answer">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
