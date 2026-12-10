import crypto from 'node:crypto';
import {
  MAX_QUOTE_BODY_BYTES,
  buildMailtoQuoteUrl,
  buildWhatsAppQuoteUrl,
  validateQuotePayload,
  type NormalizedQuote,
} from '@/lib/quote-validation';
import {
  InMemoryAtomicQuoteStore,
  resolveDefaultCoordinationStore,
  type BackingDuplicateEntry,
  type QuoteCoordinationStore,
} from '@/lib/quote-store';

export type QuoteDeliveryMode =
  | 'webhook_dispatched'
  | 'unconfigured'
  | 'webhook_timeout'
  | 'webhook_failed'
  | 'provider_rejected'
  | 'persistence_failed'
  | 'submission_in_progress'
  | 'delivery_uncertain'
  | 'duplicate_blocked'
  | 'rate_limited';

export interface QuoteServiceResult {
  status: number;
  headers?: Record<string, string>;
  body: {
    delivered: boolean;
    deliveryMode?: QuoteDeliveryMode;
    referenceId?: string;
    submittedAt?: string;
    whatsappUrl?: string;
    mailtoUrl?: string;
    message?: string;
    error?: string;
    fieldErrors?: Record<string, string | undefined>;
  };
}

export interface QuotePersistenceRecord {
  referenceId: string;
  submittedAt: string;
  deliveryMode: 'webhook_dispatched';
  fingerprint: string;
}

export interface QuoteServiceDependencies {
  webhookUrl?: string;
  webhookSecret?: string;
  timeoutMs?: number;
  allowInsecureLocalWebhookForTests?: boolean;
  fetchImpl?: typeof fetch;
  now?: () => number;
  /** Optional client-supplied idempotency key from Idempotency-Key header */
  idempotencyKey?: string | null;
  /** Optional durable persistence hook (never /tmp). Must return true on confirmed commit. */
  persistEnquiry?: (record: QuotePersistenceRecord) => Promise<boolean>;
  /** Optional pluggable atomic / distributed coordination store */
  coordinationStore?: QuoteCoordinationStore;
  /** Legacy test injection support */
  rateLimitStore?: Map<string, number[]>;
  duplicateStore?: Map<string, BackingDuplicateEntry>;
  maxRequestsPerWindow?: number;
  rateLimitWindowMs?: number;
  duplicateWindowMs?: number;
  pendingLockTtlMs?: number;
}

export interface ProviderAckResult {
  accepted: boolean;
  reason?: string;
  providerReference?: string;
}

const DEFAULT_TIMEOUT_MS = 8_000;
const DEFAULT_RATE_LIMIT_MAX = 5;
const DEFAULT_RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const DEFAULT_DUPLICATE_WINDOW_MS = 5 * 60 * 1000;
const DEFAULT_PENDING_LOCK_TTL_MS = 60 * 1000;

/**
 * Generates a cryptographically collision-resistant reference ID:
 * AS-YYYYMMDD-XXXXXXXXXXXX (48 bits of cryptographic entropy).
 */
export function generateSecureReferenceId(nowMs = Date.now()): string {
  const date = new Date(nowMs);
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  const rand = crypto.randomBytes(6).toString('hex').toUpperCase();
  return `AS-${y}${m}${d}-${rand}`;
}

/**
 * Computes a one-way SHA-256 fingerprint for duplicate & concurrent lock detection.
 * Stores no customer PII in the coordination store.
 */
export function computeEnquiryFingerprint(quote: NormalizedQuote): string {
  const canonical = JSON.stringify({
    name: quote.name.normalize('NFC'),
    email: quote.email.toLowerCase(),
    phone: quote.phone.replace(/[\s().-]/g, ''),
    service: quote.service,
    pickup: quote.pickup.normalize('NFC'),
    delivery: quote.delivery.normalize('NFC'),
    date: quote.date,
    dimensions: quote.dimensions.normalize('NFC'),
    details: quote.details.normalize('NFC').replace(/\r\n/g, '\n'),
  });

  return crypto.createHash('sha256').update(canonical).digest('hex');
}

export function sanitizeIdempotencyKey(raw: string | null | undefined): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  return /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(trimmed)
    ? trimmed.toLowerCase() : null;
}

