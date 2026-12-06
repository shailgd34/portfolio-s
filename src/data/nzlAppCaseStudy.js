/**
 * NZL App Case Study Data — 15 Editorial Sections
 * Grounded in the NZL Reverse-Bidding Figma file (7wxy5C8SK7jKEP95yMdk4o)
 * and NZL Reverse-Bidding Operations Admin Console.
 */

const SCREENS_BASE = '/images/projects/reverse-bidding-services-marketplace/screens';

export const NZL_APP_STUDY = {
  toc: [
    { id: 'introduction', num: '01', label: 'Project Overview' },
    { id: 'overview', num: '02', label: 'My Role & Responsibilities' },
    { id: 'ecosystem', num: '03', label: 'Business Objectives' },
    { id: 'challenges', num: '04', label: 'Problem Statement & Challenges' },
    { id: 'research', num: '05', label: 'UX Research' },
    { id: 'personas', num: '06', label: 'User Personas' },
    { id: 'information-architecture', num: '07', label: 'Information Architecture' },
    { id: 'user-flows', num: '08', label: 'User Flows' },
    { id: 'wireframes', num: '09', label: 'Wireframing' },
    { id: 'colours-typography', num: '10', label: 'Colours & Typography' },
    { id: 'design-system', num: '11', label: 'Design System' },
    { id: 'final-ui', num: '12', label: 'Final UI Design' },
    { id: 'admin-panel', num: '13', label: 'Admin Panel & Operations' },
    { id: 'prototype', num: '14', label: 'Interactive Prototype' },
    { id: 'validation', num: '15', label: 'Usability Testing & Accessibility' },
    { id: 'outcomes', num: '16', label: 'Outcomes & Learnings' },
  ],

  /* Section 01 — Project Overview */
  sectionTag: '01 · Project Overview',
  slug: 'reverse-bidding-services-marketplace',
  id: 'nzl-app',
  title: 'NZL App (نزّل)',
  subtitle: 'Dynamic reverse-bidding live commerce app with Price Target automation, Buy Together group deals, and an Admin Drop Engine.',
  intro:
    'NZL (نزّل) flips traditional online auctions upside down: product prices drop continuously in Saudi Riyals (SAR) on a live countdown timer. Shoppers can buy instantly or set an automated Price Target, pool demand in Buy Together cohorts, and earn referral revenue directly inside their Wallet.',

  meta: [
    { label: 'Role', value: 'UX/UI Designer & Mobile Developer' },
    { label: 'Project type', value: 'Reverse-Bidding Mobile & Admin' },
    { label: 'Industry', value: 'Live Commerce & FinTech' },
    { label: 'Platform', value: 'iOS / Android App & Web Admin' },
    { label: 'Scope', value: '82 Mobile Screens + Admin Console' },
    { label: 'Design system', value: 'Tahoma · Cobalt Blue & Emerald' },
    { label: 'User roles', value: 'Buyer, Group Host & Admin' },
    { label: 'Tools Used', value: 'Figma, React Native, React' },
  ],

  tools: [
    { name: 'Figma' },
    { name: 'FigJam' },
    { name: 'Notion' },
    { name: 'Microsoft Teams' },
    { name: 'Adobe Photoshop' },
  ],

  links: {
    live: 'https://nzlapp.com/',
    prototype:
      'https://www.figma.com/proto/7wxy5C8SK7jKEP95yMdk4o/NZL-Reverse-Bidding-App?node-id=1-6484',
  },

  heroImage: '/images/projects/reverse-bidding-services-marketplace/hero-mockup.webp',
  heroFullImage: `${SCREENS_BASE}/homepage.webp`,
  heroCaption: 'NZL mobile reverse-bidding feed, live countdown details, Buy Together deals, and Wallet — open full screen to inspect.',
  heroBgTone: 'grey',

  /* Section 02 — My Role & Responsibilities */
  overview: {
    heading: 'My Role & Responsibilities',
    stats: [
      { value: '82', label: 'Mobile Screens' },
      { value: '02', label: 'Purchase Modes' },
      { value: '128+', label: 'Live Group Deals' },
    ],
    narrative: [
      'Reverse bidding is counter-intuitive for shoppers conditioned to upward auctions or static e-commerce prices. My role was designing a fast, trustworthy mobile experience where live price drops, savings badges, countdown clocks, and target triggers feel effortless.',
      'Across 82 Figma mobile screens and the supporting Reverse-Bidding Admin Control Center, I crafted the end-to-end buyer journey—from OTP onboarding and How It Works education to Buy Together group pools, Wallet referral tracking, and Admin floor-price governance.',
    ],
    myRoleHeading: 'Responsibilities',
    responsibilities: [
      'Designing reverse-bidding card hierarchy.',
      'Structuring Buy Now vs Price Target actions.',
      'Designing Buy Together group-deal cohorts.',
      'Mapping Wallet & referral revenue flows.',
      'Building OTP & mobile checkout states.',
      'Designing How It Works onboarding guides.',
      'Architecting Admin drop & floor controls.',
      'Defining #0062FD / #02C988 UI tokens.',
    ],
  },

  /* Section 03 — Business Objectives */
  ecosystem: {
    heading: 'Business Objectives',
    intro:
      'NZL drives urgency without dark patterns—converting passive browsers into active watchers via automated Price Targets, viral Buy Together shares, and transparent wallet rewards.',
    objectivesHeading: 'Core Objectives',
    ecosystemHeading: 'Product Ecosystem',
    objectives: [
      'Make falling-price mechanics immediately clear within the first 3 seconds on every product card.',
      'Capture high-intent demand early via Set Price Target alerts before inventory sells out.',
      'Multiply organic acquisition through Buy Together cohorts and Wallet referral payouts.',
      'Provide ops teams with real-time floor-price thresholds and live watcher analytics.',
    ],
    roles: [
      {
        title: 'Individual Buyer',
        summary: 'Tracks live countdown drops, compares Starting Price vs Saved SAR, buys instantly, or sets an automated Price Target.',
      },
      {
        title: 'Group Deal Sharer',
        summary: 'Joins Buy Together pools across Apparel, School, Sports, and Electronics and earns Wallet referral revenue.',
      },
      {
        title: 'Admin Operations',
        summary: 'Launches timed drops, configures starting prices and floor caps, monitors target watcher counts, and reviews referral payouts.',
      },
    ],
    sharedOperations: [
      'Live Price Drops',
      'Price Target Triggers',
      'Buy Together Pools',
      'Wallet & Referrals',
      'Floor-Cap Engine',
    ],
  },

  /* Section 04 — Problem Statement & Challenges */
  challenges: {
    heading: 'Problem Statement & Challenges',
    mainProblem:
      'Communicating real-time falling prices, countdown urgency, group-buy thresholds, and automated target triggers on compact 430px mobile viewports without visual clutter.',
    items: [
      {
        num: '01',
        title: 'Explaining Reverse Bidding Quickly',
        detail:
          'First-time users expect prices to rise. Pairing "Starting Price" with a green "Saved" badge and dedicated "How It Works" visual steps resolved confusion immediately.',
      },
      {
        num: '02',
        title: 'Balancing Urgency & Automation',
        detail:
          'Users hesitate if they have to stare at a timer. Offering side-by-side "Buy Now" and "Set Price Target" buttons lets shoppers either lock the deal or automate their target.',
      },
      {
        num: '03',
        title: 'Preventing Margin Erosion',
        detail:
          'Without strict floor caps and watcher visibility, automated drops can hurt vendor margins. The Admin Console enforces floor thresholds and tracks watcher queues live.',
      },
    ],
  },

  /* Section 05 — UX Research */
  research: {
    heading: 'UX Research',
    approachHeading: 'Research Approach',
    needsHeading: 'User Needs',
    approach:
      'Design decisions were guided by mobile live-commerce benchmarks, bilingual (Arabic/English) RTL/LTR layout testing, and iterative walkthroughs with product stakeholders.',
    needs: [
      {
        role: 'Deal Hunters',
        detail: 'Need instant visibility of live status, countdown timer, Starting Price vs Saved amount, and one-tap Buy Now.',
      },
      {
        role: 'Target Watchers',
        detail: 'Need confidence that setting a Price Target will trigger cleanly without missing limited stock.',
      },
      {
        role: 'Operations Admins',
        detail: 'Need a single control center to monitor 128+ active drops, watcher counts, floor caps, and referral payouts.',
      },
    ],
    mappingHeading: 'User Problems → Design Solutions',
    mapping: [
      { need: 'Confusion on falling prices', decision: 'Starting vs Saved Pill', detail: 'Shows original SAR price beside green Saved SAR badge.' },
      { need: 'Fear of missing a drop', decision: 'Set Price Target CTA', detail: 'Bell-anchored secondary CTA automates target alerts.' },
      { need: 'Solo buyers wanting deeper drops', decision: 'Buy Together Tab', detail: 'Dedicated bottom-nav tab pooling 128+ group deals.' },
      { need: 'Opaque referral earnings', decision: 'Wallet & Revenue Bar', detail: 'Tracks Available Balance, Saved, and Referral Revenue.' },
    ],
    disclosure: 'Note: Insights reflect stakeholder workshops and iterative mobile prototype reviews.',
  },

  /* Section 06 — User Personas */
  personas: {
    heading: 'User Personas',
    note: 'Primary buyer, social sharer, and operations profiles across the NZL marketplace.',
    list: [
      {
        kind: 'user',
        name: 'Faisal Al-Harbi',
        age: '29',
        role: 'Buyer · Deal Hunter',
        city: 'Riyadh',
        goal: 'Snag electronics and perfumes below retail by timing live countdown drops.',
        pain: 'Traditional flash sales sell out before checkout loads.',
      },
      {
        kind: 'artist',
        name: 'Noura Al-Qahtani',
        age: '26',
        role: 'Group Buyer · Sharer',
        city: 'Jeddah',
        goal: 'Share Buy Together links with friends and build Wallet referral credit.',
        pain: 'Unclear referral tracking and hidden coupon exclusions.',
      },
      {
        kind: 'admin',
        name: 'Tariq Mansour',
        age: '34',
        role: 'Admin · Drop Ops',
        city: 'Riyadh',
        goal: 'Keep 128+ live drops healthy with strict floor-price caps and instant payout audits.',
        pain: 'Spreadsheets lagging behind real-time watcher spikes.',
      },
    ],
  },

  /* Section 07 — Information Architecture */
  informationArchitecture: {
    heading: 'Information Architecture',
    rootLabel: 'NZL Mobile & Admin Ecosystem',
    caption: 'Complete module structure across the 82-screen mobile app and Reverse-Bidding Admin Console.',
    workspaces: [
      {
        role: 'Mobile Discovery & Drops',
        groups: [
          {
            label: 'Core Feed & Search',
            items: ['Live Drops Homepage', 'Category Search & Filters', 'How It Works Guide', 'Product Details & Timer'],
          },
          {
            label: 'Social & Checkout',
            items: ['Buy Together (128+ Deals)', 'Cart & Checkout', '2.7 Order Success', 'Order Details Tracking'],
          },
        ],
      },
      {
        role: 'Account & Wallet',
        groups: [
          {
            label: 'FinTech & Rewards',
            items: ['Wallet & Add Money', 'Referral Revenue Tracker', 'Transaction History', 'Payment Cards'],
          },
          {
            label: 'Auth & Settings',
            items: ['Splash & Onboarding', 'Login & OTP Verification', 'Wishlist & Notifications', 'Address & Help Center'],
          },
        ],
      },
      {
        role: 'Admin Control Center',
        groups: [
          {
            label: 'Drop & Margin Engine',
            items: ['Live Drops Overview', 'Price Floor Thresholds', 'Target Alerts Queue', 'Buy Together Cohorts'],
          },
        ],
      },
    ],
  },

  /* Section 08 — User Flows */
  userFlows: {
    heading: 'User Flows',
    caption: 'End-to-end reverse-bidding purchase, target automation, and admin drop governance.',
    boards: [
      {
        id: 'buyer',
        roleKey: 'user',
        tab: 'Reverse-Bidding Flow',
        title: '1. Buyer Flow — Live Drop Feed to Buy Now or Set Price Target',
        actor: 'NZL Shopper',
        accent: '#0062FD',
        canvasH: 256,
        rowY: { r1: 54, r2: 184 },
        nodes: [
          { id: 'n1', col: 1, row: 'r1', kind: 'start', title: 'Splash / OTP Login' },
          { id: 'n2', col: 2, row: 'r1', kind: 'screen', title: 'Live Drops Feed' },
          { id: 'n3', col: 3, row: 'r1', kind: 'screen', title: 'Product Details' },
          { id: 'n4', col: 4, row: 'r1', kind: 'decision', title: 'Buy Now or Target?' },
          { id: 'n5', col: 5, row: 'r1', kind: 'end', title: 'Cart & Success' },
          // Row 2
          { id: 'n4b', col: 3, row: 'r2', kind: 'system', title: 'Set Price Target' },
          { id: 'n6', col: 4, row: 'r2', kind: 'screen', title: 'Auto-Alert Trigger' },
          { id: 'n7', col: 5, row: 'r2', kind: 'end', title: 'Wallet Credit' },
        ],
        edges: [
          { from: 'n1', to: 'n2', type: 'straight' },
          { from: 'n2', to: 'n3', type: 'straight' },
          { from: 'n3', to: 'n4', type: 'straight' },
          { from: 'n4', to: 'n5', type: 'straight', label: 'Buy Now' },
          { from: 'n4', to: 'n4b', type: 'wrapToRow2', channelY: 118, offsetX: 0, label: 'Watch', dashed: true },
          { from: 'n4b', to: 'n6', type: 'straight' },
          { from: 'n6', to: 'n7', type: 'straight' },
        ],
      },
      {
        id: 'admin',
        roleKey: 'admin',
        tab: 'Admin Drop Flow',
        title: '2. Admin Operations Flow — Drop Launch, Floor Caps & Referral Payouts',
        actor: 'Admin Console',
        accent: '#02C988',
        canvasH: 256,
        rowY: { r1: 54, r2: 184 },
        nodes: [
          { id: 'a1', col: 1, row: 'r1', kind: 'start', title: 'Admin Overview' },
          { id: 'a2', col: 2, row: 'r1', kind: 'screen', title: 'Launch New Drop' },
          { id: 'a3', col: 3, row: 'r1', kind: 'system', title: 'Set Floor Cap' },
          { id: 'a4', col: 4, row: 'r1', kind: 'screen', title: 'Monitor Watchers' },
          { id: 'a5', col: 5, row: 'r1', kind: 'end', title: 'Referral Payouts' },
        ],
        edges: [
          { from: 'a1', to: 'a2', type: 'straight' },
          { from: 'a2', to: 'a3', type: 'straight' },
          { from: 'a3', to: 'a4', type: 'straight' },
          { from: 'a4', to: 'a5', type: 'straight' },
        ],
      },
    ],
    lifecycle: {
      heading: 'Drop & Target States',
      explanation: 'Every reverse-bidding listing transitions cleanly across live countdowns, target watches, floor caps, and completed checkouts.',
      states: [
        { name: 'LIVE Drop', detail: 'Price falling on timer.' },
        { name: 'Target Set', detail: 'Watcher alert armed.' },
        { name: 'Group Deal', detail: 'Buy Together pooled.' },
        { name: 'Floor Near', detail: 'Approaching min cap.' },
        { name: 'Completed', detail: 'Order & Wallet synced.' },
      ],
    },
    edgeCasesHeading: 'Key Mobile States',
    edgeCases: [
      {
        title: 'OTP Verification',
        note: 'Fast 4-digit mobile verification for frictionless live-drop checkout.',
        image: `${SCREENS_BASE}/otp.webp`,
      },
      {
        title: 'Order Success Confirmation',
        note: 'Clear purchase confirmation locking in the exact dropped SAR price.',
        image: `${SCREENS_BASE}/success.webp`,
      },
      {
        title: 'Wallet & Referral Ledger',
        note: 'Transparent balance, savings, and pending transaction statuses.',
        image: `${SCREENS_BASE}/wallet.webp`,
      },
      {
        title: 'Admin Drop Governance',
        note: 'Real-time floor thresholds and watcher counts across active drops.',
        image: `${SCREENS_BASE}/admin-panel.webp`,
      },
    ],
  },

  /* Section 09 — Wireframing */
  wireframes: {
    heading: 'Wireframing',
    note: 'Mobile hierarchy and admin table structure compared beside the finished UI.',
    items: [
      {
        id: 'wf-home',
        title: 'Live Drops Mobile Feed',
        type: 'home',
        preview: `${SCREENS_BASE}/homepage.webp`,
        full: `${SCREENS_BASE}/homepage.webp`,
        decision: 'Placed the Live banner and dual Buy Now / Set Price Target actions directly inside each product card.',
      },
      {
        id: 'wf-detail',
        title: 'Countdown Product Details',
        type: 'detail',
        preview: `${SCREENS_BASE}/details.webp`,
        full: `${SCREENS_BASE}/details.webp`,
        decision: 'Anchored the live hh:mm:ss countdown directly beneath the hero product image above Starting vs Saved pricing.',
      },
      {
        id: 'wf-admin',
        title: 'Admin Operations Console',
        type: 'admin',
        preview: `${SCREENS_BASE}/admin-panel.webp`,
        full: `${SCREENS_BASE}/admin-panel.webp`,
        decision: 'Surfaced 4 live KPIs above the Start Price / Current Drop / Floor Cap governance table.',
      },
    ],
  },

  /* Section 10 — Colours & Typography */
  visualIdentity: {
    heading: 'Colours & Typography',
    paletteHeading: 'Colour Palette',
    typographyHeading: 'Typography Scale',
    direction:
      'High-energy electric cobalt (#0062FD) drives primary purchase actions, Live Emerald (#02C988) highlights real-time drops and buyer savings, and crisp white cards keep dense pricing readable.',
    swatches: [
      { name: 'Electric Cobalt', hex: '#0062FD', role: 'Primary Buy Now CTAs & active navigation' },
      { name: 'Live Emerald', hex: '#02C988', role: 'LIVE badges, Saved SAR & Completed status' },
      { name: 'Action Amber', hex: '#FFB600', role: 'Processing alerts & highlight accents' },
      { name: 'Midnight Ink', hex: '#080808', role: 'Primary titles & bold SAR prices' },
      { name: 'Ice Surface', hex: '#F7FAFC', role: 'App & Admin background canvas' },
      { name: 'Hairline Slate', hex: '#E1E9F0', role: 'Card borders & table dividers' },
    ],
    fonts: [
      {
        family: 'Tahoma',
        label: 'Primary Mobile & Admin UI',
        weights: 'Regular 400 · Bold 700',
        fontStack: 'Tahoma, var(--mn-font), sans-serif',
        sample: 'SAR 220 · Saved SAR 100 · 01:30:45',
        role: 'Chosen for clean bilingual Arabic/English numeral alignment across countdowns and pricing cards.',
      },
    ],
  },

  /* Section 11 — Design System */
  designSystem: {
    theme: 'neuro',
    heading: 'Design System',
    componentsHeading: 'UI Components',
    statesHeading: 'Drop & Status Badges',
    note: 'Reusable mobile cards, countdown timers, Buy Now / Set Price Target buttons, and Admin status pills.',
    statuses: [
      { label: 'LIVE', tone: 'published' },
      { label: 'GROUP DEAL', tone: 'subscription' },
      { label: 'FLOOR NEAR', tone: 'pending' },
      { label: 'COMPLETED', tone: 'draft' },
    ],
  },

  /* Section 12 — Final UI Design (Full Mobile Mockups) */
  finalUI: {
    heading: 'Final UI Design',
    lead: 'Full mobile screens exported directly from the NZL Figma file, framed inside device mockups with vertical hover-scroll.',
    screens: [
      { span: 4, mobileMockup: true, src: `${SCREENS_BASE}/homepage.webp`, title: 'Live Drops Homepage', subtitle: 'Featured live drop banner, search, LIVE badges, and Buy Now / Set Price Target cards.', tone: 'grey' },
      { span: 4, mobileMockup: true, src: `${SCREENS_BASE}/details.webp`, title: 'Product Details & Timer', subtitle: 'Live countdown clock, Starting Price vs Saved SAR, and dual purchase actions.', tone: 'grey' },
      { span: 4, mobileMockup: true, src: `${SCREENS_BASE}/group-deal.webp`, title: 'Buy Together Group Deals', subtitle: '128 pooled deals across Apparel, School, Sports, and Electronics.', tone: 'grey' },
      { span: 4, mobileMockup: true, src: `${SCREENS_BASE}/how-it-works.webp`, title: 'How It Works Guide', subtitle: 'Step-by-step visual onboarding explaining reverse-bidding mechanics.', tone: 'grey' },
      { span: 4, mobileMockup: true, src: `${SCREENS_BASE}/categories-search.webp`, title: 'Category Search', subtitle: 'Browse active drops by vertical and filter criteria.', tone: 'grey' },
      { span: 4, mobileMockup: true, src: `${SCREENS_BASE}/cart.webp`, title: 'Cart & Checkout', subtitle: 'Itemised reverse-bid pricing and delivery summary.', tone: 'grey' },
      { span: 4, mobileMockup: true, src: `${SCREENS_BASE}/wallet.webp`, title: 'Wallet & Referral Revenue', subtitle: 'Available balance, total saved, referral progress, and transaction history.', tone: 'grey' },
      { span: 4, mobileMockup: true, src: `${SCREENS_BASE}/order-details.webp`, title: 'Order Details', subtitle: 'Live fulfilment status and dropped price breakdown.', tone: 'grey' },
      { span: 4, mobileMockup: true, src: `${SCREENS_BASE}/account.webp`, title: 'Account & Profile', subtitle: 'Orders, wishlist, wallet, and notification preferences.', tone: 'grey' },
    ],
  },

  /* Section 13 — Admin Panel & Operations */
  adminUI: {
    heading: 'Admin Panel & Operations',
    lead: 'Original desktop Admin Panel screens exported directly from Figma—covering live auction dashboards, deal management, vendors, products, orders, transactions, and analytics.',
    screens: [
      { span: 6, tall: true, src: `${SCREENS_BASE}/admin-panel.webp`, title: 'Admin Dashboard', subtitle: 'Platform overview, active reverse-bidding drops, revenue metrics, and operational telemetry.', tone: 'grey' },
      { span: 6, tall: true, src: `${SCREENS_BASE}/admin-cohorts.webp`, title: 'Reports & Analytics', subtitle: 'Cohort performance, conversion velocity, and marketplace growth charts.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/admin-price-engine.webp`, title: 'Auction & Deal Management', subtitle: 'Configure live drop pricing, floor thresholds, and Buy Together deal rules.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/admin-vendors.webp`, title: 'Vendor Management', subtitle: 'Approve, monitor, and manage marketplace sellers and supplier accounts.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/admin-products.webp`, title: 'Product List', subtitle: 'Catalogue inventory, pricing tiers, and live drop status.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/admin-orders.webp`, title: 'Order List', subtitle: 'Track buyer orders, fulfilment status, and dropped checkout totals.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/admin-payouts.webp`, title: 'Transactions & Payouts', subtitle: 'Wallet credits, referral settlements, and payment reconciliation.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/admin-app.webp`, title: 'App Management', subtitle: 'Mobile banner controls, feature toggles, and live app configuration.', tone: 'grey' },
    ],
  },

  /* Section 13 — Interactive Prototype */
  prototype: {
    heading: 'Interactive Prototype',
    text: 'Connected mobile prototype in Figma linking splash, OTP login, live drop feed, countdown details, Buy Together deals, and checkout.',
    url: 'https://www.figma.com/proto/7wxy5C8SK7jKEP95yMdk4o/NZL-Reverse-Bidding-App?node-id=1-6484',
    liveUrl: 'https://nzlapp.com/',
    primaryCta: 'View Figma Prototype',
    previewImage: '/images/projects/reverse-bidding-services-marketplace/hero-mockup.webp',
    fullImage: `${SCREENS_BASE}/homepage.webp`,
    previewAlt: 'NZL App interactive Figma and live marketplace preview',
    bgTone: 'grey',
  },

  /* Section 14 — Usability Testing & Accessibility */
  validation: {
    heading: 'Usability Testing & Accessibility',
    testingHeading: 'Proposed Usability Testing',
    accessibilityHeading: 'Accessibility',
    disclosure: 'Formal lab testing was not conducted independently; flows and card legibility were reviewed through iterative stakeholder walkthroughs.',
    testingAreas: [
      'Testing whether new shoppers understand falling-price mechanics within 5 seconds.',
      'Measuring tap accuracy between Buy Now and Set Price Target on 430px viewports.',
      'Validating Wallet referral clarity and transaction status comprehension.',
    ],
    accessibilityNotes: [
      'High-contrast #080808 ink on #FFFFFF cards with distinct #0062FD and #02C988 semantic accents.',
      'Status pills always pair colour with explicit text labels (LIVE, Saved, Completed, Processing).',
      'Clear 44px+ touch targets on all mobile CTAs and bottom navigation tabs.',
    ],
  },

  /* Section 15 — Outcomes & Learnings */
  outcomes: {
    heading: 'Outcomes & Learnings',
    outcomesHeading: 'Design Outcomes',
    learningsHeading: 'Key Learnings',
    nextStepsHeading: 'Next Steps',
    reflection: [
      'Designing NZL showed that novel pricing mechanics succeed when every card answers three questions at a glance: what it cost, how much you save right now, and whether to buy or set a target.',
      'Pairing the 82-screen mobile experience with an Admin Drop Control Center ensured floor-price protection and referral payouts remained transparent.',
    ],
    learnings: [
      'Dual-action cards (Buy Now + Set Price Target) reduce timer anxiety for hesitant buyers.',
      'Wallet referral progress bars turn group deals into a natural organic growth loop.',
    ],
    nextSteps: [
      'Conduct moderated usability sessions on RTL Arabic vs English switching.',
      'Monitor conversion lift between direct Buy Now and automated Price Target triggers.',
    ],
  },
};
