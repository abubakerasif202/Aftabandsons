'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin, ShieldCheck } from 'lucide-react';
import { SafeImage } from '@/components/safe-image';
import { MagneticButton } from '@/components/magnetic-button';
import { CinematicMediaFrame } from '@/components/cinematic-media-frame';
import { HomeCorridorSection } from '@/components/home-corridor-section';
import { QuoteFormSection } from '@/components/quote-form';
import {
  INTERSTATE_CORRIDORS,
  MEDIA,
  OPERATIONAL_STAGES,
} from '@/lib/transport-data';

export function InterstateExperience() {
  return (
    <main>
      {/* Panoramic Dawn Highway Hero */}
      <section className="relative min-h-[76svh] bg-surface-dim pt-24 sm:pt-28 pb-14 sm:pb-16 flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <SafeImage
            src={MEDIA.cinemaAerialConvoy}
            alt="Aerial view of Aftab & Sons crimson and gold B-double combinations cruising an Australian interstate highway"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[58%_54%] sm:object-center brightness-[1.03]"
            fallbackLabel="Interstate Transport Australia"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-dim via-surface-dim/48 to-surface-dim/22" />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <MapPin className="w-4 h-4 text-amber" aria-hidden="true" />
            <span className="font-mono text-xs text-amber uppercase tracking-[0.22em]">
              National Commercial Corridors
            </span>
          </div>
          <h1 className="font-display text-4xl min-[375px]:text-5xl sm:text-7xl lg:text-8xl font-bold uppercase tracking-tight leading-[0.9] text-white max-w-4xl">
            Interstate Linehaul Across Australia
          </h1>
          <p className="font-body text-sm sm:text-lg text-on-surface/95 max-w-2xl leading-relaxed">
            Scheduled point-to-point heavy freight linking Melbourne, Sydney, Brisbane,
            Adelaide, and custom regional hubs with disciplined highway transit planning.
          </p>
          <div className="flex flex-wrap gap-3 sm:gap-4 pt-2">
            <MagneticButton
              href="/request-quote?service=interstate"
              className="gap-2 px-6 sm:px-7 py-3.5 bg-primary hover:bg-primary-hover text-on-primary rounded-sm font-label text-xs sm:text-sm font-semibold uppercase tracking-wider"
            >
              <span>Request Interstate Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>
            <Link
              href="/safety"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3.5 bg-surface/82 border border-white/20 hover:border-accent text-white rounded-sm font-mono text-xs uppercase tracking-wider transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-accent" aria-hidden="true" />
              <span>Highway Safety Protocol</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Corridor Command Map */}
      <HomeCorridorSection
        sectionIndex="Interactive Route Network"
        showPageLink={false}
      />

      {/* Widescreen Aerial Corridor Visual Plate (Video-Slot Ready) + Corridor Run-Sheet */}
      <section className="py-16 lg:py-24 bg-surface-dim border-t border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col gap-10">
          <CinematicMediaFrame
            slotKey="interstateAerialMp4"
            alt="Aftab & Sons Transport B-double linehaul cruising Australian interstate highway corridors"
            kicker="Primary Freight Corridors"
            caption="Direct linehaul operations connecting Melbourne, Sydney, Brisbane, Adelaide, and custom regional routes."
            aspectClassName="aspect-[16/10] sm:aspect-[21/9]"
          />

          <div className="divide-y divide-outline-variant border-y border-outline-variant">
            {INTERSTATE_CORRIDORS.map((corridor) => (
              <div
                key={corridor.id}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
              >
                <span className="md:col-span-3 font-mono text-xs uppercase tracking-widest text-amber">
                  {corridor.code}
                </span>
                <h2 className="md:col-span-4 font-headline text-2xl sm:text-3xl uppercase text-white leading-none">
                  {corridor.routeLabel}
                </h2>
                <p className="md:col-span-5 font-body text-sm text-on-surface-variant leading-relaxed">
                  {corridor.shortDesc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Five-Stage Interstate Dispatch Execution (Editorial Step Ledger) */}
      <section className="py-16 lg:py-24 bg-surface border-t border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col gap-10">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-mono text-xs text-accent uppercase tracking-[0.2em]">
              Linehaul Execution Sequence
            </span>
            <h2 className="font-headline text-3xl sm:text-5xl uppercase tracking-tight text-white">
              Structured From Dispatch To Unloading
            </h2>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {OPERATIONAL_STAGES.map((stage, idx) => (
              <li
                key={stage.stage}
                className="border-t border-outline-variant pt-5 flex flex-col gap-3"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-4xl font-bold text-accent/85 tabular-nums leading-none">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-chrome">
                    {stage.stage}
                  </span>
                </div>
                <h3 className="font-headline text-2xl uppercase text-white leading-none">
                  {stage.title}
                </h3>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  {stage.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Dusk Horizon Interstate Transition Band */}
      <section className="relative h-[38vh] min-h-[260px] max-h-[420px] overflow-hidden bg-surface-dim border-t border-outline-variant flex items-end">
        <SafeImage
          src={MEDIA.cinemaSunsetHorizon}
          alt="Aftab & Sons interstate convoy travelling toward an Australian sunset horizon"
          fill
          sizes="100vw"
          className="object-cover object-[56%_48%] sm:object-center"
          fallbackLabel="Interstate Dusk Linehaul"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-surface/35 to-transparent" />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 pb-8">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-amber">
            Dawn To Dusk Linehaul · VIC · NSW · QLD · SA
          </span>
        </div>
      </section>

      <QuoteFormSection
        sectionIndex="Interstate Booking Enquiry"
        initialService="interstate"
      />
    </main>
  );
}
