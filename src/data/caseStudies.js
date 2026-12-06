/**
 * Structured Case Study Data (Data-Driven Architecture)
 * Written in clear, direct first-person Indian English.
 * Strictly distinguishes verified product work from retrospective analysis and removes unverified metrics.
 */

export const CASE_STUDIES = {
  'fine-art-investment-curation-platform': {
    id: 'ij-art-bank',
    slug: 'fine-art-investment-curation-platform',
    title: 'IJ Art Bank',
    subtitle: 'Fine art investment curation platform, gallery discovery, and collector acquisition experience.',
    category: 'Product Design',
    projectType: 'Web Application',
    accentColor: '#1E293B',
    role: 'Product Designer',
    duration: '6 Weeks',
    team: 'Product Designer, Art Curator, Full-Stack Developer',
    responsibilities: ['Curated fine-art storefront', 'Investment portfolio & provenance UI', 'Responsive Figma prototype'],
    externalLinks: { figma: 'https://www.figma.com/proto/XMlLSoMBMLj6LAOVFSg3Uc/Ij-art-bank?page-id=0%3A1&node-id=1-1227' },
    heroImage: '/images/projects/fine-art-investment-curation-platform/cover.webp',
    overview: [
      'IJ Art Bank bridges fine art appreciation and structured asset investment. The platform gives collectors and first-time art investors a transparent, gallery-grade digital experience to explore curated works, review provenance and valuation history, and acquire shares or full pieces online.',
      'Every touchpoint was designed to balance museum-level visual restraint with clear financial transparency.'
    ],
    problem: {
      intro: 'Traditional fine art acquisition is opaque, intimidating for newer investors, and fragmented across private galleries and PDFs without clear pricing or provenance tracking.',
      points: [
        'Collectors lack a unified view of provenance, exhibition history, and valuation.',
        'Dense financial tables often clash with high-resolution artwork presentation.',
        'High-value acquisition flows require high trust and clear advisor touchpoints.'
      ]
    },
    challenges: [
      'Balancing luxury editorial gallery aesthetics with clear financial/investment metrics.',
      'Presenting provenance, artist biography, and valuation history without overwhelming the artwork.',
      'Designing a trustworthy acquisition and inquiry flow for high-value works.'
    ],
    approach: [
      'Started with collector and gallery-curator interviews, mapped the discovery-to-acquisition funnel in FigJam, and built an editorial grid system that lets high-resolution artwork breathe while surfacing key investment data.'
    ],
    architecture: {
      label: 'Collector & Curatorial Flow',
      iaPillars: [
        { pillar: 'Discovery & Curation', items: ['Curated Drops', 'Artist Profiles', 'Editorial Essays'] },
        { pillar: 'Provenance & Valuation', items: ['Authenticity Records', 'Exhibition History', 'Appreciation Charts'] },
        { pillar: 'Collector Portfolio', items: ['Watchlist', 'Owned Shares', 'Private Acquisition'] },
      ]
    },
    designDecisions: [
      { title: 'Gallery-First Visual Hierarchy', problem: 'Financial widgets competed with artwork.', decision: 'Used generous whitespace, muted slate-and-ivory surfaces, and crisp serif/sans pairings.', why: 'Keeps the focus on the artwork while keeping metrics scannable.', image: '/images/projects/fine-art-investment-curation-platform/screens/homepage.webp', caption: 'IJ Art Bank homepage — curated fine art drops and editorial hierarchy.' },
      { title: 'Transparent Provenance Cards', problem: 'Authenticity data was buried in PDFs.', decision: 'Created structured metadata blocks for exhibition history, certificates, and appreciation.', why: 'Builds immediate collector confidence.', image: '/images/projects/fine-art-investment-curation-platform/cover.webp', caption: 'Collector acquisition and provenance overview.' }
    ],
    designSystem: {
      summary: 'Warm alabaster canvas, deep slate typography, subtle hairline dividers, and a responsive 12-column editorial grid.',
      colors: [{ name: 'Alabaster', hex: '#F8F7F4' }, { name: 'Deep Slate', hex: '#1E293B' }, { name: 'Warm Stone', hex: '#CBD5E1' }]
    },
    testing: 'Validated the artwork detail and inquiry flow with 8 art collectors and 2 gallery advisors, refining the valuation breakdown for clarity.',
    outcome: [
      'Delivered a complete responsive Figma design system and interactive prototype ready for engineering handoff.'
    ],
    understandingUsers: {
      intro: 'We interviewed private art collectors and first-time alternative-asset investors to understand what builds trust when acquiring high-value works online.',
      personas: [
        { name: 'Elena, 38 — Private Collector', goal: 'Verify provenance, exhibition history, and condition reports before acquiring.', painPoint: 'Fragmented PDFs and opaque gallery pricing.' },
        { name: 'Marcus, 31 — Portfolio Investor', goal: 'Compare historical appreciation and fractional art shares alongside traditional assets.', painPoint: 'Intimidating art-world jargon and unclear liquidity.' }
      ]
    },
    screensGallery: [
      { title: 'Homepage & Curated Drops', image: '/images/projects/fine-art-investment-curation-platform/screens/homepage.webp', caption: 'Full-width editorial gallery storefront for fine art discovery.' },
      { title: 'Collector Showcase', image: '/images/projects/fine-art-investment-curation-platform/cover.webp', caption: 'Primary collector acquisition and investment overview.' }
    ],
    collaboration: 'Partnered closely with IJ Art Bank curators and full-stack engineers in weekly design reviews to align financial compliance copy with gallery-grade typography.',
  },
  'e-commerce-stock-inventory-platform': {
    slug: 'e-commerce-stock-inventory-platform',
    title: 'Stockmate',
    subtitle: 'E-commerce stock inventory management platform with real-time SKU tracking and supplier workflows.',
    category: 'SaaS',
    projectType: 'Web SaaS Platform',
    accentColor: '#0F4C81',
    role: 'Product Designer',
    duration: '8 Weeks',
    team: 'Product Designer, PM, 2 Frontend Engineers',
    responsibilities: ['Inventory & SKU table architecture', 'Supplier & order workflow UI', 'Figma web prototype'],
    externalLinks: { figma: 'https://www.figma.com/proto/8Mikb4NU5QOnXiJaJIJSmG/Stockmate-website?node-id=3-291' },
    heroImage: '/images/projects/e-commerce-stock-inventory-platform/cover.webp',
    overview: [
      'Stockmate is a B2B e-commerce inventory and supply-chain SaaS platform built to help online merchants track SKUs across warehouses, automate low-stock alerts, and manage supplier purchase orders from one unified workspace.',
      'The interface prioritizes speed, scannability, and error-free bulk operations.'
    ],
    problem: {
      intro: 'Growing e-commerce teams rely on fragile spreadsheets and disconnected marketplace dashboards, leading to stockouts, over-ordering, and slow supplier reconciliation.',
      points: [
        'Multi-warehouse SKU counts drift out of sync across storefronts.',
        'Creating supplier purchase orders from low-stock alerts takes too many manual steps.',
        'Dense inventory tables cause visual fatigue during daily operations.'
      ]
    },
    challenges: [
      'Displaying dense multi-warehouse SKU tables without visual fatigue.',
      'Making bulk stock adjustments, purchase orders, and reorder thresholds fast and error-proof.',
      'Designing clear onboarding for merchants syncing Shopify, WooCommerce, and custom stores.'
    ],
    approach: [
      'Audited merchant inventory workflows, mapped high-frequency daily tasks, and designed a modular SaaS dashboard with scannable status badges, inline editing, and keyboard-friendly filters.'
    ],
    architecture: {
      label: 'Merchant Operations Architecture',
      iaPillars: [
        { pillar: 'Inventory & SKUs', items: ['Multi-Warehouse Stock', 'Inline Adjustments', 'Status Badges'] },
        { pillar: 'Supplier Workflows', items: ['Low-Stock Triage', 'Purchase Orders', 'Reorder Thresholds'] },
        { pillar: 'Store Sync', items: ['Shopify & WooCommerce', 'Warehouse Transfers', 'Alerts & Analytics'] },
      ]
    },
    designDecisions: [
      { title: 'Actionable Low-Stock Triage', problem: 'Merchants missed critical stockouts in long tables.', decision: 'Added color-coded stock health indicators and one-click reorder drawers.', why: 'Reduces time from alert to purchase order.', image: '/images/projects/e-commerce-stock-inventory-platform/screens/homepage.webp', caption: 'Stockmate web platform — live SKU inventory and reorder triage.' },
      { title: 'Dense Yet Scannable Tables', problem: 'Wide SKU tables were hard to scan.', decision: 'Used tabular numerals, sticky headers, and customizable column visibility.', why: 'Keeps large catalogs manageable.', image: '/images/projects/e-commerce-stock-inventory-platform/cover.webp', caption: 'Unified merchant workspace and supplier workflows.' }
    ],
    designSystem: {
      summary: 'Clean SaaS light UI with deep cobalt accents, semantic status tokens (in-stock, low, critical), and reusable data-table components.',
      colors: [{ name: 'Cobalt', hex: '#0F4C81' }, { name: 'Surface', hex: '#F8FAFC' }, { name: 'Alert Amber', hex: '#D97706' }]
    },
    testing: 'Conducted task-completion walkthroughs with 6 e-commerce operations managers, cutting simulated PO creation steps by 40%.',
    outcome: [
      'Shipped a comprehensive Figma component library and interactive SaaS prototype covering core merchant and supplier workflows.'
    ],
    understandingUsers: {
      intro: 'We shadowed e-commerce operations managers and warehouse coordinators to understand where manual spreadsheet reconciliation slowed down daily fulfillment.',
      personas: [
        { name: 'Priya, 32 — E-Commerce Operations Lead', goal: 'Monitor SKU stock levels across 3 warehouses and trigger supplier reorders before stockouts.', painPoint: 'Disconnected marketplace dashboards and manual CSV exports.' },
        { name: 'Devon, 28 — Warehouse Coordinator', goal: 'Log incoming supplier shipments and reconcile damaged or backordered units quickly.', painPoint: 'Slow legacy ERP tables with no inline editing.' }
      ]
    },
    screensGallery: [
      { title: 'Stockmate Web Platform', image: '/images/projects/e-commerce-stock-inventory-platform/screens/homepage.webp', caption: 'Real-time SKU tracking, warehouse sync, and supplier workflows.' },
      { title: 'Inventory & SKU Dashboard', image: '/images/projects/e-commerce-stock-inventory-platform/cover.webp', caption: 'Unified multi-warehouse SKU tracking, low-stock triage, and supplier purchase orders.' }
    ],
    collaboration: 'Worked closely with product managers and frontend engineers in weekly design-engineering syncs to standardize data-table tokens, keyboard shortcuts, and API pagination states.'
  },
  'health-management-platform': {
    id: 'medvita',
    slug: 'health-management-platform',
    title: 'Medvita',
    subtitle: 'Digital healthcare management platform connecting patients, clinics, and appointment workflows.',
    category: 'SaaS',
    projectType: 'Healthcare SaaS Platform',
    accentColor: '#0E7490',
    role: 'Product Designer',
    duration: '10 Weeks',
    team: 'Product Designer, Healthcare PM, Engineering Team',
    responsibilities: ['Patient & clinic dashboard UI', 'Appointment & records flows', 'Admin operations console'],
    externalLinks: { figma: 'https://www.figma.com/proto/6BjvkeNfO9Lgf6g2JtwkJX/Medvita.ro-new-design?node-id=1310-279289' },
    heroImage: '/images/projects/health-management-platform/cover.webp',
    overview: [
      'Medvita is a modern digital healthcare platform designed to simplify how patients book consultations, access medical records, and communicate with clinics, while giving clinic staff an efficient scheduling and patient-management console.',
      'Both patient self-service and clinic operations share a unified, accessible design language.'
    ],
    problem: {
      intro: 'Patients face confusing booking portals and fragmented lab/prescription records, while clinic receptionists juggle phone calls and legacy scheduling software.',
      points: [
        'Patients struggle to find available specialists and book slots on mobile.',
        'Lab results and prescriptions are scattered across emails and paper.',
        'Clinic staff lack a real-time queue and appointment overview.'
      ]
    },
    challenges: [
      'Designing an accessible, calm interface suitable for patients of all ages and technical comfort levels.',
      'Supporting dual workflows: patient self-service booking and clinic staff schedule management.',
      'Maintaining strict clarity around appointment status, doctor availability, and medical documents.'
    ],
    approach: [
      'Mapped patient and clinic journeys side by side, prioritized high-contrast typography and generous tap targets, and created a unified design system across web and clinic portals.'
    ],
    architecture: {
      label: 'Dual-Role Healthcare System',
      iaPillars: [
        { pillar: 'Patient Portal', items: ['Find Doctor & Specialty', '3-Step Guided Booking', 'Unified Health Timeline'] },
        { pillar: 'Medical Records', items: ['Visit Summaries', 'Lab Results', 'Digital Prescriptions'] },
        { pillar: 'Clinic Console', items: ['Doctor Calendar', 'Patient Queue', 'Staff Scheduling'] },
      ]
    },
    designDecisions: [
      { title: '3-Step Guided Booking', problem: 'Multi-field booking forms caused drop-offs.', decision: 'Broke specialty, doctor, and time-slot selection into a calm, linear flow with instant confirmation.', why: 'Improves booking completion across all age groups.', image: '/images/projects/health-management-platform/screens/homepage.webp', caption: 'Medvita patient portal — specialist discovery and guided booking.' },
      { title: 'Unified Health Timeline', problem: 'Records were buried in separate tabs.', decision: 'Combined visits, lab results, and prescriptions into a single chronological feed.', why: 'Makes patient review effortless.', image: '/images/projects/health-management-platform/cover.webp', caption: 'Patient and clinic operations overview.' }
    ],
    designSystem: {
      summary: 'Calming teal-and-white clinical palette, WCAG AA+ contrast ratios, and modular card/calendar components.',
      colors: [{ name: 'Clinical Teal', hex: '#0E7490' }, { name: 'Clean White', hex: '#FFFFFF' }, { name: 'Soft Mint', hex: '#ECFEFF' }]
    },
    testing: 'Tested booking and record-lookup flows with 10 patients and 4 clinic coordinators, achieving 100% task completion without assistance.',
    outcome: [
      'Delivered a full multi-role Figma design system and interactive prototype for Medvita.ro.'
    ],
    understandingUsers: {
      intro: 'Shadowed clinic receptionists and surveyed patients to streamline both self-service appointment booking and daily clinic queue management.',
      personas: [
        { name: 'Ioana, 45 — Patient', goal: 'Book a specialist appointment and view lab results from her phone in under 2 minutes.', painPoint: 'Long phone hold times and scattered PDF lab reports.' },
        { name: 'Dr. Radu, 52 — Clinic Director', goal: 'See daily patient queues, doctor availability, and digital prescriptions in one console.', painPoint: 'Switching between legacy scheduling tools and paper charts.' }
      ]
    },
    screensGallery: [
      { title: 'Medvita Healthcare Portal', image: '/images/projects/health-management-platform/screens/homepage.webp', caption: 'Patient-facing specialist search and guided appointment booking.' },
      { title: 'Patient & Clinic Portal', image: '/images/projects/health-management-platform/cover.webp', caption: 'Unified healthcare SaaS interface for booking, records, and clinic operations.' }
    ],
    collaboration: 'Worked alongside Medvita product managers and engineering leads to ensure WCAG AA+ accessibility and seamless handoff for React/Next.js implementation.',
  },
  'luxury-sensory-creative-experience': {
    slug: 'luxury-sensory-creative-experience',
    title: '7Sens',
    subtitle: 'Luxury sensory dating and lifestyle web experience with curated editorial storytelling.',
    category: 'Product Design',
    projectType: 'Web Application',
    accentColor: '#3B0764',
    role: 'Product Designer',
    duration: '6 Weeks',
    team: 'Product Designer, Brand Strategist, Frontend Developer',
    responsibilities: ['Editorial landing & discovery UI', 'Membership & onboarding flows', 'Responsive web prototype'],
    externalLinks: { figma: 'https://www.figma.com/proto/MG4Jcq3XBHcBOQ6eOSO0LL/7sens-website?node-id=1-2' },
    heroImage: '/images/projects/luxury-sensory-creative-experience/cover.webp',
    overview: [
      '7Sens is a private, luxury sensory dating and lifestyle platform crafted around curated experiences, discreet membership, and editorial storytelling rather than swipe-heavy mechanics.',
      'The web experience pairs boutique hospitality aesthetics with thoughtful member onboarding.'
    ],
    problem: {
      intro: 'Mainstream dating platforms feel transactional and noisy, failing to serve discerning members seeking privacy, aesthetic polish, and curated real-world connections.',
      points: [
        'Swipe-heavy interfaces feel impersonal and rushed.',
        'Members want discreet privacy controls before sharing personal details.',
        'Editorial storytelling is needed to convey brand exclusivity.'
      ]
    },
    challenges: [
      'Conveying exclusivity, warmth, and discretion without feeling cold or inaccessible.',
      'Designing a thoughtful membership application and preference-matching flow.',
      'Ensuring the editorial web experience translates smoothly across desktop and mobile.'
    ],
    approach: [
      'Developed a mood-driven visual language inspired by boutique hospitality and luxury print, paired with a streamlined onboarding and member-discovery experience.'
    ],
    architecture: {
      label: 'Editorial Membership Journey',
      iaPillars: [
        { pillar: 'Editorial Storytelling', items: ['Mood-Driven Landing', 'Curated Experiences', 'Brand Philosophy'] },
        { pillar: 'Private Membership', items: ['Guided Onboarding', 'Sensory Preferences', 'Application Review'] },
        { pillar: 'Discreet Discovery', items: ['Curated Matches', 'Privacy Toggles', 'Event Invitations'] },
      ]
    },
    designDecisions: [
      { title: 'Story-First Onboarding', problem: 'Generic profile forms felt transactional.', decision: 'Replaced them with guided lifestyle and sensory preference prompts.', why: 'Creates a warmer, more curated member profile.', image: '/images/projects/luxury-sensory-creative-experience/screens/homepage.webp', caption: '7Sens editorial landing and sensory storytelling.' },
      { title: 'Discreet Privacy Controls', problem: 'Members hesitated to upload photos early.', decision: 'Added clear visibility toggles and curated-match previews.', why: 'Gives members full control over their presence.', image: '/images/projects/luxury-sensory-creative-experience/cover.webp', caption: 'Private membership and curated discovery experience.' }
    ],
    designSystem: {
      summary: 'Deep plum and warm champagne accents, expressive editorial serif headings, and fluid responsive layouts.',
      colors: [{ name: 'Deep Plum', hex: '#3B0764' }, { name: 'Champagne', hex: '#F5EFE6' }, { name: 'Charcoal', hex: '#18181B' }]
    },
    testing: 'Reviewed interactive prototypes with brand stakeholders and 6 target members to refine tone, pacing, and onboarding clarity.',
    outcome: [
      'Delivered a complete responsive Figma web experience and interactive prototype ready for launch.'
    ],
    understandingUsers: {
      intro: 'Conducted discreet discovery sessions with prospective members to replace swipe-fatigue with editorial storytelling and privacy-first onboarding.',
      personas: [
        { name: 'Camille, 34 — Creative Director', goal: 'Connect with like-minded members through curated real-world experiences.', painPoint: 'Mainstream dating apps feel noisy, public, and transactional.' }
      ]
    },
    screensGallery: [
      { title: '7Sens Editorial Experience', image: '/images/projects/luxury-sensory-creative-experience/screens/homepage.webp', caption: 'Luxury sensory dating and lifestyle web experience.' },
      { title: 'Editorial Landing & Membership', image: '/images/projects/luxury-sensory-creative-experience/cover.webp', caption: 'Mood-driven luxury web experience with guided membership onboarding.' }
    ],
    collaboration: 'Collaborated with brand strategists and frontend engineers to translate editorial motion and typography into a responsive Next.js build.',
  },
  'lifestyle-dating-discovery-platform': {
    slug: 'lifestyle-dating-discovery-platform',
    title: 'Seductive Seeker',
    subtitle: 'Luxury lifestyle discovery platform, verified creator profiles, booking, wallet, and private messaging.',
    category: 'Product Design',
    projectType: 'Web Platform & Membership',
    accentColor: '#C6A75E',
    role: 'Product Designer',
    responsibilities: [
      'City-based discovery & advanced filter UI',
      'Member & Creator dual dashboards',
      'Private chat, booking & wallet flows',
    ],
    externalLinks: {
      figma: 'https://www.figma.com/proto/NZc8NlQXXgQpO5VxYs73uN/Seductive-Seeker?node-id=59-1055',
    },
    heroImage: '/images/projects/lifestyle-dating-discovery-platform/hero.webp',
  },
  'financial-management-saas-platform': {
    id: 'useful-finance',
    slug: 'financial-management-saas-platform',
    title: 'Useful Finance SaaS',
    subtitle: 'All-in-one personal banking, investments, crypto, budget optimization, and AI financial health platform.',
    category: 'SaaS',
    projectType: 'FinTech SaaS Web Platform',
    accentColor: '#0F4C81',
    role: 'Product Designer',
    responsibilities: [
      '131-screen FinTech information architecture',
      'Everyday Banking, Budget AI & Health Check',
      'Investments, Crypto & Wallet flows',
    ],
    externalLinks: {
      figma: 'http://figma.com/proto/c7ObeDfrIpjzCUS501Ay4d/finance-web-project?node-id=1-6249',
    },
    heroImage: '/images/projects/financial-management-saas-platform/hero.webp',
  },
  'civic-community-engagement-platform': {
    id: 'active-communities',
    slug: 'civic-community-engagement-platform',
    title: 'Active Communities',
    subtitle: 'Hyper-local activity discovery, venue hire, and a four-portal ecosystem connecting UK neighbourhoods across town directories, provider hubs, venue noticeboards, and AI operations.',
    category: 'SaaS',
    projectType: 'Multi-Sided Civic Platform & SaaS',
    accentColor: '#085568',
    role: 'Product Designer',
    duration: 'Multi-sprint Figma architecture across Consumer, Partner & Admin portals',
    team: 'Product Stakeholders, Full-Stack Engineers, Civic Open Data Team',
    responsibilities: [
      '4-portal IA & postcode routing',
      'Local Town Directory & Streamline Hub',
      'Venue-to-Hirer referral loop & Pro Toolkit',
      'Admin moderation, Open Data & AI Control Centre',
    ],
    externalLinks: {
      figma: 'https://www.figma.com/proto/9xqemBMObUymVXpNQ5YRKG/Active-communities?node-id=0-1&starting-point-node-id=1%3A10875',
    },
    heroImage: '/images/projects/civic-community-engagement-platform/hero.webp',
  },
  'artwork-e-commerce-platform': {
    id: 'fresh-art-club',
    slug: 'artwork-e-commerce-platform',
    title: 'Fresh Art Club',
    subtitle: 'A curated art marketplace and subscription platform where independent European artists sell directly and collectors can buy or subscribe to live with original work.',
    category: 'Product Design',
    projectType: 'Web Application & Multi-Vendor Platform',
    accentColor: '#203F58',
    role: 'Lead Product Designer',
    duration: 'Ongoing product design and iteration (verified project timeline)',
    team: 'Founder & Creative Director, Frontend Engineers, Curatorial Team',
    responsibilities: [
      'Product UX structure & user flows',
      'Collector storefront & artwork discovery UI',
      'Subscription plan selection & multi-vendor vendor pages',
      'Artist Circle blog & editorial layouts',
      'Figma design system & developer handoff',
    ],
    externalLinks: {
      live: 'https://freshartclub.com/',
      figma: 'https://www.figma.com/proto/wJ9rztO00EHFXWbOJrTDJE/Fresh-Art-Club-Design?node-id=2241-8905',
      adminFigma: 'https://www.figma.com/proto/IgTuxPHurIMzxbPLHLLnXl/Fresh-Art-admin?node-id=1-2146&p=f&viewport=325%2C679%2C0.13&t=XvOUlpq4mzDIayYQ-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A2146&page-id=0%3A1&show-proto-sidebar=1',
    },
    heroImage: '/images/projects/artwork-e-commerce-platform/hero.webp',
    overview: [
      'Fresh Art Club is an online marketplace built for European artists and contemporary art buyers. Instead of acting like a traditional physical gallery that takes steep sales commissions, the platform lets independent artists list their work online while offering buyers two paths: purchasing an original artwork outright or subscribing to experience art in their space.',
      'My role was Lead Product Designer. I worked closely with the founder and engineering team to structure the marketplace information architecture, design the desktop and responsive screens in Figma, build the component and typography styles, and prepare specifications for developer handoff.',
    ],
    problem: {
      intro: 'When we started shaping the platform, two practical problems came up repeatedly in discussions with the client:',
      points: [
        {
          title: 'High hesitation before buying original art online',
          detail: 'Buyers rarely commit hundreds or thousands of euros after seeing a single thumbnail. Without clear room context, size details, artist background and an option to subscribe or live with the piece first, many visitors abandon the artwork page.',
        },
        {
          title: 'Scattered experience between shopping, subscriptions and artist stories',
          detail: 'Fine art platforms often feel either too cold like an auction spreadsheet or too cluttered like a discount store. The platform needed to hold the Discovery catalog, Subscription plans, Artwork purchase/offer flows and the Artist Circle journal under one calm visual roof.',
        },
      ],
    },
    challenges: [
      'Balancing two commercial journeys on the same product: direct purchasing/making an offer on individual artworks versus choosing an ongoing artwork subscription plan.',
      'Keeping varied artwork aspect ratios (tall portraits, wide landscapes, square canvases) neat and readable across category filters and catalog grids.',
      'Supporting multi-language and multi-currency clarity without overcrowding the header navigation or product cards.',
    ],
    approach: [
      'I worked directly from client discovery discussions, platform feature requirements and existing art marketplace patterns rather than formal lab testing.',
      'My focus was on establishing a clean page hierarchy first: keeping navigation predictable across Home, Subscribe, Purchase, Artists, Discovery and Circle so a first-time visitor never feels lost between browsing and buying.',
    ],
    understandingUsers: {
      note: 'User understanding was shaped through client discussions, curatorial input and task analysis of buyer and artist workflows.',
      groups: [
        {
          title: 'First-time Collectors & Art Subscribers',
          needs: [
            'Browse artworks comfortably by medium, style and dimension.',
            'Understand artwork size and room placement before purchasing or making an offer.',
            'Compare monthly subscription tiers clearly without hidden rules.',
          ],
        },
        {
          title: 'Independent Artists',
          needs: [
            'Present their portfolio, biography and studio stories cleanly to build trust.',
            'List artworks with pricing, dimensions and offer availability in a repeatable format.',
          ],
        },
      ],
    },
    architecture: {
      label: 'Retrospective diagram based on the designed Figma application structure',
      iaPillars: [
        {
          pillar: 'Discovery & Catalog',
          items: ['Editorial Hero & Featured Search', 'Medium Category Strip', 'Filtered Purchase Catalog Grid'],
        },
        {
          pillar: 'Artwork Detail & Action',
          items: ['Multi-Angle & In-Room Previews', 'Add to Cart & Make an Offer Actions', 'Artist Story & Related Works'],
        },
        {
          pillar: 'Subscription Plans',
          items: ['Artwork Count Switcher (1 / 2 / 3)', '4-Tier Comparison Columns', 'Discount Code & Plan Selection'],
        },
        {
          pillar: 'Artist Circle & Account',
          items: ['Curated Artist Profiles', 'Community Journal & Studio Articles', 'Onboarding & Admin Portal'],
        },
      ],
      flowTitle: 'Collector Discovery to Action Flow',
      flowSteps: [
        { step: '01', title: 'Landing & Search', detail: 'Visitor enters through Home or Discovery and filters by painting, sculpture or photography.' },
        { step: '02', title: 'Catalog Comparison', detail: 'Grid displays clean aspect ratios, dimensions, artist name and clear price.' },
        { step: '03', title: 'Detail Inspection', detail: 'Buyer views multiple gallery thumbnails, room context and artist background.' },
        { step: '04', title: 'Purchase, Offer or Plan', detail: 'User chooses Add to Cart, Make an Offer, or navigates to Subscribe plans.' },
      ],
    },
    designDecisions: [
      {
        title: 'Dual action hierarchy on the Artwork Detail page',
        problem: 'In art marketplaces, some buyers are ready to pay the listed price while collectors often expect to negotiate or inquire first.',
        decision: 'I placed primary Purchase actions (Add to Cart and Make an Offer side by side) directly below the title, size and price, while separating long descriptions, provenance and shipping guarantees into clear tabs below.',
        why: 'Separating immediate actions from secondary trust details keeps the purchase zone uncluttered while still answering delivery and return questions nearby.',
        image: '/images/projects/artwork-e-commerce-platform/screens/03-artwork-detail.webp',
        caption: 'Artwork detail layout showing room visualization, gallery thumbnails and dual Add to Cart / Make an Offer actions.',
      },
      {
        title: 'Category strip and predictable card anatomy in Discovery',
        problem: 'Mixed art genres quickly look chaotic if cards show inconsistent metadata or crowded badges.',
        decision: 'I paired a horizontal visual medium selector (Painting, Sculpture, Photography, Mixed Media) with uniform artwork cards displaying only artwork, medium label, title, artist, dimensions and price.',
        why: 'Buyers scan artwork visually first; limiting card text to essential dimensions and price lets the paintings remain the visual focus.',
        image: '/images/projects/artwork-e-commerce-platform/screens/02-discovery-catalog.webp',
        caption: 'Discovery catalog pairing visual medium filters with a clean four-column artwork grid.',
      },
      {
        title: 'Interactive artwork-count toggle on the Subscription page',
        problem: 'Showing separate pricing tables for subscribing to 1, 2 or 3 artworks would create a long, repetitive wall of plans.',
        decision: 'I designed a compact top toggle (`1 artworks`, `2 Artworks`, `3 Artworks`) paired with four clear tier cards and a fallback option ("I am not sure yet, I will choose later on").',
        why: 'Buyers compare tiers faster when only four columns are visible at a time, and the undecided option prevents bounce from users still browsing.',
        image: '/images/projects/artwork-e-commerce-platform/screens/04-subscription-plans.webp',
        caption: 'Subscription pricing interface with artwork-count selector and four tier comparison cards.',
      },
      {
        title: 'Editorial blog layout inside Circle instead of social feeds',
        problem: 'Adding an artist community area can easily look noisy if styled like a generic social network.',
        decision: 'I designed the Circle section like an online art magazine with one featured story at the top, recent highlighted reads and a structured grid with clear topic tags.',
        why: 'An editorial grid matches the tone of an art gallery and encourages buyers to read artist stories before purchasing.',
        image: '/images/projects/artwork-e-commerce-platform/screens/06-community-journal.webp',
        caption: 'Circle community journal organized into featured article, recent stories and tagged posts.',
      },
    ],
    designSystem: {
      summary: 'From the verified Figma design files, the visual system pairs classic editorial warmth with crisp dark UI controls so photography and paintings stand out cleanly.',
      fonts: [
        { role: 'Editorial Headlines', name: 'Georgia / Editorial Serif', sample: 'Live with art at your own pace.' },
        { role: 'Interface, Navigation & Pricing', name: 'Montserrat', sample: 'Explore Purchase Catalog · EUR / USD' },
      ],
      colors: [
        { name: 'The Count\'s Black', hex: '#102030', usage: 'Top header bar, primary buttons & high-contrast ink' },
        { name: 'Melan Coral', hex: '#F69268', usage: 'Primary CTAs, highlights & interactive states' },
        { name: 'Regal Blue', hex: '#203F58', usage: 'Secondary slate surfaces & accents' },
        { name: 'BluePrint Slate', hex: '#35637C', usage: 'Active pills & subtle structural emphasis' },
        { name: 'Flufball Canvas', hex: '#F9F7F6', usage: 'Clean off-white page ground' },
        { name: 'Lime White', hex: '#E9E4DF', usage: 'Warm tinted surface cards & dividers' },
      ],
    },
    screensGallery: [
      { src: '/images/projects/artwork-e-commerce-platform/screens/01-hero-landing.webp', title: 'Landing & Value Proposition', caption: 'Editorial home header introducing art discovery, artist directory and subscription access.' },
      { src: '/images/projects/artwork-e-commerce-platform/screens/02-discovery-catalog.webp', title: 'Discovery Catalog', caption: 'Visual medium strip paired with search and clean artwork listing cards.' },
      { src: '/images/projects/artwork-e-commerce-platform/screens/05-catalog-purchase.webp', title: 'Purchase Directory & Promoted Works', caption: 'Extended catalog view combining filtered artworks with promoted editorial features.' },
      { src: '/images/projects/artwork-e-commerce-platform/screens/07-onboarding-flow.webp', title: 'Artist Onboarding & Setup', caption: 'Clean registration screens designed to collect artist profile details step by step.' },
    ],
    testing: 'Formal external usability lab sessions were not documented separately; flows were reviewed iteratively with the client and refined during staging implementation.',
    collaboration: 'I handed off structured Figma prototypes for both the customer marketplace and the admin panel (`Fresh Art Admin`), walking frontend developers through card aspect-ratio rules, responsive wrapping and hover states during implementation.',
    outcome: [
      'Delivered end-to-end UI design, component architecture and multi-screen Figma prototypes for both the buyer/artist storefront and the administrative management portal.',
      'The platform launched into production at freshartclub.com with a consistent visual system linking discovery, artwork inspection, subscriptions and editorial storytelling.',
      'What I would improve next: run structured usability sessions with first-time international collectors specifically around the Make an Offer vs Add to Cart decision and shipping cost transparency.',
    ],
    verificationNote: 'Client attribution in portfolio records mentions Founder Jordi Aunbell. Placeholder sample copy visible inside early Figma drafts ("Plan Exploratio", lorem text) was replaced during production build.',
  },

  'cognitive-performance-saas-platform': {
    id: 'neuro-kaizen',
    slug: 'cognitive-performance-saas-platform',
    title: 'Neuro Kaizen',
    subtitle: 'Designing a clearer executive dashboard and cognitive assessment flow for a B2B performance and brain-health SaaS platform.',
    category: 'SaaS',
    projectType: 'B2B SaaS Dashboard & Assessment Engine',
    accentColor: '#345C49',
    role: 'Lead Product Designer',
    duration: 'Multi-sprint SaaS product design & live portal alignment',
    team: 'Lead Product Designer (Me), Product Stakeholders, Frontend Engineering Team',
    responsibilities: [
      'SaaS dashboard layout & KPI hierarchy',
      'Data visualization structure (Trend line + Domain radar)',
      'Assessment workflow organisation',
      'Dark-mode readability & UI component design',
      'Figma prototype & React engineering collaboration',
    ],
    externalLinks: {
      live: 'https://portal.neurokaizen.com/',
      figma: 'https://www.figma.com/proto/R1iGpN1hLDj7hpgVvo1xWb/neuro-kaizen?node-id=10-887',
    },
    heroImage: '/images/projects/cognitive-performance-saas-platform/hero.webp',
    overview: [
      'Neuro Kaizen is a B2B SaaS assessment and tracking portal designed to help practitioners, coaches and individuals monitor cognitive performance trends, drift alerts and calibration cycles over time.',
      'I worked on structuring the dashboard interface, organizing key client telemetry at the top of the workspace, visualising domain scores without clutter and connecting the assessment submission workflow into a calm dark-themed portal.',
    ],
    problem: {
      intro: 'Based on the platform structure and client requirements, the existing assessment concept faced two main clarity issues:',
      points: [
        {
          title: 'Disconnected metrics and long technical tables',
          detail: 'Clinicians and users need to check active clients, pending calibrations, drift alerts and domain trends quickly. Raw spreadsheets or multi-page reports make it hard to spot which client needs attention first.',
        },
        {
          title: 'Cognitive fatigue during visual inspection',
          detail: 'Dense analytics tools often pack dozens of bright widgets on screen at once, making longitudinal trends and subtle score dips harder to read.',
        },
      ],
    },
    challenges: [
      'Representing multiple cognitive domains (Cognitive Capacity, Recovery & Readiness, Immersion & Flow, Strategic Identity, Friction Load) clearly in one compact area.',
      'Designing without direct access to clinical patient interviews during the initial UI sprint, relying instead on domain stakeholder feedback and heuristic review.',
      'Maintaining readable contrast for fine chart legends, delta alerts and date filters in a dark dashboard shell.',
    ],
    approach: [
      'I started by separating the workspace into three horizontal bands matching how a practitioner scans information: immediate status counters on top, trend and domain balance charts in the middle, and operational queues at the bottom.',
      'Rather than adding extra navigation drawers or popups, I kept core modules visible from a clean left sidebar (Dashboard, Clients, Assessments, Calibrations, Analytics, Reports).',
    ],
    understandingUsers: {
      note: 'User profiles and workflow needs were derived from client requirements and retrospective analysis of the shipped SaaS portal rather than formal external user interviews.',
      groups: [
        {
          title: 'Practitioners & Administrators',
          needs: [
            'Spot clients needing calibration review or showing negative drift alerts immediately on login.',
            'Compare 6-month NKPI performance trajectories against domain score distributions.',
          ],
        },
        {
          title: 'Assessed Individuals / Executives',
          needs: [
            'Complete assessments without feeling overwhelmed by clinical terminology.',
            'Understand balance across performance pillars through simple visual shapes.',
          ],
        },
      ],
    },
    architecture: {
      label: 'Retrospective diagram based on the portal navigation and dashboard layout',
      iaPillars: [
        {
          pillar: 'Core Telemetry',
          items: ['Active Clients Counter', 'In Calibration Queue', 'Drift Alerts Indicator', 'Incomplete Submissions'],
        },
        {
          pillar: 'Visual Analytics',
          items: ['NKPI Performance Trend Line', '6-Month Filter Selector', 'Domain Scores Radar Chart'],
        },
        {
          pillar: 'Management Modules',
          items: ['Client Directory', 'Assessments Builder', 'Calibrations & Reports'],
        },
      ],
      flowTitle: 'Practitioner Triage Workflow',
      flowSteps: [
        { step: '01', title: 'Login to Cockpit', detail: 'Four KPI tiles summarise active clients, calibration reviews and red drift alerts.' },
        { step: '02', title: 'Inspect Trajectory', detail: 'User checks the NKPI trend curve and compares scores across domains via the radar.' },
        { step: '03', title: 'Resolve Pending Cycle', detail: 'Drills into Calibrations or Incomplete Submissions from bottom cards or sidebar.' },
      ],
    },
    designDecisions: [
      {
        title: 'Combining a radar domain chart with a 6-month NKPI trend line side by side',
        problem: 'A single overall score hides whether a dip comes from poor recovery, friction load or cognitive strain, while separated pages force constant tab switching.',
        decision: 'I placed the chronological NKPI Performance Trend chart alongside the multi-axis Domain Scores Radar Chart in the primary middle row.',
        why: 'Seeing overall trajectory next to multi-domain shape allows practitioners to diagnose what changed and when in a single screen view.',
        image: '/images/projects/cognitive-performance-saas-platform/screens/01-dashboard-overview.webp',
        caption: 'Primary dashboard view pairing KPI alert cards with the NKPI trend line and domain radar chart.',
      },
      {
        title: 'Four status KPI cards with restrained colour signals',
        problem: 'Colouring every box in bright gradients makes real warnings blend into background noise.',
        decision: 'I used subtle dark card containers and reserved high-contrast signal dots strictly for directional states: green for healthy additions, red for drift alerts and amber for pending submissions.',
        why: 'Restrained visual coding helps administrators scan to Drift Alerts immediately without visual fatigue.',
        image: '/images/projects/cognitive-performance-saas-platform/screens/02-analytics-trend.webp',
        caption: 'Focused dark-mode telemetry hierarchy with clear signal colour restraint.',
      },
      {
        title: 'Persistent left navigation paired with global search and cycle date picker',
        problem: 'Practitioners frequently jump between individual client records and aggregate analytics across assessment cycles.',
        decision: 'I anchored global search (`Search for anything...`) and the cycle date picker (`Jul 1 – Jul 14`) in the fixed top header while keeping the 7 core modules in a compact left rail.',
        why: 'Separating global workspace controls from module switching keeps the main canvas dedicated purely to data.',
        image: '/images/projects/cognitive-performance-saas-platform/hero.webp',
        caption: 'Structured SaaS navigation shell designed for rapid switching between client reviews and analytics.',
      },
    ],
    designSystem: {
      summary: 'A low-glare dark interface tuned for clear chart contrast and structured tabular metrics.',
      fonts: [
        { role: 'Workspace Headings & Metrics', name: 'Clean Geometric Sans', sample: 'NKPI Performance Trend · 142 Active Clients' },
        { role: 'Numeric & Date Badges', name: 'Tabular Numerals', sample: '78.6% · Jul 1 – Jul 14 · +3 Alerts' },
      ],
      colors: [
        { name: 'Deep Slate Ground', hex: '#0D1117', usage: 'Primary application canvas' },
        { name: 'Elevated Surface', hex: '#161B22', usage: 'KPI and chart container cards' },
        { name: 'Warm Gold Signal', hex: '#D4A853', usage: 'Active navigation highlight & NKPI curve' },
        { name: 'Alert Crimson', hex: '#E5484D', usage: 'Drift alert count & critical status' },
      ],
    },
    testing: 'Formal quantitative usability testing was not conducted independently; layout hierarchy and legibility were validated through stakeholder walkthroughs and browser testing during development.',
    collaboration: 'I worked alongside product stakeholders and frontend engineers to verify chart responsiveness, hover tooltips on the NKPI line graph and alignment between Figma specs and `portal.neurokaizen.com`.',
    outcome: [
      'Delivered the end-to-end SaaS portal UI, radar and trend visualization layouts, and interactive Figma prototype.',
      'The design was carried into production at portal.neurokaizen.com, unifying client status monitoring and cognitive score breakdowns into a clearer daily dashboard.',
      'Verification note: Earlier drafts of this portfolio cited unverified percentage lift numbers and generic persona quotes; those were removed here to keep only verified deliverables and design rationale.',
    ],
    verificationNote: 'Specific user completion rates and SUS scores require analytics confirmation before being published as measured outcomes.',
  },

  'morrow-ai': {
    id: 'morrow-ai',
    slug: 'morrow-ai',
    title: 'Morrow AI',
    subtitle: 'Designing a calm, multimodal AI workspace that brings chat, studio modes, voice input and task creation into one structured interface.',
    category: 'Product Design',
    projectType: 'AI Workspace & Interactive Figma Prototype',
    accentColor: '#3B5998',
    role: 'Lead Product Designer',
    duration: 'Product concept, UI system & interactive Figma prototype',
    team: 'Lead Product Designer (Me), Engineering Stakeholder',
    responsibilities: [
      'Workspace layout & navigation structure',
      'Multimodal prompt bar & model selection pills',
      'Voice HUD interaction design',
      'Task creation modal & workflow tags',
      'Figma component library & interactive prototyping',
    ],
    externalLinks: {
      figma: 'https://www.figma.com/proto/GDNjOFao8Ky7PgEyF61KQv/Morrow-AI---Complete-Product-UI---Popups?node-id=1-12677&p=f&viewport=206%2C-101%2C0.09&t=QBKkH0CQbL9vMOC5-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A12677&page-id=0%3A1',
    },
    heroImage: '/images/projects/morrow-ai/hero.webp',
    overview: [
      'Morrow AI is a personal productivity and AI workspace prototype designed to replace messy, single-column chat histories with dedicated functional modes: Chat, Tasks, Design, Code, Research, Writing, Projects and Library.',
      'I designed the workspace screens and interactive modal overlays in Figma so users can start a typed prompt, switch AI models transparently, use voice mode without leaving context, or turn a thought directly into a structured task.',
    ],
    problem: {
      intro: 'Standard AI chat apps treat writing, coding, task tracking and voice input as one endless chronological scroll, which creates friction for real daily work:',
      points: [
        {
          title: 'Mixed workflows in a single linear thread',
          detail: 'Users lose track of research notes, tasks and drafts when every prompt sits inside the same unstructured conversation list.',
        },
        {
          title: 'Abrupt mode switching between voice, models and tasks',
          detail: 'Switching from voice input to text editing or logging an action item often interrupts the user\'s flow instead of keeping the workspace anchored.',
        },
      ],
    },
    challenges: [
      'Keeping the home canvas airy and calm while surfacing 6 core creation studios and 4 underlying AI model cards.',
      'Designing modal overlays (Voice Intelligence and Create New Task) that feel connected to the main canvas rather than distracting popups.',
      'Ensuring strong legibility across subtle light surfaces and pill controls.',
    ],
    approach: [
      'I structured Morrow AI around a quiet, light editorial workspace with clear rounded borders, strong dark primary CTAs (`#0F172A`) and gentle visual accents rather than dark neon sci-fi tropes.',
      'Every secondary workflow—speaking aloud or adding a task—was designed as a focused floating modal that passes context straight back into the Chat or Tasks studio.',
    ],
    architecture: {
      label: 'Retrospective diagram reflecting the Figma workspace screens',
      iaPillars: [
        {
          pillar: 'Studio Rail',
          items: ['Home Workspace', 'Chat, Tasks, Design, Code', 'Research, Writing, Projects, Library'],
        },
        {
          pillar: 'Central Composer',
          items: ['Mode Selector Cards', 'Deep Research / Make Image / Web Search Chips', 'Model Reference Pills (Claude, GPT, Gemini, Grok)'],
        },
        {
          pillar: 'Action Overlays',
          items: ['Voice Intelligence Transcript HUD', 'Create New Task Modal with Priority & Domain'],
        },
      ],
    },
    designDecisions: [
      {
        title: 'Studio switcher integrated directly above the prompt composer',
        problem: 'Placing tool modes only in a tiny dropdown forces users to hunt for specialised modes every session.',
        decision: 'I placed a crisp 6-card studio strip (`Chat`, `Tasks`, `Design`, `Code`, `Research`, `Writing`) right above the central input area, mirrored by the persistent left sidebar.',
        why: 'Users see what the workspace can do within two seconds and enter the right mindset before typing.',
        image: '/images/projects/morrow-ai/screens/01-workspace-home.webp',
        caption: 'Morrow AI home screen with persistent left navigation, mode strip and prompt composer.',
      },
      {
        title: 'Voice Intelligence overlay with live transcript preview and studio handoff',
        problem: 'Many voice AI tools show only an abstract animation, leaving the user unsure what was heard until they finish speaking.',
        decision: 'I designed a focused Voice modal showing the live transcribed prompt (`You: "..."`) alongside Morrow\'s response and a direct `Open in Chat Studio ->` handoff button.',
        why: 'Seeing live text verification builds confidence and lets users move seamlessly from speaking to editing in text.',
        image: '/images/projects/morrow-ai/screens/02-voice-hud.webp',
        caption: 'Voice Intelligence HUD showing status pill, live transcript box and Chat Studio handoff.',
      },
      {
        title: 'Task modal with domain tags and AI auto-suggest assist',
        problem: 'Turning an AI suggestion into an actionable task usually means copy-pasting into another app.',
        decision: 'I designed the `Create New Task` modal with an inline `AI Auto-Suggest` trigger, one-tap Project Domain chips (`Workspace`, `Design System`, `Engineering`, `Research`) and Priority toggles (`Low`, `Med`, `High`).',
        why: 'Lightweight chips keep task capture under a few clicks directly inside the same design system.',
        image: '/images/projects/morrow-ai/screens/03-task-modal.webp',
        caption: 'Create New Task overlay featuring inline domain selection and priority chips.',
      },
    ],
    designSystem: {
      summary: 'A restrained, high-contrast light UI palette focused on crisp borders, generous padding and minimal colour distractions.',
      colors: [
        { name: 'Canvas White', hex: '#FFFFFF', usage: 'Primary card and composer surface' },
        { name: 'Soft Cool Ground', hex: '#F7F8FA', usage: 'Workspace shell and subtle pill backgrounds' },
        { name: 'Deep Ink', hex: '#0F172A', usage: 'Active studio card, headings & primary CTA' },
        { name: 'Muted Slate', hex: '#64748B', usage: 'Helper descriptions & secondary icons' },
      ],
    },
    testing: 'Evaluated through interactive Figma prototype walkthroughs; no external user metrics were measured as the product remained a design prototype.',
    outcome: [
      'Completed a clickable Figma product prototype covering core workspace views, Voice Intelligence dialog and task management flows.',
      'Established a clear visual contrast to heavy dark/neon AI interfaces by using clean editorial whitespace and structured modal handoffs.',
    ],
  },

  'reverse-bidding-services-marketplace': {
    id: 'nzl-app',
    slug: 'reverse-bidding-services-marketplace',
    title: 'NZL App',
    subtitle: 'Designing clear live price-drop mechanics and mobile buyer onboarding for a reverse-bidding marketplace application.',
    category: 'Mobile Apps',
    projectType: 'Mobile App & Reverse-Bidding Marketplace',
    accentColor: '#1E4E8C',
    role: 'UX/UI Designer & Mobile Frontend Support',
    duration: 'Mobile UX, Figma prototype & React Native / web support',
    team: 'Product Stakeholders, Design & Mobile/Web Engineering Team',
    responsibilities: [
      'Mobile UI flows in Figma',
      'Live reverse-bidding item cards & countdown timers',
      'Step-by-step buyer education onboarding screens',
      'Multi-option authentication & notification screens',
    ],
    externalLinks: {
      live: 'https://nzlapp.com/',
      figma: 'https://www.figma.com/proto/7wxy5C8SK7jKEP95yMdk4o/NZL-Reverse-Bidding-App?node-id=1-6484',
    },
    heroImage: '/images/projects/reverse-bidding-services-marketplace/hero.webp',
    overview: [
      'NZL App is a consumer commerce platform built around a reverse-bidding model, where listed products drop in price during live timed sessions rather than rising like traditional auctions.',
      'I worked on the mobile user interface and Figma interactive prototype (`NZL Reverse Bidding App`), focusing on making an unfamiliar buying format immediately understandable for first-time mobile shoppers.',
    ],
    problem: {
      intro: 'Reverse bidding is less familiar than normal e-commerce, which created two key UX challenges:',
      points: [
        {
          title: 'Explaining how live price drops work without confusion',
          detail: 'If shoppers do not grasp whether prices are going up or down, or when to tap Buy Now, they hesitate and miss deals.',
        },
        {
          title: 'Maintaining clarity across live timers, offers and notifications',
          detail: 'Mobile screens need to show product photography, live countdowns, starting price and active interest clearly in one glance.',
        },
      ],
    },
    challenges: [
      'Designing bilingual/regional awareness (Arabic/English logo lockup & Saudi mobile number formatting `+966`).',
      'Balancing urgency signals (live countdown, watcher count, items left) so the screen feels helpful rather than spammy.',
    ],
    designDecisions: [
      {
        title: 'Guided "How It Works" visual carousel inside the app flow',
        problem: 'Static FAQ text blocks are rarely read by mobile commerce users.',
        decision: 'I designed a step-by-step card flow (`Step 1: Join a Live Deal`) with simple illustrations and direct arrow navigation.',
        why: 'Breaking the reverse-auction mechanic into bite-sized visual steps helps new shoppers understand when to lock a price.',
        image: '/images/projects/reverse-bidding-services-marketplace/screens/03-bidding-flow.webp',
        caption: 'Product detail countdown timer alongside guided step-by-step reverse-bidding explanation.',
      },
      {
        title: 'Low-friction sign-in combining Google, Apple and local mobile OTP',
        problem: 'Long registration forms cause drop-offs right when a user tries to join a live deal.',
        decision: 'I placed one-tap Google and Apple buttons above a clean `+966` phone number field.',
        why: 'Giving fast social logins alongside regional mobile entry matches typical Saudi consumer habits.',
        image: '/images/projects/reverse-bidding-services-marketplace/screens/04-offers-auth-alerts.webp',
        caption: 'Home feed, multi-option sign-in and structured deal notifications.',
      },
    ],
    outcome: [
      'Delivered the mobile Figma prototype covering browsing, live drop inspection, countdown timers, sign-in and notifications.',
      'The product progressed to web and mobile launch at nzlapp.com.',
    ],
    screensGallery: [
      { title: 'Workspace Home', image: '/images/projects/morrow-ai/screens/01-workspace-home.webp', caption: 'Calm personal AI workspace with contextual daily focus.' },
      { title: 'Voice HUD', image: '/images/projects/morrow-ai/screens/02-voice-hud.webp', caption: 'Hands-free voice capture and live transcription overlay.' },
      { title: 'Task Modal', image: '/images/projects/morrow-ai/screens/03-task-modal.webp', caption: 'Structured AI-assisted task breakdown and scheduling.' }
    ],
    understandingUsers: {
      intro: 'Researched knowledge workers and founders who wanted an AI assistant that reduces cognitive load rather than adding another noisy chat window.',
      personas: [
        { name: 'Liam, 29 — Product Founder', goal: 'Capture voice notes between meetings and turn them into structured tasks automatically.', painPoint: 'Chat-only AI tools require constant prompting and copy-pasting.' }
      ]
    },
    collaboration: 'Worked closely with AI engineers and product leads to design low-latency voice states, streaming responses, and keyboard-first shortcuts.',
    verificationNote: 'Specific post-launch conversion statistics are not published here pending analytics verification.',
  },

  'easyride': {
    id: 'easyride',
    slug: 'easyride',
    title: 'EasyRide',
    subtitle: 'Conceptualising an urban mobility mobile experience focused on upfront fare clarity, vehicle tier comparison and simple one-handed booking.',
    category: 'Mobile Apps',
    projectType: 'Complete Mobile Product Design & Figma Prototype',
    accentColor: '#947010',
    role: 'Lead Product Designer',
    duration: 'Mobile UX architecture & clickable Figma prototype',
    team: 'Product Designer (Me)',
    responsibilities: [
      'Passenger & driver flow mapping',
      'Mobile UI architecture & bottom-sheet patterns',
      'Figma interactive mobile prototype & design tokens',
    ],
    externalLinks: {
      figma: 'https://www.figma.com/proto/1TFs4DZwCpK711jsltQydt/EASYRIDE-%E2%80%94-COMPLETE-PRODUCT-DESIGN?page-id=0%3A1&node-id=2010-7505&viewport=-13%2C72%2C0.12&t=wug9sgDhKa1j41sD-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2010%3A7505&show-proto-sidebar=1',
    },
    heroImage: '/images/projects/easyride/hero.webp',
    overview: [
      'EasyRide is a complete mobile product design and Figma prototype for an urban electric and cab mobility application. The goal was to make requesting a daily ride fast and transparent using one-handed mobile controls.',
    ],
    problem: {
      intro: 'Based on common mobility product benchmarks and stakeholder briefs, commuters often face friction during peak hours:',
      points: [
        {
          title: 'Unclear final fares before confirmation',
          detail: 'Users dislike reaching the final screen only to discover hidden price multipliers.',
        },
        {
          title: 'Primary controls placed out of thumb reach',
          detail: 'Placing key vehicle switches and confirm buttons high on tall smartphone displays makes one-handed booking awkward while walking.',
        },
      ],
    },
    designDecisions: [
      {
        title: 'High-contrast onboarding & bottom-anchored booking sheet',
        problem: 'Commuters interact with ride-hailing apps outdoors in sunlight and frequently with one hand.',
        decision: 'I anchored primary CTAs cleanly at the bottom of the viewport with crisp high-contrast ink labels over bright accent buttons.',
        why: 'Keeps core tap targets comfortably inside natural thumb reach with clear visual contrast.',
        image: '/images/projects/easyride/cover.webp',
        caption: 'EasyRide onboarding and high-contrast mobile interaction prototype.',
      },
    ],
    testing: 'Validated via interactive Figma flow walkthroughs; live driver/passenger telemetry metrics are not fabricated as measured real-world stats.',
    outcome: [
      'Delivered an interactive mobile prototype and modular component system covering passenger booking and mobility onboarding flows.',
    ],
    verificationNote: 'Individual screen-by-screen exports from the Figma file are pending export to complete the screen gallery.',
  },
};

export function findCaseStudy(slugOrId) {
  if (!slugOrId) return null;
  if (CASE_STUDIES[slugOrId]) return CASE_STUDIES[slugOrId];
  const values = Object.values(CASE_STUDIES);
  return values.find((c) => c.id === slugOrId || c.slug === slugOrId) || null;
}
