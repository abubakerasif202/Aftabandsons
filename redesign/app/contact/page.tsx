import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, Mail, MessageSquare, ArrowUpRight, MapPin } from 'lucide-react';
import { SafeImage } from '@/components/safe-image';
import { QuoteFormSection } from '@/components/quote-form';
import { buildPageMetadata } from '@/lib/seo';
import { COMPANY_INFO, INTERSTATE_CORRIDORS, MEDIA } from '@/lib/transport-data';

export const metadata: Metadata = buildPageMetadata({
  pathname: '/contact',
  title: 'Contact Dispatch',
  description:
    'Direct phone, WhatsApp, and email contact for Aftab & Sons Transport commercial freight and interstate dispatch.',
  ogImage: MEDIA.fleetLocal,
});

export default function ContactPage() {
  return (
    <main>
      {/* Direct Dispatch Command Header */}
      <section className="relative pt-24 sm:pt-32 pb-14 sm:pb-20 bg-surface-dim border-b border-outline-variant overflow-hidden">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <SafeImage
            src={MEDIA.cinemaChromeGrille}
            alt="Aftab & Sons Transport prime mover chrome grille and crimson-gold hood livery"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[56%_45%] opacity-50"
            fallbackLabel="Contact Aftab & Sons Dispatch"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-dim via-surface-dim/72 to-surface-dim/35" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col gap-10">
          <div className="flex flex-col gap-4 max-w-3xl">
            <span className="font-mono text-xs text-amber uppercase tracking-[0.22em]">
              Direct Operations Desk
            </span>
            <h1 className="font-display text-4xl min-[375px]:text-5xl sm:text-7xl font-bold uppercase tracking-tight leading-[0.9] text-white">
              Speak Directly With Fleet Dispatch
            </h1>
            <p className="font-body text-sm sm:text-lg text-on-surface/90 leading-relaxed">
              No call queues or third-party brokers. Call, message on WhatsApp, or email
              our family operations desk directly to confirm truck availability and
              transit schedules.
            </p>
          </div>

          {/* Oversized Typographic Direct-Dispatch Ledger Rows */}
          <div className="divide-y divide-outline-variant border-y border-outline-variant bg-surface-dim/85">
            <a
              href={COMPANY_INFO.phoneHref}
              className="group py-6 px-3 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-surface-container/60 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-widest text-amber">
                  Telephone Dispatch
                </span>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-4">
                <span className="font-headline text-3xl sm:text-5xl text-white tabular-nums group-hover:text-accent transition-colors">
                  {COMPANY_INFO.phoneDisplay}
                </span>
                <ArrowUpRight
                  className="w-5 h-5 text-chrome group-hover:text-accent shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </div>
            </a>

            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group py-6 px-3 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-surface-container/60 transition-colors"
            >
              <div className="flex items-center gap-3">
                <MessageSquare
                  className="w-5 h-5 text-accent shrink-0"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs uppercase tracking-widest text-amber">
                  WhatsApp Direct
                </span>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-4">
                <span className="font-headline text-3xl sm:text-5xl text-white group-hover:text-accent transition-colors">
                  Message Operations
                </span>
                <ArrowUpRight
                  className="w-5 h-5 text-chrome group-hover:text-accent shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </div>
            </a>

            <a
              href={COMPANY_INFO.emailHref}
              className="group py-6 px-3 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-surface-container/60 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-widest text-amber">
                  Commercial Email
                </span>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-4 min-w-0">
                <span className="font-mono text-base sm:text-2xl text-white break-all group-hover:text-accent transition-colors">
                  {COMPANY_INFO.email}
                </span>
                <ArrowUpRight
                  className="w-5 h-5 text-chrome group-hover:text-accent shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Operating Corridor Coverage Strip */}
      <section className="py-14 bg-surface border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Primary Commercial Corridors</span>
            </div>
            <Link
              href="/interstate-transport"
              className="font-mono text-xs uppercase tracking-widest text-chrome hover:text-accent"
            >
              View Route Map →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
            {INTERSTATE_CORRIDORS.map((corridor) => (
              <div
                key={corridor.id}
                className="border-t border-outline-variant pt-4 flex flex-col gap-1.5"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-amber">
                  {corridor.code}
                </span>
                <h2 className="font-headline text-2xl uppercase text-white">
                  {corridor.routeLabel}
                </h2>
                <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  {corridor.shortDesc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteFormSection sectionIndex="Send Written Enquiry" />
    </main>
  );
}
