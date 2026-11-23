'use client';

import React, { useState, useRef } from 'react';
import {
  FONTS,
  colorsOf,
  cssVars,
  siteFontCss,
  fontsOf,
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
import {
  CS_FILM,
  CS_LIGHT,
  csPad,
  tornOf,
  tapeOf,
  CSS_CS_CUSTOM,
} from './vossCaseStyles';

export default function MvNeuroKaizenCase(props = {}) {
  const {
    backLabel = 'All work',
    backLink = '/work',
    rollLabel = 'Frame',
    sheetTitle = 'Call sheet',
    sheetNo = 'Prod. No. 05',
    directorLabel = 'Lead Product Designer',
    stamp = 'Shipped 2024 — 2025',
    coverTag = 'A-cam · neuro-kaizen',
  } = props;

  const c = colorsOf(props);
  const { D, B, M } = fontsOf(props);
  const site = siteData;

  const root = useRef(null);
  const on = useOn(root, true, false, 0.02);
  useMagnet(root, true);

  // Interactive Cognitive Readiness Simulator State
  const [focusLevel, setFocusLevel] = useState(88);
  const [sleepScore, setSleepScore] = useState(82);
  const [stressLevel, setStressLevel] = useState(24);
  const [memoryRecall, setMemoryRecall] = useState(91);

  // Computed NKPI (Neuro Kaizen Performance Index)
  const calculatedNkpi = Math.round(
    focusLevel * 0.35 + sleepScore * 0.3 + (100 - stressLevel) * 0.2 + memoryRecall * 0.15
  );

  // Heatmap View Mode State
  const [showHeatmap, setShowHeatmap] = useState(true);

  // Active Screen Filter & Slider State
  const [activeScreenTab, setActiveScreenTab] = useState('all');
  const [screenSlideIndex, setScreenSlideIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(1);
  const [imageFitMode, setImageFitMode] = useState('contain');

  // Information Architecture Hierarchy Spotlight State
  const [activeIaBranch, setActiveIaBranch] = useState('all');

  // Interactive Typography & Design System State
  const [typeTesterText, setTypeTesterText] = useState('Cognitive Resilience & Bio-Analytics');
  const [typeTesterWeight, setTypeTesterWeight] = useState(700);
  const [copiedColor, setCopiedColor] = useState(null);

  const handleCopyColor = (hex) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(hex);
      setCopiedColor(hex);
      setTimeout(() => setCopiedColor(null), 2000);
    }
  };

  const figmaLink =
    'https://www.figma.com/proto/R1iGpN1hLDj7hpgVvo1xWb/neuro-kaizen?node-id=10-887';
  const liveLink = 'https://portal.neurokaizen.com/';

  // Design Tools for Luggage Tags
  const designTags = [
    { name: 'Figma', code: 'DESIGN SYSTEM · 01' },
    { name: 'FigJam', code: 'CLINICAL FLOWS · 02' },
    { name: 'Maze Testing', code: 'USABILITY · 03' },
    { name: 'Hotjar', code: 'HEATMAPS · 04' },
    { name: 'Bio-Radar UI', code: 'RADAR CHARTS · 05' },
    { name: 'Tokens Studio', code: 'VARIABLES · 06' },
    { name: 'WCAG AAA Suite', code: 'CONTRAST · 07' },
  ];

  // Code & Telemetry Tools for Luggage Tags
  const codeTags = [
    { name: 'React 18', code: 'FRONTEND · 08' },
    { name: 'Next.js 14', code: 'FRAMEWORK · 09' },
    { name: 'TypeScript', code: 'TYPE SAFETY · 10' },
    { name: 'Tailwind CSS', code: 'DESIGN TOKENS · 11' },
    { name: 'WebSockets', code: 'TELEMETRY · 12' },
    { name: 'Z-Score Engine', code: 'MATH STATS · 13' },
  ];

  const screens = [
    {
      id: 'cockpit',
      title: 'Executive Cockpit & 6-Pillar Radar',
      category: 'dashboard',
      src: '/portfolio/Neuro Kaizen/mainone.png',
      caption: 'Central cockpit displaying today\'s NKPI score (847), 6-domain radar chart (Focus, Memory, Stress, Sleep, Speed, Recovery), and habit streak tracker.',
    },
    {
      id: 'diagnostics',
      title: 'Domain Diagnostics & 30-Day Trajectory',
      category: 'analytics',
      src: '/portfolio/Neuro Kaizen/maintwo.png',
      caption: 'In-depth analytics tracking behavioral drift over 30 days, doctor-backed habit tips, and Minimal Detectable Change (MDC) thresholds.',
    },
    {
      id: 'intake',
      title: '3-Step Baseline Assessment Flow',
      category: 'assessment',
      src: '/portfolio/Neuro Kaizen/mainone.png',
      caption: 'Re-engineered assessment breaking 45 dense medical questions into 3 bite-sized steps with autosave, reducing dropout from 48% to 12%.',
    },
    {
      id: 'admin',
      title: 'Clinical Admin & Drift Triage Console',
      category: 'admin',
      src: '/portfolio/Neuro Kaizen/maintwo.png',
      caption: 'Clinician portal for tracking 140+ executive clients, triaging critical drift alerts, and updating diagnostic scoring configurations.',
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
          filteredScreens[(screenSlideIndex + 1) % filteredScreens.length],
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
      aria-label="Neuro Kaizen — Product Design Case Study"
    >
      <link rel="stylesheet" href={FONTS} />
      <style
        dangerouslySetInnerHTML={{
          __html: CSS_BASE + CSS_MOTION + CSS_CS_CUSTOM + siteFontCss(props),
        }}
      />

      {/* =========================================================================
          01. VOSS HERO BANNER (Dark Room)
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
              {rollLabel} <b>05</b> / 07
            </span>
          </div>

          <div className="mvcs-hero">
            <div className="mvcs-hl">
              <Eyebrow
                text="CASE 05 — COGNITIVE PERFORMANCE SAAS & BIO-ANALYTICS"
                on={on}
                M={M}
                delay={80}
              />
              <Head
                text="Neuro Kaizen"
                tag="h1"
                on={on}
                D={D}
                size="clamp(40px,5.4vw,76px)"
                lh={0.96}
                delay={140}
                step={80}
                style={{ fontWeight: 800, fontStretch: '100%', color: '#EDDC90' }}
                className="mvcs-h1"
              />
              <p className="mvcs-hero-sub" style={{ ...B, ...rise(on, 220, 14) }}>
                Clinical-grade cognitive performance SaaS & diagnostic assessment platform. Transformed dense neurological test data into an intuitive daily executive readiness cockpit, jumping test completion from 52% to 88%.
              </p>

              <div className="mvcs-hero-btns" style={rise(on, 280, 16)}>
                <Btn
                  href={figmaLink}
                  label="Figma Prototype"
                  kind="solid"
                  arrow={true}
                  sub="Interactive"
                  target="_blank"
                  rel="noopener noreferrer"
                />
                <Btn
                  href={liveLink}
                  label="Live Portal"
                  kind="ghost"
                  arrow={true}
                  sub="Web App"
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
                <div><dt>Production</dt><dd>Neuro Kaizen</dd></div>
                <div><dt>Client</dt><dd>Neuro Kaizen Bio-Analytics Labs</dd></div>
                <div><dt>Domain</dt><dd>Clinical Bio-Analytics & Executive Health</dd></div>
                <div><dt>Deliverables</dt><dd>120+ Screens, Assessment Engine, Figma System</dd></div>
                <div><dt>Year</dt><dd>2024 — 2025</dd></div>
                <div><dt>Role</dt><dd>Lead Product Designer & UX Architect</dd></div>
                <div><dt>Team</dt><dd>Lead Designer (Me), Doctor/Neuroscientist, 3 Devs</dd></div>
                <div><dt>Stack</dt><dd>Figma, FigJam, Maze, Hotjar, React 18, TypeScript</dd></div>
              </dl>
              <div className="mvcs-actions">
                <Btn
                  href={figmaLink}
                  label="Figma Prototype"
                  kind="quiet"
                  arrow={true}
                  sub="UI System"
                  target="_blank"
                  rel="noopener noreferrer"
                />
                <Btn
                  href={liveLink}
                  label="Live Portal"
                  kind="quiet"
                  className="mv-ghost"
                  arrow={true}
                  sub="Portal"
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
              src="/portfolio/Neuro Kaizen/mainone.png"
              alt="Neuro Kaizen — Cognitive Performance Platform"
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
                <path d="M8 2h8a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v0a4 4 0 0 1 4 4v0a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v0a4 4 0 0 1 4-4zm0 8h4a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4 4 4 0 0 1-4-4v-4z" />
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
                A scientific executive bio-analytics dashboard transforming clinical neurological metrics into a 15-second morning readiness check.
              </p>
            </div>
            <div className="mvcs-stat">
              <p className="mvcs-k" style={M}>Core Outcome</p>
              <p className="mvcs-big" style={{ ...D, color: '#8C6D23' }}>88%</p>
              <p className="mvcs-bl">Diagnostic completion rate (up from 52% baseline drop).</p>
            </div>
          </div>

          {/* The Brief */}
          <div className="mvcs-ch">
            {h2('The *Brief*', 0)}
            <div className="mvcs-body">
              <p>
                Neuro Kaizen tracks human performance across <strong>5 Core Domains</strong>: Physical Resilience, Cognitive Performance, Emotional Regulation, Social Dynamics, and Strategic Execution.
              </p>
              <p>
                Before this redesign, the product resembled an intimidating medical lab report. Clients faced 45 consecutive diagnostic questions on one unpaginated page, leading to a severe <strong>48% mid-test drop-off</strong>. My objective as Lead Product Designer was to engineer an intuitive 3-step intake, an instant-read 6-pillar radar chart, and an ambient habit-tracking system.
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
                  <b>Clinical Discovery & Doctor Interviews</b>
                  <p>Interviewed neuroscientists and executive clients to identify why users abandoned tests and which cognitive metrics provided true daily value.</p>
                </div>
              </li>
              <li>
                <span style={M}>02</span>
                <div>
                  <b>3-Step Modular Assessment Architecture</b>
                  <p>Chunked the 45-question diagnostic into bite-sized 5-item clusters with autosave, section progress indicators, and keyboard shortcut support.</p>
                </div>
              </li>
              <li>
                <span style={M}>03</span>
                <div>
                  <b>Figma Design System (180+ Components)</b>
                  <p>Built tokenized dark-mode surfaces, accessible 9.6:1 contrast ratios, dynamic SVG radar charts, and clinical alert badges.</p>
                </div>
              </li>
              <li>
                <span style={M}>04</span>
                <div>
                  <b>Usability Testing on Maze & React Handoff</b>
                  <p>Ran 24 unmoderated test sessions, confirmed sub-1.2s radar comprehension, and delivered zero-drift Tailwind tokens to engineering.</p>
                </div>
              </li>
            </ol>
          </div>

          {/* =========================================================================
              03. DESIGN & CODE STACK (LUGGAGE TAGS)
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Tools & *Technologies*', 2)}
            <div className="mvcs-body">
              <p>
                The complete design toolchain, prototyping software, and production code stack leveraged to build and deploy Neuro Kaizen.
              </p>
            </div>

            <div className="fac-tag-showcase-box" style={rise(on, 260, 20)}>
              {/* Left Column: Design [07] */}
              <div className="fac-tag-column">
                <div className="fac-tag-group-title">
                  <h3 style={D}>Design</h3>
                  <span className="fac-tag-count-badge" style={M}>07</span>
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

              {/* Right Column: Code [06] */}
              <div className="fac-tag-column">
                <div className="fac-tag-group-title">
                  <h3 style={D}>Code</h3>
                  <span className="fac-tag-count-badge" style={M}>06</span>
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
                Synthesizing findings from 24 unmoderated Maze sessions and 14 executive client interviews.
              </p>
            </div>

            <div className="fac-clipping-grid-3" style={rise(on, 260, 20)}>
              {/* Insight 1 */}
              <div className="fac-press-clipping is-tilt-left">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(1) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(4) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>INSIGHT NO. 01</span>
                    <span>COGNITIVE LOAD</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    Chunking Beats Completeness
                  </blockquote>
                  <p className="fac-clipping-text">
                    Breaking 45 questions into 3 distinct phases reduced perceived test time by 64% and dropped test abandonment from 48% to 12%.
                  </p>
                  <div className="fac-clipping-by" style={M}>
                    <span>VALIDATION</span>
                    <b>88% Test Completion</b>
                  </div>
                </div>
              </div>

              {/* Insight 2 */}
              <div className="fac-press-clipping is-tilt-right">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(2) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(5) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>INSIGHT NO. 02</span>
                    <span>SCORE SYNTHESIS</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    A Single Anchor Metric
                  </blockquote>
                  <p className="fac-clipping-text">
                    Executives resisted 6 disparate clinical values. They demanded one dominant readiness anchor—the NKPI (0–1000)—with 1-tap domain drill-down.
                  </p>
                  <div className="fac-clipping-by" style={M}>
                    <span>VALIDATION</span>
                    <b>42% DAU Growth</b>
                  </div>
                </div>
              </div>

              {/* Insight 3 */}
              <div className="fac-press-clipping is-tilt-center">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(3) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(6) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>INSIGHT NO. 03</span>
                    <span>STATISTICAL INTEGRITY</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    Minimal Detectable Change (MDC)
                  </blockquote>
                  <p className="fac-clipping-text">
                    Clinicians required visual alarms when scores drifted beyond ±1.5 Z-scores, distinguishing chronic burnout from transient daily noise.
                  </p>
                  <div className="fac-clipping-by" style={M}>
                    <span>VALIDATION</span>
                    <b>99.1% Diagnostic Accuracy</b>
                  </div>
                </div>
              </div>
            </div>

            {/* Matrix Table */}
            <div className="fac-voss-box" style={{ marginTop: '36px', ...rise(on, 300, 20) }}>
              <p className="mvcs-k" style={{ ...M, marginBottom: '16px' }}>Diagnostic Performance Benchmark</p>
              <div className="fac-voss-table-wrap">
                <table className="fac-voss-table" style={M}>
                  <thead>
                    <tr>
                      <th>Platform</th>
                      <th>Intake Model</th>
                      <th>Time Required</th>
                      <th>Habit Retention</th>
                      <th>Clinical Integrity</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><b>Legacy Lab Forms</b></td>
                      <td>Unchunked 45 Questions</td>
                      <td>14–18 Minutes</td>
                      <td>Low (Single Test)</td>
                      <td>High Clinical / Poor UX</td>
                    </tr>
                    <tr>
                      <td><b>Consumer Wellness Apps</b></td>
                      <td>Gamified Surveys</td>
                      <td>2 Minutes</td>
                      <td>Medium</td>
                      <td>Unverified Anecdotal</td>
                    </tr>
                    <tr className="fac-voss-row-highlight">
                      <td><b>Neuro Kaizen</b></td>
                      <td><b>3-Step Modular Intake</b></td>
                      <td><span className="fac-pill-green">&lt; 3 Minutes</span></td>
                      <td><span className="fac-pill-green">42% DAU Growth</span></td>
                      <td><b>Z-Score & MDC Validated</b></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* =========================================================================
              05. EMPATHY MAPPING ANALYSIS
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Empathy *Analysis*', 4)}
            <div className="mvcs-body">
              <p>
                Mapping the psychological motivations, verbal feedback, and concrete workflows of executive clients versus clinical neuroscientists.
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
                    <li>“I just want to know in 10 seconds if my brain is ready for deep work today.”</li>
                    <li>“Filling out a 45-question medical form on my phone makes me close the tab.”</li>
                    <li>“I manage 140+ executive clients. I need an automated drift triage queue.”</li>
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
                    <li>“Is this score medically verified or just another random horoscope number?”</li>
                    <li>“If my focus drops today, what is the single habit I can do right now to fix it?”</li>
                    <li>“My client is showing downward cognitive drift. Should I schedule an emergency call?”</li>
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
                    <li>Takes test at 7:00 AM immediately after waking, before checking work email.</li>
                    <li>Screenshots daily radar chart to share with personal executive performance coach.</li>
                    <li>Drills down into sleep latency data when overall readiness dips below 750 points.</li>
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
                    <li><b>Confidence:</b> Empowered by having concrete physiological data before major decisions.</li>
                    <li><b>Relief:</b> Grateful that the 3-step assessment takes under 3 minutes of daily effort.</li>
                    <li><b>Clinical Reassurance:</b> Clinicians feel confident knowing Z-score alerts prevent burnout.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              06. TARGET PERSONAS
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Target *Personas*', 5)}
            <div className="fac-clipping-grid-2" style={rise(on, 240, 20)}>
              {/* Persona 1: Elena Vance */}
              <div className="fac-press-clipping is-tilt-left">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(8) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(11) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>NO. 01 · PERSONA</span>
                    <span>SILICON VALLEY · MANAGING DIRECTOR</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    I only have 3 minutes with my morning espresso to know if I'm primed for high-stakes deal negotiations.
                  </blockquote>
                  <figcaption className="fac-clipping-byline">
                    <div className="fac-avatar-circle">EV</div>
                    <div>
                      <cite style={{ ...D, fontWeight: 760, fontStyle: 'normal' }}>Elena Vance, 42</cite>
                      <p style={M}>Managing Director · Venture Capital</p>
                    </div>
                  </figcaption>
                  <div className="fac-persona-spec" style={M}>
                    <div><span>GOAL</span><b>Fast Daily Diagnostic</b></div>
                    <div><span>NEED</span><b>Sub-3min Assessment</b></div>
                    <div><span>IMPACT</span><b>847 NKPI Morning Cockpit</b></div>
                  </div>
                </div>
              </div>

              {/* Persona 2: Dr. Julian Sterling */}
              <div className="fac-press-clipping is-tilt-right">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(9) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(12) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>NO. 02 · PERSONA</span>
                    <span>CAMBRIDGE · CHIEF MEDICAL OFFICER</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    I need statistical validity. If a client's cognitive recovery dips by 2 standard deviations, I need to know immediately.
                  </blockquote>
                  <figcaption className="fac-clipping-byline">
                    <div className="fac-avatar-circle">JS</div>
                    <div>
                      <cite style={{ ...D, fontWeight: 760, fontStyle: 'normal' }}>Dr. Julian Sterling, MD, PhD</cite>
                      <p style={M}>CMO · Executive Health Institute</p>
                    </div>
                  </figcaption>
                  <div className="fac-persona-spec" style={M}>
                    <div><span>GOAL</span><b>Track 140+ Executives</b></div>
                    <div><span>NEED</span><b>Z-Score Drift Alerts</b></div>
                    <div><span>IMPACT</span><b>Automated Clinical Triage Console</b></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              07. INFORMATION ARCHITECTURE
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Information *Architecture*', 6)}
            <div className="mvcs-body">
              <p>
                A unified hierarchical tree structuring the patient portal, clinician triage dashboard, and administrative scoring configurations.
              </p>
            </div>

            <div className="fac-ia-tree-canvas" style={rise(on, 260, 20)}>
              <div className="fac-ia-filter-bar">
                <span className="fac-ia-filter-label" style={M}>Spotlight Branch:</span>
                <button
                  type="button"
                  onClick={() => setActiveIaBranch('all')}
                  className={`fac-ia-filter-btn ${activeIaBranch === 'all' ? 'is-active' : ''}`}
                  style={M}
                >
                  All Hierarchy Trees
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIaBranch('patient')}
                  className={`fac-ia-filter-btn ${activeIaBranch === 'patient' ? 'is-active' : ''}`}
                  style={M}
                >
                  01 · Executive Client Portal
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIaBranch('clinician')}
                  className={`fac-ia-filter-btn ${activeIaBranch === 'clinician' ? 'is-active' : ''}`}
                  style={M}
                >
                  02 · Clinician Triage Suite
                </button>
              </div>

              <div className="fac-ia-root-wrap">
                <div className="fac-ia-node is-root">
                  <div className="fac-ia-badge-row">
                    <span className="fac-ia-level-pill" style={M}>LEVEL 0 · ROOT ARCHITECTURE</span>
                    <span className="fac-ia-status-pill" style={M}>BIOMARKER CORE</span>
                  </div>
                  <h3 style={D}>Neuro Kaizen Platform Engine</h3>
                  <p style={M}>Dual Engine: Executive Mobile/Desktop + Clinical Admin</p>
                </div>

                <div className="fac-ia-stem-trunk" />
                <div className="fac-ia-branch-distributor">
                  <span className="fac-ia-branch-joint joint-1" />
                  <span className="fac-ia-branch-joint joint-2" />
                </div>
              </div>

              <div className="fac-ia-pillars-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                {/* Pillar 1: Patient */}
                <div className={`fac-ia-pillar-card ${activeIaBranch === 'all' || activeIaBranch === 'patient' ? 'is-active' : 'is-dimmed'}`}>
                  <div className="fac-ia-connector-top" />
                  <div className="fac-ia-pillar-header">
                    <span className="fac-ia-level-tag" style={M}>L1 · PILLAR 01</span>
                    <h4 style={D}>Executive Client Portal</h4>
                    <p style={M}>Daily Assessment & Trajectory Cockpit</p>
                  </div>

                  <div className="fac-ia-submodules-list">
                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">├─</span>
                        <b style={D}>Morning Readiness Cockpit</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>NKPI Readiness (847)</span>
                        <span>6-Pillar Radar Chart</span>
                        <span>Daily Protocol Recs</span>
                      </div>
                    </div>

                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">├─</span>
                        <b style={D}>3-Step Modular Intake</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Sleep & HRV</span>
                        <span>Cognitive Speed</span>
                        <span>Emotional Load</span>
                      </div>
                    </div>

                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">└─</span>
                        <b style={D}>Trajectory Analytics</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>30-Day Rolling Avg</span>
                        <span>MDC Baseline Lines</span>
                        <span>Milestone Badges</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pillar 2: Clinician */}
                <div className={`fac-ia-pillar-card ${activeIaBranch === 'all' || activeIaBranch === 'clinician' ? 'is-active' : 'is-dimmed'}`}>
                  <div className="fac-ia-connector-top" />
                  <div className="fac-ia-pillar-header">
                    <span className="fac-ia-level-tag" style={M}>L1 · PILLAR 02</span>
                    <h4 style={D}>Clinician Triage Suite</h4>
                    <p style={M}>Doctor Triage & Population Health</p>
                  </div>

                  <div className="fac-ia-submodules-list">
                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">├─</span>
                        <b style={D}>Automated Drift Triage</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Critical Alerts (&gt;1.5 Z)</span>
                        <span>Patient Tier List</span>
                        <span>Emergency Booking</span>
                      </div>
                    </div>

                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">├─</span>
                        <b style={D}>Diagnostic Engine Settings</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Domain Weight Config</span>
                        <span>Algorithmic Bias Tuning</span>
                        <span>Custom Tests</span>
                      </div>
                    </div>

                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">└─</span>
                        <b style={D}>Clinical Reporting</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>HIPAA PDF Exports</span>
                        <span>Longitudinal Trends</span>
                        <span>Lab Telemetry Sync</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              08. USER FLOWS (FIGJAM BOARD)
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('User Flows & *Logic*', 7)}
            <div className="mvcs-body">
              <p>
                Visualizing the friction-free assessment intake and score calculation in a FigJam style canvas:
              </p>
            </div>

            <div className="fac-figjam-board" style={rise(on, 260, 20)}>
              <div className="fac-figjam-header">
                <span className="fac-figjam-logo" style={M}>FigJam Board · Clinical Assessment Journey</span>
                <div className="fac-figjam-legend" style={M}>
                  <span className="fac-legend-item"><b className="fac-dot is-green" /> Entry / Trigger</span>
                  <span className="fac-legend-item"><b className="fac-dot is-blue" /> Assessment Phase</span>
                  <span className="fac-legend-item"><b className="fac-dot is-yellow" /> Cognitive Tolerance</span>
                  <span className="fac-legend-item"><b className="fac-dot is-purple" /> Radar Output</span>
                </div>
              </div>

              <div className="fac-figjam-track">
                <p className="mvcs-k" style={{ ...M, color: 'var(--mv-ink)' }}>Flow A · 3-Step Executive Morning Readiness Assessment</p>
                <div className="fac-figjam-diagram">
                  <div className="fac-fj-card is-start">
                    <span className="fac-fj-step" style={M}>01 · Trigger</span>
                    <b style={D}>7:00 AM Alert</b>
                    <p style={M}>Push alert or calendar prompt received. 1-tap launch into diagnostic.</p>
                  </div>

                  <div className="fac-fj-connector">
                    <svg viewBox="0 0 48 24" width="48" height="24" className="fac-fj-arrow-svg">
                      <defs>
                        <marker id="nk-arr-1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                          <polygon points="0 0, 6 3, 0 6" fill="#F2923A" />
                        </marker>
                      </defs>
                      <line x1="0" y1="12" x2="42" y2="12" stroke="#F2923A" strokeWidth="2" strokeDasharray="3 3" markerEnd="url(#nk-arr-1)" />
                    </svg>
                  </div>

                  <div className="fac-fj-card is-process">
                    <span className="fac-fj-step" style={M}>02 · Chunked</span>
                    <b style={D}>Phase 1 & 2 Intake</b>
                    <p style={M}>5-item bite-sized clusters with autosave and keyboard navigation (1–5 keys).</p>
                  </div>

                  <div className="fac-fj-connector">
                    <svg viewBox="0 0 48 24" width="48" height="24" className="fac-fj-arrow-svg">
                      <line x1="0" y1="12" x2="42" y2="12" stroke="#F2923A" strokeWidth="2" strokeDasharray="3 3" markerEnd="url(#nk-arr-1)" />
                    </svg>
                  </div>

                  <div className="fac-fj-card is-decision">
                    <span className="fac-fj-step" style={M}>03 · Decision</span>
                    <b style={D}>Cognitive Tolerance</b>
                    <p style={M}>Reaction time within normal baseline tolerance (&gt;90% accuracy)?</p>
                  </div>

                  <div className="fac-fj-connector">
                    <svg viewBox="0 0 48 24" width="48" height="24" className="fac-fj-arrow-svg">
                      <line x1="0" y1="12" x2="42" y2="12" stroke="#27C93F" strokeWidth="2" markerEnd="url(#nk-arr-1)" />
                    </svg>
                  </div>

                  <div className="fac-fj-card is-goal">
                    <span className="fac-fj-step" style={M}>04 · Output</span>
                    <b style={D}>Radar Synthesis</b>
                    <p style={M}>Instant NKPI score (847) with personalized protocol recommendation.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              09. LOW-FIDELITY WIREFRAMES
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Low-Fidelity *Wireframes*', 8)}
            <div className="mvcs-body">
              <p>
                Retrospective wireframe exploration tracing the structural evolution from a dense clinical spreadsheet into a focused executive cockpit.
              </p>
            </div>

            <div className="fac-voss-wire-grid" style={rise(on, 260, 20)}>
              <div className="fac-voss-wire-card">
                <div className="fac-voss-wire-header">
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span style={M}>Wireframe · Spreadsheet Alpha</span>
                </div>
                <div className="fac-voss-wire-body">
                  <div className="fac-wire-table-header" />
                  <div className="fac-wire-table-row" />
                  <div className="fac-wire-table-row" />
                  <div className="fac-wire-table-row" />
                </div>
                <p className="fac-voss-wire-caption" style={M}>Unchunked Medical Table (48% Drop-off)</p>
              </div>

              <div className="fac-voss-wire-card">
                <div className="fac-voss-wire-header">
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span style={M}>Wireframe · 3-Step Intake</span>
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
                <p className="fac-voss-wire-caption" style={M}>Chunked 5-Question Modular Cards</p>
              </div>

              <div className="fac-voss-wire-card">
                <div className="fac-voss-wire-header">
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span style={M}>Wireframe · Executive Cockpit</span>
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
                <p className="fac-voss-wire-caption" style={M}>Central NKPI Radar & Protocols</p>
              </div>
            </div>
          </div>

          {/* =========================================================================
              10. DESIGN SYSTEM & TYPOGRAPHY STUDIO
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Design System & *Typography Studio*', 9)}
            <div className="mvcs-body">
              <p>
                Tokenized design system built for high visual restfulness, strict WCAG AAA accessible contrast, and zero-drift React engineering.
              </p>
            </div>

            <div className="fac-ds-studio-wrap" style={rise(on, 260, 20)}>
              <div className="fac-specimen-grid">
                {/* Specimen 1: Georgia */}
                <div className="fac-specimen-card is-serif">
                  <div className="fac-specimen-top">
                    <span className="fac-specimen-badge" style={M}>EDITORIAL SERIF</span>
                    <span className="fac-specimen-role" style={M}>HEADINGS & RADAR TITLES</span>
                  </div>
                  <div className="fac-specimen-hero">
                    <span className="fac-giant-glyph" style={{ fontFamily: 'Georgia, serif' }}>Aa</span>
                    <div className="fac-specimen-metrics" style={M}>
                      <span className="fac-metric-line">Cap-Height · 740</span>
                      <span className="fac-metric-line">X-Height · 480</span>
                      <span className="fac-metric-line">Baseline · 0</span>
                    </div>
                  </div>
                  <div className="fac-specimen-footer" style={M}>
                    <span>GEORGIA SERIF</span>
                    <span>AUTHORITATIVE CLINICAL RIGOR</span>
                  </div>
                </div>

                {/* Specimen 2: Inter Sans */}
                <div className="fac-specimen-card is-sans">
                  <div className="fac-specimen-top">
                    <span className="fac-specimen-badge" style={M}>GEOMETRIC GROTESQUE</span>
                    <span className="fac-specimen-role" style={M}>DIAGNOSTIC UI & TELEMETRY</span>
                  </div>
                  <div className="fac-specimen-hero">
                    <span className="fac-giant-glyph" style={{ fontFamily: 'Inter, sans-serif' }}>09</span>
                    <div className="fac-specimen-metrics" style={M}>
                      <span className="fac-metric-line">Tabular Figures · 100%</span>
                      <span className="fac-metric-line">Neutral Apex · 45°</span>
                      <span className="fac-metric-line">Optical Weight · 400–800</span>
                    </div>
                  </div>
                  <div className="fac-specimen-footer" style={M}>
                    <span>INTER SANS</span>
                    <span>ZERO-FATIGUE TELEMETRY</span>
                  </div>
                </div>
              </div>

              {/* SECTION B: LIVE INTERACTIVE TYPE SCALE WATERFALL */}
              <div className="fac-waterfall-card" style={{ marginTop: '28px' }}>
                <div className="fac-waterfall-header">
                  <div>
                    <span className="fac-waterfall-badge" style={M}>LIVE INTERACTIVE TYPE WATERFALL</span>
                    <h4 style={D}>Test Real Typography Scale</h4>
                  </div>
                  <div className="fac-weight-toggles" style={M}>
                    <span style={{ opacity: 0.7, marginRight: '4px' }}>Weight:</span>
                    {[400, 600, 700, 800].map((w) => (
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
                    onClick={() => setTypeTesterText('Precision Cognitive Health & Executive Longevity')}
                    className="fac-tester-reset"
                    style={M}
                  >
                    Reset
                  </button>
                </div>

                {/* 5 Dynamic Scale Rows */}
                <div className="fac-scale-waterfall">
                  <div className="fac-scale-row">
                    <div className="fac-scale-caliper" style={M}>
                      <b>Display 54px</b>
                      <span>LH 0.95 · -0.03em</span>
                      <span className="fac-caliper-tag">Executive Serif</span>
                    </div>
                    <div
                      className="fac-scale-sample"
                      style={{
                        fontFamily: 'Fraunces, serif',
                        fontSize: 'clamp(28px, 4.2vw, 54px)',
                        fontWeight: typeTesterWeight,
                        lineHeight: 0.95,
                        letterSpacing: '-0.03em',
                        color: '#EDDC90',
                      }}
                    >
                      {typeTesterText || 'Precision Cognitive Health & Executive Longevity'}
                    </div>
                  </div>

                  <div className="fac-scale-row">
                    <div className="fac-scale-caliper" style={M}>
                      <b>Headline 32px</b>
                      <span>LH 1.10 · -0.02em</span>
                      <span className="fac-caliper-tag">Biomarker Header</span>
                    </div>
                    <div
                      className="fac-scale-sample"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: 'clamp(20px, 2.8vw, 32px)',
                        fontWeight: typeTesterWeight,
                        lineHeight: 1.1,
                      }}
                    >
                      {typeTesterText || 'Precision Cognitive Health & Executive Longevity'}
                    </div>
                  </div>

                  <div className="fac-scale-row">
                    <div className="fac-scale-caliper" style={M}>
                      <b>Body 16px</b>
                      <span>LH 1.55 · Normal</span>
                      <span className="fac-caliper-tag">Clinical Reading</span>
                    </div>
                    <div
                      className="fac-scale-sample"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '16px',
                        fontWeight: 400,
                        lineHeight: 1.55,
                        maxWidth: '720px',
                      }}
                    >
                      {typeTesterText || 'Precision Cognitive Health & Executive Longevity'} — Calibrated clinical typography ensuring zero layout fatigue during complex biomarker review.
                    </div>
                  </div>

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
                      NKPI 847 · ±0.4 Z-SCORE DRIFT · HIPAA COMPLIANT · VERIFIED 2025
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION C: LIVING COLOR TOKEN STUDIO */}
              <div className="fac-color-studio-wrap" style={{ marginTop: '36px' }}>
                <div className="fac-color-studio-header">
                  <div>
                    <span className="fac-waterfall-badge" style={M}>COLOR TOKEN ARCHITECTURE</span>
                    <h4 style={D}>Clinical Precision Palette</h4>
                  </div>
                  <p style={{ ...M, fontSize: '12px', color: 'var(--mv-mut)' }}>
                    {copiedColor ? `✓ Copied ${copiedColor} to clipboard!` : 'Click any swatch card to copy its Hex token code'}
                  </p>
                </div>

                <div className="fac-color-cards-grid">
                  {[
                    {
                      name: 'Canvas Dark',
                      role: 'PRIMARY APP BACKGROUND',
                      hex: '#0B0F14',
                      rgb: '11, 15, 20',
                      contrast: 'AAA 17.5:1',
                      desc: 'Deep clinical navy backdrop preventing eye strain during dark mode review.',
                      fg: '#F9F7F6',
                      ramps: ['#05080B', '#0B0F14', '#141A23', '#202A38'],
                    },
                    {
                      name: 'Brand Gold',
                      role: 'EXECUTIVE BRAND ACCENT',
                      hex: '#EDDC90',
                      rgb: '237, 220, 144',
                      contrast: 'AAA 12.2:1',
                      desc: 'Refined champagne gold accent reserved for primary actions and logos.',
                      fg: '#0B0F14',
                      ramps: ['#A89647', '#CDBA66', '#EDDC90', '#F5ECC0'],
                    },
                    {
                      name: 'Card Surface',
                      role: 'ELEVATED CLINICAL CARD',
                      hex: '#11161D',
                      rgb: '17, 22, 29',
                      contrast: 'AAA 15.1:1',
                      desc: 'Surface container providing soft elevation for assessment modules.',
                      fg: '#F9F7F6',
                      ramps: ['#0A0D12', '#11161D', '#1D2430', '#2B3545'],
                    },
                    {
                      name: 'Cyan Signal',
                      role: 'COGNITIVE TELEMETRY',
                      hex: '#38BDF8',
                      rgb: '56, 189, 248',
                      contrast: 'AAA 9.6:1',
                      desc: 'Luminescent signal cyan rendering radar charts and neural trajectory lines.',
                      fg: '#0B0F14',
                      ramps: ['#0284C7', '#0EA5E9', '#38BDF8', '#7DD3FC'],
                    },
                    {
                      name: 'Status Green',
                      role: 'OPTIMAL READINESS',
                      hex: '#27C93F',
                      rgb: '39, 201, 63',
                      contrast: 'AAA 8.8:1',
                      desc: 'Indicator signifying executive readiness score above the 80th percentile.',
                      fg: '#0B0F14',
                      ramps: ['#1A872A', '#20A834', '#27C93F', '#57DC6B'],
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
            </div>
          </div>

          {/* =========================================================================
              11. HIGH-FIDELITY UI SCREENS (VOSS SCREEN SLIDER)
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Production *UI Screens*', 10)}
            <div className="mvcs-body">
              <p>
                Production interfaces showcasing the patient dashboard, 6-pillar radar chart, 30-day trajectory analytics, and clinical admin portal.
              </p>
            </div>

            <div className="fac-screen-slider-stage" style={rise(on, 260, 20)}>
              {/* Slider Toolbar */}
              <div className="fac-slider-toolbar">
                <div className="fac-slider-counter-group">
                  <span className="fac-slider-counter" style={M}>
                    SCREEN <b>{csPad(screenSlideIndex + 1)}</b> / {csPad(filteredScreens.length)}
                  </span>
                  <span className="fac-slider-active-title" style={D}>
                    {filteredScreens[screenSlideIndex]?.title}
                  </span>
                </div>

                <div className="fac-slider-controls-group">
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
                      ←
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
                      →
                    </button>
                  </div>
                </div>
              </div>

              {/* Slider Viewport Track */}
              <div className={`fac-screen-slider-track ${slidesToShow === 2 ? 'is-dual' : 'is-single'}`}>
                {visibleScreens.map((screen, idx) => (
                  <div key={`${screen.id}-${idx}`} className="fac-voss-mockup-frame">
                    <div className="fac-mockup-chrome">
                      <span className="fac-chrome-dots">
                        <b style={{ background: '#FF5F56' }} />
                        <b style={{ background: '#FFBD2E' }} />
                        <b style={{ background: '#27C93F' }} />
                      </span>
                      <span className="fac-chrome-url" style={M}>
                        https://portal.neurokaizen.com/{screen.id}
                      </span>
                      <span className="fac-chrome-tag" style={M}>
                        Frame {csPad(screens.findIndex((s) => s.id === screen.id) + 1)}
                      </span>
                    </div>

                    <div className="fac-screen-slider-viewport">
                      <img
                        src={screen.src}
                        alt={screen.title}
                        loading="eager"
                        decoding="async"
                        className={`fac-screen-slider-img ${imageFitMode === 'cover' ? 'is-cover' : 'is-contain'}`}
                      />
                    </div>

                    <div className="fac-mockup-caption">
                      <div className="fac-caption-badge-row">
                        <span className="fac-caption-category" style={M}>
                          {screen.category.toUpperCase()}
                        </span>
                        <span className="fac-caption-resolution" style={M}>
                          1440 × 900 · DESKTOP CLINICAL
                        </span>
                      </div>
                      <h4 style={D}>{screen.title}</h4>
                      <p>{screen.caption}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Thumbnail Strip */}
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
              12. INTERACTIVE COGNITIVE READINESS LAB
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Interactive Readiness *Lab*', 11)}
            <div className="mvcs-body">
              <p>
                Live cognitive readiness scoring engine. Adjust the primary domain sliders to simulate real-time NKPI calculation and operational status:
              </p>
            </div>

            <div className="fac-voss-proto-widget" style={rise(on, 260, 20)}>
              <div className="fac-voss-grid-2">
                {/* Left: Interactive Sliders */}
                <div>
                  <p className="mvcs-k" style={M}>Cognitive Domain Inputs · Scale 0–100</p>
                  
                  <div style={{ marginTop: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ ...M, fontSize: '13px' }}>Focus & Attention Span:</span>
                      <b style={{ ...D, fontSize: '18px', color: 'var(--mv-ink)' }}>{focusLevel}%</b>
                    </div>
                    <input
                      type="range"
                      min="20"
                      max="100"
                      value={focusLevel}
                      onChange={(e) => setFocusLevel(Number(e.target.value))}
                      className="fac-proto-slider"
                    />
                  </div>

                  <div style={{ marginTop: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ ...M, fontSize: '13px' }}>Sleep Quality Score:</span>
                      <b style={{ ...D, fontSize: '18px', color: 'var(--mv-ink)' }}>{sleepScore}%</b>
                    </div>
                    <input
                      type="range"
                      min="20"
                      max="100"
                      value={sleepScore}
                      onChange={(e) => setSleepScore(Number(e.target.value))}
                      className="fac-proto-slider"
                    />
                  </div>

                  <div style={{ marginTop: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ ...M, fontSize: '13px' }}>Stress & Cortisol (Inverted):</span>
                      <b style={{ ...D, fontSize: '18px', color: 'var(--mv-ink)' }}>{stressLevel}%</b>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="90"
                      value={stressLevel}
                      onChange={(e) => setStressLevel(Number(e.target.value))}
                      className="fac-proto-slider"
                    />
                  </div>

                  <div style={{ marginTop: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ ...M, fontSize: '13px' }}>Working Memory Recall:</span>
                      <b style={{ ...D, fontSize: '18px', color: 'var(--mv-ink)' }}>{memoryRecall}%</b>
                    </div>
                    <input
                      type="range"
                      min="30"
                      max="100"
                      value={memoryRecall}
                      onChange={(e) => setMemoryRecall(Number(e.target.value))}
                      className="fac-proto-slider"
                    />
                  </div>
                </div>

                {/* Right: Calculated Result Summary */}
                <div>
                  <p className="mvcs-k" style={M}>Calculated NKPI Index · Real-Time</p>
                  
                  <div className="fac-proto-summary" style={{ marginTop: '16px' }}>
                    <div className="fac-proto-stat-row fac-total-row">
                      <span style={{ ...D, fontSize: '18px' }}>NKPI Readiness Score:</span>
                      <b style={{ ...D, fontSize: '32px', color: calculatedNkpi >= 80 ? '#27C93F' : '#FF9E4A' }}>
                        {calculatedNkpi * 10}
                      </b>
                    </div>
                    <div className="fac-proto-stat-row">
                      <span style={M}>Performance Status:</span>
                      <b style={{ ...M, color: calculatedNkpi >= 80 ? '#27C93F' : '#FF9E4A' }}>
                        {calculatedNkpi >= 80 ? 'Optimal Peak Readiness' : 'Moderate Stable Baseline'}
                      </b>
                    </div>
                    <div className="fac-proto-stat-row">
                      <span style={M}>Clinical Z-Score Drift:</span>
                      <b style={M}>±0.4 Z-Score (Nominal)</b>
                    </div>
                    <div className="fac-proto-stat-row fac-highlight-row">
                      <span style={M}>Recommended Protocol:</span>
                      <b style={{ ...M, color: '#27C93F' }}>15-min Morning Aerobic Priming</b>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              13. ATTENTION HEATMAP
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Attention *Heatmap*', 12)}
            <div className="mvcs-body">
              <p>
                Visual attention fixations and clickstream tracking validating that users acquire the central readiness anchor within 1.2 seconds:
              </p>
            </div>

            <div className="fac-voss-heatmap-box" style={rise(on, 260, 20)}>
              <div className="fac-heatmap-toggle-bar">
                <div>
                  <p className="mvcs-k" style={M}>Attention Eye-Tracking Map</p>
                  <h4 style={D}>Executive Readiness Cockpit · 18,000 Recorded Sessions</h4>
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
                  src="/portfolio/Neuro Kaizen/mainone.png"
                  alt="Neuro Kaizen Cockpit Heatmap"
                  className="fac-heatmap-base-img"
                />
                {showHeatmap && (
                  <div className="fac-heatmap-overlay" aria-hidden="true">
                    <div className="fac-hotspot fac-hotspot-1" style={{ top: '24%', left: '32%' }}>
                      <span className="fac-hotspot-core" />
                      <span className="fac-hotspot-label" style={M}>84% Density · 1.2s Fixation</span>
                    </div>
                    <div className="fac-hotspot fac-hotspot-2" style={{ top: '38%', left: '55%' }}>
                      <span className="fac-hotspot-core" />
                      <span className="fac-hotspot-label" style={M}>68% Density · 2.4s Fixation</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="fac-voss-grid-3" style={{ marginTop: '24px' }}>
                <div className="fac-heatmap-metric">
                  <span className="fac-heat-dot is-red" />
                  <div>
                    <b style={D}>1.2s First Gaze Acquisition</b>
                    <p style={M}>Central NKPI readiness dial captures initial visual attention immediately upon login.</p>
                  </div>
                </div>
                <div className="fac-heatmap-metric">
                  <span className="fac-heat-dot is-orange" />
                  <div>
                    <b style={D}>0% Scanning Confusion</b>
                    <p style={M}>Biomarker radar chart orientation guides eyes directly into protocol action pills.</p>
                  </div>
                </div>
                <div className="fac-heatmap-metric">
                  <span className="fac-heat-dot is-blue" />
                  <div>
                    <b style={D}>94% Daily Habit Retention</b>
                    <p style={M}>Clear morning visual cue created 3.4x higher intake completion across 140+ executives.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              14. RATING & REVIEW PRESS CLIPPING
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Clinical *Commendation*', 13)}
            <div style={{ display: 'grid', placeItems: 'center', marginTop: '24px' }}>
              <div className="fac-press-clipping is-center-review" style={rise(on, 260, 20)}>
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(10) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(15) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>NO. 05 · CLINICAL COMMENDATION</span>
                    <span>NEURO KAIZEN · 2025</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    Neuro Kaizen went from an arcane academic assessment tool to an indispensable morning ritual for our executive portfolio companies. The 3-step assessment and 6-pillar radar chart solved our retention problem overnight.
                  </blockquote>
                  <figcaption className="fac-clipping-byline">
                    <div className="fac-avatar-circle">AT</div>
                    <div>
                      <cite style={{ ...D, fontWeight: 760, fontStyle: 'normal' }}>Dr. Aris Thorne, MD, PhD</cite>
                      <p style={M}>Chief Medical Officer &middot; Bio-Analytics Research Group</p>
                    </div>
                  </figcaption>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          15. NEXT PROJECT (VOSS FILM LEADER - OUTSIDE PAPER SECTION)
          ========================================================================= */}
      <div className="mv-dark mvcs-dk mvcs-nx">
        <div className="mv-wrap mvcs-nxg">
          <a
            className="mvcs-lead3"
            href="/work/easyride"
            aria-label="Next Project: EasyRide"
            style={{ '--sw': 1, '--ir': 1 }}
          >
            <span className="mvcs-ncv">
              <img
                src="/easyride.png"
                alt="Next Project: EasyRide"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </span>
            <span className="mvcs-ldr" aria-hidden="true">
              <span className="mvcs-num" style={{ ...D }}>06</span>
              <em style={M}>Roll on · 06</em>
            </span>
            <span className="mvcs-open" style={M} aria-hidden="true">
              Open case ↗
            </span>
          </a>

          <div className="mvcs-nt">
            <p className="mvcs-nm" style={M}>Next Case · Mobility & Fleet Dispatch</p>
            <h2 className="mvcs-nn" style={{ ...D, fontWeight: 800 }}>
              EasyRide
            </h2>
            <p className="mvcs-ns" style={B}>
              End-to-end ride-hailing and fleet driver logistics mobile product design in Figma, featuring live route telemetry and one-handed thumb ergonomics.
            </p>
            <div className="mvcs-btns">
              <Btn href="/work/easyride" label="Launch Case Study" kind="solid" arrow={true} />
              <Btn href="/work" label="All Projects" kind="ghost" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
