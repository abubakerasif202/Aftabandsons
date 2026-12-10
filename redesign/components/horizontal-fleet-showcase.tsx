'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { SafeImage } from '@/components/safe-image';
import { HORIZONTAL_SHOWCASE_FRAMES } from '@/lib/transport-data';

gsap.registerPlugin(ScrollTrigger);

export function HorizontalFleetShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const totalScroll = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

      gsap.to(track, {
        x: () => -totalScroll(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${totalScroll() * 1.05}`,
          scrub: 0.65,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              HORIZONTAL_SHOWCASE_FRAMES.length - 1,
              Math.floor(self.progress * HORIZONTAL_SHOWCASE_FRAMES.length)
            );
            setActiveIndex(idx);
          },
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="fleet-cinema"
      ref={sectionRef}
      className="relative bg-surface-dim border-t border-outline-variant overflow-hidden"
    >
      {/* Top Cinema Header */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-16 lg:pt-20 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs text-accent uppercase tracking-[0.2em]">
            02 · Fleet Cinema Reel
          </span>
          <h2 className="font-headline text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.94] text-on-surface">
            Presence Across Every Kilometre
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-chrome uppercase tracking-widest tabular-nums">
            Frame {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(HORIZONTAL_SHOWCASE_FRAMES.length).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {HORIZONTAL_SHOWCASE_FRAMES.map((frame, idx) => (
              <span
                key={frame.id}
                className={`h-1 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-10 bg-accent' : 'w-4 bg-outline-variant'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Horizontal Track (GSAP Pinned on Desktop, Horizontal Snap Scroll on Mobile/Tablet) */}
      <div className="pb-16 lg:pb-24 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none">
        <div
          ref={trackRef}
          className="flex gap-6 lg:gap-8 px-4 sm:px-8 lg:px-12 w-max"
        >
          {HORIZONTAL_SHOWCASE_FRAMES.map((frame) => (
            <article
              key={frame.id}
              className="group relative w-[86vw] sm:w-[76vw] lg:w-[68vw] xl:w-[62vw] max-w-[960px] h-[54vh] sm:h-[58vh] lg:h-[62vh] min-h-[360px] max-h-[600px] shrink-0 snap-center rounded-sm overflow-hidden border border-outline-variant/80 bg-surface-container"
            >
              <SafeImage
                src={frame.image}
                alt={frame.alt}
                fill
                sizes="(max-width: 1024px) 86vw, 62vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                fallbackLabel={frame.title}
              />

              {/* Balanced Bottom-Only Editorial Scrim */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-surface-dim/95 via-surface-dim/45 to-transparent" />

              {/* Top Frame Number */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber bg-surface-dim/90 border border-white/15 px-3 py-1.5 rounded-sm">
                  {frame.kicker}
                </span>
                <span className="font-mono text-xs text-white/90 bg-surface-dim/90 border border-white/15 px-3 py-1.5 rounded-sm tabular-nums">
                  {frame.index}
                </span>
              </div>

              {/* Bottom Media-First Editorial Caption */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                <div className="max-w-xl">
                  <h3 className="font-headline text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-white leading-[0.95] mb-2">
                    {frame.title}
                  </h3>
                  <p className="font-body text-sm sm:text-base text-on-surface/90 leading-relaxed">
                    {frame.caption}
                  </p>
                </div>

                <Link
                  href={frame.href}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-primary/95 hover:bg-primary text-on-primary rounded-sm font-label text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>{frame.cta}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
