'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Search,
  Heart,
  Eye,
  ShoppingBag,
  SlidersHorizontal,
  ChevronDown,
  Maximize2,
  X,
  User,
  Palette,
  ShieldCheck,
} from 'lucide-react';
import ScreenshotViewer from './ScreenshotViewer';
import FigJamJourneyBoard from './FigJamJourneyBoard';
import { EdgeCaseMockup } from './EdgeCaseScreens';
import CaseStudyReveal, {
  CaseStudyStagger,
  CaseStudyStaggerItem,
  GALLERY_EASE,
} from './CaseStudyReveal';

function GrayscaleWireframe({ type, title }) {
  return (
    <div className="ed-wf-box" aria-label={`Reconstructed layout sketch for ${title}`}>
      <div className="ed-wf-top-bar" />
      {type === 'home' && (
        <>
          <div className="ed-wf-hero-band">
            <div className="ed-wf-line is-w65" />
            <div className="ed-wf-line is-w45" />
          </div>
          <div className="ed-wf-cols-2">
            <div className="ed-wf-block is-sm" />
            <div className="ed-wf-block is-sm" />
          </div>
        </>
      )}
      {type === 'listing' && (
        <>
          <div className="ed-wf-line is-w85" />
          <div className="ed-wf-cols-4">
            <div className="ed-wf-block is-card" />
            <div className="ed-wf-block is-card" />
            <div className="ed-wf-block is-card" />
            <div className="ed-wf-block is-card" />
          </div>
        </>
      )}
      {type === 'detail' && (
        <div className="ed-wf-detail-split">
          <div className="ed-wf-rail">
            <div className="ed-wf-block is-sq" />
            <div className="ed-wf-block is-sq" />
            <div className="ed-wf-block is-sq" />
          </div>
          <div className="ed-wf-block is-tall" />
          <div className="ed-wf-stack">
            <div className="ed-wf-line is-w85" />
            <div className="ed-wf-line is-w45" />
            <div className="ed-wf-btn" />
            <div className="ed-wf-btn is-light" />
          </div>
        </div>
      )}
      {type === 'plans' && (
        <>
          <div className="ed-wf-btn is-center" />
          <div className="ed-wf-cols-4">
            <div className="ed-wf-block is-card" />
            <div className="ed-wf-block is-card" />
            <div className="ed-wf-block is-card" />
            <div className="ed-wf-block is-card" />
          </div>
        </>
      )}
      {type === 'artist' && (
        <div className="ed-wf-detail-split">
          <div className="ed-wf-stack">
            <div className="ed-wf-block is-sq" />
            <div className="ed-wf-line is-w85" />
            <div className="ed-wf-line is-w45" />
          </div>
          <div className="ed-wf-cols-2" style={{ gridColumn: 'span 2' }}>
            <div className="ed-wf-block is-card" />
            <div className="ed-wf-block is-card" />
          </div>
        </div>
      )}
      {type === 'diagnostic' && (
        <>
          <div className="ed-wf-line is-w65" />
          <div className="ed-wf-block is-sm" style={{ height: 48 }} />
          <div className="ed-wf-cols-2" style={{ flex: 1 }}>
            <div className="ed-wf-block is-card" />
            <div className="ed-wf-block is-card" />
          </div>
          <div className="ed-wf-btn is-center" />
        </>
      )}
      {type === 'analytics' && (
        <div className="ed-wf-admin">
          <div className="ed-wf-rail" style={{ width: '24%' }}>
            <div className="ed-wf-line is-w85" />
            <div className="ed-wf-line is-w65" />
            <div className="ed-wf-line is-w85" />
          </div>
          <div className="ed-wf-stack" style={{ flex: 1 }}>
            <div className="ed-wf-cols-2" style={{ height: 54 }}>
              <div className="ed-wf-block" />
              <div className="ed-wf-block" />
            </div>
            <div className="ed-wf-line is-w85" />
            <div className="ed-wf-block is-card" />
          </div>
        </div>
      )}
      {type === 'admin' && (
        <div className="ed-wf-admin">
          <div className="ed-wf-rail" style={{ width: '24%' }}>
            <div className="ed-wf-line is-w85" />
            <div className="ed-wf-line is-w65" />
            <div className="ed-wf-line is-w85" />
          </div>
          <div className="ed-wf-stack" style={{ flex: 1 }}>
            <div className="ed-wf-cols-4" style={{ flex: 'none', height: 40 }}>
              <div className="ed-wf-block" />
              <div className="ed-wf-block" />
              <div className="ed-wf-block" />
              <div className="ed-wf-block" />
            </div>
            <div className="ed-wf-block is-card" />
          </div>
        </div>
      )}
    </div>
  );
}

