/**
 * Pure consent & validation helpers for Google Analytics 4 (GA4).
 *
 * Enforces:
 * - Strict GA4 measurement ID validation (G-XXXXXXXXXX)
 * - Default-denied consent until explicit user opt-in
 * - Zero ad personalization / zero ad conversion synthesis
 */

export type AnalyticsConsentState = 'unset' | 'granted' | 'denied';

export const ANALYTICS_CONSENT_STORAGE_KEY = 'aftab_analytics_consent_v1';

const GA4_ID_REGEX = /^G-[A-Z0-9]{4,20}$/;

export function validateGaMeasurementId(raw: string | undefined | null): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim().toUpperCase();
  if (!GA4_ID_REGEX.test(trimmed)) return null;
  return trimmed;
}

export function parseStoredConsent(raw: string | null | undefined): AnalyticsConsentState {
  if (raw === 'granted' || raw === 'denied') {
    return raw;
  }
  return 'unset';
}

export function shouldLoadGoogleAnalytics(input: {
  measurementId: string | undefined | null;
  consent: AnalyticsConsentState;
}): boolean {
  return Boolean(validateGaMeasurementId(input.measurementId)) && input.consent === 'granted';
}
