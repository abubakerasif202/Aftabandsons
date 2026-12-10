import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { SafeImage } from '@/components/safe-image';
import { MagneticButton } from '@/components/magnetic-button';
import { QuoteFormSection } from '@/components/quote-form';
import { buildPageMetadata } from '@/lib/seo';
import {
  COMPANY_INFO,
  LEADERSHIP_TEAM,
  MEDIA,
  SAFETY_PILLARS,
} from '@/lib/transport-data';

export const metadata: Metadata = buildPageMetadata({
  pathname: '/about',
  title: 'About Aftab & Sons Transport | Family Leadership & Heritage',
  description:
    'Meet Muhammad Samar Aftab and Muhammad Umer Aftab of Aftab & Sons Transport — family-led Australian commercial freight and B-double linehaul.',
  ogImage: MEDIA.ownerSamar,
});

export default function AboutPage() {
  return (
    <main>
      {/* Portrait-First Family Monograph Opening */}
      <section className="pt-24 sm:pt-32 pb-16 lg:pb-24 bg-surface-dim border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <span className="font-mono text-xs text-amber uppercase tracking-[0.22em]">
              Family-Led Australian Transport
            </span>
            <h1 className="font-display text-4xl min-[375px]:text-5xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.9] text-white">
              Built On Direct Accountability &amp; Trust
            </h1>
            <p className="font-body text-sm sm:text-lg text-on-surface/95 leading-relaxed">
              Aftab &amp; Sons Transport is a family-operated heavy haulage business
              focused on dependable commercial truck transport, B-double linehaul, and
              direct communication with Australian businesses.
            </p>
            <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
              When you book a prime mover or B-double with Aftab &amp; Sons Transport,
              you deal directly with the leadership responsible for the fleet — keeping
              every route punctual, transparent, and safe.
            </p>

            <div className="flex flex-wrap gap-3 sm:gap-4 pt-2">
              <MagneticButton
                href="#quote"
                className="gap-2 px-6 sm:px-7 py-3.5 bg-primary hover:bg-primary-hover text-on-primary rounded-sm font-label text-xs sm:text-sm font-semibold uppercase tracking-wider"
              >
                <span>Work With Our Team</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </MagneticButton>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-surface-container border border-outline-variant hover:border-accent text-amber rounded-sm font-mono text-xs tabular-nums transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Authentic Leadership Portraits Prominently Above Fold */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {LEADERSHIP_TEAM.map((leader) => (
              <article
                key={leader.name}
                className="group relative aspect-[4/5] rounded-sm overflow-hidden border border-outline-variant bg-surface-container"
              >
                <SafeImage
                  src={leader.image}
                  alt={leader.alt}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  fallbackLabel={leader.name}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-surface-dim via-surface-dim/75 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <h2 className="font-headline text-2xl sm:text-3xl uppercase text-white leading-tight mt-0.5">
                    {leader.name}
                  </h2>
                  <p className="font-body text-xs text-chrome mt-0.5">
                    {leader.company}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Operating Principles Monograph Strip */}
      <section className="py-16 lg:py-24 bg-surface border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <span className="font-mono text-xs text-accent uppercase tracking-[0.2em]">
              Family Operating Ethos
            </span>
            <h2 className="font-headline text-3xl sm:text-5xl uppercase tracking-tight leading-[0.95] text-white">
              What Stands Behind Our Name
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-outline-variant border-y border-outline-variant">
            {SAFETY_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-3 font-mono text-[11px] uppercase tracking-widest text-amber">
                  {pillar.code}
                </span>
                <div className="sm:col-span-9 flex flex-col gap-1">
                  <h3 className="font-headline text-2xl uppercase text-white">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Official Brand Identity & Livery Showcase */}
      <section className="py-16 lg:py-24 bg-surface-dim">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 relative aspect-[16/11] rounded-sm overflow-hidden border border-outline-variant">
            <SafeImage
              src={MEDIA.brandBoard}
              alt="Aftab & Sons Transport official brand identity board"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center"
              fallbackLabel="Brand Identity Board"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <span className="font-mono text-xs text-accent uppercase tracking-[0.2em]">
              Brand Identity
            </span>
            <h2 className="font-headline text-3xl sm:text-5xl uppercase tracking-tight leading-[0.95] text-white">
              Crimson, Highway Gold, Obsidian &amp; Chrome
            </h2>
            <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
              Our livery reflects the pride we take in our equipment — bold crimson red,
              metallic silver chrome, highway gold, and obsidian black standing out
              clearly across Australian interstate highways and distribution depots.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
              <div className="flex flex-col gap-1.5">
                <span className="h-10 rounded-sm bg-[#C81010] border border-white/15" />
                <span className="font-mono text-[10px] text-chrome">Crimson #C81010</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="h-10 rounded-sm bg-[#D4AF37] border border-white/15" />
                <span className="font-mono text-[10px] text-chrome">Gold #D4AF37</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="h-10 rounded-sm bg-[#0A0A0A] border border-white/20" />
                <span className="font-mono text-[10px] text-chrome">Obsidian #0A0A0A</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="h-10 rounded-sm bg-[#C0C0C0] border border-white/15" />
                <span className="font-mono text-[10px] text-chrome">Chrome #C0C0C0</span>
              </div>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent hover:text-white pt-2"
            >
              <span>View Full Media Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Sunset Horizon Family Legacy Band */}
      <section className="relative h-[36vh] min-h-[240px] max-h-[400px] overflow-hidden bg-surface-dim border-t border-outline-variant flex items-end">
        <SafeImage
          src={MEDIA.cinemaSunsetHorizon}
          alt="Aftab & Sons Transport B-double convoy travelling toward an Australian sunset horizon"
          fill
          sizes="100vw"
          className="object-cover object-[58%_48%] sm:object-center"
          fallbackLabel="Australia Keeps Moving"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-surface/35 to-transparent" />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 pb-8">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-amber">
            Built For The Road · Driven By Trust
          </span>
        </div>
      </section>

      <QuoteFormSection sectionIndex="Connect With Dispatch" />
    </main>
  );
}
