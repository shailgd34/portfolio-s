/**
 * Fresh Art Club Case Study & Consistent Atmospheric Cover Generator
 *
 * Exports `composeAtmosphericCover` for reuse across future portfolio covers
 * (matching the atmospheric dusk backdrop + centered floating UI card style).
 */

import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const ROOT = process.cwd();
const RAW_DIR = path.join(ROOT, 'public', 'portfolio', 'fresh art club');
const OUT_DIR = path.join(ROOT, 'public', 'images', 'projects', 'artwork-e-commerce-platform');
const SCREENS_DIR = path.join(OUT_DIR, 'screens');
const SHOWCASES_DIR = path.join(OUT_DIR, 'showcases');

function roundedMask(w, h, r = 16) {
  return Buffer.from(
    `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${w}" height="${h}" rx="${r}" fill="#fff"/></svg>`
  );
}

function cardShadowSvg(canvasW, canvasH, cardW, cardH, x, y, r = 16) {
  return Buffer.from(`
    <svg width="${canvasW}" height="${canvasH}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="cardShadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="26" stdDeviation="32" flood-color="#141820" flood-opacity="0.22" />
          <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#141820" flood-opacity="0.12" />
        </filter>
      </defs>
      <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" rx="${r}" fill="#FFFFFF" filter="url(#cardShadow)" />
    </svg>
  `);
}

