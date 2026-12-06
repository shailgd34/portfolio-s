/**
 * Neuro Kaizen Case Study Data — 15 Main Editorial Sections
 * Grounded directly in the verified Neuro Kaizen Client & Admin Portal screens.
 */

const SCREENS_BASE = '/images/projects/cognitive-performance-saas-platform/screens';

export const NEURO_KAIZEN_STUDY = {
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
  slug: 'cognitive-performance-saas-platform',
  id: 'neuro-kaizen',
  title: 'Neuro Kaizen',
  subtitle: 'Clear cognitive performance tracking and drift diagnostics for B2B executives and coaches.',
  intro:
    'Neuro Kaizen is a B2B performance and brain-health SaaS platform where executives establish a five-domain baseline, log weekly readiness check-ins, and allow coaches and admins to spot subtle behavioral drift before burnout occurs.',

  meta: [
    { label: 'Role', value: 'Product Designer' },
    { label: 'Project type', value: 'B2B SaaS Web Platform' },
    { label: 'Industry', value: 'Bio-Analytics & Performance SaaS' },
    { label: 'Platform', value: 'Web Application (Client & Admin)' },
    { label: 'Scope', value: '35 Designed Desktop Screens' },
    { label: 'Design system', value: 'Dark-Mode Telemetry System' },
    { label: 'User roles', value: 'User, Coach and Admin' },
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
    live: 'https://portal.neurokaizen.com/',
    prototype:
      'https://www.figma.com/proto/R1iGpN1hLDj7hpgVvo1xWb/neuro-kaizen?node-id=10-887',
  },

  heroImage: '/images/projects/cognitive-performance-saas-platform/hero-mockup.webp',
  heroFullImage: `${SCREENS_BASE}/client-dashboard.webp`,
  heroCaption: 'Neuro Kaizen client executive cockpit and admin telemetry overview — open full screen to inspect.',
  heroBgTone: 'grey',

  /* Section 02 — My Role & Responsibilities */
  overview: {
    heading: 'My Role & Responsibilities',
    stats: [
      { value: '35', label: 'Desktop Screens' },
      { value: '05', label: 'Cognitive Domains' },
      { value: '03', label: 'User Roles' },
    ],
    narrative: [
      'Neuro Kaizen tracks human cognitive resilience using multi-section baseline assessments, 6-week calibration periods, and statistical Z-score drift models. My task was to turn complex clinical metrics into a calm, scannable daily dashboard.',
      'Working alongside product stakeholders and frontend engineers, I structured both the executive Client Portal (21 screens) and the Admin & Drift Governance Console (14 screens) inside one cohesive dark UI system.',
    ],
    myRoleHeading: 'Responsibilities',
    responsibilities: [
      'Structuring multi-role SaaS workflows.',
      'Simplifying 200-statement assessments.',
      'Information architecture across portals.',
      'Mapping calibration & drift flows.',
      'Wireframing executive telemetry views.',
      'Designing dark-mode UI & data charts.',
      'Building status badges & form states.',
      'Covering full error & auth edge cases.',
      'Collaborating on production handoff.',
    ],
  },

  /* Section 03 — Business Objectives */
  ecosystem: {
    heading: 'Business Objectives',
    intro:
      'Neuro Kaizen needed to deliver institutional-grade diagnostic precision for coaching firms while making weekly check-ins effortless enough for busy executives to sustain.',
    objectivesHeading: 'Core Objectives',
    ecosystemHeading: 'Product Ecosystem',
    objectives: [
      'Establish each executive’s 5-domain baseline reliably through structured DCP diagnostics.',
      'Keep weekly check-ins under two minutes during the 6-week calibration window.',
      'Surface early Z-score drift alerts clearly before performance decline sets in.',
      'Equip coaches and admins with weight tuning, override tools and audit logs.',
      'Maintain strict session security and invitation-based onboarding states.',
    ],
    roles: [
      {
        title: 'User (Executive)',
        summary: 'Completes baseline assessment, logs 2-minute weekly tracking and reviews 5-domain radar trends.',
      },
      {
        title: 'Coach / Clinician',
        summary: 'Reviews domain shifts, assigns baseline retakes and flags primary performance pressure.',
      },
      {
        title: 'Admin Governance',
        summary: 'Monitors drift thresholds, MDC framework parameters, overrides, reminders and audit logs.',
      },
    ],
    sharedOperations: [
      'NKPI Scoring',
      '6-Week Calibration',
      'Z-Score Drift Engine',
      'MDC Thresholds',
      'Audit Logging',
    ],
  },

  /* Section 04 — Problem Statement & Challenges */
  challenges: {
    heading: 'Problem Statement & Challenges',
    mainProblem:
      'Translating statistical Z-scores, 200-statement diagnostics and longitudinal cognitive telemetry into calm screens that neither overwhelm executives nor hide critical admin alerts.',
    items: [
      {
        num: '01',
        title: 'High Assessment Friction',
        detail:
          'A full Baseline Diagnostic spans 25 sections and 200 structured statements on a 1–7 agreement scale. Users needed autosave, clear completion gates (90%) and resume states.',
      },
      {
        num: '02',
        title: 'Explaining Calibration Windows',
        detail:
          'New executives enter a 6-week calibration window before active drift alerts trigger. Without clear calibration banners, early dashboards would look broken or empty.',
      },
      {
        num: '03',
        title: 'Reading Multi-Domain Shape vs Trend',
        detail:
          'A single headline score hides whether strain comes from Physical Resilience, Cognitive Performance, Emotional Regulation, Social Dynamics or Strategic Execution.',
      },
      {
        num: '04',
        title: 'Avoiding Dashboard Alarm Fatigue',
        detail:
          'Bright gradients distract from real issues. We reserved green, amber and red strictly for Z-score drift bands (Normal, Elevated, Critical) and submission flags.',
      },
      {
        num: '05',
        title: 'Strict Security & Governance',
        detail:
          'Enterprise portals require explicit screens for invitation expiration, session timeouts, lockout throttling, entry exclusion overrides and full admin audit trails.',
      },
    ],
  },

  /* Section 05 — UX Research */
  research: {
    heading: 'UX Research',
    approachHeading: 'Research Approach',
    needsHeading: 'User Needs',
    approach:
      'Design decisions were shaped directly by stakeholder workshops, assessment rules (200-item DCP diagnostics, MDC parameters and Z-score variance formulas), and heuristic reviews across telemetry tools rather than separate lab surveys.',
    needs: [
      {
        role: 'Users (Executives)',
        detail: 'Need fast weekly tracking (80% minimum threshold), clear 28-day trends and domain delta highlights without medical jargon.',
      },
      {
        role: 'Coaches',
        detail: 'Need one view combining primary pressure indicators, baseline vs current records and retake controls.',
      },
      {
        role: 'Administrators',
        detail: 'Need immediate drift triage (Z_base, Z_roll, Z_combo), configuration versioning, entry exclusions and audit logs.',
      },
    ],
    mappingHeading: 'User Problems → Design Solutions',
    mapping: [
      { need: 'Long 200-item baseline fatigue', decision: 'Autosave & Resume States', detail: '25-section baseline progress with exit and resume support.' },
      { need: 'No historical trend during weeks 1–6', decision: 'Calibration Mode Banner', detail: 'Active countdown showing exact week out of 6 until drift starts.' },
      { need: 'Single score hides domain strain', decision: '5-Domain Radar + Record Table', detail: 'Side-by-side radar chart and baseline-to-current delta breakdown.' },
      { need: 'Missed subtle cognitive dips', decision: 'Z-Score Drift Bands', detail: 'Clear Normal (< 2.50), Amber (2.50–3.00) and Red (≥ 3.00) rules.' },
      { need: 'Busy weekly reporting forms', decision: '2-Minute Weekly Tracking', detail: 'Focused sliders for cognitive clarity, recovery and deep work hours.' },
      { need: 'Compliance & scoring changes', decision: 'Versioned Governance Console', detail: 'Tracked weight configuration, overrides and timestamped audit logs.' },
    ],
    disclosure: 'Note: User insights reflect requirement analysis and domain stakeholder walkthroughs.',
  },

  /* Section 06 — User Personas */
  personas: {
    heading: 'User Personas',
    note: 'Representative target profiles aligned around the Client Portal and Admin Console.',
    list: [
      {
        kind: 'user',
        name: 'Marcus Chen',
        age: '41',
        role: 'User · Executive Client',
        city: 'Singapore',
        goal: 'Spot cognitive pressure early and finish weekly readiness check-ins in two minutes.',
        pain: 'Long clinical reports and confusing multi-metric spreadsheets between busy meetings.',
      },
      {
        kind: 'artist',
        name: 'Dr. Hannah Sato',
        age: '39',
        role: 'Coach · Performance Lead',
        city: 'London',
        goal: 'Compare 5-domain radar shifts against baseline records and trigger retakes when needed.',
        pain: 'Having to cross-check weekly submission delays manually before coaching calls.',
      },
      {
        kind: 'admin',
        name: 'J. Rutherford',
        age: '36',
        role: 'Admin · Systems Governance',
        city: 'New York',
        goal: 'Monitor 140+ client drift alerts, tune Z-score thresholds and audit overrides cleanly.',
        pain: 'Unclear scoring version history or missing weekly validation status across organisations.',
      },
    ],
  },

  /* Section 07 — Information Architecture */
  informationArchitecture: {
    heading: 'Information Architecture',
    rootLabel: 'Neuro Kaizen SaaS Portal',
    caption: 'Complete module structure across the Executive Client Portal and Admin Governance Console.',
    workspaces: [
      {
        role: 'Client Portal (Executive)',
        groups: [
          {
            label: 'Core Analytics',
            items: ['Performance Overview', '28-Day Trajectory', 'Executive Analytics', 'Domain Deep Analysis'],
          },
          {
            label: 'Diagnostics & Check-ins',
            items: ['Baseline Diagnostic (DCP)', 'Resume & Retake States', 'Weekly Tracking (Week 1–6)'],
          },
          {
            label: 'Onboarding & Account',
            items: ['Invite & Login', 'Settings', 'Session & Security States'],
          },
        ],
      },
      {
        role: 'Admin Analytics & Drift',
        groups: [
          {
            label: 'Client Telemetry',
            items: ['Admin Dashboard', 'Client Directory', 'Client Details', 'Weekly Submission Status'],
          },
          {
            label: 'Statistical Engines',
            items: ['Z-Score Drift Engine', 'Contribution Analysis', 'Item Response Explorer'],
          },
        ],
      },
      {
        role: 'Governance & Config',
        groups: [
          {
            label: 'Overrides & Invites',
            items: ['Manual Invitations', 'Weekly Entry Overrides', 'Notes Management', 'Audit Log'],
          },
          {
            label: 'Framework Setup',
            items: ['Scoring Configuration', 'MDC Framework Panel', 'Reminder Scheduling'],
          },
        ],
      },
    ],
  },

  /* Section 08 — User Flows */
  userFlows: {
    heading: 'User Flows',
    caption: 'Connected user, coach and admin workflows across diagnostics, weekly tracking and drift governance.',
    boards: [
      {
        id: 'user',
        roleKey: 'user',
        tab: 'Client Flow',
        title: '1. Executive User Flow — Invitation & Baseline to Weekly Tracking',
        actor: 'Executive User',
        accent: '#E5C158',
        canvasH: 326,
        rowY: { r1: 54, r2: 176, r3: 274 },
        nodes: [
          { id: 'n1', col: 1, row: 'r1', kind: 'start', title: 'Invite / Login' },
          { id: 'n2', col: 2, row: 'r1', kind: 'screen', title: 'Overview Dashboard' },
          { id: 'n3', col: 3, row: 'r1', kind: 'screen', title: 'Baseline (DCP)' },
          { id: 'n4', col: 4, row: 'r1', kind: 'decision', title: '90% Complete?' },
          { id: 'n5', col: 5, row: 'r1', kind: 'system', title: 'Calibration Anchor' },
          // Row 2
          { id: 'n4b', col: 1, row: 'r2', kind: 'system', title: 'Save & Resume Later' },
          { id: 'n6', col: 2, row: 'r2', kind: 'screen', title: 'Calibration Mode' },
          { id: 'n7', col: 3, row: 'r2', kind: 'screen', title: 'Weekly Tracking' },
          { id: 'n8', col: 4, row: 'r2', kind: 'end', title: '5-Domain Radar' },
          { id: 'n9', col: 5, row: 'r2', kind: 'end', title: 'Trajectory Trends' },
          // Row 3 (Submission error branch)
          { id: 'n7b', col: 3, row: 'r3', kind: 'system', title: 'Submission Error' },
          { id: 'n7c', col: 4, row: 'r3', kind: 'screen', title: 'Retry Submit' },
        ],
        edges: [
          { from: 'n1', to: 'n2', type: 'straight' },
          { from: 'n2', to: 'n3', type: 'straight' },
          { from: 'n3', to: 'n4', type: 'straight' },
          { from: 'n4', to: 'n5', type: 'straight', label: 'Submitted' },
          { from: 'n4', to: 'n4b', type: 'wrapToRow2', channelY: 112, offsetX: 0, label: 'Auto-saved', dashed: true },
          { from: 'n5', to: 'n6', type: 'wrapToRow2', channelY: 126, offsetX: 0, label: 'Week 1–6' },
          { from: 'n6', to: 'n7', type: 'straight' },
          { from: 'n7', to: 'n8', type: 'straight' },
          { from: 'n8', to: 'n9', type: 'straight' },
          { from: 'n7', to: 'n7b', type: 'dropStraight', label: 'Error', dashed: true },
          { from: 'n7b', to: 'n7c', type: 'straight' },
        ],
      },
      {
        id: 'admin',
        roleKey: 'admin',
        tab: 'Admin Drift Flow',
        title: '2. Admin & Governance Flow — Drift Triage, Overrides & Audit Log',
        actor: 'Admin Console',
        accent: '#22C55E',
        canvasH: 256,
        rowY: { r1: 54, r2: 184 },
        nodes: [
          { id: 'ad1', col: 1, row: 'r1', kind: 'start', title: 'Admin Dashboard' },
          { id: 'ad2', col: 2, row: 'r1', kind: 'decision', title: 'Z-Score Drift Alert?' },
          { id: 'ad3', col: 3, row: 'r1', kind: 'screen', title: 'Drift Engine Panel' },
          { id: 'ad4', col: 4, row: 'r1', kind: 'screen', title: 'Contribution View' },
          { id: 'ad5', col: 5, row: 'r1', kind: 'screen', title: 'Item Responses' },
          // Row 2
          { id: 'ad2b', col: 1, row: 'r2', kind: 'system', title: 'Send Reminder' },
          { id: 'ad6', col: 2, row: 'r2', kind: 'system', title: 'Assign Retake' },
          { id: 'ad7', col: 3, row: 'r2', kind: 'system', title: 'Exclusion Override' },
          { id: 'ad8', col: 4, row: 'r2', kind: 'end', title: 'Config v4.2.1 Sync' },
          { id: 'ad9', col: 5, row: 'r2', kind: 'end', title: 'Audit Log Entry' },
        ],
        edges: [
          { from: 'ad1', to: 'ad2', type: 'straight' },
          { from: 'ad2', to: 'ad3', type: 'straight', label: 'Z >= 2.50' },
          { from: 'ad3', to: 'ad4', type: 'straight' },
          { from: 'ad4', to: 'ad5', type: 'straight' },
          { from: 'ad2', to: 'ad2b', type: 'wrapToRow2', channelY: 112, offsetX: 0, label: 'Missing entry', dashed: true },
          { from: 'ad5', to: 'ad6', type: 'wrapToRow2', channelY: 126, offsetX: 0 },
          { from: 'ad6', to: 'ad7', type: 'straight' },
          { from: 'ad7', to: 'ad8', type: 'straight' },
          { from: 'ad8', to: 'ad9', type: 'straight' },
        ],
      },
    ],
    lifecycle: {
      heading: 'Client Calibration & Drift States',
      explanation:
        'Because baseline psychometrics require stable weekly data before statistical variance triggers alarms, each client transitions cleanly across clear system states.',
      states: [
        { name: 'Invited', detail: 'Pending executive onboarding.' },
        { name: 'In Calibration', detail: 'Weeks 1–6 baseline collecting.' },
        { name: 'Normal (Z < 2.5)', detail: 'Within personal parameters.' },
        { name: 'Amber / Elevated', detail: '2 weeks of upward strain watch.' },
        { name: 'Critical Red', detail: 'Escalated for coach retake.' },
      ],
    },
    edgeCasesHeading: 'Edge Cases',
    edgeCases: [
      {
        title: 'Calibration Mode (Weeks 1–6)',
        note: 'Active phase banner explains why drift signals remain paused until week 6 completes.',
        image: `${SCREENS_BASE}/calibration-mode.webp`,
      },
      {
        title: 'No Weekly Data Yet',
        note: 'Calm empty state prompting the executive to submit their first weekly check-in.',
        image: `${SCREENS_BASE}/no-weekly-data.webp`,
      },
      {
        title: 'Baseline Submission Error',
        note: 'Explicit recovery alert protecting auto-saved diagnostic answers on network fail.',
        image: `${SCREENS_BASE}/baseline-error.webp`,
      },
      {
        title: 'Invitation Expired',
        note: 'Clean expired token message guiding users to request a fresh link from admin.',
        image: `${SCREENS_BASE}/invitation-expired.webp`,
      },
      {
        title: 'Session Expired (Client & Admin)',
        note: 'Timeout boundary requiring fresh authentication without data leakage.',
        image: `${SCREENS_BASE}/session-expired.webp`,
      },
      {
        title: 'Too Many Login Attempts',
        note: 'Rate-limiting screen showing cool-down timer for enterprise security.',
        image: `${SCREENS_BASE}/too-many-attempts.webp`,
      },
    ],
  },

  /* Section 09 — Wireframing */
  wireframes: {
    heading: 'Wireframing',
    note: 'Greyscale spatial structure compared beside the finished dark-mode telemetry UI.',
    items: [
      {
        id: 'wf-cockpit',
        title: 'Performance Overview',
        type: 'home',
        preview: `${SCREENS_BASE}/client-dashboard.webp`,
        full: `${SCREENS_BASE}/client-dashboard.webp`,
        decision: 'Paired headline NKPI (847) and Primary Pressure on the left with the 28-day Trajectory curve and 5-Domain Radar below.',
      },
      {
        id: 'wf-diagnostic',
        title: 'Baseline Diagnostic & Weekly Form',
        type: 'diagnostic',
        preview: `${SCREENS_BASE}/weekly-tracking.webp`,
        full: `${SCREENS_BASE}/weekly-tracking.webp`,
        decision: 'Centered input sliders and 1–7 agreement circles inside clean single-column cards with a sticky Save & Exit / Submit bar.',
      },
      {
        id: 'wf-analytics',
        title: 'Z-Score Drift Engine',
        type: 'analytics',
        preview: `${SCREENS_BASE}/admin-drift-engine.webp`,
        full: `${SCREENS_BASE}/admin-drift-engine.webp`,
        decision: 'Separated Z_base / Z_roll / Z_combo metrics from horizontal Drift Band bars and Domain Z-score tables.',
      },
      {
        id: 'wf-admin',
        title: 'Admin Dashboard',
        type: 'admin',
        preview: `${SCREENS_BASE}/admin-dashboard.webp`,
        full: `${SCREENS_BASE}/admin-dashboard.webp`,
        decision: 'Placed 5 live telemetry KPI tiles across the top header zone, followed by Recent Drift Alerts and Configuration versioning.',
      },
    ],
  },

  /* Section 10 — Colours & Typography */
  visualIdentity: {
    heading: 'Colours & Typography',
    paletteHeading: 'Colour Palette',
    typographyHeading: 'Typography Scale',
    direction:
      'High-frequency analytics dashboards cause glare on pure white screens. I chose deep obsidian grounds with quiet hairline borders and calibrated semantic colours reserved strictly for performance deltas and drift bands.',
    swatches: [
      { name: 'Obsidian Ground', hex: '#0D1117', role: 'Primary application & cockpit canvas' },
      { name: 'Slate Surface', hex: '#131920', role: 'KPI cards, charts & panel containers' },
      { name: 'Hairline Slate', hex: '#1F2937', role: 'Subtle borders, dividers & table rules' },
      { name: 'Champagne Gold', hex: '#E5C158', role: 'NKPI curve, radar highlight & brand identity' },
      { name: 'Signal Emerald', hex: '#22C55E', role: 'Positive delta, recovery & COMPLETE tags' },
      { name: 'Drift Crimson', hex: '#EF4444', role: 'Critical drift alerts & INCOMPLETE states' },
    ],
    fonts: [
      {
        family: 'Inter',
        label: 'Primary UI & Data Tables',
        weights: 'Regular 400 · Medium 500 · SemiBold 600',
        fontStack: 'var(--mn-font), Inter, sans-serif',
        sample: '847 +12 · Z_combo 2.58 · 94% Recovery Rate',
        role: 'Tuned with tabular numerals for clean vertical alignment across KPI scores, drift tables and timestamps.',
      },
      {
        family: 'Cinzel / Serif Brand',
        label: 'Brand Wordmark',
        weights: 'SemiBold 600 · Tracking 0.08em',
        fontStack: 'Georgia, serif',
        sample: 'NEURO KAIZEN · CONTINUOUS IMPROVEMENT',
        role: 'Used strictly on the sidebar header wordmark to preserve calm scientific credibility.',
      },
    ],
  },

  /* Section 11 — Design System */
  designSystem: {
    theme: 'neuro',
    heading: 'Design System',
    componentsHeading: 'UI Components',
    statesHeading: 'Component States',
    note: 'Dark-mode telemetry badges, range sliders, drift band bars, domain tables and sidebar navigation.',
    statuses: [
      { label: 'COMPLETE', tone: 'published' },
      { label: 'IN CALIBRATION', tone: 'subscription' },
      { label: 'ELEVATED', tone: 'pending' },
      { label: 'MONITORING', tone: 'draft' },
      { label: 'CRITICAL', tone: 'unavailable' },
    ],
  },

  /* Section 12 — Final UI Design */
  finalUI: {
    heading: 'Final UI Design',
    lead: 'High-resolution screens across the Executive Client Portal, Weekly & Baseline Diagnostics, Security States and Admin Governance Console.',
    screens: [
      { span: 6, tall: true, src: `${SCREENS_BASE}/client-dashboard.webp`, title: 'Executive Overview Cockpit', subtitle: 'NKPI score (847), 28-day trajectory, 5-Domain Radar and calibration banner.', tone: 'grey' },
      { span: 6, tall: true, src: `${SCREENS_BASE}/admin-dashboard.webp`, title: 'Admin Governance Dashboard', subtitle: 'Active clients, calibration queue, drift alerts, scoring v4.2.1 and audit log.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/exec-analytics.webp`, title: 'Executive Performance Analytics', subtitle: 'Variance comparison (-5.4%) and operational efficiency breakdown.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/domain-detail.webp`, title: 'Domain Deep Analysis', subtitle: 'Sub-domain pressure drill-down across the five resilience pillars.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/weekly-tracking.webp`, title: 'Weekly Check-In Tracking', subtitle: '2-minute deep work, sleep and Likert pressure scale assessment.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/baseline-diagnostic.webp`, title: 'Baseline Diagnostic (DCP™)', subtitle: '25-section structured baseline intake with autosave guidelines.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/baseline-questions.webp`, title: 'Diagnostic Question Flow', subtitle: 'Clean single-question cadence with clear progress tracking.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/admin-drift-engine.webp`, title: 'Z-Score Drift Engine', subtitle: 'Z_base, Z_roll, Z_combo tables and horizontal drift threshold bands.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/admin-config.webp`, title: 'Weights & Thresholds Config', subtitle: 'Scoring parameters and versioning controls for analytics calibration.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/admin-contribution.webp`, title: 'Contribution Analysis', subtitle: 'Driver attribution showing which domains shift overall performance.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/admin-mdc.webp`, title: 'MDC Framework Panel', subtitle: 'Minimal Detectable Change statistical activation and tolerances.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/admin-clients.webp`, title: 'Admin Client List', subtitle: 'Searchable directory of executive cohorts and invitation states.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/admin-audit-log.webp`, title: 'Compliance Audit Log', subtitle: 'Timestamped record of scoring changes, overrides and access events.', tone: 'grey' },
      { span: 4, src: `${SCREENS_BASE}/login.webp`, title: 'Secure Portal Login', subtitle: 'Invite-gated enterprise entry with lockout protection.', tone: 'grey' },
    ],
  },

  /* Section 13 — Interactive Prototype */
  prototype: {
    heading: 'Interactive Prototype',
    text: 'Connected flows linking client onboarding, diagnostic assessment steps, executive dashboard charts and admin drill-downs inside Figma and the live production portal.',
    url: 'https://www.figma.com/proto/R1iGpN1hLDj7hpgVvo1xWb/neuro-kaizen?node-id=10-887',
    liveUrl: 'https://portal.neurokaizen.com/',
    primaryCta: 'View Figma Prototype',
    previewImage: '/images/projects/cognitive-performance-saas-platform/hero-mockup.webp',
    fullImage: `${SCREENS_BASE}/client-dashboard.webp`,
    previewAlt: 'Neuro Kaizen interactive Figma and live portal preview',
    bgTone: 'grey',
  },

  /* Section 14 — Usability Testing & Accessibility */
  validation: {
    heading: 'Usability Testing & Accessibility',
    testingHeading: 'Proposed Usability Testing',
    accessibilityHeading: 'Accessibility',
    disclosure: 'Formal quantitative usability testing was not conducted independently; layout legibility and chart comprehension were reviewed through internal stakeholder walkthroughs.',
    testingAreas: [
      'Evaluating 200-statement baseline completion pacing and autosave trust during interrupts.',
      'Checking whether executives understand Z-score drift alerts without statistical training.',
      'Testing 2-minute weekly slider responsiveness across desktop viewports.',
      'Reviewing admin triage speed when scanning Critical vs Elevated rows in tables.',
    ],
    accessibilityNotes: [
      'High-contrast light ink over deep obsidian (#0D1117 / #131920) to prevent dark-mode glare.',
      'Every semantic drift colour (Green, Amber, Red) paired with explicit text labels (NORMAL, ELEVATED, CRITICAL).',
      'Tabular numerals across all Z-scores, deltas and timestamps for steady column alignment.',
      'Explicit inline error recovery on Baseline Submission Error and rate-limited login states.',
    ],
  },

  /* Section 15 — Outcomes & Learnings */
  outcomes: {
    heading: 'Outcomes & Learnings',
    outcomesHeading: 'Design Outcomes',
    learningsHeading: 'Key Learnings',
    nextStepsHeading: 'Next Steps',
    reflection: [
      'During this project, I learned that dark-mode analytics interfaces succeed through visual restraint—using background surfaces quietly so that a handful of amber or red drift signals immediately draw focus.',
      'Designing both the Executive Portal and Admin Governance Console together ensured terminology, status pills and weekly validation logic stayed consistent across all 35 shipped screens on portal.neurokaizen.com.',
    ],
    learnings: [
      'Breaking 200-question diagnostics into autosaved milestones turns an intimidating medical intake into a manageable ritual.',
      'Calibration-phase empty states are critical in bio-analytics SaaS so users never mistake waiting windows for broken charts.',
      'Pairing shape-based 5-domain radars with exact baseline-to-current delta tables serves both quick scanning and deep review.',
    ],
    nextSteps: [
      'Run moderated task timing on the 2-minute Weekly Tracking check-in with active executive cohorts.',
      'Gather field feedback on mobile responsiveness for on-the-go weekly check-ins.',
    ],
  },
};
