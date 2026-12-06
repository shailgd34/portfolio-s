const SCREENS_BASE = '/images/projects/lifestyle-dating-discovery-platform/screens';

export const SEDUCTIVE_SEEKER_STUDY = {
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
    { id: 'prototype', num: '13', label: 'Interactive Prototype' },
    { id: 'validation', num: '14', label: 'Usability Testing & Accessibility' },
    { id: 'outcomes', num: '15', label: 'Outcomes & Learnings' },
  ],
  sectionTag: '01 · Project Overview',
  slug: 'lifestyle-dating-discovery-platform',
  id: 'seductive-seeker',
  title: 'Seductive Seeker',
  subtitle: 'Luxury lifestyle discovery platform, verified creator profiles, booking, wallet, and private messaging.',
  intro:
    'Seductive Seeker is a curated luxury lifestyle discovery web platform and membership portal. Built across 80+ Figma screens, it connects members with verified profiles by city, private messaging, booking, wallet payments, and dedicated member and creator dashboards.',
  meta: [
    { label: 'Role', value: 'Product Designer' },
    { label: 'Project type', value: 'Web Platform & Membership' },
    { label: 'Industry', value: 'Luxury Lifestyle & Discovery' },
    { label: 'Platform', value: 'Responsive Web & Mobile' },
    { label: 'Scope', value: '87+ Figma Screens' },
    { label: 'User roles', value: 'Member, Creator & Admin' },
  ],
  tools: [{ name: 'Figma' }, { name: 'FigJam' }, { name: 'Notion' }],
  links: {
    prototype: 'https://www.figma.com/proto/NZc8NlQXXgQpO5VxYs73uN/Seductive-Seeker?node-id=59-1055',
  },
  heroImage: '/images/projects/lifestyle-dating-discovery-platform/hero-mockup.webp',
  heroFullImage: `${SCREENS_BASE}/homepage.webp`,
  heroCaption: 'Seductive Seeker luxury discovery homepage — open full screen to inspect.',
  heroBgTone: 'grey',

  overview: {
    heading: 'My Role & Responsibilities',
    stats: [
      { value: '87+', label: 'Designed Screens' },
      { value: '03', label: 'Portal Roles' },
      { value: '02', label: 'Viewports (Web & Mobile)' },
    ],
    narrative: [
      'I designed the end-to-end member discovery experience, city-based search & filters, creator onboarding, booking checkout, wallet/payouts, and real-time chat flows.',
    ],
    myRoleHeading: 'Responsibilities',
    responsibilities: [
      'City-based discovery & advanced filter UI.',
      'Member & Creator dual dashboards.',
      'Private chat, booking & wallet flows.',
      'Verification, affiliate & support ticketing.',
    ],
  },

  ecosystem: {
    heading: 'Business Objectives',
    intro: 'Deliver a discreet, high-trust luxury discovery experience with clear membership tiers and verified profiles.',
    objectivesHeading: 'Core Objectives',
    ecosystemHeading: 'Product Ecosystem',
    objectives: [
      'Enable fast city-level discovery with rich filtering and verified badges.',
      'Provide creators with ad management, wallet payouts, and chat controls.',
      'Support seamless booking, cart checkout, and support ticketing.',
    ],
    roles: [
      { title: 'Member', summary: 'Browses city listings, saves wishlists, books experiences, and chats privately.' },
      { title: 'Creator', summary: 'Publishes listings, manages ads, tracks wallet payouts, and responds to requests.' },
      { title: 'Support & Affiliate', summary: 'Handles verification, reports, and affiliate program tracking.' },
    ],
    sharedOperations: ['City Search', 'Booking & Cart', 'Wallet & Payouts', 'Private Chat'],
  },

  challenges: {
    heading: 'Problem Statement & Challenges',
    mainProblem: 'Balancing editorial luxury aesthetics with dense multi-role workflows across discovery, booking, and payouts.',
    items: [
      { num: '01', title: 'High-Trust Verification', detail: 'Clear verification badges, affiliate checks, and discreet privacy controls.' },
      { num: '02', title: 'Dual-Role Dashboards', detail: 'Separating Member discovery tools from Creator ad management and earnings.' },
    ],
  },

  research: {
    heading: 'UX Research',
    approachHeading: 'Research Approach',
    needsHeading: 'User Needs',
    approach: 'Informed by luxury marketplace benchmarks and iterative stakeholder reviews.',
    needs: [
      { role: 'Members', detail: 'Need fast city filtering, clear pricing, and private chat.' },
      { role: 'Creators', detail: 'Need simple listing creation, ad boosts, and transparent wallet payouts.' },
    ],
    mappingHeading: 'User Problems → Design Solutions',
    mapping: [
      { need: 'Slow location filtering', decision: 'City Slider & Filter Bar', detail: 'Instant city profile switching and multi-criteria filtering.' },
      { need: 'Opaque payout tracking', decision: 'Unified Wallet & Cards', detail: 'Clear balance, payment history, and withdrawal controls.' },
    ],
    disclosure: 'Note: Insights reflect stakeholder workshops and prototype reviews.',
  },

  personas: {
    heading: 'User Personas',
    note: 'Core member and creator profiles.',
    list: [
      { kind: 'user', name: 'Julian Vance', age: '38', role: 'Member', city: 'London', goal: 'Discover verified profiles by city and book discreetly.', pain: 'Cluttered directories.' },
      { kind: 'artist', name: 'Elena Rostova', age: '29', role: 'Creator', city: 'Milan', goal: 'Manage listings, chats, and wallet payouts in one dashboard.', pain: 'Fragmented booking tools.' },
    ],
  },

  informationArchitecture: {
    heading: 'Information Architecture',
    rootLabel: 'Seductive Seeker Platform',
    caption: 'Complete structure across Discovery, Member Portal, and Creator Console.',
    workspaces: [
      { role: 'Public Discovery', groups: [{ label: 'Browse', items: ['Homepage', 'City Search', 'Filter View', 'Profile Details'] }] },
      { role: 'Member & Creator', groups: [{ label: 'Portals', items: ['User Dashboard', 'Creator Dashboard', 'My Ads', 'Private Chat'] }] },
      { role: 'Commerce & Trust', groups: [{ label: 'Payments', items: ['Booking & Cart', 'Wallet & Payouts', 'Verification', 'Support Tickets'] }] },
    ],
  },

  userFlows: {
    heading: 'User Flows',
    caption: 'Discovery to booking and private chat.',
    boards: [
      {
        id: 'member',
        roleKey: 'user',
        tab: 'Member Flow',
        title: '1. Member Discovery to Booking & Chat',
        actor: 'Member',
        accent: '#C6A75E',
        canvasH: 200,
        rowY: { r1: 70 },
        nodes: [
          { id: 'n1', col: 1, row: 'r1', kind: 'start', title: 'Homepage' },
          { id: 'n2', col: 2, row: 'r1', kind: 'screen', title: 'City Search' },
          { id: 'n3', col: 3, row: 'r1', kind: 'screen', title: 'Profile Details' },
          { id: 'n4', col: 4, row: 'r1', kind: 'screen', title: 'Private Chat' },
          { id: 'n5', col: 5, row: 'r1', kind: 'end', title: 'Booking & Wallet' },
        ],
        edges: [
          { from: 'n1', to: 'n2', type: 'straight' },
          { from: 'n2', to: 'n3', type: 'straight' },
          { from: 'n3', to: 'n4', type: 'straight' },
          { from: 'n4', to: 'n5', type: 'straight' },
        ],
      },
    ],
  },

  wireframes: {
    heading: 'Wireframing',
    note: 'Core layout structure compared beside finished screens.',
    items: [
      { id: 'wf-1', title: 'Discovery Homepage', type: 'home', preview: `${SCREENS_BASE}/homepage.webp`, full: `${SCREENS_BASE}/homepage.webp`, decision: 'Hero city search above curated featured listings.' },
      { id: 'wf-2', title: 'Creator Dashboard', type: 'admin', preview: `${SCREENS_BASE}/creator-dashboard.webp`, full: `${SCREENS_BASE}/creator-dashboard.webp`, decision: 'Unified sidebar for ads, wallet, and chat.' },
    ],
  },

  visualIdentity: {
    heading: 'Colours & Typography',
    paletteHeading: 'Colour Palette',
    typographyHeading: 'Typography Scale',
    direction: 'Dark editorial grounds paired with warm champagne-gold accents and crisp white typography.',
    swatches: [
      { name: 'Obsidian Ground', hex: '#0D0D10', role: 'Primary dark editorial surface' },
      { name: 'Champagne Gold', hex: '#C6A75E', role: 'Luxury highlights & primary CTAs' },
      { name: 'Warm Ivory', hex: '#F5F3EF', role: 'High-contrast text & badges' },
    ],
    fonts: [
      { family: 'Inter / Editorial Sans', label: 'Primary UI & Headings', weights: 'Regular 400 · SemiBold 600', fontStack: 'var(--mn-font), sans-serif', sample: 'Curated Luxury Discovery · London · Milan', role: 'Clean legibility across dark cards.' },
    ],
  },

  designSystem: {
    theme: 'neuro',
    heading: 'Design System',
    componentsHeading: 'UI Components',
    statesHeading: 'Membership & Verification States',
    note: 'Reusable cards, badges, chat threads, and wallet tiles.',
    statuses: [
      { label: 'VERIFIED', tone: 'published' },
      { label: 'FEATURED', tone: 'pending' },
      { label: 'ACTIVE AD', tone: 'subscription' },
    ],
  },

  finalUI: {
    heading: 'Final UI Design',
    lead: 'High-resolution screens exported directly from the Seductive Seeker Figma file.',
    screens: [
      { span: 6, tall: true, src: `${SCREENS_BASE}/homepage.webp`, title: 'Luxury Discovery Homepage', subtitle: 'Curated hero, city discovery, and featured membership tiers.', tone: 'grey' },
      { span: 6, tall: true, src: `${SCREENS_BASE}/discovery.webp`, title: 'City Search & Directory', subtitle: 'Filter listings by city, preferences, and availability.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/profile-detail.webp`, title: 'Profile Details', subtitle: 'Gallery, verified badges, services, and booking CTA.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/user-dashboard.webp`, title: 'Member Dashboard', subtitle: 'Saved wishlists, bookings, and account overview.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/creator-dashboard.webp`, title: 'Creator Dashboard', subtitle: 'Ad performance, bookings, and earnings overview.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/wallet.webp`, title: 'Wallet & Payouts', subtitle: 'Balance, payment methods, and transaction history.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/chat.webp`, title: 'Private Chat', subtitle: 'Direct encrypted-style messaging and booking requests.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/booking.webp`, title: 'Booking & Checkout', subtitle: 'Structured scheduling and payment confirmation.', tone: 'grey' },
    ],
  },

  prototype: {
    heading: 'Interactive Prototype',
    text: 'Click-through Figma prototype linking discovery, profile details, booking, and dashboards.',
    url: 'https://www.figma.com/proto/NZc8NlQXXgQpO5VxYs73uN/Seductive-Seeker?node-id=59-1055',
    primaryCta: 'View Figma Prototype',
    previewImage: '/images/projects/lifestyle-dating-discovery-platform/hero-mockup.webp',
    fullImage: `${SCREENS_BASE}/homepage.webp`,
    previewAlt: 'Seductive Seeker Figma prototype preview',
    bgTone: 'grey',
  },

  validation: {
    heading: 'Usability Testing & Accessibility',
    testingHeading: 'Proposed Usability Testing',
    accessibilityHeading: 'Accessibility',
    disclosure: 'Reviewed through internal stakeholder walkthroughs.',
    testingAreas: ['City filter speed and booking clarity.', 'Creator dashboard navigation.'],
    accessibilityNotes: ['High-contrast text over dark surfaces.', 'Clear status labels paired with colour badges.'],
  },

  outcomes: {
    heading: 'Outcomes & Learnings',
    outcomesHeading: 'Design Outcomes',
    learningsHeading: 'Key Learnings',
    nextStepsHeading: 'Next Steps',
    reflection: ['Unified 87+ screens across member, creator, and support workflows into one cohesive luxury system.'],
    learnings: ['Clear verification cues and discreet booking flows build immediate user trust.'],
    nextSteps: ['Conduct moderated usability testing on mobile booking flows.'],
  },
};
