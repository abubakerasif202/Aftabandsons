'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { SafeImage } from '@/components/safe-image';
import { MagneticButton } from '@/components/magnetic-button';
import { QuoteFormSection } from '@/components/quote-form';
import {
  COMPANY_INFO,
  MEDIA,
  TRANSPORT_SERVICES,
  type ServiceItem,
} from '@/lib/transport-data';
import { cn } from '@/lib/utils';

export function ServicesExperience() {
  const [selectedService, setSelectedService] = useState<ServiceItem['quoteValue']>('bdouble');

  return (
    <main>
      {/* Split-Screen Editorial Services Hero */}
      <section className="relative min-h-[74svh] bg-surface-dim pt-24 sm:pt-28 pb-14 sm:pb-16 flex items-end overflow-hidden border-b border-outline-variant">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <SafeImage
            src={MEDIA.fleetLocal}
            alt="Aftab & Sons Transport prime movers staged at a commercial Australian distribution dock"
            fill
            priority
            portraitWidths={[430, 480]}
            sizes="100vw"
            className="object-cover object-center brightness-[1.02]"
            fallbackLabel="Commercial Transport Services"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-dim/92 via-surface-dim/65 to-surface-dim/20" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-surface-dim to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span className="font-mono text-xs text-amber uppercase tracking-[0.22em]">
              Commercial Freight Divisions
            </span>
            <h1 className="font-display text-4xl min-[375px]:text-5xl sm:text-7xl lg:text-8xl font-bold uppercase tracking-tight leading-[0.9] text-white">
              Engineered For Commercial Freight
            </h1>
            <p className="font-body text-sm sm:text-lg text-on-surface/90 max-w-2xl leading-relaxed">
              Four core transport capabilities — from dedicated prime movers and metro
              loading-bay deliveries to high-volume B-double interstate linehaul across
              Australia.
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <MagneticButton
                href="#quote"
                className="gap-2 px-6 sm:px-7 py-3.5 bg-primary hover:bg-primary-hover text-on-primary rounded-sm font-label text-xs sm:text-sm font-semibold uppercase tracking-wider"
              >
                <span>Quote Your Freight</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </MagneticButton>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-surface/82 border border-white/20 hover:border-accent rounded-sm font-mono text-xs text-amber"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:flex-col gap-2">
            {TRANSPORT_SERVICES.map((srv) => (
              <a
                key={srv.id}
                href={`#${srv.slug}`}
                onClick={() => setSelectedService(srv.quoteValue)}
                className={cn(
                  'px-4 py-3 rounded-sm border transition-colors flex items-center justify-between gap-3 min-h-11',
                  selectedService === srv.quoteValue
                    ? 'bg-primary/95 border-primary text-white'
                    : 'bg-surface/82 border-white/15 hover:border-accent text-on-surface'
                )}
              >
                <span className="font-label text-xs font-semibold uppercase tracking-wider">
                  {srv.index} · {srv.title}
                </span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Widescreen Photographic Service Chapters */}
      <section className="py-16 sm:py-20 lg:py-28 bg-surface">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col gap-16 lg:gap-24">
          {TRANSPORT_SERVICES.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                key={service.id}
                id={service.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center scroll-mt-28"
              >
                <div
                  className={cn(
                    'lg:col-span-7 relative aspect-[16/10] rounded-sm overflow-hidden border border-outline-variant bg-surface-container',
                    reversed ? 'lg:order-2' : ''
                  )}
                >
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center"
                    fallbackLabel={service.title}
                  />
                </div>

                <div
                  className={cn(
                    'lg:col-span-5 flex flex-col gap-5',
                    reversed ? 'lg:order-1' : ''
                  )}
                >
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                    {service.kicker}
                  </span>
                  <h2 className="font-headline text-4xl sm:text-5xl uppercase tracking-tight leading-[0.95] text-white">
                    {service.title}
                  </h2>
                  <p className="font-body text-base text-on-surface-variant leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="flex flex-col gap-2.5 pt-2 border-t border-outline-variant">
                    {service.scope.split(' · ').map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-on-surface"
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      href={`/request-quote?service=${service.quoteValue}`}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-hover text-on-primary rounded-sm font-label text-xs font-semibold uppercase tracking-wider transition-colors"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/fleet"
                      className="inline-flex items-center gap-2 px-5 py-3 bg-surface-container border border-outline-variant hover:border-accent text-on-surface rounded-sm font-mono text-xs uppercase tracking-wider transition-colors"
                    >
                      <span>Inspect Fleet</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Sunset Horizon Closing Band */}
      <section className="relative h-[36vh] min-h-[240px] max-h-[400px] overflow-hidden bg-surface-dim border-t border-outline-variant flex items-end">
        <SafeImage
          src={MEDIA.cinemaSunsetHorizon}
          alt="Aftab & Sons Transport commercial freight convoy rolling toward an Australian sunset horizon"
          fill
          sizes="100vw"
          className="object-cover object-[58%_48%] sm:object-center"
          fallbackLabel="Commercial Transport Across Australia"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-surface/35 to-transparent" />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 pb-8">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-amber">
            Dedicated Prime Movers · B-Double Linehaul · Nationwide Dispatch
          </span>
        </div>
      </section>

      <QuoteFormSection
        sectionIndex="Direct Service Enquiry"
        initialService={selectedService}
      />
    </main>
  );
}
