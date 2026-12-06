'use client';

import React from 'react';
import {
  ArrowRight,
  ClipboardList,
  Users,
  User,
  Palette,
  ShieldCheck,
  FolderTree,
  GitBranch,
  LayoutTemplate,
  PenTool,
  Layers,
  Play,
  Code2,
  Monitor,
  LayoutGrid,
  Maximize2,
  Search,
  ShoppingBag,
  CheckCircle2,
  Sparkles,
  LayoutDashboard,
  Scale,
  Compass,
  Tag,
  HeartHandshake,
  Server,
} from 'lucide-react';
import CaseStudyReveal, {
  CaseStudyStagger,
  CaseStudyStaggerItem,
} from './CaseStudyReveal';

const RESPONSIBILITY_ICONS = [
  ClipboardList,
  Users,
  FolderTree,
  GitBranch,
  LayoutTemplate,
  PenTool,
  Layers,
  Play,
  Code2,
];

const STAT_ICONS = [Monitor, LayoutGrid, Users];
const ROLE_ICONS = [User, Palette, ShieldCheck];
const CHALLENGE_ICONS = [Scale, Compass, Tag, HeartHandshake, Server];
const MAPPING_ICONS = [
  Maximize2,
  Search,
  ShoppingBag,
  CheckCircle2,
  Sparkles,
  LayoutDashboard,
];

