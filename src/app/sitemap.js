import { portfolioProjects } from '@/data/portfolioCatalog';

export default function sitemap() {
  const baseUrl = 'https://portfolio-s-gilt.vercel.app';

  const staticRoutes = [
    '',
    '/case-studies',
    '/work',
    '/graphics',
    '/about',
    '/about-me',
    '/resume',
    '/contact',
  ].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: route === '' ? 1 : 0.8,
    })
  );

  const projectRoutes = portfolioProjects.map((p) => ({
    url: `${baseUrl}/work/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: p.featured ? 0.9 : 0.6,
  }));

  return [...staticRoutes, ...projectRoutes];
}
