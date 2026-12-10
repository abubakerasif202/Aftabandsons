import { InterstateExperience } from '@/components/interstate-experience';
import { buildPageMetadata } from '@/lib/seo';
import { MEDIA } from '@/lib/transport-data';

export const metadata = buildPageMetadata({
  title: 'Interstate Routes & Highway Safety | Aftab & Sons',
  description:
    'Indicative Australian interstate highway corridors linking Melbourne, Sydney, Brisbane, Adelaide, and regional commercial destinations.',
  pathname: '/interstate-routes',
  canonicalPath: '/interstate-transport',
  ogImage: MEDIA.fleetInterstate,
});

export default function InterstateRoutesPage() {
  return <InterstateExperience />;
}
