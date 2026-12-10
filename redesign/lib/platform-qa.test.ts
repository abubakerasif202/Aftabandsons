import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  LOCAL_ASSETS,
  PRODUCTION_MEDIA_TARGETS,
  resolveMediaSlot,
  type ProductionMediaSlotKey,
} from './assets';
import {
  parseStoredConsent,
  shouldLoadGoogleAnalytics,
  validateGaMeasurementId,
} from './analytics-consent';
import { resolveStudioPresentationState } from './fleet-studio-state';
import {
  HERO_SCROLL_PROFILES,
  RESPONSIVE_QA_VIEWPORTS,
  selectHeroMotionProfile,
} from './hero-scroll-motion';
import {
  CANONICAL_ROUTES,
  LEGACY_ROUTE_CANONICAL_MAP,
  buildCanonicalUrl,
  buildOrganizationJsonLd,
  buildPageMetadata,
  isProductionIndexingAllowed,
} from './seo';
import { COMPANY_INFO, SITE_NAVIGATION } from './transport-data';

test('hero scroll choreography disables cleanly under prefers-reduced-motion', () => {
  assert.equal(selectHeroMotionProfile(true, 1440), null);
  assert.equal(selectHeroMotionProfile(true, 390), null);
  assert.equal(selectHeroMotionProfile(false, 1440), HERO_SCROLL_PROFILES.desktop);
  assert.equal(selectHeroMotionProfile(false, 768), HERO_SCROLL_PROFILES.compact);
  assert.equal(selectHeroMotionProfile(false, 320), HERO_SCROLL_PROFILES.compact);
});

test('responsive QA viewport matrix covers mobile 320px through 1920px desktop including 430px', () => {
  assert.deepEqual([...RESPONSIVE_QA_VIEWPORTS], [320, 390, 430, 768, 1024, 1440, 1920]);
});

