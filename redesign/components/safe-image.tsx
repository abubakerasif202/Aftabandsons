'use client';

import React, { useState } from 'react';
import Image, { type ImageProps } from 'next/image';
import { cn } from '@/lib/utils';

const staticCinemaPosters = new Set([
  '/assets/cinema/cinema-aerial-convoy.jpg',
  '/assets/cinema/cinema-chrome-grille.jpg',
  '/assets/aistudio/fleet-local_e2685acf.jpg',
]);
const posterWidths = [430, 860, 1376];

interface SafeImageProps extends Omit<ImageProps, 'onError'> {
  fallbackLabel?: string;
  portraitWidths?: readonly number[];
}

export function SafeImage({
  src,
  alt,
  className,
  fallbackLabel,
  portraitWidths,
  ...props
}: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const srcKey = typeof src === 'string' ? src : '';
  const hasError = failedSrc === srcKey && srcKey.length > 0;

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex items-center justify-center bg-surface-container border border-outline-variant/60 text-chrome font-mono text-xs uppercase tracking-widest px-4 text-center',
          props.fill ? 'absolute inset-0 w-full h-full' : '',
          className
        )}
      >
        <span>{fallbackLabel || alt}</span>
      </div>
    );
  }

  if (props.fill && staticCinemaPosters.has(srcKey)) {
    const base = srcKey.slice(0, -4);
    const image = (
      // These first-party posters ship as responsive WebP files.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`${base}-860.webp`}
        srcSet={posterWidths.map((width) => `${base}-${width}.webp ${width}w`).join(', ')}
        sizes={props.sizes ?? '100vw'}
        alt={alt}
        className={cn('absolute inset-0 h-full w-full', className)}
        style={props.style}
        fetchPriority={props.priority ? 'high' : undefined}
        loading={props.priority ? 'eager' : props.loading ?? 'lazy'}
        decoding="async"
        onError={() => setFailedSrc(srcKey)}
      />
    );
    return portraitWidths ? (
      <picture>
        <source
          media="(max-width: 639px) and (orientation: portrait)"
          srcSet={portraitWidths.map((width) => `${base}-portrait-${width}.webp ${width}w`).join(', ')}
          sizes={props.sizes ?? '100vw'}
        />
        {image}
      </picture>
    ) : image;
  }

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailedSrc(srcKey)}
      {...props}
    />
  );
}
