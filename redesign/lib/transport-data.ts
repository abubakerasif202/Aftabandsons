import { LOCAL_ASSETS } from '@/lib/assets';

export const COMPANY_INFO = {
  name: 'Aftab & Sons Transport',
  shortName: 'Aftab & Sons',
  tagline: 'Built For The Road. Driven By Trust.',
  subline: 'Australia Keeps Moving',
  phoneDisplay: '+61 448 747 518',
  phoneHref: 'tel:+61448747518',
  whatsappHref: 'https://wa.me/61448747518',
  email: 'admin@aftabandsons.com.au',
  emailHref: 'mailto:admin@aftabandsons.com.au',
} as const;

export const MEDIA = {
  logoHorizontal: LOCAL_ASSETS.logoHorizontal.src,
  logoIcon: LOCAL_ASSETS.logoIcon.src,
  favicon: LOCAL_ASSETS.favicon.src,
  digitalPartnerFooter: LOCAL_ASSETS.digitalPartnerFooter.src,
  brandBoard: LOCAL_ASSETS.brandBoard.src,
  ownerSamar: LOCAL_ASSETS.ownerSamar.src,
  ownerUmer: LOCAL_ASSETS.ownerUmer.src,
  fleetInterstate: LOCAL_ASSETS.fleetInterstate.src,
  fleetConvoy: LOCAL_ASSETS.fleetConvoy.src,
  fleetLocal: LOCAL_ASSETS.fleetLocal.src,
  mobileHeroConvoy: LOCAL_ASSETS.mobileHeroConvoy.src,
  cinemaChromeGrille: LOCAL_ASSETS.cinemaChromeGrille.src,
  cinemaWheelsMotion: LOCAL_ASSETS.cinemaWheelsMotion.src,
  cinemaAerialConvoy: LOCAL_ASSETS.cinemaAerialConvoy.src,
  cinemaWorkshopInspection: LOCAL_ASSETS.cinemaWorkshopInspection.src,
  cinemaSunsetHorizon: LOCAL_ASSETS.cinemaSunsetHorizon.src,
} as const;

export interface NavItem {
  href: string;
  label: string;
  group: 'primary' | 'operations' | 'company';
  description: string;
}

export const SITE_NAVIGATION: NavItem[] = [
  { href: '/', label: 'Home', group: 'primary', description: 'Flagship showcase' },
  { href: '/services', label: 'Services', group: 'primary', description: 'Commercial freight divisions' },
  { href: '/fleet', label: 'Fleet', group: 'primary', description: 'Prime movers & B-double studio' },
  { href: '/interstate-transport', label: 'Interstate', group: 'primary', description: 'National highway corridors' },
  { href: '/maintenance', label: 'Maintenance', group: 'operations', description: '7-point mechanical discipline' },
  { href: '/safety', label: 'Safety', group: 'operations', description: 'Road safety & pre-trip standards' },
  { href: '/gallery', label: 'Gallery', group: 'company', description: 'Fleet & brand archive' },
  { href: '/about', label: 'About', group: 'company', description: 'Family leadership & values' },
  { href: '/contact', label: 'Contact', group: 'company', description: 'Direct dispatch desk' },
  { href: '/request-quote', label: 'Request Quote', group: 'company', description: 'Commercial freight enquiry' },
];

export interface HotspotItem {
  id: 'coupling' | 'brakes' | 'tyres' | 'restraint';
  code: string;
  label: string;
  title: string;
  desc: string;
  cameraTargetAngle: number;
  /** Percentage coordinates for studio photographic overlay pins */
  pinX: number;
  pinY: number;
  /** Recommended studio photo angle id */
  recommendedAngleId: StudioAngleId;
}

export type StudioAngleId =
  | 'interstate'
  | 'chrome'
  | 'wheels'
  | 'workshop'
  | 'aerial'
  | 'depot';

export interface StudioAnglePreset {
  id: StudioAngleId;
  code: string;
  label: string;
  caption: string;
  src: string;
  alt: string;
  objectPosition: string;
  cameraAzimuth: number;
  cameraElevation: number;
}

