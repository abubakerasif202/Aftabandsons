/**
 * Production Media Pipeline & Local Asset Manifest — Aftab & Sons Transport
 *
 * Clearly distinguishes:
 * - authentic_company: verified company logos, portraits, and digital partner mark
 * - generated_brand_visual: brand-approved fleet, livery, and cinematic photography bundled locally
 * - licensed_external_pending: optional production motion video / 3D GLB slots kept strictly null
 *   until verified binary assets are supplied externally
 *
 * Zero unverified external URLs. Zero broken 404 references.
 */

export type AssetOrigin =
  | 'authentic_company'
  | 'generated_brand_visual'
  | 'licensed_external_pending';

export interface LocalMediaAsset {
  src: string;
  alt: string;
  origin: Exclude<AssetOrigin, 'licensed_external_pending'>;
  width: number;
  height: number;
  category: 'brand' | 'leadership' | 'fleet';
  /** Deliberate focal point for narrow mobile viewports (320px–640px) */
  mobileObjectPosition?: string;
}

export const LOCAL_ASSETS = {
  // Authentic Company Branding & Identity
  logoHorizontal: {
    src: '/assets/aistudio/logo-horizontal_0a1fa0f1.webp',
    alt: 'Aftab & Sons Transport horizontal crimson and gold emblem',
    origin: 'authentic_company',
    width: 720,
    height: 240,
    category: 'brand',
  },
  logoIcon: {
    src: '/assets/aistudio/logo-icon_a844f4e6.png',
    alt: 'Aftab & Sons Transport highway Australia icon',
    origin: 'authentic_company',
    width: 240,
    height: 132,
    category: 'brand',
  },
  favicon: {
    src: '/assets/aistudio/favicon_a844f4e6.png',
    alt: 'Aftab & Sons Transport favicon',
    origin: 'authentic_company',
    width: 240,
    height: 132,
    category: 'brand',
  },
  digitalPartnerFooter: {
    src: '/assets/aistudio/ab-digital-solutions-footer_31d5c1dc.webp',
    alt: 'AB Digital Solutions — We Build Your Online Success',
    origin: 'authentic_company',
    width: 480,
    height: 224,
    category: 'brand',
  },
  brandBoard: {
    src: '/assets/aistudio/brand-board_5802fbd0.jpg',
    alt: 'Aftab & Sons Transport official brand identity board featuring crimson, gold, black, and chrome livery',
    origin: 'generated_brand_visual',
    width: 1600,
    height: 1130,
    category: 'brand',
    mobileObjectPosition: 'center center',
  },

  // Authentic Leadership Portraits
  ownerSamar: {
    src: '/assets/aistudio/owner-1_bda4f1dd.webp',
    alt: 'Muhammad Samar Aftab of Aftab & Sons Transport',
    origin: 'authentic_company',
    width: 1000,
    height: 1200,
    category: 'leadership',
    mobileObjectPosition: 'center top',
  },
  ownerUmer: {
    src: '/assets/aistudio/owner-2_10d742bb.webp',
    alt: 'Muhammad Umer Aftab of Aftab & Sons Transport',
    origin: 'authentic_company',
    width: 1000,
    height: 1260,
    category: 'leadership',
    mobileObjectPosition: 'center top',
  },

  // Primary Brand-Matched Fleet Visuals
  fleetInterstate: {
    src: '/assets/aistudio/fleet-interstate_2c73655c.jpg',
    alt: 'Aftab & Sons Transport crimson and gold B-double prime mover cruising across an Australian highway at golden sunrise',
    origin: 'generated_brand_visual',
    width: 1472,
    height: 832,
    category: 'fleet',
    mobileObjectPosition: '68% 45%',
  },
  fleetConvoy: {
    src: '/assets/aistudio/fleet-convoy_36004b0a.jpg',
    alt: 'Three Aftab & Sons Transport B-double linehaul combinations travelling in formation along an Australian outback highway at dawn',
    origin: 'generated_brand_visual',
    width: 1472,
    height: 832,
    category: 'fleet',
    mobileObjectPosition: '74% 46%',
  },
  fleetLocal: {
    src: '/assets/aistudio/fleet-local_e2685acf.jpg',
    alt: 'Aftab & Sons Transport prime movers positioned at an Australian commercial warehouse loading bay at golden hour',
    origin: 'generated_brand_visual',
    width: 1472,
    height: 832,
    category: 'fleet',
    mobileObjectPosition: '58% 50%',
  },

  // Phase 4 Reference-Matched Cinematic Still Plates
  mobileHeroConvoy: {
    src: '/assets/cinema/mobile-hero-convoy.jpg',
    alt: 'Vertical portrait view of an Aftab & Sons Transport crimson and gold B-double prime mover rolling along a sunlit Australian highway at dawn',
    origin: 'generated_brand_visual',
    width: 768,
    height: 1376,
    category: 'fleet',
    mobileObjectPosition: 'center top',
  },
  cinemaChromeGrille: {
    src: '/assets/cinema/cinema-chrome-grille.jpg',
    alt: 'Low-angle dawn close-up of the polished chrome bullbar, LED headlights, and crimson-and-gold hood livery on an Aftab & Sons prime mover',
    origin: 'generated_brand_visual',
    width: 1376,
    height: 768,
    category: 'fleet',
    mobileObjectPosition: '58% 48%',
  },
  cinemaWheelsMotion: {
    src: '/assets/cinema/cinema-wheels-motion.jpg',
    alt: 'Asphalt-level tracking photograph of heavy multi-axle chrome alloy wheels and tyres rotating along a sunlit Australian interstate highway',
    origin: 'generated_brand_visual',
    width: 1376,
    height: 768,
    category: 'fleet',
    mobileObjectPosition: '68% 52%',
  },
  cinemaAerialConvoy: {
    src: '/assets/cinema/cinema-aerial-convoy.jpg',
    alt: 'High-altitude drone photograph of Aftab & Sons Transport crimson and gold B-double combinations gliding along a sweeping Australian highway through sunlit eucalypt hills',
    origin: 'generated_brand_visual',
    width: 1376,
    height: 768,
    category: 'fleet',
    mobileObjectPosition: '60% 58%',
  },
  cinemaWorkshopInspection: {
    src: '/assets/cinema/cinema-workshop-inspection.jpg',
    alt: 'Heavy diesel technician conducting a pre-trip mechanical inspection of air brake lines and fifth-wheel turntable coupling on an Aftab & Sons prime mover in a commercial workshop bay',
    origin: 'generated_brand_visual',
    width: 1376,
    height: 768,
    category: 'fleet',
    mobileObjectPosition: '56% 42%',
  },
  cinemaSunsetHorizon: {
    src: '/assets/cinema/cinema-sunset-horizon.jpg',
    alt: 'Aftab & Sons Transport crimson and gold B-double freight convoy travelling down an open Australian highway beneath a burnt-amber sunset horizon',
    origin: 'generated_brand_visual',
    width: 1376,
    height: 768,
    category: 'fleet',
    mobileObjectPosition: '58% 48%',
  },
} as const satisfies Record<string, LocalMediaAsset>;

