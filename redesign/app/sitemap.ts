import type { MetadataRoute } from 'next';
import { CANONICAL_ROUTES, buildCanonicalUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return CANONICAL_ROUTES.map((route) => ({
    url: buildCanonicalUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