export const STUDIO_ANGLES: StudioAnglePreset[] = [
  {
    id: 'interstate',
    code: 'Angle 01 · Hero 3/4',
    label: 'B-Double Linehaul',
    caption: 'Crimson and highway-gold B-double linehaul combination cruising Australian sunrise corridors.',
    src: MEDIA.fleetInterstate,
    alt: LOCAL_ASSETS.fleetInterstate.alt,
    objectPosition: 'center center',
    cameraAzimuth: 0.42,
    cameraElevation: 0.24,
  },
  {
    id: 'chrome',
    code: 'Angle 02 · Front Detail',
    label: 'Chrome & Cab',
    caption: 'Polished heavy bullbar, LED headlights, and crimson-gold hood livery prepared for dawn departure.',
    src: MEDIA.cinemaChromeGrille,
    alt: LOCAL_ASSETS.cinemaChromeGrille.alt,
    objectPosition: '56% 48%',
    cameraAzimuth: -0.58,
    cameraElevation: 0.2,
  },
  {
    id: 'wheels',
    code: 'Angle 03 · Running Gear',
    label: 'Axles & Tyres',
    caption: 'Multi-axle alloy wheels, stainless tanks, and commercial tyres verified for sustained highway loads.',
    src: MEDIA.cinemaWheelsMotion,
    alt: LOCAL_ASSETS.cinemaWheelsMotion.alt,
    objectPosition: '62% 52%',
    cameraAzimuth: 1.05,
    cameraElevation: 0.18,
  },
  {
    id: 'workshop',
    code: 'Angle 04 · Pre-Trip Bay',
    label: 'Coupling & Air Lines',
    caption: 'Direct workshop verification of fifth-wheel turntable lock, suzi coils, and air brake integrity.',
    src: MEDIA.cinemaWorkshopInspection,
    alt: LOCAL_ASSETS.cinemaWorkshopInspection.alt,
    objectPosition: '54% 46%',
    cameraAzimuth: -1.15,
    cameraElevation: 0.28,
  },
  {
    id: 'aerial',
    code: 'Angle 05 · Corridor Aerial',
    label: 'Aerial Convoy',
    caption: 'Spaced B-double convoy stability across sweeping interstate highway corridors.',
    src: MEDIA.cinemaAerialConvoy,
    alt: LOCAL_ASSETS.cinemaAerialConvoy.alt,
    objectPosition: '58% 58%',
    cameraAzimuth: 0.88,
    cameraElevation: 0.44,
  },
  {
    id: 'depot',
    code: 'Angle 06 · Dock Staging',
    label: 'Warehouse Bay',
    caption: 'Commercial warehouse and distribution terminal turnaround for metro and regional freight.',
    src: MEDIA.fleetLocal,
    alt: LOCAL_ASSETS.fleetLocal.alt,
    objectPosition: 'center center',
    cameraAzimuth: 1.35,
    cameraElevation: 0.26,
  },
];

export const FLEET_HOTSPOTS: HotspotItem[] = [
  {
    id: 'coupling',
    code: 'Inspection 01',
    label: '01 Coupling & Turntable',
    title: 'Coupling & Turntable',
    desc: 'The heavy-duty fifth-wheel connection that carries and pivots the trailer on the prime mover—verified on every pre-trip inspection before highway departure.',
    cameraTargetAngle: 0.45,
    pinX: 46,
    pinY: 66,
    recommendedAngleId: 'workshop',
  },
  {
    id: 'brakes',
    code: 'Inspection 02',
    label: '02 Air Brakes',
    title: 'Air Brakes & Lines',
    desc: 'Air lines and chambers that operate the brakes across the combination, inspected for pressure integrity and response across all axles.',
    cameraTargetAngle: -0.65,
    pinX: 59,
    pinY: 54,
    recommendedAngleId: 'workshop',
  },
  {
    id: 'tyres',
    code: 'Inspection 03',
    label: '03 Tyres & Axles',
    title: 'Tyres & Axle Alignment',
    desc: 'The contact between the vehicle and the road; tread depth, sidewall condition, and wheel nut torque are checked for demanding Australian highway distances.',
    cameraTargetAngle: 1.1,
    pinX: 74,
    pinY: 64,
    recommendedAngleId: 'wheels',
  },
  {
    id: 'restraint',
    code: 'Inspection 04',
    label: '04 Load Restraint',
    title: 'Load Restraint Systems',
    desc: 'Heavy-duty straps, curtains, and tensioners that hold commercial freight securely in place throughout interstate transit.',
    cameraTargetAngle: -1.35,
    pinX: 43,
    pinY: 48,
    recommendedAngleId: 'interstate',
  },
];

export interface MaintenanceDiscipline {
  id: string;
  label: string;
  title: string;
  desc: string;
  hotspotId: 'coupling' | 'brakes' | 'tyres' | 'restraint';
  modeHint?: 'bdouble' | 'primemover';
  cameraTargetAngle: number;
  image: string;
}

