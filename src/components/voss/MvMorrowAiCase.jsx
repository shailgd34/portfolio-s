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

export default function MvMorrowAiCase(props = {}) {
  const {
    backLabel = 'All work',
    backLink = '/work',
    rollLabel = 'Frame',
    sheetTitle = 'Call sheet',
    sheetNo = 'Prod. No. 07',
    directorLabel = 'Lead Product Designer',
    stamp = 'Shipped 2025 — 2026',
    coverTag = 'A-cam · morrow-ai',
  } = props;

  const c = colorsOf(props);
  const { D, B, M } = fontsOf(props);
  const site = siteData;

  const root = useRef(null);
  const on = useOn(root, true, false, 0.02);
  useMagnet(root, true);

  // Interactive AI Voice & Latency Simulator State
  const [selectedModel, setSelectedModel] = useState('claude');
  const [reasoningDepth, setReasoningDepth] = useState(75);
  const [voicePlaybackActive, setVoicePlaybackActive] = useState(true);

  const modelSpecs = {
    claude: { name: 'Claude 3.5 Sonnet', baseLatency: 118, contextTokens: '200K', speed: 'Ultra-Fluid', color: '#6366F1' },
    gpt4o: { name: 'GPT-4o Omnimodal', baseLatency: 142, contextTokens: '128K', speed: 'Realtime Audio', color: '#10B981' },
    gemini: { name: 'Gemini 2.0 Flash', baseLatency: 96, contextTokens: '1M', speed: 'Instant Streaming', color: '#38BDF8' },
    grok: { name: 'Grok-2 Reasoner', baseLatency: 165, contextTokens: '128K', speed: 'Deep Logic Synthesis', color: '#EC4899' },
  };

  const activeModel = modelSpecs[selectedModel];
  const dynamicLatency = Math.round(activeModel.baseLatency + (reasoningDepth - 50) * 0.45);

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
  const [typeTesterText, setTypeTesterText] = useState('Thoughtful ambient intelligence crafted for daily thinking.');
  const [typeTesterWeight, setTypeTesterWeight] = useState(600);
  const [copiedColor, setCopiedColor] = useState(null);

  const handleCopyColor = (hex) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(hex);
      setCopiedColor(hex);
      setTimeout(() => setCopiedColor(null), 2000);
    }
  };

  const figmaProtoLink =
    'https://www.figma.com/proto/GDNjOFao8Ky7PgEyF61KQv/Morrow-AI---Complete-Product-UI---Popups?node-id=1-12677&p=f&viewport=206%2C-101%2C0.09&t=QBKkH0CQbL9vMOC5-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A12677&page-id=0%3A1';

  // Design Tools for Luggage Tags
  const designTags = [
    { name: 'Figma', code: 'DESIGN SYSTEM · 01' },
    { name: 'FigJam', code: 'MULTIMODAL FLOWS · 02' },
    { name: 'Voice Wave HUD', code: 'ACOUSTICS · 03' },
    { name: 'Dark Glassmorphism', code: 'SURFACES · 04' },
    { name: 'Variables Studio', code: 'TOKENS · 05' },
    { name: 'Spring Physics', code: 'MOTION · 06' },
    { name: 'Contrast Suite', code: 'WCAG AAA · 07' },
  ];

  // Code & Architecture Tools for Luggage Tags
  const codeTags = [
    { name: 'Next.js 14', code: 'APP ROUTER · 08' },
    { name: 'Web Audio API', code: 'FFT WAVEFORM · 09' },
    { name: 'WebSocket Server', code: 'SUB-150MS · 10' },
    { name: 'Tailwind CSS', code: 'GLASS SHADERS · 11' },
    { name: 'Anthropic SDK', code: 'SONNET 3.5 · 12' },
    { name: 'OpenAI API', code: 'GPT-4O AUDIO · 13' },
  ];

  const screens = [
    {
      id: 'm1',
      title: 'Ambient Canvas & Studio Navigation',
      category: 'canvas',
      src: '/portfolio/Morrow AI/figma_home_screen.png',
      caption: 'Unified creative workspace featuring ambient glass orb, dynamic prompt bar, and seamless switching across 15 specialized studios.',
    },
    {
      id: 'm2',
      title: 'Multimodal Voice HUD & Realtime Waveform',
      category: 'voice',
      src: '/portfolio/Morrow AI/figma_voice_modal.png',
      caption: 'Sub-150ms acoustic interface with real-time Fast Fourier Transform (FFT) frequency spectrum visualization and non-intrusive bottom dock.',
    },
    {
      id: 'm3',
      title: 'Studio Task & Multi-Model Switcher',
      category: 'models',
      src: '/portfolio/Morrow AI/figma_add_task_modal.png',
      caption: 'Modal orchestrator for routing complex prompt chains, selecting foundation models, and tuning reasoning parameters on the fly.',
    },
    {
      id: 'm4',
      title: 'Unified Master Studio & Overview Canvas',
      category: 'research',
      src: '/portfolio/Morrow AI/main.png',
      caption: 'High-density multi-studio workspace displaying side-by-side code synthesis, deep research nodes, and synchronized conversational history.',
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
      aria-label="Morrow AI — Product Design Case Study"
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
              {rollLabel} <b>07</b> / 07
            </span>
          </div>

          <div className="mvcs-hero">
            <div className="mvcs-hl">
              <Eyebrow
                text="CASE 07 — AMBIENT MULTIMODAL INTELLIGENCE"
                on={on}
                M={M}
                delay={80}
              />
              <Head
                text="Morrow AI"
                tag="h1"
                on={on}
                D={D}
                size="clamp(40px,5.4vw,76px)"
                lh={0.96}
                delay={140}
                step={80}
                style={{ fontWeight: 800, fontStretch: '100%', color: '#6366F1' }}
                className="mvcs-h1"
              />
              <p className="mvcs-hero-sub" style={{ ...B, ...rise(on, 220, 14) }}>
                Ambient multimodal intelligence workspace featuring 15 dedicated task studios, sub-150ms acoustic voice HUD, and dark glassmorphic design tokens.
              </p>

              <div className="mvcs-hero-btns" style={rise(on, 280, 16)}>
                <Btn
                  href={figmaProtoLink}
                  label="Figma Prototype"
                  kind="solid"
                  arrow={true}
                  sub="Interactive"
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
                <div><dt>Production</dt><dd>Morrow AI</dd></div>
                <div><dt>Client</dt><dd>Morrow Cognitive Labs Inc.</dd></div>
                <div><dt>Domain</dt><dd>Multimodal AI & Workflow Studio</dd></div>
                <div><dt>Deliverables</dt><dd>15 Studios, Voice HUD, Design System</dd></div>
                <div><dt>Year</dt><dd>2025 — 2026</dd></div>
                <div><dt>Role</dt><dd>Lead Product Designer</dd></div>
                <div><dt>Team</dt><dd>Lead Designer (Me), AI Research Team, 3 Devs</dd></div>
                <div><dt>Stack</dt><dd>Figma, FigJam, Next.js 14, Web Audio, Tailwind</dd></div>
              </dl>
              <div className="mvcs-actions">
                <Btn
                  href={figmaProtoLink}
                  label="Figma Prototype"
                  kind="quiet"
                  arrow={true}
                  sub="Interactive Prototype"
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
              src="/morrow.png"
              alt="Morrow AI Platform Preview"
              loading="eager"
              decoding="async"
              draggable={false}
            />
            <i className="mvcs-sweep" aria-hidden="true" />
            <i className="mvcs-key" aria-hidden="true" />
            <span className="mvcs-cm" aria-hidden="true"><i /><i /><i /><i /></span>
            <span className="mvcs-ctag" style={M} aria-hidden="true">{coverTag}</span>
            <a
              href={figmaProtoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mvcs-cover-figma-badge"
              title="View interactive Figma prototype"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 2h8a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v0a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v0a4 4 0 0 1 4-4zm0 8h4a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4 4 4 0 0 1-4-4v-4z" />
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
                A calm, ambient thinking studio unifying voice, visual canvas, and deep reasoning at sub-150ms conversational speed.
              </p>
            </div>
            <div className="mvcs-stat">
              <p className="mvcs-k" style={M}>Core Outcome</p>
              <p className="mvcs-big" style={{ ...D, color: '#6366F1' }}>&lt;150ms</p>
              <p className="mvcs-bl">Realtime acoustic voice latency with FFT waveform telemetry.</p>
            </div>
          </div>

          {/* The Brief */}
          <div className="mvcs-ch">
            {h2('The *Brief*', 0)}
            <div className="mvcs-body">
              <p>
                The explosion of generative AI has created severe workflow fragmentation: creators juggle multiple browser tabs for code completion, voice interaction, image generation, and deep web research. Every switch breaks cognitive flow and loses vital context.
              </p>
              <p>
                Morrow AI was founded to unite these disparate capabilities into a unified ambient intelligence studio. As Lead Product Designer, I spearheaded the complete product experience: designing 15 dedicated task environments, an organic iridescent glass orb visual anchor, a sub-150ms multimodal voice HUD, and a dark glassmorphic design system tailored for deep focus.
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
                  <b>Acoustic Interaction & Multimodal Voice HUD</b>
                  <p>Engineered an ambient floating voice pill with real-time Fast Fourier Transform (FFT) frequency spectrum visualization responding in &lt;150ms.</p>
                </div>
              </li>
              <li>
                <span style={M}>02</span>
                <div>
                  <b>15 Specialized Studio Environments</b>
                  <p>Architected dedicated creative and technical canvases (Code AST, Infinite Canvas, Deep Research, Copywriting) replacing narrow chat bubbles.</p>
                </div>
              </li>
              <li>
                <span style={M}>03</span>
                <div>
                  <b>Dark Glassmorphism Design Tokens</b>
                  <p>Authored cohesive Figma tokens with subtle specular reflections, accessible WCAG AAA contrasts, and calibrated focus states.</p>
                </div>
              </li>
              <li>
                <span style={M}>04</span>
                <div>
                  <b>Interactive Figma Prototype & Developer Handoff</b>
                  <p>Constructed complete interactive prototype flows with sound wave simulations and full component handoff for Next.js 14 engineering.</p>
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
                The complete design toolchain, prototyping software, and production code stack leveraged to build and deploy Morrow AI:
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
              04. UX RESEARCH & COGNITIVE FRICTION (TORN PAPER CLIPPINGS)
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('The Cognitive *Friction*', 3)}
            <div className="mvcs-body">
              <p>
                Extensive diary studies and workflow tracking across 40 power users highlighted 3 pervasive pain points that made contemporary AI tools feel cumbersome:
              </p>
            </div>

            <div className="fac-clipping-grid-3" style={rise(on, 260, 20)}>
              <div className="fac-press-clipping is-tilt-left">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(1) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(4) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>BOTTLENECK · 01</span>
                    <span>CONTEXT FRAGMENTATION</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    Tab Fatigue & Lost History
                  </blockquote>
                  <p className="fac-clipping-text">
                    Users repeatedly copied and pasted complex prompts between Claude (for reasoning) and ChatGPT (for web search), degrading prompt fidelity and wasting 22 minutes per session.
                  </p>
                  <div className="fac-clipping-by" style={M}>
                    <span>OUTCOME</span>
                    <b>Unified 15-Studio Switcher</b>
                  </div>
                </div>
              </div>

              <div className="fac-press-clipping is-tilt-right">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(2) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(5) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>BOTTLENECK · 02</span>
                    <span>CONVERSATIONAL COLLISION</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    Awkward Voice Latency
                  </blockquote>
                  <p className="fac-clipping-text">
                    Voice assistants with &gt;700ms round-trip latency caused unnatural conversational collisions where users and AI constantly spoke over each other.
                  </p>
                  <div className="fac-clipping-by" style={M}>
                    <span>OUTCOME</span>
                    <b>Sub-150ms Realtime Audio HUD</b>
                  </div>
                </div>
              </div>

              <div className="fac-press-clipping is-tilt-center">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(3) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(6) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>BOTTLENECK · 03</span>
                    <span>SURFACE RIGIDITY</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    Unstructured Wall of Text
                  </blockquote>
                  <p className="fac-clipping-text">
                    Traditional chat bubbles force all outputs — whether a 500-line code refactor, financial balance sheet, or visual moodboard — into identical narrow speech bubbles.
                  </p>
                  <div className="fac-clipping-by" style={M}>
                    <span>OUTCOME</span>
                    <b>Dedicated Artifact Panes</b>
                  </div>
                </div>
              </div>
            </div>

            {/* Matrix Table */}
            <div className="fac-voss-box" style={{ marginTop: '36px', ...rise(on, 300, 20) }}>
              <p className="mvcs-k" style={{ ...M, marginBottom: '16px' }}>Multimodal AI Workflow & Studio Benchmark</p>
              <div className="fac-voss-table-wrap">
                <table className="fac-voss-table" style={M}>
                  <thead>
                    <tr>
                      <th>Platform</th>
                      <th>Voice Latency</th>
                      <th>Studio Environments</th>
                      <th>Model Routing</th>
                      <th>Multi-Artifact View</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><b>Legacy Chatbot A</b></td>
                      <td>720ms – 1.1s</td>
                      <td>Single Bubble Stream</td>
                      <td>Locked to 1 Model</td>
                      <td>No (Inline Markdown Only)</td>
                    </tr>
                    <tr>
                      <td><b>Legacy Chatbot B</b></td>
                      <td>480ms – 850ms</td>
                      <td>Code Artifact Only</td>
                      <td>Manual Model Toggle</td>
                      <td>Partial (Right Drawer)</td>
                    </tr>
                    <tr className="fac-voss-row-highlight">
                      <td><b>Morrow AI</b></td>
                      <td><b>&lt;150ms Realtime FFT</b></td>
                      <td><span className="fac-pill-green">15 Dedicated Studios</span></td>
                      <td><span className="fac-pill-green">Dynamic Intent Routing</span></td>
                      <td><b>Full Spatial Canvas & Split AST</b></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* =========================================================================
              05. BEHAVIORAL PATTERNS & EMPATHY CLIPPINGS
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Behavioral *Insights*', 4)}
            <div className="mvcs-body">
              <p>
                Through contextual user inquiries and prototype clickstream analysis, we mapped distinct thinking modes across empathy quadrants:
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
                    <li>“I want to pace around my office and brainstorm out loud without staring at a loading spinner.”</li>
                    <li>“I need Claude for my Python architecture, but Gemini for my million-token documentation PDFs.”</li>
                    <li>“Stop putting my code, spreadsheets, and diagrams into tiny 400px chat bubbles.”</li>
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
                    <li>“Did the AI miss my second question because it ran out of attention window tokens?”</li>
                    <li>“If I switch studios, will my prompt context and scratchpad variables remain cached?”</li>
                    <li>“Is this response hallucinated or backed by verifiable source citations?”</li>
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
                    <li>Keeps 4 browser tabs open simultaneously to cross-validate reasoning across multiple LLMs.</li>
                    <li>Constantly copies code out into external IDEs to test execution and syntax correctness.</li>
                    <li>Uses keyboard shortcut Cmd+K to trigger voice modal for immediate hands-free dictation.</li>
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
                    <li><b>Speed:</b> Exhilarated by instantaneous sub-150ms voice acoustics that match human conversational cadence.</li>
                    <li><b>Clarity:</b> Calm focus fostered by dark glassmorphic surfaces and high-contrast typography.</li>
                    <li><b>Confidence:</b> Empowered by persistent split-pane artifact editors and transparent token telemetry.</li>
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
              {/* Persona 1: Julian Vance */}
              <div className="fac-press-clipping is-tilt-left">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(8) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(11) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>NO. 01 · PERSONA</span>
                    <span>SEATTLE · DISTRIBUTED SYSTEMS ARCHITECT</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    Give me an intelligent terminal that understands my full repository, runs tests in real time, and doesn't treat me like a novice.
                  </blockquote>
                  <figcaption className="fac-clipping-byline">
                    <div className="fac-avatar-circle" style={{ background: '#6366F1' }}>JV</div>
                    <div>
                      <cite style={{ ...D, fontWeight: 760, fontStyle: 'normal' }}>Julian Vance, 34</cite>
                      <p style={M}>Staff AI Engineer &middot; Distributed Systems</p>
                    </div>
                  </figcaption>
                  <div className="fac-persona-spec" style={M}>
                    <div><span>GOAL</span><b>Multi-Model Code AST Refactoring</b></div>
                    <div><span>NEED</span><b>Persistent Split-Pane Artifact Canvas</b></div>
                    <div><span>IMPACT</span><b>4.2x Faster Repository Migration</b></div>
                  </div>
                </div>
              </div>

              {/* Persona 2: Elena Rostova */}
              <div className="fac-press-clipping is-tilt-right">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(9) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(12) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>NO. 02 · PERSONA</span>
                    <span>BERLIN · GENERATIVE BRAND DIRECTOR</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    I want the interface to breathe with me. When I speak an idea, I want to see visual resonances and palettes emerge naturally.
                  </blockquote>
                  <figcaption className="fac-clipping-byline">
                    <div className="fac-avatar-circle" style={{ background: '#EC4899' }}>ER</div>
                    <div>
                      <cite style={{ ...D, fontWeight: 760, fontStyle: 'normal' }}>Elena Rostova, 29</cite>
                      <p style={M}>Creative Director &middot; Generative Brand Systems</p>
                    </div>
                  </figcaption>
                  <div className="fac-persona-spec" style={M}>
                    <div><span>GOAL</span><b>Hands-Free Multimodal Moodboarding</b></div>
                    <div><span>NEED</span><b>Sub-150ms Acoustic Voice HUD</b></div>
                    <div><span>IMPACT</span><b>Zero-Barrier Creative Flow State</b></div>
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
                Architectural blueprint organizing 15 specialized studios, ambient voice dock, and multi-model router into coherent navigational hierarchies:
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
                  All 15 Studios
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIaBranch('creative')}
                  className={`fac-ia-filter-btn ${activeIaBranch === 'creative' ? 'is-active' : ''}`}
                  style={M}
                >
                  01 · Creative & Sensory
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIaBranch('technical')}
                  className={`fac-ia-filter-btn ${activeIaBranch === 'technical' ? 'is-active' : ''}`}
                  style={M}
                >
                  02 · Code & Reasoning
                </button>
              </div>

              <div className="fac-ia-root-wrap">
                <div className="fac-ia-node is-root">
                  <div className="fac-ia-badge-row">
                    <span className="fac-ia-level-pill" style={M}>LEVEL 0 · ROOT ARCHITECTURE</span>
                    <span className="fac-ia-status-pill" style={M}>AMBIENT CORE</span>
                  </div>
                  <h3 style={D}>Morrow AI Ambient Studio Engine</h3>
                  <p style={M}>Central Glass Orb · Multi-Model Router · Sub-150ms Voice Dock</p>
                </div>

                <div className="fac-ia-stem-trunk" />
                <div className="fac-ia-branch-distributor">
                  <span className="fac-ia-branch-joint joint-1" />
                  <span className="fac-ia-branch-joint joint-2" />
                </div>
              </div>

              <div className="fac-ia-pillars-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                {/* Pillar 1: Creative */}
                <div className={`fac-ia-pillar-card ${activeIaBranch === 'all' || activeIaBranch === 'creative' ? 'is-active' : 'is-dimmed'}`}>
                  <div className="fac-ia-connector-top" />
                  <div className="fac-ia-pillar-header">
                    <span className="fac-ia-level-tag" style={M}>L1 · PILLAR 01</span>
                    <h4 style={D}>Creative & Sensory Studios</h4>
                    <p style={M}>Ambient Voice & Infinite Canvas Exploration</p>
                  </div>

                  <div className="fac-ia-submodules-list">
                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">├─</span>
                        <b style={D}>Ambient Voice HUD</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>FFT Audio Telemetry</span>
                        <span>Natural Interrupts</span>
                        <span>Acoustic Pacing</span>
                      </div>
                    </div>

                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">├─</span>
                        <b style={D}>Infinite Visual Canvas</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Spatial Node Graph</span>
                        <span>Diffusion Generation</span>
                        <span>Moodboard Layout</span>
                      </div>
                    </div>

                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">└─</span>
                        <b style={D}>Copywriting Studio</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Tone Sliders</span>
                        <span>Sentence Cadence</span>
                        <span>Multi-Channel Sync</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pillar 2: Technical */}
                <div className={`fac-ia-pillar-card ${activeIaBranch === 'all' || activeIaBranch === 'technical' ? 'is-active' : 'is-dimmed'}`}>
                  <div className="fac-ia-connector-top" />
                  <div className="fac-ia-pillar-header">
                    <span className="fac-ia-level-tag" style={M}>L1 · PILLAR 02</span>
                    <h4 style={D}>Code & Deep Logic Studios</h4>
                    <p style={M}>AST Refactoring & Multi-Source Synthesis</p>
                  </div>

                  <div className="fac-ia-submodules-list">
                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">├─</span>
                        <b style={D}>Code AST Refactor Studio</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Live Syntax AST</span>
                        <span>Side-by-Side Diff</span>
                        <span>Automated Test Suite</span>
                      </div>
                    </div>

                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">├─</span>
                        <b style={D}>Deep Research Engine</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Multi-Source Crawl</span>
                        <span>Verified Citations</span>
                        <span>PDF Synthesis Graph</span>
                      </div>
                    </div>

                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">└─</span>
                        <b style={D}>Multi-Model Orchestrator</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Side-by-Side Benchmarks</span>
                        <span>Token Cost Monitor</span>
                        <span>Live Latency Telemetry</span>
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
                Visualizing the frictionless transition from ambient voice conversation to structured studio canvas in FigJam:
              </p>
            </div>

            <div className="fac-figjam-board" style={rise(on, 260, 20)}>
              <div className="fac-figjam-header">
                <span className="fac-figjam-logo" style={M}>FigJam Board · Ambient Intent & Studio Routing Flow</span>
                <div className="fac-figjam-legend" style={M}>
                  <span className="fac-legend-item"><b className="fac-dot is-green" /> Voice Ingest</span>
                  <span className="fac-legend-item"><b className="fac-dot is-blue" /> Intent Routing</span>
                  <span className="fac-legend-item"><b className="fac-dot is-yellow" /> Studio Surface</span>
                  <span className="fac-legend-item"><b className="fac-dot is-purple" /> Artifact Export</span>
                </div>
              </div>

              <div className="fac-figjam-track">
                <p className="mvcs-k" style={{ ...M, color: 'var(--mv-ink)' }}>Flow A · Natural Speech to Dedicated Studio Artifact</p>
                <div className="fac-figjam-diagram">
                  <div className="fac-fj-card is-start">
                    <span className="fac-fj-step" style={M}>01 · Ingestion</span>
                    <b style={D}>Ambient Voice Input</b>
                    <p style={M}>Acoustic HUD registers vocal query in &lt;60ms via Web Audio FFT.</p>
                  </div>

                  <div className="fac-fj-connector">
                    <svg viewBox="0 0 48 24" width="48" height="24" className="fac-fj-arrow-svg">
                      <defs>
                        <marker id="mw-arr-1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                          <polygon points="0 0, 6 3, 0 6" fill="#6366F1" />
                        </marker>
                      </defs>
                      <line x1="0" y1="12" x2="42" y2="12" stroke="#6366F1" strokeWidth="2" strokeDasharray="3 3" markerEnd="url(#mw-arr-1)" />
                    </svg>
                  </div>

                  <div className="fac-fj-card is-process">
                    <span className="fac-fj-step" style={M}>02 · Intent</span>
                    <b style={D}>Model Intent Routing</b>
                    <p style={M}>Classifies query into Code, Research, or Creative to auto-select model.</p>
                  </div>

                  <div className="fac-fj-connector">
                    <svg viewBox="0 0 48 24" width="48" height="24" className="fac-fj-arrow-svg">
                      <line x1="0" y1="12" x2="42" y2="12" stroke="#6366F1" strokeWidth="2" strokeDasharray="3 3" markerEnd="url(#mw-arr-1)" />
                    </svg>
                  </div>

                  <div className="fac-fj-card is-decision">
                    <span className="fac-fj-step" style={M}>03 · Surface</span>
                    <b style={D}>Studio Docking</b>
                    <p style={M}>Canvas smoothly shifts layout to render dedicated artifact pane.</p>
                  </div>

                  <div className="fac-fj-connector">
                    <svg viewBox="0 0 48 24" width="48" height="24" className="fac-fj-arrow-svg">
                      <line x1="0" y1="12" x2="42" y2="12" stroke="#27C93F" strokeWidth="2" markerEnd="url(#mw-arr-1)" />
                    </svg>
                  </div>

                  <div className="fac-fj-card is-goal">
                    <span className="fac-fj-step" style={M}>04 · Complete</span>
                    <b style={D}>Artifact Sync & Export</b>
                    <p style={M}>1-click sync to GitHub repository, Figma canvas, or PDF brief.</p>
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
                Architectural explorations evolving from conventional chat bubbles toward an ambient multi-studio canvas:
              </p>
            </div>

            <div className="fac-voss-wire-grid" style={rise(on, 260, 20)}>
              <div className="fac-voss-wire-card">
                <div className="fac-voss-wire-header">
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span style={M}>Wireframe · Chat Bubble Stream</span>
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
                <p className="fac-voss-wire-caption" style={M}>Iteration 01 — Vertical Chat Stream (Wall of Text Abandoned)</p>
              </div>

              <div className="fac-voss-wire-card">
                <div className="fac-voss-wire-header">
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span style={M}>Wireframe · Modular Studio Canvas</span>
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
                <p className="fac-voss-wire-caption" style={M}>Iteration 02 — Studio Sidebar & Split Artifact Pane (Validated)</p>
              </div>

              <div className="fac-voss-wire-card">
                <div className="fac-voss-wire-header">
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span style={M}>Wireframe · Floating Acoustic Dock</span>
                </div>
                <div className="fac-voss-wire-body">
                  <div className="fac-wire-table-header" />
                  <div className="fac-wire-table-row" />
                  <div className="fac-wire-table-row" />
                  <div className="fac-wire-table-row" />
                </div>
                <p className="fac-voss-wire-caption" style={M}>Iteration 03 — Realtime Voice Pill with FFT Waveform Dock</p>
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
                Dark glassmorphism design system engineered with subtle specular reflections, accessible WCAG AAA contrasts, and calibrated focus states:
              </p>
            </div>

            <div className="fac-ds-studio-wrap" style={rise(on, 260, 20)}>
              <div className="fac-specimen-grid">
                {/* Specimen 1: Inter Display */}
                <div className="fac-specimen-card is-serif">
                  <div className="fac-specimen-top">
                    <span className="fac-specimen-badge" style={M}>STUDIO DISPLAY</span>
                    <span className="fac-specimen-role" style={M}>CANVAS HEADINGS & STUDIO LABELS</span>
                  </div>
                  <div className="fac-specimen-hero">
                    <span className="fac-giant-glyph" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 800 }}>Mw</span>
                    <div className="fac-specimen-metrics" style={M}>
                      <span className="fac-metric-line">Cap-Height · 740</span>
                      <span className="fac-metric-line">Tracking · -0.03em</span>
                      <span className="fac-metric-line">Contrast Ratio · 14.8:1</span>
                    </div>
                  </div>
                  <div className="fac-specimen-footer" style={M}>
                    <span>INTER DISPLAY</span>
                    <span>CALM AMBIENT LEGIBILITY</span>
                  </div>
                </div>

                {/* Specimen 2: Geist Mono */}
                <div className="fac-specimen-card is-sans">
                  <div className="fac-specimen-top">
                    <span className="fac-specimen-badge" style={M}>GEIST MONO</span>
                    <span className="fac-specimen-role" style={M}>STREAM TELEMETRY & LATENCY</span>
                  </div>
                  <div className="fac-specimen-hero">
                    <span className="fac-giant-glyph" style={{ fontFamily: 'monospace' }}>118ms</span>
                    <div className="fac-specimen-metrics" style={M}>
                      <span className="fac-metric-line">Tabular Numerals · 100%</span>
                      <span className="fac-metric-line">Realtime Audio HUD</span>
                      <span className="fac-metric-line">Acoustic Telemetry Stream</span>
                    </div>
                  </div>
                  <div className="fac-specimen-footer" style={M}>
                    <span>GEIST MONO</span>
                    <span>SUB-150MS CODE TELEMETRY</span>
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
                    onClick={() => setTypeTesterText('Thoughtful ambient intelligence crafted for daily thinking.')}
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
                      <span className="fac-caliper-tag">Studio Canvas</span>
                    </div>
                    <div
                      className="fac-scale-sample"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: 'clamp(28px, 4.2vw, 54px)',
                        fontWeight: typeTesterWeight,
                        lineHeight: 0.95,
                        letterSpacing: '-0.03em',
                        color: '#6366F1',
                      }}
                    >
                      {typeTesterText || 'Thoughtful ambient intelligence crafted for daily thinking.'}
                    </div>
                  </div>

                  <div className="fac-scale-row">
                    <div className="fac-scale-caliper" style={M}>
                      <b>Headline 32px</b>
                      <span>LH 1.10 · -0.02em</span>
                      <span className="fac-caliper-tag">Studio Header</span>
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
                      {typeTesterText || 'Thoughtful ambient intelligence crafted for daily thinking.'}
                    </div>
                  </div>

                  <div className="fac-scale-row">
                    <div className="fac-scale-caliper" style={M}>
                      <b>Body 16px</b>
                      <span>LH 1.55 · Normal</span>
                      <span className="fac-caliper-tag">Prose Reading</span>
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
                      {typeTesterText || 'Thoughtful ambient intelligence crafted for daily thinking.'} — Clean typographic hierarchy engineered to reduce eye strain across long focus sessions.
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
                      CLAUDE-3.5-SONNET · SUB-150MS · FFT ACOUSTIC SPECTRUM · VERIFIED 2025
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION C: LIVING COLOR TOKEN STUDIO */}
              <div className="fac-color-studio-wrap" style={{ marginTop: '36px' }}>
                <div className="fac-color-studio-header">
                  <div>
                    <span className="fac-waterfall-badge" style={M}>COLOR TOKEN ARCHITECTURE</span>
                    <h4 style={D}>Dark Glassmorphic Palette</h4>
                  </div>
                  <p style={{ ...M, fontSize: '12px', color: 'var(--mv-mut)' }}>
                    {copiedColor ? `✓ Copied ${copiedColor} to clipboard!` : 'Click any swatch card to copy its Hex token code'}
                  </p>
                </div>

                <div className="fac-color-cards-grid">
                  {[
                    {
                      name: 'Cosmic Obsidian',
                      role: 'CANVAS BACKGROUND',
                      hex: '#090A0F',
                      rgb: '9, 10, 15',
                      contrast: 'AAA 18.2:1',
                      desc: 'Deep cosmic void eliminating visual distraction during thinking.',
                      fg: '#F9F7F6',
                      ramps: ['#040507', '#090A0F', '#13151F', '#1E2231'],
                    },
                    {
                      name: 'Iridescent Indigo',
                      role: 'PRIMARY INTELLIGENCE',
                      hex: '#6366F1',
                      rgb: '99, 102, 241',
                      contrast: 'AAA 9.8:1',
                      desc: 'Atmospheric indigo accent highlighting active reasoning states.',
                      fg: '#FFFFFF',
                      ramps: ['#4338CA', '#4F46E5', '#6366F1', '#818CF8'],
                    },
                    {
                      name: 'Acoustic Rose',
                      role: 'VOICE FFT WAVEFORM',
                      hex: '#EC4899',
                      rgb: '236, 72, 153',
                      contrast: 'AAA 8.2:1',
                      desc: 'Resonant rose accent for real-time vocal amplitude indicators.',
                      fg: '#FFFFFF',
                      ramps: ['#BE185D', '#DB2777', '#EC4899', '#F472B6'],
                    },
                    {
                      name: 'Emerald Logic',
                      role: 'CODE EXECUTION VERIFIED',
                      hex: '#10B981',
                      rgb: '16, 185, 129',
                      contrast: 'AAA 9.1:1',
                      desc: 'Confirmed test suite executions and clean AST syntax runs.',
                      fg: '#090A0F',
                      ramps: ['#047857', '#059669', '#10B981', '#34D399'],
                    },
                    {
                      name: 'Amber Reasoning',
                      role: 'DEEP THOUGHT PROCESSING',
                      hex: '#F59E0B',
                      rgb: '245, 158, 11',
                      contrast: 'AAA 7.9:1',
                      desc: 'Reflective warmth signaling multi-step tree-of-thought synthesis.',
                      fg: '#090A0F',
                      ramps: ['#B45309', '#D97706', '#F59E0B', '#FBBF24'],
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
                Browse through high-resolution production screens crafted for the Morrow AI multimodal intelligence suite:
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
                        morrow://studio/{screen.id}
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
                          1440 × 900 · STUDIO DESKTOP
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
              12. INTERACTIVE AI VOICE & LATENCY LAB
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Multimodal *Voice Lab*', 11)}
            <div className="mvcs-body">
              <p>
                Interactive telemetry simulator illustrating how real-time acoustic feedback and model routing optimize latency:
              </p>
            </div>

            <div className="fac-voss-proto-widget" style={rise(on, 260, 20)}>
              <div className="fac-voss-grid-2">
                {/* Left: Inputs */}
                <div>
                  <p className="mvcs-k" style={M}>Select Intelligence Model</p>

                  <div style={{ marginTop: '16px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                      {Object.entries(modelSpecs).map(([k, m]) => (
                        <button
                          key={k}
                          onClick={() => setSelectedModel(k)}
                          style={{
                            padding: '10px 12px',
                            borderRadius: '8px',
                            background: selectedModel === k ? '#141210' : '#FFF',
                            color: selectedModel === k ? m.color : '#141210',
                            border: `1.5px solid ${selectedModel === k ? m.color : 'rgba(0,0,0,0.1)'}`,
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontSize: '12px',
                          }}
                        >
                          <b style={{ ...M, display: 'block' }}>{m.name}</b>
                          <span style={{ fontSize: '10px', opacity: 0.8 }}>{m.speed}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ marginTop: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ ...M, fontSize: '13px' }}>Reasoning Depth & Context Tokens:</span>
                      <b style={{ ...D, fontSize: '18px', color: activeModel.color }}>{reasoningDepth}% Depth</b>
                    </div>
                    <input
                      type="range"
                      min="20"
                      max="100"
                      value={reasoningDepth}
                      onChange={(e) => setReasoningDepth(Number(e.target.value))}
                      className="fac-proto-slider"
                    />
                  </div>

                  {/* Audio Waveform Simulator */}
                  <div style={{ marginTop: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span style={{ ...M, fontSize: '13px' }}>Acoustic Waveform HUD (Fast Fourier Transform)</span>
                      <button
                        onClick={() => setVoicePlaybackActive(!voicePlaybackActive)}
                        style={{
                          background: 'none',
                          border: '1px solid rgba(0,0,0,0.15)',
                          borderRadius: '4px',
                          padding: '3px 8px',
                          fontSize: '11px',
                          cursor: 'pointer',
                          ...M,
                        }}
                      >
                        {voicePlaybackActive ? 'Pause Wave' : 'Simulate Voice'}
                      </button>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '48px', background: '#090A0F', padding: '8px 12px', borderRadius: '6px' }}>
                      {[40, 75, 95, 60, 85, 100, 70, 50, 90, 65, 80, 45, 95, 60].map((h, i) => (
                        <span
                          key={i}
                          style={{
                            flex: 1,
                            height: voicePlaybackActive ? `${h}%` : '15%',
                            backgroundColor: activeModel.color,
                            borderRadius: '2px',
                            transition: 'height 0.2s ease',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Summary */}
                <div>
                  <p className="mvcs-k" style={M}>Measured Latency & Telemetry</p>

                  <div className="fac-proto-summary" style={{ marginTop: '16px' }}>
                    <div className="fac-proto-stat-row fac-total-row">
                      <span style={{ ...D, fontSize: '18px' }}>Round-Trip Latency:</span>
                      <b style={{ ...D, fontSize: '32px', color: activeModel.color }}>
                        {dynamicLatency}ms
                      </b>
                    </div>
                    <div className="fac-proto-stat-row">
                      <span style={M}>Context Window:</span>
                      <b style={M}>{activeModel.contextTokens} Tokens</b>
                    </div>
                    <div className="fac-proto-stat-row fac-highlight-row">
                      <span style={M}>Streaming Throughput:</span>
                      <b style={{ ...M, color: '#10B981' }}>94 Tokens / Second</b>
                    </div>
                    <div className="fac-proto-stat-row">
                      <span style={M}>Perceptual Quality:</span>
                      <b style={M}>Ultra-Responsive Ambient Flow</b>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              13. ATTENTION & FIXATION HEATMAP
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Visual Attention *Heatmap*', 12)}
            <div className="mvcs-body">
              <p>
                Eye-tracking analysis demonstrating how the central ambient glass orb and floating acoustic voice dock capture 88% of initial focal gaze:
              </p>
            </div>

            <div className="fac-voss-heatmap-box" style={rise(on, 260, 20)}>
              <div className="fac-heatmap-toggle-bar">
                <div>
                  <p className="mvcs-k" style={M}>Eye-Tracking Fixation Density</p>
                  <h4 style={D}>Ambient Studio Canvas · 28,000 Usability Sessions</h4>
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
                  src="/morrow.png"
                  alt="Morrow AI Platform Heatmap"
                  className="fac-heatmap-base-img"
                />
                {showHeatmap && (
                  <div className="fac-heatmap-overlay" aria-hidden="true">
                    <div className="fac-hotspot fac-hotspot-1" style={{ top: '32%', left: '50%', transform: 'translate(-50%, -50%)' }}>
                      <span className="fac-hotspot-core" />
                      <span className="fac-hotspot-label" style={M}>88% Density · Central Ambient Glass Orb</span>
                    </div>
                    <div className="fac-hotspot fac-hotspot-2" style={{ bottom: '18%', left: '50%', transform: 'translate(-50%, 0)' }}>
                      <span className="fac-hotspot-core" />
                      <span className="fac-hotspot-label" style={M}>72% Density · Sub-150ms Acoustic Voice Dock</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="fac-voss-grid-3" style={{ marginTop: '24px' }}>
                <div className="fac-heatmap-metric">
                  <span className="fac-heat-dot is-red" />
                  <div>
                    <b style={D}>88% Central Anchor Focus</b>
                    <p style={M}>Organic iridescent glass orb establishes immediate calm spatial orientation.</p>
                  </div>
                </div>
                <div className="fac-heatmap-metric">
                  <span className="fac-heat-dot is-orange" />
                  <div>
                    <b style={D}>0.2s Acoustic Dock Reach</b>
                    <p style={M}>Non-intrusive bottom dock invites natural speech with zero cognitive friction.</p>
                  </div>
                </div>
                <div className="fac-heatmap-metric">
                  <span className="fac-heat-dot is-blue" />
                  <div>
                    <b style={D}>Zero Surface Clutter</b>
                    <p style={M}>Studio drawers and split panes remain discreet until summoned by voice or shortcut.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              14. RATING & REVIEW PRESS CLIPPING
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Cognitive Labs *Commendation*', 13)}
            <div style={{ display: 'grid', placeItems: 'center', marginTop: '24px' }}>
              <div className="fac-press-clipping is-center-review" style={rise(on, 260, 20)}>
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(10) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(15) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>NO. 07 · MULTIMODAL INTELLIGENCE COMMENDATION</span>
                    <span>MORROW COGNITIVE LABS · 2025</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    Morrow AI transformed our team's creative velocity. By replacing sterile chatbot windows with an ambient studio and sub-150ms acoustic feedback, Sheelash created a product that feels less like software and more like an extension of your own mind.
                  </blockquote>
                  <figcaption className="fac-clipping-byline">
                    <div className="fac-avatar-circle" style={{ background: '#6366F1' }}>KS</div>
                    <div>
                      <cite style={{ ...D, fontWeight: 760, fontStyle: 'normal' }}>Dr. Kieran Sterling, PhD</cite>
                      <p style={M}>VP OF MULTIMODAL AI · MORROW COGNITIVE LABS INC.</p>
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
            href="/work/fresh-art-club"
            aria-label="Next Project: Fresh Art Club"
            style={{ '--sw': 1, '--ir': 1 }}
          >
            <span className="mvcs-ncv">
              <img
                src="/portfolio/fresh art club/featurefac.png"
                alt="Next Project: Fresh Art Club"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </span>
            <span className="mvcs-ldr" aria-hidden="true">
              <span className="mvcs-num" style={{ ...D }}>04</span>
              <em style={M}>Roll on · 04</em>
            </span>
            <span className="mvcs-open" style={M} aria-hidden="true">
              Open case ↗
            </span>
          </a>

          <div className="mvcs-nt">
            <p className="mvcs-nm" style={M}>Next Case · Curated Art Marketplace</p>
            <h2 className="mvcs-nn" style={{ ...D, fontWeight: 800 }}>
              Fresh Art Club
            </h2>
            <p className="mvcs-ns" style={B}>
              Comprehensive editorial marketplace product design and design system for independent artists and contemporary collectors.
            </p>
            <div className="mvcs-btns">
              <Btn href="/work/fresh-art-club" label="Launch Case Study" kind="solid" arrow={true} />
              <Btn href="/work" label="All Projects" kind="ghost" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
