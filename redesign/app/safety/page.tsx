import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, ArrowRight, Wrench } from 'lucide-react';
import { SafeImage } from '@/components/safe-image';
import { MagneticButton } from '@/components/magnetic-button';
import { QuoteFormSection } from '@/components/quote-form';
import { buildPageMetadata } from '@/lib/seo';
import {
  FLEET_HOTSPOTS,
  MEDIA,
  SAFETY_PILLARS,
} from '@/lib/transport-data';

export const metadata: Metadata = buildPageMetadata({
  pathname: '/safety',
  title: 'Road Safety & Operational Discipline',
  description:
    'Road safety first across Australian highways: pre-trip mechanical checks, load restraint verification, driver rest management, and direct dispatch.',
  ogImage: MEDIA.fleetConvoy,
});

export default function SafetyPage() {
  return (
    <main>
      {/* Editorial Safety Manifesto Hero */}
      <section className="pt-24 sm:pt-32 pb-16 lg:pb-24 bg-surface-dim border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-amber">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Safety &amp; Compliance Discipline</span>
            </div>
            <h1 className="font-display text-4xl min-[375px]:text-5xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.9] text-white">
              Road Safety Comes Before Every Schedule
            </h1>
            <p className="font-body text-sm sm:text-lg text-on-surface-variant leading-relaxed">
              Dependable heavy transport is built on uncompromised pre-trip inspections,
              secure load restraint, disciplined highway rest schedules, and direct
              family accountability.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <MagneticButton
                href="/maintenance"
                className="gap-2 px-6 py-3.5 bg-primary hover:bg-primary-hover text-on-primary rounded-sm font-label text-xs font-semibold uppercase tracking-wider"
              >
                <Wrench className="w-4 h-4" aria-hidden="true" />
                <span>Inspect 7-Point Maintenance</span>
              </MagneticButton>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-surface-container border border-outline-variant hover:border-accent text-white rounded-sm font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <span>Speak With Operations</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 relative aspect-[16/10] rounded-sm overflow-hidden border border-outline-variant">
            <SafeImage
              src={MEDIA.cinemaWorkshopInspection}
              alt="Technician conducting a pre-trip air brake and fifth-wheel inspection on an Aftab & Sons prime mover"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-[56%_42%] brightness-[1.02]"
              fallbackLabel="Road Safety First"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-6 bg-gradient-to-t from-surface-dim/92 via-surface-dim/45 to-transparent flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-amber">
                Pre-Trip · Restraint · Rest Discipline
              </span>
              <span className="font-mono text-xs text-white/90">
                Australian Corridors
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Four Verified Safety Pillars (Horizontal Editorial Ledger, Zero Card Clutter) */}
      <section className="py-16 lg:py-24 bg-surface border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col gap-10">
          <div className="max-w-2xl">
            <span className="font-mono text-xs text-accent uppercase tracking-[0.2em]">
              Core Operational Standards
            </span>
            <h2 className="font-headline text-3xl sm:text-5xl uppercase tracking-tight text-white mt-1">
              How We Protect Freight, Drivers &amp; Road Users
            </h2>
          </div>

          <div className="divide-y divide-outline-variant border-y border-outline-variant">
            {SAFETY_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.code}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <div className="md:col-span-2 flex items-baseline gap-3">
                  <span className="font-display text-3xl sm:text-4xl font-bold text-accent tabular-nums leading-none">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-amber">
                    {pillar.code}
                  </span>
                </div>
                <h3 className="md:col-span-4 font-headline text-2xl sm:text-3xl uppercase text-white leading-tight">
                  {pillar.title}
                </h3>
                <p className="md:col-span-6 font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-Trip Critical Walkaround */}
      <section className="py-16 lg:py-24 bg-surface-dim">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 relative aspect-[4/3] rounded-sm overflow-hidden border border-outline-variant">
            <SafeImage
              src={MEDIA.cinemaWheelsMotion}
              alt="Multi-axle commercial tyres and chrome alloy wheels verified for sustained highway safety"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center"
              fallbackLabel="Pre-Trip Vehicle Readiness"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <div>
              <span className="font-mono text-xs text-accent uppercase tracking-[0.2em]">
                Before Wheels Turn
              </span>
              <h2 className="font-headline text-3xl sm:text-5xl uppercase tracking-tight text-white mt-1">
                Four Critical Pre-Trip Verification Zones
              </h2>
            </div>

            <div className="divide-y divide-outline-variant border-y border-outline-variant">
              {FLEET_HOTSPOTS.map((spot) => (
                <div
                  key={spot.id}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <span className="sm:col-span-3 font-mono text-[11px] uppercase tracking-widest text-amber">
                    {spot.code}
                  </span>
                  <div className="sm:col-span-9 flex flex-col gap-1">
                    <h3 className="font-headline text-xl sm:text-2xl uppercase text-white">
                      {spot.title}
                    </h3>
                    <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      {spot.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <Link
                href="/fleet"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent hover:text-white"
              >
                <span>Inspect Zones Inside Fleet Studio</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <QuoteFormSection sectionIndex="Safety-First Commercial Freight" />
    </main>
  );
}
