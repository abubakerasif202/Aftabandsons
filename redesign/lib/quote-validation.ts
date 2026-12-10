export type QuoteServiceType = 'truck' | 'bdouble' | 'local' | 'interstate' | 'other';

export interface QuoteInput {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  pickup?: string;
  delivery?: string;
  date?: string;
  dimensions?: string;
  details?: string;
  website?: string;
}

export interface NormalizedQuote {
  name: string;
  email: string;
  phone: string;
  service: QuoteServiceType;
  pickup: string;
  delivery: string;
  date: string;
  dimensions: string;
  details: string;
}

export interface QuoteValidationResult {
  valid: boolean;
  error?: string;
  fieldErrors: Partial<Record<keyof QuoteInput, string>>;
  normalized?: NormalizedQuote;
  honeypotTriggered?: boolean;
}

export const MAX_QUOTE_BODY_BYTES = 16_384;

export const FIELD_LIMITS = {
  name: 120,
  email: 160,
  phone: 40,
  pickup: 160,
  delivery: 160,
  date: 40,
  dimensions: 160,
  details: 2000,
} as const;

export const SERVICE_LABELS: Record<QuoteServiceType, string> = {
  truck: 'Truck Transport',
  bdouble: 'B-Double Freight',
  local: 'Local Deliveries',
  interstate: 'Interstate Freight',
  other: 'Other / Custom Freight',
};

const ALLOWED_SERVICES = new Set<string>(Object.keys(SERVICE_LABELS));
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function readOptionalString(
  record: Record<string, unknown>,
  key: keyof QuoteInput,
  fieldErrors: Partial<Record<keyof QuoteInput, string>>
): string {
  const raw = record[key];
  if (raw === undefined || raw === null) {
    return '';
  }
  if (typeof raw !== 'string') {
    fieldErrors[key] = `Invalid value type for ${key}. Expected text.`;
    return '';
  }
  return raw.trim();
}

export function validateQuotePayload(input: unknown): QuoteValidationResult {
  if (!isPlainRecord(input)) {
    return {
      valid: false,
      error: 'Invalid enquiry payload. Expected a JSON object with freight details.',
      fieldErrors: {},
    };
  }

  const fieldErrors: Partial<Record<keyof QuoteInput, string>> = {};

  const honeypot = readOptionalString(input, 'website', fieldErrors);
  if (honeypot.length > 0) {
    return {
      valid: false,
      error: 'Unable to accept automated submission.',
      fieldErrors: {},
      honeypotTriggered: true,
    };
  }

  const name = readOptionalString(input, 'name', fieldErrors);
  const email = readOptionalString(input, 'email', fieldErrors);
  const phone = readOptionalString(input, 'phone', fieldErrors);
  const serviceRaw = readOptionalString(input, 'service', fieldErrors);
  const service = serviceRaw.toLowerCase();
  const pickup = readOptionalString(input, 'pickup', fieldErrors);
  const delivery = readOptionalString(input, 'delivery', fieldErrors);
  const date = readOptionalString(input, 'date', fieldErrors);
  const dimensions = readOptionalString(input, 'dimensions', fieldErrors);
  const details = readOptionalString(input, 'details', fieldErrors);

  // Stop early if any field had a non-string type (numbers, objects, arrays, booleans)
  if (Object.keys(fieldErrors).length > 0) {
    return {
      valid: false,
      error: 'One or more fields contain invalid data types. Please check your entries.',
      fieldErrors,
    };
  }

  if (!name) {
    fieldErrors.name = 'Please enter your name.';
  } else if (name.length > FIELD_LIMITS.name) {
    fieldErrors.name = `Name must be ${FIELD_LIMITS.name} characters or fewer.`;
  }

  if (!email) {
    fieldErrors.email = 'Please enter your email address.';
  } else if (email.length > FIELD_LIMITS.email || !EMAIL_REGEX.test(email)) {
    fieldErrors.email = 'Please enter a valid commercial email address.';
  }

  if (phone.length > FIELD_LIMITS.phone) {
    fieldErrors.phone = `Phone number must be ${FIELD_LIMITS.phone} characters or fewer.`;
  }

  if (!service || !ALLOWED_SERVICES.has(service)) {
    fieldErrors.service = 'Please select a transport service.';
  }

  if (!pickup) {
    fieldErrors.pickup = 'Please enter a pickup suburb or postcode.';
  } else if (pickup.length > FIELD_LIMITS.pickup) {
    fieldErrors.pickup = `Pickup location must be ${FIELD_LIMITS.pickup} characters or fewer.`;
  }

  if (!delivery) {
    fieldErrors.delivery = 'Please enter a delivery suburb or postcode.';
  } else if (delivery.length > FIELD_LIMITS.delivery) {
    fieldErrors.delivery = `Delivery location must be ${FIELD_LIMITS.delivery} characters or fewer.`;
  }

  if (date.length > FIELD_LIMITS.date) {
    fieldErrors.date = 'Invalid preferred pickup date value.';
  }

  if (dimensions.length > FIELD_LIMITS.dimensions) {
    fieldErrors.dimensions = `Weight/dimensions must be ${FIELD_LIMITS.dimensions} characters or fewer.`;
  }

  if (!details) {
    fieldErrors.details = 'Please describe your freight requirements.';
  } else if (details.length > FIELD_LIMITS.details) {
    fieldErrors.details = `Freight details must be ${FIELD_LIMITS.details} characters or fewer.`;
  }

  if (Object.keys(fieldErrors).length > 0) {
    const firstError =
      fieldErrors.email && email
        ? fieldErrors.email
        : Object.values(fieldErrors).find((msg) => msg && msg.includes('characters or fewer')) ??
          'Please complete all required fields (*) before submitting your enquiry.';
    return { valid: false, error: firstError, fieldErrors };
  }

  return {
    valid: true,
    fieldErrors: {},
    normalized: {
      name,
      email,
      phone,
      service: service as QuoteServiceType,
      pickup,
      delivery,
      date,
      dimensions,
      details,
    },
  };
}

