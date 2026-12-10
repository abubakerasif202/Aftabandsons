import { GalleryClient } from '@/components/gallery-client';
import { buildPageMetadata } from '@/lib/seo';
import { MEDIA } from '@/lib/transport-data';

export const metadata = buildPageMetadata({
  title: 'Fleet & Livery Gallery | Aftab & Sons Transport',
  description:
    'Visual archive of Aftab & Sons Transport B-double linehaul combinations, commercial depot staging, crimson-and-gold livery, and family leadership.',
  pathname: '/gallery',
  ogImage: MEDIA.fleetConvoy,
});

export default function GalleryPage() {
  return <GalleryClient />;
}
