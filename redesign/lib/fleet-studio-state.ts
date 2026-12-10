/**
 * Pure presentation & fallback state resolution for the Interactive Fleet Studio.
 * Decoupled from Three.js / DOM so fallback behavior is deterministically unit-tested.
 */

export type StudioRequestedMode = 'photo' | 'webgl';

export type StudioEffectiveMode =
  | 'photo'
  | 'glb_photorealistic'
  | 'procedural_schematic'
  | 'photo_fallback';

export interface StudioStateInput {
  requestedMode: StudioRequestedMode;
  truckModelGlbUrl: string | null | undefined;
  webglSupported: boolean;
  webglFailed: boolean;
  failureReason?: string | null;
}

export interface StudioStateResolution {
  effectiveMode: StudioEffectiveMode;
  canRenderWebGL: boolean;
  hasLicensedGlb: boolean;
  secondaryTabLabel: string;
  stageKicker: string;
  stageCaption: string;
  fallbackNotice: string | null;
}

export function hasValidGlbAssetUrl(url: string | null | undefined): boolean {
  if (typeof url !== 'string') return false;
  const trimmed = url.trim();
  return trimmed.startsWith('/') && trimmed.toLowerCase().endsWith('.glb');
}

export function resolveStudioPresentationState(
  input: StudioStateInput
): StudioStateResolution {
  const hasLicensedGlb = hasValidGlbAssetUrl(input.truckModelGlbUrl);
  const canRenderWebGL = input.webglSupported && !input.webglFailed;
  const secondaryTabLabel = hasLicensedGlb ? '3D Model' : 'Technical Schematic';

  if (input.requestedMode === 'photo') {
    return {
      effectiveMode: 'photo',
      canRenderWebGL,
      hasLicensedGlb,
      secondaryTabLabel,
      stageKicker: 'Photographic Fleet Inspection Studio',
      stageCaption:
        'High-resolution multi-angle fleet photography with interactive pre-trip inspection hotspots.',
      fallbackNotice: null,
    };
  }

  if (!canRenderWebGL) {
    const reason =
      input.failureReason?.trim() ||
      (!input.webglSupported
        ? 'WebGL graphics acceleration is unavailable on this browser.'
        : 'The 3D viewport encountered a graphics context interruption.');

    return {
      effectiveMode: 'photo_fallback',
      canRenderWebGL: false,
      hasLicensedGlb,
      secondaryTabLabel,
      stageKicker: 'Photographic Studio · Safe Fallback Active',
      stageCaption:
        'Automatically switched to multi-angle fleet photography so vehicle inspection remains uninterrupted.',
      fallbackNotice: `${reason} Showing Photographic Fleet Inspection Studio instead.`,
    };
  }

  if (hasLicensedGlb) {
    return {
      effectiveMode: 'glb_photorealistic',
      canRenderWebGL: true,
      hasLicensedGlb: true,
      secondaryTabLabel,
      stageKicker: 'Interactive 3D Fleet Model · Drag to Orbit',
      stageCaption:
        'Physically based GLB prime mover and B-double inspection model with studio reflections.',
      fallbackNotice: null,
    };
  }

  return {
    effectiveMode: 'procedural_schematic',
    canRenderWebGL: true,
    hasLicensedGlb: false,
    secondaryTabLabel,
    stageKicker: 'Technical Schematic Preview (Non-Photorealistic) · Drag to Orbit',
    stageCaption:
      'Architectural chassis layout schematic only. Photographic Studio remains our flagship view until a commercially licensed Kenworth B-double GLB is supplied.',
    fallbackNotice: null,
  };
}
