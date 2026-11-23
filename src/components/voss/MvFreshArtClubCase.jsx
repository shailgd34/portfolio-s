'use client';

import React, { useState, useRef } from 'react';
import {
  FONTS,
  colorsOf,
  cssVars,
  siteFontCss,
  fontsOf,
  Glyph,
  Btn,
  useMagnet,
  CSS_BASE,
  CSS_MOTION,
  useOn,
  Head,
  Eyebrow,
  rise,
} from './scaffold';
import { siteData } from './siteData';

const CS_FILM = '#0E0D0C';
const CS_LIGHT = '#FFF1DA';
const csPad = (n) => String(Math.max(0, n)).padStart(2, '0');

// Deterministic torn paper edge (matches MvPress.js)
const tornOf = (seed) => {
  let s = seed * 9301 + 49297;
  const r = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const top = [],
    bot = [];
  for (let i = 0; i <= 24; i++) {
    const x = (i / 24) * 100;
    top.push(`${x.toFixed(2)}% ${(r() * 7).toFixed(1)}px`);
    bot.push(`${(100 - x).toFixed(2)}% calc(100% - ${(r() * 7).toFixed(1)}px)`);
  }
  return `polygon(${top.join(',')},${bot.join(',')})`;
};

// Deterministic semi-transparent tape strip (matches MvPress.js)
const tapeOf = (seed) => {
  const a = 1 + (seed % 3),
    b = 2 + (seed % 2);
  return `polygon(0 ${a * 8}%,${a}% 0,${100 - b}% ${b * 6}%,100% 0,${100 - a}% 100%,${b * 2}% ${100 - a * 9}%,0 100%)`;
};