export const MAINTENANCE_DISCIPLINES: MaintenanceDiscipline[] = [
  {
    id: 'coupling',
    label: '01. Coupling and turntable',
    title: 'Coupling & Turntable',
    desc: 'The connection that carries and pivots the trailer on the prime mover—inspected for kingpin lock security and fifth-wheel grease integrity.',
    hotspotId: 'coupling',
    cameraTargetAngle: 0.45,
    image: MEDIA.cinemaWorkshopInspection,
  },
  {
    id: 'brakes',
    label: '02. Air brakes',
    title: 'Air Brakes',
    desc: 'Air lines and chambers that operate the brakes across the combination, tested for pressure build-up and responsive stopping power.',
    hotspotId: 'brakes',
    cameraTargetAngle: -0.65,
    image: MEDIA.cinemaWorkshopInspection,
  },
  {
    id: 'tyres',
    label: '03. Tyres',
    title: 'Tyres & Wheel Assemblies',
    desc: 'The contact between the vehicle and the road; tread depth, sidewall condition, and wheel nut torque are verified before every run.',
    hotspotId: 'tyres',
    cameraTargetAngle: 1.1,
    image: MEDIA.cinemaWheelsMotion,
  },
  {
    id: 'trailers',
    label: '04. Trailer configurations',
    title: 'Trailer Configurations',
    desc: 'Single trailer and B-double combinations matched cleanly to commercial freight volumes, dock heights, and interstate corridor rules.',
    hotspotId: 'coupling',
    modeHint: 'bdouble',
    cameraTargetAngle: 0.15,
    image: MEDIA.fleetInterstate,
  },
  {
    id: 'restraint',
    label: '05. Load restraint',
    title: 'Load Restraint',
    desc: 'Straps, curtains, and tensioners that hold freight securely in place across highway braking, grades, and crosswinds.',
    hotspotId: 'restraint',
    cameraTargetAngle: -1.35,
    image: MEDIA.fleetLocal,
  },
  {
    id: 'maintenance',
    label: '06. Maintenance',
    title: 'Chassis & Running Gear Maintenance',
    desc: 'Scheduled mechanical upkeep of the prime mover chassis, suspension airbags, driveline, and running gear for high-kilometre reliability.',
    hotspotId: 'brakes',
    cameraTargetAngle: 2.35,
    image: MEDIA.cinemaChromeGrille,
  },
  {
    id: 'discipline',
    label: '07. Highway transit discipline',
    title: 'Highway Transit Discipline',
    desc: 'Planned corridors, structured driver rest stops, and direct dispatch communication on long-distance Australian runs.',
    hotspotId: 'tyres',
    cameraTargetAngle: -0.25,
    image: MEDIA.cinemaSunsetHorizon,
  },
];

export interface CorridorItem {
  id: 'mel-syd' | 'syd-bne' | 'mel-adl' | 'regional';
  code: string;
  routeLabel: string;
  readout: string;
  summary: string;
  shortDesc: string;
  originHub: string;
  destinationHub: string;
}

export const INTERSTATE_CORRIDORS: CorridorItem[] = [
  {
    id: 'mel-syd',
    code: 'M31 Hume Corridor',
    routeLabel: 'Melbourne ↔ Sydney',
    readout: 'Selected Corridor: Melbourne ↔ Sydney (M31)',
    summary:
      'Scheduled commercial linehaul linking Victoria and New South Wales distribution hubs along the Hume Highway. Lines are indicative connections between cities, not road paths and not live GPS vehicle locations.',
    shortDesc: 'Scheduled commercial linehaul linking Victoria and New South Wales hubs.',
    originHub: 'Melbourne (VIC)',
    destinationHub: 'Sydney (NSW)',
  },
  {
    id: 'syd-bne',
    code: 'M1 / A15 Pacific & New England',
    routeLabel: 'Sydney ↔ Brisbane',
    readout: 'Selected Corridor: Sydney ↔ Brisbane (M1 / A15)',
    summary:
      'Heavy freight connections linking New South Wales logistics facilities with Queensland commercial markets. Lines are indicative connections between cities, not road paths and not live GPS vehicle locations.',
    shortDesc: 'Heavy freight connections linking NSW logistics facilities with Queensland.',
    originHub: 'Sydney (NSW)',
    destinationHub: 'Brisbane (QLD)',
  },
  {
    id: 'mel-adl',
    code: 'A8 Western Highway',
    routeLabel: 'Melbourne ↔ Adelaide',
    readout: 'Selected Corridor: Melbourne ↔ Adelaide (A8)',
    summary:
      'Direct road transport connecting Melbourne commercial terminals with South Australia freight yards. Lines are indicative connections between cities, not road paths and not live GPS vehicle locations.',
    shortDesc: 'Direct road transport connecting Melbourne terminals with South Australia.',
    originHub: 'Melbourne (VIC)',
    destinationHub: 'Adelaide (SA)',
  },
  {
    id: 'regional',
    code: 'Point-to-Point Network',
    routeLabel: 'Regional & Custom Routes',
    readout: 'Selected Corridor: Regional & Custom Routes',
    summary:
      'Flexible commercial transport solutions tailored to specific Australian regional routes and project freight demands. Lines are indicative connections between cities, not road paths and not live GPS vehicle locations.',
    shortDesc: 'Flexible commercial solutions tailored to specific regional freight routes.',
    originHub: 'Metro Terminals',
    destinationHub: 'Regional Hubs',
  },
];