test('all LOCAL_ASSETS (including Phase 4 cinema plates) exist on disk under public/ and have explicit provenance', () => {
  const publicDir = path.join(process.cwd(), 'public');
  const entries = Object.entries(LOCAL_ASSETS);
  assert.ok(entries.length >= 16, 'Expected at least 16 verified local assets including cinema stills');

  for (const [key, asset] of entries) {
    assert.ok(
      asset.origin === 'authentic_company' || asset.origin === 'generated_brand_visual',
      `${key} must declare explicit origin`
    );
    assert.ok(asset.src.startsWith('/assets/'), `${key} must be local under /assets/`);
    const diskPath = path.join(publicDir, asset.src.replace(/^\//, ''));
    assert.equal(fs.existsSync(diskPath), true, `Missing local asset on disk: ${asset.src}`);
  }
});

test('missing production video/model slots default to verified local fallbacks with zero broken references', () => {
  const keys = Object.keys(PRODUCTION_MEDIA_TARGETS) as ProductionMediaSlotKey[];
  assert.equal(keys.length, 6);

  for (const key of keys) {
    const target = PRODUCTION_MEDIA_TARGETS[key];
    assert.equal(target.activeUrl, null, `${key} must remain null until verified binary exists`);

    const resolved = resolveMediaSlot(key);
    assert.equal(resolved.mode, 'fallback_image');
    assert.equal(resolved.isLiveProductionAsset, false);
    assert.ok(
      resolved.src.startsWith('/assets/aistudio/') || resolved.src.startsWith('/assets/cinema/'),
      `Fallback for ${key} must point to verified local assets`
    );
  }

  const activeVideo = resolveMediaSlot('heroHighwaySunriseMp4', {
    heroHighwaySunriseMp4: '/assets/videos/hero-highway-sunrise.mp4',
  });
  assert.equal(activeVideo.mode, 'video');
  assert.equal(activeVideo.isLiveProductionAsset, true);
});

test('Fleet Studio defaults to Photographic mode, demotes procedural schematic honestly, and degrades safely on WebGL failure', () => {
  const photo = resolveStudioPresentationState({
    requestedMode: 'photo',
    truckModelGlbUrl: null,
    webglSupported: true,
    webglFailed: false,
  });
  assert.equal(photo.effectiveMode, 'photo');
  assert.equal(photo.secondaryTabLabel, 'Technical Schematic');
  assert.equal(photo.fallbackNotice, null);

  const schematic = resolveStudioPresentationState({
    requestedMode: 'webgl',
    truckModelGlbUrl: null,
    webglSupported: true,
    webglFailed: false,
  });
  assert.equal(schematic.effectiveMode, 'procedural_schematic');
  assert.match(schematic.stageKicker, /Non-Photorealistic/i);

  const glb = resolveStudioPresentationState({
    requestedMode: 'webgl',
    truckModelGlbUrl: '/assets/models/aftab-bdouble-kenworth.glb',
    webglSupported: true,
    webglFailed: false,
  });
  assert.equal(glb.effectiveMode, 'glb_photorealistic');
  assert.equal(glb.secondaryTabLabel, '3D Model');

  const failed = resolveStudioPresentationState({
    requestedMode: 'webgl',
    truckModelGlbUrl: null,
    webglSupported: true,
    webglFailed: true,
    failureReason: 'WebGL context lost',
  });
  assert.equal(failed.effectiveMode, 'photo_fallback');
  assert.equal(failed.canRenderWebGL, false);
  assert.match(failed.fallbackNotice ?? '', /WebGL context lost/);
});

test('navigation registry and canonical sitemap routes cover all 10 primary pages', () => {
  const navPaths = SITE_NAVIGATION.map((item) => item.href).sort();
  const seoPaths = CANONICAL_ROUTES.map((item) => item.path).sort();

  assert.equal(navPaths.length, 10);
  assert.deepEqual(navPaths, seoPaths);

  assert.equal(LEGACY_ROUTE_CANONICAL_MAP['/fleet-services'], '/services');
  assert.equal(LEGACY_ROUTE_CANONICAL_MAP['/fleet-maintenance'], '/maintenance');
  assert.equal(LEGACY_ROUTE_CANONICAL_MAP['/interstate-routes'], '/interstate-transport');
});

test('SEO metadata, canonical URLs, and Organization JSON-LD preserve verified Aftab & Sons identity', () => {
  const prodEnv = { NEXT_PUBLIC_SITE_URL: 'https://www.aftabandsons.com.au', VERCEL_ENV: 'production', ALLOW_INDEXING: 'true' };
  const legacyMeta = buildPageMetadata(
    {
      pathname: '/fleet-services',
      canonicalPath: '/services',
      title: 'Commercial Transport Services',
      description: 'Verified commercial freight services.',
    },
    prodEnv
  );
  assert.equal(legacyMeta.alternates?.canonical, buildCanonicalUrl('/services', prodEnv));
  assert.deepEqual(legacyMeta.robots, { index: true, follow: true });

  const jsonLd = buildOrganizationJsonLd(prodEnv);
  assert.equal(jsonLd['@type'], 'Organization');
  assert.equal(jsonLd.name, COMPANY_INFO.name);
  assert.equal(jsonLd.telephone, '+61 448 747 518');
  assert.equal(jsonLd.email, 'admin@aftabandsons.com.au');
  assert.equal(jsonLd.founder.length, 2);
  assert.equal('address' in jsonLd, false);
  assert.equal('taxID' in jsonLd, false);
});

test('temporary preview deployments automatically enforce noindex while production domain allows indexing', () => {
  assert.equal(
    isProductionIndexingAllowed({ APP_URL: 'https://preview-abc123.a.run.app', NODE_ENV: 'production' }),
    false
  );
  assert.equal(
    isProductionIndexingAllowed({ NEXT_PUBLIC_SITE_URL: 'http://localhost:3000', NODE_ENV: 'production' }),
    false
  );
  assert.equal(
    isProductionIndexingAllowed({
      NEXT_PUBLIC_SITE_URL: 'https://aftabandsons.com.au',
      VERCEL_ENV: 'preview',
    }),
    false
  );
  assert.equal(
    isProductionIndexingAllowed({
      NEXT_PUBLIC_SITE_URL: 'https://aftabandsons.com.au',
      ALLOW_INDEXING: 'false',
    }),
    false
  );
  assert.equal(
    isProductionIndexingAllowed({
      NEXT_PUBLIC_SITE_URL: 'https://aftabandsons.com.au',
      NODE_ENV: 'production',
      ALLOW_INDEXING: 'true',
    }),
    false
  );
  assert.equal(
    isProductionIndexingAllowed({ VERCEL_ENV: 'production', ALLOW_INDEXING: 'true' }),
    true
  );

  const previewMeta = buildPageMetadata(
    {
      pathname: '/services',
      title: 'Services',
      description: 'Services',
    },
    { APP_URL: 'https://staging-xyz.run.app', NODE_ENV: 'production' }
  );
  assert.deepEqual(previewMeta.robots, { index: false, follow: false });
});

test('Google Analytics 4 strictly requires valid measurement ID and explicit user consent', () => {
  assert.equal(validateGaMeasurementId('G-AB12CD34EF'), 'G-AB12CD34EF');
  assert.equal(validateGaMeasurementId('g-ab12cd34ef'), 'G-AB12CD34EF');
  assert.equal(validateGaMeasurementId('UA-12345-1'), null);
  assert.equal(validateGaMeasurementId(''), null);
  assert.equal(validateGaMeasurementId('G-BAD<script>'), null);

  assert.equal(parseStoredConsent('granted'), 'granted');
  assert.equal(parseStoredConsent('denied'), 'denied');
  assert.equal(parseStoredConsent('unknown'), 'unset');

  assert.equal(
    shouldLoadGoogleAnalytics({ measurementId: 'G-AB12CD34EF', consent: 'unset' }),
    false
  );
  assert.equal(
    shouldLoadGoogleAnalytics({ measurementId: 'G-AB12CD34EF', consent: 'denied' }),
    false
  );
  assert.equal(
    shouldLoadGoogleAnalytics({ measurementId: 'G-AB12CD34EF', consent: 'granted' }),
    true
  );
  assert.equal(
    shouldLoadGoogleAnalytics({ measurementId: '', consent: 'granted' }),
    false
  );
});
