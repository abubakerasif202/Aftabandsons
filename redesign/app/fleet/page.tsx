import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Wrench, ShieldCheck } from 'lucide-react';
import { SafeImage } from '@/components/safe-image';
import { MagneticButton } from '@/components/magnetic-button';
import { CinematicMediaFrame } from '@/components/cinematic-media-frame';
import { FleetStudioInteractive } from '@/components/fleet-studio-interactive';
import { QuoteFormSection } from '@/components/quote-form';
import { buildPageMetadata } from '@/lib/seo';
import { MEDIA } from '@/lib/transport-data';
import { cn } from '@/lib/utils';

export const metadata: Metadata = buildPageMetadata({
  pathname: '/fleet',
  title: 'Heavy Transport Fleet & Interactive Studio',
  description:
    'Explore Aftab & Sons Transport B-double combinations, prime movers, interactive fleet studio, and livery presentation.',
  ogImage: MEDIA.fleetConvoy,
});

const FLEET_CHAPTERS = [
  {
    code: '01 · Running Gear & Stability',
    title: 'Multi-Axle Highway Momentum',
    desc: 'Heavy alloy wheel assemblies, balanced axle loads, and commercial tyres verified for sustained Australian interstate distances.',
    specs: 'Multi-axle B-double running gear · Pre-trip torque checks · Highway stability',
    image: MEDIA.cinemaWheelsMotion,
    alt: 'Asphalt-level tracking shot of Aftab & Sons chrome alloy truck wheels rolling along an Australian highway',
    href: '/maintenance',
    cta: 'Review 7-Point Maintenance',
  },
  {
    code: '02 · Interstate Linehaul',
    title: 'Coordinated Corridor Formations',
    desc: 'Dual-trailer B-double combinations operating on structured interstate schedules across Victoria, New South Wales, Queensland, and South Australia.',
    specs: 'Dual curtain-sider trailers · Scheduled interstate corridors · Direct dispatch',
    image: MEDIA.cinemaAerialConvoy,
    alt: 'Aerial photograph of Aftab & Sons crimson and gold B-double combinations cruising an Australian highway',
    href: '/interstate-transport',
    cta: 'View Interstate Corridors',
  },
  {
    code: '03 · Commercial Docks',
    title: 'Warehouse & Distribution Staging',
    desc: 'Clean, punctual loading bay arrivals for palletised commercial freight, metro transfers, and regional distribution yards.',
    specs: 'Metro & regional hubs · Palletised commercial freight · Clean turnaround',
    image: MEDIA.fleetLocal,
    alt: 'Aftab & Sons prime movers positioned at an Australian distribution warehouse dock',
    href: '/services',
    cta: 'Explore Local & Prime Mover Services',
  },
];

export default function FleetPage() {
  return (
    <main>
      {/* Wide-Aperture Showroom Convoy Hero */}
      <section className="relative min-h-[78svh] bg-surface-dim pt-24 sm:pt-28 pb-14 sm:pb-16 flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <SafeImage
            src={MEDIA.cinemaChromeGrille}
            alt="Low-angle golden dawn view of Aftab & Sons Transport polished chrome bullbar, headlights, and crimson-gold prime mover hood"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[58%_44%] sm:object-center brightness-[1.03]"
            fallbackLabel="Aftab & Sons Heavy Transport Fleet"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-dim via-surface-dim/48 to-surface-dim/22" />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 flex flex-col gap-5">
          <span className="font-mono text-xs text-amber uppercase tracking-[0.22em]">
            Heavy Commercial Fleet Showcase
          </span>
          <h1 className="font-display text-4xl min-[375px]:text-5xl sm:text-7xl lg:text-8xl font-bold uppercase tracking-tight leading-[0.9] text-white max-w-4xl">
            Prime Movers &amp; B-Double Combinations
          </h1>
          <p className="font-body text-sm sm:text-lg text-on-surface/95 max-w-2xl leading-relaxed">
            Purpose-built heavy transport equipment maintained for dependable interstate
            corridors, commercial warehouse turnarounds, and unmistakable Australian
            highway presence.
          </p>

          <div className="flex flex-wrap gap-3 sm:gap-4 pt-2">
            <MagneticButton
              href="#fleet-studio"
              className="gap-2 px-6 sm:px-7 py-3.5 bg-primary hover:bg-primary-hover text-on-primary rounded-sm font-label text-xs sm:text-sm font-semibold uppercase tracking-wider"
            >
              <span>Launch Interactive Studio</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>
            <Link
              href="/maintenance"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3.5 bg-surface/82 border border-white/20 hover:border-accent text-white rounded-sm font-mono text-xs uppercase tracking-wider transition-colors"
            >
              <Wrench className="w-4 h-4 text-accent" aria-hidden="true" />
              <span>Maintenance Standards</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Embedded Interactive Fleet Studio */}
      <FleetStudioInteractive
        sectionKicker="Interactive Showroom"
        title="Inspect Our Equipment & Pre-Trip Zones"
      />

      {/* Widescreen Scroll-Tracked Detail Plate (Video-Slot Ready) */}
      <section className="py-12 sm:py-16 bg-surface-dim border-t border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-accent uppercase tracking-[0.2em]">
                Highway Presence Study
              </span>
              <h2 className="font-headline text-3xl sm:text-5xl uppercase tracking-tight text-white mt-1">
                Chrome, Crimson &amp; Highway Gold In Motion
              </h2>
            </div>
            <Link
              href="/safety"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent hover:text-white"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Road Safety Discipline</span>
            </Link>
          </div>

          <CinematicMediaFrame
            slotKey="fleetDetailCinematicMp4"
            alt="Close-up view of Aftab & Sons Transport B-double prime mover travelling across an Australian sunrise corridor"
            kicker="Linehaul Equipment Presentation"
            caption="Heavy prime mover tractors paired with dual curtain-sider B-double combinations for Australian commercial routes."
            aspectClassName="aspect-[16/10] sm:aspect-[21/9]"
          />
        </div>
      </section>

      {/* Alternating Editorial Fleet Chapters (Replaces Identical 3-Card Row) */}
      <section className="py-16 sm:py-20 lg:py-28 bg-surface border-t border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col gap-16 lg:gap-24">
          {FLEET_CHAPTERS.map((chapter, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                key={chapter.code}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={cn(
                    'lg:col-span-7 relative aspect-[16/10] rounded-sm overflow-hidden border border-outline-variant bg-surface-container',
                    reversed ? 'lg:order-2' : ''
                  )}
                >
                  <SafeImage
                    src={chapter.image}
                    alt={chapter.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center"
                    fallbackLabel={chapter.title}
                  />
                </div>

                <div
                  className={cn(
                    'lg:col-span-5 flex flex-col gap-4',
                    reversed ? 'lg:order-1' : ''
                  )}
                >
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-amber">
                    {chapter.code}
                  </span>
                  <h2 className="font-headline text-3xl sm:text-5xl uppercase tracking-tight leading-[0.95] text-white">
                    {chapter.title}
                  </h2>
                  <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {chapter.desc}
                  </p>
                  <p className="font-mono text-xs text-chrome border-t border-outline-variant pt-4">
                    {chapter.specs}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={chapter.href}
                      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent hover:text-white transition-colors"
                    >
                      <span>{chapter.cta}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <QuoteFormSection
        sectionIndex="Fleet Availability Enquiry"
        initialService="bdouble"
      />
    </main>
  );
}