export function parseProviderAcknowledgement(
  rawBody: string,
  contentType: string | null
): ProviderAckResult {
  if (contentType?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return { accepted: false };
  }
  try {
    const parsed = JSON.parse(rawBody);
    if (parsed?.success === true) return { accepted: true };
    if (parsed?.success === false) return { accepted: false, reason: 'Explicit rejection' };
  } catch {
    return { accepted: false };
  }
  return { accepted: false };
}

function isPrivateOrLoopbackHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (
    host === 'localhost' ||
    host === '::1' ||
    host === '0.0.0.0' ||
    host.endsWith('.local') ||
    host.endsWith('.internal')
  ) {
    return true;
  }

  const ipv4Match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
  if (ipv4Match) {
    const [a, b] = [Number(ipv4Match[1]), Number(ipv4Match[2])];
    if (a === 10 || a === 127 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
  }

  if (host.startsWith('fc') || host.startsWith('fd') || host.startsWith('fe80:')) {
    return true;
  }

  return false;
}

export function validateWebhookUrl(
  rawUrl: string,
  allowInsecureLocalForTests = false
): { valid: true; url: URL } | { valid: false; reason: string } {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.username || parsed.password) {
      return { valid: false, reason: 'Webhook URL must not contain embedded credentials.' };
    }

    const isHttps = parsed.protocol === 'https:';
    const isAllowedHttp = allowInsecureLocalForTests && parsed.protocol === 'http:';
    if (!isHttps && !isAllowedHttp) {
      return { valid: false, reason: 'Webhook URL must use HTTPS.' };
    }

    if (!allowInsecureLocalForTests && isPrivateOrLoopbackHost(parsed.hostname)) {
      return {
        valid: false,
        reason: 'Webhook URL cannot target loopback or private network addresses.',
      };
    }

    return { valid: true, url: parsed };
  } catch {
    return { valid: false, reason: 'Webhook URL is malformed.' };
  }
}

function resolveCoordinationStore(deps: QuoteServiceDependencies): QuoteCoordinationStore {
  if (deps.coordinationStore) {
    return deps.coordinationStore;
  }
  if (deps.rateLimitStore || deps.duplicateStore) {
    return new InMemoryAtomicQuoteStore({
      rateLimitStore: deps.rateLimitStore,
      duplicateStore: deps.duplicateStore,
    });
  }
  return resolveDefaultCoordinationStore();
}

