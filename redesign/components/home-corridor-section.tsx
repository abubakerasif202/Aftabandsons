'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { AustraliaCorridorMap } from '@/components/australia-corridor-map';
import { INTERSTATE_CORRIDORS, type CorridorItem } from '@/lib/transport-data';
import { cn } from '@/lib/utils';

interface HomeCorridorSectionProps {
  sectionIndex?: string;
  showPageLink?: boolean;
}

export function HomeCorridorSection({
  sectionIndex = '04 · Interstate Network',
  showPageLink = true,
}: HomeCorridorSectionProps) {
  const [selectedId, setSelectedId] = useState<CorridorItem['id']>('mel-syd');
  const activeCorridor =
    INTERSTATE_CORRIDORS.find((c) => c.id === selectedId) ?? INTERSTATE_CORRIDORS[0];

  return (
    <section className="py-20 lg:py-28 bg-surface-dim border-t border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col gap-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-mono text-xs text-accent uppercase tracking-[0.2em]">
              {sectionIndex}
            </span>
            <h2 className="font-headline text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95] text-on-surface">
              Connecting Major Australian Freight Hubs
            </h2>
            <p className="font-body text-base text-on-surface-variant leading-relaxed">
              Scheduled interstate linehaul and point-to-point regional solutions spanning
              Melbourne, Sydney, Brisbane, Adelaide, and custom commercial destinations.
            </p>
          </div>

          {showPageLink && (
            <Link
              href="/interstate-transport"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent hover:text-white transition-colors w-fit"
            >
              <span>Full Interstate Overview</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Animated Map */}
          <div className="lg:col-span-7">
            <AustraliaCorridorMap selectedId={selectedId} onSelect={setSelectedId} />
          </div>

          {/* Right Corridor Selector & Telemetry Summary */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {INTERSTATE_CORRIDORS.map((corridor) => {
                const selected = corridor.id === selectedId;
                return (
                  <button
                    key={corridor.id}
                    type="button"
                    onClick={() => setSelectedId(corridor.id)}
                    aria-pressed={selected}
                    className={cn(
                      'w-full text-left p-4 rounded-sm border transition-all duration-200 flex items-center justify-between gap-4',
                      selected
                        ? 'bg-surface-container border-accent shadow-lg shadow-black/25'
                        : 'bg-surface-container-low border-outline-variant hover:border-outline'
                    )}
                  >
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-amber block">
                        {corridor.code}
                      </span>
                      <span className="font-headline text-2xl uppercase tracking-tight text-white">
                        {corridor.routeLabel}
                      </span>
                    </div>
                    <span
                      className={cn(
                        'font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-sm border',
                        selected
                          ? 'border-accent text-accent bg-accent/10'
                          : 'border-outline-variant text-on-surface-variant'
                      )}
                    >
                      {selected ? 'Active' : 'View'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="bg-surface-container-low border border-outline-variant rounded-sm p-6 flex flex-col gap-3">
              <span className="font-mono text-xs text-accent uppercase tracking-wider">
                {activeCorridor.readout}
              </span>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                {activeCorridor.summary}
              </p>
              <div className="pt-2 flex items-center justify-between border-t border-outline-variant/70 text-xs font-mono text-chrome">
                <span>
                  {activeCorridor.originHub} → {activeCorridor.destinationHub}
                </span>
                <Link
                  href="/request-quote?service=interstate"
                  className="text-accent hover:underline"
                >
                  Book Route →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