export interface ServiceItem {
  id: string;
  slug: string;
  index: string;
  kicker: string;
  title: string;
  description: string;
  scope: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  quoteValue: 'truck' | 'bdouble' | 'local' | 'interstate';
}

export const TRANSPORT_SERVICES: ServiceItem[] = [
  {
    id: 'truck-transport',
    slug: 'truck-transport',
    index: '01',
    kicker: 'Prime Mover Operations',
    title: 'Truck Transport',
    description:
      'Prime-mover transport for commercial freight from pickup through delivery, operated with direct fleet communication and disciplined route scheduling.',
    scope: 'Commercial palletised freight · Dedicated prime mover · Direct driver contact',
    image: MEDIA.cinemaChromeGrille,
    imageAlt: LOCAL_ASSETS.cinemaChromeGrille.alt,
    ctaLabel: 'Enquire about Truck Transport',
    quoteValue: 'truck',
  },
  {
    id: 'b-double',
    slug: 'b-double-freight',
    index: '02',
    kicker: 'High-Volume Linehaul',
    title: 'B-Double Freight',
    description:
      'Heavy-duty B-double combinations for high-volume freight and Australian linehaul work, engineered for maximum stability across long-distance highway corridors.',
    scope: 'Dual-trailer B-double linehaul · Heavy commercial payloads · Scheduled corridors',
    image: MEDIA.fleetInterstate,
    imageAlt: LOCAL_ASSETS.fleetInterstate.alt,
    ctaLabel: 'Enquire about B-Double Freight',
    quoteValue: 'bdouble',
  },
  {
    id: 'local-deliveries',
    slug: 'local-deliveries',
    index: '03',
    kicker: 'Metro & Regional',
    title: 'Local Deliveries',
    description:
      'Local delivery transport for businesses moving commercial freight between warehouses, distribution terminals, and trade yards.',
    scope: 'Warehouse-to-warehouse · Trade yards · Commercial loading bays',
    image: MEDIA.fleetLocal,
    imageAlt: LOCAL_ASSETS.fleetLocal.alt,
    ctaLabel: 'Enquire about Local Deliveries',
    quoteValue: 'local',
  },
  {
    id: 'interstate-freight',
    slug: 'interstate-freight',
    index: '04',
    kicker: 'National Corridors',
    title: 'Interstate Freight',
    description:
      'Long-haul interstate transport for business freight across Australian roads, linking Melbourne, Sydney, Brisbane, and Adelaide hubs.',
    scope: 'Hume, Pacific & Western corridors · Scheduled departures · Direct dispatch',
    image: MEDIA.cinemaAerialConvoy,
    imageAlt: LOCAL_ASSETS.cinemaAerialConvoy.alt,
    ctaLabel: 'Enquire about Interstate Freight',
    quoteValue: 'interstate',
  },
];

