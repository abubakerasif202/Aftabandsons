import { MaintenanceExperience } from '@/components/maintenance-experience';
import { buildPageMetadata } from '@/lib/seo';
import { MEDIA } from '@/lib/transport-data';

export const metadata = buildPageMetadata({
  title: 'Fleet Maintenance & Pre-Trip Standards | Aftab & Sons',
  description:
    'Seven-point mechanical maintenance and pre-trip inspection discipline covering couplings, air brakes, tyres, and load restraint before every Australian run.',
  pathname: '/maintenance',
  ogImage: MEDIA.fleetInterstate,
});

export default function MaintenancePage() {
  return <MaintenanceExperience />;
}
