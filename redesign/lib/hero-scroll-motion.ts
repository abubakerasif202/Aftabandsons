export interface ConvoyStageKeyframe {
  /** Scale multiplier applied to the convoy layer */
  scale: number;
  /** Horizontal shift in percent (negative shifts the convoy right-to-left across frame) */
  xPercent: number;
  /** Vertical parallax shift in percent */
  yPercent: number;
  /** Subtle camera banking angle in degrees (0 on mobile for comfort) */
  rotation: number;
}

export interface HeroScrollMotionProfile {
  /** Extra inset bleed percentage applied around each side of the media container */
  bleedXPercent: number;
  bleedYPercent: number;
  /** GSAP ScrollTrigger scrub inertia in seconds */
  scrubDuration: number;
  /** Timeline split point between approach (phase 1) and highway sweep (phase 2) */
  midSplitRatio: number;
  /** Convoy transform keyframes across scroll progress 0 -> midSplit -> 1 */
  convoy: {
    start: ConvoyStageKeyframe;
    mid: ConvoyStageKeyframe;
    end: ConvoyStageKeyframe;
  };
  /** Counter-parallax atmospheric sunrise layer */
  sunFlare: {
    start: { xPercent: number; yPercent: number; scale: number; opacity: number };
    end: { xPercent: number; yPercent: number; scale: number; opacity: number };
  };
  /** Foreground depth separation */
  foreground: {
    headlineYPercent: number;
    headlineEndOpacity: number;
    asideYPercent: number;
    asideEndOpacity: number;
  };
}

export const HERO_SCROLL_PROFILES: Record<'desktop' | 'compact', HeroScrollMotionProfile> = {
  desktop: {
    bleedXPercent: 10,
    bleedYPercent: 8,
    scrubDuration: 1.15,
    midSplitRatio: 0.55,
    convoy: {
      start: { scale: 1.03, xPercent: 1.4, yPercent: -1.2, rotation: 0 },
      mid: { scale: 1.13, xPercent: -2.6, yPercent: 3.8, rotation: -0.4 },
      end: { scale: 1.24, xPercent: -6.2, yPercent: 9.5, rotation: 0 },
    },
    sunFlare: {
      start: { xPercent: -2, yPercent: 0, scale: 1.0, opacity: 0.92 },
      end: { xPercent: 8, yPercent: -6, scale: 1.18, opacity: 0.42 },
    },
    foreground: {
      headlineYPercent: -14,
      headlineEndOpacity: 0.14,
      asideYPercent: -22,
      asideEndOpacity: 0,
    },
  },
  compact: {
    bleedXPercent: 8,
    bleedYPercent: 7,
    scrubDuration: 0.85,
    midSplitRatio: 0.55,
    convoy: {
      start: { scale: 1.02, xPercent: 0.8, yPercent: -0.8, rotation: 0 },
      mid: { scale: 1.09, xPercent: -1.6, yPercent: 2.6, rotation: 0 },
      end: { scale: 1.16, xPercent: -3.6, yPercent: 6.2, rotation: 0 },
    },
    sunFlare: {
      start: { xPercent: 0, yPercent: 0, scale: 1.0, opacity: 0.85 },
      end: { xPercent: 4, yPercent: -3, scale: 1.1, opacity: 0.48 },
    },
    foreground: {
      headlineYPercent: -9,
      headlineEndOpacity: 0.25,
      asideYPercent: -14,
      asideEndOpacity: 0.1,
    },
  },
};

/**
 * Verifies that a convoy transform keyframe remains fully edge-sealed within
 * its viewport given the container's extra CSS inset bleed, preventing any
 * dark edge gaps during scroll shift, scale, or subtle camera bank.
 */
export function isOverscanSafe(
  keyframe: ConvoyStageKeyframe,
  bleedXPercent: number,
  bleedYPercent: number
): boolean {
  const effectiveHalfWidth = ((100 + bleedXPercent * 2) * keyframe.scale) / 2;
  const effectiveHalfHeight = ((100 + bleedYPercent * 2) * keyframe.scale) / 2;

  // Approximate rotation corner pullback on 16:9 viewport
  const rad = (Math.abs(keyframe.rotation) * Math.PI) / 180;
  const rotationMargin = Math.sin(rad) * 55;

  const shiftX = (Math.abs(keyframe.xPercent) * (100 + bleedXPercent * 2)) / 100;
  const shiftY = (Math.abs(keyframe.yPercent) * (100 + bleedYPercent * 2)) / 100;

  const horizontalMargin = effectiveHalfWidth - shiftX - rotationMargin - 50;
  const verticalMargin = effectiveHalfHeight - shiftY - rotationMargin - 50;

  return horizontalMargin >= 0 && verticalMargin >= 0;
}

function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

/**
 * Pure deterministic evaluator for convoy transform values at normalized
 * scroll progress p in [0, 1], mirroring the two-stage GSAP timeline.
 */
export function evaluateConvoyTransformAtProgress(
  profile: HeroScrollMotionProfile,
  progress: number
): ConvoyStageKeyframe {
  const clamped = Math.max(0, Math.min(1, progress));
  const { start, mid, end } = profile.convoy;
  const split = profile.midSplitRatio;

  if (clamped <= split) {
    const t = split === 0 ? 1 : clamped / split;
    return {
      scale: lerp(start.scale, mid.scale, t),
      xPercent: lerp(start.xPercent, mid.xPercent, t),
      yPercent: lerp(start.yPercent, mid.yPercent, t),
      rotation: lerp(start.rotation, mid.rotation, t),
    };
  }

  const t = split === 1 ? 1 : (clamped - split) / (1 - split);
  return {
    scale: lerp(mid.scale, end.scale, t),
    xPercent: lerp(mid.xPercent, end.xPercent, t),
    yPercent: lerp(mid.yPercent, end.yPercent, t),
    rotation: lerp(mid.rotation, end.rotation, t),
  };
}

export const RESPONSIVE_QA_VIEWPORTS = [320, 390, 430, 768, 1024, 1440, 1920] as const;

/**
 * Resolves which hero motion profile should run for a given user preference and viewport width.
 * Always disables scroll choreography when prefers-reduced-motion is enabled.
 */
export function selectHeroMotionProfile(
  prefersReducedMotion: boolean,
  viewportWidth: number
): HeroScrollMotionProfile | null {
  if (prefersReducedMotion) return null;
  return viewportWidth >= 1024
    ? HERO_SCROLL_PROFILES.desktop
    : HERO_SCROLL_PROFILES.compact;
}
