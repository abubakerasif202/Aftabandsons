import { MaintenanceExperience } from '@/components/maintenance-experience';
import { buildPageMetadata } from '@/lib/seo';
import { MEDIA } from '@/lib/transport-data';

export const metadata = buildPageMetadata({
  title: 'Fleet Maintenance Studio | Aftab & Sons Transport',
  description:
    'Inspect Aftab & Sons prime mover and B-double maintenance standards across seven mechanical checkpoints before every interstate departure.',
  pathname: '/fleet-maintenance',
  canonicalPath: '/maintenance',
  ogImage: MEDIA.fleetInterstate,
});

export default function FleetMaintenancePage() {
  return <MaintenanceExperience />;
}
