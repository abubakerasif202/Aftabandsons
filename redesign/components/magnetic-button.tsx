'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface MagneticBaseProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  ariaLabel?: string;
}

type MagneticButtonProps =
  | (MagneticBaseProps & {
      href: string;
      onClick?: () => void;
      external?: boolean;
      type?: never;
      disabled?: never;
    })
  | (MagneticBaseProps & {
      href?: undefined;
      onClick?: () => void;
      external?: never;
      type?: 'button' | 'submit' | 'reset';
      disabled?: boolean;
    });

export function MagneticButton(props: MagneticButtonProps) {
  const { children, className, strength = 0.22, ariaLabel } = props;
  const elRef = useRef<HTMLElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = elRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handlePointerLeave = () => {
    const el = elRef.current;
    if (!el) return;
    el.style.transform = 'translate3d(0px, 0px, 0)';
  };

  const sharedClasses = cn(
    'group relative inline-flex items-center justify-center overflow-hidden transition-transform duration-300 ease-out will-change-transform',
    className
  );

  if (props.href) {
    if (props.external) {
      return (
        <a
          ref={(node) => {
            elRef.current = node;
          }}
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          onClick={props.onClick}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className={sharedClasses}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          />
          {children}
        </a>
      );
    }

    return (
      <Link
        ref={(node) => {
          elRef.current = node;
        }}
        href={props.href}
        aria-label={ariaLabel}
        onClick={props.onClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={sharedClasses}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={(node) => {
        elRef.current = node;
      }}
      type={props.type ?? 'button'}
      disabled={props.disabled}
      aria-label={ariaLabel}
      onClick={props.onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={sharedClasses}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      {children}
    </button>
  );
}
