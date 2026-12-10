import { ServicesExperience } from '@/components/services-experience';
import { buildPageMetadata } from '@/lib/seo';
import { MEDIA } from '@/lib/transport-data';

export const metadata = buildPageMetadata({
  title: 'Commercial Transport Services | Aftab & Sons Transport',
  description:
    'Prime mover truck transport, B-double freight, local commercial deliveries, and interstate linehaul across Australia with direct family dispatch.',
  pathname: '/services',
  ogImage: MEDIA.fleetLocal,
});

export default function ServicesPage() {
  return <ServicesExperience />;
}