function atmosphericBackdropSvg(width, height) {
  // Soft dusk / alpine horizon gradient matching the reusable cover template
  return Buffer.from(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stop-color="#D4D2D8" />
          <stop offset="38%" stop-color="#E4CFC4" />
          <stop offset="72%" stop-color="#C6B7BA" />
          <stop offset="100%" stop-color="#9CA2AF" />
        </linearGradient>
        <radialGradient id="sunWash" cx="0.24" cy="0.32" r="0.62">
          <stop offset="0%" stop-color="#F7DFC8" stop-opacity="0.72" />
          <stop offset="55%" stop-color="#E2BEB0" stop-opacity="0.32" />
          <stop offset="100%" stop-color="#B0B4C2" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="ridgeFar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#A6AEBD" stop-opacity="0.65" />
          <stop offset="100%" stop-color="#8790A2" stop-opacity="0.9" />
        </linearGradient>
        <linearGradient id="ridgeNear" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#798294" stop-opacity="0.78" />
          <stop offset="100%" stop-color="#5E6676" stop-opacity="0.92" />
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#sky)" />
      <rect width="${width}" height="${height}" fill="url(#sunWash)" />
      <path d="M0 ${Math.round(height * 0.56)} Q ${Math.round(width * 0.22)} ${Math.round(height * 0.41)}, ${Math.round(width * 0.48)} ${Math.round(height * 0.54)} T ${width} ${Math.round(height * 0.47)} L ${width} ${height} L 0 ${height} Z" fill="url(#ridgeFar)" />
      <path d="M0 ${Math.round(height * 0.72)} Q ${Math.round(width * 0.3)} ${Math.round(height * 0.62)}, ${Math.round(width * 0.62)} ${Math.round(height * 0.71)} T ${width} ${Math.round(height * 0.65)} L ${width} ${height} L 0 ${height} Z" fill="url(#ridgeNear)" />
    </svg>
  `);
}

/**
 * Reusable 1600x1200 cover composer: atmospheric blurred backdrop + centered floating UI card.
 */
export async function composeAtmosphericCover({
  srcPath,
  outPath,
  width = 1600,
  height = 1200,
  cardMaxW = 1140,
  cardMaxH = 860,
  radius = 18,
}) {
  const meta = await sharp(srcPath).metadata();
  const cropH = Math.min(meta.height, Math.round(meta.width * (cardMaxH / cardMaxW)));

  const cardBuf = await sharp(srcPath)
    .extract({ left: 0, top: 0, width: meta.width, height: cropH })
    .resize({ width: cardMaxW, height: cardMaxH, fit: 'cover', position: 'top' })
    .toBuffer();

  const roundedCard = await sharp(cardBuf)
    .ensureAlpha()
    .composite([{ input: roundedMask(cardMaxW, cardMaxH, radius), blend: 'dest-in' }])
    .png()
    .toBuffer();

  const x = Math.round((width - cardMaxW) / 2);
  const y = Math.round((height - cardMaxH) / 2);

  const backdrop = await sharp(atmosphericBackdropSvg(width, height))
    .blur(18)
    .modulate({ brightness: 1.01, saturation: 0.94 })
    .toBuffer();

  const shadow = cardShadowSvg(width, height, cardMaxW, cardMaxH, x, y, radius);

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  await sharp(backdrop)
    .composite([
      { input: shadow, top: 0, left: 0 },
      { input: roundedCard, top: y, left: x },
    ])
    .webp({ quality: 92 })
    .toFile(outPath);
}

async function buildBrowserMockup({ srcPath, outW, outH, barH = 30 }) {
  const meta = await sharp(srcPath).metadata();
  const contentH = outH - barH;
  const cropH = Math.min(meta.height, Math.round(meta.width * (contentH / outW)));

  const screenshot = await sharp(srcPath)
    .extract({ left: 0, top: 0, width: meta.width, height: cropH })
    .resize({ width: outW, height: contentH, fit: 'cover', position: 'top' })
    .png()
    .toBuffer();

  const chromeSvg = Buffer.from(`
    <svg width="${outW}" height="${outH}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${outW}" height="${outH}" rx="14" fill="#FFFFFF" />
      <rect width="${outW}" height="${barH}" rx="14" fill="#F8F7F4" />
      <rect y="${barH - 8}" width="${outW}" height="8" fill="#F8F7F4" />
      <line x1="0" y1="${barH}" x2="${outW}" y2="${barH}" stroke="#E6E2DA" stroke-width="1" />
      <circle cx="18" cy="${Math.round(barH / 2)}" r="4.5" fill="#E3DBD0" />
      <circle cx="33" cy="${Math.round(barH / 2)}" r="4.5" fill="#E3DBD0" />
      <circle cx="48" cy="${Math.round(barH / 2)}" r="4.5" fill="#E3DBD0" />
    </svg>
  `);

  const framedBuf = await sharp(chromeSvg)
    .composite([{ input: screenshot, top: barH, left: 0 }])
    .png()
    .toBuffer();

  const composed = await sharp(framedBuf)
    .ensureAlpha()
    .composite([{ input: roundedMask(outW, outH, 14), blend: 'dest-in' }])
    .png()
    .toBuffer();

  return composed;
}

async function composeHeroBanner() {
  const width = 1920;
  const height = 1080;

  const homeImg = path.join(RAW_DIR, 'get strted light theme.jpg');
  const discImg = path.join(RAW_DIR, 'discovery.png');
  const detailImg = path.join(RAW_DIR, 'Artwork details.png');

  // Side browser mockups + elevated center homepage browser
  const leftBrowser = await buildBrowserMockup({ srcPath: discImg, outW: 640, outH: 640, barH: 26 });
  const rightBrowser = await buildBrowserMockup({ srcPath: detailImg, outW: 640, outH: 640, barH: 26 });
  const centerBrowser = await buildBrowserMockup({ srcPath: homeImg, outW: 1080, outH: 810, barH: 32 });

  const leftX = 76;
  const leftY = 230;
  const rightX = width - 76 - 640;
  const rightY = 230;
  const centerX = Math.round((width - 1080) / 2);
  const centerY = Math.round((height - 810) / 2);

  await sharp({
    create: { width, height, channels: 4, background: '#F3F0E7' },
  })
    .composite([
      { input: cardShadowSvg(width, height, 640, 640, leftX, leftY, 14), top: 0, left: 0 },
      { input: leftBrowser, top: leftY, left: leftX },
      { input: cardShadowSvg(width, height, 640, 640, rightX, rightY, 14), top: 0, left: 0 },
      { input: rightBrowser, top: rightY, left: rightX },
      { input: cardShadowSvg(width, height, 1080, 810, centerX, centerY, 14), top: 0, left: 0 },
      { input: centerBrowser, top: centerY, left: centerX },
    ])
    .webp({ quality: 92 })
    .toFile(path.join(OUT_DIR, 'hero.webp'));
}

async function optimizeScreens() {
  fs.mkdirSync(SCREENS_DIR, { recursive: true });

  const mapping = [
    ['get strted light theme.jpg', 'home-cream-full.webp', 1080, 88],
    ['explore.png', 'explore.webp', 1440, 86],
    ['discovery.png', 'discovery.webp', 1440, 86],
    ['Artwork list.png', 'artwork-list.webp', 1440, 86],
    ['Artwork details.png', 'artwork-detail.webp', 1440, 88],
    ['price plan.png', 'price-plan.webp', 1440, 88],
    ['cart page.png', 'cart.webp', 1440, 88],
    ['artist.png', 'artist-directory.webp', 1440, 86],
    ['artist details.png', 'artist-detail.webp', 1440, 86],
    ['artist portfolio.png', 'artist-portfolio.webp', 1440, 86],
    ['Circle page.png', 'circle-page.webp', 1440, 86],
    ['Circle blog.png', 'circle-blog.webp', 1440, 86],
    ['Dashboard.png', 'admin-dashboard.webp', 1440, 88],
    ['login.png', 'auth-login.webp', 1200, 88],
    ['registration.png', 'auth-register.webp', 1200, 88],
    ['Forget password.png', 'auth-forgot.webp', 1200, 88],
  ];

  for (const [src, dest, maxW, quality] of mapping) {
    const srcPath = path.join(RAW_DIR, src);
    const outPath = path.join(SCREENS_DIR, dest);
    if (!fs.existsSync(srcPath)) {
      console.warn('Missing screen:', src);
      continue;
    }
    await sharp(srcPath)
      .resize({ width: maxW, withoutEnlargement: true })
      .webp({ quality })
      .toFile(outPath);
  }
}

async function generateShowcaseCrops() {
  fs.mkdirSync(SHOWCASES_DIR, { recursive: true });

  // Clean focused viewport crops without repeated website footers or blank tails
  const crops = [
    ['get strted light theme.jpg', 'home-editorial.webp', 0, 1500, 1440, 1440],
    ['get strted light theme.jpg', 'home-subscriptions.webp', 2180, 2140, 1440, 1440],
    ['Artwork list.png', 'purchase-grid.webp', 155, 1180, 1440, 1440],
    ['discovery.png', 'discovery-exhibitions.webp', 155, 1120, 1440, 1440],
    ['explore.png', 'visual-search.webp', 155, 1120, 1440, 1440],
    ['Artwork details.png', 'artwork-detail-stage.webp', 155, 1080, 1440, 1440],
    ['cart page.png', 'purchase-cart.webp', 155, 820, 1440, 1440],
    ['price plan.png', 'subscription-plans.webp', 155, 960, 1440, 1440],
    ['artist.png', 'artist-directory.webp', 155, 1140, 1440, 1440],
    ['artist details.png', 'artist-profile.webp', 155, 1060, 1440, 1440],
    ['artist portfolio.png', 'artist-portfolio.webp', 155, 1060, 1440, 1440],
    ['Circle page.png', 'circle-feed.webp', 155, 1180, 1440, 1440],
    ['Circle blog.png', 'circle-blogs.webp', 155, 1120, 1440, 1440],
    ['Dashboard.png', 'admin-dashboard-clean.webp', 0, 1860, 1440, 1440],
  ];

  for (const [src, dest, top, height, maxW, width] of crops) {
    const srcPath = path.join(RAW_DIR, src);
    if (!fs.existsSync(srcPath)) continue;
    const meta = await sharp(srcPath).metadata();
    const safeH = Math.min(height, meta.height - top);
    await sharp(srcPath)
      .extract({ left: 0, top, width: Math.min(width, meta.width), height: safeH })
      .resize({ width: maxW, withoutEnlargement: true })
      .webp({ quality: 88 })
      .toFile(path.join(SHOWCASES_DIR, dest));
  }
}

async function run() {
  console.log('Generating Fresh Art Club atmospheric cover (1600x1200)...');
  await composeAtmosphericCover({
    srcPath: path.join(RAW_DIR, 'get strted light theme.jpg'),
    outPath: path.join(OUT_DIR, 'cover.webp'),
  });

  console.log('Generating floating art-inspired hero mockup (1920x1080)...');
  await composeAtmosphericCover({
    srcPath: path.join(RAW_DIR, 'get strted light theme.jpg'),
    outPath: path.join(OUT_DIR, 'hero-mockup.webp'),
    width: 1920,
    height: 1080,
    cardMaxW: 1360,
    cardMaxH: 880,
    radius: 20,
  });

  console.log('Generating Fresh Art Club multi-screen hero (1920x1080)...');
  await composeHeroBanner();

  console.log('Generating non-destructive showcase crops (no repeated footers)...');
  await generateShowcaseCrops();

  console.log('Optimising all 16 Fresh Art Club screens to WebP...');
  await optimizeScreens();

  console.log('Fresh Art Club media pipeline complete.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
