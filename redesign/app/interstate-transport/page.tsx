import { InterstateExperience } from '@/components/interstate-experience';
import { buildPageMetadata } from '@/lib/seo';
import { MEDIA } from '@/lib/transport-data';

export const metadata = buildPageMetadata({
  title: 'Interstate Transport Corridors | Aftab & Sons Transport',
  description:
    'Scheduled Australian interstate freight corridors linking Melbourne, Sydney, Brisbane, Adelaide, and custom regional destinations with B-double linehaul.',
  pathname: '/interstate-transport',
  ogImage: MEDIA.fleetInterstate,
});

export default function InterstateTransportPage() {
  return <InterstateExperience />;
}
