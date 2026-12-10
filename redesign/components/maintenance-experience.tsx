'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Wrench, ArrowRight, ShieldCheck } from 'lucide-react';
import { FleetStudioInteractive } from '@/components/fleet-studio-interactive';
import { CinematicMediaFrame } from '@/components/cinematic-media-frame';
import { SafeImage } from '@/components/safe-image';
import { QuoteFormSection } from '@/components/quote-form';
import { MAINTENANCE_DISCIPLINES } from '@/lib/transport-data';
import { cn } from '@/lib/utils';

export function MaintenanceExperience() {
  const [selectedDisciplineIndex, setSelectedDisciplineIndex] = useState(0);
  const current =
    MAINTENANCE_DISCIPLINES[selectedDisciplineIndex] ?? MAINTENANCE_DISCIPLINES[0];

  return (
    <main>
      {/* Split Mechanical Discipline Hero */}
      <section className="relative pt-24 sm:pt-32 pb-14 sm:pb-16 bg-surface-dim border-b border-outline-variant overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-mono text-xs text-amber uppercase tracking-[0.22em]">
              7-Point Mechanical Discipline
            </span>
            <h1 className="font-display text-4xl min-[375px]:text-5xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.9] text-white">
              Maintained Before Every Departure
            </h1>
            <p className="font-body text-sm sm:text-lg text-on-surface-variant leading-relaxed">
              Long-distance Australian linehaul depends on preventative workshop
              discipline and hands-on pre-trip verification across couplings, air brakes,
              tyres, and load restraint.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#inspection-checklist"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-primary hover:bg-primary-hover text-on-primary rounded-sm font-label text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <Wrench className="w-4 h-4" aria-hidden="true" />
                <span>Review 7-Point Checklist</span>
              </a>
              <Link
                href="/safety"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-surface-container border border-outline-variant hover:border-accent text-on-surface rounded-sm font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>Road Safety Standards</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <CinematicMediaFrame
              slotKey="fleetMaintenanceCinematicMp4"
              alt="Aftab & Sons Transport prime movers undergoing pre-trip inspection at commercial staging bay"
              kicker="Workshop & Pre-Trip Readiness"
              caption="Structured mechanical checks performed prior to every metro, regional, and interstate highway departure."
              aspectClassName="aspect-[16/10]"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Interactive 7-Point Master-Detail Editorial Ledger (Replaces 4-Col Card Grid) */}
      <section
        id="inspection-checklist"
        className="py-16 lg:py-24 bg-surface border-b border-outline-variant"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-accent uppercase tracking-[0.2em]">
                Pre-Trip &amp; Workshop Protocol
              </span>
              <h2 className="font-headline text-3xl sm:text-5xl uppercase tracking-tight text-white mt-1">
                Seven Operational Checkpoints
              </h2>
            </div>
            <Link
              href="/request-quote"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent hover:text-white"
            >
              <span>Schedule Commercial Freight</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Interactive 7-Point Index */}
            <div className="lg:col-span-6 divide-y divide-outline-variant border-y border-outline-variant">
              {MAINTENANCE_DISCIPLINES.map((item, idx) => {
                const active = idx === selectedDisciplineIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedDisciplineIndex(idx)}
                    aria-pressed={active}
                    className={cn(
                      'w-full text-left py-4 px-3 sm:px-4 transition-colors flex items-center justify-between gap-4 min-h-14',
                      active
                        ? 'bg-surface-container text-white'
                        : 'hover:bg-surface-container-low text-on-surface-variant hover:text-white'
                    )}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={cn(
                          'font-mono text-xs tabular-nums shrink-0',
                          active ? 'text-accent font-semibold' : 'text-amber/80'
                        )}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-headline text-xl sm:text-2xl uppercase tracking-tight truncate">
                        {item.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={cn(
                        'w-4 h-4 shrink-0 transition-transform',
                        active ? 'text-accent translate-x-0.5' : 'text-outline'
                      )}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Active Checkpoint Visual & Detail Stage */}
            <div className="lg:col-span-6 flex flex-col gap-5">
              <div className="relative aspect-[16/10] rounded-sm overflow-hidden border border-outline-variant bg-surface-container">
                <SafeImage
                  src={current.image}
                  alt={current.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-all duration-500"
                  fallbackLabel={current.title}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-surface-dim via-surface-dim/60 to-transparent">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-amber block">
                    Active Checkpoint · {current.label}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-3xl sm:text-4xl uppercase tracking-tight text-white">
                  {current.title}
                </h3>
                <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  {current.desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Synchronized Interactive Fleet Studio */}
      <FleetStudioInteractive
        sectionKicker="Interactive Mechanical Inspection"
        title="Inspect Coupling, Brakes, Tyres & Restraint"
        externalHotspotId={current.hotspotId}
        onHotspotChange={(spotId) => {
          const matchIdx = MAINTENANCE_DISCIPLINES.findIndex(
            (d) => d.hotspotId === spotId
          );
          if (matchIdx >= 0) setSelectedDisciplineIndex(matchIdx);
        }}
      />

      <QuoteFormSection sectionIndex="Dispatch & Fleet Enquiry" />
    </main>
  );
}