export type ProductionMediaSlotKey =
  | 'heroHighwaySunriseMp4'
  | 'heroHighwaySunriseWebm'
  | 'fleetDetailCinematicMp4'
  | 'interstateAerialMp4'
  | 'fleetMaintenanceCinematicMp4'
  | 'truckModelGlb';

export interface ProductionMediaTarget {
  key: ProductionMediaSlotKey;
  kind: 'video' | 'model';
  expectedPublicPath: string;
  /** Strictly null until a verified binary file is committed to /public/assets/... */
  activeUrl: string | null;
  fallbackImage: string;
  fallbackMobileObjectPosition: string;
  origin: 'licensed_external_pending';
  notes: string;
}

export const PRODUCTION_MEDIA_TARGETS: Record<
  ProductionMediaSlotKey,
  ProductionMediaTarget
> = {
  heroHighwaySunriseMp4: {
    key: 'heroHighwaySunriseMp4',
    kind: 'video',
    expectedPublicPath: '/assets/videos/hero-highway-sunrise.mp4',
    activeUrl: null,
    fallbackImage: LOCAL_ASSETS.fleetConvoy.src,
    fallbackMobileObjectPosition: LOCAL_ASSETS.fleetConvoy.mobileObjectPosition,
    origin: 'licensed_external_pending',
    notes: 'External production H.264 1080p sunrise highway tracking footage of B-double convoy.',
  },
  heroHighwaySunriseWebm: {
    key: 'heroHighwaySunriseWebm',
    kind: 'video',
    expectedPublicPath: '/assets/videos/hero-highway-sunrise.webm',
    activeUrl: null,
    fallbackImage: LOCAL_ASSETS.fleetConvoy.src,
    fallbackMobileObjectPosition: LOCAL_ASSETS.fleetConvoy.mobileObjectPosition,
    origin: 'licensed_external_pending',
    notes: 'External production VP9/AV1 1080p progressive sunrise highway tracking footage.',
  },
  fleetDetailCinematicMp4: {
    key: 'fleetDetailCinematicMp4',
    kind: 'video',
    expectedPublicPath: '/assets/videos/fleet-detail-cinematic.mp4',
    activeUrl: null,
    fallbackImage: LOCAL_ASSETS.cinemaChromeGrille.src,
    fallbackMobileObjectPosition: LOCAL_ASSETS.cinemaChromeGrille.mobileObjectPosition,
    origin: 'licensed_external_pending',
    notes: 'External production close-up chrome grille, wheel rotation, and coupling detail video.',
  },
  interstateAerialMp4: {
    key: 'interstateAerialMp4',
    kind: 'video',
    expectedPublicPath: '/assets/videos/interstate-aerial.mp4',
    activeUrl: null,
    fallbackImage: LOCAL_ASSETS.cinemaAerialConvoy.src,
    fallbackMobileObjectPosition: LOCAL_ASSETS.cinemaAerialConvoy.mobileObjectPosition,
    origin: 'licensed_external_pending',
    notes: 'External production drone-style overhead Australian interstate highway convoy footage.',
  },
  fleetMaintenanceCinematicMp4: {
    key: 'fleetMaintenanceCinematicMp4',
    kind: 'video',
    expectedPublicPath: '/assets/videos/fleet-maintenance-cinematic.mp4',
    activeUrl: null,
    fallbackImage: LOCAL_ASSETS.cinemaWorkshopInspection.src,
    fallbackMobileObjectPosition: LOCAL_ASSETS.cinemaWorkshopInspection.mobileObjectPosition,
    origin: 'licensed_external_pending',
    notes: 'External production workshop mechanical inspection and pre-trip verification footage.',
  },
  truckModelGlb: {
    key: 'truckModelGlb',
    kind: 'model',
    expectedPublicPath: '/assets/models/aftab-bdouble-kenworth.glb',
    activeUrl: null,
    fallbackImage: LOCAL_ASSETS.fleetInterstate.src,
    fallbackMobileObjectPosition: LOCAL_ASSETS.fleetInterstate.mobileObjectPosition,
    origin: 'licensed_external_pending',
    notes: 'Commercially licensed Draco-compressed Kenworth B-double GLB with PBR materials.',
  },
};

