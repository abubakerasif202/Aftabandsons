'use client';

import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { SafeImage } from '@/components/safe-image';
import {
  GALLERY_ITEMS,
  MEDIA,
  type GalleryCategory,
} from '@/lib/transport-data';
import { cn } from '@/lib/utils';

const CATEGORIES: Array<{ id: GalleryCategory; label: string }> = [
  { id: 'all', label: 'All Media' },
  { id: 'linehaul', label: 'Linehaul' },
  { id: 'depot', label: 'Depot & Workshop' },
  { id: 'brand', label: 'Brand & Livery' },
  { id: 'leadership', label: 'Leadership' },
];

export function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const filtered =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const lightboxIndex = lightboxId
    ? filtered.findIndex((item) => item.id === lightboxId)
    : -1;
  const activeLightboxItem = lightboxIndex >= 0 ? filtered[lightboxIndex] : null;

  useEffect(() => {
    if (!activeLightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxId(null);
      if (e.key === 'ArrowRight') {
        const next = filtered[(lightboxIndex + 1) % filtered.length];
        if (next) setLightboxId(next.id);
      }
      if (e.key === 'ArrowLeft') {
        const prev = filtered[(lightboxIndex - 1 + filtered.length) % filtered.length];
        if (prev) setLightboxId(prev.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeLightboxItem, filtered, lightboxIndex]);

  return (
    <main>
      {/* Full-Bleed Visual Archive Hero */}
      <section className="relative min-h-[60svh] bg-surface-dim pt-28 pb-14 flex items-end overflow-hidden border-b border-outline-variant">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <SafeImage
            src={MEDIA.cinemaSunsetHorizon}
            alt="Aftab & Sons Transport B-double convoy travelling toward an Australian sunset horizon"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-75"
            fallbackLabel="Fleet & Brand Gallery"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-dim via-surface-dim/65 to-surface-dim/25" />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-mono text-xs text-amber uppercase tracking-[0.22em]">
              Fleet &amp; Brand Gallery
            </span>
            <h1 className="font-display text-5xl sm:text-7xl font-bold uppercase tracking-tight leading-[0.9] text-white">
              Fleet, Livery &amp; Leadership Gallery
            </h1>
            <p className="font-body text-base text-on-surface-variant leading-relaxed">
              Explore our crimson and highway-gold B-double linehaul combinations, commercial depot
              staging, livery studies, and family portraits. The gallery includes illustrative fleet imagery.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Gallery category filter"
          >
            {CATEGORIES.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setLightboxId(null);
                  }}
                  className={cn(
                    'px-4 py-2 rounded-sm border font-mono text-xs uppercase tracking-wider transition-colors',
                    selected
                      ? 'bg-primary border-primary text-on-primary'
                      : 'bg-surface/80 border-outline-variant text-on-surface-variant hover:border-accent hover:text-white'
                  )}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Bento Photo Grid */}
      <section className="py-16 lg:py-24 bg-surface">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-6">
          {filtered.map((item) => {
            const spanClass =
              item.aspect === 'wide'
                ? 'md:col-span-6 aspect-[16/10]'
                : item.aspect === 'portrait'
                ? 'md:col-span-4 aspect-[4/5]'
                : 'md:col-span-4 aspect-[4/3]';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxId(item.id)}
                aria-label={`Open ${item.title} in fullscreen lightbox`}
                className={cn(
                  'group relative rounded-sm overflow-hidden border border-outline-variant bg-surface-container text-left focus-visible:outline-accent',
                  spanClass
                )}
              >
                <SafeImage
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={cn(
                    'object-cover transition-transform duration-700 ease-out group-hover:scale-105',
                    item.objectPosition === 'top' ? 'object-top' : 'object-center'
                  )}
                  fallbackLabel={item.title}
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dim/90 via-surface-dim/25 to-transparent" />

                <div className="absolute top-4 right-4 w-9 h-9 rounded-sm bg-surface-dim/80 border border-white/15 flex items-center justify-center text-white opacity-80 group-hover:opacity-100 group-hover:border-accent transition-all">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-amber block">
                    {item.categoryLabel}
                  </span>
                  <h2 className="font-headline text-2xl sm:text-3xl uppercase text-white leading-tight mt-0.5">
                    {item.title}
                  </h2>
                  <p className="font-body text-xs sm:text-sm text-on-surface/85 mt-1 line-clamp-2">
                    {item.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Accessible Fullscreen Lightbox */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing ${activeLightboxItem.title}`}
          className="fixed inset-0 z-50 bg-surface-dim/96 backdrop-blur-xl p-4 sm:p-8 flex flex-col justify-between gap-4"
        >
          <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-amber">
                {activeLightboxItem.categoryLabel} · {lightboxIndex + 1} / {filtered.length}
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl uppercase text-white">
                {activeLightboxItem.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setLightboxId(null)}
              aria-label="Close lightbox"
              className="w-11 h-11 bg-surface-container border border-outline-variant hover:border-accent text-white rounded-sm flex items-center justify-center"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex-1 max-w-[1280px] w-full mx-auto my-2 rounded-sm overflow-hidden border border-outline-variant bg-surface-container-lowest">
            <SafeImage
              src={activeLightboxItem.src}
              alt={activeLightboxItem.alt}
              fill
              sizes="95vw"
              className="object-contain"
              fallbackLabel={activeLightboxItem.title}
            />

            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    const prev =
                      filtered[(lightboxIndex - 1 + filtered.length) % filtered.length];
                    if (prev) setLightboxId(prev.id);
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-surface-dim/85 border border-white/20 hover:border-accent text-white rounded-sm flex items-center justify-center"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = filtered[(lightboxIndex + 1) % filtered.length];
                    if (next) setLightboxId(next.id);
                  }}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-surface-dim/85 border border-white/20 hover:border-accent text-white rounded-sm flex items-center justify-center"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          <p className="max-w-3xl mx-auto text-center font-body text-sm text-on-surface-variant">
            {activeLightboxItem.subtitle}
          </p>
        </div>
      )}
    </main>
  );
}
