'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ArrowRight, Phone } from 'lucide-react';
import { CinematicHero } from '@/components/cinematic-hero';
import { HorizontalFleetShowcase } from '@/components/horizontal-fleet-showcase';
import { FleetStudioInteractive } from '@/components/fleet-studio-interactive';
import { HomeCorridorSection } from '@/components/home-corridor-section';
import { QuoteFormSection } from '@/components/quote-form';
import { SafeImage } from '@/components/safe-image';
import { MagneticButton } from '@/components/magnetic-button';
import {
  COMPANY_INFO,
  TRANSPORT_SERVICES,
  OPERATIONAL_STAGES,
  SAFETY_PILLARS,
  LEADERSHIP_TEAM,
  MEDIA,
} from '@/lib/transport-data';

gsap.registerPlugin(ScrollTrigger);

export function HomePageClient() {
  const preludeRef = useRef<HTMLElement | null>(null);
  const servicesRef = useRef<HTMLElement | null>(null);
  const journeyRef = useRef<HTMLElement | null>(null);
  const safetyRef = useRef<HTMLElement | null>(null);
  const sunsetRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (preludeRef.current) {
        gsap.fromTo(
          '.prelude-reveal',
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: preludeRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      if (servicesRef.current) {
        gsap.utils.toArray<HTMLElement>('.service-chapter').forEach((chapter) => {
          const media = chapter.querySelector('.service-chapter-media');
          if (media) {
            gsap.fromTo(
              media,
              { scale: 1.07 },
              {
                scale: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: chapter,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.8,
                },
              }
            );
          }
        });
      }

      if (journeyRef.current) {
        gsap.fromTo(
          '.journey-progress-bar',
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: journeyRef.current,
              start: 'top 72%',
              end: 'bottom 68%',
              scrub: 0.5,
            },
          }
        );
      }

      if (safetyRef.current) {
        const workshopImg = safetyRef.current.querySelector('.workshop-parallax');
        if (workshopImg) {
          gsap.fromTo(
            workshopImg,
            { scale: 1.08, yPercent: -3 },
            {
              scale: 1.01,
              yPercent: 3,
              ease: 'none',
              scrollTrigger: {
                trigger: safetyRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            }
          );
        }
      }

      if (sunsetRef.current) {
        const horizonImg = sunsetRef.current.querySelector('.sunset-horizon-media');
        if (horizonImg) {
          gsap.fromTo(
            horizonImg,
            { scale: 1.08 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: sunsetRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.9,
              },
            }
          );
        }
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <main id="home">
      {/* 00 · Full-Viewport Sunlit Australian Highway Hero */}
      <CinematicHero />

      {/* 01 · Large Editorial Story Introduction */}
      <div id="about" className="scroll-mt-24" />
      <section
        id="film-prelude"
        ref={preludeRef}
        className="py-16 sm:py-24 lg:py-32 bg-surface border-t border-outline-variant"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span className="prelude-reveal font-mono text-xs text-accent uppercase tracking-[0.22em]">
              01 · Australia Keeps Moving
            </span>
            <h2 className="prelude-reveal font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.92] text-white text-balance">
              Heavy Commercial Transport Backed By Direct Family Accountability
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-5 pb-1">
            <p className="prelude-reveal font-body text-base sm:text-lg text-on-surface-variant leading-relaxed">
              From dawn departures out of Melbourne to interstate B-double corridors into Sydney,
              Brisbane, and Adelaide, Aftab &amp; Sons Transport operates with disciplined
              mechanical upkeep and direct communication from booking to dock arrival.
            </p>
            <div className="prelude-reveal flex items-center gap-6 font-mono text-xs uppercase tracking-widest text-chrome border-t border-outline-variant pt-4">
              <span>Prime Movers</span>
              <span aria-hidden="true">·</span>
              <span>B-Double Freight</span>
              <span aria-hidden="true">·</span>
              <span>Interstate</span>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · GSAP Pinned Horizontal 5-Scene Cinema Reel */}
      <HorizontalFleetShowcase />

      {/* 03 · Interactive Fleet Studio (Photographic Flagship + Optional Technical Schematic) */}
      <div id="fleet" className="scroll-mt-24">
        <FleetStudioInteractive sectionKicker="03 · Fleet Inspection Studio" />
      </div>

      {/* 04 · Full-Bleed Cinematic Service Chapters (Zero Repetitive Card Grids) */}
      <section
        id="services"
        ref={servicesRef}
        className="scroll-mt-24 bg-surface-dim border-t border-outline-variant"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-16 sm:pt-20 lg:pt-28 pb-10 sm:pb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-mono text-xs text-accent uppercase tracking-[0.2em]">
              04 · Commercial Freight Divisions
            </span>
            <h2 className="font-headline text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95] text-on-surface text-balance">
              Four Disciplines Across Australian Roads
            </h2>
          </div>

          <MagneticButton
            href="/services"
            className="gap-2 px-6 py-3 bg-surface-container hover:bg-surface-container-high border border-outline-variant hover:border-accent text-on-surface rounded-sm font-mono text-xs uppercase tracking-widest w-fit"
          >
            <span>Explore Full Service Scope</span>
            <ArrowUpRight className="w-4 h-4 text-accent" aria-hidden="true" />
          </MagneticButton>
        </div>

        <div className="divide-y divide-outline-variant border-y border-outline-variant">
          {TRANSPORT_SERVICES.map((service, idx) => {
            const mediaFirst = idx % 2 === 0;
            return (
              <article
                key={service.id}
                className="service-chapter relative grid grid-cols-1 lg:grid-cols-12 min-h-[420px] lg:min-h-[520px] overflow-hidden"
              >
                {/* Edge-to-Edge Cinema Frame (7 columns on desktop) */}
                <div
                  className={`relative lg:col-span-7 min-h-[260px] sm:min-h-[360px] lg:min-h-full overflow-hidden bg-surface-container ${
                    mediaFirst ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="service-chapter-media relative w-full h-full will-change-transform">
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
                    className={`pointer-events-none absolute inset-0 ${
                      mediaFirst
                        ? 'bg-gradient-to-t lg:bg-gradient-to-r from-surface-dim/50 via-transparent to-surface-dim/90 lg:to-surface-dim/70'
                        : 'bg-gradient-to-t lg:bg-gradient-to-l from-surface-dim/50 via-transparent to-surface-dim/90 lg:to-surface-dim/70'
                    }`}
                  />
                </div>

                {/* Editorial Division Narrative (5 columns on desktop) */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-between gap-8 p-6 sm:p-10 lg:p-14 xl:p-16 bg-surface-dim ${
                    mediaFirst ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 border-b border-outline-variant pb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-amber">
                      {service.kicker}
                    </span>
                    <span className="font-display text-3xl font-bold text-accent/80 tabular-nums leading-none">
                      {service.index}
                    </span>
                  </div>

                  <div className="flex flex-col gap-4">
                    <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-[0.92] text-white">
                      {service.title}
                    </h3>
                    <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-4 pt-4 border-t border-outline-variant/80">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-chrome">
                      {service.scope}
                    </p>
                    <Link
                      href={`/request-quote?service=${service.quoteValue}`}
                      className="inline-flex items-center gap-2 font-label text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-accent hover:text-white transition-colors w-fit py-1"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 05 · Interactive Animated Australian Corridor Command */}
      <div id="routes" className="scroll-mt-24">
        <HomeCorridorSection sectionIndex="05 · Interstate Network" showPageLink />
      </div>

      {/* 06 · Operations Storytelling: Collection · Transportation · Delivery */}
      <section
        ref={journeyRef}
        className="py-16 sm:py-20 lg:py-28 bg-surface border-t border-outline-variant"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col gap-10 sm:gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-mono text-xs text-accent uppercase tracking-[0.2em]">
                06 · Operational Storytelling
              </span>
              <h2 className="font-headline text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95] text-on-surface">
                Collection · Transportation · Delivery
              </h2>
            </div>

            <Link
              href="/maintenance"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent hover:text-white transition-colors w-fit"
            >
              <span>Inspect 7-Point Maintenance</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Widescreen Operations Film Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            <figure className="relative aspect-[16/10] rounded-sm overflow-hidden border border-outline-variant bg-surface-container">
              <SafeImage
                src={MEDIA.fleetLocal}
                alt="Commercial dock staging and freight collection"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center"
                fallbackLabel="Collection Staging"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-surface-dim/95 via-surface-dim/40 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 flex items-center justify-between">
                <span className="font-headline text-xl uppercase text-white">01 · Collection</span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-amber">
                  Dock Staging
                </span>
              </figcaption>
            </figure>

            <figure className="relative aspect-[16/10] rounded-sm overflow-hidden border border-outline-variant bg-surface-container">
              <SafeImage
                src={MEDIA.cinemaWheelsMotion}
                alt="Multi-axle commercial freight travelling at highway speed"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center"
                fallbackLabel="Highway Transit"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-surface-dim/95 via-surface-dim/40 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 flex items-center justify-between">
                <span className="font-headline text-xl uppercase text-white">
                  02 · Transportation
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-amber">
                  Linehaul Motion
                </span>
              </figcaption>
            </figure>

            <figure className="relative aspect-[16/10] rounded-sm overflow-hidden border border-outline-variant bg-surface-container">
              <SafeImage
                src={MEDIA.cinemaAerialConvoy}
                alt="Aerial view of Aftab and Sons interstate delivery corridor"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center"
                fallbackLabel="Corridor Arrival"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-surface-dim/95 via-surface-dim/40 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 flex items-center justify-between">
                <span className="font-headline text-xl uppercase text-white">03 · Delivery</span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-amber">
                  Direct Confirmation
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Animated Gold Progress Rail */}
          <div className="relative hidden lg:block h-[2px] w-full bg-outline-variant overflow-hidden">
            <div className="journey-progress-bar h-full w-full bg-gradient-to-r from-primary via-accent to-amber origin-left" />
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
                <h3 className="font-headline text-2xl uppercase tracking-tight text-white leading-none">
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

      {/* 07 · Safety & Mechanical Inspection Film Chapter */}
      <section
        id="safety"
        ref={safetyRef}
        className="scroll-mt-24 relative bg-surface-dim border-t border-outline-variant overflow-hidden"
      >
        {/* Full-Bleed Workshop Inspection Backdrop Band */}
        <div className="relative h-[44vh] min-h-[300px] lg:h-[56vh] max-h-[600px] w-full overflow-hidden">
          <div className="workshop-parallax relative w-full h-full will-change-transform">
            <SafeImage
              src={MEDIA.cinemaWorkshopInspection}
              alt="Technician inspecting fifth-wheel turntable and air brake connections on an Aftab & Sons prime mover"
              fill
              sizes="100vw"
              className="object-cover object-[56%_40%]"
              fallbackLabel="Workshop Pre-Trip Inspection"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dim via-surface-dim/30 to-surface-dim/25" />
          <div className="absolute inset-x-0 bottom-0 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pb-8 sm:pb-12">
            <span className="font-mono text-xs text-amber uppercase tracking-[0.22em] block mb-2">
              07 · Safety &amp; Mechanical Verification
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-[0.94] text-white max-w-3xl text-balance">
              Every Kilometre Earned In The Inspection Bay First
            </h2>
          </div>
        </div>

        {/* Safety Ledger & Authentic Family Leadership */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Editorial Safety Standards */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            <p className="font-body text-base sm:text-lg text-on-surface-variant leading-relaxed">
              Every prime mover and B-double combination operates under direct family oversight —
              pairing documented pre-trip air brake, tyre, and fifth-wheel checks with clear
              commercial communication.
            </p>

            <div className="divide-y divide-outline-variant border-y border-outline-variant">
              {SAFETY_PILLARS.map((pillar) => (
                <div
                  key={pillar.code}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <span className="sm:col-span-3 font-mono text-[11px] uppercase tracking-widest text-amber">
                    {pillar.code}
                  </span>
                  <div className="sm:col-span-9 flex flex-col gap-1">
                    <h3 className="font-headline text-2xl uppercase text-white leading-tight">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/safety"
                className="inline-flex items-center gap-2 px-5 py-3 bg-surface-container hover:bg-surface-container-high border border-outline-variant hover:border-accent rounded-sm font-mono text-xs uppercase tracking-wider text-on-surface transition-colors min-h-[44px]"
              >
                <span>Safety Standards</span>
                <ArrowUpRight className="w-4 h-4 text-accent" aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-3 bg-surface-container hover:bg-surface-container-high border border-outline-variant hover:border-accent rounded-sm font-mono text-xs uppercase tracking-wider text-on-surface transition-colors min-h-[44px]"
              >
                <span>About Aftab &amp; Sons</span>
                <ArrowUpRight className="w-4 h-4 text-accent" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Authentic Family Leadership Portraits */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="flex items-baseline justify-between border-b border-outline-variant pb-3">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                08 · Family Leadership
              </span>
              <span className="font-mono text-[11px] text-chrome">
                Direct Owner Operations
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {LEADERSHIP_TEAM.map((leader) => (
                <div
                  key={leader.name}
                  className="group relative aspect-[4/5] rounded-sm overflow-hidden border border-outline-variant bg-surface-container"
                >
                  <SafeImage
                    src={leader.image}
                    alt={leader.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    fallbackLabel={leader.name}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-surface-dim via-surface-dim/70 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-amber block">
                      {leader.company}
                    </span>
                    <h3 className="font-headline text-2xl uppercase text-white leading-tight mt-0.5">
                      {leader.name}
                    </h3>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/gallery"
              className="group relative aspect-[16/9] sm:aspect-[21/9] rounded-sm overflow-hidden border border-outline-variant bg-surface-container block"
            >
              <SafeImage
                src={MEDIA.brandBoard}
                alt="Aftab & Sons Transport official brand identity and fleet livery board"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                fallbackLabel="Brand Identity Board"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-surface-dim/85 via-surface-dim/25 to-transparent" />
              <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end">
                <span className="font-mono text-[10px] uppercase tracking-widest text-amber">
                  Visual Archive
                </span>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-headline text-2xl uppercase text-white">
                    Explore Complete Fleet Gallery
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 09 · Dramatic Sunset Horizon Convoy Finale Band */}
      <section
        ref={sunsetRef}
        className="relative min-h-[54vh] sm:min-h-[64vh] flex items-end overflow-hidden bg-surface-dim border-t border-outline-variant"
      >
        <div className="sunset-horizon-media absolute inset-0 will-change-transform">
          <SafeImage
            src={MEDIA.cinemaSunsetHorizon}
            alt="Aftab & Sons Transport crimson and gold B-double convoy travelling toward an Australian sunset horizon"
            fill
            sizes="100vw"
            className="object-cover object-[58%_46%] sm:object-center"
            fallbackLabel="Sunset Highway Convoy"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-surface/55 via-45% to-surface-dim/20" />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="font-mono text-xs text-amber uppercase tracking-[0.22em]">
              09 · Nationwide Linehaul Commitment
            </span>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.92] text-white text-balance">
              Ready To Move When Your Schedule Demands It
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#quote"
              className="inline-flex items-center gap-2.5 px-7 py-4 bg-primary hover:bg-primary-hover text-on-primary rounded-sm font-label text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-colors min-h-[46px] whitespace-nowrap"
            >
              <span>Start Freight Enquiry</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-4 bg-surface/85 hover:bg-surface border border-white/25 text-amber rounded-sm font-mono text-xs sm:text-sm transition-colors min-h-[46px] whitespace-nowrap"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 10 · Direct Freight Quote Desk */}
      <div id="contact" className="scroll-mt-24">
        <QuoteFormSection sectionIndex="10 · Request A Quote" />
      </div>
    </main>
  );
}