/**
 * Convenience map mirroring active drop-in URLs (all null until verified binaries exist).
 */
export const OPTIONAL_PRODUCTION_SLOTS = {
  heroVideoMp4: PRODUCTION_MEDIA_TARGETS.heroHighwaySunriseMp4.activeUrl,
  heroVideoWebm: PRODUCTION_MEDIA_TARGETS.heroHighwaySunriseWebm.activeUrl,
  fleetDetailVideoMp4: PRODUCTION_MEDIA_TARGETS.fleetDetailCinematicMp4.activeUrl,
  interstateAerialVideoMp4: PRODUCTION_MEDIA_TARGETS.interstateAerialMp4.activeUrl,
  maintenanceVideoMp4: PRODUCTION_MEDIA_TARGETS.fleetMaintenanceCinematicMp4.activeUrl,
  truckModelGlb: PRODUCTION_MEDIA_TARGETS.truckModelGlb.activeUrl,
};

export interface ResolvedMediaSlot {
  mode: 'video' | 'model' | 'fallback_image';
  src: string;
  fallbackImage: string;
  mobileObjectPosition: string;
  isLiveProductionAsset: boolean;
}

/**
 * Safely resolves any optional production media target, falling back to
 * verified local high-resolution photography when the binary asset is absent.
 */
export function resolveMediaSlot(
  slotKey: ProductionMediaSlotKey,
  overrides?: Partial<Record<ProductionMediaSlotKey, string | null>>
): ResolvedMediaSlot {
  const target = PRODUCTION_MEDIA_TARGETS[slotKey];
  const candidate =
    overrides && slotKey in overrides ? overrides[slotKey] : target.activeUrl;

  const trimmed = typeof candidate === 'string' ? candidate.trim() : '';
  if (trimmed.length > 0 && trimmed.startsWith('/')) {
    return {
      mode: target.kind,
      src: trimmed,
      fallbackImage: target.fallbackImage,
      mobileObjectPosition: target.fallbackMobileObjectPosition,
      isLiveProductionAsset: true,
    };
  }

  return {
    mode: 'fallback_image',
    src: target.fallbackImage,
    fallbackImage: target.fallbackImage,
    mobileObjectPosition: target.fallbackMobileObjectPosition,
    isLiveProductionAsset: false,
  };
}