export async function processQuoteSubmission(
  rawBodyText: string,
  clientKey: string,
  deps: QuoteServiceDependencies = {}
): Promise<QuoteServiceResult> {
  const nowMs = (deps.now ?? Date.now)();
  const store = resolveCoordinationStore(deps);
  const maxRequests = deps.maxRequestsPerWindow ?? DEFAULT_RATE_LIMIT_MAX;
  const rateWindowMs = deps.rateLimitWindowMs ?? DEFAULT_RATE_LIMIT_WINDOW_MS;
  const dedupeWindowMs = deps.duplicateWindowMs ?? DEFAULT_DUPLICATE_WINDOW_MS;
  const pendingLockTtlMs = deps.pendingLockTtlMs ?? DEFAULT_PENDING_LOCK_TTL_MS;

  // 1. Oversized payload protection
  const bodyBytes = Buffer.byteLength(rawBodyText, 'utf8');
  if (bodyBytes > MAX_QUOTE_BODY_BYTES) {
    return {
      status: 413,
      body: {
        delivered: false,
        error: `Enquiry payload exceeds the ${MAX_QUOTE_BODY_BYTES}-byte maximum size limit.`,
      },
    };
  }

  // 2. Rate limiting per client IP
  const clientLimit = await store.checkRateLimit(clientKey, nowMs, maxRequests, rateWindowMs);
  const rateCheck = clientLimit.allowed && store.isDistributed
    ? await store.checkRateLimit('all-enquiries', nowMs, 120, rateWindowMs)
    : clientLimit;
  if (!rateCheck.allowed) {
    return {
      status: 429,
      headers: { 'Retry-After': String(rateCheck.retryAfterSec) },
      body: {
        delivered: false,
        deliveryMode: 'rate_limited',
        error:
          'Too many quote submissions from your connection. Please wait a few minutes or call +61 448 747 518 directly.',
      },
    };
  }

  // 3. Safe JSON parsing
  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawBodyText);
  } catch {
    return {
      status: 400,
      body: {
        delivered: false,
        error: 'Malformed JSON request body. Please check your enquiry form and try again.',
      },
    };
  }

  // 4. Strict unknown-input schema validation
  const validation = validateQuotePayload(parsedJson);
  if (!validation.valid || !validation.normalized) {
    return {
      status: 400,
      body: {
        delivered: false,
        error: validation.error,
        fieldErrors: validation.fieldErrors,
      },
    };
  }

  const normalized = validation.normalized;
  const fingerprint = computeEnquiryFingerprint(normalized);
  const clientIdempotencyKey = sanitizeIdempotencyKey(deps.idempotencyKey);
  const outboundIdempotencyKey = clientIdempotencyKey ?? crypto.randomUUID();

  const referenceId = generateSecureReferenceId(nowMs);
  const submittedAt = new Date(nowMs).toISOString();
  const whatsappUrl = buildWhatsAppQuoteUrl(referenceId, normalized);
  const mailtoUrl = buildMailtoQuoteUrl(referenceId, normalized);

  // 5. Server-side webhook configuration check (before acquiring dispatch lock)
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  const rawWebhookUrl = deps.webhookUrl ?? (accessKey ? 'https://api.web3forms.com/submit' : '');
  const owner = crypto.randomUUID();
  const timeoutFromEnv = Number(process.env.QUOTE_WEBHOOK_TIMEOUT_MS);
  const timeoutMs = deps.timeoutMs ??
    (timeoutFromEnv >= 1000 && timeoutFromEnv <= 20000 ? timeoutFromEnv : DEFAULT_TIMEOUT_MS);
  const completeLockMs = Math.max(pendingLockTtlMs, timeoutMs + 15_000);
  if (!rawWebhookUrl) {
    return {
      status: 503,
      body: {
        delivered: false,
        deliveryMode: 'unconfigured',
        referenceId,
        submittedAt,
        whatsappUrl,
        mailtoUrl,
        error:
          'Automated online dispatch delivery is not yet connected on this server. Your details have NOT been sent automatically — use the direct WhatsApp, pre-filled Email, or phone buttons below to reach dispatch immediately.',
      },
    };
  }

  const webhookValidation = validateWebhookUrl(
    rawWebhookUrl,
    Boolean(deps.allowInsecureLocalWebhookForTests)
  );
  if (!webhookValidation.valid) {
    return {
      status: 503,
      body: {
        delivered: false,
        deliveryMode: 'unconfigured',
        referenceId,
        submittedAt,
        whatsappUrl,
        mailtoUrl,
        error:
          'Online quote delivery endpoint configuration is invalid. Your enquiry was NOT sent — please dispatch directly via WhatsApp, Email, or +61 448 747 518.',
      },
    };
  }

  // 6. Atomic idempotency reservation BEFORE any outbound network call
  // Prevents simultaneous duplicate submissions from racing into the webhook.
  const acquireResult = await store.tryAcquireIdempotency(
    fingerprint,
    {
      referenceId,
      status: 'pending',
      owner,
      clientKey: clientIdempotencyKey ?? undefined,
      submittedAt,
      expiresAt: nowMs + completeLockMs,
    },
    nowMs
  );

  if (!acquireResult.acquired) {
    const existing = acquireResult.existing;
    const existingWhatsapp = buildWhatsAppQuoteUrl(existing.referenceId, normalized);
    const existingMailto = buildMailtoQuoteUrl(existing.referenceId, normalized);

    if (existing.status === 'pending') {
      return {
        status: 409,
        body: {
          delivered: false,
          deliveryMode: 'submission_in_progress',
          referenceId: existing.referenceId,
          submittedAt: existing.submittedAt,
          whatsappUrl: existingWhatsapp,
          mailtoUrl: existingMailto,
          error: `An identical enquiry (${existing.referenceId}) is currently being sent to dispatch. Please wait a moment rather than submitting twice.`,
        },
      };
    }

    if (existing.status === 'uncertain') {
      return {
        status: 409,
        body: {
          delivered: false,
          deliveryMode: 'delivery_uncertain',
          referenceId: existing.referenceId,
          submittedAt: existing.submittedAt,
          whatsappUrl: existingWhatsapp,
          mailtoUrl: existingMailto,
          error: `Delivery status for enquiry ${existing.referenceId} could not be confirmed after an earlier timeout or storage issue. To avoid duplicate dispatch, please confirm directly via WhatsApp, Email, or +61 448 747 518.`,
        },
      };
    }

    return {
      status: 409,
      body: {
        delivered: false,
        deliveryMode: 'duplicate_blocked',
        referenceId: existing.referenceId,
        submittedAt: existing.submittedAt,
        whatsappUrl: existingWhatsapp,
        mailtoUrl: existingMailto,
        error: `This enquiry was already submitted under reference ${existing.referenceId}. If you need urgent updates, call +61 448 747 518 or send directly via WhatsApp.`,
      },
    };
  }

  // 7. Outbound webhook delivery with strict AbortController timeout & response validation
  const outboundPayload = JSON.stringify(deps.webhookUrl ? {
    referenceId,
    submittedAt,
    idempotencyKey: outboundIdempotencyKey,
    source: 'aftab-and-sons-web',
    enquiry: normalized,
  } : {
    ...normalized,
    access_key: accessKey,
    subject: `Freight enquiry ${referenceId}`,
    from_name: 'Aftab & Sons Transport website',
    referenceId,
  });

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'Idempotency-Key': outboundIdempotencyKey,
    'User-Agent': 'AftabAndSonsTransport-QuoteRelay/4.0',
  };

  const webhookSecret = (deps.webhookSecret ?? process.env.QUOTE_WEBHOOK_SECRET ?? '').trim();
  if (webhookSecret) {
    const signature = crypto
      .createHmac('sha256', webhookSecret)
      .update(outboundPayload)
      .digest('hex');
    headers['X-Aftab-Webhook-Signature'] = `sha256=${signature}`;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const fetchFn = deps.fetchImpl ?? fetch;

  const publicDetails = { referenceId, submittedAt, whatsappUrl, mailtoUrl };
  const persistState = (status: 'rejected' | 'uncertain' | 'dispatched') =>
    store.updateIdempotency(fingerprint, {
      referenceId, owner, submittedAt, status, expiresAt: nowMs + dedupeWindowMs,
    }, nowMs);

  let acknowledgement: 'confirmed' | 'rejected' | 'uncertain' | 'interrupted' | 'timeout' = 'uncertain';
  try {
    const response = await fetchFn(webhookValidation.url.toString(), {
      method: 'POST',
      headers,
      body: outboundPayload,
      signal: controller.signal,
      redirect: 'error',
    });
    const ack = parseProviderAcknowledgement(await response.text(), response.headers.get('content-type'));
    if (response.status === 200 && ack.accepted) acknowledgement = 'confirmed';
    if ([200, 400, 429].includes(response.status) && ack.reason) acknowledgement = 'rejected';
  } catch {
    acknowledgement = controller.signal.aborted ? 'timeout' : 'interrupted';
  } finally {
    clearTimeout(timer);
  }

  if (acknowledgement !== 'confirmed') {
    const rejected = acknowledgement === 'rejected';
    try {
      await persistState(rejected ? 'rejected' : 'uncertain');
    } catch {
      return {
        status: 500,
        body: {
          ...publicDetails, delivered: false, deliveryMode: 'persistence_failed',
          error: `The enquiry status could not be saved. Please confirm reference ${referenceId} directly.`,
        },
      };
    }
    return {
      status: acknowledgement === 'timeout' ? 504 : 502,
      body: {
        ...publicDetails,
        delivered: false,
        deliveryMode: rejected ? 'provider_rejected'
          : acknowledgement === 'timeout' ? 'webhook_timeout'
          : acknowledgement === 'interrupted' ? 'webhook_failed' : 'delivery_uncertain',
        error: rejected
          ? 'Dispatch declined this enquiry. Your form details are still available.'
          : `Delivery could not be confirmed. Please contact dispatch with reference ${referenceId} before sending again.`,
      },
    };
  }

  try {
    if (deps.persistEnquiry && !await deps.persistEnquiry({
      referenceId, submittedAt, deliveryMode: 'webhook_dispatched', fingerprint,
    })) {
      throw new Error('Enquiry persistence was not confirmed');
    }
    await persistState('dispatched');
  } catch {
    await persistState('uncertain').catch(() => {});
    return {
      status: 500,
      body: {
        ...publicDetails, delivered: false, deliveryMode: 'persistence_failed',
        error: `Dispatch acknowledged this enquiry, but its status could not be saved. Please confirm reference ${referenceId} directly.`,
      },
    };
  }

  return {
    status: 200,
    body: {
      delivered: true,
      deliveryMode: 'webhook_dispatched',
      referenceId,
      submittedAt,
      whatsappUrl,
      mailtoUrl,
      message: `Enquiry ${referenceId} has been delivered to Aftab & Sons dispatch.`,
    },
  };
}