export const HORIZONTAL_SHOWCASE_FRAMES = [
  {
    id: 'frame-01',
    index: '01 / 05',
    kicker: 'Scene 02 · Chrome & Steel',
    title: 'Engineered Front Presence',
    caption: 'Polished chrome bullbars, LED highway optics, and crimson-gold livery built for dawn departures.',
    image: MEDIA.cinemaChromeGrille,
    alt: LOCAL_ASSETS.cinemaChromeGrille.alt,
    href: '/fleet',
    cta: 'Explore Fleet Showroom',
  },
  {
    id: 'frame-02',
    index: '02 / 05',
    kicker: 'Scene 03 · Highway Motion',
    title: 'Rolling Across Australia',
    caption: 'Multi-axle alloy wheels, balanced load geometry, and sustained momentum along national freight routes.',
    image: MEDIA.cinemaWheelsMotion,
    alt: LOCAL_ASSETS.cinemaWheelsMotion.alt,
    href: '/safety',
    cta: 'Review Safety Standards',
  },
  {
    id: 'frame-03',
    index: '03 / 05',
    kicker: 'Scene 04 · Overhead Corridor',
    title: 'Interstate Convoy Discipline',
    caption: 'Coordinated B-double formations linking Melbourne, Sydney, Brisbane, and Adelaide hubs on schedule.',
    image: MEDIA.cinemaAerialConvoy,
    alt: LOCAL_ASSETS.cinemaAerialConvoy.alt,
    href: '/interstate-transport',
    cta: 'View Interstate Corridors',
  },
  {
    id: 'frame-04',
    index: '04 / 05',
    kicker: 'Scene 05 · Commercial Loading',
    title: 'Precision Dock Turnarounds',
    caption: 'Clean warehouse-to-warehouse staging and distribution dock arrivals for metro and regional loads.',
    image: MEDIA.fleetLocal,
    alt: LOCAL_ASSETS.fleetLocal.alt,
    href: '/services',
    cta: 'Explore Freight Divisions',
  },
  {
    id: 'frame-05',
    index: '05 / 05',
    kicker: 'Scene 06 · Workshop Standards',
    title: 'Verified Before Departure',
    caption: 'Hands-on pre-trip verification of fifth-wheel coupling, air lines, and mechanical systems in the bay.',
    image: MEDIA.cinemaWorkshopInspection,
    alt: LOCAL_ASSETS.cinemaWorkshopInspection.alt,
    href: '/maintenance',
    cta: 'Inspect 7-Point Maintenance',
  },
] as const;

export const OPERATIONAL_STAGES = [
  {
    stage: 'Stage 01',
    title: 'Customer Enquiry',
    desc: 'Submit pickup, delivery, and load requirements directly to fleet operations.',
  },
  {
    stage: 'Stage 02',
    title: 'Transport Planning',
    desc: 'Vehicle configuration, corridor scheduling, and pre-trip checks confirmed.',
  },
  {
    stage: 'Stage 03',
    title: 'Collection',
    desc: 'Disciplined dock arrival, load restraint tensioning, and departure verification.',
  },
  {
    stage: 'Stage 04',
    title: 'Transportation',
    desc: 'Point-to-point highway linehaul with structured rest stops and direct driver updates.',
  },
  {
    stage: 'Stage 05',
    title: 'Delivery',
    desc: 'Punctual commercial terminal unloading and direct confirmation to your team.',
  },
];

export const SAFETY_PILLARS = [
  {
    code: 'Standards 01',
    title: 'Road Safety First',
    desc: 'Strict highway discipline, comprehensive pre-trip vehicle checks, and driver rest management across all Australian routes.',
  },
  {
    code: 'Standards 02',
    title: 'Direct Line Dispatch',
    desc: 'Direct communication with fleet operations and drivers for straightforward freight updates without middlemen.',
  },
  {
    code: 'Standards 03',
    title: 'Punctual Transit',
    desc: 'Disciplined transit planning, route management, and point-to-point Australian highway operations.',
  },
  {
    code: 'Standards 04',
    title: 'Modern Fleet Setups',
    desc: 'Heavy-duty prime movers and B-double combinations maintained for dependable long-distance commercial freight transport.',
  },
];

export const LEADERSHIP_TEAM = [
  {
    name: 'Muhammad Samar Aftab',
    company: 'Aftab & Sons Transport',
    image: MEDIA.ownerSamar,
    alt: LOCAL_ASSETS.ownerSamar.alt,
  },
  {
    name: 'Muhammad Umer Aftab',
    company: 'Aftab & Sons Transport',
    image: MEDIA.ownerUmer,
    alt: LOCAL_ASSETS.ownerUmer.alt,
  },
];