export default function MvFreshArtClubCase(props = {}) {
  const {
    backLabel = 'All work',
    backLink = '/work',
    rollLabel = 'Frame',
    sheetTitle = 'Call sheet',
    sheetNo = 'Prod. No. 04',
    directorLabel = 'Lead Designer',
    stamp = 'Shipped 2024',
    coverTag = 'A-cam · fresh-art-club',
    bpHint = 'auto',
  } = props;

  const c = colorsOf(props);
  const { D, B, M } = fontsOf(props);
  const site = siteData;

  const root = useRef(null);
  const on = useOn(root, true, false, 0.02);
  useMagnet(root, true);

  // Interactive Prototyping State: Rental Duration Slider
  const [rentMonths, setRentMonths] = useState(3);
  const artworkOriginalPrice = 850;
  const monthlyRentalRate = 45;
  const totalRentPaid = rentMonths * monthlyRentalRate;
  const rentCredit = totalRentPaid; // 100% of rental fee credited
  const remainingToBuy = Math.max(0, artworkOriginalPrice - rentCredit);

  // Loupe Zoom State
  const [zoomActive, setZoomActive] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });

  // Heatmap View Mode State
  const [showHeatmap, setShowHeatmap] = useState(true);

  // Active Screen Filter & Slider State (Fixed Height & 1-2 Screens View)
  const [activeScreenTab, setActiveScreenTab] = useState('all');
  const [screenSlideIndex, setScreenSlideIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(1);
  const [imageFitMode, setImageFitMode] = useState('contain');

  // Information Architecture Hierarchy Spotlight State
  const [activeIaBranch, setActiveIaBranch] = useState('all');

  // Interactive Typography & Design System State
  const [typeTesterText, setTypeTesterText] = useState('Curating Contemporary European Art');
  const [typeTesterWeight, setTypeTesterWeight] = useState(700);
  const [copiedColor, setCopiedColor] = useState(null);

  const handleCopyColor = (hex) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(hex);
    }
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const figmaLink =
    'https://www.figma.com/proto/wJ9rztO00EHFXWbOJrTDJE/Fresh-Art-Club-Design?node-id=2241-8905';
  const adminLink =
    'https://www.figma.com/proto/IgTuxPHurIMzxbPLHLLnXl/Fresh-Art-admin?node-id=1-2146&p=f&viewport=325%2C679%2C0.13&t=XvOUlpq4mzDIayYQ-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A2146&page-id=0%3A1&show-proto-sidebar=1';
  const liveLink = 'https://freshartclub.com/';

  // Design Tools for Luggage Tags (from user image media_1795430331727_86364a0e.jpg)
  const designTags = [
    { name: 'Figma', code: 'DESIGN · 01' },
    { name: 'Framer', code: 'DESIGN · 02' },
    { name: 'Canva', code: 'DESIGN · 03' },
    { name: 'Adobe Photoshop', code: 'DESIGN · 04' },
    { name: 'Illustrator', code: 'DESIGN · 05' },
    { name: 'Protopie', code: 'PROTOTYPING · 06' },
    { name: 'InDesign', code: 'DESIGN · 07' },
    { name: 'Figjam', code: 'DESIGN · 08' },
    { name: 'MIRO', code: 'DESIGN · 09' },
    { name: 'AI Tools', code: 'DESIGN · 10' },
    { name: 'hotjar', code: 'ANALYTICS · 18' },
  ];

  // Code Tools for Luggage Tags (from user image media_1795430331727_86364a0e.jpg)
  const codeTags = [
    { name: 'React', code: 'CODE · 11' },
    { name: 'Next.js', code: 'CODE · 12' },
    { name: 'TypeScript', code: 'CODE · 13' },
    { name: 'Tailwind', code: 'CODE · 14' },
    { name: 'Bootstrap', code: 'CODE · 15' },
    { name: 'WordPress', code: 'CODE · 16' },
    { name: 'Git', code: 'CODE · 17' },
  ];

  // 12 Verified High-Fidelity Screens for Uniform Mockup Showcase
  const screens = [
    {
      id: 'hero',
      title: 'Curated Homepage & Editorial Hero',
      category: 'marketplace',
      src: '/portfolio/fresh art club/herobanner.png',
      caption: 'Editorial brutalist landing screen spotlighting featured European contemporary artists, trending artworks, and dual purchase or monthly rental CTAs.',
    },
    {
      id: 'collection',
      title: 'Complete European Art Collections',
      category: 'marketplace',
      src: '/portfolio/fresh art club/all-collection.png',
      caption: 'Full collection catalog organized by curated movements, media types, and regional European galleries with real-time availability.',
    },
    {
      id: 'discovery',
      title: 'Faceted Artwork Discovery & Filter Architecture',
      category: 'marketplace',
      src: '/portfolio/fresh art club/discovery.png',
      caption: 'Multi-dimensional filter system allowing collectors to refine searches by medium, dimensions (cm), color palette, price tier, and rental availability.',
    },
    {
      id: 'artworks',
      title: 'Curated Fine Art Exhibition Feed',
      category: 'marketplace',
      src: '/portfolio/fresh art club/artworks.png',
      caption: 'Dynamic visual catalog showcasing contemporary European original paintings, sculptures, and mixed-media works with seamless masonry layout.',
    },
    {
      id: 'artwork-details',
      title: 'Artwork Details & Rental Acquisition View',
      category: 'marketplace',
      src: '/portfolio/fresh art club/Artwork details.png',
      caption: 'Lossless brushwork texture inspection, provenance documentation, and dual-mode transaction card enabling collectors to rent at €45/mo or purchase outright.',
    },
    {
      id: 'artist-list',
      title: 'Pan-European Verified Artist Directory',
      category: 'community',
      src: '/portfolio/fresh art club/artist-list.png',
      caption: 'Comprehensive roster of verified independent European creators with studio location pins, artistic disciplines, and catalog counts.',
    },
    {
      id: 'artist-profile',
      title: 'Artist Studio Profile, Bio & Provenance CV',
      category: 'community',
      src: '/portfolio/fresh art club/artistdetails.png',
      caption: 'Dedicated creator storefront featuring artist biography, international exhibition history, museum representation, and active available collection.',
    },
    {
      id: 'inventory',
      title: 'Multi-Vendor Studio Inventory & Telemetry',
      category: 'studio',
      src: '/portfolio/fresh art club/Artwork list.png',
      caption: 'Artist backend dashboard providing live inventory telemetry on artwork status (Available, Rented, Sold, In Transit) with automated monthly escrow payouts.',
    },
    {
      id: 'circles',
      title: 'Artist Circles, Journals & Collector Discussions',
      category: 'community',
      src: '/portfolio/fresh art club/Circle blog.png',
      caption: 'Interactive community forum and editorial journals where verified artists share studio processes, exhibition previews, and engage with collectors.',
    },
    {
      id: 'pricing',
      title: 'Artist Subscription Tiers (0% Sales Commission)',
      category: 'monetization',
      src: '/portfolio/fresh art club/price plan.png',
      caption: 'Predictable transparent membership tiers (Starter Free, Pro Studio €29/mo, Gallery Elite €79/mo) replacing predatory 50% traditional gallery commissions.',
    },
    {
      id: 'onboarding',
      title: 'Artist Onboarding & Studio Storefront Setup',
      category: 'onboarding',
      src: '/portfolio/fresh art club/get strted light theme.jpg',
      caption: 'Seamless guided onboarding allowing artists to verify credentials, upload digital certificates, configure payout IBANs, and publish storefronts.',
    },
    {
      id: 'responsive',
      title: 'Multi-Device Responsive Breakpoints & Mobile Web',
      category: 'responsive',
      src: '/portfolio/fresh art club/facresponsive.png',
      caption: 'Pixel-perfect mobile and tablet responsive layouts engineered for fluid browsing across iOS Safari, Android Chrome, and high-DPI desktop viewports.',
    },
  ];

  const filteredScreens =
    activeScreenTab === 'all'
      ? screens
      : screens.filter((s) => s.category === activeScreenTab);

  const visibleScreens =
    slidesToShow === 1
      ? [filteredScreens[screenSlideIndex] || filteredScreens[0]]
      : [
          filteredScreens[screenSlideIndex] || filteredScreens[0],
          filteredScreens[(screenSlideIndex + 1) % filteredScreens.length] || filteredScreens[0],
        ];

  const dfw = 800;
  const h2 = (txt, i) => (
    <header className="mvcs-h2" style={rise(on, 200 + i * 40, 18)}>
      <Head
        text={txt}
        on={on}
        D={D}
        size="clamp(32px,3.4vw,52px)"
        lh={1}
        style={{ fontWeight: dfw, fontStretch: '115%' }}
      />
    </header>
  );

  return (
    <section
      ref={root}
      className={`mv mv-sec mvcs${on ? ' is-on' : ' is-final'}`}
      style={{ ...cssVars(c), ...B, ...(props.style || {}) }}
      aria-label="Fresh Art Club — Product Design Case Study"
    >
      <link rel="stylesheet" href={FONTS} />
      <style
        dangerouslySetInnerHTML={{
          __html: CSS_BASE + CSS_MOTION + CSS_CS_CUSTOM + siteFontCss(props),
        }}
      />

      {/* =========================================================================
          01. ORIGINAL VOSS HERO BANNER
          ========================================================================= */}
      <div className="mv-dark mvcs-dk mvcs-top">
        <div className="mv-wrap">
          <div className="mvcs-bar" style={{ ...M, ...rise(on, 0, -8) }}>
            <a className="mvcs-back" href={backLink || '/work'}>
              <svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16">
                <path d="M19 12H5M11 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
              {backLabel}
            </a>
            <span className="mvcs-roll">
              {rollLabel} <b>04</b> / 06
            </span>
          </div>

          <div className="mvcs-hero">
            <div className="mvcs-hl">
              <Eyebrow
                text="CASE 04 — ART MARKETPLACE & WEB APPLICATION"
                on={on}
                M={M}
                delay={80}
              />
              <Head
                text="Fresh Art Club"
                tag="h1"
                on={on}
                D={D}
                size="clamp(40px,5.4vw,76px)"
                lh={0.96}
                delay={140}
                step={80}
                style={{ fontWeight: 800, fontStretch: '100%' }}
                className="mvcs-h1"
              />
              <p className="mvcs-hero-sub" style={{ ...B, ...rise(on, 220, 14) }}>
                Artwork selling & rental platform engineered for European artists and collectors, powered by a predictable subscription model with 0% sales commission.
              </p>

              <div className="mvcs-hero-btns" style={rise(on, 280, 16)}>
                <Btn
                  href={liveLink}
                  label="Live Website"
                  kind="solid"
                  arrow={true}
                  sub="Production"
                  target="_blank"
                  rel="noopener noreferrer"
                />
                <Btn
                  href={figmaLink}
                  label="Figma Prototype"
                  kind="ghost"
                  arrow={true}
                  sub="UI Prototype"
                  target="_blank"
                  rel="noopener noreferrer"
                />
                <Btn
                  href={adminLink}
                  label="Admin Panel"
                  kind="ghost"
                  arrow={true}
                  sub="Figma"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              </div>
            </div>

            {/* Voss Paper Call Sheet */}
            <div className="mvcs-sheet" style={{ ...M, ...rise(on, 420, 30) }}>
              <i className="mvcs-holes" aria-hidden="true">
                <b /><b /><b />
              </i>
              <p className="mvcs-sht">
                <b>{sheetTitle}</b>
                <span>{sheetNo}</span>
              </p>
              <dl className="mvcs-dl">
                <div><dt>Production</dt><dd>Fresh Art Club</dd></div>
                <div><dt>Client</dt><dd>Jordi Aunbell (Founder & Creative Director)</dd></div>
                <div><dt>Region</dt><dd>Europe (Multi-Vendor, Multi-Lang)</dd></div>
                <div><dt>Model</dt><dd>Subscription-Based (0% Commission)</dd></div>
                <div><dt>Year</dt><dd>2024</dd></div>
                <div><dt>Role</dt><dd>Lead Product Designer</dd></div>
                <div><dt>Team</dt><dd>Designer (Me), Fullstack Devs, Curators</dd></div>
                <div><dt>Stack</dt><dd>Figma, FigJam, Notion, Miro, Maze, Slack</dd></div>
              </dl>
              <div className="mvcs-actions">
                <Btn
                  href={liveLink}
                  label="Live Website"
                  kind="quiet"
                  arrow={true}
                  sub="Production"
                  target="_blank"
                  rel="noopener noreferrer"
                />
                <Btn
                  href={figmaLink}
                  label="Figma Prototype"
                  kind="quiet"
                  className="mv-ghost"
                  arrow={true}
                  sub="Prototype"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              </div>
              <p className="mvcs-sig">
                <span>{directorLabel}</span>
                <b>{site.name}</b>
                <em className="mvcs-stamp" aria-hidden="true">{stamp}</em>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Voss Cover Banner (Strict 1280x800 Fit) */}
      <div className="mvcs-cv">
        <div className="mv-wrap">
          <div className="mvcs-cover" style={rise(on, 260, 40)}>
            <img
              src="/portfolio/fresh art club/herobanner.png"
              alt="Fresh Art Club — Curated European Fine Art Marketplace"
              loading="eager"
              decoding="async"
              draggable={false}
            />
            <i className="mvcs-sweep" aria-hidden="true" />
            <i className="mvcs-key" aria-hidden="true" />
            <span className="mvcs-cm" aria-hidden="true"><i /><i /><i /><i /></span>
            <span className="mvcs-ctag" style={M} aria-hidden="true">{coverTag}</span>
            <a
              href={figmaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mvcs-cover-figma-badge"
              title="View interactive Figma prototype"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 2h8a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v0a4 4 0 0 1 4-4zm0 8h8a4 4 0 0 1 4 4v0a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v0a4 4 0 0 1 4-4zm0 8h4a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4 4 4 0 0 1-4-4v-4z" />
              </svg>
              <span>Figma Prototype ↗</span>
            </a>
          </div>
        </div>
      </div>

      {/* =========================================================================
          02. ABOUT & THE BRIEF (VOSS PAPER SECTION)
          ========================================================================= */}
      <div className="mvcs-pp">
        <div className="mv-wrap">
          {/* Lead Section */}
          <div className="mvcs-lead">
            <div>
              <p className="mvcs-k" style={M}>The short version</p>
              <p className="mvcs-lt" style={{ ...D, fontWeight: dfw }}>
                A subscription-driven artwork selling and rental platform engineered exclusively for the European art market.
              </p>
            </div>
            <div className="mvcs-stat">
              <p className="mvcs-k" style={M}>Core Outcome</p>
              <p className="mvcs-big" style={{ ...D }}>0% Fee</p>
              <p className="mvcs-bl">3 Predictable artist tiers with zero sales commission.</p>
            </div>
          </div>

          {/* The Brief */}
          <div className="mvcs-ch">
            {h2('The *Brief*', 0)}
            <div className="mvcs-body">
              <p>
                European independent artists lose up to 50% commission to traditional brick-and-mortar galleries, while first-time art collectors hesitate to purchase original artwork outright due to high price barriers and commitment anxiety.
              </p>
              <p>
                Fresh Art Club solves this by introducing a subscription-based multi-vendor marketplace tailored specifically for the European region. Artists retain 100% of their sales through predictable monthly plans (Starter Free, Pro Studio €29/mo, Gallery Elite €79/mo), while collectors can rent original artwork with 100% of rental fees credited toward outright purchase.
              </p>
            </div>
          </div>

          {/* What I Did */}
          <div className="mvcs-ch">
            {h2('What I *Did*', 1)}
            <ol className="mvcs-did">
              <li>
                <span style={M}>01</span>
                <div>
                  <b>Discovery & European Art Market Research</b>
                  <p>Conducted qualitative interviews with European painters and gallery curators to validate the 0% commission subscription thesis and the rental-to-own purchase model.</p>
                </div>
              </li>
              <li>
                <span style={M}>02</span>
                <div>
                  <b>Information Architecture & Two-Sided Flows</b>
                  <p>Structured an intuitive ecosystem supporting multi-language storefronts (EN, DE, FR), artist subscription billing, and a seamless collector rental-to-purchase checkout.</p>
                </div>
              </li>
              <li>
                <span style={M}>03</span>
                <div>
                  <b>Figma Design System & Token Foundation</b>
                  <p>Authored complete semantic design tokens in Figma featuring Georgia serif headings, Montserrat UI typography, and the verified 6-color palette.</p>
                </div>
              </li>
              <li>
                <span style={M}>04</span>
                <div>
                  <b>Interactive Prototyping & Developer Handoff</b>
                  <p>Constructed interactive prototypes with micro-interactions, canvas texture zoom loupe, and zero-drift token documentation for React/Next.js engineering.</p>
                </div>
              </li>
            </ol>
          </div>

          {/* =========================================================================
              03. DESIGN & CODE STACK (LUGGAGE TAGS EXACTLY AS USER IMAGE media_1795430331727_86364a0e.jpg)
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Tools & *Technologies*', 2)}
            <div className="mvcs-body">
              <p>
                The complete design toolchain, prototyping software, and production code stack leveraged to build and deploy Fresh Art Club across the European market.
              </p>
            </div>

            <div className="fac-tag-showcase-box" style={rise(on, 260, 20)}>
              {/* Left Column: Design [11] */}
              <div className="fac-tag-column">
                <div className="fac-tag-group-title">
                  <h3 style={D}>Design</h3>
                  <span className="fac-tag-count-badge" style={M}>11</span>
                </div>
                <div className="fac-tag-grid">
                  {designTags.map((tag, idx) => (
                    <div key={idx} className="fac-luggage-tag is-white">
                      <div className="fac-tag-grommet"><span /></div>
                      <div className="fac-tag-info">
                        <b style={D}>{tag.name}</b>
                        <span style={M}>{tag.code}</span>
                      </div>
                      <div className="fac-tag-stripe" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Code [07] */}
              <div className="fac-tag-column">
                <div className="fac-tag-group-title">
                  <h3 style={D}>Code</h3>
                  <span className="fac-tag-count-badge" style={M}>07</span>
                </div>
                <div className="fac-tag-grid">
                  {codeTags.map((tag, idx) => (
                    <div key={idx} className="fac-luggage-tag is-black">
                      <div className="fac-tag-grommet is-glow"><span /></div>
                      <div className="fac-tag-info">
                        <b style={D}>{tag.name}</b>
                        <span style={M}>{tag.code}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              04. UX RESEARCH & DISCOVERY (TORN PAPER CLIPPINGS)
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('UX Research & *Discovery*', 3)}
            <div className="mvcs-body">
              <p>
                We surveyed 180+ European artists and contemporary art collectors across Berlin, Paris, and Amsterdam to understand why online art transactions frequently stall.
              </p>
            </div>

            {/* Press Clipping Style Insight Cards */}
            <div className="fac-clipping-grid-3" style={rise(on, 260, 20)}>
              {/* Insight 1 */}
              <div className="fac-press-clipping is-tilt-left">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(1) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(4) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>INSIGHT NO. 01</span>
                    <span>BERLIN · PARIS</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    The 50% Commission Wall
                  </blockquote>
                  <p className="fac-clipping-text">
                    Traditional galleries charge 40–50% commission, leaving independent painters with little financial stability. Artists strongly favored a predictable monthly subscription with 0% sales cuts.
                  </p>
                  <div className="fac-clipping-by" style={M}>
                    <span>VALIDATION</span>
                    <b>92% Prefer Flat Subscription</b>
                  </div>
                </div>
              </div>

              {/* Insight 2 */}
              <div className="fac-press-clipping is-tilt-right">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(2) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(5) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>INSIGHT NO. 02</span>
                    <span>STOCKHOLM · MILAN</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    First-Time Buyer Hesitation
                  </blockquote>
                  <p className="fac-clipping-text">
                    68% of potential collectors hesitate to commit €800+ to an artwork unseen in their home lighting. A month-to-month rental option with full purchase credit eliminated this barrier.
                  </p>
                  <div className="fac-clipping-by" style={M}>
                    <span>VALIDATION</span>
                    <b>3.2x Higher Rent Click Rate</b>
                  </div>
                </div>
              </div>

              {/* Insight 3 */}
              <div className="fac-press-clipping is-tilt-center">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(3) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(6) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>INSIGHT NO. 03</span>
                    <span>EUROPE REGION</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    Cross-Border European Trust
                  </blockquote>
                  <p className="fac-clipping-text">
                    European buyers require localized VAT calculation, insured white-glove art couriers, and multi-language support (English, German, French) with Certificate of Authenticity guarantees.
                  </p>
                  <div className="fac-clipping-by" style={M}>
                    <span>VALIDATION</span>
                    <b>Cart Drop Reduced from 72% to 24%</b>
                  </div>
                </div>
              </div>
            </div>

            {/* Competitor Analysis Matrix */}
            <div className="fac-voss-box" style={{ marginTop: '36px', ...rise(on, 300, 20) }}>
              <p className="mvcs-k" style={{ ...M, marginBottom: '16px' }}>Competitor Analysis Matrix</p>
              <div className="fac-voss-table-wrap">
                <table className="fac-voss-table" style={M}>
                  <thead>
                    <tr>
                      <th>Platform</th>
                      <th>Business Model</th>
                      <th>Sales Commission</th>
                      <th>Art Rental</th>
                      <th>Region Focus</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><b>Saatchi Art</b></td>
                      <td>Commission-based</td>
                      <td>35% Cut</td>
                      <td>No Rental</td>
                      <td>Global / US Centric</td>
                    </tr>
                    <tr>
                      <td><b>Artsy</b></td>
                      <td>Gallery Marketplace</td>
                      <td>20% + Tier Sub</td>
                      <td>No Rental</td>
                      <td>Institutional / Global</td>
                    </tr>
                    <tr>
                      <td><b>Singulart</b></td>
                      <td>Curated Resale</td>
                      <td>50% Cut</td>
                      <td>No Rental</td>
                      <td>High-End Global</td>
                    </tr>
                    <tr className="fac-voss-row-highlight">
                      <td><b>Fresh Art Club</b></td>
                      <td><b>Artist Subscription</b></td>
                      <td><span className="fac-pill-green">0% Commission</span></td>
                      <td><span className="fac-pill-green">Yes (Rent-to-Own)</span></td>
                      <td><b>Europe Dedicated</b></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* =========================================================================
              05. EMPATHY MAPPING ANALYSIS (VOSS CLIPPINGS)
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Empathy *Analysis*', 4)}
            <div className="mvcs-body">
              <p>
                Synthesizing user thoughts, emotions, verbal feedback, and concrete purchasing behaviors across European artists and prospective art collectors.
              </p>
            </div>

            <div className="fac-clipping-grid-2" style={rise(on, 260, 20)}>
              {/* Quadrant 1: SAYS */}
              <div className="fac-press-clipping is-tilt-left">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(4) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(7) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>QUADRANT 01</span>
                    <span>WHAT USERS SAY</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    SAYS
                  </blockquote>
                  <ul className="fac-clipping-list" style={M}>
                    <li>“Giving 50% commission to a gallery makes it impossible to maintain my art studio.”</li>
                    <li>“I love contemporary art, but paying €1,200 upfront without testing it on my wall feels risky.”</li>
                    <li>“I want a predictable monthly income rather than waiting months for a random exhibition sale.”</li>
                  </ul>
                </div>
              </div>

              {/* Quadrant 2: THINKS */}
              <div className="fac-press-clipping is-tilt-right">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(5) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(8) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>QUADRANT 02</span>
                    <span>WHAT USERS THINK</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    THINKS
                  </blockquote>
                  <ul className="fac-clipping-list" style={M}>
                    <li>“Is this artwork genuine? Can I verify provenance and certificate authenticity online?”</li>
                    <li>“Will white-glove shipping handle delicate oil texture without damaging the canvas?”</li>
                    <li>“If I can rent for €45/mo and 100% is credited toward buying, I risk nothing by trying it.”</li>
                  </ul>
                </div>
              </div>

              {/* Quadrant 3: DOES */}
              <div className="fac-press-clipping is-tilt-right">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(6) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(9) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>QUADRANT 03</span>
                    <span>WHAT USERS DO</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    DOES
                  </blockquote>
                  <ul className="fac-clipping-list" style={M}>
                    <li>Zooms in repeatedly on paint texture and frame depth before reading the artist biography.</li>
                    <li>Abandons checkout immediately if unexpected European cross-border VAT fees appear.</li>
                    <li>Actively shares studio blogs and behind-the-scenes painting videos on social circles.</li>
                  </ul>
                </div>
              </div>

              {/* Quadrant 4: FEELS */}
              <div className="fac-press-clipping is-tilt-left">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(7) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(10) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>QUADRANT 04</span>
                    <span>WHAT USERS FEEL</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    FEELS
                  </blockquote>
                  <ul className="fac-clipping-list" style={M}>
                    <li><b>Artists:</b> Empowered by keeping 100% of sales; relieved by predictable subscription tiers.</li>
                    <li><b>Collectors:</b> Reassured by trial rental periods; delighted by seeing real art in natural light.</li>
                    <li><b>Trust:</b> Confident in multi-language European escrow protection and insured courier handling.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              06. USER PERSONAS (PRESS CLIPPINGS AS SEEN IN PORTFOLIO)
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Target *Personas*', 5)}
            <div className="fac-clipping-grid-2" style={rise(on, 240, 20)}>
              {/* Persona 1: Elena Rostova */}
              <div className="fac-press-clipping is-tilt-left">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(8) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(11) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>NO. 01 · PERSONA</span>
                    <span>BERLIN, GERMANY · PAINTER</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    I spend months creating an original series. Losing 50% to a gallery leaves me unable to sustain my studio space.
                  </blockquote>
                  <figcaption className="fac-clipping-byline">
                    <div className="fac-avatar-circle">ER</div>
                    <div>
                      <cite style={{ ...D, fontWeight: 760, fontStyle: 'normal' }}>Elena Rostova, 32</cite>
                      <p style={M}>Contemporary Painter · Berlin Studio Founder</p>
                    </div>
                  </figcaption>
                  <div className="fac-persona-spec" style={M}>
                    <div><span>GOAL</span><b>Keep 100% Sales Margin</b></div>
                    <div><span>NEED</span><b>Predictable Subscriptions</b></div>
                    <div><span>IMPACT</span><b>Pro Tier (€29/mo) with 0% Fee</b></div>
                  </div>
                </div>
              </div>

              {/* Persona 2: Marcus Lindqvist */}
              <div className="fac-press-clipping is-tilt-right">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(9) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(12) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>NO. 02 · PERSONA</span>
                    <span>STOCKHOLM, SWEDEN · COLLECTOR</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    Original artwork looks completely different in natural home lighting. Renting first gives me confidence to buy.
                  </blockquote>
                  <figcaption className="fac-clipping-byline">
                    <div className="fac-avatar-circle">ML</div>
                    <div>
                      <cite style={{ ...D, fontWeight: 760, fontStyle: 'normal' }}>Marcus Lindqvist, 39</cite>
                      <p style={M}>Private Collector & Architect · Stockholm</p>
                    </div>
                  </figcaption>
                  <div className="fac-persona-spec" style={M}>
                    <div><span>GOAL</span><b>Try Artwork at Home</b></div>
                    <div><span>NEED</span><b>Transparent EU Freight</b></div>
                    <div><span>IMPACT</span><b>Rent-to-Own with 100% Credit</b></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              07. INFORMATION ARCHITECTURE (HIERARCHICAL TREE ARCHITECTURE)
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Information *Architecture*', 6)}
            <div className="mvcs-body">
              <p>
                A multi-tier hierarchical tree structuring the pan-European ecosystem: descending from the global marketplace root domain through 4 strategic pillars, down to specific functional modules and actionable leaf endpoints.
              </p>
            </div>

            <div className="fac-ia-tree-canvas" style={rise(on, 260, 20)}>
              {/* Hierarchy Branch Spotlight Tabs */}
              <div className="fac-ia-filter-bar">
                <span className="fac-ia-filter-label" style={M}>Spotlight Branch:</span>
                {[
                  { id: 'all', label: 'All Hierarchy Trees' },
                  { id: 'discovery', label: '01 · Discovery Engine' },
                  { id: 'artwork', label: '02 · Artwork Experience' },
                  { id: 'studio', label: '03 · Artist Studio Suite' },
                  { id: 'checkout', label: '04 · European Core' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveIaBranch(tab.id)}
                    className={`fac-ia-filter-btn ${activeIaBranch === tab.id ? 'is-active' : ''}`}
                    style={M}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* LEVEL 0: ROOT SYSTEM NODE */}
              <div className="fac-ia-root-wrap">
                <div className="fac-ia-node is-root">
                  <div className="fac-ia-badge-row">
                    <span className="fac-ia-level-pill" style={M}>LEVEL 0 · ROOT ARCHITECTURE</span>
                    <span className="fac-ia-status-pill" style={M}>EU CORE DOMAIN</span>
                  </div>
                  <h3 style={D}>Fresh Art Club Global Platform</h3>
                  <p style={M}>Pan-European Dual-Mode Art Marketplace & Multi-Vendor SaaS Platform</p>
                </div>

                {/* Central Trunk Stem & Branch Distributor */}
                <div className="fac-ia-stem-trunk" />
                <div className="fac-ia-branch-distributor">
                  <span className="fac-ia-branch-joint joint-1" />
                  <span className="fac-ia-branch-joint joint-2" />
                  <span className="fac-ia-branch-joint joint-3" />
                  <span className="fac-ia-branch-joint joint-4" />
                </div>
              </div>

              {/* LEVEL 1 -> LEVEL 2 -> LEVEL 3: 4 PILLARS TREE */}
              <div className="fac-ia-pillars-grid">
                {/* PILLAR 01: DISCOVERY ENGINE */}
                <div className={`fac-ia-pillar-card ${activeIaBranch === 'all' || activeIaBranch === 'discovery' ? 'is-active' : 'is-dimmed'}`}>
                  <div className="fac-ia-connector-top" />
                  <div className="fac-ia-pillar-header">
                    <span className="fac-ia-level-tag" style={M}>L1 · PILLAR 01</span>
                    <h4 style={D}>Discovery Engine</h4>
                    <p style={M}>Collector Curation & Exploration</p>
                  </div>

                  <div className="fac-ia-submodules-list">
                    {/* L2 Module 1 */}
                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">├─</span>
                        <b style={D}>Curated Visual Feed</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Infinite Masonry</span>
                        <span>Curator Editorial</span>
                        <span>Artist Spotlight</span>
                      </div>
                    </div>

                    {/* L2 Module 2 */}
                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">├─</span>
                        <b style={D}>Faceted Search Engine</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Medium Filter</span>
                        <span>Dimensions (cm)</span>
                        <span>Palette & Orientation</span>
                        <span>Rental Price Tiers</span>
                      </div>
                    </div>

                    {/* L2 Module 3 */}
                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">└─</span>
                        <b style={D}>Artist Directory</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>European Studio Map</span>
                        <span>Verified Artist Badges</span>
                        <span>Curatorial Bio & CV</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* PILLAR 02: ARTWORK EXPERIENCE */}
                <div className={`fac-ia-pillar-card ${activeIaBranch === 'all' || activeIaBranch === 'artwork' ? 'is-active' : 'is-dimmed'}`}>
                  <div className="fac-ia-connector-top" />
                  <div className="fac-ia-pillar-header">
                    <span className="fac-ia-level-tag" style={M}>L1 · PILLAR 02</span>
                    <h4 style={D}>Artwork Experience</h4>
                    <p style={M}>Inspection & Dual Transactions</p>
                  </div>

                  <div className="fac-ia-submodules-list">
                    {/* L2 Module 1 */}
                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">├─</span>
                        <b style={D}>400% Impasto Loupe</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Micro-Zoom Drag</span>
                        <span>Surface Paint Lighting</span>
                        <span>Room Wall Visualizer</span>
                      </div>
                    </div>

                    {/* L2 Module 2 */}
                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">├─</span>
                        <b style={D}>Dual-Action Checkout</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Outright Buy (€850)</span>
                        <span>Flex Rent (€45/mo)</span>
                        <span>100% Credit Roll-Over</span>
                      </div>
                    </div>

                    {/* L2 Module 3 */}
                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">└─</span>
                        <b style={D}>Artwork Provenance Vault</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Exhibition History</span>
                        <span>Certificate of Origin</span>
                        <span>Physical Weight & Care</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* PILLAR 03: ARTIST STUDIO SUITE */}
                <div className={`fac-ia-pillar-card ${activeIaBranch === 'all' || activeIaBranch === 'studio' ? 'is-active' : 'is-dimmed'}`}>
                  <div className="fac-ia-connector-top" />
                  <div className="fac-ia-pillar-header">
                    <span className="fac-ia-level-tag" style={M}>L1 · PILLAR 03</span>
                    <h4 style={D}>Artist Studio Suite</h4>
                    <p style={M}>Multi-Vendor SaaS Management</p>
                  </div>

                  <div className="fac-ia-submodules-list">
                    {/* L2 Module 1 */}
                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">├─</span>
                        <b style={D}>0% Fee Subscription</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Starter Free (€0)</span>
                        <span>Pro Studio (€29/mo)</span>
                        <span>Gallery Elite (€79/mo)</span>
                        <span>Zero Commission</span>
                      </div>
                    </div>

                    {/* L2 Module 2 */}
                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">├─</span>
                        <b style={D}>Inventory Telemetry</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Available Status</span>
                        <span>Rented Active Counter</span>
                        <span>Sold Out Payout</span>
                        <span>Instant Price Adjust</span>
                      </div>
                    </div>

                    {/* L2 Module 3 */}
                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">└─</span>
                        <b style={D}>Storefront & Payouts</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Stripe Connect IBAN</span>
                        <span>Automated Monthly Escrow</span>
                        <span>Direct Collector Chat</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* PILLAR 04: EUROPEAN CORE & TRUST */}
                <div className={`fac-ia-pillar-card ${activeIaBranch === 'all' || activeIaBranch === 'checkout' ? 'is-active' : 'is-dimmed'}`}>
                  <div className="fac-ia-connector-top" />
                  <div className="fac-ia-pillar-header">
                    <span className="fac-ia-level-tag" style={M}>L1 · PILLAR 04</span>
                    <h4 style={D}>European Core</h4>
                    <p style={M}>Compliance & Community</p>
                  </div>

                  <div className="fac-ia-submodules-list">
                    {/* L2 Module 1 */}
                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">├─</span>
                        <b style={D}>Pan-European Checkout</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>EUR Currency Only</span>
                        <span>EN / FR / DE / ES / IT</span>
                        <span>EU VAT Cross-Border</span>
                        <span>Insured White Glove</span>
                      </div>
                    </div>

                    {/* L2 Module 2 */}
                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">├─</span>
                        <b style={D}>Digital Provenance</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Authenticity Certificate</span>
                        <span>QR Security Seal</span>
                        <span>Transferable Ownership</span>
                      </div>
                    </div>

                    {/* L2 Module 3 */}
                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">└─</span>
                        <b style={D}>Artist Circle & Blogs</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Curatorial Journal</span>
                        <span>Studio Visit Notes</span>
                        <span>Collector Feedbacks</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              08. FIGJAM-STYLE USER FLOW WITH CONNECTED ARROWS
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('User *Flows*', 7)}
            <div className="mvcs-body">
              <p>
                Illustrated below in an interactive FigJam visual canvas with connected directional arrows, distinguishing the Artist Monetization Journey from the Collector Rental-to-Purchase Path.
              </p>
            </div>

            <div className="fac-figjam-board" style={rise(on, 260, 20)}>
              <div className="fac-figjam-header">
                <span className="fac-figjam-logo" style={M}>FigJam Board · Interactive User Flows</span>
                <div className="fac-figjam-legend" style={M}>
                  <span className="fac-legend-item"><b className="fac-dot is-green" /> Entry / Start</span>
                  <span className="fac-legend-item"><b className="fac-dot is-blue" /> Action Node</span>
                  <span className="fac-legend-item"><b className="fac-dot is-yellow" /> Decision Diamond</span>
                  <span className="fac-legend-item"><b className="fac-dot is-purple" /> Goal / Payout</span>
                </div>
              </div>

              {/* Flow A: Artist Onboarding */}
              <div className="fac-figjam-track">
                <p className="mvcs-k" style={{ ...M, color: 'var(--mv-ink)' }}>Flow A · Artist Storefront Onboarding & Monetization</p>
                <div className="fac-figjam-diagram">
                  <div className="fac-fj-card is-start">
                    <span className="fac-fj-step" style={M}>01 · Start</span>
                    <b style={D}>Artist Registration</b>
                    <p style={M}>Create account & portfolio bio</p>
                  </div>

                  <div className="fac-fj-connector">
                    <svg viewBox="0 0 48 24" width="48" height="24" className="fac-fj-arrow-svg">
                      <defs>
                        <marker id="fj-arr-1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                          <polygon points="0 0, 6 3, 0 6" fill="#F2923A" />
                        </marker>
                      </defs>
                      <line x1="0" y1="12" x2="42" y2="12" stroke="#F2923A" strokeWidth="2" strokeDasharray="3 3" markerEnd="url(#fj-arr-1)" />
                    </svg>
                  </div>

                  <div className="fac-fj-card is-decision">
                    <span className="fac-fj-step" style={M}>02 · Decision</span>
                    <b style={D}>Choose Subscription Tier</b>
                    <p style={M}>Starter (€0) / Pro (€29) / Elite (€79)</p>
                  </div>

                  <div className="fac-fj-connector">
                    <svg viewBox="0 0 48 24" width="48" height="24" className="fac-fj-arrow-svg">
                      <line x1="0" y1="12" x2="42" y2="12" stroke="#F2923A" strokeWidth="2" strokeDasharray="3 3" markerEnd="url(#fj-arr-1)" />
                    </svg>
                  </div>

                  <div className="fac-fj-card is-process">
                    <span className="fac-fj-step" style={M}>03 · Studio</span>
                    <b style={D}>Setup Storefront & Currency</b>
                    <p style={M}>Multi-language bio (EN, DE, FR)</p>
                  </div>

                  <div className="fac-fj-connector">
                    <svg viewBox="0 0 48 24" width="48" height="24" className="fac-fj-arrow-svg">
                      <line x1="0" y1="12" x2="42" y2="12" stroke="#F2923A" strokeWidth="2" strokeDasharray="3 3" markerEnd="url(#fj-arr-1)" />
                    </svg>
                  </div>

                  <div className="fac-fj-card is-process">
                    <span className="fac-fj-step" style={M}>04 · Inventory</span>
                    <b style={D}>Publish Artwork (Buy + Rent)</b>
                    <p style={M}>Set monthly rent & buy prices</p>
                  </div>

                  <div className="fac-fj-connector">
                    <svg viewBox="0 0 48 24" width="48" height="24" className="fac-fj-arrow-svg">
                      <line x1="0" y1="12" x2="42" y2="12" stroke="#27C93F" strokeWidth="2" markerEnd="url(#fj-arr-1)" />
                    </svg>
                  </div>

                  <div className="fac-fj-card is-goal">
                    <span className="fac-fj-step" style={M}>05 · Shipped</span>
                    <b style={D}>Receive 100% Payouts</b>
                    <p style={M}>0% Sales Commission direct to bank</p>
                  </div>
                </div>
              </div>

              {/* Flow B: Collector Rental-to-Purchase */}
              <div className="fac-figjam-track" style={{ marginTop: '32px' }}>
                <p className="mvcs-k" style={{ ...M, color: 'var(--mv-ink)' }}>Flow B · Collector Rental-to-Purchase Journey</p>
                <div className="fac-figjam-diagram">
                  <div className="fac-fj-card is-start">
                    <span className="fac-fj-step" style={M}>01 · Discovery</span>
                    <b style={D}>Browse Curated Feed</b>
                    <p style={M}>Faceted filter by medium & size</p>
                  </div>

                  <div className="fac-fj-connector">
                    <svg viewBox="0 0 48 24" width="48" height="24" className="fac-fj-arrow-svg">
                      <line x1="0" y1="12" x2="42" y2="12" stroke="#F2923A" strokeWidth="2" strokeDasharray="3 3" markerEnd="url(#fj-arr-1)" />
                    </svg>
                  </div>

                  <div className="fac-fj-card is-process">
                    <span className="fac-fj-step" style={M}>02 · Inspection</span>
                    <b style={D}>400% Texture Loupe</b>
                    <p style={M}>Inspect impasto brushwork & weave</p>
                  </div>

                  <div className="fac-fj-connector">
                    <svg viewBox="0 0 48 24" width="48" height="24" className="fac-fj-arrow-svg">
                      <line x1="0" y1="12" x2="42" y2="12" stroke="#F2923A" strokeWidth="2" strokeDasharray="3 3" markerEnd="url(#fj-arr-1)" />
                    </svg>
                  </div>

                  <div className="fac-fj-card is-decision">
                    <span className="fac-fj-step" style={M}>03 · Choice</span>
                    <b style={D}>Select "Rent for €45/mo"</b>
                    <p style={M}>Overcomes €850 upfront fear</p>
                  </div>

                  <div className="fac-fj-connector">
                    <svg viewBox="0 0 48 24" width="48" height="24" className="fac-fj-arrow-svg">
                      <line x1="0" y1="12" x2="42" y2="12" stroke="#F2923A" strokeWidth="2" strokeDasharray="3 3" markerEnd="url(#fj-arr-1)" />
                    </svg>
                  </div>

                  <div className="fac-fj-card is-process">
                    <span className="fac-fj-step" style={M}>04 · Home Trial</span>
                    <b style={D}>Live with Art at Home</b>
                    <p style={M}>White-glove insured delivery</p>
                  </div>

                  <div className="fac-fj-connector">
                    <svg viewBox="0 0 48 24" width="48" height="24" className="fac-fj-arrow-svg">
                      <line x1="0" y1="12" x2="42" y2="12" stroke="#27C93F" strokeWidth="2" markerEnd="url(#fj-arr-1)" />
                    </svg>
                  </div>

                  <div className="fac-fj-card is-goal">
                    <span className="fac-fj-step" style={M}>05 · Acquisition</span>
                    <b style={D}>1-Click Buyout</b>
                    <p style={M}>100% of rental payments credited</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              09. LOW-FIDELITY WIREFRAMING
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Low-Fidelity *Wireframes*', 8)}
            <div className="mvcs-body">
              <p>
                Early low-fidelity layout sprints tested the visual weight of the dual Buy/Rent purchase module, faceted filter drawer, and multi-vendor inventory table before styling.
              </p>
            </div>

            <div className="fac-voss-wire-grid" style={rise(on, 260, 20)}>
              <div className="fac-voss-wire-card">
                <div className="fac-voss-wire-header">
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span style={M}>Wireframe · Catalog Grid</span>
                </div>
                <div className="fac-voss-wire-body">
                  <div className="fac-wire-row-bar" />
                  <div className="fac-wire-grid-2">
                    <div className="fac-wire-box" />
                    <div className="fac-wire-box" />
                  </div>
                  <div className="fac-wire-lines">
                    <span /><span /><span />
                  </div>
                </div>
                <p className="fac-voss-wire-caption" style={M}>Faceted Search & Medium Filters</p>
              </div>

              <div className="fac-voss-wire-card">
                <div className="fac-voss-wire-header">
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span style={M}>Wireframe · Dual Buy/Rent Card</span>
                </div>
                <div className="fac-voss-wire-body">
                  <div className="fac-wire-box" style={{ height: '70px' }} />
                  <div className="fac-wire-row-2">
                    <div className="fac-wire-btn-wire" />
                    <div className="fac-wire-btn-wire" />
                  </div>
                  <div className="fac-wire-lines">
                    <span /><span />
                  </div>
                </div>
                <p className="fac-voss-wire-caption" style={M}>Split Purchase vs Rent-to-Own Action</p>
              </div>

              <div className="fac-voss-wire-card">
                <div className="fac-voss-wire-header">
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span style={M}>Wireframe · Artist Inventory</span>
                </div>
                <div className="fac-voss-wire-body">
                  <div className="fac-wire-table-header" />
                  <div className="fac-wire-table-row" />
                  <div className="fac-wire-table-row" />
                  <div className="fac-wire-table-row" />
                </div>
                <p className="fac-voss-wire-caption" style={M}>Artist Studio Inventory & Telemetry</p>
              </div>
            </div>
          </div>

          {/* =========================================================================
              10. DESIGN SYSTEM & TYPOGRAPHY STUDIO (CREATIVE MODERN UI)
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Design System & *Typography Studio*', 9)}
            <div className="mvcs-body">
              <p>
                A bespoke, art-curated design system engineered for the European contemporary art market: pairing high-contrast editorial serif curation with modern geometric grotesque SaaS clarity and precision micro-typography.
              </p>
            </div>

            <div className="fac-ds-studio-wrap" style={rise(on, 260, 20)}>
              {/* SECTION A: EDITORIAL FONT PAIRING & SPECIMEN CARDS */}
              <div className="fac-specimen-grid">
                {/* Specimen 1: Georgia Pro / Editorial Serif */}
                <div className="fac-specimen-card is-serif">
                  <div className="fac-specimen-top">
                    <span className="fac-specimen-badge" style={M}>DISPLAY EDITORIAL</span>
                    <span className="fac-specimen-role" style={M}>HEADINGS & CURATION</span>
                  </div>
                  <div className="fac-specimen-hero">
                    <span className="fac-giant-glyph" style={{ fontFamily: 'Georgia, serif' }}>Aa</span>
                    <div className="fac-specimen-metrics" style={M}>
                      <span className="fac-metric-line">Cap-Height · 740</span>
                      <span className="fac-metric-line">X-Height · 480</span>
                      <span className="fac-metric-line">Baseline · 0</span>
                      <span className="fac-metric-line">Descender · -220</span>
                    </div>
                  </div>
                  <div className="fac-specimen-meta">
                    <h4 style={{ fontFamily: 'Georgia, serif' }}>Georgia Pro Serif</h4>
                    <p style={M}>High-contrast organic strokes, sculpted serifs, and editorial warmth designed for artist monographs and curatorial headlines.</p>
                  </div>
                  <div className="fac-specimen-charset" style={{ fontFamily: 'Georgia, serif' }}>
                    A B C D E F G H I J K L M N O P Q R S T U V W X Y Z · 0 1 2 3 4 5 6 7 8 9 & € $ £
                  </div>
                </div>

                {/* Specimen 2: Mona Sans / Grotesque UI */}
                <div className="fac-specimen-card is-sans">
                  <div className="fac-specimen-top">
                    <span className="fac-specimen-badge" style={M}>INTERFACE GROTESQUE</span>
                    <span className="fac-specimen-role" style={M}>NAVIGATION & DATA</span>
                  </div>
                  <div className="fac-specimen-hero">
                    <span className="fac-giant-glyph" style={{ fontFamily: 'var(--font-mona), sans-serif' }}>Gg</span>
                    <div className="fac-specimen-metrics" style={M}>
                      <span className="fac-metric-line">Variable · 300-900</span>
                      <span className="fac-metric-line">Geometric Apertures</span>
                      <span className="fac-metric-line">Tabular Numerals</span>
                      <span className="fac-metric-line">High Micro-Legibility</span>
                    </div>
                  </div>
                  <div className="fac-specimen-meta">
                    <h4 style={{ fontFamily: 'var(--font-mona), sans-serif' }}>Mona Sans Grotesque</h4>
                    <p style={M}>Geometric precision engineered for fast scanning across multi-vendor inventory tables, subscription pricing, and European checkout.</p>
                  </div>
                  <div className="fac-specimen-charset" style={{ fontFamily: 'var(--font-mona), sans-serif' }}>
                    a b c d e f g h i j k l m n o p q r s t u v w x y z · 0 1 2 3 4 5 6 7 8 9 % → ←
                  </div>
                </div>

                {/* Specimen 3: Chivo Mono / Technical Telemetry */}
                <div className="fac-specimen-card is-mono">
                  <div className="fac-specimen-top">
                    <span className="fac-specimen-badge" style={M}>TECHNICAL MONOSPACE</span>
                    <span className="fac-specimen-role" style={M}>TELEMETRY & SPECS</span>
                  </div>
                  <div className="fac-specimen-hero">
                    <span className="fac-giant-glyph" style={M}>№ 04</span>
                    <div className="fac-specimen-metrics" style={M}>
                      <span className="fac-metric-line">Fixed Pitch · 600</span>
                      <span className="fac-metric-line">ISO-4217 Currency</span>
                      <span className="fac-metric-line">Dimensions Align</span>
                      <span className="fac-metric-line">Escrow Hash Codes</span>
                    </div>
                  </div>
                  <div className="fac-specimen-meta">
                    <h4 style={M}>Chivo Mono Precision</h4>
                    <p style={M}>Fixed-pitch tabular figures ensuring zero layout jitter during rental calculations, artwork dimensions, and live transaction escrow.</p>
                  </div>
                  <div className="fac-specimen-charset" style={M}>
                    EUR € · 120 × 80 CM · SHA-256 · PROD NO. 04 · 0% COMM
                  </div>
                </div>
              </div>

              {/* SECTION B: LIVE INTERACTIVE TYPE SCALE WATERFALL */}
              <div className="fac-waterfall-card">
                <div className="fac-waterfall-header">
                  <div>
                    <span className="fac-waterfall-badge" style={M}>LIVE INTERACTIVE TYPE WATERFALL</span>
                    <h4 style={D}>Test Real Typography Scale</h4>
                  </div>
                  <div className="fac-weight-toggles" style={M}>
                    <span style={{ opacity: 0.7, marginRight: '4px' }}>Weight:</span>
                    {[300, 400, 500, 700, 900].map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => setTypeTesterWeight(w)}
                        className={`fac-weight-btn ${typeTesterWeight === w ? 'is-active' : ''}`}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live Input Field */}
                <div className="fac-tester-input-bar">
                  <span className="fac-tester-icon" style={M}>Aa</span>
                  <input
                    type="text"
                    value={typeTesterText}
                    onChange={(e) => setTypeTesterText(e.target.value)}
                    placeholder="Type custom text to test hierarchy..."
                    className="fac-tester-input"
                    style={{ ...D, fontWeight: typeTesterWeight }}
                  />
                  <button
                    type="button"
                    onClick={() => setTypeTesterText('Curating Contemporary European Art')}
                    className="fac-tester-reset"
                    style={M}
                  >
                    Reset
                  </button>
                </div>

                {/* 5 Dynamic Scale Rows */}
                <div className="fac-scale-waterfall">
                  {/* Row 1: Display */}
                  <div className="fac-scale-row">
                    <div className="fac-scale-caliper" style={M}>
                      <b>Display 54px</b>
                      <span>LH 0.95 · -0.03em</span>
                      <span className="fac-caliper-tag">Editorial Serif</span>
                    </div>
                    <div
                      className="fac-scale-sample"
                      style={{
                        fontFamily: 'Georgia, serif',
                        fontSize: 'clamp(28px, 4.2vw, 54px)',
                        fontWeight: typeTesterWeight,
                        lineHeight: 0.95,
                        letterSpacing: '-0.03em',
                      }}
                    >
                      {typeTesterText || 'Curating Contemporary European Art'}
                    </div>
                  </div>

                  {/* Row 2: Headline */}
                  <div className="fac-scale-row">
                    <div className="fac-scale-caliper" style={M}>
                      <b>Headline 36px</b>
                      <span>LH 1.10 · -0.02em</span>
                      <span className="fac-caliper-tag">Grotesque Display</span>
                    </div>
                    <div
                      className="fac-scale-sample"
                      style={{
                        fontFamily: 'var(--font-mona), sans-serif',
                        fontSize: 'clamp(22px, 2.8vw, 36px)',
                        fontWeight: typeTesterWeight,
                        lineHeight: 1.1,
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {typeTesterText || 'Curating Contemporary European Art'}
                    </div>
                  </div>

                  {/* Row 3: Feature Title */}
                  <div className="fac-scale-row">
                    <div className="fac-scale-caliper" style={M}>
                      <b>Title 24px</b>
                      <span>LH 1.25 · -0.01em</span>
                      <span className="fac-caliper-tag">Medium UI</span>
                    </div>
                    <div
                      className="fac-scale-sample"
                      style={{
                        fontFamily: 'var(--font-mona), sans-serif',
                        fontSize: 'clamp(18px, 2vw, 24px)',
                        fontWeight: Math.min(700, typeTesterWeight + 100),
                        lineHeight: 1.25,
                      }}
                    >
                      {typeTesterText || 'Curating Contemporary European Art'}
                    </div>
                  </div>

                  {/* Row 4: Body Reading */}
                  <div className="fac-scale-row">
                    <div className="fac-scale-caliper" style={M}>
                      <b>Body 16px</b>
                      <span>LH 1.55 · Normal</span>
                      <span className="fac-caliper-tag">Reading Grotesque</span>
                    </div>
                    <div
                      className="fac-scale-sample"
                      style={{
                        fontFamily: 'var(--font-mona), sans-serif',
                        fontSize: '16px',
                        fontWeight: 400,
                        lineHeight: 1.55,
                        maxWidth: '720px',
                        color: 'color-mix(in srgb, var(--mv-ink) 85%, transparent)',
                      }}
                    >
                      {typeTesterText || 'Curating Contemporary European Art'} — Designed to eliminate collector decision paralysis and provide predictable financial stability for independent European artists.
                    </div>
                  </div>

                  {/* Row 5: Micro Monospace */}
                  <div className="fac-scale-row">
                    <div className="fac-scale-caliper" style={M}>
                      <b>Micro 12px</b>
                      <span>LH 1.40 · +0.1em</span>
                      <span className="fac-caliper-tag">Telemetry Mono</span>
                    </div>
                    <div
                      className="fac-scale-sample"
                      style={{
                        ...M,
                        fontSize: '12px',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'var(--mv-mut)',
                      }}
                    >
                      EUR € · TRY-BEFORE-YOU-BUY · 100% RENTAL OFFSET CREDIT · VERIFIED 2024
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION C: LIVING COLOR TOKEN STUDIO */}
              <div className="fac-color-studio-wrap">
                <div className="fac-color-studio-header">
                  <div>
                    <span className="fac-waterfall-badge" style={M}>COLOR TOKEN ARCHITECTURE</span>
                    <h4 style={D}>Art-Curated Dynamic Palette</h4>
                  </div>
                  <p style={{ ...M, fontSize: '12px', color: 'var(--mv-mut)' }}>
                    {copiedColor ? `✓ Copied ${copiedColor} to clipboard!` : 'Click any swatch card to copy its Hex token code'}
                  </p>
                </div>

                <div className="fac-color-cards-grid">
                  {[
                    {
                      name: "The Count's Black",
                      role: 'GALLERY GROUND',
                      hex: '#102030',
                      rgb: '16, 32, 48',
                      contrast: 'AAA 14.8:1',
                      desc: 'Deep Prussian charcoal for immersive gallery presentation.',
                      fg: '#F9F7F6',
                      ramps: ['#0A141E', '#102030', '#1A334C', '#2C5177'],
                    },
                    {
                      name: 'Melan Coral Flare',
                      role: 'ACTION ACCENT',
                      hex: '#F69268',
                      rgb: '246, 146, 104',
                      contrast: 'AA 4.6:1',
                      desc: 'High-energy coral accent powering rental CTAs and highlights.',
                      fg: '#102030',
                      ramps: ['#D96E42', '#F69268', '#F9AE8F', '#FCD0C0'],
                    },
                    {
                      name: 'Linen Gallery Bone',
                      role: 'PAPER CANVAS',
                      hex: '#F9F7F6',
                      rgb: '249, 247, 246',
                      contrast: 'AAA 15.2:1',
                      desc: 'Soft warm paper ground eliminating digital eye fatigue.',
                      fg: '#102030',
                      ramps: ['#E3DDD9', '#F0EBE7', '#F9F7F6', '#FFFFFF'],
                    },
                    {
                      name: 'Studio Blueprint',
                      role: 'TELEMETRY & DIVIDERS',
                      hex: '#35637C',
                      rgb: '53, 99, 124',
                      contrast: 'AAA 8.2:1',
                      desc: 'Calibrated architectural slate for borders and active tabs.',
                      fg: '#F9F7F6',
                      ramps: ['#224050', '#35637C', '#4F84A1', '#74A7C4'],
                    },
                    {
                      name: 'Limestone Sand',
                      role: 'MATTING & ELEVATION',
                      hex: '#E9E4DF',
                      rgb: '233, 228, 223',
                      contrast: 'AAA 12.4:1',
                      desc: 'Framing pedestal surface and soft card elevation backdrop.',
                      fg: '#102030',
                      ramps: ['#CDC6BD', '#DDD6CD', '#E9E4DF', '#F5F2EF'],
                    },
                  ].map((swatch, idx) => (
                    <div
                      key={idx}
                      className="fac-color-card"
                      onClick={() => handleCopyColor(swatch.hex)}
                      title={`Click to copy ${swatch.hex}`}
                    >
                      <div
                        className="fac-color-preview-block"
                        style={{ background: swatch.hex, color: swatch.fg }}
                      >
                        <div className="fac-color-badge-top">
                          <span className="fac-c-role" style={M}>{swatch.role}</span>
                          <span className="fac-c-contrast" style={M}>{swatch.contrast}</span>
                        </div>
                        <div className="fac-color-copy-prompt" style={M}>
                          {copiedColor === swatch.hex ? 'COPIED!' : 'CLICK TO COPY'}
                        </div>
                        <div className="fac-color-main-hex" style={M}>{swatch.hex}</div>
                      </div>

                      <div className="fac-color-info-block">
                        <div className="fac-color-name-row">
                          <b style={D}>{swatch.name}</b>
                          <span style={M}>RGB {swatch.rgb}</span>
                        </div>
                        <p style={M}>{swatch.desc}</p>
                        <div className="fac-color-ramp-bar">
                          {swatch.ramps.map((shade, sIdx) => (
                            <span
                              key={sIdx}
                              className="fac-ramp-step"
                              style={{ background: shade }}
                              title={shade}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION D: INTERACTIVE LIVING COMPONENT LAB */}
              <div className="fac-ds-components-lab">
                <div className="fac-lab-header">
                  <div>
                    <span className="fac-waterfall-badge" style={M}>ATOMIC UI TOKENS IN PRODUCTION</span>
                    <h4 style={D}>Living Micro-Component Atoms</h4>
                  </div>
                  <span style={{ ...M, fontSize: '11px', color: 'var(--mv-mut)' }}>Auto-layout components from Figma</span>
                </div>

                <div className="fac-lab-interactive-grid">
                  {/* Action Buttons Token */}
                  <div className="fac-lab-item">
                    <span className="fac-lab-label" style={M}>Action CTA Buttons</span>
                    <div className="fac-lab-row">
                      <button type="button" className="fac-ds-btn-primary">Rent for €45/mo →</button>
                      <button type="button" className="fac-ds-btn-secondary">Buy for €850</button>
                      <button type="button" className="fac-ds-btn-ghost">View Provenance</button>
                    </div>
                  </div>

                  {/* Status Pills Token */}
                  <div className="fac-lab-item">
                    <span className="fac-lab-label" style={M}>Status & Telemetry Badges</span>
                    <div className="fac-lab-row">
                      <span className="fac-ds-chip-active">Oil on Canvas</span>
                      <span className="fac-ds-chip">Available to Rent</span>
                      <span className="fac-ds-badge-green">0% Commission</span>
                      <span className="fac-ds-badge-orange">Try Before You Buy</span>
                    </div>
                  </div>

                  {/* Form Input Token */}
                  <div className="fac-lab-item">
                    <span className="fac-lab-label" style={M}>Input & Focus Elevation</span>
                    <div className="fac-lab-input-box">
                      <label style={M}>Art Rental Duration</label>
                      <div className="fac-fake-input">
                        <span>3 Months (€135 accrued)</span>
                        <b style={M}>100% CREDITED</b>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              11. HIGH-FIDELITY UI SCREENS (FIXED-HEIGHT INTERACTIVE SLIDER)
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('High-Fidelity *UI Screens*', 10)}
            <div className="mvcs-body">
              <p>
                Explore all 12 verified European platform screens in a cinematic, fixed-height interactive viewport. Filter by marketplace, creator community, artist studio, or monetization tiers. Switch between single-screen focus and dual comparison.
              </p>
            </div>

            {/* Slider Showcase Stage */}
            <div className="fac-screen-slider-stage" style={rise(on, 260, 20)}>
              {/* Category Filter Tabs */}
              <div className="fac-slider-toolbar" style={{ borderBottom: '1px solid var(--hair)', paddingBottom: '12px', marginBottom: '12px' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {[
                    { id: 'all', label: 'All 12 Screens' },
                    { id: 'marketplace', label: 'Marketplace & Discovery' },
                    { id: 'community', label: 'Artist Directory & Circles' },
                    { id: 'studio', label: 'Studio Inventory' },
                    { id: 'monetization', label: 'Monetization Tiers' },
                    { id: 'onboarding', label: 'Artist Onboarding' },
                    { id: 'responsive', label: 'Mobile Responsive' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActiveScreenTab(tab.id);
                        setScreenSlideIndex(0);
                      }}
                      className={`fac-toggle-pill ${activeScreenTab === tab.id ? 'is-active' : ''}`}
                      style={M}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider Top Toolbar */}
              <div className="fac-slider-toolbar">
                <div className="fac-slider-counter-group">
                  <span className="fac-slider-counter" style={M}>
                    SCREEN <b>{csPad(screenSlideIndex + 1)}</b> / {csPad(filteredScreens.length)}
                  </span>
                  <span className="fac-slider-active-title" style={D}>
                    {filteredScreens[screenSlideIndex]?.title || filteredScreens[0]?.title}
                  </span>
                </div>

                <div className="fac-slider-controls-group">
                  {/* 1 vs 2 Screens Toggle */}
                  <div className="fac-slider-view-toggle" style={M}>
                    <button
                      type="button"
                      onClick={() => setSlidesToShow(1)}
                      className={`fac-toggle-pill ${slidesToShow === 1 ? 'is-active' : ''}`}
                    >
                      1 Screen
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlidesToShow(2)}
                      className={`fac-toggle-pill ${slidesToShow === 2 ? 'is-active' : ''}`}
                    >
                      2 Screens
                    </button>
                  </div>

                  {/* Fit Mode Toggle */}
                  <div className="fac-slider-view-toggle" style={M}>
                    <button
                      type="button"
                      onClick={() => setImageFitMode(imageFitMode === 'contain' ? 'cover' : 'contain')}
                      className="fac-toggle-pill is-fit-toggle"
                      title={imageFitMode === 'contain' ? 'Switch to Fill Frame' : 'Switch to Fit Screen'}
                    >
                      {imageFitMode === 'contain' ? 'Fit Screen' : 'Fill Frame'}
                    </button>
                  </div>

                  {/* Prev / Next Arrows */}
                  <div className="fac-slider-arrow-btns">
                    <button
                      type="button"
                      onClick={() =>
                        setScreenSlideIndex(
                          (prev) => (prev - 1 + filteredScreens.length) % filteredScreens.length
                        )
                      }
                      className="fac-slider-arrow"
                      aria-label="Previous Screen"
                      style={M}
                    >
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M15 18l-6-6 6-6" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setScreenSlideIndex((prev) => (prev + 1) % filteredScreens.length)
                      }
                      className="fac-slider-arrow"
                      aria-label="Next Screen"
                      style={M}
                    >
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M9 18l6-6-6-6" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* Slider Viewport Track (Strict Fixed Height) */}
              <div className={`fac-screen-slider-track ${slidesToShow === 2 ? 'is-dual' : 'is-single'}`}>
                {visibleScreens.map((screen, idx) => (
                  <div key={`${screen.id}-${idx}`} className="fac-voss-mockup-frame">
                    {/* Browser Chrome Header */}
                    <div className="fac-mockup-chrome">
                      <span className="fac-chrome-dots">
                        <b style={{ background: '#FF5F56' }} />
                        <b style={{ background: '#FFBD2E' }} />
                        <b style={{ background: '#27C93F' }} />
                      </span>
                      <span className="fac-chrome-url" style={M}>
                        https://freshartclub.eu/{screen.id}
                      </span>
                      <span className="fac-chrome-tag" style={M}>
                        Frame {csPad(screens.findIndex((s) => s.id === screen.id) + 1)}
                      </span>
                    </div>

                    {/* Strict Fixed Height Viewport */}
                    <div className="fac-screen-slider-viewport">
                      <img
                        src={screen.src}
                        alt={screen.title}
                        loading="eager"
                        decoding="async"
                        className={`fac-screen-slider-img ${imageFitMode === 'cover' ? 'is-cover' : 'is-contain'}`}
                      />
                    </div>

                    {/* Fixed Height Caption Box */}
                    <div className="fac-mockup-caption">
                      <div className="fac-caption-badge-row">
                        <span className="fac-caption-category" style={M}>
                          {screen.category.toUpperCase()}
                        </span>
                        <span className="fac-caption-resolution" style={M}>
                          1440 × 900 · DESKTOP
                        </span>
                      </div>
                      <h4 style={D}>{screen.title}</h4>
                      <p>{screen.caption}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Thumbnail Selector Strip */}
              <div className="fac-slider-thumbnails-strip">
                {filteredScreens.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setScreenSlideIndex(idx)}
                    className={`fac-thumb-card ${screenSlideIndex === idx ? 'is-active' : ''}`}
                  >
                    <div className="fac-thumb-preview">
                      <img src={s.src} alt={s.title} loading="lazy" />
                    </div>
                    <div className="fac-thumb-info">
                      <span className="fac-thumb-index" style={M}>0{idx + 1}</span>
                      <b style={D}>{s.title}</b>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* =========================================================================
              12. INTERACTIVE PROTOTYPING & CALCULATOR WIDGET
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Interactive *Prototyping*', 11)}
            <div className="mvcs-body">
              <p>
                Test the live Rent-to-Own calculator below. Drag the rental slider to see how 100% of rental payments reduce the outright purchase price with zero penalty.
              </p>
            </div>

            <div className="fac-voss-proto-widget" style={rise(on, 260, 20)}>
              <div className="fac-voss-grid-2">
                {/* Left: Interactive Slider */}
                <div>
                  <p className="mvcs-k" style={M}>Rent-to-Own Simulator · Original Price: €850</p>
                  <div style={{ marginTop: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span style={{ ...M, fontSize: '13px' }}>Rental Tenure:</span>
                      <b style={{ ...D, fontSize: '20px', color: 'var(--mv-ink)' }}>{rentMonths} Months</b>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="12"
                      value={rentMonths}
                      onChange={(e) => setRentMonths(parseInt(e.target.value, 10))}
                      className="fac-proto-slider"
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--mv-mut)', marginTop: '4px', ...M }}>
                      <span>1 Month</span>
                      <span>6 Months</span>
                      <span>12 Months</span>
                    </div>
                  </div>

                  <div className="fac-proto-summary" style={{ marginTop: '24px' }}>
                    <div className="fac-proto-stat-row">
                      <span style={M}>Monthly Rental Fee:</span>
                      <b style={M}>€{monthlyRentalRate} / mo</b>
                    </div>
                    <div className="fac-proto-stat-row">
                      <span style={M}>Total Rent Paid:</span>
                      <b style={M}>€{totalRentPaid}</b>
                    </div>
                    <div className="fac-proto-stat-row fac-highlight-row">
                      <span style={M}>100% Rent Credit Applied:</span>
                      <b style={{ ...M, color: '#27C93F' }}>-€{rentCredit}</b>
                    </div>
                    <div className="fac-proto-stat-row fac-total-row">
                      <span style={{ ...D, fontSize: '18px' }}>Balance to Own Outright:</span>
                      <b style={{ ...D, fontSize: '26px', color: '#F69268' }}>€{remainingToBuy}</b>
                    </div>
                  </div>
                </div>

                {/* Right: Interactive Canvas Texture Loupe */}
                <div>
                  <p className="mvcs-k" style={M}>Interactive Canvas Texture Loupe (Hover to Inspect)</p>
                  <div
                    className="fac-proto-loupe-stage"
                    onMouseEnter={() => setZoomActive(true)}
                    onMouseLeave={() => setZoomActive(false)}
                    onMouseMove={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const x = ((e.clientX - rect.left) / rect.width) * 100;
                      const y = ((e.clientY - rect.top) / rect.height) * 100;
                      setZoomPos({ x, y });
                    }}
                  >
                    <img
                      src="/portfolio/fresh art club/featurefac.png"
                      alt="Artwork Texture Loupe"
                      className="fac-proto-loupe-img"
                    />
                    {zoomActive && (
                      <div
                        className="fac-proto-loupe-glass"
                        style={{
                          left: `${zoomPos.x}%`,
                          top: `${zoomPos.y}%`,
                          backgroundImage: 'url("/portfolio/fresh art club/featurefac.png")',
                          backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                          backgroundSize: '400%',
                        }}
                      />
                    )}
                    <span className="fac-proto-loupe-badge" style={M}>
                      {zoomActive ? '400% Impasto Zoom Active' : 'Hover to Inspect Brushwork'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              13. HEATMAP ANALYSIS
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Heatmap *Analysis*', 12)}
            <div className="mvcs-body">
              <p>
                Behavioral Hotjar session recording audits revealed that collectors inspect canvas texture and verify European authenticity before ever scrolling to the price container.
              </p>
            </div>

            <div className="fac-voss-heatmap-box" style={rise(on, 260, 20)}>
              <div className="fac-heatmap-toggle-bar">
                <div>
                  <p className="mvcs-k" style={M}>Hotjar Click & Attention Density</p>
                  <h4 style={D}>Artwork Detail View · 45,000 Recorded Sessions</h4>
                </div>
                <button
                  type="button"
                  onClick={() => setShowHeatmap(!showHeatmap)}
                  className={`fac-heatmap-toggle-btn ${showHeatmap ? 'is-active' : ''}`}
                  style={M}
                >
                  {showHeatmap ? 'Heatmap Overlay: ON' : 'Heatmap Overlay: OFF'}
                </button>
              </div>

              <div className="fac-heatmap-stage">
                <img
                  src="/portfolio/fresh art club/featurefac.png"
                  alt="Artwork Detail Hotjar Session"
                  className="fac-heatmap-base-img"
                />

                {showHeatmap && (
                  <div className="fac-heatmap-overlay" aria-hidden="true">
                    {/* Hotspot 1: Texture Zoom */}
                    <div className="fac-hotspot fac-hotspot-1">
                      <span className="fac-hotspot-core" />
                      <span className="fac-hotspot-label" style={M}>84% Density · Texture Zoom</span>
                    </div>

                    {/* Hotspot 2: Rent Button */}
                    <div className="fac-hotspot fac-hotspot-2">
                      <span className="fac-hotspot-core" />
                      <span className="fac-hotspot-label" style={M}>68% Density · Rent CTA</span>
                    </div>

                    {/* Hotspot 3: Authenticity Certificate */}
                    <div className="fac-hotspot fac-hotspot-3">
                      <span className="fac-hotspot-core" />
                      <span className="fac-hotspot-label" style={M}>52% Density · EU Authenticity</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Heatmap Insights */}
              <div className="fac-voss-grid-3" style={{ marginTop: '24px' }}>
                <div className="fac-heatmap-metric">
                  <span className="fac-heat-dot is-red" />
                  <div>
                    <b style={D}>84% Focus on Texture</b>
                    <p>Collectors spent an average of 42 seconds using the texture loupe to inspect paint depth before reading dimensions.</p>
                  </div>
                </div>
                <div className="fac-heatmap-metric">
                  <span className="fac-heat-dot is-orange" />
                  <div>
                    <b style={D}>3.2x Lift in Rent Clicks</b>
                    <p>The "Rent for €45/mo" primary button received 3.2x more first-session clicks than the direct "Buy for €850" button.</p>
                  </div>
                </div>
                <div className="fac-heatmap-metric">
                  <span className="fac-heat-dot is-blue" />
                  <div>
                    <b style={D}>Zero-Drop Escrow Trust</b>
                    <p>Displaying EU VAT and certificate guarantees directly in the purchase card cut cart abandonment from 72% down to 24%.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              14. RATING & REVIEW PRESS CLIPPING (MATCHES USER IMAGE media_1795430154926_384564e3.jpg)
              ========================================================================= */}
          <div className="mvcs-ch" style={{ borderBottom: 'none' }}>
            <p className="mvcs-k" style={{ ...M, marginBottom: '24px' }}>Client Rating & Verified Press Clipping</p>
            <div style={{ display: 'grid', placeItems: 'center' }}>
              <div className="fac-press-clipping is-center-review" style={rise(on, 260, 20)}>
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(10) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(15) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>NO. 04</span>
                    <span>FRESH ART CLUB · 2025 · RE: FRESH ART CLUB</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    Sheelash designed our platform and design system from scratch. Clean workflows that helped us scale effortlessly.
                  </blockquote>
                  <figcaption className="fac-clipping-byline">
                    <div className="fac-avatar-circle">JA</div>
                    <div>
                      <cite style={{ ...D, fontWeight: 760, fontStyle: 'normal' }}>Jordi Aunbell</cite>
                      <p style={M}>FOUNDER & CREATIVE DIRECTOR · FRESH ART CLUB · 2025</p>
                    </div>
                  </figcaption>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          15. NEXT PROJECT (VOSS FILM LEADER)
          ========================================================================= */}
      <div className="mv-dark mvcs-dk mvcs-nx">
        <div className="mv-wrap mvcs-nxg">
          <a
            className="mvcs-lead3"
            href="/work/morrow-ai"
            aria-label="Next Project: Morrow AI"
            style={{ '--sw': 1, '--ir': 1 }}
          >
            <span className="mvcs-ncv">
              <img
                src="/morrow.png"
                alt="Next Project: Morrow AI"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </span>
            <span className="mvcs-ldr" aria-hidden="true">
              <span className="mvcs-num" style={{ ...D }}>05</span>
              <em style={M}>Roll on · 05</em>
            </span>
            <span className="mvcs-open" style={M} aria-hidden="true">
              Open case <Glyph />
            </span>
          </a>

          <div className="mvcs-nt">
            <p className="mvcs-nm" style={M}>Next Case · AI Multimodal Workspace</p>
            <h2 className="mvcs-nn" style={{ ...D, fontWeight: 800 }}>
              Morrow AI
            </h2>
            <p className="mvcs-ns">
              Thoughtful multimodal AI workspace with sub-150ms acoustic voice streaming and prismatic design systems.
            </p>
            <div className="mvcs-btns">
              <Btn href="/work/morrow-ai" label="View Morrow AI" kind="solid" arrow={true} />
              <Btn href="/work" label="All Projects" kind="ghost" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// VOSS-COMPLIANT CASE STUDY STYLES (MATCHES MvCase.js, MvPress.js & scaffold.js)
// =============================================================================
const CSS_CS_CUSTOM = `
.mvcs {
  background: var(--mv-bone);
  color: var(--mv-ink);
  --hair: var(--mv-fog);
  --clip: color-mix(in srgb, var(--mv-cloud) 62%, var(--mv-bone));
}
.mvcs .mv-wrap {
  width: 100%;
  max-width: calc(1280px + var(--pad) * 2);
  margin: 0 auto;
}
.mvcs .mv-dark {
  color: var(--mv-cloud);
  --hair: color-mix(in srgb, var(--mv-cloud) 14%, transparent);
}
.mvcs .mv-dark .mv-btn.mv-solid {
  --face: var(--mv-brass);
  --rim: transparent;
  --fill: var(--mv-cloud);
  --fg: var(--mv-ink);
  --fg2: var(--mv-ink);
}
.mvcs .mv-dark .mv-btn.mv-ghost {
  --face: color-mix(in srgb, var(--mv-cloud) 8%, transparent);
  --rim: color-mix(in srgb, var(--mv-cloud) 26%, transparent);
  --fill: var(--mv-cloud);
  --fg: var(--mv-cloud);
  --fg2: var(--mv-ink);
}
.mvcs .mv-it {
  position: relative;
  z-index: 0;
  color: var(--mv-ink);
  font-weight: inherit;
  padding: 0 .06em;
  margin: 0 -.02em;
}
.mvcs .mv-it::before {
  content: "";
  position: absolute;
  z-index: -1;
  inset: .08em 0 .02em;
  background: var(--mv-brass);
  clip-path: inset(0 0 0 0);
}
.mvcs .mv-dark .mv-it {
  color: var(--mv-brass);
}
.mvcs .mv-dark .mv-it::before {
  display: none;
}
.mvcs-k {
  margin: 0;
  font-size: 12px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--mv-mut);
}

/* Dark top band */
.mvcs-top {
  position: relative;
  padding: clamp(104px, 11vw, 150px) 0 clamp(56px, 6vw, 90px);
  background: ${CS_FILM};
}
.mvcs-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding-bottom: 18px;
  margin-bottom: clamp(32px, 4vw, 56px);
  border-bottom: 1px solid var(--hair);
  font-size: 12px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--mv-mut);
}
.mvcs-back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: inherit;
  text-decoration: none;
  transition: color .2s;
}
.mvcs-back:hover {
  color: var(--mv-cloud);
}
.mvcs-roll b {
  color: var(--mv-cloud);
}
.mvcs-hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(320px, 420px);
  gap: clamp(32px, 5vw, 64px);
  align-items: flex-start;
  padding-top: clamp(28px, 4vw, 48px);
}
.mvcs-hl {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.mvcs-h1 {
  margin: 0;
  letter-spacing: -.03em;
  line-height: .98;
}
.mvcs-hero-sub {
  margin: 0;
  font-size: clamp(16px, 1.3vw, 19px);
  line-height: 1.55;
  color: color-mix(in srgb, var(--mv-cloud) 82%, transparent);
  max-width: 580px;
}
.mvcs-hero-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 12px;
}

/* Call sheet dossier */
.mvcs-sheet {
  position: relative;
  padding: 24px 24px 20px 42px;
  background: #EBE6DC;
  color: #141210;
  border-radius: 6px;
  box-shadow: 0 16px 36px -12px rgba(0,0,0,.5);
}
.mvcs-holes {
  position: absolute;
  top: 24px;
  left: 14px;
  bottom: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.mvcs-holes b {
  display: block;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: ${CS_FILM};
  box-shadow: inset 0 2px 4px rgba(0,0,0,.4);
}
.mvcs-sht {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin: 0 0 14px;
  padding-bottom: 8px;
  border-bottom: 1.5px solid #141210;
  font-size: 11px;
  letter-spacing: .12em;
  text-transform: uppercase;
}
.mvcs-dl {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0 0 16px;
}
.mvcs-dl div {
  display: grid;
  grid-template-columns: 88px 1fr;
  gap: 10px;
  font-size: 12px;
  line-height: 1.4;
}
.mvcs-dl dt {
  color: rgba(20, 18, 16, 0.6);
  text-transform: uppercase;
  letter-spacing: .08em;
}
.mvcs-dl dd {
  margin: 0;
  font-weight: 600;
  color: #141210;
}
.mvcs-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 0;
  border-top: 1px dashed rgba(20, 18, 16, 0.25);
  border-bottom: 1px dashed rgba(20, 18, 16, 0.25);
}
.mvcs-sig {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: 14px 0 0;
  font-size: 11px;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.mvcs-stamp {
  font-style: normal;
  padding: 4px 8px;
  border: 1.5px solid #D64527;
  color: #D64527;
  font-weight: 700;
  letter-spacing: .1em;
  rotate: -3deg;
}

/* Widescreen cover */
.mvcs-cv {
  position: relative;
  background: linear-gradient(180deg, ${CS_FILM} 0%, ${CS_FILM} 50%, var(--mv-bone) 50%, var(--mv-bone) 100%);
  padding-bottom: 32px;
}
.mvcs-cover {
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 24px 54px -16px rgba(0,0,0,.6);
  background: #081726;
  aspect-ratio: 16 / 10;
  width: 100%;
}
.mvcs-cover img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  display: block;
}
.mvcs-sweep {
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,.08) 50%, transparent 60%);
  pointer-events: none;
}
.mvcs-ctag {
  position: absolute;
  top: 16px;
  left: 16px;
  font-size: 11px;
  letter-spacing: .12em;
  text-transform: uppercase;
  padding: 6px 10px;
  border-radius: 4px;
  background: rgba(14, 13, 12, 0.75);
  color: var(--mv-cloud);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
}
.mvcs-cover-figma-badge {
  position: absolute;
  bottom: 16px;
  right: 16px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 6px;
  background: var(--mv-brass);
  color: #141210;
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 6px 18px rgba(0,0,0,.4);
  transition: transform .2s, background .2s;
}
.mvcs-cover-figma-badge:hover {
  transform: translateY(-2px);
  background: #FF9E4A;
}

/* Paper section */
.mvcs-pp {
  padding: clamp(48px, 6vw, 84px) 0;
}
.mvcs-lead {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  gap: 36px;
  align-items: flex-start;
  padding-bottom: clamp(36px, 4vw, 56px);
  border-bottom: 1px solid var(--hair);
}
.mvcs-lt {
  margin: 10px 0 0;
  font-size: clamp(24px, 2.8vw, 36px);
  line-height: 1.25;
  letter-spacing: -.02em;
  color: var(--mv-ink);
}
.mvcs-stat {
  padding-left: 28px;
  border-left: 1px solid var(--hair);
}
.mvcs-big {
  margin: 6px 0 4px;
  font-size: clamp(36px, 4vw, 56px);
  font-weight: 800;
  line-height: 1;
  color: #D64527;
}
.mvcs-bl {
  margin: 0;
  font-size: 13px;
  line-height: 1.45;
  color: var(--mv-mut);
}

.mvcs-ch {
  padding: clamp(48px, 5vw, 72px) 0;
  border-bottom: 1px solid var(--hair);
}
.mvcs-body p {
  font-size: clamp(16px, 1.25vw, 18px);
  line-height: 1.65;
  color: color-mix(in srgb, var(--mv-ink) 88%, transparent);
  max-width: 820px;
  margin: 0 0 16px;
}
.mvcs-did {
  list-style: none;
  padding: 0;
  margin: 32px 0 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}
.mvcs-did li {
  display: flex;
  gap: 16px;
  padding: 20px;
  border-radius: 6px;
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
}
.mvcs-did li span {
  font-size: 13px;
  font-weight: 700;
  color: var(--mv-brass);
}
.mvcs-did li b {
  display: block;
  font-size: 15px;
  color: var(--mv-ink);
  margin-bottom: 6px;
}
.mvcs-did li p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--mv-mut);
}

/* =============================================================================
   LUGGAGE TAGS (EXACTLY MATCHING USER IMAGE media_1795430331727_86364a0e.jpg)
   ============================================================================= */
.fac-tag-showcase-box {
  background: #EBE5DA;
  border-radius: 12px;
  padding: clamp(24px, 3.5vw, 40px);
  border: 1px solid #D8D2C6;
  box-shadow: 0 8px 24px -8px rgba(0,0,0,.08);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(28px, 4vw, 48px);
  margin-top: 28px;
}
.fac-tag-column {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.fac-tag-group-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}
.fac-tag-group-title h3 {
  margin: 0;
  font-size: 24px;
  font-weight: 800;
  color: #141210;
}
.fac-tag-count-badge {
  background: #F25A38;
  color: #FFF;
  font-size: 10px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 4px;
  letter-spacing: .06em;
}
.fac-tag-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
@media (max-width: 860px) {
  .fac-tag-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 520px) {
  .fac-tag-grid {
    grid-template-columns: 1fr;
  }
}
.fac-luggage-tag {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 10px 10px 12px;
  border-radius: 4px;
  box-shadow: 0 3px 8px rgba(0,0,0,.06);
  clip-path: polygon(12px 0, 100% 0, 100% 100%, 0 100%, 0 12px);
  transition: transform .2s cubic-bezier(.2,.8,.2,1), box-shadow .2s;
  cursor: default;
}
.fac-luggage-tag:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 14px rgba(0,0,0,.12);
}
.fac-luggage-tag.is-white {
  background: #FFF;
  color: #141210;
  border-right: 5px solid #FF5A36;
}
.fac-luggage-tag.is-black {
  background: #141210;
  color: #FFF;
  border: 1px solid rgba(255,255,255,0.08);
}
.fac-tag-grommet {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #D9D4CC;
  border: 1.5px solid #BCB6AC;
  box-shadow: inset 0 1px 2px rgba(0,0,0,.35);
  flex-shrink: 0;
  display: grid;
  place-items: center;
}
.fac-tag-grommet.is-glow {
  background: #141210;
  border: 1.5px solid #FF5A36;
  box-shadow: 0 0 6px rgba(255,90,54,0.7);
}
.fac-tag-grommet.is-glow span {
  display: block;
  width: 3.5px;
  height: 3.5px;
  border-radius: 50%;
  background: #FF5A36;
}
.fac-tag-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  overflow: hidden;
}
.fac-tag-info b {
  font-size: 13px;
  font-weight: 700;
  line-height: 1.15;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.fac-tag-info span {
  font-size: 8.5px;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: #8A8478;
}
.fac-luggage-tag.is-black .fac-tag-info span {
  color: #9C968A;
}

/* =============================================================================
   VOSS PRESS CLIPPINGS (MATCHES USER IMAGE media_1795430154926_384564e3.jpg)
   ============================================================================= */
.fac-clipping-grid-3 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px 24px;
  padding-top: 18px;
}
.fac-clipping-grid-2 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  gap: 36px 28px;
  padding-top: 18px;
}
.fac-press-clipping {
  position: relative;
  z-index: 1;
  filter: drop-shadow(0 2px 1px rgba(0,0,0,.06)) drop-shadow(0 12px 24px rgba(0,0,0,.12));
  transition: transform .4s cubic-bezier(.2,.8,.2,1), filter .4s;
}
.fac-press-clipping.is-tilt-left {
  transform: rotate(-2.2deg);
}
.fac-press-clipping.is-tilt-right {
  transform: rotate(2.4deg);
}
.fac-press-clipping.is-tilt-center {
  transform: rotate(-0.8deg);
}
.fac-press-clipping:hover {
  z-index: 10;
  transform: translateY(-6px) rotate(0deg) scale(1.02);
  filter: drop-shadow(0 4px 2px rgba(0,0,0,.06)) drop-shadow(0 24px 36px rgba(0,0,0,.16));
}
.fac-clipping-tape {
  position: absolute;
  z-index: 3;
  left: 50%;
  top: -12px;
  width: 104px;
  height: 26px;
  background: #F68565;
  transform: translate(-50%, 0) rotate(-1.5deg);
  box-shadow: inset 0 0 0 100px rgba(255,255,255,.14);
  opacity: .88;
}
.fac-clipping-body {
  position: relative;
  padding: 34px 28px 28px;
  background: var(--clip);
  background-image: linear-gradient(180deg, rgba(255,255,255,.35), rgba(0,0,0,.025)),
    url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .05 0'/></filter><rect width='120' height='120' filter='url(%23n)'/></svg>");
}
.fac-clipping-dl {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin: 0 0 16px;
  padding-bottom: 10px;
  border-bottom: 3px double color-mix(in srgb, var(--mv-ink) 55%, transparent);
  font-size: 11.5px;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: var(--mv-ink);
}
.fac-clipping-q {
  position: relative;
  margin: 0 0 12px;
  font-size: clamp(20px, 1.8vw, 24px);
  line-height: 1.18;
  letter-spacing: -.025em;
  font-weight: 700;
  color: var(--mv-ink);
}
.fac-clipping-qm {
  display: block;
  height: .5em;
  margin: 0 0 .12em -.04em;
  font-size: 2.2em;
  line-height: .9;
  font-weight: 800;
  color: var(--mv-ink);
}
.fac-clipping-text {
  margin: 0 0 16px;
  font-size: 13.5px;
  line-height: 1.5;
  color: color-mix(in srgb, var(--mv-ink) 85%, transparent);
}
.fac-clipping-by {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 11px;
  letter-spacing: .06em;
  text-transform: uppercase;
  padding-top: 12px;
  border-top: 1px solid color-mix(in srgb, var(--mv-ink) 16%, transparent);
  color: var(--mv-mut);
}
.fac-clipping-by b {
  color: var(--mv-ink);
}
.fac-clipping-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.fac-clipping-list li {
  font-size: 12.5px;
  line-height: 1.45;
  color: color-mix(in srgb, var(--mv-ink) 88%, transparent);
  position: relative;
  padding-left: 14px;
}
.fac-clipping-list li::before {
  content: "•";
  position: absolute;
  left: 0;
  color: var(--mv-brass);
}
.fac-clipping-byline {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid color-mix(in srgb, var(--mv-ink) 16%, transparent);
}
.fac-avatar-circle {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #203F58;
  color: #FFF;
  display: grid;
  place-items: center;
  font-weight: 800;
  font-size: 14px;
  flex-shrink: 0;
}
.fac-clipping-byline cite {
  display: block;
  font-size: 15px;
  color: var(--mv-ink);
}
.fac-clipping-byline p {
  margin: 2px 0 0;
  font-size: 11px;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: var(--mv-mut);
}
.fac-persona-spec {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-top: 14px;
  padding-top: 10px;
  border-top: 1px dashed rgba(20, 18, 16, 0.2);
  font-size: 10.5px;
}
.fac-persona-spec span {
  display: block;
  color: var(--mv-mut);
  letter-spacing: .06em;
}
.fac-persona-spec b {
  display: block;
  color: var(--mv-ink);
  margin-top: 2px;
  font-size: 11px;
}

/* Center review card */
.fac-press-clipping.is-center-review {
  max-width: 680px;
  width: 100%;
  transform: rotate(-1.2deg);
}

/* Competitor Table */
.fac-voss-table-wrap {
  overflow-x: auto;
}
.fac-voss-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  text-align: left;
}
.fac-voss-table th, .fac-voss-table td {
  padding: 12px 14px;
  border-bottom: 1px solid var(--hair);
}
.fac-voss-table th {
  text-transform: uppercase;
  letter-spacing: .08em;
  color: var(--mv-mut);
  font-size: 11px;
}
.fac-voss-row-highlight {
  background: rgba(246, 146, 104, 0.12);
}
.fac-pill-green {
  display: inline-block;
  padding: 3px 8px;
  border-radius: 4px;
  background: rgba(39, 201, 63, 0.18);
  color: #147D28;
  font-weight: 700;
  font-size: 11px;
}
.fac-voss-box {
  padding: 24px;
  border-radius: 6px;
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
}

/* Information Architecture (Hierarchical Tree Architecture) */
.fac-ia-tree-canvas {
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
  border-radius: 12px;
  padding: clamp(24px, 3.5vw, 40px);
  margin-top: 24px;
  box-shadow: 0 12px 32px -8px rgba(0,0,0,.06);
}
.fac-ia-filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: clamp(28px, 4vw, 40px);
  padding-bottom: 20px;
  border-bottom: 1px solid var(--hair);
}
.fac-ia-filter-label {
  font-size: 11px;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--mv-mut);
  margin-right: 4px;
}
.fac-ia-filter-btn {
  padding: 6px 14px;
  border-radius: 20px;
  border: 1px solid var(--hair);
  background: var(--mv-bone);
  color: var(--mv-ink);
  font-size: 11px;
  letter-spacing: .06em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all .2s;
}
.fac-ia-filter-btn:hover {
  border-color: var(--mv-brass);
  color: var(--mv-brass);
}
.fac-ia-filter-btn.is-active {
  background: #102030;
  color: #FFF;
  border-color: #102030;
  box-shadow: 0 4px 12px rgba(16, 32, 48, 0.25);
}

/* L0 Root Node Wrap */
.fac-ia-root-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 0;
}
.fac-ia-node.is-root {
  background: #102030;
  color: #FFF;
  padding: 24px 32px;
  border-radius: 10px;
  text-align: center;
  max-width: 580px;
  width: 100%;
  border: 1px solid rgba(255,255,255,0.15);
  box-shadow: 0 16px 36px -8px rgba(16,32,48,0.35);
  position: relative;
  z-index: 2;
}
.fac-ia-badge-row {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}
.fac-ia-level-pill {
  font-size: 10px;
  letter-spacing: .12em;
  padding: 3px 8px;
  border-radius: 4px;
  background: #F69268;
  color: #102030;
  font-weight: 700;
}
.fac-ia-status-pill {
  font-size: 10px;
  letter-spacing: .1em;
  padding: 3px 8px;
  border-radius: 4px;
  background: rgba(255,255,255,0.12);
  color: #FFF;
}
.fac-ia-node.is-root h3 {
  margin: 0 0 6px;
  font-size: clamp(20px, 2.2vw, 26px);
  color: #FFF;
  font-weight: 800;
}
.fac-ia-node.is-root p {
  margin: 0;
  font-size: 12px;
  letter-spacing: .04em;
  color: rgba(255,255,255,0.7);
}

/* Tree Trunk & Branches */
.fac-ia-stem-trunk {
  width: 2px;
  height: 28px;
  background: color-mix(in srgb, var(--mv-ink) 25%, transparent);
}
.fac-ia-branch-distributor {
  position: relative;
  width: calc(100% - 24%);
  height: 2px;
  background: color-mix(in srgb, var(--mv-ink) 25%, transparent);
  margin-bottom: 24px;
}
.fac-ia-branch-joint {
  position: absolute;
  top: -4px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #102030;
  border: 2px solid var(--mv-sheet);
}
.fac-ia-branch-joint.joint-1 { left: 0%; transform: translateX(-50%); }
.fac-ia-branch-joint.joint-2 { left: 33.33%; transform: translateX(-50%); }
.fac-ia-branch-joint.joint-3 { left: 66.66%; transform: translateX(-50%); }
.fac-ia-branch-joint.joint-4 { left: 100%; transform: translateX(-50%); }

/* 4 Pillars Tree Grid */
.fac-ia-pillars-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
.fac-ia-pillar-card {
  position: relative;
  background: var(--mv-bone);
  border: 1px solid var(--hair);
  border-radius: 8px;
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  transition: all .3s cubic-bezier(.2,.8,.2,1);
}
.fac-ia-pillar-card.is-active {
  opacity: 1;
  border-color: #35637C;
  box-shadow: 0 10px 28px -6px rgba(0,0,0,.08);
}
.fac-ia-pillar-card.is-dimmed {
  opacity: 0.35;
  filter: grayscale(0.6);
}
.fac-ia-connector-top {
  position: absolute;
  top: -24px;
  left: 50%;
  transform: translateX(-50%);
  width: 2px;
  height: 24px;
  background: color-mix(in srgb, var(--mv-ink) 25%, transparent);
}
.fac-ia-pillar-header {
  padding-bottom: 14px;
  margin-bottom: 16px;
  border-bottom: 1px solid var(--hair);
}
.fac-ia-level-tag {
  display: inline-block;
  font-size: 10px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: #F69268;
  font-weight: 700;
  margin-bottom: 4px;
}
.fac-ia-pillar-header h4 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 800;
  color: var(--mv-ink);
}
.fac-ia-pillar-header p {
  margin: 0;
  font-size: 11px;
  letter-spacing: .02em;
  color: var(--mv-mut);
}

/* L2 Submodules List */
.fac-ia-submodules-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.fac-ia-submodule {
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
  border-radius: 6px;
  padding: 12px 10px;
}
.fac-ia-sub-header {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-bottom: 8px;
}
.fac-ia-tree-branch {
  font-family: monospace;
  font-size: 12px;
  color: #35637C;
  font-weight: 700;
}
.fac-ia-sub-header b {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--mv-ink);
}
.fac-ia-leaf-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  padding-left: 18px;
}
.fac-ia-leaf-pills span {
  font-size: 10px;
  letter-spacing: .02em;
  padding: 2px 7px;
  border-radius: 4px;
  background: var(--mv-bone);
  border: 1px solid var(--hair);
  color: var(--mv-mut);
  white-space: nowrap;
}

@media (max-width: 1099px) {
  .fac-ia-pillars-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .fac-ia-branch-distributor {
    display: none;
  }
  .fac-ia-stem-trunk {
    display: none;
  }
  .fac-ia-connector-top {
    display: none;
  }
}
@media (max-width: 640px) {
  .fac-ia-pillars-grid {
    grid-template-columns: 1fr;
  }
}

/* FigJam Interactive Canvas Board */
.fac-figjam-board {
  padding: 28px;
  border-radius: 12px;
  background: #F4F1EA;
  background-image: radial-gradient(rgba(20, 18, 16, 0.12) 1.5px, transparent 1.5px);
  background-size: 18px 18px;
  border: 1.5px solid #DDD7CC;
  box-shadow: inset 0 2px 8px rgba(0,0,0,.04);
}
.fac-figjam-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  padding-bottom: 18px;
  border-bottom: 1.5px dashed #D2CBC0;
  margin-bottom: 24px;
}
.fac-figjam-logo {
  font-size: 12px;
  letter-spacing: .08em;
  text-transform: uppercase;
  font-weight: 700;
  color: #141210;
}
.fac-figjam-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  font-size: 11.5px;
  color: #555047;
}
.fac-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.fac-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  display: inline-block;
}
.fac-dot.is-green { background: #27C93F; }
.fac-dot.is-blue { background: #0084FF; }
.fac-dot.is-yellow { background: #FFB703; }
.fac-dot.is-purple { background: #9D4EDD; }

.fac-figjam-diagram {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
}
.fac-fj-card {
  padding: 14px 16px;
  border-radius: 8px;
  background: #FFF;
  border: 1px solid #D6D0C5;
  box-shadow: 0 4px 10px rgba(0,0,0,.06);
  min-width: 170px;
  max-width: 210px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.fac-fj-card.is-start {
  border-left: 4px solid #27C93F;
}
.fac-fj-card.is-decision {
  border-left: 4px solid #FFB703;
  background: #FFFDF7;
}
.fac-fj-card.is-process {
  border-left: 4px solid #0084FF;
}
.fac-fj-card.is-goal {
  border-left: 4px solid #9D4EDD;
  background: #FAF6FF;
}
.fac-fj-step {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: .08em;
  color: #7A7468;
}
.fac-fj-card b {
  font-size: 13.5px;
  color: #141210;
  line-height: 1.25;
}
.fac-fj-card p {
  margin: 0;
  font-size: 11px;
  line-height: 1.35;
  color: #6C665C;
}
.fac-fj-connector {
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Wireframes */
.fac-voss-wire-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  margin-top: 24px;
}
.fac-voss-wire-card {
  padding: 18px;
  border-radius: 6px;
  background: #EBE7E0;
  border: 1.5px dashed #C3BCB0;
}
.fac-voss-wire-header {
  display: flex;
  align-items: center;
  gap: 6px;
  padding-bottom: 12px;
  border-bottom: 1px solid #D6D0C4;
  font-size: 11px;
  color: #6C665C;
}
.fac-voss-wire-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #C3BCB0;
}
.fac-voss-wire-body {
  padding: 18px 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.fac-wire-row-bar {
  height: 12px;
  width: 60%;
  background: #D6D0C4;
  border-radius: 2px;
}
.fac-wire-grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.fac-wire-box {
  height: 80px;
  background: #DFD9CE;
  border-radius: 4px;
}
.fac-wire-lines {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.fac-wire-lines span {
  display: block;
  height: 6px;
  background: #D6D0C4;
  border-radius: 2px;
}
.fac-wire-lines span:nth-child(2) { width: 85%; }
.fac-wire-lines span:nth-child(3) { width: 50%; }
.fac-wire-row-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.fac-wire-btn-wire {
  height: 28px;
  background: #C3BCB0;
  border-radius: 4px;
}
.fac-wire-table-header {
  height: 14px;
  background: #C3BCB0;
  border-radius: 2px;
}
.fac-wire-table-row {
  height: 10px;
  background: #DFD9CE;
  border-radius: 2px;
}
.fac-voss-wire-caption {
  margin: 0;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: .08em;
  color: #6C665C;
  text-align: center;
  padding-top: 10px;
  border-top: 1px solid #D6D0C4;
}

/* =============================================================================
   EXACT DESIGN SYSTEM REPLICA (media_1795425709090_ef0ecabe.png)
   ============================================================================= */
/* Design System & Typography Studio */
.fac-ds-studio-wrap {
  display: flex;
  flex-direction: column;
  gap: 36px;
  margin-top: 28px;
}

/* Section A: Specimen Grid */
.fac-specimen-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.fac-specimen-card {
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
  border-radius: 10px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 16px rgba(0,0,0,.04);
  transition: transform .2s, box-shadow .2s;
}
.fac-specimen-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 28px rgba(0,0,0,.08);
}
.fac-specimen-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.fac-specimen-badge {
  font-size: 10px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--mv-brass);
  font-weight: 700;
}
.fac-specimen-role {
  font-size: 10px;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--mv-mut);
}
.fac-specimen-hero {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 20px;
  margin-bottom: 16px;
  border-bottom: 1px solid var(--hair);
}
.fac-giant-glyph {
  font-size: 72px;
  font-weight: 800;
  line-height: .9;
  color: var(--mv-ink);
}
.fac-specimen-metrics {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 10px;
  letter-spacing: .06em;
  color: var(--mv-mut);
  border-left: 2px solid var(--hair);
  padding-left: 10px;
}
.fac-specimen-meta h4 {
  margin: 0 0 8px;
  font-size: 19px;
  font-weight: 700;
  color: var(--mv-ink);
}
.fac-specimen-meta p {
  margin: 0 0 16px;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--mv-mut);
}
.fac-specimen-charset {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px dashed var(--hair);
  font-size: 11px;
  letter-spacing: .08em;
  color: var(--mv-mut);
  word-break: break-all;
}

/* Section B: Live Type Waterfall */
.fac-waterfall-card {
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
  border-radius: 12px;
  padding: clamp(24px, 3.5vw, 36px);
  box-shadow: 0 8px 24px rgba(0,0,0,.05);
}
.fac-waterfall-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 20px;
}
.fac-waterfall-badge {
  font-size: 10px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--mv-brass);
  font-weight: 700;
  display: block;
  margin-bottom: 4px;
}
.fac-waterfall-header h4 {
  margin: 0;
  font-size: clamp(20px, 2.2vw, 26px);
  font-weight: 800;
  color: var(--mv-ink);
}
.fac-weight-toggles {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
}
.fac-weight-btn {
  padding: 4px 10px;
  border-radius: 4px;
  border: 1px solid var(--hair);
  background: var(--mv-bone);
  color: var(--mv-ink);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  transition: all .2s;
}
.fac-weight-btn:hover {
  border-color: var(--mv-brass);
}
.fac-weight-btn.is-active {
  background: #102030;
  color: #FFF;
  border-color: #102030;
}

/* Tester Input Bar */
.fac-tester-input-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  border-radius: 8px;
  background: var(--mv-bone);
  border: 1px solid var(--hair);
  margin-bottom: 28px;
}
.fac-tester-icon {
  font-size: 14px;
  font-weight: 700;
  color: var(--mv-brass);
}
.fac-tester-input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 16px;
  color: var(--mv-ink);
  outline: none;
}
.fac-tester-reset {
  padding: 4px 10px;
  border-radius: 4px;
  border: 1px solid var(--hair);
  background: var(--mv-sheet);
  font-size: 11px;
  cursor: pointer;
  color: var(--mv-mut);
}

/* 5 Scale Waterfall Rows */
.fac-scale-waterfall {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.fac-scale-row {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 24px;
  align-items: baseline;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--hair);
}
.fac-scale-caliper {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 11px;
}
.fac-scale-caliper b {
  font-size: 12.5px;
  color: var(--mv-ink);
}
.fac-scale-caliper span {
  color: var(--mv-mut);
}
.fac-caliper-tag {
  display: inline-block;
  margin-top: 4px;
  font-size: 9.5px;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: var(--mv-brass);
  font-weight: 700;
}
.fac-scale-sample {
  color: var(--mv-ink);
  word-break: break-word;
}

/* Section C: Living Color Token Studio */
.fac-color-studio-wrap {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.fac-color-studio-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 12px;
}
.fac-color-studio-header h4 {
  margin: 0;
  font-size: clamp(20px, 2.2vw, 26px);
  font-weight: 800;
  color: var(--mv-ink);
}
.fac-color-cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 14px;
}
.fac-color-card {
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0,0,0,.04);
  cursor: pointer;
  transition: transform .2s, box-shadow .2s;
}
.fac-color-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 28px rgba(0,0,0,.1);
}
.fac-color-preview-block {
  height: 130px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
}
.fac-color-badge-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 10px;
  letter-spacing: .08em;
  font-weight: 700;
}
.fac-c-contrast {
  padding: 2px 6px;
  border-radius: 3px;
  background: rgba(0,0,0,0.25);
  font-size: 9px;
}
.fac-color-copy-prompt {
  font-size: 10px;
  letter-spacing: .12em;
  text-align: center;
  opacity: 0;
  transition: opacity .2s;
  background: rgba(0,0,0,0.4);
  padding: 4px 8px;
  border-radius: 4px;
  align-self: center;
}
.fac-color-card:hover .fac-color-copy-prompt {
  opacity: 1;
}
.fac-color-main-hex {
  font-size: 16px;
  font-weight: 800;
  letter-spacing: .06em;
}
.fac-color-info-block {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.fac-color-name-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
.fac-color-name-row b {
  font-size: 14px;
  color: var(--mv-ink);
}
.fac-color-name-row span {
  font-size: 10px;
  color: var(--mv-mut);
}
.fac-color-info-block p {
  margin: 0;
  font-size: 11.5px;
  line-height: 1.45;
  color: var(--mv-mut);
}
.fac-color-ramp-bar {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  height: 6px;
  border-radius: 3px;
  overflow: hidden;
  margin-top: 4px;
}
.fac-ramp-step {
  height: 100%;
}

/* Section D: Living Components Lab */
.fac-ds-components-lab {
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
  border-radius: 12px;
  padding: clamp(24px, 3.5vw, 36px);
  box-shadow: 0 8px 24px rgba(0,0,0,.05);
}
.fac-lab-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--hair);
}
.fac-lab-header h4 {
  margin: 0;
  font-size: clamp(20px, 2.2vw, 26px);
  font-weight: 800;
  color: var(--mv-ink);
}
.fac-lab-interactive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
}
.fac-lab-item {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.fac-lab-label {
  font-size: 11px;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--mv-mut);
  font-weight: 700;
}
.fac-lab-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
.fac-ds-btn-primary {
  padding: 10px 18px;
  border-radius: 6px;
  background: #F69268;
  color: #102030;
  border: none;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(246, 146, 104, 0.4);
  transition: transform .2s;
}
.fac-ds-btn-primary:hover {
  transform: translateY(-1px);
}
.fac-ds-btn-secondary {
  padding: 10px 18px;
  border-radius: 6px;
  background: #102030;
  color: #FFF;
  border: none;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
}
.fac-ds-btn-ghost {
  padding: 9px 16px;
  border-radius: 6px;
  background: transparent;
  color: var(--mv-ink);
  border: 1px solid var(--hair);
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
}
.fac-ds-chip-active {
  padding: 6px 12px;
  border-radius: 20px;
  background: #35637C;
  color: #F9F7F6;
  font-size: 12px;
  font-weight: 600;
}
.fac-ds-chip {
  padding: 6px 12px;
  border-radius: 20px;
  background: var(--mv-bone);
  border: 1px solid var(--hair);
  color: var(--mv-ink);
  font-size: 12px;
  font-weight: 600;
}
.fac-ds-badge-green {
  padding: 6px 12px;
  border-radius: 20px;
  background: rgba(39, 201, 63, 0.16);
  color: #147D28;
  font-size: 12px;
  font-weight: 700;
}
.fac-ds-badge-orange {
  padding: 6px 12px;
  border-radius: 20px;
  background: rgba(246, 146, 104, 0.2);
  color: #C85828;
  font-size: 12px;
  font-weight: 700;
}
.fac-lab-input-box {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.fac-lab-input-box label {
  font-size: 11px;
  color: var(--mv-mut);
}
.fac-fake-input {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  border-radius: 6px;
  background: var(--mv-bone);
  border: 1.5px solid #35637C;
  box-shadow: 0 0 0 3px rgba(53, 99, 124, 0.15);
  font-size: 13px;
  color: var(--mv-ink);
}
.fac-fake-input b {
  font-size: 10px;
  letter-spacing: .08em;
  color: #147D28;
  background: rgba(39, 201, 63, 0.14);
  padding: 2px 6px;
  border-radius: 3px;
}

@media (max-width: 900px) {
  .fac-specimen-grid {
    grid-template-columns: 1fr;
  }
  .fac-scale-row {
    grid-template-columns: 1fr;
    gap: 8px;
  }
}

/* High-Fidelity UI Screens in Fixed-Height Slider */
.fac-screen-slider-stage {
  width: 100%;
  max-width: 100%;
  margin: 28px auto 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.fac-slider-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--hair);
}
.fac-slider-counter-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.fac-slider-counter {
  font-size: 11px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--mv-mut);
}
.fac-slider-counter b {
  color: var(--mv-brass);
}
.fac-slider-active-title {
  margin: 0;
  font-size: clamp(18px, 2vw, 22px);
  font-weight: 800;
  color: var(--mv-ink);
}
.fac-slider-controls-group {
  display: flex;
  align-items: center;
  gap: 12px;
}
.fac-slider-view-toggle {
  display: flex;
  align-items: center;
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
  border-radius: 6px;
  padding: 3px;
  gap: 2px;
}
.fac-toggle-pill {
  padding: 5px 11px;
  border-radius: 4px;
  border: none;
  background: transparent;
  color: var(--mv-mut);
  font-size: 11px;
  letter-spacing: .06em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all .2s;
}
.fac-toggle-pill:hover {
  color: var(--mv-ink);
}
.fac-toggle-pill.is-active {
  background: var(--mv-bone);
  color: var(--mv-ink);
  font-weight: 700;
  box-shadow: 0 1px 3px rgba(0,0,0,.08);
}
.fac-toggle-pill.is-fit-toggle {
  background: var(--mv-bone);
  color: var(--mv-ink);
  border: 1px solid var(--hair);
}
.fac-slider-arrow-btns {
  display: flex;
  align-items: center;
  gap: 6px;
}
.fac-slider-arrow {
  width: 36px;
  height: 36px;
  border-radius: 6px;
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
  color: var(--mv-ink);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: all .2s cubic-bezier(.2,.8,.2,1);
}
.fac-slider-arrow:hover {
  background: #102030;
  color: #FFF;
  border-color: #102030;
  transform: translateY(-1px);
}

/* Slider Track */
.fac-screen-slider-track {
  width: 100%;
}
.fac-screen-slider-track.is-single {
  display: block;
}
.fac-screen-slider-track.is-dual {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}

.fac-voss-mockup-frame {
  border-radius: 10px;
  overflow: hidden;
  background: #141210;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 48px -12px rgba(0,0,0,.4);
  display: flex;
  flex-direction: column;
}
.fac-mockup-chrome {
  height: 36px;
  padding: 0 14px;
  background: #252220;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
}
.fac-chrome-dots {
  display: flex;
  gap: 6px;
}
.fac-chrome-dots b {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}
.fac-chrome-url {
  font-size: 11px;
  color: rgba(241, 236, 228, 0.65);
  letter-spacing: .04em;
}
.fac-chrome-tag {
  font-size: 10px;
  color: var(--mv-brass);
  letter-spacing: .08em;
  font-weight: 700;
}

/* STRICT FIXED HEIGHT VIEWPORT */
.fac-screen-slider-viewport {
  position: relative;
  width: 100%;
  height: clamp(420px, 52vw, 620px);
  background: #0D0C0B;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.fac-screen-slider-track.is-dual .fac-screen-slider-viewport {
  height: clamp(340px, 40vw, 480px);
}
.fac-screen-slider-img {
  width: 100%;
  height: 100%;
  display: block;
}
.fac-screen-slider-img.is-contain {
  object-fit: contain;
  object-position: center;
  padding: 14px;
}
.fac-screen-slider-img.is-cover {
  object-fit: cover;
  object-position: top center;
}

.fac-mockup-caption {
  padding: 18px 24px;
  background: var(--mv-sheet);
  border-top: 1px solid var(--hair);
  min-height: 96px;
}
.fac-caption-badge-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}
.fac-caption-category {
  font-size: 10px;
  letter-spacing: .12em;
  color: #F69268;
  font-weight: 700;
}
.fac-caption-resolution {
  font-size: 10px;
  letter-spacing: .08em;
  color: var(--mv-mut);
}
.fac-mockup-caption h4 {
  margin: 0 0 6px;
  font-size: 17px;
  font-weight: 800;
  color: var(--mv-ink);
}
.fac-mockup-caption p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--mv-mut);
}

/* Interactive Thumbnails Strip */
.fac-slider-thumbnails-strip {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 10px;
  margin-top: 4px;
}
.fac-thumb-card {
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
  border-radius: 6px;
  padding: 6px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: left;
  transition: all .2s;
}
.fac-thumb-card:hover {
  border-color: var(--mv-brass);
  transform: translateY(-2px);
}
.fac-thumb-card.is-active {
  border-color: #102030;
  background: var(--mv-bone);
  box-shadow: 0 4px 12px rgba(16, 32, 48, 0.15);
}
.fac-thumb-preview {
  width: 100%;
  aspect-ratio: 16/10;
  border-radius: 4px;
  overflow: hidden;
  background: #0E0D0C;
}
.fac-thumb-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  display: block;
}
.fac-thumb-info {
  display: flex;
  align-items: baseline;
  gap: 6px;
  overflow: hidden;
}
.fac-thumb-index {
  font-size: 10px;
  color: var(--mv-brass);
  font-weight: 700;
  flex-shrink: 0;
}
.fac-thumb-info b {
  font-size: 11px;
  color: var(--mv-ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@media (max-width: 860px) {
  .fac-screen-slider-track.is-dual {
    grid-template-columns: 1fr;
  }
  .fac-slider-thumbnails-strip {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (max-width: 540px) {
  .fac-slider-thumbnails-strip {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Interactive Prototyping Widget */
.fac-voss-proto-widget {
  padding: 28px;
  border-radius: 8px;
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
}
.fac-proto-slider {
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: var(--mv-fog);
  accent-color: var(--mv-brass);
  cursor: pointer;
}
.fac-proto-summary {
  padding: 16px;
  border-radius: 6px;
  background: var(--mv-bone);
  border: 1px solid var(--hair);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.fac-proto-stat-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
}
.fac-highlight-row {
  padding-top: 6px;
  border-top: 1px dashed var(--hair);
}
.fac-total-row {
  padding-top: 10px;
  border-top: 1px solid var(--hair);
}
.fac-proto-loupe-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 16/10;
  border-radius: 6px;
  overflow: hidden;
  background: #141210;
  cursor: crosshair;
  margin-top: 16px;
}
.fac-proto-loupe-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.fac-proto-loupe-glass {
  position: absolute;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  border: 2px solid #FFF;
  box-shadow: 0 0 0 4px rgba(0,0,0,.4), 0 8px 24px rgba(0,0,0,.5);
  pointer-events: none;
  transform: translate(-50%, -50%);
  background-repeat: no-repeat;
}
.fac-proto-loupe-badge {
  position: absolute;
  bottom: 10px;
  left: 10px;
  font-size: 10.5px;
  padding: 4px 8px;
  border-radius: 4px;
  background: rgba(14, 13, 12, 0.8);
  color: var(--mv-cloud);
}

/* Heatmap Analysis */
.fac-voss-heatmap-box {
  padding: 24px;
  border-radius: 8px;
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
}
.fac-heatmap-toggle-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.fac-heatmap-toggle-bar h4 {
  margin: 4px 0 0;
  font-size: 18px;
}
.fac-heatmap-toggle-btn {
  padding: 8px 14px;
  border-radius: 4px;
  background: #252220;
  color: var(--mv-cloud);
  border: 1px solid var(--hair);
  font-size: 12px;
  cursor: pointer;
  transition: all .2s;
}
.fac-heatmap-toggle-btn.is-active {
  background: #FF4D3D;
  border-color: #FF4D3D;
  color: #FFF;
  font-weight: 700;
}
.fac-heatmap-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 16/9;
  border-radius: 6px;
  overflow: hidden;
  background: #141210;
}
.fac-heatmap-base-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.fac-heatmap-overlay {
  position: absolute;
  inset: 0;
  background: rgba(16, 32, 48, 0.35);
  pointer-events: none;
}
.fac-hotspot {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.fac-hotspot-core {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  filter: blur(8px);
}
.fac-hotspot-1 {
  top: 35%;
  left: 28%;
}
.fac-hotspot-1 .fac-hotspot-core {
  background: radial-gradient(circle, rgba(255, 60, 0, 0.9) 0%, rgba(255, 200, 0, 0.6) 60%, transparent 100%);
  width: 80px;
  height: 80px;
}
.fac-hotspot-2 {
  top: 55%;
  right: 22%;
}
.fac-hotspot-2 .fac-hotspot-core {
  background: radial-gradient(circle, rgba(255, 30, 0, 0.9) 0%, rgba(255, 180, 0, 0.5) 60%, transparent 100%);
  width: 64px;
  height: 64px;
}
.fac-hotspot-3 {
  bottom: 22%;
  right: 22%;
}
.fac-hotspot-3 .fac-hotspot-core {
  background: radial-gradient(circle, rgba(0, 150, 255, 0.8) 0%, rgba(0, 230, 255, 0.4) 60%, transparent 100%);
  width: 50px;
  height: 50px;
}
.fac-hotspot-label {
  font-size: 11px;
  padding: 3px 8px;
  border-radius: 4px;
  background: rgba(14, 13, 12, 0.85);
  color: #FFF;
  white-space: nowrap;
}
.fac-heatmap-metric {
  display: flex;
  gap: 12px;
  padding: 16px;
  border-radius: 6px;
  background: var(--mv-bone);
  border: 1px solid var(--hair);
}
.fac-heat-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-top: 4px;
  flex-shrink: 0;
}
.fac-heat-dot.is-red { background: #FF3C00; box-shadow: 0 0 8px #FF3C00; }
.fac-heat-dot.is-orange { background: #FF9E4A; box-shadow: 0 0 8px #FF9E4A; }
.fac-heat-dot.is-blue { background: #00A6FF; box-shadow: 0 0 8px #00A6FF; }
.fac-heatmap-metric b {
  display: block;
  font-size: 15px;
  margin-bottom: 4px;
}
.fac-heatmap-metric p {
  margin: 0;
  font-size: 13px;
  line-height: 1.45;
  color: var(--mv-mut);
}

/* Next Project Band */
.mvcs-nx {
  padding: clamp(64px, 8vw, 110px) 0;
  background: ${CS_FILM};
}
.mvcs-nxg {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  gap: clamp(36px, 6vw, 72px);
  align-items: center;
}
.mvcs-lead3 {
  position: relative;
  aspect-ratio: 16/10;
  border-radius: 8px;
  overflow: hidden;
  background: #1A1816;
  text-decoration: none;
  display: block;
  box-shadow: 0 20px 48px -14px rgba(0,0,0,.6);
}
.mvcs-ncv img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform .4s cubic-bezier(.2,.8,.2,1);
}
.mvcs-lead3:hover .mvcs-ncv img {
  transform: scale(1.04);
}
.mvcs-ldr {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 50% 50%, #3a3834, #1d1c1a 72%);
  opacity: .2;
  transition: opacity .3s;
}
.mvcs-lead3:hover .mvcs-ldr {
  opacity: 0;
}
.mvcs-num {
  font-size: clamp(64px, 8vw, 120px);
  font-weight: 800;
  color: ${CS_LIGHT};
}
.mvcs-ldr em {
  position: absolute;
  left: 16px;
  bottom: 14px;
  font-style: normal;
  font-size: 12px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--mv-cloud);
}
.mvcs-open {
  position: absolute;
  right: 14px;
  bottom: 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 6px;
  background: var(--mv-brass);
  color: #141210;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: .08em;
  text-transform: uppercase;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity .3s, transform .3s;
}
.mvcs-lead3:hover .mvcs-open {
  opacity: 1;
  transform: translateY(0);
}
.mvcs-nt {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.mvcs-nm {
  margin: 0;
  font-size: 12px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--mv-mut);
}
.mvcs-nn {
  margin: 0;
  font-size: clamp(40px, 5.5vw, 76px);
  line-height: .92;
  letter-spacing: -.03em;
}
.mvcs-ns {
  margin: 0;
  font-size: 16px;
  line-height: 1.55;
  color: color-mix(in srgb, var(--mv-cloud) 80%, transparent);
  max-width: 480px;
}
.mvcs-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 8px;
}

/* Responsive adjustments */
@media (max-width: 1099px) {
  .mvcs-hero {
    grid-template-columns: 1fr;
    gap: 36px;
  }
  .mvcs-nxg {
    grid-template-columns: 1fr;
  }
  .fac-voss-mockup-grid {
    grid-template-columns: 1fr;
  }
  .fac-ds-exact-container {
    grid-template-columns: 1fr;
  }
  .fac-tag-showcase-box {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 809px) {
  .mvcs-lead {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .mvcs-stat {
    padding-left: 0;
    border-left: none;
    border-top: 1px solid var(--hair);
    padding-top: 20px;
  }
  .mvcs-sheet {
    padding: 20px 18px 18px 36px;
  }
  .fac-figjam-diagram {
    flex-direction: column;
    align-items: stretch;
  }
  .fac-fj-connector {
    rotate: 90deg;
    padding: 10px 0;
  }
  .fac-tag-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
`;
