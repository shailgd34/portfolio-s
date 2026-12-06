# Portfolio Content & Maintenance Guide

This guide explains how to update your portfolio without editing complex layout or component files.

---

## 1. Adding or Editing a Project

All archive projects live in `src/data/projects.json` (and are enriched by `src/data/portfolioCatalog.js`).

To **add a new project**:
1. Add a new object to `src/data/projects.json` with:
   - `id` & `slug` (URL-friendly name, e.g., `"my-new-app"`)
   - `title` (Project title)
   - `category` (`"Product Design"`, `"SaaS"`, `"Mobile Apps"`, `"Websites"`)
   - `type` (e.g., `"SaaS Web Application"`)
   - `description` (1–2 concise sentences explaining the problem or purpose)
   - `image` (fallback path inside `public/`, e.g., `"/images/projects/my-new-app/cover.webp"`)
   - `liveLink` / `figmaLink` (verified external URLs)
2. Add your cover and hero images to `public/images/projects/my-new-app/`:
   - `cover.webp` (`1600 × 1200`, 4:3 ratio)
   - `hero.webp` (`1920 × 1080`, 16:9 ratio)

---

## 2. Changing Featured Projects on the Homepage

Open `src/data/portfolioCatalog.js` and edit the `FEATURED_HOME_IDS` array (up to 6 project `id` strings):

```js
export const FEATURED_HOME_IDS = [
  'neuro-kaizen',
  'fresh-art-club',
  'nzl-app',
  'health-management-platform',
  'morrow-ai',
  'active-communities',
];
```

Order inside this array controls the display order in the Homepage **Selected work** grid.

---

## 3. Adding or Updating Detailed Case Study Sections

Detailed case studies live in `src/data/caseStudies.js`.

Each case study object uses optional fields—any section you leave out is automatically hidden without leaving blank gaps:
- `overview`: array of short paragraphs
- `problem`: `{ intro, points: [{ title, detail }] }`
- `challenges`: array of strings
- `approach`: array of strings
- `understandingUsers`: `{ note, groups: [{ title, needs: [] }] }`
- `architecture`: `{ label, iaPillars: [{ pillar, items: [] }], flowTitle, flowSteps: [{ step, title, detail }] }`
- `designDecisions`: array of `{ title, problem, decision, why, image, caption }`
- `designSystem`: `{ summary, fonts, colors }`
- `screensGallery`: array of `{ src, title, caption }`
- `testing`, `collaboration`, `outcome`, `verificationNote`

To promote a Showcase project to a full Case Study:
1. Add its slug entry to `src/data/caseStudies.js`.
2. Add its `id` to `DETAILED_CASE_STUDY_IDS` in `src/data/portfolioCatalog.js`.

---

## 4. Generating Uniform 4:3 & 16:9 Project Images

Whenever you add new raw screenshots to `public/portfolio/`, you can regenerate standardised WebP covers (`1600 × 1200`) and heroes (`1920 × 1080`) cleanly with:

```bash
node scripts/generate-project-images.mjs
```

---

## 5. Updating Resume, Experience & Contact Details

1. **PDF Resume**: Replace `Sheelash Singh Bhadoriya - Resume.pdf` in the repository root. `next.config.mjs` automatically syncs it to `public/` on build and dev startup.
2. **Profile, Email, Phone, LinkedIn & Employment History**: Edit `src/data/portfolioContent.js` (`PROFILE`, `HOME_INTRO`, `HOME_ABOUT`, `VERIFIED_EXPERIENCE`, `ABOUT_CONTENT`).

---

## 6. Changing Theme Colours or Typography

All design tokens live at the top of `src/app/globals.css`:

```css
:root {
  --mn-bg: #FFFFFF;
  --mn-ink: #050505;
  --mn-body: #141414;
  --mn-surface: #FAFAFA;
  --mn-pill: #F7F7F7;
  --mn-green: #0EA43B;
}
```

Typography uses `Inter` loaded in `src/app/layout.js` with `Menoa`-inspired clean spacing and Framer Motion interactions in `src/components/menoa/`.

---

## 7. Preserved Previous Portfolio Edition

Your earlier dark-studio Voss portfolio design remains intact in `src/components/voss/` and on the `archive/voss-legacy` Git branch. It is also viewable live at `/voss`, `/voss/work`, `/voss-preview`, and `/retro`.