export type GalleryCategory = 'all' | 'linehaul' | 'depot' | 'brand' | 'leadership';

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  src: string;
  alt: string;
  aspect: 'wide' | 'portrait' | 'standard';
  objectPosition?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-outback-convoy',
    title: 'Dawn Highway Convoy',
    subtitle: 'Three crimson and gold B-double combinations travelling in coordinated Australian highway formation.',
    category: 'linehaul',
    categoryLabel: 'Linehaul',
    src: MEDIA.fleetConvoy,
    alt: LOCAL_ASSETS.fleetConvoy.alt,
    aspect: 'wide',
  },
  {
    id: 'gal-chrome-grille',
    title: 'Chrome Grille & Front Livery',
    subtitle: 'Low-angle golden-hour study of polished steel bullbar, LED headlights, and Aftab & Sons cab striping.',
    category: 'linehaul',
    categoryLabel: 'Linehaul',
    src: MEDIA.cinemaChromeGrille,
    alt: LOCAL_ASSETS.cinemaChromeGrille.alt,
    aspect: 'standard',
  },
  {
    id: 'gal-wheels-motion',
    title: 'Highway Axle Momentum',
    subtitle: 'Asphalt-level tracking shot of multi-axle chrome alloy wheels rolling along an interstate freight corridor.',
    category: 'linehaul',
    categoryLabel: 'Linehaul',
    src: MEDIA.cinemaWheelsMotion,
    alt: LOCAL_ASSETS.cinemaWheelsMotion.alt,
    aspect: 'standard',
  },
  {
    id: 'gal-aerial-convoy',
    title: 'Interstate Aerial Corridor',
    subtitle: 'High-altitude drone view of B-double combinations winding through sunlit Australian eucalypt ranges.',
    category: 'linehaul',
    categoryLabel: 'Linehaul',
    src: MEDIA.cinemaAerialConvoy,
    alt: LOCAL_ASSETS.cinemaAerialConvoy.alt,
    aspect: 'wide',
  },
  {
    id: 'gal-interstate-sunrise',
    title: 'Interstate B-Double Sunrise',
    subtitle: 'Primary linehaul combination moving across Australian highway corridors at dawn.',
    category: 'linehaul',
    categoryLabel: 'Linehaul',
    src: MEDIA.fleetInterstate,
    alt: LOCAL_ASSETS.fleetInterstate.alt,
    aspect: 'standard',
  },
  {
    id: 'gal-workshop-bay',
    title: 'Pre-Trip Mechanical Inspection',
    subtitle: 'Fifth-wheel turntable coupling and air brake line verification inside the maintenance bay.',
    category: 'depot',
    categoryLabel: 'Depot & Workshop',
    src: MEDIA.cinemaWorkshopInspection,
    alt: LOCAL_ASSETS.cinemaWorkshopInspection.alt,
    aspect: 'wide',
  },
  {
    id: 'gal-depot-bays',
    title: 'Commercial Warehouse Staging',
    subtitle: 'Prime movers positioned at distribution docks for metro and regional freight collections.',
    category: 'depot',
    categoryLabel: 'Depot & Workshop',
    src: MEDIA.fleetLocal,
    alt: LOCAL_ASSETS.fleetLocal.alt,
    aspect: 'standard',
  },
  {
    id: 'gal-sunset-horizon',
    title: 'Sunset Outback Linehaul',
    subtitle: 'Aftab & Sons freight convoy rolling toward a burnt-amber Australian horizon at dusk.',
    category: 'linehaul',
    categoryLabel: 'Linehaul',
    src: MEDIA.cinemaSunsetHorizon,
    alt: LOCAL_ASSETS.cinemaSunsetHorizon.alt,
    aspect: 'wide',
  },
  {
    id: 'gal-brand-board',
    title: 'Fleet Livery & Brand System',
    subtitle: 'Official Aftab & Sons Transport palette, emblem, and vehicle branding specification.',
    category: 'brand',
    categoryLabel: 'Brand & Livery',
    src: MEDIA.brandBoard,
    alt: LOCAL_ASSETS.brandBoard.alt,
    aspect: 'standard',
  },
  {
    id: 'gal-samar',
    title: 'Muhammad Samar Aftab',
    subtitle: 'Aftab & Sons Transport',
    category: 'leadership',
    categoryLabel: 'Leadership',
    src: MEDIA.ownerSamar,
    alt: LOCAL_ASSETS.ownerSamar.alt,
    aspect: 'portrait',
    objectPosition: 'top',
  },
  {
    id: 'gal-umer',
    title: 'Muhammad Umer Aftab',
    subtitle: 'Aftab & Sons Transport',
    category: 'leadership',
    categoryLabel: 'Leadership',
    src: MEDIA.ownerUmer,
    alt: LOCAL_ASSETS.ownerUmer.alt,
    aspect: 'portrait',
    objectPosition: 'top',
  },
];
