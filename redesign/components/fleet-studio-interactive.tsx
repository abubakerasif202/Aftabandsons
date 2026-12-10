'use client';

import React, { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import {
  Camera,
  Box,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ShieldCheck,
  AlertTriangle,
  X,
} from 'lucide-react';
import { SafeImage } from '@/components/safe-image';
import { OPTIONAL_PRODUCTION_SLOTS } from '@/lib/assets';
import { resolveStudioPresentationState } from '@/lib/fleet-studio-state';
import {
  FLEET_HOTSPOTS,
  STUDIO_ANGLES,
  type HotspotItem,
  type StudioAngleId,
} from '@/lib/transport-data';
import { cn } from '@/lib/utils';

const FleetStudioWebGL = dynamic(() => import('@/components/fleet-studio-webgl'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex flex-col items-center justify-center bg-surface-container text-chrome font-mono text-xs uppercase tracking-widest gap-2">
      <span>Initialising Interactive 3D Viewport...</span>
    </div>
  ),
});

interface FleetStudioInteractiveProps {
  defaultPresentation?: 'photo' | 'webgl';
  defaultConfig?: 'bdouble' | 'primemover';
  externalHotspotId?: 'coupling' | 'brakes' | 'tyres' | 'restraint';
  onHotspotChange?: (id: 'coupling' | 'brakes' | 'tyres' | 'restraint') => void;
  title?: string;
  sectionKicker?: string;
}

