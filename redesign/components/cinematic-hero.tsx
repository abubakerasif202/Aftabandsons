'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useCinematicVideo } from '@/hooks/use-cinematic-video';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown, Phone } from 'lucide-react';
import { SafeImage } from '@/components/safe-image';
import { MagneticButton } from '@/components/magnetic-button';
import { COMPANY_INFO, MEDIA } from '@/lib/transport-data';
import { OPTIONAL_PRODUCTION_SLOTS } from '@/lib/assets';
import {
  HERO_SCROLL_PROFILES,
  type HeroScrollMotionProfile,
} from '@/lib/hero-scroll-motion';

gsap.registerPlugin(ScrollTrigger);

export function CinematicHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const entranceRigRef = useRef<HTMLDivElement | null>(null);
  const convoyLayerRef = useRef<HTMLDivElement | null>(null);
  const sunFlareRef = useRef<HTMLDivElement | null>(null);
  const pointerGlowRef = useRef<HTMLDivElement | null>(null);
  const horizonAccentRef = useRef<HTMLDivElement | null>(null);
  const headlineGroupRef = useRef<HTMLDivElement | null>(null);
  const asideGroupRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef<HTMLDivElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  const { videoRef, renderVideo } = useCinematicVideo(
    !videoFailed &&
    Boolean(
      OPTIONAL_PRODUCTION_SLOTS.heroVideoMp4 || OPTIONAL_PRODUCTION_SLOTS.heroVideoWebm
    ), true);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    const buildHeroChoreography = (profile: HeroScrollMotionProfile) => {
      // 1. Crisp masked headline reveal (snappy so copy is immediately legible on mobile & desktop)
      gsap.fromTo(
        '.hero-reveal-line',
        { yPercent: 32, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.58,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      gsap.fromTo(
        '.hero-reveal-item',
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.05,
          delay: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      // 2. Isolated one-shot cinema settle on outer rig
      if (entranceRigRef.current) {
        gsap.fromTo(
          entranceRigRef.current,
          { scale: 1.04 },
          {
            scale: 1,
            duration: 1.85,
            ease: 'power2.out',
            clearProps: 'transform',
          }
        );
      }

      // 3. Coordinated multi-layer ScrollTrigger timeline for the B-double convoy
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: profile.scrubDuration,
          invalidateOnRefresh: true,
        },
      });

      if (convoyLayerRef.current) {
        gsap.set(convoyLayerRef.current, {
          scale: profile.convoy.start.scale,
          xPercent: profile.convoy.start.xPercent,
          yPercent: profile.convoy.start.yPercent,
          rotation: profile.convoy.start.rotation,
          transformOrigin: '62% 50%',
          force3D: true,
        });

        tl.to(
          convoyLayerRef.current,
          {
            scale: profile.convoy.mid.scale,
            xPercent: profile.convoy.mid.xPercent,
            yPercent: profile.convoy.mid.yPercent,
            rotation: profile.convoy.mid.rotation,
            ease: 'power1.inOut',
            duration: profile.midSplitRatio,
            force3D: true,
          },
          0
        );

        tl.to(
          convoyLayerRef.current,
          {
            scale: profile.convoy.end.scale,
            xPercent: profile.convoy.end.xPercent,
            yPercent: profile.convoy.end.yPercent,
            rotation: profile.convoy.end.rotation,
            ease: 'power1.in',
            duration: 1 - profile.midSplitRatio,
            force3D: true,
          },
          profile.midSplitRatio
        );
      }

      if (sunFlareRef.current) {
        gsap.set(sunFlareRef.current, {
          ...profile.sunFlare.start,
          force3D: true,
        });
        tl.to(
          sunFlareRef.current,
          {
            ...profile.sunFlare.end,
            ease: 'none',
            duration: 1,
            force3D: true,
          },
          0
        );
      }

      if (horizonAccentRef.current) {
        gsap.set(horizonAccentRef.current, { xPercent: -10, scaleX: 0.78 });
        tl.to(
          horizonAccentRef.current,
          {
            xPercent: 14,
            scaleX: 1.12,
            opacity: 0.25,
            ease: 'none',
            duration: 1,
          },
          0
        );
      }

      if (headlineGroupRef.current) {
        tl.to(
          headlineGroupRef.current,
          {
            yPercent: profile.foreground.headlineYPercent,
            opacity: profile.foreground.headlineEndOpacity,
            ease: 'none',
            duration: 1,
            force3D: true,
          },
          0
        );
      }

      if (asideGroupRef.current) {
        tl.to(
          asideGroupRef.current,
          {
            yPercent: profile.foreground.asideYPercent,
            opacity: profile.foreground.asideEndOpacity,
            ease: 'none',
            duration: 1,
            force3D: true,
          },
          0
        );
      }

      if (scrollProgressRef.current) {
        gsap.set(scrollProgressRef.current, {
          scaleX: 0,
          transformOrigin: 'left center',
        });
        tl.to(
          scrollProgressRef.current,
          {
            scaleX: 1,
            ease: 'none',
            duration: 1,
          },
          0
        );
      }
    };

    mm.add(
      '(prefers-reduced-motion: no-preference) and (min-width: 1024px)',
      () => {
        buildHeroChoreography(HERO_SCROLL_PROFILES.desktop);
      },
      section
    );

    mm.add(
      '(prefers-reduced-motion: no-preference) and (max-width: 1023px)',
      () => {
        buildHeroChoreography(HERO_SCROLL_PROFILES.compact);
      },
      section
    );

    return () => mm.revert();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !pointerGlowRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    pointerGlowRef.current.style.background = `radial-gradient(520px circle at ${x.toFixed(1)}% ${y.toFixed(1)}%, rgba(212, 175, 55, 0.16), transparent 62%)`;
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      data-testid="cinematic-hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-end overflow-hidden bg-surface pt-16 sm:pt-20 md:pt-24 pb-6 sm:pb-12 lg:pb-16"
    >
      {/* Full-Bleed Sunlit B-Double Convoy Stage */}
      <div
        ref={entranceRigRef}
        className="absolute inset-0 z-0 overflow-hidden will-change-transform"
        aria-hidden="true"
      >
        <div
          ref={convoyLayerRef}
          data-testid="hero-convoy-layer"
          className="absolute -inset-x-[8%] -inset-y-[7%] md:-inset-x-[10%] md:-inset-y-[8%] will-change-transform"
        >
          {renderVideo ? (
            <video
              ref={videoRef}
              preload="none"
              muted
              loop
              playsInline
              poster={MEDIA.fleetConvoy}
              onError={() => setVideoFailed(true)}
              className="w-full h-full object-cover object-center"
            >
              {OPTIONAL_PRODUCTION_SLOTS.heroVideoWebm && (
                <source
                  src={OPTIONAL_PRODUCTION_SLOTS.heroVideoWebm}
                  type="video/webm"
                />
              )}
              {OPTIONAL_PRODUCTION_SLOTS.heroVideoMp4 && (
                <source
                  src={OPTIONAL_PRODUCTION_SLOTS.heroVideoMp4}
                  type="video/mp4"
                />
              )}
            </video>
          ) : (
            <div className="relative w-full h-full">
              {/* Dedicated Vertical Portrait Mobile Hero (< 768px): keeps B-double cab cleanly in upper half */}
              <div className="md:hidden relative w-full h-full">
                <SafeImage
                  src={MEDIA.mobileHeroConvoy}
                  alt="Aftab & Sons Transport crimson and gold B-double prime mover travelling along an Australian highway at dawn"
                  fill
                  priority
                  sizes="115vw"
                  className="object-cover object-top brightness-[1.03] contrast-[1.04] saturate-[1.06]"
                  fallbackLabel="Aftab & Sons Australian B-Double Convoy"
                />
              </div>

              {/* Dedicated Widescreen Desktop/Tablet Hero (>= 768px) */}
              <div className="hidden md:block relative w-full h-full">
                <SafeImage
                  src={MEDIA.fleetConvoy}
                  alt="Aftab & Sons Transport crimson and gold B-double convoy cruising an Australian highway at golden sunrise"
                  fill
                  priority
                  sizes="120vw"
                  className="object-cover object-[64%_46%] lg:object-center brightness-[1.04] contrast-[1.04] saturate-[1.08]"
                  fallbackLabel="Aftab & Sons Australian B-Double Convoy"
                />
              </div>
            </div>
          )}
        </div>

        {/* Counter-Parallax Atmospheric Sunrise Flare Layer */}
        <div
          ref={sunFlareRef}
          data-testid="hero-sun-flare"
          className="pointer-events-none absolute -inset-x-[8%] -inset-y-[6%] will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse 54% 44% at 14% 44%, rgba(246, 185, 78, 0.24), rgba(200, 16, 16, 0.05) 46%, transparent 74%)',
          }}
        />

        {/* Pointer-Responsive Specular Rim Highlight (Desktop Mouse Only) */}
        <div
          ref={pointerGlowRef}
          className="pointer-events-none hidden md:block absolute inset-0"
          style={{
            background:
              'radial-gradient(520px circle at 68% 38%, rgba(212, 175, 55, 0.14), transparent 62%)',
          }}
        />

        {/* Top Header Scrim (Thin strip only so sunrise sky & truck cab stay luminous) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-scrim/70 via-scrim/15 to-transparent" />

        {/* Mobile Lower-Asphalt Scrim: starts strictly below upper truck showcase so cab & livery stay 100% crisp */}
        <div className="pointer-events-none md:hidden absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-surface via-surface/92 via-62% to-transparent" />

        {/* Desktop Focused Lower-Left Editorial Scrim (Leaves Sunlit B-Double Convoy Completely Bright) */}
        <div className="pointer-events-none hidden md:block absolute inset-0 bg-gradient-to-tr from-surface/84 via-surface/24 via-40% to-transparent" />
        <div className="pointer-events-none hidden md:block absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface via-surface/50 to-transparent" />

        {/* Scroll-Shifted Highway Horizon Accent Line */}
        <div
          ref={horizonAccentRef}
          className="pointer-events-none absolute bottom-12 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-amber/40 to-transparent will-change-transform"
        />
      </div>

      {/* Mobile Dedicated Unobstructed Truck Showcase Window (forces copy cleanly below the truck chassis while keeping CTAs above the fold) */}
      <div
        data-testid="mobile-hero-truck-window"
        className="md:hidden h-[36svh] min-h-[190px] max-h-[320px] w-full shrink-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* Foreground Automotive Editorial Composition */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8">
          {/* Left Headline Composition */}
          <div
            ref={headlineGroupRef}
            className="max-w-3xl flex flex-col gap-3 sm:gap-5 will-change-transform"
          >
            <div className="hero-reveal-item flex items-center gap-3">
              <span
                className="h-[2px] w-6 sm:w-7 bg-accent shrink-0 shadow-[0_1px_6px_rgba(0,0,0,0.8)]"
                aria-hidden="true"
              />
              <span className="font-mono text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em] text-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                Australian Commercial Freight · B-Double Linehaul
              </span>
            </div>

            <h1 className="font-display text-[2.25rem] min-[375px]:text-[2.65rem] sm:text-6xl md:text-7xl lg:text-[5.75rem] xl:text-[6.5rem] font-bold uppercase tracking-[-0.02em] leading-[0.9] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] text-balance">
              <span className="block overflow-hidden pb-0.5 sm:pb-1">
                <span className="hero-reveal-line block">Built For The Road.</span>
              </span>
              <span className="block overflow-hidden pb-0.5 sm:pb-1">
                <span className="hero-reveal-line block text-amber">
                  Driven By Trust.
                </span>
              </span>
            </h1>

            <p className="hero-reveal-item font-body text-sm sm:text-base md:text-lg lg:text-xl text-on-surface/95 max-w-xl leading-relaxed">
              Family-led heavy transport moving commercial loads across Victoria, New South
              Wales, Queensland, and South Australia with disciplined pre-trip standards.
            </p>

            <div className="hero-reveal-item flex flex-wrap items-center gap-2.5 sm:gap-4 pt-1">
              <MagneticButton
                href="/request-quote"
                className="gap-2.5 sm:gap-3 px-5 sm:px-8 py-3 sm:py-4 bg-primary hover:bg-primary-hover text-on-primary rounded-sm border border-primary font-label text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] shadow-xl shadow-black/40 whitespace-nowrap min-h-[44px]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                href="#fleet-studio"
                className="gap-2 px-4 sm:px-7 py-3 sm:py-4 bg-surface/85 hover:bg-surface text-white border border-white/25 hover:border-accent rounded-sm font-label text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] whitespace-nowrap min-h-[44px]"
              >
                <span>Inspect Fleet Studio</span>
              </MagneticButton>

              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-2 sm:px-3 py-2.5 text-amber hover:text-white font-mono text-xs sm:text-sm tracking-wide transition-colors whitespace-nowrap min-h-[44px]"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Minimal Editorial Scroll Cue */}
          <div
            ref={asideGroupRef}
            className="hidden sm:flex items-center lg:flex-col lg:items-end justify-between lg:justify-end gap-4 will-change-transform"
          >
            <span className="hidden lg:block font-mono text-[11px] uppercase tracking-[0.22em] text-chrome/85 text-right">
              VIC · NSW · QLD · SA
            </span>
            <a
              href="#film-prelude"
              className="hero-reveal-item group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-chrome hover:text-accent transition-colors py-1 whitespace-nowrap"
            >
              <span>Scroll To Experience</span>
              <ChevronDown
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Crimson-to-Gold Highway Scroll Scrub Hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] bg-white/10"
        aria-hidden="true"
      >
        <div
          ref={scrollProgressRef}
          data-testid="hero-scroll-progress"
          className="h-full w-full bg-gradient-to-r from-primary via-accent to-amber origin-left scale-x-0 will-change-transform"
        />
      </div>
    </section>
  );
}
