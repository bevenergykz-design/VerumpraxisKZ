import type { MetadataRoute } from 'next';
import { articlePath, getArticles, getServices, HOME_LANGUAGES, servicePath, SITE } from '@/lib/content';

// next.config.js has trailingSlash: true, so every URL (and its canonical)
// ends with '/'. lastModified is a real content date, not the build time:
// a date that changes on every build tells crawlers nothing.
const SITE_UPDATED = new Date('2026-12-01');

export default function sitemap(): MetadataRoute.Sitemap {
  const home = (path: string, priority: number) => ({
    url: SITE + path,
    lastModified: SITE_UPDATED,
    changeFrequency: 'monthly' as const,
    priority,
    alternates: { languages: HOME_LANGUAGES },
  });

  return [
    home('/', 1),
    home('/en/', 0.6),
    home('/kz/', 0.6),
    home('/zh/', 0.6),
    { url: `${SITE}/services/`, lastModified: SITE_UPDATED, changeFrequency: 'monthly', priority: 0.9 },
    ...getServices('ru').map((p) => ({
      url: SITE + servicePath('ru', p.slug),
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    { url: `${SITE}/team/`, lastModified: SITE_UPDATED, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/publications/`, lastModified: SITE_UPDATED, changeFrequency: 'weekly', priority: 0.7 },
    ...getArticles('ru').map((a) => ({
      url: SITE + articlePath('ru', a.slug),
      lastModified: new Date(a.updated),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    { url: `${SITE}/publications/legal-guide-investors/`, lastModified: new Date('2026-05-01'), changeFrequency: 'yearly', priority: 0.5 },
    { url: `${SITE}/publications/digital-assets/`, lastModified: new Date('2026-04-01'), changeFrequency: 'yearly', priority: 0.5 },
  ];
}
