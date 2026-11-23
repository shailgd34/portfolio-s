export const CS_FILM = '#0E0D0C';
export const CS_LIGHT = '#FFF1DA';
export const csPad = (n) => String(Math.max(0, n)).padStart(2, '0');

export const tornOf = (seed) => {
  let s = seed * 9301 + 49297;
  const r = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const top = [],
    bot = [];
  for (let i = 0; i <= 24; i++) {
    const x = (i / 24) * 100;
    top.push(`${x.toFixed(2)}% ${(r() * 7).toFixed(1)}px`);
    bot.push(`${(100 - x).toFixed(2)}% calc(100% - ${(r() * 7).toFixed(1)}px)`);
  }
  return `polygon(${top.join(',')},${bot.join(',')})`;
};

export const tapeOf = (seed) => {
  const a = 1 + (seed % 3),
    b = 2 + (seed % 2);
  return `polygon(0 ${a * 8}%,${a}% 0,${100 - b}% ${b * 6}%,100% 0,${100 - a}% 100%,${b * 2}% ${100 - a * 9}%,0 100%)`;
};

export const CSS_CS_CUSTOM = `
.mvcs {
  background: var(--mv-bone);
  color: var(--mv-ink);
  --hair: var(--mv-fog);
  --clip: color-mix(in srgb, var(--mv-cloud) 62%, var(--mv-bone));
}
.mvcs .mv-wrap {
  width: 100%;
  max-width: calc(1280px + var(--pad) * 2);
  margin: 0 auto;
}
.mvcs .mv-dark {
  color: var(--mv-cloud);
  --hair: color-mix(in srgb, var(--mv-cloud) 14%, transparent);
}
.mvcs .mv-dark .mv-btn.mv-solid {
  --face: var(--mv-brass);
  --rim: transparent;
  --fill: var(--mv-cloud);
  --fg: var(--mv-ink);
  --fg2: var(--mv-ink);
}
.mvcs .mv-dark .mv-btn.mv-ghost {
  --face: color-mix(in srgb, var(--mv-cloud) 8%, transparent);
  --rim: color-mix(in srgb, var(--mv-cloud) 26%, transparent);
  --fill: var(--mv-cloud);
  --fg: var(--mv-cloud);
  --fg2: var(--mv-ink);
}
.mvcs .mv-it {
  position: relative;
  z-index: 0;
  color: var(--mv-ink);
  font-weight: inherit;
  padding: 0 .06em;
  margin: 0 -.02em;
}
.mvcs .mv-it::before {
  content: "";
  position: absolute;
  z-index: -1;
  inset: .08em 0 .02em;
  background: var(--mv-brass);
  clip-path: inset(0 0 0 0);
}
.mvcs .mv-dark .mv-it {
  color: var(--mv-brass);
}
.mvcs .mv-dark .mv-it::before {
  display: none;
}
.mvcs-k {
  margin: 0;
  font-size: 12px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--mv-mut);
}

/* Dark top band */
.mvcs-top {
  position: relative;
  padding: clamp(104px, 11vw, 150px) 0 clamp(56px, 6vw, 90px);
  background: ${CS_FILM};
}
.mvcs-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding-bottom: 18px;
  margin-bottom: clamp(32px, 4vw, 56px);
  border-bottom: 1px solid var(--hair);
  font-size: 12px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--mv-mut);
}
.mvcs-back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: inherit;
  text-decoration: none;
  transition: color .2s;
}
.mvcs-back:hover {
  color: var(--mv-cloud);
}
.mvcs-roll b {
  color: var(--mv-cloud);
}
.mvcs-hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(320px, 420px);
  gap: clamp(32px, 5vw, 64px);
  align-items: flex-start;
  padding-top: clamp(28px, 4vw, 48px);
}
.mvcs-hl {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.mvcs-h1 {
  margin: 0;
  letter-spacing: -.03em;
  line-height: .98;
}
.mvcs-hero-sub {
  margin: 0;
  font-size: clamp(16px, 1.3vw, 19px);
  line-height: 1.55;
  color: color-mix(in srgb, var(--mv-cloud) 82%, transparent);
  max-width: 580px;
}
.mvcs-hero-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 12px;
}

/* Call sheet dossier */
.mvcs-sheet {
  position: relative;
  padding: 24px 24px 20px 42px;
  background: #EBE6DC;
  color: #141210;
  border-radius: 6px;
  box-shadow: 0 16px 36px -12px rgba(0,0,0,.5);
}
.mvcs-holes {
  position: absolute;
  top: 24px;
  left: 14px;
  bottom: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.mvcs-holes b {
  display: block;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: ${CS_FILM};
  box-shadow: inset 0 2px 4px rgba(0,0,0,.4);
}
.mvcs-sht {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin: 0 0 14px;
  padding-bottom: 8px;
  border-bottom: 1.5px solid #141210;
  font-size: 11px;
  letter-spacing: .12em;
  text-transform: uppercase;
}
.mvcs-dl {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0 0 16px;
}
.mvcs-dl div {
  display: grid;
  grid-template-columns: 88px 1fr;
  gap: 10px;
  font-size: 12px;
  line-height: 1.4;
}
.mvcs-dl dt {
  color: rgba(20, 18, 16, 0.6);
  text-transform: uppercase;
  letter-spacing: .08em;
}
.mvcs-dl dd {
  margin: 0;
  font-weight: 600;
  color: #141210;
}
.mvcs-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 0;
  border-top: 1px dashed rgba(20, 18, 16, 0.25);
  border-bottom: 1px dashed rgba(20, 18, 16, 0.25);
}
.mvcs-sig {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: 14px 0 0;
  font-size: 11px;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.mvcs-stamp {
  font-style: normal;
  padding: 4px 8px;
  border: 1.5px solid #D64527;
  color: #D64527;
  font-weight: 700;
  letter-spacing: .1em;
  rotate: -3deg;
}

/* Widescreen cover */
.mvcs-cv {
  position: relative;
  background: linear-gradient(180deg, ${CS_FILM} 0%, ${CS_FILM} 50%, var(--mv-bone) 50%, var(--mv-bone) 100%);
  padding-bottom: 32px;
}
.mvcs-cover {
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 24px 54px -16px rgba(0,0,0,.6);
  background: #081726;
  aspect-ratio: 16 / 10;
  width: 100%;
}
.mvcs-cover img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  display: block;
}
.mvcs-sweep {
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,.08) 50%, transparent 60%);
  pointer-events: none;
}
.mvcs-ctag {
  position: absolute;
  top: 16px;
  left: 16px;
  font-size: 11px;
  letter-spacing: .12em;
  text-transform: uppercase;
  padding: 6px 10px;
  border-radius: 4px;
  background: rgba(14, 13, 12, 0.75);
  color: var(--mv-cloud);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
}
.mvcs-cover-figma-badge {
  position: absolute;
  bottom: 16px;
  right: 16px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 6px;
  background: var(--mv-brass);
  color: #141210;
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 6px 18px rgba(0,0,0,.4);
  transition: transform .2s, background .2s;
}
.mvcs-cover-figma-badge:hover {
  transform: translateY(-2px);
  background: #FF9E4A;
}

/* Paper section */
.mvcs-pp {
  padding: clamp(48px, 6vw, 84px) 0;
}
.mvcs-lead {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  gap: 36px;
  align-items: flex-start;
  padding-bottom: clamp(36px, 4vw, 56px);
  border-bottom: 1px solid var(--hair);
}
.mvcs-lt {
  margin: 10px 0 0;
  font-size: clamp(24px, 2.8vw, 36px);
  line-height: 1.25;
  letter-spacing: -.02em;
  color: var(--mv-ink);
}
.mvcs-stat {
  padding-left: 28px;
  border-left: 1px solid var(--hair);
}
.mvcs-big {
  margin: 6px 0 4px;
  font-size: clamp(36px, 4vw, 56px);
  font-weight: 800;
  line-height: 1;
  color: #D64527;
}
.mvcs-bl {
  margin: 0;
  font-size: 13px;
  line-height: 1.45;
  color: var(--mv-mut);
}

.mvcs-ch {
  padding: clamp(48px, 5vw, 72px) 0;
  border-bottom: 1px solid var(--hair);
}
.mvcs-body p {
  font-size: clamp(16px, 1.25vw, 18px);
  line-height: 1.65;
  color: color-mix(in srgb, var(--mv-ink) 88%, transparent);
  max-width: 820px;
  margin: 0 0 16px;
}
.mvcs-did {
  list-style: none;
  padding: 0;
  margin: 32px 0 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}
.mvcs-did li {
  display: flex;
  gap: 16px;
  padding: 20px;
  border-radius: 6px;
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
}
.mvcs-did li span {
  font-size: 13px;
  font-weight: 700;
  color: var(--mv-brass);
}
.mvcs-did li b {
  display: block;
  font-size: 15px;
  color: var(--mv-ink);
  margin-bottom: 6px;
}
.mvcs-did li p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--mv-mut);
}

/* =============================================================================
   LUGGAGE TAGS (EXACTLY MATCHING USER IMAGE media_1795430331727_86364a0e.jpg)
   ============================================================================= */
.fac-tag-showcase-box {
  background: #EBE5DA;
  border-radius: 12px;
  padding: clamp(24px, 3.5vw, 40px);
  border: 1px solid #D8D2C6;
  box-shadow: 0 8px 24px -8px rgba(0,0,0,.08);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(28px, 4vw, 48px);
  margin-top: 28px;
}
.fac-tag-column {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.fac-tag-group-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}
.fac-tag-group-title h3 {
  margin: 0;
  font-size: 24px;
  font-weight: 800;
  color: #141210;
}
.fac-tag-count-badge {
  background: #F25A38;
  color: #FFF;
  font-size: 10px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 4px;
  letter-spacing: .06em;
}
.fac-tag-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
@media (max-width: 860px) {
  .fac-tag-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 520px) {
  .fac-tag-grid {
    grid-template-columns: 1fr;
  }
}
.fac-luggage-tag {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 10px 10px 12px;
  border-radius: 4px;
  box-shadow: 0 3px 8px rgba(0,0,0,.06);
  clip-path: polygon(12px 0, 100% 0, 100% 100%, 0 100%, 0 12px);
  transition: transform .2s cubic-bezier(.2,.8,.2,1), box-shadow .2s;
  cursor: default;
}
.fac-luggage-tag:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 14px rgba(0,0,0,.12);
}
.fac-luggage-tag.is-white {
  background: #FFF;
  color: #141210;
  border-right: 5px solid #FF5A36;
}
.fac-luggage-tag.is-black {
  background: #141210;
  color: #FFF;
  border: 1px solid rgba(255,255,255,0.08);
}
.fac-tag-grommet {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #D9D4CC;
  border: 1.5px solid #BCB6AC;
  box-shadow: inset 0 1px 2px rgba(0,0,0,.35);
  flex-shrink: 0;
  display: grid;
  place-items: center;
}
.fac-tag-grommet.is-glow {
  background: #141210;
  border: 1.5px solid #FF5A36;
  box-shadow: 0 0 6px rgba(255,90,54,0.7);
}
.fac-tag-grommet.is-glow span {
  display: block;
  width: 3.5px;
  height: 3.5px;
  border-radius: 50%;
  background: #FF5A36;
}
.fac-tag-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  overflow: hidden;
}
.fac-tag-info b {
  font-size: 13px;
  font-weight: 700;
  line-height: 1.15;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.fac-tag-info span {
  font-size: 8.5px;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: #8A8478;
}
.fac-luggage-tag.is-black .fac-tag-info span {
  color: #9C968A;
}

/* =============================================================================
   VOSS PRESS CLIPPINGS (MATCHES USER IMAGE media_1795430154926_384564e3.jpg)
   ============================================================================= */
.fac-clipping-grid-3 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px 24px;
  padding-top: 18px;
}
.fac-clipping-grid-2 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  gap: 36px 28px;
  padding-top: 18px;
}
.fac-press-clipping {
  position: relative;
  z-index: 1;
  filter: drop-shadow(0 2px 1px rgba(0,0,0,.06)) drop-shadow(0 12px 24px rgba(0,0,0,.12));
  transition: transform .4s cubic-bezier(.2,.8,.2,1), filter .4s;
}
.fac-press-clipping.is-tilt-left {
  transform: rotate(-2.2deg);
}
.fac-press-clipping.is-tilt-right {
  transform: rotate(2.4deg);
}
.fac-press-clipping.is-tilt-center {
  transform: rotate(-0.8deg);
}
.fac-press-clipping:hover {
  z-index: 10;
  transform: translateY(-6px) rotate(0deg) scale(1.02);
  filter: drop-shadow(0 4px 2px rgba(0,0,0,.06)) drop-shadow(0 24px 36px rgba(0,0,0,.16));
}
.fac-clipping-tape {
  position: absolute;
  z-index: 3;
  left: 50%;
  top: -12px;
  width: 104px;
  height: 26px;
  background: #F68565;
  transform: translate(-50%, 0) rotate(-1.5deg);
  box-shadow: inset 0 0 0 100px rgba(255,255,255,.14);
  opacity: .88;
}
.fac-clipping-body {
  position: relative;
  padding: 34px 28px 28px;
  background: var(--clip);
  background-image: linear-gradient(180deg, rgba(255,255,255,.35), rgba(0,0,0,.025)),
    url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .05 0'/></filter><rect width='120' height='120' filter='url(%23n)'/></svg>");
}
.fac-clipping-dl {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin: 0 0 16px;
  padding-bottom: 10px;
  border-bottom: 3px double color-mix(in srgb, var(--mv-ink) 55%, transparent);
  font-size: 11.5px;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: var(--mv-ink);
}
.fac-clipping-q {
  position: relative;
  margin: 0 0 12px;
  font-size: clamp(20px, 1.8vw, 24px);
  line-height: 1.18;
  letter-spacing: -.025em;
  font-weight: 700;
  color: var(--mv-ink);
}
.fac-clipping-qm {
  display: block;
  height: .5em;
  margin: 0 0 .12em -.04em;
  font-size: 2.2em;
  line-height: .9;
  font-weight: 800;
  color: var(--mv-ink);
}
.fac-clipping-text {
  margin: 0 0 16px;
  font-size: 13.5px;
  line-height: 1.5;
  color: color-mix(in srgb, var(--mv-ink) 85%, transparent);
}
.fac-clipping-by {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 11px;
  letter-spacing: .06em;
  text-transform: uppercase;
  padding-top: 12px;
  border-top: 1px solid color-mix(in srgb, var(--mv-ink) 16%, transparent);
  color: var(--mv-mut);
}
.fac-clipping-by b {
  color: var(--mv-ink);
}
.fac-clipping-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.fac-clipping-list li {
  font-size: 12.5px;
  line-height: 1.45;
  color: color-mix(in srgb, var(--mv-ink) 88%, transparent);
  position: relative;
  padding-left: 14px;
}
.fac-clipping-list li::before {
  content: "•";
  position: absolute;
  left: 0;
  color: var(--mv-brass);
}
.fac-clipping-byline {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid color-mix(in srgb, var(--mv-ink) 16%, transparent);
}
.fac-avatar-circle {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #203F58;
  color: #FFF;
  display: grid;
  place-items: center;
  font-weight: 800;
  font-size: 14px;
  flex-shrink: 0;
}
.fac-clipping-byline cite {
  display: block;
  font-size: 15px;
  color: var(--mv-ink);
}
.fac-clipping-byline p {
  margin: 2px 0 0;
  font-size: 11px;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: var(--mv-mut);
}
.fac-persona-spec {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-top: 14px;
  padding-top: 10px;
  border-top: 1px dashed rgba(20, 18, 16, 0.2);
  font-size: 10.5px;
}
.fac-persona-spec span {
  display: block;
  color: var(--mv-mut);
  letter-spacing: .06em;
}
.fac-persona-spec b {
  display: block;
  color: var(--mv-ink);
  margin-top: 2px;
  font-size: 11px;
}

/* Center review card */
.fac-press-clipping.is-center-review {
  max-width: 680px;
  width: 100%;
  transform: rotate(-1.2deg);
}

/* Competitor Table */
.fac-voss-table-wrap {
  overflow-x: auto;
}
.fac-voss-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  text-align: left;
}
.fac-voss-table th, .fac-voss-table td {
  padding: 12px 14px;
  border-bottom: 1px solid var(--hair);
}
.fac-voss-table th {
  text-transform: uppercase;
  letter-spacing: .08em;
  color: var(--mv-mut);
  font-size: 11px;
}
.fac-voss-row-highlight {
  background: rgba(246, 146, 104, 0.12);
}
.fac-pill-green {
  display: inline-block;
  padding: 3px 8px;
  border-radius: 4px;
  background: rgba(39, 201, 63, 0.18);
  color: #147D28;
  font-weight: 700;
  font-size: 11px;
}
.fac-voss-box {
  padding: 24px;
  border-radius: 6px;
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
}

/* Information Architecture (Hierarchical Tree Architecture) */
.fac-ia-tree-canvas {
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
  border-radius: 12px;
  padding: clamp(24px, 3.5vw, 40px);
  margin-top: 24px;
  box-shadow: 0 12px 32px -8px rgba(0,0,0,.06);
}
.fac-ia-filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: clamp(28px, 4vw, 40px);
  padding-bottom: 20px;
  border-bottom: 1px solid var(--hair);
}
.fac-ia-filter-label {
  font-size: 11px;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--mv-mut);
  margin-right: 4px;
}
.fac-ia-filter-btn {
  padding: 6px 14px;
  border-radius: 20px;
  border: 1px solid var(--hair);
  background: var(--mv-bone);
  color: var(--mv-ink);
  font-size: 11px;
  letter-spacing: .06em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all .2s;
}
.fac-ia-filter-btn:hover {
  border-color: var(--mv-brass);
  color: var(--mv-brass);
}
.fac-ia-filter-btn.is-active {
  background: #102030;
  color: #FFF;
  border-color: #102030;
  box-shadow: 0 4px 12px rgba(16, 32, 48, 0.25);
}

/* L0 Root Node Wrap */
.fac-ia-root-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 0;
}
.fac-ia-node.is-root {
  background: #102030;
  color: #FFF;
  padding: 24px 32px;
  border-radius: 10px;
  text-align: center;
  max-width: 580px;
  width: 100%;
  border: 1px solid rgba(255,255,255,0.15);
  box-shadow: 0 16px 36px -8px rgba(16,32,48,0.35);
  position: relative;
  z-index: 2;
}
.fac-ia-badge-row {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}
.fac-ia-level-pill {
  font-size: 10px;
  letter-spacing: .12em;
  padding: 3px 8px;
  border-radius: 4px;
  background: #F69268;
  color: #102030;
  font-weight: 700;
}
.fac-ia-status-pill {
  font-size: 10px;
  letter-spacing: .1em;
  padding: 3px 8px;
  border-radius: 4px;
  background: rgba(255,255,255,0.12);
  color: #FFF;
}
.fac-ia-node.is-root h3 {
  margin: 0 0 6px;
  font-size: clamp(20px, 2.2vw, 26px);
  color: #FFF;
  font-weight: 800;
}
.fac-ia-node.is-root p {
  margin: 0;
  font-size: 12px;
  letter-spacing: .04em;
  color: rgba(255,255,255,0.7);
}

/* Tree Trunk & Branches */
.fac-ia-stem-trunk {
  width: 2px;
  height: 28px;
  background: color-mix(in srgb, var(--mv-ink) 25%, transparent);
}
.fac-ia-branch-distributor {
  position: relative;
  width: calc(100% - 24%);
  height: 2px;
  background: color-mix(in srgb, var(--mv-ink) 25%, transparent);
  margin-bottom: 24px;
}
.fac-ia-branch-joint {
  position: absolute;
  top: -4px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #102030;
  border: 2px solid var(--mv-sheet);
}
.fac-ia-branch-joint.joint-1 { left: 0%; transform: translateX(-50%); }
.fac-ia-branch-joint.joint-2 { left: 33.33%; transform: translateX(-50%); }
.fac-ia-branch-joint.joint-3 { left: 66.66%; transform: translateX(-50%); }
.fac-ia-branch-joint.joint-4 { left: 100%; transform: translateX(-50%); }

/* 4 Pillars Tree Grid */
.fac-ia-pillars-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
.fac-ia-pillar-card {
  position: relative;
  background: var(--mv-bone);
  border: 1px solid var(--hair);
  border-radius: 8px;
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  transition: all .3s cubic-bezier(.2,.8,.2,1);
}
.fac-ia-pillar-card.is-active {
  opacity: 1;
  border-color: #35637C;
  box-shadow: 0 10px 28px -6px rgba(0,0,0,.08);
}
.fac-ia-pillar-card.is-dimmed {
  opacity: 0.35;
  filter: grayscale(0.6);
}
.fac-ia-connector-top {
  position: absolute;
  top: -24px;
  left: 50%;
  transform: translateX(-50%);
  width: 2px;
  height: 24px;
  background: color-mix(in srgb, var(--mv-ink) 25%, transparent);
}
.fac-ia-pillar-header {
  padding-bottom: 14px;
  margin-bottom: 16px;
  border-bottom: 1px solid var(--hair);
}
.fac-ia-level-tag {
  display: inline-block;
  font-size: 10px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: #F69268;
  font-weight: 700;
  margin-bottom: 4px;
}
.fac-ia-pillar-header h4 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 800;
  color: var(--mv-ink);
}
.fac-ia-pillar-header p {
  margin: 0;
  font-size: 11px;
  letter-spacing: .02em;
  color: var(--mv-mut);
}

/* L2 Submodules List */
.fac-ia-submodules-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.fac-ia-submodule {
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
  border-radius: 6px;
  padding: 12px 10px;
}
.fac-ia-sub-header {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-bottom: 8px;
}
.fac-ia-tree-branch {
  font-family: monospace;
  font-size: 12px;
  color: #35637C;
  font-weight: 700;
}
.fac-ia-sub-header b {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--mv-ink);
}
.fac-ia-leaf-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  padding-left: 18px;
}
.fac-ia-leaf-pills span {
  font-size: 10px;
  letter-spacing: .02em;
  padding: 2px 7px;
  border-radius: 4px;
  background: var(--mv-bone);
  border: 1px solid var(--hair);
  color: var(--mv-mut);
  white-space: nowrap;
}

@media (max-width: 1099px) {
  .fac-ia-pillars-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .fac-ia-branch-distributor {
    display: none;
  }
  .fac-ia-stem-trunk {
    display: none;
  }
  .fac-ia-connector-top {
    display: none;
  }
}
@media (max-width: 640px) {
  .fac-ia-pillars-grid {
    grid-template-columns: 1fr;
  }
}

/* FigJam Interactive Canvas Board */
.fac-figjam-board {
  padding: 28px;
  border-radius: 12px;
  background: #F4F1EA;
  background-image: radial-gradient(rgba(20, 18, 16, 0.12) 1.5px, transparent 1.5px);
  background-size: 18px 18px;
  border: 1.5px solid #DDD7CC;
  box-shadow: inset 0 2px 8px rgba(0,0,0,.04);
}
.fac-figjam-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  padding-bottom: 18px;
  border-bottom: 1.5px dashed #D2CBC0;
  margin-bottom: 24px;
}
.fac-figjam-logo {
  font-size: 12px;
  letter-spacing: .08em;
  text-transform: uppercase;
  font-weight: 700;
  color: #141210;
}
.fac-figjam-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  font-size: 11.5px;
  color: #555047;
}
.fac-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.fac-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  display: inline-block;
}
.fac-dot.is-green { background: #27C93F; }
.fac-dot.is-blue { background: #0084FF; }
.fac-dot.is-yellow { background: #FFB703; }
.fac-dot.is-purple { background: #9D4EDD; }

.fac-figjam-diagram {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
}
.fac-fj-card {
  padding: 14px 16px;
  border-radius: 8px;
  background: #FFF;
  border: 1px solid #D6D0C5;
  box-shadow: 0 4px 10px rgba(0,0,0,.06);
  min-width: 170px;
  max-width: 210px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.fac-fj-card.is-start {
  border-left: 4px solid #27C93F;
}
.fac-fj-card.is-decision {
  border-left: 4px solid #FFB703;
  background: #FFFDF7;
}
.fac-fj-card.is-process {
  border-left: 4px solid #0084FF;
}
.fac-fj-card.is-goal {
  border-left: 4px solid #9D4EDD;
  background: #FAF6FF;
}
.fac-fj-step {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: .08em;
  color: #7A7468;
}
.fac-fj-card b {
  font-size: 13.5px;
  color: #141210;
  line-height: 1.25;
}
.fac-fj-card p {
  margin: 0;
  font-size: 11px;
  line-height: 1.35;
  color: #6C665C;
}
.fac-fj-connector {
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Wireframes */
.fac-voss-wire-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  margin-top: 24px;
}
.fac-voss-wire-card {
  padding: 18px;
  border-radius: 6px;
  background: #EBE7E0;
  border: 1.5px dashed #C3BCB0;
}
.fac-voss-wire-header {
  display: flex;
  align-items: center;
  gap: 6px;
  padding-bottom: 12px;
  border-bottom: 1px solid #D6D0C4;
  font-size: 11px;
  color: #6C665C;
}
.fac-voss-wire-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #C3BCB0;
}
.fac-voss-wire-body {
  padding: 18px 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.fac-wire-row-bar {
  height: 12px;
  width: 60%;
  background: #D6D0C4;
  border-radius: 2px;
}
.fac-wire-grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.fac-wire-box {
  height: 80px;
  background: #DFD9CE;
  border-radius: 4px;
}
.fac-wire-lines {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.fac-wire-lines span {
  display: block;
  height: 6px;
  background: #D6D0C4;
  border-radius: 2px;
}
.fac-wire-lines span:nth-child(2) { width: 85%; }
.fac-wire-lines span:nth-child(3) { width: 50%; }
.fac-wire-row-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.fac-wire-btn-wire {
  height: 28px;
  background: #C3BCB0;
  border-radius: 4px;
}
.fac-wire-table-header {
  height: 14px;
  background: #C3BCB0;
  border-radius: 2px;
}
.fac-wire-table-row {
  height: 10px;
  background: #DFD9CE;
  border-radius: 2px;
}
.fac-voss-wire-caption {
  margin: 0;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: .08em;
  color: #6C665C;
  text-align: center;
  padding-top: 10px;
  border-top: 1px solid #D6D0C4;
}

/* =============================================================================
   EXACT DESIGN SYSTEM REPLICA (media_1795425709090_ef0ecabe.png)
   ============================================================================= */
/* Design System & Typography Studio */
.fac-ds-studio-wrap {
  display: flex;
  flex-direction: column;
  gap: 36px;
  margin-top: 28px;
}

/* Section A: Specimen Grid */
.fac-specimen-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.fac-specimen-card {
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
  border-radius: 10px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 16px rgba(0,0,0,.04);
  transition: transform .2s, box-shadow .2s;
}
.fac-specimen-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 28px rgba(0,0,0,.08);
}
.fac-specimen-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.fac-specimen-badge {
  font-size: 10px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--mv-brass);
  font-weight: 700;
}
.fac-specimen-role {
  font-size: 10px;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--mv-mut);
}
.fac-specimen-hero {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 20px;
  margin-bottom: 16px;
  border-bottom: 1px solid var(--hair);
}
.fac-giant-glyph {
  font-size: 72px;
  font-weight: 800;
  line-height: .9;
  color: var(--mv-ink);
}
.fac-specimen-metrics {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 10px;
  letter-spacing: .06em;
  color: var(--mv-mut);
  border-left: 2px solid var(--hair);
  padding-left: 10px;
}
.fac-specimen-meta h4 {
  margin: 0 0 8px;
  font-size: 19px;
  font-weight: 700;
  color: var(--mv-ink);
}
.fac-specimen-meta p {
  margin: 0 0 16px;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--mv-mut);
}
.fac-specimen-charset {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px dashed var(--hair);
  font-size: 11px;
  letter-spacing: .08em;
  color: var(--mv-mut);
  word-break: break-all;
}

/* Section B: Live Type Waterfall */
.fac-waterfall-card {
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
  border-radius: 12px;
  padding: clamp(24px, 3.5vw, 36px);
  box-shadow: 0 8px 24px rgba(0,0,0,.05);
}
.fac-waterfall-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 20px;
}
.fac-waterfall-badge {
  font-size: 10px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--mv-brass);
  font-weight: 700;
  display: block;
  margin-bottom: 4px;
}
.fac-waterfall-header h4 {
  margin: 0;
  font-size: clamp(20px, 2.2vw, 26px);
  font-weight: 800;
  color: var(--mv-ink);
}
.fac-weight-toggles {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
}
.fac-weight-btn {
  padding: 4px 10px;
  border-radius: 4px;
  border: 1px solid var(--hair);
  background: var(--mv-bone);
  color: var(--mv-ink);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  transition: all .2s;
}
.fac-weight-btn:hover {
  border-color: var(--mv-brass);
}
.fac-weight-btn.is-active {
  background: #102030;
  color: #FFF;
  border-color: #102030;
}

/* Tester Input Bar */
.fac-tester-input-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  border-radius: 8px;
  background: var(--mv-bone);
  border: 1px solid var(--hair);
  margin-bottom: 28px;
}
.fac-tester-icon {
  font-size: 14px;
  font-weight: 700;
  color: var(--mv-brass);
}
.fac-tester-input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 16px;
  color: var(--mv-ink);
  outline: none;
}
.fac-tester-reset {
  padding: 4px 10px;
  border-radius: 4px;
  border: 1px solid var(--hair);
  background: var(--mv-sheet);
  font-size: 11px;
  cursor: pointer;
  color: var(--mv-mut);
}

/* 5 Scale Waterfall Rows */
.fac-scale-waterfall {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.fac-scale-row {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 24px;
  align-items: baseline;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--hair);
}
.fac-scale-caliper {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 11px;
}
.fac-scale-caliper b {
  font-size: 12.5px;
  color: var(--mv-ink);
}
.fac-scale-caliper span {
  color: var(--mv-mut);
}
.fac-caliper-tag {
  display: inline-block;
  margin-top: 4px;
  font-size: 9.5px;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: var(--mv-brass);
  font-weight: 700;
}
.fac-scale-sample {
  color: var(--mv-ink);
  word-break: break-word;
}

/* Section C: Living Color Token Studio */
.fac-color-studio-wrap {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.fac-color-studio-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 12px;
}
.fac-color-studio-header h4 {
  margin: 0;
  font-size: clamp(20px, 2.2vw, 26px);
  font-weight: 800;
  color: var(--mv-ink);
}
.fac-color-cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 14px;
}
.fac-color-card {
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0,0,0,.04);
  cursor: pointer;
  transition: transform .2s, box-shadow .2s;
}
.fac-color-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 28px rgba(0,0,0,.1);
}
.fac-color-preview-block {
  height: 130px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
}
.fac-color-badge-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 10px;
  letter-spacing: .08em;
  font-weight: 700;
}
.fac-c-contrast {
  padding: 2px 6px;
  border-radius: 3px;
  background: rgba(0,0,0,0.25);
  font-size: 9px;
}
.fac-color-copy-prompt {
  font-size: 10px;
  letter-spacing: .12em;
  text-align: center;
  opacity: 0;
  transition: opacity .2s;
  background: rgba(0,0,0,0.4);
  padding: 4px 8px;
  border-radius: 4px;
  align-self: center;
}
.fac-color-card:hover .fac-color-copy-prompt {
  opacity: 1;
}
.fac-color-main-hex {
  font-size: 16px;
  font-weight: 800;
  letter-spacing: .06em;
}
.fac-color-info-block {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.fac-color-name-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
.fac-color-name-row b {
  font-size: 14px;
  color: var(--mv-ink);
}
.fac-color-name-row span {
  font-size: 10px;
  color: var(--mv-mut);
}
.fac-color-info-block p {
  margin: 0;
  font-size: 11.5px;
  line-height: 1.45;
  color: var(--mv-mut);
}
.fac-color-ramp-bar {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  height: 6px;
  border-radius: 3px;
  overflow: hidden;
  margin-top: 4px;
}
.fac-ramp-step {
  height: 100%;
}

/* Section D: Living Components Lab */
.fac-ds-components-lab {
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
  border-radius: 12px;
  padding: clamp(24px, 3.5vw, 36px);
  box-shadow: 0 8px 24px rgba(0,0,0,.05);
}
.fac-lab-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--hair);
}
.fac-lab-header h4 {
  margin: 0;
  font-size: clamp(20px, 2.2vw, 26px);
  font-weight: 800;
  color: var(--mv-ink);
}
.fac-lab-interactive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
}
.fac-lab-item {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.fac-lab-label {
  font-size: 11px;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--mv-mut);
  font-weight: 700;
}
.fac-lab-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
.fac-ds-btn-primary {
  padding: 10px 18px;
  border-radius: 6px;
  background: #F69268;
  color: #102030;
  border: none;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(246, 146, 104, 0.4);
  transition: transform .2s;
}
.fac-ds-btn-primary:hover {
  transform: translateY(-1px);
}
.fac-ds-btn-secondary {
  padding: 10px 18px;
  border-radius: 6px;
  background: #102030;
  color: #FFF;
  border: none;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
}
.fac-ds-btn-ghost {
  padding: 9px 16px;
  border-radius: 6px;
  background: transparent;
  color: var(--mv-ink);
  border: 1px solid var(--hair);
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
}
.fac-ds-chip-active {
  padding: 6px 12px;
  border-radius: 20px;
  background: #35637C;
  color: #F9F7F6;
  font-size: 12px;
  font-weight: 600;
}
.fac-ds-chip {
  padding: 6px 12px;
  border-radius: 20px;
  background: var(--mv-bone);
  border: 1px solid var(--hair);
  color: var(--mv-ink);
  font-size: 12px;
  font-weight: 600;
}
.fac-ds-badge-green {
  padding: 6px 12px;
  border-radius: 20px;
  background: rgba(39, 201, 63, 0.16);
  color: #147D28;
  font-size: 12px;
  font-weight: 700;
}
.fac-ds-badge-orange {
  padding: 6px 12px;
  border-radius: 20px;
  background: rgba(246, 146, 104, 0.2);
  color: #C85828;
  font-size: 12px;
  font-weight: 700;
}
.fac-lab-input-box {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.fac-lab-input-box label {
  font-size: 11px;
  color: var(--mv-mut);
}
.fac-fake-input {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  border-radius: 6px;
  background: var(--mv-bone);
  border: 1.5px solid #35637C;
  box-shadow: 0 0 0 3px rgba(53, 99, 124, 0.15);
  font-size: 13px;
  color: var(--mv-ink);
}
.fac-fake-input b {
  font-size: 10px;
  letter-spacing: .08em;
  color: #147D28;
  background: rgba(39, 201, 63, 0.14);
  padding: 2px 6px;
  border-radius: 3px;
}

@media (max-width: 900px) {
  .fac-specimen-grid {
    grid-template-columns: 1fr;
  }
  .fac-scale-row {
    grid-template-columns: 1fr;
    gap: 8px;
  }
}

/* High-Fidelity UI Screens in Fixed-Height Slider */
.fac-screen-slider-stage {
  width: 100%;
  max-width: 100%;
  margin: 28px auto 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.fac-slider-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--hair);
}
.fac-slider-counter-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.fac-slider-counter {
  font-size: 11px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--mv-mut);
}
.fac-slider-counter b {
  color: var(--mv-brass);
}
.fac-slider-active-title {
  margin: 0;
  font-size: clamp(18px, 2vw, 22px);
  font-weight: 800;
  color: var(--mv-ink);
}
.fac-slider-controls-group {
  display: flex;
  align-items: center;
  gap: 12px;
}
.fac-slider-view-toggle {
  display: flex;
  align-items: center;
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
  border-radius: 6px;
  padding: 3px;
  gap: 2px;
}
.fac-toggle-pill {
  padding: 5px 11px;
  border-radius: 4px;
  border: none;
  background: transparent;
  color: var(--mv-mut);
  font-size: 11px;
  letter-spacing: .06em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all .2s;
}
.fac-toggle-pill:hover {
  color: var(--mv-ink);
}
.fac-toggle-pill.is-active {
  background: var(--mv-bone);
  color: var(--mv-ink);
  font-weight: 700;
  box-shadow: 0 1px 3px rgba(0,0,0,.08);
}
.fac-toggle-pill.is-fit-toggle {
  background: var(--mv-bone);
  color: var(--mv-ink);
  border: 1px solid var(--hair);
}
.fac-slider-arrow-btns {
  display: flex;
  align-items: center;
  gap: 6px;
}
.fac-slider-arrow {
  width: 36px;
  height: 36px;
  border-radius: 6px;
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
  color: var(--mv-ink);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: all .2s cubic-bezier(.2,.8,.2,1);
}
.fac-slider-arrow:hover {
  background: #102030;
  color: #FFF;
  border-color: #102030;
  transform: translateY(-1px);
}

/* Slider Track */
.fac-screen-slider-track {
  width: 100%;
}
.fac-screen-slider-track.is-single {
  display: block;
}
.fac-screen-slider-track.is-dual {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}

.fac-voss-mockup-frame {
  border-radius: 10px;
  overflow: hidden;
  background: #141210;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 48px -12px rgba(0,0,0,.4);
  display: flex;
  flex-direction: column;
}
.fac-mockup-chrome {
  height: 36px;
  padding: 0 14px;
  background: #252220;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
}
.fac-chrome-dots {
  display: flex;
  gap: 6px;
}
.fac-chrome-dots b {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}
.fac-chrome-url {
  font-size: 11px;
  color: rgba(241, 236, 228, 0.65);
  letter-spacing: .04em;
}
.fac-chrome-tag {
  font-size: 10px;
  color: var(--mv-brass);
  letter-spacing: .08em;
  font-weight: 700;
}

/* STRICT FIXED HEIGHT VIEWPORT */
.fac-screen-slider-viewport {
  position: relative;
  width: 100%;
  height: clamp(420px, 52vw, 620px);
  background: #0D0C0B;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.fac-screen-slider-track.is-dual .fac-screen-slider-viewport {
  height: clamp(340px, 40vw, 480px);
}
.fac-screen-slider-img {
  width: 100%;
  height: 100%;
  display: block;
}
.fac-screen-slider-img.is-contain {
  object-fit: contain;
  object-position: center;
  padding: 14px;
}
.fac-screen-slider-img.is-cover {
  object-fit: cover;
  object-position: top center;
}

.fac-mockup-caption {
  padding: 18px 24px;
  background: var(--mv-sheet);
  border-top: 1px solid var(--hair);
  min-height: 96px;
}
.fac-caption-badge-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}
.fac-caption-category {
  font-size: 10px;
  letter-spacing: .12em;
  color: #F69268;
  font-weight: 700;
}
.fac-caption-resolution {
  font-size: 10px;
  letter-spacing: .08em;
  color: var(--mv-mut);
}
.fac-mockup-caption h4 {
  margin: 0 0 6px;
  font-size: 17px;
  font-weight: 800;
  color: var(--mv-ink);
}
.fac-mockup-caption p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--mv-mut);
}

/* Interactive Thumbnails Strip */
.fac-slider-thumbnails-strip {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 10px;
  margin-top: 4px;
}
.fac-thumb-card {
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
  border-radius: 6px;
  padding: 6px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: left;
  transition: all .2s;
}
.fac-thumb-card:hover {
  border-color: var(--mv-brass);
  transform: translateY(-2px);
}
.fac-thumb-card.is-active {
  border-color: #102030;
  background: var(--mv-bone);
  box-shadow: 0 4px 12px rgba(16, 32, 48, 0.15);
}
.fac-thumb-preview {
  width: 100%;
  aspect-ratio: 16/10;
  border-radius: 4px;
  overflow: hidden;
  background: #0E0D0C;
}
.fac-thumb-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  display: block;
}
.fac-thumb-info {
  display: flex;
  align-items: baseline;
  gap: 6px;
  overflow: hidden;
}
.fac-thumb-index {
  font-size: 10px;
  color: var(--mv-brass);
  font-weight: 700;
  flex-shrink: 0;
}
.fac-thumb-info b {
  font-size: 11px;
  color: var(--mv-ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@media (max-width: 860px) {
  .fac-screen-slider-track.is-dual {
    grid-template-columns: 1fr;
  }
  .fac-slider-thumbnails-strip {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (max-width: 540px) {
  .fac-slider-thumbnails-strip {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Interactive Prototyping Widget */
.fac-voss-proto-widget {
  padding: 28px;
  border-radius: 8px;
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
}
.fac-proto-slider {
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: var(--mv-fog);
  accent-color: var(--mv-brass);
  cursor: pointer;
}
.fac-proto-summary {
  padding: 16px;
  border-radius: 6px;
  background: var(--mv-bone);
  border: 1px solid var(--hair);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.fac-proto-stat-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
}
.fac-highlight-row {
  padding-top: 6px;
  border-top: 1px dashed var(--hair);
}
.fac-total-row {
  padding-top: 10px;
  border-top: 1px solid var(--hair);
}
.fac-proto-loupe-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 16/10;
  border-radius: 6px;
  overflow: hidden;
  background: #141210;
  cursor: crosshair;
  margin-top: 16px;
}
.fac-proto-loupe-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.fac-proto-loupe-glass {
  position: absolute;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  border: 2px solid #FFF;
  box-shadow: 0 0 0 4px rgba(0,0,0,.4), 0 8px 24px rgba(0,0,0,.5);
  pointer-events: none;
  transform: translate(-50%, -50%);
  background-repeat: no-repeat;
}
.fac-proto-loupe-badge {
  position: absolute;
  bottom: 10px;
  left: 10px;
  font-size: 10.5px;
  padding: 4px 8px;
  border-radius: 4px;
  background: rgba(14, 13, 12, 0.8);
  color: var(--mv-cloud);
}

/* Heatmap Analysis */
.fac-voss-heatmap-box {
  padding: 24px;
  border-radius: 8px;
  background: var(--mv-sheet);
  border: 1px solid var(--hair);
}
.fac-heatmap-toggle-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.fac-heatmap-toggle-bar h4 {
  margin: 4px 0 0;
  font-size: 18px;
}
.fac-heatmap-toggle-btn {
  padding: 8px 14px;
  border-radius: 4px;
  background: #252220;
  color: var(--mv-cloud);
  border: 1px solid var(--hair);
  font-size: 12px;
  cursor: pointer;
  transition: all .2s;
}
.fac-heatmap-toggle-btn.is-active {
  background: #FF4D3D;
  border-color: #FF4D3D;
  color: #FFF;
  font-weight: 700;
}
.fac-heatmap-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 16/9;
  border-radius: 6px;
  overflow: hidden;
  background: #141210;
}
.fac-heatmap-base-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.fac-heatmap-overlay {
  position: absolute;
  inset: 0;
  background: rgba(16, 32, 48, 0.35);
  pointer-events: none;
}
.fac-hotspot {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.fac-hotspot-core {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  filter: blur(8px);
}
.fac-hotspot-1 {
  top: 35%;
  left: 28%;
}
.fac-hotspot-1 .fac-hotspot-core {
  background: radial-gradient(circle, rgba(255, 60, 0, 0.9) 0%, rgba(255, 200, 0, 0.6) 60%, transparent 100%);
  width: 80px;
  height: 80px;
}
.fac-hotspot-2 {
  top: 55%;
  right: 22%;
}
.fac-hotspot-2 .fac-hotspot-core {
  background: radial-gradient(circle, rgba(255, 30, 0, 0.9) 0%, rgba(255, 180, 0, 0.5) 60%, transparent 100%);
  width: 64px;
  height: 64px;
}
.fac-hotspot-3 {
  bottom: 22%;
  right: 22%;
}
.fac-hotspot-3 .fac-hotspot-core {
  background: radial-gradient(circle, rgba(0, 150, 255, 0.8) 0%, rgba(0, 230, 255, 0.4) 60%, transparent 100%);
  width: 50px;
  height: 50px;
}
.fac-hotspot-label {
  font-size: 11px;
  padding: 3px 8px;
  border-radius: 4px;
  background: rgba(14, 13, 12, 0.85);
  color: #FFF;
  white-space: nowrap;
}
.fac-heatmap-metric {
  display: flex;
  gap: 12px;
  padding: 16px;
  border-radius: 6px;
  background: var(--mv-bone);
  border: 1px solid var(--hair);
}
.fac-heat-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-top: 4px;
  flex-shrink: 0;
}
.fac-heat-dot.is-red { background: #FF3C00; box-shadow: 0 0 8px #FF3C00; }
.fac-heat-dot.is-orange { background: #FF9E4A; box-shadow: 0 0 8px #FF9E4A; }
.fac-heat-dot.is-blue { background: #00A6FF; box-shadow: 0 0 8px #00A6FF; }
.fac-heatmap-metric b {
  display: block;
  font-size: 15px;
  margin-bottom: 4px;
}
.fac-heatmap-metric p {
  margin: 0;
  font-size: 13px;
  line-height: 1.45;
  color: var(--mv-mut);
}

/* Next Project Band */
.mvcs-nx {
  padding: clamp(64px, 8vw, 110px) 0;
  background: ${CS_FILM};
}
.mvcs-nxg {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  gap: clamp(36px, 6vw, 72px);
  align-items: center;
}
.mvcs-lead3 {
  position: relative;
  aspect-ratio: 16/10;
  border-radius: 8px;
  overflow: hidden;
  background: #1A1816;
  text-decoration: none;
  display: block;
  box-shadow: 0 20px 48px -14px rgba(0,0,0,.6);
}
.mvcs-ncv img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform .4s cubic-bezier(.2,.8,.2,1);
}
.mvcs-lead3:hover .mvcs-ncv img {
  transform: scale(1.04);
}
.mvcs-ldr {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 50% 50%, #3a3834, #1d1c1a 72%);
  opacity: .2;
  transition: opacity .3s;
}
.mvcs-lead3:hover .mvcs-ldr {
  opacity: 0;
}
.mvcs-num {
  font-size: clamp(64px, 8vw, 120px);
  font-weight: 800;
  color: ${CS_LIGHT};
}
.mvcs-ldr em {
  position: absolute;
  left: 16px;
  bottom: 14px;
  font-style: normal;
  font-size: 12px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--mv-cloud);
}
.mvcs-open {
  position: absolute;
  right: 14px;
  bottom: 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 6px;
  background: var(--mv-brass);
  color: #141210;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: .08em;
  text-transform: uppercase;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity .3s, transform .3s;
}
.mvcs-lead3:hover .mvcs-open {
  opacity: 1;
  transform: translateY(0);
}
.mvcs-nt {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.mvcs-nm {
  margin: 0;
  font-size: 12px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--mv-mut);
}
.mvcs-nn {
  margin: 0;
  font-size: clamp(40px, 5.5vw, 76px);
  line-height: .92;
  letter-spacing: -.03em;
}
.mvcs-ns {
  margin: 0;
  font-size: 16px;
  line-height: 1.55;
  color: color-mix(in srgb, var(--mv-cloud) 80%, transparent);
  max-width: 480px;
}
.mvcs-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 8px;
}

/* Responsive adjustments */
@media (max-width: 1099px) {
  .mvcs-hero {
    grid-template-columns: 1fr;
    gap: 36px;
  }
  .mvcs-nxg {
    grid-template-columns: 1fr;
  }
  .fac-voss-mockup-grid {
    grid-template-columns: 1fr;
  }
  .fac-ds-exact-container {
    grid-template-columns: 1fr;
  }
  .fac-tag-showcase-box {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 809px) {
  .mvcs-lead {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .mvcs-stat {
    padding-left: 0;
    border-left: none;
    border-top: 1px solid var(--hair);
    padding-top: 20px;
  }
  .mvcs-sheet {
    padding: 20px 18px 18px 36px;
  }
  .fac-figjam-diagram {
    flex-direction: column;
    align-items: stretch;
  }
  .fac-fj-connector {
    rotate: 90deg;
    padding: 10px 0;
  }
  .fac-tag-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
`;

