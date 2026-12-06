/**
 * Programmatic Image Composition Script using Sharp
 * Composes uniform 4:3 thumbnails (1600x1200 WebP) and 16:9 heroes (1920x1080 WebP)
 * in public/images/projects/<slug>/ using actual product screenshots,
 * muted project backgrounds, subtle natural drop shadows, and zero added text.
 */

import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const ROOT = process.cwd();
const OUT_BASE = path.join(ROOT, 'public', 'images', 'projects');
const PROJECTS = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src', 'data', 'projects.json'), 'utf8')
);

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Curated muted editorial backgrounds per project / category
const MUTED_BG_BY_ID = {
  'neuro-kaizen': '#ECEEE9',
  'fresh-art-club': '#F1ECE4',
  'morrow-ai': '#EAEFF4',
  'nzl-app': '#EBF0F7',
  'health-management-platform': '#E8F0ED',
  'active-communities': '#EFF1EC',
  'easyride': '#F3F0E6',
  'tuga-trades': '#EAECEF',
  'pace-pulse': '#EAEFF5',
  'travialia': '#F2EDE8',
  'shivom-builders': '#EDEBE7',
  'atelier-noir': '#EAE8E6',
  'parkin-app': '#E8EFEA',
};

const FALLBACK_BG = ['#EFECE6', '#EAEFF2', '#ECEFE9', '#F0ECE8', '#EBECEF'];

function pickBg(id, idx) {
  if (MUTED_BG_BY_ID[id]) return MUTED_BG_BY_ID[id];
  return FALLBACK_BG[idx % FALLBACK_BG.length];
}

// Select the cleanest raw flat UI screenshot when available
const PREFERRED_RAW_COVER = {
  'fresh-art-club': 'public/portfolio/fresh art club/discovery.png',
  'morrow-ai': 'public/portfolio/Morrow AI/figma_home_screen.png',
  'parkin-app': 'public/portfolio/Parkin App/1600x1200.png',
};

const PREFERRED_RAW_HERO = {
  'fresh-art-club': 'public/portfolio/fresh art club/herobanner.png',
  'morrow-ai': 'public/portfolio/Morrow AI/figma_home_screen.png',
};

function createShadowSvg(w, h, innerW, innerH, x, y, radius = 14) {
  return Buffer.from(`
    <svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="sh" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="16" stdDeviation="24" flood-color="#191919" flood-opacity="0.12" />
          <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#191919" flood-opacity="0.06" />
        </filter>
      </defs>
      <rect x="${x}" y="${y}" width="${innerW}" height="${innerH}" rx="${radius}" fill="#FFFFFF" filter="url(#sh)" />
    </svg>
  `);
}

function createRoundedMaskSvg(w, h, radius = 14) {
  return Buffer.from(
    `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${w}" height="${h}" rx="${radius}" fill="#fff"/></svg>`
  );
}

async function composeCanvas({ srcPath, outPath, width, height, bgHex, padX, padY }) {
  if (!fs.existsSync(srcPath)) return false;

  const targetMaxW = width - padX * 2;
  const targetMaxH = height - padY * 2;

  const meta = await sharp(srcPath).metadata();
  if (!meta.width || !meta.height) return false;

  // For ultra-tall full-page captures, crop top viewport (max 4:3 aspect) so UI stays legible
  let pipeline = sharp(srcPath);
  let effW = meta.width;
  let effH = meta.height;

  if (effH > effW * 0.95) {
    const cropH = Math.round(effW * 0.72);
    pipeline = pipeline.extract({ left: 0, top: 0, width: effW, height: Math.min(effH, cropH) });
    effH = Math.min(effH, cropH);
  }

  const resizedBuf = await pipeline
    .resize({
      width: targetMaxW,
      height: targetMaxH,
      fit: 'inside',
      withoutEnlargement: false,
    })
    .toBuffer();

  const resMeta = await sharp(resizedBuf).metadata();
  const rw = resMeta.width;
  const rh = resMeta.height;
  const x = Math.round((width - rw) / 2);
  const y = Math.round((height - rh) / 2);

  const maskSvg = createRoundedMaskSvg(rw, rh, 14);
  const roundedImg = await sharp(resizedBuf)
    .ensureAlpha()
    .composite([{ input: maskSvg, blend: 'dest-in' }])
    .png()
    .toBuffer();

  const shadowSvg = createShadowSvg(width, height, rw, rh, x, y, 14);

  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  await sharp({
    create: {
      width,
      height,
      channels: 4,
      background: bgHex,
    },
  })
    .composite([
      { input: shadowSvg, top: 0, left: 0 },
      { input: roundedImg, top: y, left: x },
    ])
    .webp({ quality: 88 })
    .toFile(outPath);

  return true;
}

