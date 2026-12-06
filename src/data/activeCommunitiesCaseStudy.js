/**
 * Active Communities Case Study Data — 15 Editorial Sections
 * Grounded directly in the verified Figma design system and screenshots
 * across Consumer Discovery, Provider Hub, Venue Hub and Admin Operations.
 */

const SCREENS_BASE = '/images/projects/civic-community-engagement-platform/screens';

export const ACTIVE_COMMUNITIES_STUDY = {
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
  slug: 'civic-community-engagement-platform',
  id: 'active-communities',
  title: 'Active Communities',
  subtitle: 'Hyper-local activity discovery, venue hire, and a four-portal ecosystem connecting UK neighbourhoods.',
  intro:
    'Active Communities is a multi-sided civic marketplace and partner platform by Digilynx where residents discover nearby fitness classes, clubs, and bookable spaces, while independent instructors, community venues, and platform admins manage listings, marketing kits, Open Data syncs, and AI-assisted content pipelines.',

  meta: [
    { label: 'Role', value: 'Product Designer' },
    { label: 'Project type', value: 'Multi-Sided Civic Platform & SaaS' },
    { label: 'Industry', value: 'Civic Tech, Community & Leisure' },
    { label: 'Platform', value: 'Responsive Web & Partner Portals' },
    { label: 'Scope', value: '90+ Desktop Screens & Modals' },
    { label: 'Design system', value: 'IBM Plex Sans · Teal & Amber' },
    { label: 'User roles', value: 'Resident, Provider, Venue & Admin' },
    { label: 'Tools Used', value: 'Figma, FigJam, Playwaze API, Open Data' },
  ],

  tools: [
    { name: 'Figma' },
    { name: 'FigJam' },
    { name: 'Notion' },
    { name: 'Microsoft Teams' },
    { name: 'Adobe Photoshop' },
  ],

  links: {
    prototype:
      'https://www.figma.com/proto/9xqemBMObUymVXpNQ5YRKG/Active-communities?node-id=0-1&starting-point-node-id=1%3A10875',
  },

  heroImage: '/images/projects/civic-community-engagement-platform/hero-mockup.webp',
  heroFullImage: `${SCREENS_BASE}/local-directory.webp`,
  heroCaption: 'Active Communities consumer discovery portal and admin telemetry console — open full screen to inspect.',
  heroBgTone: 'grey',

  /* Section 02 — My Role & Responsibilities */
  overview: {
    heading: 'My Role & Responsibilities',
    stats: [
      { value: '90+', label: 'Designed Screens' },
      { value: '04', label: 'Connected Portals' },
      { value: '06', label: 'Interest Verticals' },
    ],
    narrative: [
      'Local leisure discovery breaks down when class timetables live inside scattered Facebook groups, PDF flyers, or legacy council pages. My responsibility was designing the end-to-end UX across the public town directories, Provider Control Room, Venue Hub, and Admin & AI Operations Console.',
      'Working directly from product briefs and technical constraints around Playwaze live timetables, Open Data exports, and LLM page generation, I unified four separate user journeys inside one clean, approachable IBM Plex Sans design language.',
    ],
    myRoleHeading: 'Responsibilities',
    responsibilities: [
      'Architecting 4-portal product ecosystems.',
      'Designing town & postcode disambiguation.',
      'Structuring 6-category activity discovery.',
      'Designing Venue-to-Provider viral invites.',
      'Building Pro Marketing Kits & embed widgets.',
      'Mapping Admin moderation & taxonomy queues.',
      'Designing AI token & prompt version governance.',
      'Handling empty, disambiguation & safety states.',
      'Maintaining shared Figma component libraries.',
    ],
  },

  /* Section 03 — Business Objectives */
  ecosystem: {
    heading: 'Business Objectives',
    intro:
      'Active Communities succeeds only when residents find live sessions effortlessly AND local instructors and venues have clear incentives to keep schedules accurate without paywalls blocking basic visibility.',
    objectivesHeading: 'Core Objectives',
    ecosystemHeading: 'Product Ecosystem',
    objectives: [
      'Route residents from a single postcode search into curated town hubs and live schedules.',
      'Keep core community visibility always free while offering Pro Marketing & Embed toolkits.',
      'Turn venues into distribution partners via one-click hirer invitations and free Pro trials.',
      'Expose Playwaze live timetables lazily on activity pages so SEO landing pages load fast.',
      'Equip admins with automated Open Data sync monitors, moderation flags, and AI budget caps.',
    ],
    roles: [
      {
        title: 'Resident (Public Search)',
        summary: 'Searches by activity or postcode, explores town directories, filters by age group, and views live timetables or hires local venues.',
      },
      {
        title: 'Activity Provider',
        summary: 'Tracks Profile Health (75%), expands Service Area Reach to neighbouring towns, and downloads print posters, QR codes, and website widgets.',
      },
      {
        title: 'Venue & Admin Ops',
        summary: 'Venues invite space-hirers to build live digital noticeboards; Admins moderate reports, manage taxonomy pages, and govern AI token budgets.',
      },
    ],
    sharedOperations: [
      'Postcode Routing',
      'Live Timetables',
      'Venue Referral Loop',
      'AI Prompt Governance',
      'Open Data Sync',
    ],
  },

  /* Section 04 — Problem Statement & Challenges */
  challenges: {
    heading: 'Problem Statement & Challenges',
    mainProblem:
      'Bridging hyper-local residents, non-technical fitness instructors, volunteer-run village halls, and AI-assisted taxonomy managers without creating an overwhelming multi-sided interface.',
    items: [
      {
        num: '01',
        title: 'Dual-Intent Search Confusion',
        detail:
          'Visitors arrive with two distinct goals: joining a local class ("Find Activities") or booking a hall/studio ("Hire a Venue"). Both had to share one unmistakable hero search bar.',
      },
      {
        num: '02',
        title: 'Duplicate Town Names & Missing Pages',
        detail:
          'UK place names repeat across counties and niche activities like "Walking Netball" or "Chair Yoga" lacked public landing pages when providers first registered.',
      },
      {
        num: '03',
        title: 'Cold-Start Venue & Hirer Supply',
        detail:
          'A community centre noticeboard feels empty if none of its regular space-hirers claim profiles. Venues needed built-in invitation templates with zero setup friction.',
      },
      {
        num: '04',
        title: 'Non-Technical Provider Marketing',
        detail:
          'Independent yoga teachers and football coaches rarely know SEO or HTML—requiring turnkey A4 PDF posters, QR codes, Google Maps kits, and copy-paste iframe widgets.',
      },
      {
        num: '05',
        title: 'Digital vs Physical Safety Clarity',
        detail:
          'As a directory linking out to local clubs and venues, the platform needed explicit trust boundaries separating digital platform safety from physical safeguarding by providers.',
      },
    ],
  },

  /* Section 05 — UX Research */
  research: {
    heading: 'UX Research',
    approachHeading: 'Research Approach',
    needsHeading: 'User Needs',
    approach:
      'Requirements were shaped through iterative product design briefs covering town directory SEO performance, Playwaze schedule embeds, venue onboarding pilots, and internal AI cost controls across dynamic page generation.',
    needs: [
      {
        role: 'Residents',
        detail: 'Want instant postcode or keyword matching ("Yoga", "DE24", "Kids Clubs"), age filters, and List/Map toggles without forced sign-up.',
      },
      {
        role: 'Providers & Venues',
        detail: 'Need clear completion progress, neighbouring town visibility rules, and print/digital promotional assets ready in two clicks.',
      },
      {
        role: 'Platform Admins',
        detail: 'Need high-priority moderation triage, third-party API health lights (Playwaze, Google Maps, Stripe, Mailgun), and GPT-4o cost alerts.',
      },
    ],
    mappingHeading: 'User Problems → Design Solutions',
    mapping: [
      { need: 'Ambiguous town searches', decision: 'Location Disambiguation', detail: 'County-level selector & nearby area chips guide users cleanly.' },
      { need: 'Heavy third-party timetable scripts', decision: 'On-Demand Timetable Loader', detail: 'Fast static activity guides with an explicit View Live Timetable action.' },
      { need: 'Empty venue schedules on launch', decision: 'Hirer Invite Referral Loop', detail: 'Venues send 6-month Free Pro invites via WhatsApp, Email, or link.' },
      { need: 'Providers unsure how to grow reach', decision: 'Profile Health & Tips Bar', detail: 'Checklist driving service area setup up to 5 neighbouring towns.' },
      { need: 'Runaway LLM page-generation costs', decision: 'AI Control Centre', detail: 'Token usage graphs, model split (GPT-4o / mini), and 80% budget alerts.' },
      { need: 'Unmapped niche classes', decision: 'Missing Activity Queue', detail: 'Admin widget flagging demand counts (e.g. Walking Netball: 7 providers).' },
    ],
    disclosure: 'Note: Insights derive from documented product briefs and iterative stakeholder design reviews.',
  },

  /* Section 06 — User Personas */
  personas: {
    heading: 'User Personas',
    note: 'Core user archetypes spanning local residents, independent activity providers, and venue coordinators.',
    list: [
      {
        kind: 'user',
        name: 'Claire Bennett',
        age: '37',
        role: 'Resident · Local Parent',
        city: 'Alvaston, Derby',
        goal: 'Find weekend kids clubs, Zumba classes, or accessible community halls near DE24 in seconds.',
        pain: 'Outdated PDFs on council websites and having to check ten separate social groups for times.',
      },
      {
        kind: 'artist',
        name: 'Andrew Miller',
        age: '44',
        role: 'Provider · Yoga & PT',
        city: 'Mickleover & Littleover',
        goal: 'Appear across five neighbouring towns, embed bookings on his own site, and print studio QR posters.',
        pain: 'Complicated ad dashboards and repeating class descriptions across Google Maps and directories.',
      },
      {
        kind: 'admin',
        name: 'Thomas Anree',
        age: '35',
        role: 'Venue & Operations Lead',
        city: 'East Midlands',
        goal: 'Connect all space-hirers to one live venue noticeboard while auditing flags, Open Data syncs, and AI spend.',
        pain: 'Disjointed moderation queues and lack of visibility when third-party integrations dip.',
      },
    ],
  },

  /* Section 07 — Information Architecture */
  informationArchitecture: {
    heading: 'Information Architecture',
    rootLabel: 'Active Communities Ecosystem',
    caption: 'Complete multi-portal sitemap spanning Consumer Discovery, Partner Hubs, and Admin & AI Governance.',
    workspaces: [
      {
        role: 'Consumer Web App',
        groups: [
          {
            label: 'Search & Town Discovery',
            items: ['Homepage Dual Search', 'Location Disambiguation', 'Local Town Directory', 'All Venues List / Map'],
          },
          {
            label: 'Activities & Profiles',
            items: ['Streamline Category Hub', 'Dynamic Activity Type Page', 'Enhanced & Free Venues', 'Enhanced Provider Profile'],
          },
          {
            label: 'Trust & Support',
            items: ['Digital vs Physical Safety', 'About Us & Learn More', 'Help & Support', 'No Results / Error Recovery'],
          },
        ],
      },
      {
        role: 'Provider & Venue Hubs',
        groups: [
          {
            label: 'Provider Control Room',
            items: ['Overview & Profile Health', 'Service Area Reach (1+4 Towns)', 'My Activities Manager', 'Onboarding Steps 1–3'],
          },
          {
            label: 'Growth & Venue Referral',
            items: ['Venue Visibility Progress (0/5)', 'Invite Hirers (WhatsApp / Email)', 'Marketing Assets & Posters', 'Website Iframe Widget'],
          },
        ],
      },
      {
        role: 'Admin & AI Operations',
        groups: [
          {
            label: 'Moderation & Directory',
            items: ['Admin Overview & Status', 'Providers & Venue Listings', 'Community Flags Moderation', 'Missing Activity Queue'],
          },
          {
            label: 'AI & Open Data Pipeline',
            items: ['AI Resource Monitor ($ Budget)', 'Prompt Registry & Versioning', 'Taxonomy Bulk Manager', 'Open Data Impact Analytics'],
          },
        ],
      },
    ],
  },

  /* Section 08 — User Flows */
  userFlows: {
    heading: 'User Flows',
    caption: 'Connected journeys from local postcode discovery to venue-driven provider invitations and admin governance.',
    boards: [
      {
        id: 'resident',
        roleKey: 'user',
        tab: 'Resident Search Flow',
        title: '1. Resident Flow — Intent Switch, Disambiguation & Live Timetable',
        actor: 'Local Resident',
        accent: '#085568',
        canvasH: 326,
        rowY: { r1: 54, r2: 176, r3: 274 },
        nodes: [
          { id: 'n1', col: 1, row: 'r1', kind: 'start', title: 'Homepage Search' },
          { id: 'n2', col: 2, row: 'r1', kind: 'decision', title: 'Activities or Venue?' },
          { id: 'n3', col: 3, row: 'r1', kind: 'decision', title: 'Exact Town Match?' },
          { id: 'n4', col: 4, row: 'r1', kind: 'screen', title: 'Town Directory' },
          { id: 'n5', col: 5, row: 'r1', kind: 'screen', title: 'Streamline Hub' },
          // Row 2
          { id: 'n3b', col: 1, row: 'r2', kind: 'system', title: 'Location Picker' },
          { id: 'n6', col: 2, row: 'r2', kind: 'screen', title: 'Activity Type Page' },
          { id: 'n7', col: 3, row: 'r2', kind: 'screen', title: 'Load Live Timetable' },
          { id: 'n8', col: 4, row: 'r2', kind: 'screen', title: 'Venue / Provider Page' },
          { id: 'n9', col: 5, row: 'r2', kind: 'end', title: 'Book or Enquire' },
          // Row 3
          { id: 'n7b', col: 3, row: 'r3', kind: 'system', title: 'Explore Nearby' },
          { id: 'n7c', col: 4, row: 'r3', kind: 'screen', title: 'Report Empty Page' },
        ],
        edges: [
          { from: 'n1', to: 'n2', type: 'straight' },
          { from: 'n2', to: 'n3', type: 'straight', label: 'Search' },
          { from: 'n3', to: 'n4', type: 'straight', label: 'Unique' },
          { from: 'n4', to: 'n5', type: 'straight' },
          { from: 'n3', to: 'n3b', type: 'wrapToRow2', channelY: 112, offsetX: 0, label: 'Ambiguous', dashed: true },
          { from: 'n5', to: 'n6', type: 'wrapToRow2', channelY: 126, offsetX: 0 },
          { from: 'n6', to: 'n7', type: 'straight' },
          { from: 'n7', to: 'n8', type: 'straight' },
          { from: 'n8', to: 'n9', type: 'straight' },
          { from: 'n7', to: 'n7b', type: 'dropStraight', label: '0 results', dashed: true },
          { from: 'n7b', to: 'n7c', type: 'straight' },
        ],
      },
      {
        id: 'venue-provider',
        roleKey: 'artist',
        tab: 'Venue & Provider Flow',
        title: '2. Partner Growth Flow — Venue Noticeboard Flywheel & Pro Marketing Toolkit',
        actor: 'Venue & Provider',
        accent: '#F8AB37',
        canvasH: 256,
        rowY: { r1: 54, r2: 184 },
        nodes: [
          { id: 'vp1', col: 1, row: 'r1', kind: 'start', title: 'Venue Dashboard' },
          { id: 'vp2', col: 2, row: 'r1', kind: 'screen', title: 'Invite Hirers (0/5)' },
          { id: 'vp3', col: 3, row: 'r1', kind: 'system', title: '6-Mo Pro Link Sent' },
          { id: 'vp4', col: 4, row: 'r1', kind: 'screen', title: 'Provider Control' },
          { id: 'vp5', col: 5, row: 'r1', kind: 'screen', title: 'Profile Health 75%' },
          // Row 2
          { id: 'vp6', col: 1, row: 'r2', kind: 'screen', title: 'Set 5 Service Areas' },
          { id: 'vp7', col: 2, row: 'r2', kind: 'screen', title: 'Marketing Assets' },
          { id: 'vp8', col: 3, row: 'r2', kind: 'screen', title: 'Website Widget' },
          { id: 'vp9', col: 4, row: 'r2', kind: 'system', title: 'Google Maps Kit' },
          { id: 'vp10', col: 5, row: 'r2', kind: 'end', title: 'Broadcast Everywhere' },
        ],
        edges: [
          { from: 'vp1', to: 'vp2', type: 'straight' },
          { from: 'vp2', to: 'vp3', type: 'straight' },
          { from: 'vp3', to: 'vp4', type: 'straight' },
          { from: 'vp4', to: 'vp5', type: 'straight' },
          { from: 'vp5', to: 'vp6', type: 'wrapToRow2', channelY: 120, offsetX: 0 },
          { from: 'vp6', to: 'vp7', type: 'straight' },
          { from: 'vp7', to: 'vp8', type: 'straight' },
          { from: 'vp8', to: 'vp9', type: 'straight' },
          { from: 'vp9', to: 'vp10', type: 'straight' },
        ],
      },
      {
        id: 'admin',
        roleKey: 'admin',
        tab: 'Admin & AI Flow',
        title: '3. Admin Operations Flow — Flag Triage, Missing Taxonomy & AI Resource Control',
        actor: 'Admin Console',
        accent: '#22C55E',
        canvasH: 256,
        rowY: { r1: 54, r2: 184 },
        nodes: [
          { id: 'ad1', col: 1, row: 'r1', kind: 'start', title: 'Admin Dashboard' },
          { id: 'ad2', col: 2, row: 'r1', kind: 'screen', title: 'Approvals & Claims' },
          { id: 'ad3', col: 3, row: 'r1', kind: 'decision', title: 'Missing Activity?' },
          { id: 'ad4', col: 4, row: 'r1', kind: 'screen', title: 'Prompt Registry' },
          { id: 'ad5', col: 5, row: 'r1', kind: 'screen', title: 'AI Resource Monitor' },
          // Row 2
          { id: 'ad3b', col: 1, row: 'r2', kind: 'system', title: 'Community Flags' },
          { id: 'ad6', col: 2, row: 'r2', kind: 'screen', title: 'Resolve Activity Page' },
          { id: 'ad7', col: 3, row: 'r2', kind: 'screen', title: 'Bulk Taxonomy CSV' },
          { id: 'ad8', col: 4, row: 'r2', kind: 'system', title: 'System Status Sync' },
          { id: 'ad9', col: 5, row: 'r2', kind: 'end', title: 'Open Data Export' },
        ],
        edges: [
          { from: 'ad1', to: 'ad2', type: 'straight' },
          { from: 'ad2', to: 'ad3', type: 'straight' },
          { from: 'ad3', to: 'ad4', type: 'straight', label: 'Generate draft' },
          { from: 'ad4', to: 'ad5', type: 'straight' },
          { from: 'ad2', to: 'ad3b', type: 'wrapToRow2', channelY: 112, offsetX: 0, label: 'High Priority', dashed: true },
          { from: 'ad5', to: 'ad6', type: 'wrapToRow2', channelY: 126, offsetX: 0 },
          { from: 'ad6', to: 'ad7', type: 'straight' },
          { from: 'ad7', to: 'ad8', type: 'straight' },
          { from: 'ad8', to: 'ad9', type: 'straight' },
        ],
      },
    ],
    lifecycle: {
      heading: 'Venue & Activity Visibility States',
      explanation:
        'Each venue and provider progresses from an unclaimed or free baseline listing into a connected community noticeboard powered by live hirer schedules and verified safety flags.',
      states: [
        { name: 'Unclaimed Seed', detail: 'Indexed via Open Data.' },
        { name: 'Standard Free', detail: 'Always free public page.' },
        { name: 'Hirers Connected (3+)', detail: 'Live timetable populated.' },
        { name: 'Enhanced Pro', detail: 'Poster, QR & Widget unlocked.' },
        { name: 'Flagged Review', detail: 'Admin moderation hold.' },
      ],
    },
    edgeCasesHeading: 'Edge Cases & Trust Boundaries',
    edgeCases: [
      {
        title: 'Location Disambiguation',
        note: 'Resolves duplicate UK town names with clear county tags and nearby distance chips.',
        image: `${SCREENS_BASE}/location-disambiguation.webp`,
      },
      {
        title: 'Digital vs Physical Safety',
        note: 'Separates digital platform safeguards from physical club/instructor safeguarding.',
        image: `${SCREENS_BASE}/safety-framework.webp`,
      },
      {
        title: 'Community Report Moderation',
        note: 'High-priority flag inspection view for resolving inaccurate listings or safety concerns.',
        image: `${SCREENS_BASE}/community-reports.webp`,
      },
      {
        title: 'AI Budget & Prompt Safety',
        note: 'Tracks monthly token caps ($847 / $3,000) and prompt versions before publishing drafts.',
        image: `${SCREENS_BASE}/prompt-registry.webp`,
      },
    ],
  },

  /* Section 09 — Wireframing */
  wireframes: {
    heading: 'Wireframing',
    note: 'Greyscale spatial hierarchy compared beside the shipped Active Communities screens.',
    items: [
      {
        id: 'wf-home',
        title: 'Dual-Intent Search Hero',
        type: 'home',
        preview: `${SCREENS_BASE}/homepage.webp`,
        full: `${SCREENS_BASE}/homepage.webp`,
        decision: 'Centred the Find Activities / Hire a Venue pill toggle directly above one uncluttered postcode input bar.',
      },
      {
        id: 'wf-directory',
        title: 'Town Directory & Categories',
        type: 'listing',
        preview: `${SCREENS_BASE}/local-directory.webp`,
        full: `${SCREENS_BASE}/local-directory.webp`,
        decision: 'Grouped 6 soft-tinted interest tiles above Featured Venues, Featured Providers, Local Updates, and All Venues List/Map.',
      },
      {
        id: 'wf-provider',
        title: 'Provider Control Room',
        type: 'artist',
        preview: `${SCREENS_BASE}/provider-dashboard.webp`,
        full: `${SCREENS_BASE}/provider-dashboard.webp`,
        decision: 'Surfaced Profile Health (75%), Service Area Reach (4+ towns), and one-click Poster/QR Quick Actions.',
      },
      {
        id: 'wf-admin',
        title: 'Admin & Open Data Analytics',
        type: 'admin',
        preview: `${SCREENS_BASE}/admin-dashboard.webp`,
        full: `${SCREENS_BASE}/admin-dashboard.webp`,
        decision: 'Paired queue KPI cards (Submissions, Claims, Flags) with third-party System Status and Missing Activity gaps.',
      },
    ],
  },

  /* Section 10 — Colours & Typography */
  visualIdentity: {
    heading: 'Colours & Typography',
    paletteHeading: 'Colour Palette',
    typographyHeading: 'Typography Scale',
    direction:
      'Built around civic warmth and high accessibility: trustworthy Deep Teal anchors the navigation and partner sidebars, Active Orange highlights key search and invite calls-to-action, and pale Ice Slate keeps content dense pages calm and readable.',
    swatches: [
      { name: 'Deep Teal', hex: '#085568', role: 'Primary brand chrome, sidebars & active states' },
      { name: 'Active Orange', hex: '#F8AB37', role: 'Search CTA, Pro badges & venue invite actions' },
      { name: 'Charcoal Ink', hex: '#212B36', role: 'Primary headings & high-legibility labels' },
      { name: 'Ice Slate', hex: '#EFF4FB', role: 'Soft atmospheric page surfaces & hover fills' },
      { name: 'Muted Slate', hex: '#64748B', role: 'Secondary descriptions, breadcrumbs & metadata' },
      { name: 'Hairline Stroke', hex: '#E2E8F0', role: 'Card borders, table rules & widget frames' },
    ],
    fonts: [
      {
        family: 'IBM Plex Sans',
        label: 'Primary UI, Headings & Dashboards',
        weights: 'Regular 400 · Medium 500 · SemiBold 600',
        fontStack: 'var(--mn-font), "IBM Plex Sans", sans-serif',
        sample: 'Find local activities · 15,847 Venues Exported · 75% Profile Health',
        role: 'Selected for crisp small-size legibility in directories, timetable modals, AI cost charts, and admin tables.',
      },
    ],
  },

  /* Section 11 — Design System */
  designSystem: {
    theme: 'active',
    heading: 'Design System',
    componentsHeading: 'UI Components',
    statesHeading: 'Search Toggle & Plan States',
    note: 'Reusable Figma tokens spanning dual-intent toggles, category tiles, plan badges, Profile Health meters, and admin status indicators.',
    statuses: [
      { label: 'Active', tone: 'published' },
      { label: 'Enhanced Plan', tone: 'pending' },
      { label: 'Standard Plan', tone: 'subscription' },
      { label: 'High Priority', tone: 'unavailable' },
      { label: 'Draft', tone: 'draft' },
    ],
  },

  /* Section 12 — Final UI Design */
  finalUI: {
    heading: 'Final UI Design',
    lead: 'High-resolution screens exported directly from Figma across the Consumer Directory, Provider Control Room, Venue Hub, and Admin & AI Operations Console.',
    screens: [
      { span: 6, tall: true, src: `${SCREENS_BASE}/local-directory.webp`, title: 'Local Town Directory', subtitle: 'What’s On in Alvaston — 6 interest hubs, Featured Venues & Providers, and List/Map view.', tone: 'grey' },
      { span: 6, tall: true, src: `${SCREENS_BASE}/venue-dashboard.webp`, title: 'Venue Hub Dashboard', subtitle: '0/5 Providers Connected meter, 6-month Free Pro referral templates, and Discovery Map.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/homepage.webp`, title: 'Homepage Dual Search', subtitle: 'Find Activities / Hire a Venue switcher with postcode lookup.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/streamline-hub.webp`, title: 'Interest Category Hub', subtitle: 'Health & Fitness directory grouped by sub-disciplines and age pills.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/activity-type.webp`, title: 'Dynamic Activity Page', subtitle: 'Zumba in Alvaston — benefit summary, video preview, and on-demand timetable.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/enhanced-venue.webp`, title: 'Enhanced Venue Profile', subtitle: 'Riverside Leisure Centre — facilities bar, tabbed spaces, and Live Timetable.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/enhanced-provider.webp`, title: 'Enhanced Provider Profile', subtitle: 'Public instructor storefront with credentials, gallery, and direct booking links.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/provider-dashboard.webp`, title: 'Provider Control Room', subtitle: '75% Profile Health dial, Service Area Reach grid, and QR/Poster quick actions.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/marketing-toolkit.webp`, title: 'Marketing Assets Toolkit', subtitle: 'A4 PDF poster generator, QR download, digital badge, and Google Maps SEO kit.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/website-widget.webp`, title: 'Website Widget Embed', subtitle: 'Live responsive iframe preview and one-click HTML embed code generator.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/admin-dashboard.webp`, title: 'Admin Governance Dashboard', subtitle: 'Submission queues, Playwaze/Stripe system status lights, and Missing Activity alerts.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/admin-analytics.webp`, title: 'Open Data & Impact Analytics', subtitle: '15,847 exported venues, 2.84M page views, and account tier distribution.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/automation-health.webp`, title: 'AI Resource Monitor', subtitle: 'GPT-4o / mini token usage curves, per-job cost, and $3,000 monthly budget cap.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/prompt-registry.webp`, title: 'AI Prompt Registry', subtitle: 'Versioned prompt governance tracking generated local guides before publication.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/checkout.webp`, title: 'Future Pay Upgrade Checkout', subtitle: 'Simple Enhanced Plan subscription upgrade for providers and host venues.', tone: 'grey' },
    ],
  },

  /* Section 13 — Interactive Prototype */
  prototype: {
    heading: 'Interactive Prototype',
    text: 'Click-through Figma prototype linking resident postcode searches, town directories, activity timetables, provider dashboards, venue onboarding, and admin operations.',
    url: 'https://www.figma.com/proto/9xqemBMObUymVXpNQ5YRKG/Active-communities?node-id=0-1&starting-point-node-id=1%3A10875',
    primaryCta: 'View Figma Prototype',
    previewImage: '/images/projects/civic-community-engagement-platform/hero-mockup.webp',
    fullImage: `${SCREENS_BASE}/local-directory.webp`,
    previewAlt: 'Active Communities interactive Figma prototype preview',
    bgTone: 'grey',
  },

  /* Section 14 — Usability Testing & Accessibility */
  validation: {
    heading: 'Usability Testing & Accessibility',
    testingHeading: 'Proposed Usability Testing',
    accessibilityHeading: 'Accessibility',
    disclosure: 'Formal external lab testing was not conducted independently; flows, copy clarity, and mobile breakpoints were reviewed with stakeholders across iterative Figma sprints.',
    testingAreas: [
      'Testing whether residents immediately switch between Find Activities and Hire a Venue on the hero search.',
      'Validating Location Disambiguation clarity when multiple UK postcodes share town names.',
      'Observing non-technical instructors generating PDF posters and copying HTML embed snippets.',
      'Checking admin triage speed across Missing Activity Pages and high-priority moderation flags.',
    ],
    accessibilityNotes: [
      'High-contrast Charcoal Ink (#212B36) and Deep Teal (#085568) pairings calibrated for WCAG AA legibility.',
      'All colour-coded indicators (Green/Amber/Red API lights, plan pills) pair colour with explicit text status badges.',
      'IBM Plex Sans selected across dashboards for crisp tabular numerals in budget caps and Open Data counters.',
      'Dedicated Digital vs Physical Safety page clarifies safeguarding responsibilities without fine-print ambiguity.',
    ],
  },

  /* Section 15 — Outcomes & Learnings */
  outcomes: {
    heading: 'Outcomes & Learnings',
    outcomesHeading: 'Design Outcomes',
    learningsHeading: 'Key Learnings',
    nextStepsHeading: 'Next Steps',
    reflection: [
      'Designing a four-portal civic platform taught me that supply growth and consumer trust have to be built into the interface itself—turning Venue noticeboards into viral hirer-invitation channels while guaranteeing basic community listings stay free forever.',
      'Integrating an AI Control Centre directly inside the admin console also showed how modern SaaS designers must treat token budgets, prompt versioning, and gap detection as first-class operational UX rather than hidden backend scripts.',
    ],
    learnings: [
      'Deferred heavy third-party timetable embeds behind explicit action triggers keep public SEO pages fast and responsive.',
      'Turnkey marketing downloads (A4 PDF posters, QR codes, Google Maps snippets) give local providers immediate real-world value.',
      'Clear safety-boundary UX reduces legal ambiguity for community marketplaces connecting independent clubs with residents.',
    ],
    nextSteps: [
      'Run moderated task usability sessions with UK leisure centre coordinators on the 5-step Venue onboarding flow.',
      'Validate responsive mobile booking and map exploration with local parent cohorts in Derby and Nottingham.',
    ],
  },
};
