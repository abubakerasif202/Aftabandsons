import { ServicesExperience } from '@/components/services-experience';
import { buildPageMetadata } from '@/lib/seo';
import { MEDIA } from '@/lib/transport-data';

export const metadata = buildPageMetadata({
  title: 'Fleet & Commercial Transport Services | Aftab & Sons',
  description:
    'Commercial truck transport, B-double linehaul, local warehouse deliveries, and Australian interstate freight solutions by Aftab & Sons Transport.',
  pathname: '/fleet-services',
  canonicalPath: '/services',
  ogImage: MEDIA.fleetLocal,
});

export default function FleetServicesPage() {
  return <ServicesExperience />;
}