/**
 * Preserved deterministic reference formatter (retained for compatibility with existing tests).
 * Production submissions in quote-service.ts use cryptographically random references.
 */
export function formatReferenceId(seed?: number): string {
  const numeric =
    typeof seed === 'number'
      ? (Math.abs(Math.floor(seed)) % 900000) + 100000
      : Math.floor(100000 + Math.random() * 900000);
  return `AS-${numeric}`;
}

export interface QuoteSubmissionOutcome {
  delivered?: boolean;
  deliveryMode?: string;
}

/**
 * Form inputs are cleared ONLY when the server explicitly confirms
 * end-to-end delivery to dispatch. Unconfigured, failed, timed-out,
 * rate-limited, or invalid submissions retain every user entry.
 */
export function shouldClearQuoteForm(outcome: QuoteSubmissionOutcome): boolean {
  return outcome.delivered === true && outcome.deliveryMode === 'webhook_dispatched';
}

export function buildQuoteSummaryText(
  referenceId: string,
  quote: NormalizedQuote
): string {
  const lines = [
    `Aftab & Sons Transport — Quote Enquiry (${referenceId})`,
    `Name: ${quote.name}`,
    `Email: ${quote.email}`,
    quote.phone ? `Phone: ${quote.phone}` : null,
    `Service: ${SERVICE_LABELS[quote.service]}`,
    `Route: ${quote.pickup} -> ${quote.delivery}`,
    quote.date ? `Preferred Pickup Date: ${quote.date}` : null,
    quote.dimensions ? `Weight / Dimensions: ${quote.dimensions}` : null,
    `Details: ${quote.details}`,
  ].filter(Boolean);

  return lines.join('\n');
}

export function buildWhatsAppQuoteUrl(
  referenceId: string,
  quote: NormalizedQuote
): string {
  const text = encodeURIComponent(buildQuoteSummaryText(referenceId, quote));
  return `https://wa.me/61448747518?text=${text}`;
}

export function buildMailtoQuoteUrl(
  referenceId: string,
  quote: NormalizedQuote
): string {
  const subject = encodeURIComponent(
    `Freight Quote ${referenceId}: ${quote.pickup} to ${quote.delivery}`
  );
  const body = encodeURIComponent(buildQuoteSummaryText(referenceId, quote));
  return `mailto:admin@aftabandsons.com.au?subject=${subject}&body=${body}`;
}
