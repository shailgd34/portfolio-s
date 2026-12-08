import rawProjects from './projects.json';
import { logosData } from './logosData';
import { postersData } from './postersData';

export function slugify(str) {
  if (!str) return '';
  return String(str)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Normalise raw projects into five clean, intuitive categories:
 * - Product Design
 * - SaaS
 * - Mobile Apps
 * - Websites
 * - Visual Design
 */
export function normaliseCategory(p) {
  const id = (p.id || '').toLowerCase();
  const cat = (p.category || '').toLowerCase();
  const type = (p.type || '').toLowerCase();
  const title = (p.title || p.name || '').toLowerCase();

  if (id === 'fresh-art-club' || id === 'morrow-ai' || id === 'atelier-noir' || id === 'travialia') {
    return 'Product Design';
  }
  if (
    id === 'neuro-kaizen' ||
    id === 'health-management-platform' ||
    id === 'tuga-trades' ||
    id === 'pace-pulse' ||
    id === 'active-communities' ||
    id === 'runner' ||
    cat.includes('fintech') ||
    cat.includes('saas') ||
    cat.includes('healthcare') ||
    type.includes('saas') ||
    type.includes('dashboard')
  ) {
    return 'SaaS';
  }
  if (id === 'hireute') {
    return 'Websites';
  }
  if (
    cat.includes('mobile') ||
    type.includes('mobile') ||
    id.includes('app') ||
    title.includes('app') ||
    id === 'easyride' ||
    id === 'coach-max' ||
    id === 'pryo-app' ||
    id === 'npr-carpentry' ||
    id.includes('bnl') ||
    id.includes('tradezone') ||
    id.includes('sizasend') ||
    id.includes('bus') ||
    id.includes('harmonity')
  ) {
    return 'Mobile Apps';
  }
  if (cat.includes('framer') || type.includes('framer') || id.includes('framer')) {
    return 'Framer';
  }
  if (
    type.includes('wordpress') ||
    cat.includes('wordpress') ||
    id === 'kzm-consulting' ||
    id === 'semrossi'
  ) {
    return 'WordPress';
  }
  if (
    cat.includes('agency') ||
    cat.includes('real estate') ||
    cat.includes('corporate') ||
    cat.includes('luxury') ||
    type.includes('website') ||
    type.includes('web design') ||
    type.includes('react / next')
  ) {
    return 'Websites';
  }
  return 'Product Design';
}

// Detailed Case Studies available in src/data/caseStudies.js
export const DETAILED_CASE_STUDY_IDS = new Set([
  'fresh-art-club',
  'neuro-kaizen',
  'active-communities',
  'nzl-app',
  'seductive-seeker',
  'Useful finance management Saas Platform',
  'ij-art-bank',
  'Stockmate - Ecommerce Stock',
  'health-management-platform',
  'morrow-ai',
  '7sens',
  'easyride',
]);

// Preferred 6 projects on the Homepage (honestly mapped to verified repo projects)
// Note: Katyayani Partner App & merged Healthcare Reverse Bidding Platform are missing from
// the existing codebase assets and are documented transparently in MIGRATION-AUDIT-REPORT.md.
export const FEATURED_HOME_IDS = [
  'neuro-kaizen',
  'fresh-art-club',
  'active-communities',
  'nzl-app',
  'seductive-seeker',
  'Useful finance management Saas Platform',
  '7sens ',
];

const SHORT_PROBLEM_DESC = {
  'neuro-kaizen':
    'Simplifying cognitive test reports and daily readiness check-ins into a clear executive B2B SaaS interface.',
  'fresh-art-club':
    'Enabling European artists and collectors to buy, rent and manage original artworks without gallery middlemen.',
  'nzl-app':
    'Clarifying reverse-bidding live price drops and buyer urgency in a mobile-first commerce app.',
  'health-management-platform':
    'Organising patient diagnostics, doctor schedules and medical records inside one clinical SaaS workspace.',
  'morrow-ai':
    'Replacing linear chat threads with a calmer multimodal workspace combining chat, voice and task tracking.',
  'active-communities':
    'Structuring local activity discovery and group event exploration in an early community portal prototype.',
  'easyride':
    'Designing upfront fare transparency and quick mobile booking flows for daily city commuting.',
  'tuga-trades':
    'Reducing visual noise in multi-panel market charts and order placement controls.',
  'pace-pulse':
    'Presenting run pace, cadence and training volume clearly in a performance web dashboard.',
};

export const portfolioProjects = rawProjects
  .filter((p) => p.slug !== 'agricultural-machinery-marketplace-website')
  .map((p, index) => {
  const slug = slugify(p.slug || p.id || p.title || p.name);
  const id = p.id || slug;
  const category = normaliseCategory(p);
  const isDetailed = DETAILED_CASE_STUDY_IDS.has(id);
  const featuredIndex = FEATURED_HOME_IDS.indexOf(id);

  const generatedCover = `/images/projects/${slug}/cover.webp`;
  const generatedHero = `/images/projects/${slug}/hero.webp`;

  // Honest verification status note
  const isAiPlaceholderCover = p.featureTag === 'generated-ai';

  return {
    id,
    slug,
    legacyAliases: Array.from(
      new Set(
        [
          slugify(p.id),
          slugify(p.slug),
          slugify(p.name),
          slugify(p.title),
        ].filter(Boolean)
      )
    ),
    title: p.title || p.name,
    shortTitle: p.name || p.title,
    shortDescription:
      SHORT_PROBLEM_DESC[id] ||
      p.description ||
      'Interface design and product architecture.',
    category,
    originalCategory: p.category,
    projectType: p.type || p.category,
    featured: featuredIndex !== -1,
    featuredOrder: featuredIndex !== -1 ? featuredIndex : 999 + index,
    hasCaseStudy: isDetailed,
    caseStudyStatus: isDetailed ? 'detailed' : 'showcase',
    documentationNote:
      id === 'health-management-platform'
        ? 'Marked for further case study documentation'
        : isAiPlaceholderCover
          ? 'Early visual concept — raw product screens pending documentation'
          : null,
    coverImage: generatedCover,
    heroImage: generatedHero,
    coverBgColor:
      id === 'fresh-art-club'
        ? '#EBE7DF'
        : id === 'neuro-kaizen'
        ? '#0B0F17'
        : id === 'active-communities'
        ? '#E6F1F4'
        : id === 'nzl-app'
        ? '#EEF3FB'
        : id === 'seductive-seeker'
        ? '#141218'
        : id === 'Useful finance management Saas Platform'
        ? '#EBF2FA'
        : category === 'SaaS'
        ? '#EEF2F7'
        : category === 'Mobile Apps'
        ? '#F1F5F9'
        : '#EFECE6',
    deviceType:
      category === 'Mobile Apps' || id === 'coach-max' || slug === 'luxury-beauty-salon-booking-platform'
        ? 'mobile'
        : category === 'SaaS'
        ? 'desktop-app'
        : 'browser',
    animationType:
      id === 'nzl-app' ? 'combined' : 'vertical-scroll',
    hoverScrollImage:
      id === 'fresh-art-club'
        ? '/images/projects/artwork-e-commerce-platform/screens/home-cream-full.webp'
        : id === 'neuro-kaizen'
        ? '/images/projects/cognitive-performance-saas-platform/screens/client-dashboard.webp'
        : id === 'active-communities'
        ? '/images/projects/civic-community-engagement-platform/screens/local-directory.webp'
        : id === 'seductive-seeker'
        ? '/images/projects/lifestyle-dating-discovery-platform/screens/homepage.webp'
        : id === 'Useful finance management Saas Platform'
        ? '/images/projects/financial-management-saas-platform/screens/homepage.webp'
        : [
            'atelier-noir',
            'trading-financial-analytics-platform',
            'luxury-sensory-creative-experience',
            'global-logistics-freight-platform',
            'e-commerce-stock-inventory-platform',
            'commercial-property-management-portal',
            'bespoke-carpentry-craftsmanship-portal',
            'easyride',
            'bar-nightlife-discovery-app',
            'fine-art-investment-curation-platform',
            'curaa-blend-lab',
            'athletic-coaching-mentorship-platform',
            'smart-living-iot-automation-app',
            'luxury-beauty-salon-booking-platform',
            'task-habit-tracker-mobile-app',
            'photo-sharing-licensing-mobile-app',
            'luxury-diamond-jewelry-e-commerce',
            'fine-art-gallery-exhibition-platform',
            'digital-creative-growth-agency-platform',
            'facilities-management-commercial-services-website',
            'content-marketing-agency-website',
            'artisan-studio-textile-workshop-website',
            'industrial-water-storage-engineering-website',
            'industrial-automation-engineering-solutions-website',
            'shivom-builders',
            'creative-studio-interactive-showcase',
            'telecommunication-voice-community-portal',
            'pace-pulse',
            'travialia',
            'cross-border-remittance-money-transfer-app',
            'resort-booking-hospitality-mobile-app',
            'forex-equity-trading-mobile-app',
            'equity-derivatives-web-trading-terminal',
            'cryptocurrency-exchange-trading-terminal',
            'media-production-creative-studio-portal',
            'luxury-fashion-lifestyle-e-commerce',
            'school-bus-gps-tracking-safety-app',
            'vehicle-hire-fleet-dispatch-platform',
            'social-networking-community-mobile-app',
            'katyayani-partner-app',
            'soil-stabilization-engineering-website',
            'entertainment-media-pop-culture-publication',
            'warm-building-framer',
            'sports-analytics-prediction-mobile-app',
            'health-management-platform',
            'morrow-ai',
            'industrial-engineering-equipment-portal',
            'angel-investment-venture-funding-portal',
          ].includes(slug)
        ? `/images/projects/${slug}/screens/homepage.webp`
        : p.image || null,
    mobilePreview:
      id === 'nzl-app'
        ? {
            backgroundColor: '#A9B0BC',
            deviceType: 'iphone',
            transitionDuration: 480,
            screenHoldDuration: 1750,
            animationType: 'slide',
            previewScreens: [
              {
                src: '/images/projects/reverse-bidding-services-marketplace/screens/homepage.webp',
                label: 'Live Drops Feed',
                animationType: 'scroll',
                holdDuration: 1850,
              },
              {
                src: '/images/projects/reverse-bidding-services-marketplace/screens/categories-search.webp',
                label: 'Category Search',
                animationType: 'slide',
                holdDuration: 1650,
              },
              {
                src: '/images/projects/reverse-bidding-services-marketplace/screens/details.webp',
                label: 'Live Countdown Details',
                animationType: 'slide',
                holdDuration: 1750,
              },
              {
                src: '/images/projects/reverse-bidding-services-marketplace/screens/group-deal.webp',
                label: 'Buy Together Deals',
                animationType: 'scroll',
                holdDuration: 1850,
              },
              {
                src: '/images/projects/reverse-bidding-services-marketplace/screens/cart.webp',
                label: 'Checkout',
                animationType: 'slide',
                holdDuration: 1600,
              },
              {
                src: '/images/projects/reverse-bidding-services-marketplace/screens/wallet.webp',
                label: 'Wallet & Referrals',
                animationType: 'fade',
              },
            ],
          }
        : slug === 'bar-nightlife-discovery-app'
        ? {
            backgroundColor: '#F1F5F9',
            deviceType: 'mobile',
            transitionDuration: 500,
            screenHoldDuration: 1800,
            animationType: 'crossfade',
            previewScreens: [
              { src: '/images/projects/bar-nightlife-discovery-app/screens/01.webp', animationType: 'fade' },
              { src: '/images/projects/bar-nightlife-discovery-app/screens/02.webp', animationType: 'fade' },
              { src: '/images/projects/bar-nightlife-discovery-app/screens/03.webp', animationType: 'fade' },
              { src: '/images/projects/bar-nightlife-discovery-app/screens/04.webp', animationType: 'fade' },
            ],
          }
        : slug === 'jainism-temple-platform'
        ? {
            backgroundColor: '#F4EFEA',
            deviceType: 'mobile',
            transitionDuration: 500,
            screenHoldDuration: 1800,
            animationType: 'crossfade',
            previewScreens: [
              { src: '/images/projects/jainism-temple-platform/screens/01.webp', animationType: 'fade' },
              { src: '/images/projects/jainism-temple-platform/screens/02.webp', animationType: 'fade' },
              { src: '/images/projects/jainism-temple-platform/screens/03.webp', animationType: 'fade' },
              { src: '/images/projects/jainism-temple-platform/screens/04.webp', animationType: 'fade' },
            ],
          }
        : slug === 'smart-parking-reservation-navigation-app'
        ? {
            backgroundColor: '#ECEFF4',
            deviceType: 'mobile',
            transitionDuration: 500,
            screenHoldDuration: 1800,
            animationType: 'crossfade',
            previewScreens: [
              { src: '/images/projects/smart-parking-reservation-navigation-app/screens/01.webp', animationType: 'fade' },
              { src: '/images/projects/smart-parking-reservation-navigation-app/screens/02.webp', animationType: 'fade' },
              { src: '/images/projects/smart-parking-reservation-navigation-app/screens/03.webp', animationType: 'fade' },
              { src: '/images/projects/smart-parking-reservation-navigation-app/screens/04.webp', animationType: 'fade' },
            ],
          }
        : slug === 'nightlife-venue-discovery-mobile-app'
        ? {
            backgroundColor: '#ECEFF4',
            deviceType: 'mobile',
            transitionDuration: 500,
            screenHoldDuration: 1800,
            animationType: 'crossfade',
            previewScreens: [
              { src: '/images/projects/nightlife-venue-discovery-mobile-app/screens/01.webp', animationType: 'fade' },
              { src: '/images/projects/nightlife-venue-discovery-mobile-app/screens/02.webp', animationType: 'fade' },
              { src: '/images/projects/nightlife-venue-discovery-mobile-app/screens/03.webp', animationType: 'fade' },
            ],
          }
        : slug === 'event-catering-hospitality-platform'
        ? {
            backgroundColor: '#ECEFF4',
            deviceType: 'mobile',
            transitionDuration: 500,
            screenHoldDuration: 1800,
            animationType: 'crossfade',
            previewScreens: [
              { src: '/images/projects/event-catering-hospitality-platform/screens/01.webp', animationType: 'fade' },
            ],
          }
        : slug === 'curated-dating-matchmaking-mobile-app'
        ? {
            backgroundColor: '#ECEFF4',
            deviceType: 'mobile',
            transitionDuration: 500,
            screenHoldDuration: 1800,
            animationType: 'crossfade',
            previewScreens: [
              { src: '/images/projects/curated-dating-matchmaking-mobile-app/screens/01.webp', animationType: 'fade' },
            ],
          }
        : slug === 'resort-booking-hospitality-mobile-app'
        ? {
            backgroundColor: '#ECEFF4',
            deviceType: 'mobile',
            transitionDuration: 500,
            screenHoldDuration: 1800,
            animationType: 'crossfade',
            previewScreens: [
              { src: '/images/projects/resort-booking-hospitality-mobile-app/screens/homepage.webp', animationType: 'fade' },
              { src: '/images/projects/resort-booking-hospitality-mobile-app/screens/02.webp', animationType: 'fade' },
              { src: '/images/projects/resort-booking-hospitality-mobile-app/screens/03.webp', animationType: 'fade' },
            ],
          }
        : slug === 'smart-living-iot-automation-app'
        ? {
            backgroundColor: '#ECEFF4',
            deviceType: 'mobile',
            transitionDuration: 500,
            screenHoldDuration: 1800,
            animationType: 'crossfade',
            previewScreens: [
              { src: '/images/projects/smart-living-iot-automation-app/screens/homepage.webp', animationType: 'fade' },
              { src: '/images/projects/smart-living-iot-automation-app/screens/02.webp', animationType: 'fade' },
              { src: '/images/projects/smart-living-iot-automation-app/screens/03.webp', animationType: 'fade' },
            ],
          }
        : slug === 'athletic-coaching-mentorship-platform'
        ? {
            backgroundColor: '#EEF2F6',
            deviceType: 'mobile',
            transitionDuration: 500,
            screenHoldDuration: 1800,
            animationType: 'crossfade',
            previewScreens: [
              { src: '/images/projects/athletic-coaching-mentorship-platform/screens/homepage.webp', animationType: 'fade' },
              { src: '/images/projects/athletic-coaching-mentorship-platform/screens/02.webp', animationType: 'fade' },
              { src: '/images/projects/athletic-coaching-mentorship-platform/screens/03.webp', animationType: 'fade' },
            ],
          }
        : null,
    fallbackImage: p.image,
    role: p.role || 'Product Designer',
    technologies: Array.isArray(p.technology) ? p.technology : [],
    externalLinks: {
      live: p.liveLink && p.liveLink !== p.figmaLink ? p.liveLink : p.link && !String(p.link).includes('figma.com') ? p.link : null,
      figma: p.figmaLink || (p.link && String(p.link).includes('figma.com') ? p.link : null),
      adminFigma: p.adminFigmaLink || null,
    },
    verificationStatus: isDetailed ? 'verified-case-study' : 'showcase-entry',
  };
});

// Add curated brand identity & print showcase items under "Visual Design"
export const visualDesignItems = [
  ...postersData.map((poster) => ({
    id: poster.id,
    slug: slugify(poster.id),
    title: poster.title,
    shortDescription: poster.desc,
    category: 'Visual Design',
    projectType: poster.format || 'Print & Communication Design',
    coverImage: poster.image,
    year: poster.year,
    client: poster.client,
    isVisualArtifact: true,
    hasCaseStudy: false,
    caseStudyStatus: 'showcase',
  })),
  ...logosData.slice(0, 12).map((logo) => ({
    id: logo.id,
    slug: slugify(logo.id),
    title: `${logo.title} — Brand Identity`,
    shortDescription: logo.desc,
    category: 'Visual Design',
    projectType: logo.category || 'Brand Mark & Identity',
    coverImage: logo.image,
    year: logo.year,
    client: logo.client,
    isVisualArtifact: true,
    hasCaseStudy: false,
    caseStudyStatus: 'showcase',
  })),
];

export const featuredHomeProjects = portfolioProjects
  .filter((p) => p.featured)
  .sort((a, b) => a.featuredOrder - b.featuredOrder);

export function findProjectBySlug(rawSlug) {
  if (!rawSlug) return null;
  const clean = slugify(rawSlug);
  const aliasMap = {
    'fresh-art-club': 'artwork-e-commerce-platform',
    'fresh-art-canvas': 'artwork-e-commerce-platform',
    'fresh-art-review': 'artwork-e-commerce-platform',
    'neuro-kaizen': 'cognitive-performance-saas-platform',
    'active-communities': 'civic-community-engagement-platform',
    'morrow': 'morrow-ai',
    'easy-ride': 'easyride',
    'medvita': 'health-management-platform',
    'nzl-app': 'reverse-bidding-services-marketplace',
  };
  const target = aliasMap[clean] || clean;
  return (
    portfolioProjects.find(
      (p) =>
        p.slug === target ||
        p.id === target ||
        p.legacyAliases.includes(clean)
    ) || null
  );
}
