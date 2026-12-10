'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  ANALYTICS_CONSENT_STORAGE_KEY,
  parseStoredConsent,
  shouldLoadGoogleAnalytics,
  validateGaMeasurementId,
  type AnalyticsConsentState,
} from '@/lib/analytics-consent';

declare global {
  interface Window {
    dataLayer?: unknown[];
    [key: `ga-disable-${string}`]: boolean | undefined;
    gtag?: (...args: unknown[]) => void;
  }
}

const RAW_GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const VALID_GA_ID = validateGaMeasurementId(RAW_GA_ID);

function ensureGtagScript(measurementId: string) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }

  const existing = document.getElementById('aftab-ga4-script');
  if (!existing) {
    const script = document.createElement('script');
    script.id = 'aftab-ga4-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);

    window.gtag('js', new Date());
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    window.gtag('config', measurementId, {
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      send_page_view: false,
    });
  }
}

/**
 * Quiet, unobtrusive inline consent control mounted in the site footer.
 * Defaults to analytics denied; loads GA4 ONLY if NEXT_PUBLIC_GA_MEASUREMENT_ID
 * is configured and the user explicitly chooses "Allow".
 */
export function AnalyticsConsentControl() {
  const pathname = usePathname();
  const lastTrackedPath = useRef<string | null>(null);
  const [consent, setConsent] = useState<AnalyticsConsentState>('unset');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(ANALYTICS_CONSENT_STORAGE_KEY);
      setConsent(parseStoredConsent(stored));
    } catch {
      setConsent('unset');
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || !VALID_GA_ID) return;
    if (!shouldLoadGoogleAnalytics({ measurementId: VALID_GA_ID, consent })) {
      window[`ga-disable-${VALID_GA_ID}`] = true;
      lastTrackedPath.current = null;
      if (window.gtag) {
        window.gtag('consent', 'update', {
          analytics_storage: 'denied',
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
        });
      }
      return;
    }

    window[`ga-disable-${VALID_GA_ID}`] = false;
    ensureGtagScript(VALID_GA_ID);
    window.gtag?.('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    if (lastTrackedPath.current === pathname) return;
    lastTrackedPath.current = pathname;
    window.gtag?.('event', 'page_view', {
      page_path: pathname,
      page_location: new URL(pathname, window.location.origin).href,
      page_referrer: '',
      send_to: VALID_GA_ID,
    });
  }, [consent, hydrated, pathname]);

  const updatePreference = (next: Exclude<AnalyticsConsentState, 'unset'>) => {
    setConsent(next);
    try {
      window.localStorage.setItem(ANALYTICS_CONSENT_STORAGE_KEY, next);
    } catch {
      // Ignore storage quota / privacy mode restrictions
    }
  };

  if (!VALID_GA_ID) {
    return (
      <span className="font-mono text-[11px] text-on-surface-variant/75">
        Privacy · Essential traffic only
      </span>
    );
  }

  return (
    <div
      className="inline-flex flex-wrap items-center gap-3 font-mono text-[11px] text-on-surface-variant"
      aria-label="Analytics consent preferences"
    >
      <span>
        Analytics:{' '}
        <strong className="text-on-surface font-medium">
          {consent === 'granted' ? 'Enabled' : 'Disabled'}
        </strong>
      </span>
      <button
        type="button"
        onClick={() => updatePreference('granted')}
        aria-pressed={consent === 'granted'}
        className={`underline underline-offset-4 transition-colors min-h-[32px] px-1 ${
          consent === 'granted' ? 'text-accent' : 'text-on-surface-variant hover:text-white'
        }`}
      >
        Allow
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        onClick={() => updatePreference('denied')}
        aria-pressed={consent === 'denied' || consent === 'unset'}
        className={`underline underline-offset-4 transition-colors min-h-[32px] px-1 ${
          consent !== 'granted' ? 'text-amber' : 'text-on-surface-variant hover:text-white'
        }`}
      >
        Decline
      </button>
    </div>
  );
}