async function composeMorrowHero(outPath, bgHex) {
  const mainScreen = path.join(ROOT, 'public/portfolio/Morrow AI/figma_home_screen.png');
  const voiceModal = path.join(ROOT, 'public/portfolio/Morrow AI/figma_voice_modal.png');
  if (!fs.existsSync(mainScreen) || !fs.existsSync(voiceModal)) return false;

  const width = 1920;
  const height = 1080;

  const s1Buf = await sharp(mainScreen)
    .resize({ width: 1220, height: 840, fit: 'inside' })
    .toBuffer();
  const s1Meta = await sharp(s1Buf).metadata();
  const s1Rounded = await sharp(s1Buf)
    .ensureAlpha()
    .composite([{ input: createRoundedMaskSvg(s1Meta.width, s1Meta.height, 14), blend: 'dest-in' }])
    .png()
    .toBuffer();

  const s2Buf = await sharp(voiceModal)
    .resize({ width: 420, height: 740, fit: 'inside' })
    .toBuffer();
  const s2Meta = await sharp(s2Buf).metadata();
  const s2Rounded = await sharp(s2Buf)
    .ensureAlpha()
    .composite([{ input: createRoundedMaskSvg(s2Meta.width, s2Meta.height, 14), blend: 'dest-in' }])
    .png()
    .toBuffer();

  const gap = 36;
  const totalW = s1Meta.width + gap + s2Meta.width;
  const startX = Math.round((width - totalW) / 2);
  const y1 = Math.round((height - s1Meta.height) / 2);
  const y2 = Math.round((height - s2Meta.height) / 2);

  const shadow1 = createShadowSvg(width, height, s1Meta.width, s1Meta.height, startX, y1, 14);
  const shadow2 = createShadowSvg(
    width,
    height,
    s2Meta.width,
    s2Meta.height,
    startX + s1Meta.width + gap,
    y2,
    14
  );

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  await sharp({
    create: { width, height, channels: 4, background: bgHex },
  })
    .composite([
      { input: shadow1, top: 0, left: 0 },
      { input: shadow2, top: 0, left: 0 },
      { input: s1Rounded, top: y1, left: startX },
      { input: s2Rounded, top: y2, left: startX + s1Meta.width + gap },
    ])
    .webp({ quality: 88 })
    .toFile(outPath);

  return true;
}

async function optimizeScreen(srcRel, outPath) {
  const fullSrc = path.join(ROOT, srcRel);
  if (!fs.existsSync(fullSrc)) return false;
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  await sharp(fullSrc)
    .resize({ width: 1920, withoutEnlargement: true })
    .webp({ quality: 86 })
    .toFile(outPath);
  return true;
}

