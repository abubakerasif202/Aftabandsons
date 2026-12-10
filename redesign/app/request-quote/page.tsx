import { RequestQuoteClient } from '@/components/request-quote-client';
import { buildPageMetadata } from '@/lib/seo';
import { MEDIA, TRANSPORT_SERVICES } from '@/lib/transport-data';

export const metadata = buildPageMetadata({
  title: 'Request a Freight Quote | Aftab & Sons Transport',
  description:
    'Submit pickup, delivery, weight, and service details directly to Aftab & Sons Transport operations for Australian commercial freight and B-double linehaul.',
  pathname: '/request-quote',
  ogImage: MEDIA.fleetInterstate,
});

export default async function RequestQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { service } = await searchParams;
  const queryService = TRANSPORT_SERVICES.find((item) => item.quoteValue === service)?.quoteValue ?? '';
  return <RequestQuoteClient key={queryService} queryService={queryService} />;
}
