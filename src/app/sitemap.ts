import { MetadataRoute } from 'next';
import { places } from '@/content/nearby';
import { SITE_DOMAIN } from '@/content/esslinger-burg';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${SITE_DOMAIN}`;
  const locales = ['zh', 'en', 'de'];
  // Legal pages are intentionally excluded (noindex, follow) so they are not indexed.
  const routes = [
    '',
    '/esslingen-sehenswuerdigkeiten',
    '/esslinger-burg-parken-anreise',
    '/esslinger-burg-geschichte',
    '/esslingen-mit-kindern',
    '/esslingen-castle-guide',
    '/nearby',
    ...places.map(({ slug }) => `/nearby/${slug}`),
  ];

  const sitemap: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of routes) {
      sitemap.push({
        url: `${baseUrl}/${locale}${route}`,
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : 0.5,
      });
    }
  }

  return sitemap;
}
