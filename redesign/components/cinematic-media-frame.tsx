'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useCinematicVideo } from '@/hooks/use-cinematic-video';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SafeImage } from '@/components/safe-image';
import { resolveMediaSlot, type ProductionMediaSlotKey } from '@/lib/assets';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface CinematicMediaFrameProps {
  slotKey: ProductionMediaSlotKey;
  alt: string;
  caption?: string;
  kicker?: string;
  aspectClassName?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

/**
 * Full-bleed scroll-choreographed cinematic media stage.
 * Automatically mounts native <video> when a verified production slot binary is active,
 * otherwise renders high-resolution local photography with subtle GSAP scroll parallax.
 */
export function CinematicMediaFrame({
  slotKey,
  alt,
  caption,
  kicker,
  aspectClassName = 'aspect-[16/9] sm:aspect-[21/9]',
  className,
  priority = false,
  sizes = '100vw',
}: CinematicMediaFrameProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const mediaLayerRef = useRef<HTMLDivElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  const resolved = resolveMediaSlot(slotKey);
  const { videoRef, renderVideo } = useCinematicVideo(resolved.mode === 'video' && !videoFailed);

  useEffect(() => {
    const frame = frameRef.current;
    const layer = mediaLayerRef.current;
    if (!frame || !layer) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        layer,
        { scale: 1.09, yPercent: -3.5 },
        {
          scale: 1.01,
          yPercent: 3.5,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: frame,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={frameRef}
      className={cn(
        'relative w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container-lowest',
        aspectClassName,
        className
      )}
      data-media-slot={slotKey}
      data-media-mode={renderVideo ? 'video' : 'fallback_image'}
    >
      <div
        ref={mediaLayerRef}
        className="absolute -inset-[6%] will-change-transform"
      >
        {renderVideo ? (
          <video
            ref={videoRef}
            preload="none"
            muted
            loop
            playsInline
            poster={resolved.fallbackImage}
            onError={() => setVideoFailed(true)}
            className="w-full h-full object-cover object-center"
          >
            <source src={resolved.src} type="video/mp4" />
          </video>
        ) : (
          <SafeImage
            src={resolved.fallbackImage}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover"
            style={{ objectPosition: resolved.mobileObjectPosition }}
            fallbackLabel={alt}
          />
        )}
      </div>

      {(kicker || caption) && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-6 bg-gradient-to-t from-surface-dim/92 via-surface-dim/45 to-transparent flex flex-col gap-1">
          {kicker && (
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-amber">
              {kicker}
            </span>
          )}
          {caption && (
            <p className="font-body text-xs sm:text-sm text-white/95 max-w-2xl">
              {caption}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
