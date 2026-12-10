'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { CorridorItem } from '@/lib/transport-data';

gsap.registerPlugin(ScrollTrigger);

interface AustraliaCorridorMapProps {
  selectedId: CorridorItem['id'];
  onSelect: (id: CorridorItem['id']) => void;
}

const HUBS = [
  { id: 'mel', name: 'Melbourne', cx: 356, cy: 332, corridor: 'mel-syd' as const },
  { id: 'syd', name: 'Sydney', cx: 416, cy: 274, corridor: 'mel-syd' as const },
  { id: 'bne', name: 'Brisbane', cx: 438, cy: 194, corridor: 'syd-bne' as const },
  { id: 'adl', name: 'Adelaide', cx: 292, cy: 300, corridor: 'mel-adl' as const },
];

export function AustraliaCorridorMap({
  selectedId,
  onSelect,
}: AustraliaCorridorMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [inView, setInView] = useState(false);

  // Offscreen animation suspension via IntersectionObserver
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const paths = svg.querySelectorAll<SVGPathElement>('.corridor-draw-path');
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.fromTo(
          p,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            duration: 1.3,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: svg,
              start: 'top 80%',
              once: true,
            },
          }
        );
      });
    }, svg);

    return () => ctx.revert();
  }, []);

  const isSelected = (id: CorridorItem['id']) =>
    selectedId === id || selectedId === 'regional';

  const pulseClass = inView
    ? 'animate-route pointer-events-none'
    : 'pointer-events-none opacity-75';

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-surface-container-low border border-outline-variant rounded-sm overflow-hidden p-4 sm:p-6 flex items-center justify-center"
    >
      {/* Subtle Latitude/Longitude Coordinate Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(196,204,212,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(196,204,212,0.16) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />

      <svg
        ref={svgRef}
        viewBox="0 0 540 420"
        className="relative z-10 w-full h-full max-w-[620px]"
        role="img"
        aria-label="Indicative Australian interstate freight corridors connecting Melbourne, Sydney, Brisbane, and Adelaide"
      >
        {/* Stylized Mainland Australia Silhouette */}
        <path
          d="M 102 152 L 154 112 L 218 88 L 266 72 L 306 96 L 344 74 L 386 118 L 432 162 L 456 218 L 434 282 L 392 332 L 346 352 L 306 322 L 268 308 L 218 294 L 156 308 L 104 286 L 78 232 L 82 184 Z"
          fill="#151B24"
          stroke="#354050"
          strokeWidth="2"
        />
        {/* Tasmania */}
        <path
          d="M 352 372 L 378 372 L 372 396 L 354 392 Z"
          fill="#151B24"
          stroke="#354050"
          strokeWidth="1.5"
        />

        {/* M31 Melbourne <-> Sydney */}
        <path
          d="M 356 332 Q 392 310 416 274"
          fill="none"
          stroke={isSelected('mel-syd') ? '#D4AF37' : '#49515C'}
          strokeWidth={isSelected('mel-syd') ? 3.5 : 2}
          strokeLinecap="round"
          className="corridor-draw-path cursor-pointer transition-colors duration-300"
          onClick={() => onSelect('mel-syd')}
        />
        {isSelected('mel-syd') && (
          <path
            d="M 356 332 Q 392 310 416 274"
            fill="none"
            stroke="#FFF0C2"
            strokeWidth="2"
            className={pulseClass}
          />
        )}

        {/* M1 / A15 Sydney <-> Brisbane */}
        <path
          d="M 416 274 Q 442 238 438 194"
          fill="none"
          stroke={isSelected('syd-bne') ? '#D4AF37' : '#49515C'}
          strokeWidth={isSelected('syd-bne') ? 3.5 : 2}
          strokeLinecap="round"
          className="corridor-draw-path cursor-pointer transition-colors duration-300"
          onClick={() => onSelect('syd-bne')}
        />
        {isSelected('syd-bne') && (
          <path
            d="M 416 274 Q 442 238 438 194"
            fill="none"
            stroke="#FFF0C2"
            strokeWidth="2"
            className={pulseClass}
          />
        )}

        {/* A8 Melbourne <-> Adelaide */}
        <path
          d="M 356 332 Q 320 324 292 300"
          fill="none"
          stroke={isSelected('mel-adl') ? '#D4AF37' : '#49515C'}
          strokeWidth={isSelected('mel-adl') ? 3.5 : 2}
          strokeLinecap="round"
          className="corridor-draw-path cursor-pointer transition-colors duration-300"
          onClick={() => onSelect('mel-adl')}
        />
        {isSelected('mel-adl') && (
          <path
            d="M 356 332 Q 320 324 292 300"
            fill="none"
            stroke="#FFF0C2"
            strokeWidth="2"
            className={pulseClass}
          />
        )}

        {/* Regional Custom Arcs */}
        {selectedId === 'regional' && (
          <g className="pointer-events-none">
            <path
              d="M 292 300 Q 346 250 416 274"
              fill="none"
              stroke="#C81010"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <path
              d="M 356 332 Q 372 248 438 194"
              fill="none"
              stroke="#C81010"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
          </g>
        )}

        {/* Interactive Hub Nodes */}
        {HUBS.map((hub) => {
          const active =
            selectedId === 'regional' ||
            (selectedId === 'mel-syd' && (hub.id === 'mel' || hub.id === 'syd')) ||
            (selectedId === 'syd-bne' && (hub.id === 'syd' || hub.id === 'bne')) ||
            (selectedId === 'mel-adl' && (hub.id === 'mel' || hub.id === 'adl'));

          return (
            <g
              key={hub.id}
              className="cursor-pointer"
              onClick={() => onSelect(hub.corridor)}
            >
              {active && (
                <circle
                  cx={hub.cx}
                  cy={hub.cy}
                  r="13"
                  fill="rgba(212, 175, 55, 0.22)"
                />
              )}
              <circle
                cx={hub.cx}
                cy={hub.cy}
                r={active ? 6.5 : 4.5}
                fill={active ? '#C81010' : '#525B68'}
                stroke={active ? '#F0B452' : '#BCC4CC'}
                strokeWidth="2"
              />
              <text
                x={hub.id === 'adl' ? hub.cx - 12 : hub.cx + 12}
                y={hub.cy + 4}
                textAnchor={hub.id === 'adl' ? 'end' : 'start'}
                className="font-mono text-[11px] uppercase tracking-wider fill-on-surface"
              >
                {hub.name}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">
        <span>Indicative City Connections</span>
        <span className="text-amber">Not Live GPS Telemetry</span>
      </div>
    </div>
  );
}
