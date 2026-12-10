import type { Metadata } from 'next';
import { COMPANY_INFO, MEDIA } from '@/lib/transport-data';

import { isProductionIndexingAllowed } from './indexing';
export { isProductionIndexingAllowed } from './indexing';

const DEFAULT_SITE_URL = 'https://www.aftabandsons.com.au';

export function getSiteUrl(env: Record<string, string | undefined> = process.env): string {
  const candidate =
    env.NEXT_PUBLIC_SITE_URL?.trim() ||
    env.APP_URL?.trim() ||
    DEFAULT_SITE_URL;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.origin;
    }
  } catch {
    // Fall back to canonical production domain
  }
  return DEFAULT_SITE_URL;
}

export function buildCanonicalUrl(
  pathname: string,
  env: Record<string, string | undefined> = process.env
): string {
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const normalized = cleanPath === '/' ? '/' : cleanPath.replace(/\/+$/, '');
  return new URL(normalized, getSiteUrl(env)).toString();
}

export interface PageSeoInput {
  title: string;
  description: string;
  pathname: string;
  /** Override canonical path when preserving legacy alias URLs (e.g. /fleet-services -> /services) */
  canonicalPath?: string;
  ogImage?: string;
  noIndex?: boolean;
}

export function buildPageMetadata(
  input: PageSeoInput,
  env: Record<string, string | undefined> = process.env
): Metadata {
  const canonicalPath = input.canonicalPath ?? input.pathname;
  const canonicalUrl = buildCanonicalUrl(canonicalPath, env);
  const imagePath = input.ogImage ?? MEDIA.fleetConvoy;
  const allowIndex = isProductionIndexingAllowed(env) && !input.noIndex;

  return {
    title: input.title,
    description: input.description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: allowIndex
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      siteName: COMPANY_INFO.name,
      title: input.title,
      description: input.description,
      images: [
        {
          url: imagePath,
          width: 1472,
          height: 832,
          alt: `${COMPANY_INFO.name} — ${input.title}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: input.title,
      description: input.description,
      images: [imagePath],
    },
  };
}

/**
 * Canonical route registry used by sitemap.ts and SEO verification tests.
 * Legacy alias routes (/fleet-services, /fleet-maintenance, /interstate-routes)
 * remain live and canonicalise cleanly to their primary routes.
 */
export const CANONICAL_ROUTES = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' as const },
  { path: '/services', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/fleet', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/interstate-transport', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/maintenance', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/safety', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/gallery', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/about', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/contact', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/request-quote', priority: 0.95, changeFrequency: 'monthly' as const },
] as const;

export const LEGACY_ROUTE_CANONICAL_MAP = {
  '/fleet-services': '/services',
  '/fleet-maintenance': '/maintenance',
  '/interstate-routes': '/interstate-transport',
} as const;

/**
 * Builds verified Schema.org JSON-LD using strictly verified company information.
 * Never fabricates street addresses, ABNs, fleet counts, or reviews.
 */
export function buildOrganizationJsonLd(
  env: Record<string, string | undefined> = process.env
) {
  const siteUrl = getSiteUrl(env);
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY_INFO.name,
    url: siteUrl,
    logo: new URL(MEDIA.logoHorizontal, siteUrl).toString(),
    image: new URL(MEDIA.fleetConvoy, siteUrl).toString(),
    description:
      'Family-operated Australian commercial truck transport, B-double linehaul, local distribution, and interstate freight solutions.',
    telephone: COMPANY_INFO.phoneDisplay,
    email: COMPANY_INFO.email,
    areaServed: {
      '@type': 'Country',
      name: 'Australia',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: COMPANY_INFO.phoneDisplay,
        email: COMPANY_INFO.email,
        contactType: 'customer service',
        areaServed: 'AU',
        availableLanguage: 'English',
      },
    ],
    founder: [
      { '@type': 'Person', name: 'Muhammad Samar Aftab' },
      { '@type': 'Person', name: 'Muhammad Umer Aftab' },
    ],
  };
}