function PersonaAvatar({ kind }) {
  if (kind === 'artist') {
    return (
      <svg width="56" height="56" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="31" fill="#FCF3EE" stroke="#E5C8B8" strokeWidth="1.5" />
        {/* Painter collar */}
        <path d="M16 57c2-9 9-13 16-13s14 4 16 13" fill="#203F58" />
        {/* Hair & beret */}
        <path d="M22 25c0-6 5-10 11-10 7 0 11 4 11 10" fill="#102030" />
        <ellipse cx="33" cy="15" rx="11" ry="4.5" fill="#F69268" />
        {/* Face */}
        <circle cx="32" cy="29" r="9.5" fill="#F5D0B8" />
        <circle cx="28.5" cy="28.5" r="1.1" fill="#102030" />
        <circle cx="35.5" cy="28.5" r="1.1" fill="#102030" />
        <path d="M29 33c1.8 1.5 4.2 1.5 6 0" stroke="#102030" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === 'admin') {
    return (
      <svg width="56" height="56" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="31" fill="#EEF3F6" stroke="#C5D3DC" strokeWidth="1.5" />
        {/* Structured blazer */}
        <path d="M16 57c2-9 9-13 16-13s14 4 16 13" fill="#102030" />
        <path d="M28 44l4 8 4-8" fill="#FFFFFF" />
        {/* Hair */}
        <path d="M20 31c0-9 5-15 12-15s12 6 12 15v5H20v-5Z" fill="#203F58" />
        {/* Face & minimal frames */}
        <circle cx="32" cy="29" r="9.5" fill="#F3D2C1" />
        <rect x="25.5" y="26.5" width="5" height="4" rx="1.5" stroke="#102030" strokeWidth="1.2" fill="none" />
        <rect x="33.5" y="26.5" width="5" height="4" rx="1.5" stroke="#102030" strokeWidth="1.2" fill="none" />
        <line x1="30.5" y1="28.5" x2="33.5" y2="28.5" stroke="#102030" strokeWidth="1.2" />
        <path d="M29.5 33.5c1.6 1 3.4 1 5 0" stroke="#102030" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }
  // user
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="31" fill="#F4F1EA" stroke="#DCD5C6" strokeWidth="1.5" />
      {/* Linen shirt */}
      <path d="M16 57c2-9 9-13 16-13s14 4 16 13" fill="#35637C" />
      {/* Hair */}
      <path d="M21 30c0-8 5-14 11-14s11 6 11 14v8H21v-8Z" fill="#5C4438" />
      {/* Face */}
      <circle cx="32" cy="29" r="9.5" fill="#F7D7C4" />
      <circle cx="28.5" cy="28.5" r="1.1" fill="#102030" />
      <circle cx="35.5" cy="28.5" r="1.1" fill="#102030" />
      <path d="M29 33c1.8 1.4 4.2 1.4 6 0" stroke="#102030" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export default function CaseStudyNarrativeSections({
  overview,
  ecosystem,
  challenges,
  research,
  personas,
}) {
  return (
    <>
      {/* 02. Project overview and my role */}
      <section id="overview" className="ed-sec">
        <CaseStudyReveal>
          <div className="ed-split-5-7">
            <div>
              <h2 className="ed-h2">{overview.heading}</h2>
              <div className="ed-reading-flow">
                {overview.narrative.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            <div>
              <h3 className="ed-h3">{overview.myRoleHeading}</h3>
              <CaseStudyStagger className="ed-resp-grid" stagger={0.04}>
                {overview.responsibilities.map((pt, idx) => {
                  const IconComp = RESPONSIBILITY_ICONS[idx % RESPONSIBILITY_ICONS.length];
                  return (
                    <CaseStudyStaggerItem key={pt} className="ed-resp-item" hoverLift>
                      <span className="ed-resp-icon" aria-hidden="true">
                        <IconComp size={22} strokeWidth={1.65} />
                      </span>
                      <span className="ed-resp-text">{pt}</span>
                    </CaseStudyStaggerItem>
                  );
                })}
              </CaseStudyStagger>
            </div>
          </div>

          {/* Typographic Scope Numbers with Icons */}
          <CaseStudyStagger className="ed-stat-strip" stagger={0.07}>
            {overview.stats.map((st, idx) => {
              const StatIcon = STAT_ICONS[idx % STAT_ICONS.length];
              return (
                <CaseStudyStaggerItem key={st.label} className="ed-stat-item">
                  <div className="ed-stat-top">
                    <strong className="ed-stat-val">{st.value}</strong>
                    <span className="ed-stat-icon" aria-hidden="true">
                      <StatIcon size={22} strokeWidth={1.6} />
                    </span>
                  </div>
                  <span className="ed-stat-lbl">{st.label}</span>
                </CaseStudyStaggerItem>
              );
            })}
          </CaseStudyStagger>
        </CaseStudyReveal>
      </section>

      {/* 03. Business objectives and product ecosystem */}
      <section id="ecosystem" className="ed-sec">
        <CaseStudyReveal>
          <div className="ed-split-5-7">
            <div>
              <h2 className="ed-h2">{ecosystem.heading}</h2>
              <p className="ed-lead-muted">{ecosystem.intro}</p>
            </div>

            <div>
              <h3 className="ed-h3">{ecosystem.objectivesHeading}</h3>
              <ul className="ed-plain-list is-ruled">
                {ecosystem.objectives.map((obj) => (
                  <li key={obj}>{obj}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Responsive HTML/SVG Product Ecosystem Diagram */}
          <div className="ed-eco-diagram" aria-label="Fresh Art Club product ecosystem">
            <h3 className="ed-h3" style={{ marginBottom: 16 }}>
              {ecosystem.ecosystemHeading || 'Product Ecosystem'}
            </h3>
            <div className="ed-eco-top-row">
              {ecosystem.roles.map((r, idx) => {
                const RoleIcon = ROLE_ICONS[idx % ROLE_ICONS.length];
                return (
                  <div key={r.title} className="ed-eco-role">
                    <div className="ed-role-head">
                      <span className="ed-role-icon" aria-hidden="true">
                        <RoleIcon size={22} strokeWidth={1.65} />
                      </span>
                      <strong>{r.title}</strong>
                    </div>
                    <p>{r.summary}</p>
                  </div>
                );
              })}
            </div>

            <svg
              className="ed-eco-connectors"
              viewBox="0 0 900 44"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line x1="150" y1="0" x2="150" y2="22" stroke="#C6BFB2" strokeWidth="1.25" />
              <line x1="450" y1="0" x2="450" y2="44" stroke="#C6BFB2" strokeWidth="1.25" />
              <line x1="750" y1="0" x2="750" y2="22" stroke="#C6BFB2" strokeWidth="1.25" />
              <line x1="150" y1="22" x2="750" y2="22" stroke="#C6BFB2" strokeWidth="1.25" />
            </svg>

            <div className="ed-eco-core">
              <span className="ed-eco-core-label">Shared Platform Operations</span>
              <div className="ed-eco-ops">
                {ecosystem.sharedOperations.map((op) => (
                  <span key={op}>{op}</span>
                ))}
              </div>
            </div>
          </div>
        </CaseStudyReveal>
      </section>

      {/* 04. Problem statement and challenges (Open editorial ledger, NOT 5 identical cards) */}
      <section id="challenges" className="ed-sec">
        <CaseStudyReveal>
          <div className="ed-split-4-8">
            <div>
              <h2 className="ed-h2">{challenges.heading}</h2>
              <p className="ed-lead-muted">{challenges.mainProblem}</p>
            </div>

            <CaseStudyStagger className="ed-editorial-rows" stagger={0.055}>
              {challenges.items.map((ch, idx) => {
                const ChIcon = CHALLENGE_ICONS[idx % CHALLENGE_ICONS.length];
                return (
                  <CaseStudyStaggerItem key={ch.num} className="ed-editorial-row">
                    <span className="ed-role-icon" aria-hidden="true">
                      <ChIcon size={22} strokeWidth={1.65} />
                    </span>
                    <div className="ed-row-body">
                      <h3 className="ed-h3">
                        <span className="ed-inline-num">{ch.num}.</span> {ch.title}
                      </h3>
                      <p>{ch.detail}</p>
                    </div>
                  </CaseStudyStaggerItem>
                );
              })}
            </CaseStudyStagger>
          </div>
        </CaseStudyReveal>
      </section>

      {/* 05. UX Research */}
      <section id="research" className="ed-sec">
        <CaseStudyReveal>
          <div className="ed-split-5-7">
            <div>
              <h2 className="ed-h2">{research.heading}</h2>
              <h3 className="ed-h3">{research.approachHeading || 'Research Approach'}</h3>
              <p className="ed-lead-muted">{research.approach}</p>
              <p className="ed-disclosure">{research.disclosure}</p>
            </div>

            <div>
              <h3 className="ed-h3" style={{ marginBottom: 12 }}>
                {research.needsHeading || 'User Needs'}
              </h3>
              <div className="ed-needs-list">
                {research.needs.map((n, idx) => {
                  const RoleIcon = ROLE_ICONS[idx % ROLE_ICONS.length];
                  return (
                    <div key={n.role} className="ed-need-row">
                      <div className="ed-role-head" style={{ marginBottom: 6 }}>
                        <span className="ed-role-icon" aria-hidden="true">
                          <RoleIcon size={20} strokeWidth={1.65} />
                        </span>
                        <strong style={{ marginBottom: 0 }}>{n.role}</strong>
                      </div>
                      <p>{n.detail}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="ed-mapping-wrap">
            <h3 className="ed-h3">{research.mappingHeading}</h3>
            <CaseStudyStagger className="ed-mapping-grid" stagger={0.05}>
              {research.mapping.map((m, idx) => {
                const MapIcon = MAPPING_ICONS[idx % MAPPING_ICONS.length];
                return (
                  <CaseStudyStaggerItem key={m.need} className="ed-mapping-card" hoverLift>
                    <div className="ed-mapping-head">
                      <span className="ed-role-icon" aria-hidden="true">
                        <MapIcon size={20} strokeWidth={1.65} />
                      </span>
                      <span className="ed-mapping-problem">{m.need}</span>
                    </div>
                    <div className="ed-mapping-solution">
                      <ArrowRight size={14} className="ed-map-arrow" aria-hidden="true" />
                      <strong>{m.decision}</strong>
                    </div>
                    {m.detail && <p className="ed-mapping-detail">{m.detail}</p>}
                  </CaseStudyStaggerItem>
                );
              })}
            </CaseStudyStagger>
          </div>
        </CaseStudyReveal>
      </section>

      {/* 06. User Personas (Compact Normal Cards with Illustrated Avatars) */}
      <section id="personas" className="ed-sec">
        <CaseStudyReveal>
          <div className="ed-reading">
            <h2 className="ed-h2">{personas.heading}</h2>
            <p className="ed-disclosure">{personas.note}</p>
          </div>

          <CaseStudyStagger className="ed-personas-cards" stagger={0.07}>
            {personas.list.map((p, idx) => (
              <CaseStudyStaggerItem key={p.name} className={`ed-persona-card is-${p.kind}`} hoverLift>
                <div className="ed-persona-header">
                  <PersonaAvatar kind={p.kind} />
                  <div>
                    <span className="ed-persona-role-lbl">{p.role}</span>
                    <h3 className="ed-h3" style={{ margin: '2px 0 0' }}>
                      {p.name}, {p.age}
                    </h3>
                    <span className="ed-persona-city">{p.city}</span>
                  </div>
                </div>

                <div className="ed-persona-points">
                  <div className="ed-persona-point">
                    <span className="ed-mini-label">Goal</span>
                    <p>{p.goal}</p>
                  </div>
                  <div className="ed-persona-point">
                    <span className="ed-mini-label">Pain Point</span>
                    <p>{p.pain}</p>
                  </div>
                </div>
              </CaseStudyStaggerItem>
            ))}
          </CaseStudyStagger>
        </CaseStudyReveal>
      </section>
    </>
  );
}
