'use client';

import React, { useState } from 'react';
import { SafeImage } from '@/components/safe-image';
import { QuoteFormSection } from '@/components/quote-form';
import { MEDIA, TRANSPORT_SERVICES } from '@/lib/transport-data';
import { cn } from '@/lib/utils';

export function RequestQuoteClient({ queryService }: { queryService: string }) {
  const [pickedService, setPickedService] = useState<string | null>(null);
  const activeService = pickedService !== null ? pickedService : queryService;

  return (
    <main>
      {/* Compact Sunlit Highway Quote Banner */}
      <section className="relative pt-28 pb-12 bg-surface-dim border-b border-outline-variant overflow-hidden">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <SafeImage
            src={MEDIA.cinemaSunsetHorizon}
            alt="Aftab & Sons Transport interstate freight convoy travelling at Australian sunset"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-50"
            fallbackLabel="Request a Commercial Freight Quote"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-dim via-surface-dim/72 to-surface-dim/45" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col gap-5">
          <span className="font-mono text-xs text-amber uppercase tracking-[0.22em]">
            Commercial Freight Dispatch
          </span>
          <h1 className="font-display text-5xl sm:text-7xl font-bold uppercase tracking-tight leading-[0.9] text-white max-w-3xl">
            Request a Freight Quote
          </h1>
          <p className="font-body text-base text-on-surface/90 max-w-2xl">
            Select your transport division below to pre-configure your enquiry, or speak directly
            with Aftab &amp; Sons operations.
          </p>

          <div
            className="flex flex-wrap gap-2 pt-1"
            role="group"
            aria-label="Quick select freight service"
          >
            {TRANSPORT_SERVICES.map((srv) => {
              const selected = activeService === srv.quoteValue;
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => setPickedService(srv.quoteValue)}
                  aria-pressed={selected}
                  className={cn(
                    'px-4 py-2 rounded-sm border font-mono text-xs uppercase tracking-wider transition-colors',
                    selected
                      ? 'bg-primary border-primary text-on-primary'
                      : 'bg-surface/80 border-outline-variant text-on-surface-variant hover:border-accent hover:text-white'
                  )}
                >
                  {srv.title}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <QuoteFormSection
        sectionIndex="Direct Commercial Enquiry"
        initialService={activeService}
        compactHeader
      />
    </main>
  );
}
