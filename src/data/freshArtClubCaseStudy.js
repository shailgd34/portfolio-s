/**
 * Fresh Art Club Case Study Data — 15 Main Editorial Sections
 * Written in first-person Indian-standard English, verified against Figma (wJ9rztO00EHFXWbOJrTDJE).
 */

const SCREENS_BASE = '/images/projects/artwork-e-commerce-platform/screens';
const SHOWCASES_BASE = '/images/projects/artwork-e-commerce-platform/showcases';

export const FRESH_ART_CLUB_STUDY = {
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

  /* Section 01 — Project Overview */
  sectionTag: '01 · Project Overview',
  slug: 'artwork-e-commerce-platform',
  id: 'fresh-art-club',
  title: 'Fresh Art Club',
  subtitle: 'A Simple Way to Discover, Rent and Buy Original Art.',
  intro:
    'Fresh Art Club is a Swiss-based online art marketplace where people can discover, rent and purchase original artworks. It also provides a space for independent artists to showcase their work, connect with other artists and reach new customers through creative Circles.',

  meta: [
    { label: 'Role', value: 'Product Designer' },
    { label: 'Project type', value: 'Real Client Project' },
    { label: 'Industry', value: 'Art, E-commerce & Community' },
    { label: 'Platform', value: 'Web Application' },
    { label: 'Scope', value: '82 Desktop Screens' },
    { label: 'Design system', value: '19 UI Component Sets' },
    { label: 'User roles', value: 'User, Artist and Admin' },
    { label: 'Tools Used', value: 'Figma, FigJam, Notion, Microsoft Teams, Adobe Photoshop' },
  ],

  tools: [
    { name: 'Figma' },
    { name: 'FigJam' },
    { name: 'Notion' },
    { name: 'Microsoft Teams' },
    { name: 'Adobe Photoshop' },
  ],

  links: {
    live: 'https://freshartclub.com/',
    prototype:
      'https://www.figma.com/proto/wJ9rztO00EHFXWbOJrTDJE/Fresh-Art-Club-Design?node-id=2241-8905',
    adminFigma:
      'https://www.figma.com/design/IgTuxPHurIMzxbPLHLLnXl/Fresh-Art-admin?node-id=0-1',
  },

  heroImage: '/images/projects/artwork-e-commerce-platform/hero-mockup.webp',
  heroFullImage: `${SCREENS_BASE}/home-cream-full.webp`,
  heroCatalogueImage: `${SHOWCASES_BASE}/purchase-grid.webp`,
  heroDetailImage: `${SHOWCASES_BASE}/artwork-detail-stage.webp`,

  /* Section 02 — My Role & Responsibilities */
  overview: {
    heading: 'My Role & Responsibilities',
    lead: 'Fresh Art Club brings together direct artwork purchases, monthly rental subscriptions, independent artist profiles, community Circles and central administration in one web platform.',
    stats: [
      { value: '82', label: 'Desktop Screens' },
      { value: '19', label: 'UI Component Sets' },
      { value: '03', label: 'User Roles' },
    ],
    narrative: [
      'Most art websites only support one activity, such as listing paintings for sale or showing an artist portfolio. I designed the platform to connect users, independent artists and administrators cleanly without crowding the artwork.',
      'I worked on the product from initial requirements to final design handoff—organising product requirements, defining user flows, designing interfaces, creating reusable components and preparing interactive prototypes.',
    ],
    myRoleHeading: 'Responsibilities',
    responsibilities: [
      'Understanding client and business requirements.',
      'Organising three different user experiences.',
      'Information architecture.',
      'User flows.',
      'Wireframing.',
      'High-fidelity UI design.',
      'Design system.',
      'Interactive prototyping.',
      'Developer handoff.',
    ],
  },

  /* Section 03 — Business Objectives */
  ecosystem: {
    heading: 'Business Objectives',
    intro:
      'Fresh Art Club wanted to make original art more accessible through direct purchases and monthly subscriptions. The platform also aimed to help independent artists reach new audiences while managing marketplace operations through a central admin system.',
    objectivesHeading: 'Core Objectives',
    ecosystemHeading: 'Product Ecosystem',
    objectives: [
      'Generate revenue through artwork sales.',
      'Offer recurring artwork subscriptions.',
      'Manage platform commissions.',
      'Help independent artists reach art buyers and subscribers.',
      'Build an active creative community.',
      'Manage orders and deliveries through third-party API integration.',
    ],
    roles: [
      {
        title: 'User',
        summary: 'Discover, rent, purchase, make offers and track orders.',
      },
      {
        title: 'Artist',
        summary: 'Manage profile, publish artworks, create Circles, share blogs and receive custom artwork requests.',
      },
      {
        title: 'Admin',
        summary: 'Manage artists, customers, artwork availability, orders, commissions, analytics and third-party order integration.',
      },
    ],
    sharedOperations: [
      'Inventory',
      'Payments',
      'Subscriptions',
      'Commissions',
      'Delivery management',
    ],
  },

  /* Section 04 — Problem Statement & Challenges */
  challenges: {
    heading: 'Problem Statement & Challenges',
    mainProblem:
      'The biggest challenge was bringing artwork purchases, monthly rentals, artist portfolios, community features and admin operations together without making the platform difficult to understand.',
    items: [
      {
        num: '01',
        title: 'Buying Versus Renting',
        detail:
          'Users needed to understand the difference between purchasing an artwork, making an offer and choosing a monthly rental subscription.',
      },
      {
        num: '02',
        title: 'Finding the Right Artwork',
        detail:
          'Some users may not know specific art terminology. Visual discovery needed to support browsing through colours, emotions, sizes and orientations.',
      },
      {
        num: '03',
        title: 'Managing Artwork Availability',
        detail:
          'An artwork may be published, rented, purchased, unavailable or saved as a draft. These states needed to remain clear across different user roles.',
      },
      {
        num: '04',
        title: 'Supporting Independent Artists',
        detail:
          'Artists needed more than a marketplace listing. They needed profiles, artwork management, community connections and custom order opportunities.',
      },
      {
        num: '05',
        title: 'Managing Platform Operations',
        detail:
          'Administrators needed a central workspace to manage artists, customers, orders, commissions and third-party delivery information.',
      },
    ],
  },

  /* Section 05 — UX Research */
  research: {
    heading: 'UX Research',
    approachHeading: 'Research Approach',
    needsHeading: 'User Needs',
    approach:
      'The design direction was based on client requirements, product discussions, business workflows and an understanding of the different user roles. Formal user interviews or surveys were not documented for this project.',
    needs: [
      {
        role: 'Users',
        detail: 'Need clear artwork information, pricing, rental options, room previews and order visibility.',
      },
      {
        role: 'Artists',
        detail: 'Need a dedicated workspace to publish artworks, manage availability, connect with other artists and receive customer requests.',
      },
      {
        role: 'Administrators',
        detail: 'Need clear visibility of artist approvals, orders, customers, commissions and delivery operations.',
      },
    ],
    mappingHeading: 'User Problems → Design Solutions',
    mapping: [
      { need: 'Unclear artwork size on wall', decision: 'View in Room', detail: 'Lets users preview exact painting scale inside a living space.' },
      { need: 'Hard to search without art terms', decision: 'Visual Search', detail: 'Filter by colour, emotions, size (S/M/L) and orientation.' },
      { need: 'Different buying budgets', decision: 'Buy, Rent & Make an Offer', detail: 'Flexible purchase, offer negotiation, or 1–3 artwork subscriptions.' },
      { need: 'Overlapping sold & rented art', decision: 'Artwork Status System', detail: 'Live Published, In Subscription and Purchased states.' },
      { need: 'Low visibility for independent artists', decision: 'Artist Profiles & Circles', detail: 'Dedicated studio portfolios, followers and blog updates.' },
      { need: 'Disconnected orders & shipping', decision: 'Dedicated Admin Dashboard', detail: 'Central queue with commissions and third-party API sync.' },
    ],
    disclosure: 'Note: Based on project requirements and product workflows rather than formal user interviews.',
  },

  /* Section 06 — User Personas */
  personas: {
    heading: 'User Personas',
    note: 'Short requirement-based user profiles.',
    list: [
      {
        kind: 'user',
        name: 'Elena Keller',
        age: '32',
        role: 'User · Art Buyer',
        city: 'Zurich',
        goal: 'Preview wall size in a room and compare monthly rental vs buying.',
        pain: 'Hard to judge scale online and unclear subscription vs purchase rules.',
      },
      {
        kind: 'artist',
        name: 'Marco Bernasconi',
        age: '38',
        role: 'Artist · Painter',
        city: 'Basel',
        goal: 'Publish artworks, manage rental status and grow followers in Circles.',
        pain: 'Managing stock, offers and community posts across separate tools.',
      },
      {
        kind: 'admin',
        name: 'Nadine Weber',
        age: '35',
        role: 'Admin · Operations',
        city: 'Geneva',
        goal: 'Approve artists cleanly and sync orders with the shipping API.',
        pain: 'Slow status updates when orders and artist approvals sit apart.',
      },
    ],
  },

  /* Section 07 — Information Architecture */
  informationArchitecture: {
    heading: 'Information Architecture',
    caption: 'Pages and modules verified from Figma screens across User, Artist and Admin workspaces.',
    workspaces: [
      {
        role: 'User Workspace',
        groups: [
          {
            label: 'Discover & Decide',
            items: ['Home', 'Subscribe', 'Purchase', 'Visual Search', 'Artist Discovery'],
          },
          {
            label: 'Artwork & Checkout',
            items: ['Artwork Details', 'View in Room', 'Wishlist', 'Cart', 'Checkout'],
          },
          {
            label: 'Post-Purchase & Social',
            items: ['Order History', 'Delivery Information', 'Circle'],
          },
        ],
      },
      {
        role: 'Artist Workspace',
        groups: [
          {
            label: 'Onboarding & Studio',
            items: ['Registration', 'Approval Status', 'Dashboard', 'Profile'],
          },
          {
            label: 'Catalogue',
            items: ['Artwork Management', 'Add Artwork', 'Artwork Series'],
          },
          {
            label: 'Community & Sales',
            items: ['Circles', 'Blogs', 'Followers', 'Orders', 'Billing'],
          },
        ],
      },
      {
        role: 'Admin Workspace',
        groups: [
          {
            label: 'Users & Approvals',
            items: ['Dashboard', 'Artists', 'Artist Approvals', 'Customers'],
          },
          {
            label: 'Catalogue & Finance',
            items: ['Artworks', 'Orders', 'Commissions', 'Third-party Order Integration'],
          },
          {
            label: 'Moderation & System',
            items: ['Circles', 'Analytics', 'Settings'],
          },
        ],
      },
    ],
  },

  /* Section 08 — User Flows */
  userFlows: {
    heading: 'User Flows',
    caption: 'Main user journeys and artwork availability states across User, Artist and Admin roles.',
    lifecycle: {
      heading: 'Artwork Lifecycle',
      explanation:
        'Because Fresh Art Club supports both rentals and purchases, artwork availability needs to remain consistent across users, artists and administrators.',
      states: [
        { name: 'Draft', detail: 'Saved by artist before review or publishing.' },
        { name: 'Published', detail: 'Live in Purchase & Discovery catalogue.' },
        { name: 'In Subscription', detail: 'Active in a user rental plan.' },
        { name: 'Purchased', detail: 'Sold outright; hidden from rentals.' },
        { name: 'Not Available', detail: 'Paused or removed from active stock.' },
      ],
    },
    edgeCasesHeading: 'Edge Cases',
    edgeCases: [
      {
        kind: 'payment-failed',
        title: 'Payment failed',
        note: 'Clear decline message without charging, with one-click Retry payment.',
      },
      {
        kind: 'approval-pending',
        title: 'Artist approval pending',
        note: 'Pending review banner and step tracker shown before publishing unlocks.',
      },
      {
        kind: 'artwork-unavailable',
        title: 'Artwork unavailable',
        note: 'Not Available badge disables checkout while suggesting similar works.',
      },
      {
        kind: 'empty-search',
        title: 'Empty search results',
        note: 'Shows active filter chips cleanly with a direct Reset filters option.',
      },
      {
        kind: 'subscription-change',
        title: 'Subscription changes',
        note: 'Interactive 1–3 artwork switcher for swaps and plan updates.',
      },
      {
        kind: 'delivery-updates',
        title: 'Delivery updates',
        note: 'Live courier milestones inside User Order History synced with Admin API.',
      },
    ],
  },

  /* Section 09 — Wireframing */
  wireframes: {
    heading: 'Wireframing',
    note: 'Greyscale wireframe layouts compared beside the final Figma screens.',
    items: [
      {
        id: 'wf-home',
        title: 'Homepage',
        type: 'home',
        preview: `${SHOWCASES_BASE}/home-editorial.webp`,
        full: `${SCREENS_BASE}/home-cream-full.webp`,
        decision: 'Introduce artwork discovery and the subscription model before showing detailed features.',
      },
      {
        id: 'wf-listing',
        title: 'Artwork Catalogue',
        type: 'listing',
        preview: `${SHOWCASES_BASE}/purchase-grid.webp`,
        full: `${SCREENS_BASE}/artwork-list.webp`,
        decision: 'Keep artwork images prominent while making search and filters accessible.',
      },
      {
        id: 'wf-detail',
        title: 'Artwork Detail Page',
        type: 'detail',
        preview: `${SHOWCASES_BASE}/artwork-detail-stage.webp`,
        full: `${SCREENS_BASE}/artwork-detail.webp`,
        decision: 'Group artwork information, pricing and purchase actions together.',
      },
      {
        id: 'wf-plans',
        title: 'Subscription Plans',
        type: 'plans',
        preview: `${SHOWCASES_BASE}/subscription-plans.webp`,
        full: `${SCREENS_BASE}/price-plan.webp`,
        decision: 'Use a consistent comparison layout and artwork quantity selector.',
      },
      {
        id: 'wf-artist',
        title: 'Artist Profile',
        type: 'artist',
        preview: `${SHOWCASES_BASE}/artist-profile.webp`,
        full: `${SCREENS_BASE}/artist-detail.webp`,
        decision: 'Balance artist information, portfolio series, followers and custom order actions.',
      },
      {
        id: 'wf-admin',
        title: 'Admin Dashboard',
        type: 'admin',
        preview: `${SHOWCASES_BASE}/admin-dashboard-clean.webp`,
        full: `${SCREENS_BASE}/admin-dashboard.webp`,
        decision: 'Keep sidebar navigation anchored while grouping summary metrics, orders and approvals clearly.',
      },
    ],
  },

  /* Section 10 — Colours & Typography */
  visualIdentity: {
    heading: 'Colours & Typography',
    paletteHeading: 'Colour Palette',
    typographyHeading: 'Typography Scale',
    direction:
      'Since artworks bring strong colours on their own, page backgrounds stay neutral using warm cream and white, paired with dark navy ink and coral accents from the Figma colour library.',
    swatches: [
      { name: "The Count's Black", hex: '#102030', role: 'Primary headings, navigation bar & main actions' },
      { name: 'Regal Blue', hex: '#203F58', role: 'Secondary header & dark active surfaces' },
      { name: 'BluePrint', hex: '#35637C', role: 'Accent banners & UI highlights' },
      { name: 'Melan Red', hex: '#F69268', role: 'Editorial accent & highlight tags' },
      { name: 'Flufball', hex: '#F9F7F6', role: 'Primary warm cream gallery background' },
      { name: 'Lime White', hex: '#E9E4DF', role: 'Cards, filter strips & subtle dividers' },
    ],
    fonts: [
      {
        family: 'Montserrat',
        label: 'Primary UI & Headings',
        weights: 'Regular 400 · SemiBold 600 · Bold 700',
        sample: 'Browse paintings for sale and visual search.',
        role: 'Defined in Figma Typography Styles from 60px hero headlines down to 12px captions, menus and buttons.',
      },
      {
        family: 'Georgia',
        label: 'Editorial Titles',
        weights: 'Regular 400 · Bold 700',
        sample: 'Live with art at your own pace.',
        role: 'Used on the cream storefront for gallery headlines and story sections.',
      },
      {
        family: 'Inter',
        label: 'Portal & Admin Tables',
        weights: 'Medium 500 · Bold 700',
        sample: 'Order #2489 · Published · 250 g/m² Paper',
        role: 'Used in account drawers, admin data tables, pagination and status badges.',
      },
    ],
  },

  /* Section 11 — Design System */
  designSystem: {
    heading: 'Design System',
    componentsHeading: 'UI Components',
    statesHeading: 'Component States',
    note: 'Real Figma components and status badges used across the storefront, rental plan switcher, artist portal and admin tables.',
    statuses: [
      { label: 'Published', tone: 'published' },
      { label: 'In Subscription', tone: 'subscription' },
      { label: 'Pending Approval', tone: 'pending' },
      { label: 'Purchased', tone: 'purchased' },
      { label: 'Not Available', tone: 'unavailable' },
      { label: 'Draft', tone: 'draft' },
    ],
  },

  /* Section 12 — Final UI Design */
  finalUI: {
    heading: 'Final UI Design',
    lead: 'Original screens across homepage, artwork discovery, visual search, details, checkout, subscriptions, artist spaces, Circles, blogs, admin and authentication.',
  },

  /* Section 13 — Interactive Prototype */
  prototype: {
    heading: 'Interactive Prototype',
    text: 'I connected the main user screens in Figma—from homepage discovery and Visual Search to artwork details and subscription plans—so the client and developers could test each transition.',
    url: 'https://www.figma.com/proto/wJ9rztO00EHFXWbOJrTDJE/Fresh-Art-Club-Design?node-id=2241-8905',
    adminUrl:
      'https://www.figma.com/design/IgTuxPHurIMzxbPLHLLnXl/Fresh-Art-admin?node-id=0-1',
    embedUrl:
      'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FwJ9rztO00EHFXWbOJrTDJE%2FFresh-Art-Club-Design%3Fnode-id%3D2241-8905',
    previewImage: '/images/projects/artwork-e-commerce-platform/hero-mockup.webp',
    fullImage: `${SCREENS_BASE}/home-cream-full.webp`,
  },

  /* Section 14 — Usability Testing & Accessibility */
  validation: {
    heading: 'Usability Testing & Accessibility',
    testingHeading: 'Proposed Usability Testing',
    accessibilityHeading: 'Accessibility',
    disclosure: 'Formal usability testing statistics were not completed in this handover; the items below list proposed testing areas alongside accessibility checks verified in design QA.',
    testingAreas: [
      'Confirming users immediately distinguish buying, making an offer and monthly subscriptions.',
      'Checking Visual Search filtering by colour, emotion, size and orientation without text keywords.',
      'Ensuring artwork status changes stay synchronised across artist dashboards and user views.',
      'Verifying admin order queues and third-party shipping updates remain readable on dense screens.',
    ],
    accessibilityNotes: [
      "Maintained high text contrast with The Count's Black (#102030) on Flufball (#F9F7F6) and white surfaces.",
      'Paired coloured status indicators with clear written labels rather than colour alone.',
      'Kept form labels visible outside fields with distinct focus and error outlines.',
      'Used readable 14–16px Montserrat body text and consistent clickable control sizes.',
    ],
  },

  /* Section 15 — Outcomes & Learnings */
  outcomes: {
    heading: 'Outcomes & Learnings',
    outcomesHeading: 'Design Outcomes',
    learningsHeading: 'Key Learnings',
    nextStepsHeading: 'Next Steps',
    reflection: [
      'During this project, I learned how important it is to settle business rules early when a single product serves buyers, independent creators and platform administrators.',
      'Organising Fresh Art Club into distinct User, Artist and Admin workspaces made it possible to support artwork sales, monthly rentals, community Circles and order syncing without cluttering individual pages.',
    ],
    learnings: [
      'Defining clear artwork availability states early avoids conflicts between rental subscriptions and outright sales.',
      'Visual filtering by colour, mood and wall scale fits how people actually choose art better than keyword search alone.',
      'Keeping component tokens and status labels consistent across Figma files reduces confusion during developer handoff.',
    ],
    nextSteps: [
      'Conduct moderated walkthroughs with users on mobile Visual Search and subscription plan selection.',
      'Verify final staging states for third-party courier tracking inside Order History.',
    ],
  },
};
