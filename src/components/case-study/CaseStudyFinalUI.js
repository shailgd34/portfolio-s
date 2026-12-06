'use client';

import React from 'react';
import ScreenshotViewer from './ScreenshotViewer';
import CaseStudyReveal, {
  CaseStudyStagger,
  CaseStudyStaggerItem,
} from './CaseStudyReveal';

const SCREENS_BASE = '/images/projects/artwork-e-commerce-platform/screens';

const DEFAULT_FRESH_ART_SCREENS = [
  { span: 6, tall: true, src: `${SCREENS_BASE}/home-cream-full.webp`, title: 'Homepage', subtitle: 'Hero invitation, Founding Edition story, four-step rental intro and Circles preview.', tone: 'ivory' },
  { span: 6, tall: true, src: `${SCREENS_BASE}/artwork-detail.webp`, title: 'Artwork Details', subtitle: 'Room visualiser, thumbnail rail, Wishlist, Add to Cart and Make an Offer action.', tone: 'beige' },
  { span: 4, src: `${SCREENS_BASE}/discovery.webp`, title: 'Artwork Discovery', subtitle: 'Curated collections and exhibition browsing across themes.', tone: 'beige' },
  { span: 4, src: `${SCREENS_BASE}/explore.webp`, title: 'Visual Search', subtitle: 'Filter artworks by colour swatch, emotions, size (S/M/L) and orientation.', tone: 'ivory' },
  { span: 4, src: `${SCREENS_BASE}/cart.webp`, title: 'Cart & Checkout', subtitle: 'Itemised checkout totals, discount codes and shipping calculation.', tone: 'grey' },
  { span: 4, src: `${SCREENS_BASE}/price-plan.webp`, title: 'Subscription & Rental', subtitle: '1–3 artworks selector across monthly subscription plan tiers.', tone: 'ivory' },
  { span: 4, src: `${SCREENS_BASE}/artist-directory.webp`, title: 'Artist Discovery', subtitle: 'Browse independent artists alphabetically and explore featured studios.', tone: 'beige' },
  { span: 4, src: `${SCREENS_BASE}/artist-detail.webp`, title: 'Artist Profile', subtitle: 'Bio highlights, studio CV, verified badges and custom order requests.', tone: 'ivory' },
  { span: 4, src: `${SCREENS_BASE}/artwork-list.webp`, title: 'Artwork Management', subtitle: 'Structured 4-column catalogue connected to live availability states.', tone: 'grey' },
  { span: 4, src: `${SCREENS_BASE}/circle-page.webp`, title: 'Circles & Community', subtitle: 'Followers, studio posts, comments and peer artist connections.', tone: 'ivory' },
  { span: 4, src: `${SCREENS_BASE}/circle-blog.webp`, title: 'Blogs', subtitle: 'Editorial studio stories and artist articles.', tone: 'grey' },
  { span: 4, src: `${SCREENS_BASE}/admin-dashboard.webp`, title: 'Admin Dashboard', subtitle: 'Central overview for artworks, customers, orders and third-party API sync.', tone: 'beige' },
  { span: 4, src: `${SCREENS_BASE}/auth-login.webp`, title: 'Authentication', subtitle: 'Sign In with social login and user credentials.', tone: 'ivory' },
  { span: 4, src: `${SCREENS_BASE}/auth-register.webp`, title: 'Authentication', subtitle: 'Sign Up with invitation code and artist onboarding switch.', tone: 'ivory' },
  { span: 4, src: `${SCREENS_BASE}/auth-forgot.webp`, title: 'Authentication', subtitle: 'Forgot Password 4-digit OTP reset flow.', tone: 'ivory' },
];

export default function CaseStudyFinalUI({ ui, sectionId = 'final-ui' }) {
  const screens = ui.screens?.length ? ui.screens : DEFAULT_FRESH_ART_SCREENS;

  return (
    <section id={sectionId} className="ed-sec">
      <CaseStudyReveal>
        <div className="ed-split-4-8">
          <div>
            <h2 className="ed-h2">{ui.heading}</h2>
          </div>
          <div>
            <p className="ed-lead-muted">{ui.lead}</p>
          </div>
        </div>
      </CaseStudyReveal>

      <CaseStudyStagger className="ed-bento-grid" stagger={0.04}>
        {screens.map((sc, i) => (
          <CaseStudyStaggerItem
            key={`${sc.title}-${i}`}
            className={`${sc.span === 6 ? 'ed-bento-col-6' : 'ed-bento-col-4'} ${
              sc.mobileMockup ? 'is-mobile-mockup' : ''
            }`.trim()}
            hoverLift
          >
            <ScreenshotViewer
              previewSrc={sc.src}
              fullSrc={sc.fullSrc || sc.src}
              alt={sc.title}
              caption={sc.title}
              subtitle={sc.subtitle}
              bgTone={sc.tone || 'ivory'}
              enableHoverScroll
              bentoTall={Boolean(sc.tall)}
            />
          </CaseStudyStaggerItem>
        ))}
      </CaseStudyStagger>
    </section>
  );
}