const WORKSPACE_ICONS = [User, Palette, ShieldCheck];

function ArchitecturalSiteMap({ ia }) {
  return (
    <div className="ed-ia-board" aria-label="Platform information architecture">
      <div className="ed-ia-root-row">
        <span className="ed-ia-root">{ia.rootLabel || 'Fresh Art Club Web Application'}</span>
      </div>

      <svg
        className="ed-ia-connectors"
        viewBox="0 0 900 40"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line x1="450" y1="0" x2="450" y2="40" stroke="#BDB6A8" strokeWidth="1.25" />
        <line x1="150" y1="20" x2="750" y2="20" stroke="#BDB6A8" strokeWidth="1.25" />
        <line x1="150" y1="20" x2="150" y2="40" stroke="#BDB6A8" strokeWidth="1.25" />
        <line x1="750" y1="20" x2="750" y2="40" stroke="#BDB6A8" strokeWidth="1.25" />
        <circle cx="450" cy="20" r="3.5" fill="#FAF8F4" stroke="#102030" strokeWidth="1.25" />
      </svg>

      <div className="ed-ia-trees">
        {ia.workspaces.map((ws, idx) => {
          const WsIcon = WORKSPACE_ICONS[idx % WORKSPACE_ICONS.length];
          return (
            <div key={ws.role} className="ed-ia-tree-col">
              <div className="ed-ia-tree-head">
                <div className="ed-role-head" style={{ marginBottom: 0 }}>
                  <span className="ed-role-icon" aria-hidden="true">
                    <WsIcon size={20} strokeWidth={1.65} />
                  </span>
                  <strong>{ws.role}</strong>
                </div>
              </div>

              <div className="ed-ia-subgroups">
                {ws.groups.map((grp) => (
                  <div key={grp.label} className="ed-ia-subgroup">
                    <span className="ed-ia-sub-label">{grp.label}</span>
                    <div className="ed-ia-chips">
                      {grp.items.map((item) => (
                        <span key={item} className="ed-ia-chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function CaseStudySystemsSections({
  ia,
  flows,
  wireframes,
  visualIdentity,
  designSystem,
}) {
  const [iaOpen, setIaOpen] = useState(false);
  const [planTab, setPlanTab] = useState('1 Artworks');
  const [acIntent, setAcIntent] = useState('Find Activities');
  const prefersReduced = useReducedMotion();

  return (
    <>
      {/* 6. Site structure & pages (Upgraded 3-Zone Architectural Tree) */}
      <section id="information-architecture" className="ed-sec">
        <CaseStudyReveal>
          <div className="ed-row-between">
            <div className="ed-reading">
              <h2 className="ed-h2">{ia.heading}</h2>
              <p className="ed-lead-muted" style={{ marginTop: 4 }}>{ia.caption}</p>
            </div>
            <button
              type="button"
              className="ed-inline-expand"
              onClick={() => setIaOpen(true)}
            >
              <Maximize2 size={14} />
              <span>Open full map</span>
            </button>
          </div>

          <ArchitecturalSiteMap ia={ia} />
        </CaseStudyReveal>
      </section>

      {/* 08. User flows and artwork lifecycle */}
      <section id="user-flows" className="ed-sec">
        <CaseStudyReveal>
          <FigJamJourneyBoard
            heading={flows.heading}
            caption={flows.caption}
            boards={flows.boards}
          />

          {/* Artwork Availability Lifecycle Diagram */}
          {flows.lifecycle && (
            <div className="ed-lifecycle-block">
              <div className="ed-split-5-7">
                <div>
                  <h3 className="ed-feature-h3">{flows.lifecycle.heading}</h3>
                </div>
                <div>
                  <p className="ed-lead-muted">{flows.lifecycle.explanation}</p>
                </div>
              </div>

              <div className="ed-lifecycle-rail" aria-label="Artwork availability states">
                {flows.lifecycle.states.map((st, idx) => (
                  <React.Fragment key={st.name}>
                    <div className="ed-lifecycle-node">
                      <strong>{st.name}</strong>
                      <span>{st.detail}</span>
                    </div>
                    {idx < flows.lifecycle.states.length - 1 && (
                      <ArrowRight size={15} className="ed-lifecycle-arrow" aria-hidden="true" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

          {/* Documented Edge Cases UI State Screens */}
          {flows.edgeCases?.length > 0 && (
            <div className="ed-edge-block">
              <h3 className="ed-h3">{flows.edgeCasesHeading || 'Edge Cases'}</h3>
              <CaseStudyStagger className="ed-edge-grid" stagger={0.05}>
                {flows.edgeCases.map((ec) => (
                  <CaseStudyStaggerItem key={ec.title} className="ed-edge-card">
                    {ec.image ? (
                      <ScreenshotViewer
                        previewSrc={ec.image}
                        fullSrc={ec.image}
                        alt={ec.title}
                        caption={ec.title}
                        subtitle={ec.note}
                        bgTone="grey"
                        aspectRatio="4 / 3"
                        enableHoverScroll
                      />
                    ) : (
                      <>
                        <EdgeCaseMockup kind={ec.kind} />
                        <div className="ed-edge-caption">
                          <strong>{ec.title}</strong>
                          <span>{ec.note}</span>
                        </div>
                      </>
                    )}
                  </CaseStudyStaggerItem>
                ))}
              </CaseStudyStagger>
            </div>
          )}
        </CaseStudyReveal>
      </section>

      {/* 8. Layout & wireframes */}
      <section id="wireframes" className="ed-sec">
        <CaseStudyReveal>
          <div className="ed-reading">
            <h2 className="ed-h2">{wireframes.heading}</h2>
            <p className="ed-disclosure">{wireframes.note}</p>
          </div>

          <div className="ed-wf-list">
            {wireframes.items.map((wf) => (
              <div key={wf.id} className="ed-wf-item">
                <div className="ed-wf-pair">
                  <div>
                    <span className="ed-pane-tag">Wireframe · {wf.title}</span>
                    <GrayscaleWireframe type={wf.type} title={wf.title} />
                  </div>
                  <div>
                    <span className="ed-pane-tag">Final Screen</span>
                    <ScreenshotViewer
                      previewSrc={wf.preview}
                      fullSrc={wf.full}
                      alt={`${wf.title} final screen`}
                      bgTone="grey"
                      aspectRatio="4 / 3"
                      className="is-bare"
                    />
                  </div>
                </div>
                <p className="ed-wf-caption">{wf.decision}</p>
              </div>
            ))}
          </div>
        </CaseStudyReveal>
      </section>

      {/* 10. Colours & Typography */}
      <section id="colours-typography" className="ed-sec">
        <CaseStudyReveal>
          <div className="ed-reading">
            <h2 className="ed-h2">{visualIdentity.heading}</h2>
            <p className="ed-lead-muted">{visualIdentity.direction}</p>
          </div>

          <h3 className="ed-h3" style={{ marginTop: 36, marginBottom: 0 }}>
            {visualIdentity.paletteHeading || 'Colour Palette'}
          </h3>
          <CaseStudyStagger className="ed-swatches" stagger={0.05}>
            {visualIdentity.swatches.map((sw) => (
              <CaseStudyStaggerItem key={sw.name} className="ed-swatch" hoverLift>
                <div
                  className="ed-swatch-fill"
                  style={{ backgroundColor: sw.hex }}
                  aria-hidden="true"
                />
                <div className="ed-swatch-meta">
                  <strong>{sw.name}</strong>
                  <code>{sw.hex}</code>
                </div>
                <p>{sw.role}</p>
              </CaseStudyStaggerItem>
            ))}
          </CaseStudyStagger>

          <h3 className="ed-h3" style={{ marginTop: 48, marginBottom: 0 }}>
            {visualIdentity.typographyHeading || 'Typography Scale'}
          </h3>
          <div className="ed-specimens">
            {visualIdentity.fonts.map((f) => (
              <div key={f.family} className="ed-specimen">
                <div
                  className="ed-specimen-aa"
                  style={{
                    fontFamily:
                      f.fontStack ||
                      (f.family === 'Georgia'
                        ? 'Georgia, serif'
                        : f.family === 'Inter'
                          ? 'var(--mn-font), Inter, sans-serif'
                          : "'Montserrat', var(--mn-font), sans-serif"),
                  }}
                >
                  Aa
                </div>
                <div>
                  <span className="ed-mini-label">{f.label}</span>
                  <h3 className="ed-h3" style={{ marginTop: 4 }}>{f.family}</h3>
                  <p className="ed-specimen-meta">{f.weights}</p>
                  <p
                    className="ed-specimen-line"
                    style={{
                      fontFamily:
                        f.fontStack ||
                        (f.family === 'Georgia'
                          ? 'Georgia, serif'
                          : "'Montserrat', var(--mn-font), sans-serif"),
                    }}
                  >
                    {f.sample}
                  </p>
                  <p className="ed-specimen-role">{f.role}</p>
                </div>
              </div>
            ))}
          </div>
        </CaseStudyReveal>
      </section>

      {/* 10. UI kit & artwork status (Real Figma Components) */}
      <section id="design-system" className="ed-sec">
        <CaseStudyReveal>
          <div className="ed-reading">
            <h2 className="ed-h2">{designSystem.heading}</h2>
            <p className="ed-disclosure">{designSystem.note}</p>
          </div>

          {designSystem.theme === 'active' ? (
            <div className="ed-ds-canvas is-active">
              <div className="ed-ds-band">
                <div className="ed-ds-band-label">
                  {designSystem.componentsHeading || 'UI Components'} &amp; Status
                  <span>Deep Teal &amp; Active Orange Tokens</span>
                </div>
                <div className="ed-ds-band-body">
                  <div className="ed-ds-row">
                    <span className="ac-btn is-amber">Search <ArrowRight size={14} /></span>
                    <span className="ac-btn is-teal">Invite My Providers</span>
                    <span className="ac-btn is-light">Download PDF Poster</span>
                    <span className="ac-btn is-outline">Partner Login</span>
                  </div>
                  <div className="ed-ds-row">
                    {designSystem.statuses.map((st) => (
                      <span key={st.label} className={`ed-status-badge is-${st.tone}`}>
                        <i aria-hidden="true" />
                        {st.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="ed-ds-band">
                <div className="ed-ds-band-label">
                  {designSystem.statesHeading || 'Search Toggle & Plan States'}
                  <span>Dual-Intent Bar &amp; Health Meter</span>
                </div>
                <div className="ed-ds-band-body">
                  <div className="ed-ds-search-row">
                    <div className="ed-plan-switcher" role="group" aria-label="Search intent switcher">
                      {['Find Activities', 'Hire a Venue'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`ed-plan-pill ${acIntent === opt ? 'is-active' : ''}`}
                          style={acIntent === opt ? { background: '#085568', color: '#FFFFFF' } : undefined}
                          onClick={() => setAcIntent(opt)}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>

                    <div className="ed-ui-search">
                      <span>Try &apos;Yoga&apos;, &apos;DE24&apos;, or &apos;Kids Clubs&apos;...</span>
                      <Search size={15} />
                    </div>
                  </div>

                  <div className="ac-telemetry-preview">
                    <div className="ac-kpi-tile">
                      <span>PROVIDER CONTROL ROOM</span>
                      <strong>75% <em>Profile Health</em></strong>
                      <small>4 Service Areas · 2 Active Classes</small>
                    </div>
                    <div className="ac-kpi-tile">
                      <span>VENUE HUB FLYWHEEL</span>
                      <strong>0/5 <em className="is-amber">Providers Connected</em></strong>
                      <small>6-Month Free Pro Hirer Invitation</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : designSystem.theme === 'neuro' ? (
            <div className="ed-ds-canvas is-neuro">
              <div className="ed-ds-band">
                <div className="ed-ds-band-label">
                  {designSystem.componentsHeading || 'UI Components'} &amp; Drift Badges
                  <span>Telemetry Status Tokens</span>
                </div>
                <div className="ed-ds-band-body">
                  <div className="ed-ds-row">
                    <span className="nk-btn is-gold">Begin Assessment</span>
                    <span className="nk-btn is-light">Submit Weekly Entry</span>
                    <span className="nk-btn is-outline">Save &amp; Exit</span>
                  </div>
                  <div className="ed-ds-row">
                    {designSystem.statuses.map((st) => (
                      <span key={st.label} className={`ed-status-badge is-${st.tone}`}>
                        <i aria-hidden="true" />
                        {st.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="ed-ds-band">
                <div className="ed-ds-band-label">
                  {designSystem.statesHeading || 'Component States'}
                  <span>Weekly Form &amp; Drift Bar</span>
                </div>
                <div className="ed-ds-band-body">
                  <div className="nk-telemetry-preview">
                    <div className="nk-kpi-tile">
                      <span>NEURO KAIZEN PERFORMANCE INDEX</span>
                      <strong>847 <em>+12</em></strong>
                      <small>Primary Driver: Recovery Compression</small>
                    </div>
                    <div className="nk-slider-box">
                      <span>Perceived Cognitive Clarity · <strong>Moderate</strong></span>
                      <div className="nk-slider-track"><i /></div>
                      <span>Drift Band · <strong>Z_combo 2.58 (Amber)</strong></span>
                      <div className="nk-drift-track"><b className="is-g" /><b className="is-a" /><b className="is-r" /></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="ed-ds-canvas">
            {/* Band 1: Real Figma Buttons & Semantic Badges */}
            <div className="ed-ds-band">
              <div className="ed-ds-band-label">
                {designSystem.componentsHeading || 'UI Components'} &amp; Status
                <span>Nodes 9:587 · 2692:20365</span>
              </div>
              <div className="ed-ds-band-body">
                <div className="ed-ds-row">
                  <span className="ed-ui-btn is-navy">Add to cart</span>
                  <span className="ed-ui-btn is-plum">
                    Sign in <ArrowRight size={14} />
                  </span>
                  <span className="ed-ui-btn is-outline">Make an offer</span>
                  <span className="ed-ui-btn is-coral">Discover plan</span>
                </div>
                <div className="ed-ds-row">
                  {designSystem.statuses.map((st) => (
                    <span key={st.label} className={`ed-status-badge is-${st.tone}`}>
                      <i aria-hidden="true" />
                      {st.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Band 2: Real Figma Input Variants */}
            <div className="ed-ds-band">
              <div className="ed-ds-band-label">
                {designSystem.statesHeading || 'Component States'}
                <span>Node 2296:4479</span>
              </div>
              <div className="ed-ds-inputs-grid">
                <div className="ed-figma-input is-default">
                  <label>Default</label>
                  <div className="ed-figma-input-box">Placeholder</div>
                </div>
                <div className="ed-figma-input is-active">
                  <label>Active Focus</label>
                  <div className="ed-figma-input-box">thePenTool</div>
                </div>
                <div className="ed-figma-input is-error">
                  <label>Error State</label>
                  <div className="ed-figma-input-box">thePenTool</div>
                  <span className="ed-figma-err">Error label</span>
                </div>
                <div className="ed-figma-input is-disabled">
                  <label>Disabled</label>
                  <div className="ed-figma-input-box">Placeholder</div>
                </div>
              </div>
            </div>

            {/* Band 3: Interactive Plan Switcher & Visual Search Filters */}
            <div className="ed-ds-band">
              <div className="ed-ds-band-label">
                Plan Switcher &amp; Filters
                <span>Nodes 2600:10494 · 4212:28359</span>
              </div>
              <div className="ed-ds-band-body">
                <div className="ed-ds-search-row">
                  <div className="ed-plan-switcher" role="group" aria-label="Rental artwork count toggle">
                    {['1 Artworks', '2 Artworks', '3 Artworks'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`ed-plan-pill ${planTab === opt ? 'is-active' : ''}`}
                        onClick={() => setPlanTab(opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  <div className="ed-ui-search">
                    <span>Search artworks, artists or styles...</span>
                    <Search size={15} />
                  </div>
                </div>

                <div className="ed-ds-row">
                  <span className="ed-ui-pill is-dark">
                    <SlidersHorizontal size={13} /> Filter Option
                  </span>
                  <span className="ed-ui-pill">
                    Color <ChevronDown size={13} />
                  </span>
                  <span className="ed-ui-pill">
                    Emotions <ChevronDown size={13} />
                  </span>
                  <span className="ed-ui-pill">Size (S · M · L)</span>
                  <span className="ed-ui-pill">Orientation</span>
                </div>
              </div>
            </div>

            {/* Band 4: Real Figma Artwork Card, Artist Card & Header Bar */}
            <div className="ed-ds-band">
              <div className="ed-ds-band-label">
                Artwork Card, Artist &amp; Nav
                <span>Nodes 34:17422 · 42:37078</span>
              </div>
              <div className="ed-ds-modules">
                {/* Real Figma Component 2 Artwork Listing Card */}
                <div className="ed-figma-art-card">
                  <div className="ed-figma-art-frame">
                    <img
                      src="/images/projects/artwork-e-commerce-platform/components/vibrant-artwork.png"
                      alt="Vibrant Artwork card component from Figma"
                      loading="lazy"
                    />
                    <div className="ed-figma-art-overlay" aria-hidden="true">
                      <span className="ed-figma-art-icon"><Heart size={15} /></span>
                      <span className="ed-figma-art-icon"><Eye size={15} /></span>
                    </div>
                  </div>
                  <div className="ed-figma-art-meta">
                    <span className="ed-figma-art-cat">ARCHITECTURE</span>
                    <strong>Vibrant Artwork</strong>
                    <span className="ed-figma-art-price">$45.30</span>
                  </div>
                </div>

                {/* Real Figma Artist List Card (Zara Beasley) */}
                <div className="ed-figma-artist-card">
                  <div className="ed-figma-artist-collage">
                    <img
                      src="/images/projects/artwork-e-commerce-platform/components/zara-work-1.png"
                      alt="Artist artwork preview 1"
                      loading="lazy"
                    />
                    <img
                      src="/images/projects/artwork-e-commerce-platform/components/zara-work-2.png"
                      alt="Artist artwork preview 2"
                      loading="lazy"
                    />
                  </div>
                  <div className="ed-figma-artist-foot">
                    <div className="ed-figma-artist-bio">
                      <img
                        src="/images/projects/artwork-e-commerce-platform/components/zara-avatar.png"
                        alt="Zara Beasley avatar"
                        loading="lazy"
                      />
                      <div>
                        <strong>Zara Beasley</strong>
                        <span>+ Follow</span>
                      </div>
                    </div>
                    <span className="ed-figma-artist-count">2 posters</span>
                  </div>
                </div>

                {/* Real Figma Navigation Strip */}
                <div className="ed-mod-icons">
                  <div className="ed-ui-nav-strip">
                    <span>Home</span>
                    <span>Subscribe</span>
                    <span>Purchase</span>
                    <span>Artist</span>
                    <span>Circle</span>
                  </div>
                  <div className="ed-ds-row" style={{ marginTop: 14 }}>
                    <span className="ed-ui-pill">Eng / USD <ChevronDown size={13} /></span>
                    <span className="ed-ui-icon-lbl"><Heart size={14} /> Wishlist</span>
                    <span className="ed-ui-icon-lbl"><ShoppingBag size={14} /> Cart</span>
                  </div>
                </div>
              </div>
            </div>
            </div>
          )}
        </CaseStudyReveal>
      </section>

      <AnimatePresence>
        {iaOpen && (
          <motion.div
            className="ed-sv-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Full site structure map"
            data-lenis-prevent
            onClick={() => setIaOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <motion.div
              className="ed-sv-modal"
              onClick={(e) => e.stopPropagation()}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.26, ease: GALLERY_EASE }}
            >
              <div className="ed-sv-toolbar">
                <div className="ed-sv-toolbar-title">
                  <strong>Site Structure &amp; Pages</strong>
                </div>
                <motion.button
                  type="button"
                  className="ed-sv-tool-btn is-close"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setIaOpen(false)}
                  aria-label="Close diagram"
                >
                  <X size={16} />
                </motion.button>
              </div>
              <div className="ed-sv-scroll" data-lenis-prevent>
                <ArchitecturalSiteMap ia={ia} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