async function run() {
  console.log(`Processing ${PROJECTS.length} projects into public/images/projects/...`);
  let okCount = 0;

  for (let i = 0; i < PROJECTS.length; i++) {
    const p = PROJECTS[i];
    const slug = slugify(p.slug || p.id || p.title || p.name);
    if (slug === 'artwork-e-commerce-platform') {
      okCount++;
      continue;
    }
    const idSlug = slugify(p.id);
    const bgHex = pickBg(p.id, i);

    const relImg = (p.image || '').replace(/^\//, '');
    const defaultSrc = path.join(ROOT, 'public', decodeURIComponent(relImg));
    const coverSrc = PREFERRED_RAW_COVER[p.id]
      ? path.join(ROOT, PREFERRED_RAW_COVER[p.id])
      : defaultSrc;
    const heroSrc = PREFERRED_RAW_HERO[p.id]
      ? path.join(ROOT, PREFERRED_RAW_HERO[p.id])
      : defaultSrc;

    const projDir = path.join(OUT_BASE, slug);
    const coverOut = path.join(projDir, 'cover.webp');
    const heroOut = path.join(projDir, 'hero.webp');

    const ok1 = await composeCanvas({
      srcPath: coverSrc,
      outPath: coverOut,
      width: 1600,
      height: 1200,
      bgHex,
      padX: 72,
      padY: 72,
    });

    let ok2 = false;
    if (p.id === 'morrow-ai') {
      ok2 = await composeMorrowHero(heroOut, bgHex);
    } else {
      ok2 = await composeCanvas({
        srcPath: heroSrc,
        outPath: heroOut,
        width: 1920,
        height: 1080,
        bgHex,
        padX: 120,
        padY: 72,
      });
    }

    if (ok1 && ok2) okCount++;
  }

  // Export clean WebP screen sets for featured case studies
  const facScreens = [
    ['public/portfolio/fresh art club/herobanner.png', 'artwork-e-commerce-platform/screens/01-hero-landing.webp'],
    ['public/portfolio/fresh art club/discovery.png', 'artwork-e-commerce-platform/screens/02-discovery-catalog.webp'],
    ['public/portfolio/fresh art club/Artwork details.png', 'artwork-e-commerce-platform/screens/03-artwork-detail.webp'],
    ['public/portfolio/fresh art club/price plan.png', 'artwork-e-commerce-platform/screens/04-subscription-plans.webp'],
    ['public/portfolio/fresh art club/Artwork list.png', 'artwork-e-commerce-platform/screens/05-catalog-purchase.webp'],
    ['public/portfolio/fresh art club/Circle blog.png', 'artwork-e-commerce-platform/screens/06-community-journal.webp'],
    ['public/portfolio/fresh art club/get strted light theme.jpg', 'artwork-e-commerce-platform/screens/07-onboarding-flow.webp'],
  ];

  const morrowScreens = [
    ['public/portfolio/Morrow AI/figma_home_screen.png', 'morrow-ai/screens/01-workspace-home.webp'],
    ['public/portfolio/Morrow AI/figma_voice_modal.png', 'morrow-ai/screens/02-voice-hud.webp'],
    ['public/portfolio/Morrow AI/figma_add_task_modal.png', 'morrow-ai/screens/03-task-modal.webp'],
    ['public/portfolio/Morrow AI/main.png', 'morrow-ai/screens/04-system-overview.webp'],
  ];

  const neuroScreens = [
    ['public/portfolio/Neuro Kaizen/mainone.png', 'cognitive-performance-saas-platform/screens/01-dashboard-overview.webp'],
    ['public/portfolio/Neuro Kaizen/maintwo.png', 'cognitive-performance-saas-platform/screens/02-analytics-trend.webp'],
  ];

  const nzlScreens = [
    ['public/portfolio/Nzl App/mainone.png', 'reverse-bidding-services-marketplace/screens/01-mobile-feed.webp'],
    ['public/portfolio/Nzl App/maintwo.png', 'reverse-bidding-services-marketplace/screens/02-product-detail.webp'],
    ['public/portfolio/Nzl App/ChatGPT Image Sep 29, 2026, 12_11_42 PM.png', 'reverse-bidding-services-marketplace/screens/03-bidding-flow.webp'],
    ['public/portfolio/Nzl App/ChatGPT Image Sep 29, 2026, 12_13_38 PM.png', 'reverse-bidding-services-marketplace/screens/04-offers-auth-alerts.webp'],
  ];

  for (const [src, dest] of [...facScreens, ...morrowScreens, ...neuroScreens, ...nzlScreens]) {
    await optimizeScreen(src, path.join(OUT_BASE, dest));
  }

  console.log(`Completed image composition: ${okCount}/${PROJECTS.length} projects generated.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