export function FleetStudioInteractive({
  defaultPresentation = 'photo',
  defaultConfig = 'bdouble',
  externalHotspotId,
  onHotspotChange,
  title = 'Interactive Fleet Studio',
  sectionKicker = '02 · Fleet Inspection Studio',
}: FleetStudioInteractiveProps) {
  const [requestedMode, setRequestedMode] = useState<'photo' | 'webgl'>(
    defaultPresentation
  );
  const [rigConfig, setRigConfig] = useState<'bdouble' | 'primemover'>(defaultConfig);
  const [activeAngleId, setActiveAngleId] = useState<StudioAngleId>('interstate');
  const [internalHotspotId, setInternalHotspotId] = useState<
    'coupling' | 'brakes' | 'tyres' | 'restraint'
  >('coupling');
  const [zoomed, setZoomed] = useState(false);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [webglFailed, setWebglFailed] = useState(false);
  const [webglFailureReason, setWebglFailureReason] = useState<string | null>(null);

  const studioState = resolveStudioPresentationState({
    requestedMode,
    truckModelGlbUrl: OPTIONAL_PRODUCTION_SLOTS.truckModelGlb,
    webglSupported: true,
    webglFailed,
    failureReason: webglFailureReason,
  });

  const isWebGLActive =
    studioState.effectiveMode === 'glb_photorealistic' ||
    studioState.effectiveMode === 'procedural_schematic';

  const activeHotspotId = externalHotspotId ?? internalHotspotId;
  const activeHotspot: HotspotItem =
    FLEET_HOTSPOTS.find((h) => h.id === activeHotspotId) ?? FLEET_HOTSPOTS[0];
  const activeAngle =
    STUDIO_ANGLES.find((a) => a.id === activeAngleId) ?? STUDIO_ANGLES[0];

  useEffect(() => {
    if (!fullscreenOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreenOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreenOpen]);

  const handleWebGLError = useCallback((reason: string) => {
    setWebglFailed(true);
    setWebglFailureReason(reason);
  }, []);

  const handleSelectHotspot = (id: 'coupling' | 'brakes' | 'tyres' | 'restraint') => {
    setInternalHotspotId(id);
    onHotspotChange?.(id);
    const match = FLEET_HOTSPOTS.find((h) => h.id === id);
    if (match && !isWebGLActive) {
      setActiveAngleId(match.recommendedAngleId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isWebGLActive || e.pointerType !== 'mouse') return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 4.5,
      ry: (nx - 0.5) * 6.5,
      gx: nx * 100,
      gy: ny * 100,
    });
  };

  const resetStudioView = () => {
    setZoomed(false);
    setActiveAngleId('interstate');
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
    handleSelectHotspot('coupling');
  };

  const renderStage = (inModal = false) => (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container-lowest',
        inModal ? 'h-[62vh] sm:h-[74vh]' : 'aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9]'
      )}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
      data-testid={inModal ? 'fleet-studio-fullscreen-stage' : 'fleet-studio-stage'}
      data-studio-mode={studioState.effectiveMode}
    >
      {!isWebGLActive ? (
        <div
          className="relative w-full h-full transition-transform duration-500 ease-out will-change-transform"
          style={{
            transform: zoomed
              ? `scale(1.42) translate3d(${(50 - activeHotspot.pinX) * 0.45}%, ${(50 - activeHotspot.pinY) * 0.45}%, 0)`
              : `perspective(1200px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(1.02)`,
          }}
        >
          <SafeImage
            src={activeAngle.src}
            alt={activeAngle.alt}
            fill
            sizes={inModal ? '95vw' : '(max-width: 1024px) 100vw, 72vw'}
            className="object-cover"
            style={{ objectPosition: activeAngle.objectPosition }}
            fallbackLabel={activeAngle.label}
          />

          {/* Subtle Specular Studio Reflection Following Pointer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(460px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 224, 150, 0.16), transparent 60%)`,
            }}
          />

          {/* Interactive Inspection Hotspot Pins on Photo Canvas */}
          {FLEET_HOTSPOTS.map((spot, idx) => {
            const selected = spot.id === activeHotspotId;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => handleSelectHotspot(spot.id)}
                style={{ left: `${spot.pinX}%`, top: `${spot.pinY}%` }}
                aria-label={`Inspect ${spot.title}`}
                aria-pressed={selected}
                className={cn(
                  'absolute -translate-x-1/2 -translate-y-1/2 z-20 min-w-10 min-h-10 sm:min-w-0 sm:min-h-0 flex items-center justify-center gap-2 rounded-sm transition-all duration-200 focus-visible:outline-accent',
                  selected
                    ? 'bg-accent text-on-accent px-3 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.65)] scale-105'
                    : 'bg-surface-dim/92 hover:bg-primary text-white border border-white/30 px-2.5 py-1.5'
                )}
              >
                <span className="font-mono text-[11px] font-semibold tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="hidden sm:inline font-label text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap">
                  {spot.title.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <FleetStudioWebGL
          mode={rigConfig}
          activeHotspot={activeHotspotId}
          targetAzimuth={
            activeHotspot.cameraTargetAngle + activeAngle.cameraAzimuth * 0.45
          }
          modelUrl={OPTIONAL_PRODUCTION_SLOTS.truckModelGlb}
          onSelectHotspot={handleSelectHotspot}
          onWebGLError={handleWebGLError}
        />
      )}

      {/* Top Overlay Toolbar (Solid Dark Chrome — zero backdrop-blur over WebGL canvas) */}
      <div className="absolute top-3 left-3 right-3 z-30 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center gap-1 bg-surface-dim/92 border border-white/15 p-1 rounded-sm">
          <button
            type="button"
            onClick={() => setRequestedMode('photo')}
            aria-pressed={!isWebGLActive}
            className={cn(
              'inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-sm font-mono text-[11px] uppercase tracking-wider transition-colors min-h-10 sm:min-h-0',
              !isWebGLActive
                ? 'bg-primary text-on-primary'
                : 'text-chrome hover:text-white'
            )}
          >
            <Camera className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Photographic Studio</span>
          </button>
          {(studioState.hasLicensedGlb || isWebGLActive) && (
            <button
              type="button"
              onClick={() => setRequestedMode('webgl')}
              aria-pressed={isWebGLActive}
              className={cn(
                'inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-sm font-mono text-[11px] uppercase tracking-wider transition-colors min-h-10 sm:min-h-0',
                isWebGLActive
                  ? 'bg-accent text-on-accent font-semibold'
                  : 'text-chrome hover:text-white'
              )}
            >
              <Box className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{studioState.secondaryTabLabel}</span>
            </button>
          )}
        </div>

        <div className="pointer-events-auto flex items-center gap-1.5">
          {isWebGLActive && !studioState.hasLicensedGlb ? (
            <div className="inline-flex bg-surface-dim/92 border border-white/15 p-1 rounded-sm">
              <button
                type="button"
                onClick={() => setRigConfig('bdouble')}
                aria-pressed={rigConfig === 'bdouble'}
                className={cn(
                  'px-2.5 py-1.5 sm:py-1 rounded-sm font-mono text-[11px] uppercase tracking-wider transition-colors min-h-9 sm:min-h-0',
                  rigConfig === 'bdouble'
                    ? 'bg-primary text-on-primary'
                    : 'text-chrome hover:text-white'
                )}
              >
                B-Double
              </button>
              <button
                type="button"
                onClick={() => setRigConfig('primemover')}
                aria-pressed={rigConfig === 'primemover'}
                className={cn(
                  'px-2.5 py-1.5 sm:py-1 rounded-sm font-mono text-[11px] uppercase tracking-wider transition-colors min-h-9 sm:min-h-0',
                  rigConfig === 'primemover'
                    ? 'bg-primary text-on-primary'
                    : 'text-chrome hover:text-white'
                )}
              >
                Prime Mover
              </button>
            </div>
          ) : !isWebGLActive ? (
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Zoom out studio image' : 'Zoom in on hotspot'}
              className="inline-flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 bg-surface-dim/92 border border-white/15 hover:border-accent text-white rounded-sm transition-colors"
            >
              {zoomed ? (
                <ZoomOut className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ZoomIn className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          ) : null}

          <button
            type="button"
            onClick={resetStudioView}
            aria-label="Reset studio view"
            className="inline-flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 bg-surface-dim/92 border border-white/15 hover:border-accent text-white rounded-sm transition-colors"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
          </button>

          {!inModal && (
            <button
              type="button"
              onClick={() => setFullscreenOpen(true)}
              aria-label="Open fullscreen inspection mode"
              className="inline-flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 bg-surface-dim/92 border border-white/15 hover:border-accent text-white rounded-sm transition-colors"
            >
              <Maximize2 className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Bottom Stage Status Bar */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-surface-dim/95 via-surface-dim/50 to-transparent flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber block">
            {!isWebGLActive ? activeAngle.code : studioState.stageKicker}
          </span>
          <p className="font-body text-xs sm:text-sm text-white/90 max-w-xl">
            {!isWebGLActive ? activeAngle.caption : studioState.stageCaption}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="fleet-studio"
      className="py-16 sm:py-20 lg:py-28 bg-surface border-t border-outline-variant"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col gap-8 sm:gap-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-mono text-xs text-accent uppercase tracking-[0.2em]">
              {sectionKicker}
            </span>
            <h2 className="font-headline text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95] text-on-surface">
              {title}
            </h2>
            <p className="font-body text-base text-on-surface-variant leading-relaxed">
              Inspect Aftab &amp; Sons prime movers and B-double combinations across six
              high-resolution photographic studio angles covering cab presentation, running
              gear, and pre-trip inspection points.
            </p>
          </div>

          {/* Multi-Angle Selector Strip */}
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Viewing angle presets"
          >
            {STUDIO_ANGLES.map((angle) => {
              const selected = activeAngleId === angle.id;
              return (
                <button
                  key={angle.id}
                  type="button"
                  onClick={() => {
                    setActiveAngleId(angle.id);
                    setZoomed(false);
                  }}
                  aria-pressed={selected}
                  className={cn(
                    'px-3.5 py-2.5 sm:py-2 rounded-sm border font-mono text-[11px] uppercase tracking-wider transition-colors min-h-11 sm:min-h-0',
                    selected
                      ? 'bg-surface-container-high border-accent text-accent'
                      : 'bg-surface-container-low border-outline-variant text-on-surface-variant hover:text-white hover:border-outline'
                  )}
                >
                  {angle.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Honest WebGL Fallback Banner (shown only if user asked for WebGL and WebGL failed) */}
        {studioState.fallbackNotice && (
          <div
            role="status"
            className="flex flex-wrap items-center justify-between gap-3 bg-surface-container border border-amber/40 rounded-sm px-4 py-3 text-sm text-on-surface"
          >
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber shrink-0" aria-hidden="true" />
              <span className="font-body text-xs sm:text-sm">
                {studioState.fallbackNotice}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setRequestedMode('photo')}
              className="font-mono text-[11px] uppercase tracking-wider text-accent hover:text-white underline underline-offset-4"
            >
              Keep Photographic Studio
            </button>
          </div>
        )}

        {/* Studio Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Primary Viewport */}
          <div className="lg:col-span-8">{renderStage(false)}</div>

          {/* Right Hotspot Inspector Panel */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="bg-surface-container-low border border-outline-variant rounded-sm p-5 sm:p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-amber">
                  {activeHotspot.code}
                </span>
                <ShieldCheck className="w-4 h-4 text-accent" aria-hidden="true" />
              </div>

              <h3 className="font-headline text-3xl uppercase tracking-tight text-white leading-none">
                {activeHotspot.title}
              </h3>

              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                {activeHotspot.desc}
              </p>

              <div className="pt-2 border-t border-outline-variant/80 flex flex-col gap-2">
                <span className="font-mono text-[11px] uppercase tracking-widest text-chrome">
                  Select Inspection Zone
                </span>
                <div className="grid grid-cols-1 gap-2">
                  {FLEET_HOTSPOTS.map((spot) => {
                    const isSelected = spot.id === activeHotspotId;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => handleSelectHotspot(spot.id)}
                        aria-pressed={isSelected}
                        className={cn(
                          'w-full text-left px-4 py-3 min-h-11 rounded-sm border transition-colors flex items-center justify-between',
                          isSelected
                            ? 'bg-primary/15 border-accent text-white'
                            : 'bg-surface border-outline-variant text-on-surface-variant hover:border-outline hover:text-white'
                        )}
                      >
                        <span className="font-label text-xs font-semibold uppercase tracking-wider">
                          {spot.label}
                        </span>
                        <span
                          className={cn(
                            'w-2 h-2 rounded-full',
                            isSelected ? 'bg-accent' : 'bg-outline'
                          )}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {!studioState.hasLicensedGlb && (
                <div className="pt-3 border-t border-outline-variant/70 flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-chrome/80">
                    Optional Layout View
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setRequestedMode(isWebGLActive ? 'photo' : 'webgl')
                    }
                    className="font-mono text-[11px] text-on-surface-variant hover:text-accent underline underline-offset-4 transition-colors min-h-[36px]"
                  >
                    {isWebGLActive
                      ? 'Return to Photographic Studio'
                      : 'Open Technical Schematic Preview'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Inspection Lightbox */}
      {fullscreenOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen Fleet Studio Inspection"
          className="fixed inset-0 z-50 bg-surface-dim/96 p-4 sm:p-8 flex flex-col justify-between gap-4 overflow-y-auto"
        >
          <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-accent">
                Fullscreen Inspection · {activeHotspot.title}
              </span>
              <h3 className="font-headline text-2xl sm:text-3xl uppercase text-white">
                {activeAngle.label}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setFullscreenOpen(false)}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-11 bg-surface-container border border-outline-variant hover:border-accent text-white rounded-sm font-mono text-xs uppercase tracking-wider"
              aria-label="Close fullscreen inspection"
            >
              <Minimize2 className="w-4 h-4 hidden sm:inline" aria-hidden="true" />
              <X className="w-4 h-4 sm:hidden" aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>

          <div className="max-w-[1440px] w-full mx-auto flex-1 flex flex-col justify-center gap-4">
            {renderStage(true)}

            <div className="flex flex-wrap items-center justify-between gap-3 bg-surface-container-low border border-outline-variant rounded-sm px-5 py-4">
              <p className="font-body text-sm text-on-surface-variant max-w-2xl">
                <strong className="text-accent font-semibold">
                  {activeHotspot.title}:
                </strong>{' '}
                {activeHotspot.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {STUDIO_ANGLES.map((angle) => (
                  <button
                    key={`fs-${angle.id}`}
                    type="button"
                    onClick={() => setActiveAngleId(angle.id)}
                    className={cn(
                      'px-3 py-2 rounded-sm border font-mono text-[11px] uppercase tracking-wider min-h-10',
                      activeAngleId === angle.id
                        ? 'border-accent text-accent bg-surface-container'
                        : 'border-outline-variant text-chrome hover:text-white'
                    )}
                  >
                    {angle.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
