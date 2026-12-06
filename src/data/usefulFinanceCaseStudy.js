const SCREENS_BASE = '/images/projects/financial-management-saas-platform/screens';

export const USEFUL_FINANCE_STUDY = {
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
  slug: 'financial-management-saas-platform',
  id: 'Useful finance management Saas Platform',
  title: 'Useful Finance SaaS',
  subtitle: 'All-in-one personal banking, investments, crypto, budget optimization, and AI financial health platform.',
  intro:
    'Useful Finance is a comprehensive 131-screen FinTech SaaS platform unifying everyday banking, scheduled payments, TFSA/RRSP investments, crypto portfolios, insurance, mortgages, and an AI financial assistant inside one clean web experience.',
  meta: [
    { label: 'Role', value: 'Product Designer' },
    { label: 'Project type', value: 'FinTech SaaS Web Platform' },
    { label: 'Industry', value: 'Banking, Wealth & FinTech' },
    { label: 'Platform', value: 'Web Application' },
    { label: 'Scope', value: '131 Figma Screens' },
    { label: 'User roles', value: 'Retail & Wealth Users' },
  ],
  tools: [{ name: 'Figma' }, { name: 'FigJam' }, { name: 'Notion' }],
  links: {
    prototype: 'http://figma.com/proto/c7ObeDfrIpjzCUS501Ay4d/finance-web-project?node-id=1-6249',
  },
  heroImage: '/images/projects/financial-management-saas-platform/hero-mockup.webp',
  heroFullImage: `${SCREENS_BASE}/homepage.webp`,
  heroCaption: 'Useful Finance SaaS homepage and banking overview — open full screen to inspect.',
  heroBgTone: 'grey',

  overview: {
    heading: 'My Role & Responsibilities',
    stats: [
      { value: '131', label: 'Designed Screens' },
      { value: '05', label: 'Financial Pillars' },
      { value: '01', label: 'Unified Design System' },
    ],
    narrative: [
      'I designed the end-to-end financial ecosystem spanning Everyday Banking, Budget Optimization, Investments & Crypto, Borrowing & Mortgages, and an embedded AI Financial Assistant.',
    ],
    myRoleHeading: 'Responsibilities',
    responsibilities: [
      'Architecting 131-screen FinTech IA.',
      'Designing Everyday Banking & Wire Transfers.',
      'Building Budget Optimization & Health Check.',
      'Designing Investments, TFSA & Crypto views.',
      'Integrating AI Assistant & KYC flows.',
    ],
  },

  ecosystem: {
    heading: 'Business Objectives',
    intro: 'Consolidate fragmented banking, wealth, and insurance tools into one intuitive financial operating system.',
    objectivesHeading: 'Core Objectives',
    ecosystemHeading: 'Product Ecosystem',
    objectives: [
      'Simplify everyday banking, bill pay, and international wire transfers.',
      'Provide actionable Budget Optimization and Financial Health Check diagnostics.',
      'Unify traditional investments (TFSA/RRSP/ETF) with crypto portfolios.',
    ],
    roles: [
      { title: 'Everyday Saver', summary: 'Manages checking accounts, scheduled payments, bill pay, and loyalty points.' },
      { title: 'Wealth & Crypto Investor', summary: 'Tracks TFSA, RRSP, ETFs, and crypto transfers in one portfolio.' },
      { title: 'Borrower & Homeowner', summary: 'Calculates mortgage payments, lines of credit, and insurance policies.' },
    ],
    sharedOperations: ['Everyday Banking', 'Budget AI', 'Wealth & Crypto', 'Loans & Insurance'],
  },

  challenges: {
    heading: 'Problem Statement & Challenges',
    mainProblem: 'Organizing 130+ complex financial workflows—from wire transfers to KYC and estate planning—without overwhelming users.',
    items: [
      { num: '01', title: 'Information Density', detail: 'Grouping accounts, investments, and loans under clear top-level pillars.' },
      { num: '02', title: 'High-Stakes Confirmations', detail: 'Multi-step review and confirmation screens for wire transfers and trades.' },
    ],
  },

  research: {
    heading: 'UX Research',
    approachHeading: 'Research Approach',
    needsHeading: 'User Needs',
    approach: 'Guided by North American retail banking standards and multi-account user journeys.',
    needs: [
      { role: 'Everyday Users', detail: 'Need fast balance visibility, bill pay, and dispute resolution.' },
      { role: 'Investors', detail: 'Need clear portfolio breakdowns and instant AI insights.' },
    ],
    mappingHeading: 'User Problems → Design Solutions',
    mapping: [
      { need: 'Scattered financial apps', decision: 'Unified 5-Pillar Hub', detail: 'Banking, Wealth, Borrowing, Insurance, and AI in one nav.' },
      { need: 'Complex wire transfers', decision: 'Guided Transfer Stepper', detail: 'Payee selection, review, and confirmation screens.' },
    ],
    disclosure: 'Note: Insights reflect domain requirement analysis and stakeholder reviews.',
  },

  personas: {
    heading: 'User Personas',
    note: 'Core retail banking and wealth management profiles.',
    list: [
      { kind: 'user', name: 'Alex Mercer', age: '33', role: 'Everyday Banking User', city: 'Toronto', goal: 'Automate bills, optimize monthly budget, and track credit health.', pain: 'Juggling 4 separate bank and budgeting apps.' },
      { kind: 'admin', name: 'Priya Nair', age: '41', role: 'Wealth & Mortgage Planner', city: 'Vancouver', goal: 'Monitor TFSA, ETFs, crypto, and mortgage prepayments together.', pain: 'Slow legacy banking portals.' },
    ],
  },

  informationArchitecture: {
    heading: 'Information Architecture',
    rootLabel: 'Useful Finance SaaS',
    caption: 'Complete 131-screen architecture across Banking, Wealth, Borrowing, and Security.',
    workspaces: [
      { role: 'Everyday Banking', groups: [{ label: 'Core', items: ['Home Overview', 'Operating Accounts', 'Bill Pay & Wires', 'Wallet & Cards'] }] },
      { role: 'Wealth & AI', groups: [{ label: 'Growth', items: ['Investments & ETFs', 'Crypto Portfolio', 'Budget Optimization', 'AI Assistant'] }] },
      { role: 'Borrowing & Trust', groups: [{ label: 'Protection', items: ['Mortgages & Auto Loans', 'Insurance Policies', 'Video KYC', 'Dispute Center'] }] },
    ],
  },

  userFlows: {
    heading: 'User Flows',
    caption: 'Onboarding, everyday banking, and investment execution.',
    boards: [
      {
        id: 'banking',
        roleKey: 'user',
        tab: 'Banking & AI Flow',
        title: '1. Banking Overview to Budget Optimization & AI Assistant',
        actor: 'Account Holder',
        accent: '#0062FD',
        canvasH: 200,
        rowY: { r1: 70 },
        nodes: [
          { id: 'n1', col: 1, row: 'r1', kind: 'start', title: 'Home V1' },
          { id: 'n2', col: 2, row: 'r1', kind: 'screen', title: 'Everyday Banking' },
          { id: 'n3', col: 3, row: 'r1', kind: 'screen', title: 'Budget Check' },
          { id: 'n4', col: 4, row: 'r1', kind: 'screen', title: 'AI Assistant' },
          { id: 'n5', col: 5, row: 'r1', kind: 'end', title: 'Wallet & Goals' },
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
    note: 'Core financial layouts compared beside finished screens.',
    items: [
      { id: 'wf-1', title: 'Finance Home V1', type: 'home', preview: `${SCREENS_BASE}/homepage.webp`, full: `${SCREENS_BASE}/homepage.webp`, decision: 'Clean summary cards with quick transfer and AI shortcuts.' },
      { id: 'wf-2', title: 'Investments Portfolio', type: 'analytics', preview: `${SCREENS_BASE}/investments.webp`, full: `${SCREENS_BASE}/investments.webp`, decision: 'Clear asset allocation paired with actionable trade buttons.' },
    ],
  },

  visualIdentity: {
    heading: 'Colours & Typography',
    paletteHeading: 'Colour Palette',
    typographyHeading: 'Typography Scale',
    direction: 'Crisp white financial surfaces with trustworthy deep navy/blue accents and clear semantic states.',
    swatches: [
      { name: 'Trust Blue', hex: '#0F4C81', role: 'Primary navigation & financial CTAs' },
      { name: 'Growth Emerald', hex: '#10B981', role: 'Positive portfolio gains & confirmations' },
      { name: 'Clean Canvas', hex: '#F8FAFC', role: 'Page background & card containers' },
    ],
    fonts: [
      { family: 'Inter / Financial Sans', label: 'Primary UI & Ledger', weights: 'Regular 400 · SemiBold 600', fontStack: 'var(--mn-font), sans-serif', sample: '$142,850.00 · +8.4% YTD · TFSA', role: 'Tabular numerals for clean ledger alignment.' },
    ],
  },

  designSystem: {
    theme: 'active',
    heading: 'Design System',
    componentsHeading: 'UI Components',
    statesHeading: 'Account & Transfer States',
    note: 'Reusable banking cards, transfer steppers, portfolio charts, and KYC badges.',
    statuses: [
      { label: 'Verified KYC', tone: 'published' },
      { label: 'Scheduled', tone: 'subscription' },
      { label: 'Pending Review', tone: 'pending' },
    ],
  },

  finalUI: {
    heading: 'Final UI Design',
    lead: 'High-resolution screens exported directly from the Useful Finance Figma file.',
    screens: [
      { span: 6, tall: true, src: `${SCREENS_BASE}/homepage.webp`, title: 'Finance Home V1', subtitle: 'Unified overview of accounts, net worth, and quick actions.', tone: 'grey' },
      { span: 6, tall: true, src: `${SCREENS_BASE}/everyday-banking.webp`, title: 'Everyday Banking', subtitle: 'Checking, scheduled payments, bill pay, and wire transfers.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/budget-optimization.webp`, title: 'Budget Optimization', subtitle: 'Automated spending breakdown and savings targets.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/health-check.webp`, title: 'Financial Health Check', subtitle: 'Credit score, debt ratio, and personalised recommendations.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/investments.webp`, title: 'Investments Portfolio', subtitle: 'TFSA, RRSP, and ETF holdings performance.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/crypto.webp`, title: 'Crypto Portfolio', subtitle: 'Live crypto balances, transfers, and trade history.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/wallet.webp`, title: 'Wallet View', subtitle: 'Cards, limits, and multi-currency balances.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/ai-assistant.webp`, title: 'AI Financial Assistant', subtitle: 'Conversational insights for budgeting and investing.', tone: 'grey' },
    ],
  },

  prototype: {
    heading: 'Interactive Prototype',
    text: 'Click-through Figma prototype covering everyday banking, investments, and AI assistance.',
    url: 'http://figma.com/proto/c7ObeDfrIpjzCUS501Ay4d/finance-web-project?node-id=1-6249',
    primaryCta: 'View Figma Prototype',
    previewImage: '/images/projects/financial-management-saas-platform/hero-mockup.webp',
    fullImage: `${SCREENS_BASE}/homepage.webp`,
    previewAlt: 'Useful Finance SaaS Figma prototype preview',
    bgTone: 'grey',
  },

  validation: {
    heading: 'Usability Testing & Accessibility',
    testingHeading: 'Proposed Usability Testing',
    accessibilityHeading: 'Accessibility',
    disclosure: 'Reviewed through internal stakeholder walkthroughs.',
    testingAreas: ['Wire transfer confirmation clarity.', 'Portfolio chart comprehension.'],
    accessibilityNotes: ['High-contrast ledger typography.', 'Explicit text labels on all financial statuses.'],
  },

  outcomes: {
    heading: 'Outcomes & Learnings',
    outcomesHeading: 'Design Outcomes',
    learningsHeading: 'Key Learnings',
    nextStepsHeading: 'Next Steps',
    reflection: ['Structured 131 FinTech screens into 5 intuitive pillars with consistent confirmation patterns.'],
    learnings: ['Clear multi-step review screens reduce user anxiety during high-value transfers.'],
    nextSteps: ['Run moderated usability testing on the AI Financial Assistant flows.'],
  },
};
