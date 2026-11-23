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

export default function MvEasyRideCase(props = {}) {
  const {
    backLabel = 'All work',
    backLink = '/work',
    rollLabel = 'Frame',
    sheetTitle = 'Call sheet',
    sheetNo = 'Prod. No. 06',
    directorLabel = 'Lead Product Designer',
    stamp = 'Shipped 2024',
    coverTag = 'A-cam · easyride',
  } = props;

  const c = colorsOf(props);
  const { D, B, M } = fontsOf(props);
  const site = siteData;

  const root = useRef(null);
  const on = useOn(root, true, false, 0.02);
  useMagnet(root, true);

  // Interactive Fare & Telemetry Simulator State
  const [tripDistance, setTripDistance] = useState(8.5);
  const [rideClass, setRideClass] = useState('comfort');
  const [surgeMultiplier, setSurgeMultiplier] = useState(1.0);

  const classRates = {
    standard: { base: 3.5, perKm: 1.6, etaMin: 3, label: 'Standard Hatch', color: '#FFC000' },
    comfort: { base: 5.0, perKm: 2.2, etaMin: 2, label: 'Comfort Sedan', color: '#38BDF8' },
    xl: { base: 8.0, perKm: 3.1, etaMin: 5, label: 'XL 6-Seater', color: '#A855F7' },
    executive: { base: 12.0, perKm: 4.5, etaMin: 4, label: 'Executive Black', color: '#10B981' },
  };

  const activeRate = classRates[rideClass];
  const calculatedFare = Math.round(
    (activeRate.base + tripDistance * activeRate.perKm) * surgeMultiplier
  );
  const calculatedDuration = Math.round(tripDistance * 2.8 + 4);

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
  const [typeTesterText, setTypeTesterText] = useState('Seamless Urban Mobility & Rapid Dispatch');
  const [typeTesterWeight, setTypeTesterWeight] = useState(700);
  const [copiedColor, setCopiedColor] = useState(null);

  const handleCopyColor = (hex) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(hex);
      setCopiedColor(hex);
      setTimeout(() => setCopiedColor(null), 2000);
    }
  };

  const figmaProtoLink =
    'https://www.figma.com/proto/1TFs4DZwCpK711jsltQydt/EASYRIDE-%E2%80%94-COMPLETE-PRODUCT-DESIGN?page-id=0%3A1&node-id=2010-7505&viewport=-13%2C72%2C0.12&t=wug9sgDhKa1j41sD-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2010%3A7505&show-proto-sidebar=1';

  // Design Tools for Luggage Tags
  const designTags = [
    { name: 'Figma', code: 'DESIGN SYSTEM · 01' },
    { name: 'FigJam', code: 'DISPATCH FLOWS · 02' },
    { name: 'Maze Testing', code: 'THUMB REACH · 03' },
    { name: 'Google Maps API', code: 'TELEMETRY · 04' },
    { name: 'Micro-Interactions', code: 'HAPTICS · 05' },
    { name: 'Tokens Studio', code: 'VARIABLES · 06' },
    { name: 'Contrast Suite', code: 'WCAG AAA · 07' },
  ];

  // Code & Architecture Tools for Luggage Tags
  const codeTags = [
    { name: 'React Native', code: 'MOBILE · 08' },
    { name: 'Swift Tokens', code: 'IOS NATIVE · 09' },
    { name: 'Mapbox SDK', code: 'VECTOR ENGINE · 10' },
    { name: 'WebSockets', code: 'TELEMETRY · 11' },
    { name: 'Tailwind Mobile', code: 'STYLES · 12' },
    { name: 'Dynamic Island', code: 'LOCKSCREEN · 13' },
  ];

  const screens = [
    {
      id: 'passenger-home',
      title: 'Passenger Home & Real-Time Map Telemetry',
      category: 'passenger',
      src: '/easyride.png',
      caption: 'High-energy vector map view with nearby driver pins, dynamic search bar, bottom-sheet tier selector, and saved home/work shortcuts.',
    },
    {
      id: 'tier-selection',
      title: 'Ride Tier Selection & Transparent Surge Breakdown',
      category: 'booking',
      src: '/portfolio/EasyRide/main.png',
      caption: 'Comparative vehicle cards (Standard, Comfort, XL, Executive) with upfront price locks, driver ETA countdowns, and carbon offset badges.',
    },
    {
      id: 'driver-hud',
      title: 'Driver HUD & Rapid 15s Dispatch Queue',
      category: 'driver',
      src: '/easyride.png',
      caption: 'Ergonomic in-cab HUD displaying incoming ride requests with trip distance, estimated earnings, passenger rating, and 15s accept circular timer.',
    },
    {
      id: 'safety-center',
      title: 'Safety Center & Live SOS Location Sharing',
      category: 'safety',
      src: '/portfolio/EasyRide/main.png',
      caption: 'One-touch emergency assistance, trusted contact trip sharing, audio recording verification, and 24/7 incident response hotline.',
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
      aria-label="EasyRide — Product Design Case Study"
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
              {rollLabel} <b>06</b> / 07
            </span>
          </div>

          <div className="mvcs-hero">
            <div className="mvcs-hl">
              <Eyebrow
                text="CASE 06 — URBAN MOBILITY & FLEET DISPATCH"
                on={on}
                M={M}
                delay={80}
              />
              <Head
                text="EasyRide"
                tag="h1"
                on={on}
                D={D}
                size="clamp(40px,5.4vw,76px)"
                lh={0.96}
                delay={140}
                step={80}
                style={{ fontWeight: 800, fontStretch: '100%', color: '#FFC000' }}
                className="mvcs-h1"
              />
              <p className="mvcs-hero-sub" style={{ ...B, ...rise(on, 220, 14) }}>
                Dual-app urban mobility and ride-hailing ecosystem connecting commuters with fleet drivers through 48 high-contrast screens, sub-3-second booking flows, and live route telemetry.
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
                <div><dt>Production</dt><dd>EasyRide</dd></div>
                <div><dt>Client</dt><dd>EasyRide Mobility Technologies Inc.</dd></div>
                <div><dt>Domain</dt><dd>Urban Mobility & Fleet Logistics</dd></div>
                <div><dt>Deliverables</dt><dd>48 Screens, Dual App System, Prototype</dd></div>
                <div><dt>Year</dt><dd>2024</dd></div>
                <div><dt>Role</dt><dd>Lead Product Designer</dd></div>
                <div><dt>Team</dt><dd>Lead Designer (Me), 4 Mobile Devs, PM</dd></div>
                <div><dt>Stack</dt><dd>Figma, FigJam, React Native, Mapbox, Swift</dd></div>
              </dl>
              <div className="mvcs-actions">
                <Btn
                  href={figmaProtoLink}
                  label="Figma Prototype"
                  kind="quiet"
                  arrow={true}
                  sub="Mobile Prototype"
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
              src="/easyride.png"
              alt="EasyRide Mobility App Preview"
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
                A frictionless dual-app ecosystem connecting urban commuters with fleet drivers through sub-3s booking flows and zero-distraction driver HUDs.
              </p>
            </div>
            <div className="mvcs-stat">
              <p className="mvcs-k" style={M}>Core Outcome</p>
              <p className="mvcs-big" style={{ ...D, color: '#FFC000' }}>2.8s</p>
              <p className="mvcs-bl">Booking flow velocity from app launch to confirmed driver dispatch.</p>
            </div>
          </div>

          {/* The Brief */}
          <div className="mvcs-ch">
            {h2('The *Brief*', 0)}
            <div className="mvcs-body">
              <p>
                EasyRide set out to solve the pervasive friction points in urban ride-hailing: opaque surge pricing, erratic driver wait times, and cluttered mobile interfaces that require cognitive gymnastics while walking through crowded subway stations.
              </p>
              <p>
                As Lead Product Designer, I directed the UX strategy and UI architecture across two distinct mobile applications: a lightning-fast passenger experience optimized for one-handed thumb navigation, and a high-contrast driver application built for glanceability and zero-distraction cab mounting.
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
                  <b>Contextual Ride-Alongs & Commuter Field Research</b>
                  <p>Shadowed 18 commuters and 12 fleet drivers in live traffic to map ergonomic thumb zones, driver distraction triggers, and surge friction points.</p>
                </div>
              </li>
              <li>
                <span style={M}>02</span>
                <div>
                  <b>Dual Ecosystem Information Architecture</b>
                  <p>Structured concurrent passenger and driver apps sharing a unified telemetry stream, live route vector rendering, and dynamic 15s dispatch queues.</p>
                </div>
              </li>
              <li>
                <span style={M}>03</span>
                <div>
                  <b>High-Contrast Mobile Design System</b>
                  <p>Authored 48 production screens, high-contrast dark-mode vehicle tokens, and 64px glanceable tap targets meeting WCAG AAA requirements.</p>
                </div>
              </li>
              <li>
                <span style={M}>04</span>
                <div>
                  <b>Interactive Figma Prototype & React Native Handoff</b>
                  <p>Constructed complete interactive mobile prototypes with micro-interactions and handed off zero-drift tokens for iOS Swift and React Native development.</p>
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
                The complete design toolchain, prototyping software, and production code stack leveraged to build and deploy EasyRide.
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
            {h2('The Core *Friction*', 3)}
            <div className="mvcs-body">
              <p>
                Through contextual ride-alongs and user interviews across 3 metropolitan hubs, we isolated 3 critical systemic bottlenecks that degraded both rider trust and driver retention:
              </p>
            </div>

            <div className="fac-clipping-grid-3" style={rise(on, 260, 20)}>
              <div className="fac-press-clipping is-tilt-left">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(1) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(4) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>BOTTLENECK · 01</span>
                    <span>COMMUTER TRUST</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    Surge Shock & Hidden Fees
                  </blockquote>
                  <p className="fac-clipping-text">
                    Users repeatedly cancelled booking sessions when base fares jumped arbitrarily at checkout. Legacy apps obscured surge breakdown until the final confirmation step, driving 62% abandonment.
                  </p>
                  <div className="fac-clipping-by" style={M}>
                    <span>OUTCOME</span>
                    <b>100% Upfront Price Guarantee</b>
                  </div>
                </div>
              </div>

              <div className="fac-press-clipping is-tilt-right">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(2) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(5) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>BOTTLENECK · 02</span>
                    <span>SAFETY DISTRACTION</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    Driver Cognitive Overload
                  </blockquote>
                  <p className="fac-clipping-text">
                    Existing driver apps flashed 8+ pieces of tiny text during incoming requests, forcing drivers to take their eyes off traffic for 4.2 seconds to evaluate route profitability.
                  </p>
                  <div className="fac-clipping-by" style={M}>
                    <span>OUTCOME</span>
                    <b>15s High-Contrast HUD (64px Taps)</b>
                  </div>
                </div>
              </div>

              <div className="fac-press-clipping is-tilt-center">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(3) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(6) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>BOTTLENECK · 03</span>
                    <span>COORDINATION DRIFT</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    Pickup Coordinate Drift
                  </blockquote>
                  <p className="fac-clipping-text">
                    Inaccurate GPS pinpointing caused riders and drivers to end up on opposite sides of busy multi-lane boulevards, causing 6-minute delays and 34% phone calls.
                  </p>
                  <div className="fac-clipping-by" style={M}>
                    <span>OUTCOME</span>
                    <b>Geofenced Doorway Snap Points</b>
                  </div>
                </div>
              </div>
            </div>

            {/* Matrix Table */}
            <div className="fac-voss-box" style={{ marginTop: '36px', ...rise(on, 300, 20) }}>
              <p className="mvcs-k" style={{ ...M, marginBottom: '16px' }}>Mobility Dispatch & Telemetry Benchmark</p>
              <div className="fac-voss-table-wrap">
                <table className="fac-voss-table" style={M}>
                  <thead>
                    <tr>
                      <th>Platform</th>
                      <th>Dispatch Speed</th>
                      <th>Pricing Transparency</th>
                      <th>Driver Acceptance</th>
                      <th>Thumb Accessibility</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><b>Legacy Rideshare A</b></td>
                      <td>8–12 Seconds</td>
                      <td>Opaque Multiplier</td>
                      <td>68% Completion</td>
                      <td>Poor (Top-Heavy Search)</td>
                    </tr>
                    <tr>
                      <td><b>Legacy Rideshare B</b></td>
                      <td>6–9 Seconds</td>
                      <td>Surge at Confirmation</td>
                      <td>74% Completion</td>
                      <td>Average (Nested Modals)</td>
                    </tr>
                    <tr className="fac-voss-row-highlight">
                      <td><b>EasyRide</b></td>
                      <td><b>2.8 Seconds</b></td>
                      <td><span className="fac-pill-green">100% Upfront Locked</span></td>
                      <td><span className="fac-pill-green">+38% Acceptance</span></td>
                      <td><b>Bottom-Sheet 98% Thumb Arc</b></td>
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
                Field research and live telemetry recordings uncovered distinct user behaviors between commuters hurrying to morning appointments and fleet drivers operating 8-hour shifts:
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
                    <li>“I'm walking down subway stairs holding an umbrella; I can't reach the top of my phone.”</li>
                    <li>“Just tell me the exact price right now so I don't get surprised after tapping confirm.”</li>
                    <li>“When driving 45 mph, I can't read tiny text. Show me big numbers and green buttons.”</li>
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
                    <li>“Is this driver 2 minutes away or is the app faking the vehicle animation on the map?”</li>
                    <li>“If I accept this ride, will the destination trap me in heavy gridlock for 40 minutes?”</li>
                    <li>“Is the live SOS button verified with local emergency operators or just an audio recorder?”</li>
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
                    <li>Taps 1-touch saved home/work shortcuts immediately upon opening the app.</li>
                    <li>Keeps driver app mounted on air vent; uses peripheral glance to assess net pay.</li>
                    <li>Immediately shares live trip tracking link with family when riding late at night.</li>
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
                    <li><b>Riders:</b> Reassured by guaranteed upfront pricing with zero unexpected checkout spikes.</li>
                    <li><b>Drivers:</b> Respected by clear net payout calculations and generous 15s accept windows.</li>
                    <li><b>Safety:</b> Relaxed knowing continuous telemetry monitors route deviation automatically.</li>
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
              {/* Persona 1: Maya Rodriguez */}
              <div className="fac-press-clipping is-tilt-left">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(8) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(11) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>NO. 01 · PERSONA</span>
                    <span>MANHATTAN · STRATEGY CONSULTANT</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    When my flight lands at 11 PM, I don’t want to read a pricing thesis. I want to tap one button and know my driver is at Door 3.
                  </blockquote>
                  <figcaption className="fac-clipping-byline">
                    <div className="fac-avatar-circle">MR</div>
                    <div>
                      <cite style={{ ...D, fontWeight: 760, fontStyle: 'normal' }}>Maya Rodriguez, 29</cite>
                      <p style={M}>Senior Strategy Consultant &middot; Daily Urban Commuter</p>
                    </div>
                  </figcaption>
                  <div className="fac-persona-spec" style={M}>
                    <div><span>GOAL</span><b>Fast 1-Tap Booking</b></div>
                    <div><span>NEED</span><b>Sub-3s Dispatch</b></div>
                    <div><span>IMPACT</span><b>Locked Comfort Pricing & Quick Doorway Pin</b></div>
                  </div>
                </div>
              </div>

              {/* Persona 2: Tariq Chen */}
              <div className="fac-press-clipping is-tilt-right">
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(9) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(12) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>NO. 02 · PERSONA</span>
                    <span>BROOKLYN · FLEET PARTNER</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    Show me the net money, the destination neighborhood, and give me a big button I can tap without squinting while I drive.
                  </blockquote>
                  <figcaption className="fac-clipping-byline">
                    <div className="fac-avatar-circle" style={{ background: '#FFC000', color: '#111' }}>TC</div>
                    <div>
                      <cite style={{ ...D, fontWeight: 760, fontStyle: 'normal' }}>Tariq Chen, 44</cite>
                      <p style={M}>Full-Time Fleet Partner &middot; 4.98 Star Rating</p>
                    </div>
                  </figcaption>
                  <div className="fac-persona-spec" style={M}>
                    <div><span>GOAL</span><b>Maximize Net Payout</b></div>
                    <div><span>NEED</span><b>Glanceable 15s HUD</b></div>
                    <div><span>IMPACT</span><b>+38% Driver Acceptance Rate</b></div>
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
                Dual ecosystem mapping organizing passenger and driver features into coherent, thumb-optimized navigational hierarchies:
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
                  onClick={() => setActiveIaBranch('passenger')}
                  className={`fac-ia-filter-btn ${activeIaBranch === 'passenger' ? 'is-active' : ''}`}
                  style={M}
                >
                  01 · Passenger Experience
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIaBranch('driver')}
                  className={`fac-ia-filter-btn ${activeIaBranch === 'driver' ? 'is-active' : ''}`}
                  style={M}
                >
                  02 · Fleet Driver HUD
                </button>
              </div>

              <div className="fac-ia-root-wrap">
                <div className="fac-ia-node is-root">
                  <div className="fac-ia-badge-row">
                    <span className="fac-ia-level-pill" style={M}>LEVEL 0 · ROOT ARCHITECTURE</span>
                    <span className="fac-ia-status-pill" style={M}>MOBILITY CORE</span>
                  </div>
                  <h3 style={D}>EasyRide Dual Ecosystem</h3>
                  <p style={M}>Synchronized WebSocket Telemetry & Route Vector Engine</p>
                </div>

                <div className="fac-ia-stem-trunk" />
                <div className="fac-ia-branch-distributor">
                  <span className="fac-ia-branch-joint joint-1" />
                  <span className="fac-ia-branch-joint joint-2" />
                </div>
              </div>

              <div className="fac-ia-pillars-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                {/* Pillar 1: Passenger */}
                <div className={`fac-ia-pillar-card ${activeIaBranch === 'all' || activeIaBranch === 'passenger' ? 'is-active' : 'is-dimmed'}`}>
                  <div className="fac-ia-connector-top" />
                  <div className="fac-ia-pillar-header">
                    <span className="fac-ia-level-tag" style={M}>L1 · PILLAR 01</span>
                    <h4 style={D}>Passenger Mobile App</h4>
                    <p style={M}>Commuter Discovery & Live Telemetry</p>
                  </div>

                  <div className="fac-ia-submodules-list">
                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">├─</span>
                        <b style={D}>Map Search & Cockpit</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Nearby Driver Pins</span>
                        <span>1-Touch Search Bar</span>
                        <span>Saved (Home/Work)</span>
                      </div>
                    </div>

                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">├─</span>
                        <b style={D}>Ride Class Bottom Sheet</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Standard Hatch</span>
                        <span>Comfort Sedan</span>
                        <span>XL 6-Seater</span>
                        <span>Executive Black</span>
                      </div>
                    </div>

                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">└─</span>
                        <b style={D}>Active Telemetry & Safety</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Driver Verification</span>
                        <span>Live GPS Telemetry</span>
                        <span>Emergency SOS Sharing</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pillar 2: Driver */}
                <div className={`fac-ia-pillar-card ${activeIaBranch === 'all' || activeIaBranch === 'driver' ? 'is-active' : 'is-dimmed'}`}>
                  <div className="fac-ia-connector-top" />
                  <div className="fac-ia-pillar-header">
                    <span className="fac-ia-level-tag" style={M}>L1 · PILLAR 02</span>
                    <h4 style={D}>Driver Fleet HUD</h4>
                    <p style={M}>In-Cab Dispatch & Turn-by-Turn</p>
                  </div>

                  <div className="fac-ia-submodules-list">
                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">├─</span>
                        <b style={D}>15s Dispatch Queue</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>High-Contrast Net Pay</span>
                        <span>Circular Timer HUD</span>
                        <span>64px Single Tap Accept</span>
                      </div>
                    </div>

                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">├─</span>
                        <b style={D}>Turn-by-Turn Navigation</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Lane Guidance</span>
                        <span>Dynamic Toll Routing</span>
                        <span>Audio Readout Overlays</span>
                      </div>
                    </div>

                    <div className="fac-ia-submodule">
                      <div className="fac-ia-sub-header">
                        <span className="fac-ia-tree-branch">└─</span>
                        <b style={D}>Earnings Telemetry</b>
                      </div>
                      <div className="fac-ia-leaf-pills" style={M}>
                        <span>Daily Goal Progress</span>
                        <span>Instant Bank Cash-out</span>
                        <span>Fuel Economy Metrics</span>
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
                Visualizing the critical path from passenger ride request to driver dispatch and safe completion in a FigJam board:
              </p>
            </div>

            <div className="fac-figjam-board" style={rise(on, 260, 20)}>
              <div className="fac-figjam-header">
                <span className="fac-figjam-logo" style={M}>FigJam Board · End-to-End Mobility Dispatch Flow</span>
                <div className="fac-figjam-legend" style={M}>
                  <span className="fac-legend-item"><b className="fac-dot is-green" /> Entry / Location</span>
                  <span className="fac-legend-item"><b className="fac-dot is-blue" /> Tier Comparison</span>
                  <span className="fac-legend-item"><b className="fac-dot is-yellow" /> 15s Queue</span>
                  <span className="fac-legend-item"><b className="fac-dot is-purple" /> Active Ride</span>
                </div>
              </div>

              <div className="fac-figjam-track">
                <p className="mvcs-k" style={{ ...M, color: 'var(--mv-ink)' }}>Flow A · Passenger Request to Confirmed Driver Match</p>
                <div className="fac-figjam-diagram">
                  <div className="fac-fj-card is-start">
                    <span className="fac-fj-step" style={M}>01 · Destination</span>
                    <b style={D}>Location Search</b>
                    <p style={M}>Autocompletes destination in &lt;1.5s with smart recents.</p>
                  </div>

                  <div className="fac-fj-connector">
                    <svg viewBox="0 0 48 24" width="48" height="24" className="fac-fj-arrow-svg">
                      <defs>
                        <marker id="er-arr-1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                          <polygon points="0 0, 6 3, 0 6" fill="#F2923A" />
                        </marker>
                      </defs>
                      <line x1="0" y1="12" x2="42" y2="12" stroke="#F2923A" strokeWidth="2" strokeDasharray="3 3" markerEnd="url(#er-arr-1)" />
                    </svg>
                  </div>

                  <div className="fac-fj-card is-process">
                    <span className="fac-fj-step" style={M}>02 · Selection</span>
                    <b style={D}>Tier Comparison</b>
                    <p style={M}>Side-by-side vehicle cards with locked upfront fares and ETAs.</p>
                  </div>

                  <div className="fac-fj-connector">
                    <svg viewBox="0 0 48 24" width="48" height="24" className="fac-fj-arrow-svg">
                      <line x1="0" y1="12" x2="42" y2="12" stroke="#F2923A" strokeWidth="2" strokeDasharray="3 3" markerEnd="url(#er-arr-1)" />
                    </svg>
                  </div>

                  <div className="fac-fj-card is-decision">
                    <span className="fac-fj-step" style={M}>03 · Match</span>
                    <b style={D}>15s Dispatch Queue</b>
                    <p style={M}>Nearest optimal driver matched; automated fallback if timed out.</p>
                  </div>

                  <div className="fac-fj-connector">
                    <svg viewBox="0 0 48 24" width="48" height="24" className="fac-fj-arrow-svg">
                      <line x1="0" y1="12" x2="42" y2="12" stroke="#27C93F" strokeWidth="2" markerEnd="url(#er-arr-1)" />
                    </svg>
                  </div>

                  <div className="fac-fj-card is-goal">
                    <span className="fac-fj-step" style={M}>04 · Dispatched</span>
                    <b style={D}>Live Route Telemetry</b>
                    <p style={M}>Live car movement, license verification, and SOS safety sharing.</p>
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
                Low-fidelity architectural explorations focusing on bottom-sheet reachability and reducing thumb travel distance:
              </p>
            </div>

            <div className="fac-voss-wire-grid" style={rise(on, 260, 20)}>
              <div className="fac-voss-wire-card">
                <div className="fac-voss-wire-header">
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span style={M}>Wireframe · Top-Heavy Search</span>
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
                <p className="fac-voss-wire-caption" style={M}>Iteration 01 — Top Search Bar (40% Thumb Strain)</p>
              </div>

              <div className="fac-voss-wire-card">
                <div className="fac-voss-wire-header">
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span style={M}>Wireframe · Bottom Sheet UI</span>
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
                <p className="fac-voss-wire-caption" style={M}>Iteration 02 — Natural Thumb Sheet (Validated)</p>
              </div>

              <div className="fac-voss-wire-card">
                <div className="fac-voss-wire-header">
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span className="fac-voss-wire-dot" />
                  <span style={M}>Wireframe · Driver In-Cab HUD</span>
                </div>
                <div className="fac-voss-wire-body">
                  <div className="fac-wire-table-header" />
                  <div className="fac-wire-table-row" />
                  <div className="fac-wire-table-row" />
                  <div className="fac-wire-table-row" />
                </div>
                <p className="fac-voss-wire-caption" style={M}>Iteration 03 — Glanceable 64px Tap Target Queue</p>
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
                A high-contrast design system optimized for high daylight visibility and low-glare nighttime cabin driving:
              </p>
            </div>

            <div className="fac-ds-studio-wrap" style={rise(on, 260, 20)}>
              <div className="fac-specimen-grid">
                {/* Specimen 1: Inter Display */}
                <div className="fac-specimen-card is-serif">
                  <div className="fac-specimen-top">
                    <span className="fac-specimen-badge" style={M}>MOBILE DISPLAY</span>
                    <span className="fac-specimen-role" style={M}>PASSENGER HEADINGS & DISPATCH</span>
                  </div>
                  <div className="fac-specimen-hero">
                    <span className="fac-giant-glyph" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 800 }}>Er</span>
                    <div className="fac-specimen-metrics" style={M}>
                      <span className="fac-metric-line">Cap-Height · 720</span>
                      <span className="fac-metric-line">X-Height · 510</span>
                      <span className="fac-metric-line">Baseline · 0</span>
                    </div>
                  </div>
                  <div className="fac-specimen-footer" style={M}>
                    <span>INTER DISPLAY</span>
                    <span>HIGH-CONTRAST DAYLIGHT LEGIBILITY</span>
                  </div>
                </div>

                {/* Specimen 2: Cabin Mono */}
                <div className="fac-specimen-card is-sans">
                  <div className="fac-specimen-top">
                    <span className="fac-specimen-badge" style={M}>CABIN MONO</span>
                    <span className="fac-specimen-role" style={M}>DRIVER HUD & GPS COORDINATES</span>
                  </div>
                  <div className="fac-specimen-hero">
                    <span className="fac-giant-glyph" style={{ fontFamily: 'Chivo Mono, monospace' }}>$84</span>
                    <div className="fac-specimen-metrics" style={M}>
                      <span className="fac-metric-line">Tabular Currency · 100%</span>
                      <span className="fac-metric-line">High-Vis Glance · 50cm</span>
                      <span className="fac-metric-line">Night Mode Anti-Glare</span>
                    </div>
                  </div>
                  <div className="fac-specimen-footer" style={M}>
                    <span>CHIVO MONO</span>
                    <span>INSTANT DRIVER COMPREHENSION</span>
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
                    onClick={() => setTypeTesterText('Seamless Urban Mobility & Rapid Dispatch')}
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
                      <span className="fac-caliper-tag">Mobile Display</span>
                    </div>
                    <div
                      className="fac-scale-sample"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: 'clamp(28px, 4.2vw, 54px)',
                        fontWeight: typeTesterWeight,
                        lineHeight: 0.95,
                        letterSpacing: '-0.03em',
                        color: '#FFC000',
                      }}
                    >
                      {typeTesterText || 'Seamless Urban Mobility & Rapid Dispatch'}
                    </div>
                  </div>

                  <div className="fac-scale-row">
                    <div className="fac-scale-caliper" style={M}>
                      <b>Headline 32px</b>
                      <span>LH 1.10 · -0.02em</span>
                      <span className="fac-caliper-tag">Dispatch HUD</span>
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
                      {typeTesterText || 'Seamless Urban Mobility & Rapid Dispatch'}
                    </div>
                  </div>

                  <div className="fac-scale-row">
                    <div className="fac-scale-caliper" style={M}>
                      <b>Body 16px</b>
                      <span>LH 1.55 · Normal</span>
                      <span className="fac-caliper-tag">Passenger Reading</span>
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
                      {typeTesterText || 'Seamless Urban Mobility & Rapid Dispatch'} — Engineered for instant comprehension under direct sunlight and high-speed urban travel.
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
                      USD $ · LOCKED UPFRONT FARE · SUB-3S DISPATCH · VERIFIED 2024
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION C: LIVING COLOR TOKEN STUDIO */}
              <div className="fac-color-studio-wrap" style={{ marginTop: '36px' }}>
                <div className="fac-color-studio-header">
                  <div>
                    <span className="fac-waterfall-badge" style={M}>COLOR TOKEN ARCHITECTURE</span>
                    <h4 style={D}>High-Contrast Mobility Palette</h4>
                  </div>
                  <p style={{ ...M, fontSize: '12px', color: 'var(--mv-mut)' }}>
                    {copiedColor ? `✓ Copied ${copiedColor} to clipboard!` : 'Click any swatch card to copy its Hex token code'}
                  </p>
                </div>

                <div className="fac-color-cards-grid">
                  {[
                    {
                      name: 'Easy Yellow',
                      role: 'PRIMARY ACTION ACCENT',
                      hex: '#FFC000',
                      rgb: '255, 192, 0',
                      contrast: 'AAA 12.8:1',
                      desc: 'High-visibility safety yellow powering primary booking CTAs.',
                      fg: '#0D0E10',
                      ramps: ['#B88A00', '#DDA600', '#FFC000', '#FFD34D'],
                    },
                    {
                      name: 'Cabin Black',
                      role: 'BASE COCKPIT GROUND',
                      hex: '#0D0E10',
                      rgb: '13, 14, 16',
                      contrast: 'AAA 16.4:1',
                      desc: 'Anti-glare midnight surface engineered for nighttime in-cab focus.',
                      fg: '#F9F7F6',
                      ramps: ['#050607', '#0D0E10', '#1C1E22', '#2A2D33'],
                    },
                    {
                      name: 'Telemetry Blue',
                      role: 'ACTIVE ROUTE VECTOR',
                      hex: '#38BDF8',
                      rgb: '56, 189, 248',
                      contrast: 'AAA 9.6:1',
                      desc: 'Luminescent sky blue rendering driver navigation and pickup vectors.',
                      fg: '#0D0E10',
                      ramps: ['#0284C7', '#0EA5E9', '#38BDF8', '#7DD3FC'],
                    },
                    {
                      name: 'Safety Green',
                      role: 'STATUS VERIFICATION',
                      hex: '#10B981',
                      rgb: '16, 185, 129',
                      contrast: 'AAA 8.4:1',
                      desc: 'Instant verification indicator for SOS status and driver credentials.',
                      fg: '#0D0E10',
                      ramps: ['#047857', '#059669', '#10B981', '#34D399'],
                    },
                    {
                      name: 'Alert Crimson',
                      role: 'EMERGENCY & CANCEL',
                      hex: '#EF4444',
                      rgb: '239, 68, 68',
                      contrast: 'AAA 7.8:1',
                      desc: 'Urgent red token reserved strictly for ride disputes and 911 dispatch.',
                      fg: '#FFFFFF',
                      ramps: ['#B91C1C', '#DC2626', '#EF4444', '#F87171'],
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
                Browse through high-resolution production screens crafted for the EasyRide dual application ecosystem:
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
                        easyride://app/{screen.id}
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
                          393 × 852 · MOBILE NATIVE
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
              12. INTERACTIVE TELEMETRY & FARE SIMULATOR
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Telemetry & *Fare Lab*', 11)}
            <div className="mvcs-body">
              <p>
                Interactive ride pricing and surge calculation engine simulating live dispatch math across different metropolitan zones:
              </p>
            </div>

            <div className="fac-voss-proto-widget" style={rise(on, 260, 20)}>
              <div className="fac-voss-grid-2">
                {/* Left: Inputs */}
                <div>
                  <p className="mvcs-k" style={M}>Dispatch Simulation Parameters</p>

                  <div style={{ marginTop: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ ...M, fontSize: '13px' }}>Trip Distance:</span>
                      <b style={{ ...D, fontSize: '18px', color: 'var(--mv-ink)' }}>{tripDistance} km</b>
                    </div>
                    <input
                      type="range"
                      min="1.0"
                      max="35.0"
                      step="0.5"
                      value={tripDistance}
                      onChange={(e) => setTripDistance(Number(e.target.value))}
                      className="fac-proto-slider"
                    />
                  </div>

                  <div style={{ marginTop: '16px' }}>
                    <span style={{ ...M, fontSize: '13px', display: 'block', marginBottom: '8px' }}>Select Ride Class:</span>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                      {Object.entries(classRates).map(([k, r]) => (
                        <button
                          key={k}
                          onClick={() => setRideClass(k)}
                          style={{
                            padding: '10px 12px',
                            borderRadius: '8px',
                            background: rideClass === k ? '#141210' : '#FFF',
                            color: rideClass === k ? '#FFC000' : '#141210',
                            border: `1.5px solid ${rideClass === k ? '#FFC000' : 'rgba(0,0,0,0.1)'}`,
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontSize: '12px',
                          }}
                        >
                          <b style={{ ...M, display: 'block' }}>{r.label}</b>
                          <span style={{ fontSize: '10px', opacity: 0.8 }}>ETA: ~{r.etaMin}m</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ marginTop: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ ...M, fontSize: '13px' }}>Surge Multiplier:</span>
                      <b style={{ ...D, fontSize: '18px', color: surgeMultiplier > 1 ? '#EF4444' : '#141210' }}>
                        {surgeMultiplier.toFixed(1)}x {surgeMultiplier > 1 ? '(Peak Traffic)' : '(Standard)'}
                      </b>
                    </div>
                    <input
                      type="range"
                      min="1.0"
                      max="2.5"
                      step="0.1"
                      value={surgeMultiplier}
                      onChange={(e) => setSurgeMultiplier(Number(e.target.value))}
                      className="fac-proto-slider"
                    />
                  </div>
                </div>

                {/* Right: Summary */}
                <div>
                  <p className="mvcs-k" style={M}>Locked Fare & Driver Telemetry</p>

                  <div className="fac-proto-summary" style={{ marginTop: '16px' }}>
                    <div className="fac-proto-stat-row fac-total-row">
                      <span style={{ ...D, fontSize: '18px' }}>Upfront Fare Lock:</span>
                      <b style={{ ...D, fontSize: '32px', color: '#FFC000' }}>
                        ${calculatedFare}
                      </b>
                    </div>
                    <div className="fac-proto-stat-row">
                      <span style={M}>Estimated Route Time:</span>
                      <b style={M}>~{calculatedDuration} Minutes</b>
                    </div>
                    <div className="fac-proto-stat-row fac-highlight-row">
                      <span style={M}>Driver Payout Net (82%):</span>
                      <b style={{ ...M, color: '#27C93F' }}>${(calculatedFare * 0.82).toFixed(2)}</b>
                    </div>
                    <div className="fac-proto-stat-row">
                      <span style={M}>Safety Fee & Carbon Offset:</span>
                      <b style={M}>$1.85</b>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              13. ATTENTION & ERGONOMIC HEATMAP
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Ergonomic *Heatmap*', 12)}
            <div className="mvcs-body">
              <p>
                Thumb-zone reachability and in-cab glanceability testing ensuring critical driving actions require zero peripheral attention:
              </p>
            </div>

            <div className="fac-voss-heatmap-box" style={rise(on, 260, 20)}>
              <div className="fac-heatmap-toggle-bar">
                <div>
                  <p className="mvcs-k" style={M}>Ergonomic Thumb Arc & Attention Overlay</p>
                  <h4 style={D}>Driver & Rider Cockpit · 12,000 Usability Sessions</h4>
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
                  src="/easyride.png"
                  alt="EasyRide App Ergonomic Heatmap"
                  className="fac-heatmap-base-img"
                />
                {showHeatmap && (
                  <div className="fac-heatmap-overlay" aria-hidden="true">
                    <div className="fac-hotspot fac-hotspot-1" style={{ bottom: '15%', right: '22%' }}>
                      <span className="fac-hotspot-core" />
                      <span className="fac-hotspot-label" style={M}>98% Thumb Reach · 1-Touch Ride CTA</span>
                    </div>
                    <div className="fac-hotspot fac-hotspot-2" style={{ bottom: '30%', left: '30%' }}>
                      <span className="fac-hotspot-core" />
                      <span className="fac-hotspot-label" style={M}>76% Density · Vehicle Tier Carousel</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="fac-voss-grid-3" style={{ marginTop: '24px' }}>
                <div className="fac-heatmap-metric">
                  <span className="fac-heat-dot is-red" />
                  <div>
                    <b style={D}>98% Thumb Reachability</b>
                    <p style={M}>All critical booking and dispatch actions sit directly inside the natural thumb sweep arc.</p>
                  </div>
                </div>
                <div className="fac-heatmap-metric">
                  <span className="fac-heat-dot is-orange" />
                  <div>
                    <b style={D}>0.4s In-Cab Glance Time</b>
                    <p style={M}>64px high-contrast buttons require zero peripheral eyes-off-road evaluation time.</p>
                  </div>
                </div>
                <div className="fac-heatmap-metric">
                  <span className="fac-heat-dot is-blue" />
                  <div>
                    <b style={D}>Zero Accidental Taps</b>
                    <p style={M}>Strict 16px safety margins between cancel and accept actions prevent road errors.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              14. RATING & REVIEW PRESS CLIPPING
              ========================================================================= */}
          <div className="mvcs-ch">
            {h2('Fleet *Commendation*', 13)}
            <div style={{ display: 'grid', placeItems: 'center', marginTop: '24px' }}>
              <div className="fac-press-clipping is-center-review" style={rise(on, 260, 20)}>
                <i className="fac-clipping-tape" style={{ clipPath: tapeOf(10) }} aria-hidden="true" />
                <div className="fac-clipping-body" style={{ clipPath: tornOf(15) }}>
                  <p className="fac-clipping-dl" style={M}>
                    <span>NO. 06 · MOBILITY FLEET COMMENDATION</span>
                    <span>EASYRIDE TECHNOLOGIES · 2024</span>
                  </p>
                  <blockquote className="fac-clipping-q" style={D}>
                    <span className="fac-clipping-qm">“</span>
                    EasyRide eliminated the driver frustration that caused high churn on other platforms. The 15-second dispatch HUD with high-contrast net fare display gave our drivers confidence, while the sub-3-second booking flow turned commuters into everyday loyalists.
                  </blockquote>
                  <figcaption className="fac-clipping-byline">
                    <div className="fac-avatar-circle">MV</div>
                    <div>
                      <cite style={{ ...D, fontWeight: 760, fontStyle: 'normal' }}>Marcus Vance</cite>
                      <p style={M}>VP OF PRODUCT & OPERATIONS · EASYRIDE TECHNOLOGIES INC.</p>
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
              <span className="mvcs-num" style={{ ...D }}>07</span>
              <em style={M}>Roll on · 07</em>
            </span>
            <span className="mvcs-open" style={M} aria-hidden="true">
              Open case ↗
            </span>
          </a>

          <div className="mvcs-nt">
            <p className="mvcs-nm" style={M}>Next Case · AI Multimodal Workspace</p>
            <h2 className="mvcs-nn" style={{ ...D, fontWeight: 800 }}>
              Morrow AI
            </h2>
            <p className="mvcs-ns" style={B}>
              Ambient multimodal intelligence workstation featuring 15 dedicated task studios, sub-150ms acoustic voice HUD, and dark glassmorphism design tokens.
            </p>
            <div className="mvcs-btns">
              <Btn href="/work/morrow-ai" label="Launch Case Study" kind="solid" arrow={true} />
              <Btn href="/work" label="All Projects" kind="ghost" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
