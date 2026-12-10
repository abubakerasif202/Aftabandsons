import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {
  MAX_QUOTE_BODY_BYTES,
  shouldClearQuoteForm,
  validateQuotePayload,
} from './quote-validation';
import {
  computeEnquiryFingerprint,
  generateSecureReferenceId,
  processQuoteSubmission,
  validateWebhookUrl,
  type QuoteServiceDependencies,
} from './quote-service';

const VALID_PAYLOAD = {
  name: 'Alex Morgan',
  email: 'alex.morgan@freightpartner.com.au',
  phone: '0412 345 678',
  service: 'bdouble',
  pickup: 'Dandenong VIC 3175',
  delivery: 'Wetherill Park NSW 2164',
  date: '2026-10-12',
  dimensions: '22 pallets / 18t',
  details: 'Scheduled B-double palletised commercial load.',
};

function freshDeps(overrides: Partial<QuoteServiceDependencies> = {}): QuoteServiceDependencies {
  return {
    rateLimitStore: new Map(),
    duplicateStore: new Map(),
    now: () => Date.UTC(2026, 9, 10, 8, 30, 0),
    ...overrides,
  };
}

test('rejects malformed JSON payload cleanly with 400 and delivered: false', async () => {
  const res = await processQuoteSubmission('{not-valid-json', '198.51.100.1', freshDeps());
  assert.equal(res.status, 400);
  assert.equal(res.body.delivered, false);
  assert.match(res.body.error ?? '', /malformed json/i);
});

test('rejects non-object payloads (array, primitive, null) safely without throwing', async () => {
  for (const bad of ['[]', '"hello"', '42', 'null']) {
    const res = await processQuoteSubmission(bad, '198.51.100.2', freshDeps());
    assert.equal(res.status, 400);
    assert.equal(res.body.delivered, false);
  }
});

test('rejects invalid field types (numbers, arrays, nested objects) before trimming', () => {
  const result = validateQuotePayload({
    ...VALID_PAYLOAD,
    name: 12345,
    pickup: ['Melbourne'],
    details: { nested: true },
  });
  assert.equal(result.valid, false);
  assert.ok(result.fieldErrors.name);
  assert.ok(result.fieldErrors.pickup);
  assert.ok(result.fieldErrors.details);
});

test('rejects missing required fields with clear fieldErrors', async () => {
  const res = await processQuoteSubmission(
    JSON.stringify({ name: 'Only Name' }),
    '198.51.100.3',
    freshDeps()
  );
  assert.equal(res.status, 400);
  assert.equal(res.body.delivered, false);
  assert.ok(res.body.fieldErrors?.email);
  assert.ok(res.body.fieldErrors?.service);
  assert.ok(res.body.fieldErrors?.pickup);
  assert.ok(res.body.fieldErrors?.delivery);
  assert.ok(res.body.fieldErrors?.details);
});

test('rejects honeypot-filled automated submissions', async () => {
  const res = await processQuoteSubmission(
    JSON.stringify({ ...VALID_PAYLOAD, website: 'https://spam.example' }),
    '198.51.100.4',
    freshDeps()
  );
  assert.equal(res.status, 400);
  assert.equal(res.body.delivered, false);
});

test('rejects oversized quote payloads with HTTP 413', async () => {
  const oversized = JSON.stringify({
    ...VALID_PAYLOAD,
    details: 'X'.repeat(MAX_QUOTE_BODY_BYTES + 100),
  });
  const res = await processQuoteSubmission(oversized, '198.51.100.5', freshDeps());
  assert.equal(res.status, 413);
  assert.equal(res.body.delivered, false);
});

test('returns honest 503 unconfigured response with direct WhatsApp and mailto fallbacks', async () => {
  const res = await processQuoteSubmission(
    JSON.stringify(VALID_PAYLOAD),
    '198.51.100.6',
    freshDeps({ webhookUrl: '' })
  );
  assert.equal(res.status, 503);
  assert.equal(res.body.delivered, false);
  assert.equal(res.body.deliveryMode, 'unconfigured');
  assert.match(res.body.referenceId ?? '', /^AS-\d{8}-[A-F0-9]{12}$/);
  assert.ok(res.body.whatsappUrl?.startsWith('https://wa.me/61448747518?text='));
  assert.ok(res.body.mailtoUrl?.startsWith('mailto:admin@aftabandsons.com.au?subject='));
  assert.equal(shouldClearQuoteForm(res.body), false);
});

test('blocks SSRF private/loopback and non-HTTPS webhook URLs', () => {
  assert.equal(validateWebhookUrl('http://hooks.example.com/quote').valid, false);
  assert.equal(validateWebhookUrl('https://127.0.0.1/quote').valid, false);
  assert.equal(validateWebhookUrl('https://localhost:8080/quote').valid, false);
  assert.equal(validateWebhookUrl('https://169.254.169.254/latest/meta-data').valid, false);
  assert.equal(validateWebhookUrl('https://10.0.0.5/internal').valid, false);
  assert.equal(validateWebhookUrl('https://user:pass@hooks.example.com/q').valid, false);
  assert.equal(validateWebhookUrl('https://hooks.aftab-dispatch.example/intake').valid, true);
});

test('delivers successfully to mock HTTPS webhook with HMAC signature and collision-resistant reference', async () => {
  let capturedBody = '';
  let capturedSig = '';
  const secret = 'test-signing-secret-32-bytes';

  const mockFetch: typeof fetch = async (_input, init) => {
    capturedBody = String(init?.body ?? '');
    const hdrs = (init?.headers ?? {}) as Record<string, string>;
    capturedSig = hdrs['X-Aftab-Webhook-Signature'] ?? '';
    return Response.json({ success: true });
  };

  const res = await processQuoteSubmission(
    JSON.stringify(VALID_PAYLOAD),
    '198.51.100.7',
    freshDeps({
      webhookUrl: 'https://dispatch.example.com/api/quotes',
      webhookSecret: secret,
      fetchImpl: mockFetch,
    })
  );

  assert.equal(res.status, 200);
  assert.equal(res.body.delivered, true);
  assert.equal(res.body.deliveryMode, 'webhook_dispatched');
  assert.match(res.body.referenceId ?? '', /^AS-20261010-[A-F0-9]{12}$/);
  assert.equal(shouldClearQuoteForm(res.body), true);

  const expectedSig = `sha256=${crypto.createHmac('sha256', secret).update(capturedBody).digest('hex')}`;
  assert.equal(capturedSig, expectedSig);
});

test('returns 502 and preserves customer form data when webhook returns non-2xx error', async () => {
  const mockFetch: typeof fetch = async () =>
    new Response('Service Unavailable', { status: 503 });

  const res = await processQuoteSubmission(
    JSON.stringify(VALID_PAYLOAD),
    '198.51.100.8',
    freshDeps({
      webhookUrl: 'https://dispatch.example.com/api/quotes',
      fetchImpl: mockFetch,
    })
  );

  assert.equal(res.status, 502);
  assert.equal(res.body.delivered, false);
  assert.equal(res.body.deliveryMode, 'delivery_uncertain');
  assert.equal(shouldClearQuoteForm(res.body), false);
});

test('returns 504 when outbound webhook exceeds AbortController timeout', async () => {
  const slowFetch: typeof fetch = async (_input, init) =>
    new Promise<Response>((_resolve, reject) => {
      init?.signal?.addEventListener('abort', () => {
        const err = new Error('The operation was aborted.');
        err.name = 'AbortError';
        reject(err);
      });
    });

  const res = await processQuoteSubmission(
    JSON.stringify(VALID_PAYLOAD),
    '198.51.100.9',
    freshDeps({
      webhookUrl: 'https://dispatch.example.com/api/quotes',
      timeoutMs: 35,
      fetchImpl: slowFetch,
    })
  );

  assert.equal(res.status, 504);
  assert.equal(res.body.delivered, false);
  assert.equal(res.body.deliveryMode, 'webhook_timeout');
  assert.equal(shouldClearQuoteForm(res.body), false);
});

test('returns 500 and never claims recorded when durable persistence hook fails or throws', async () => {
  const okFetch: typeof fetch = async () => Response.json({ success: true });

  const falseRes = await processQuoteSubmission(
    JSON.stringify(VALID_PAYLOAD),
    '198.51.100.10',
    freshDeps({
      webhookUrl: 'https://dispatch.example.com/api/quotes',
      fetchImpl: okFetch,
      persistEnquiry: async () => false,
    })
  );
  assert.equal(falseRes.status, 500);
  assert.equal(falseRes.body.delivered, false);
  assert.equal(falseRes.body.deliveryMode, 'persistence_failed');
  assert.equal(shouldClearQuoteForm(falseRes.body), false);

  const throwRes = await processQuoteSubmission(
    JSON.stringify(VALID_PAYLOAD),
    '198.51.100.11',
    freshDeps({
      webhookUrl: 'https://dispatch.example.com/api/quotes',
      fetchImpl: okFetch,
      persistEnquiry: async () => {
        throw new Error('Disk quota exceeded');
      },
    })
  );
  assert.equal(throwRes.status, 500);
  assert.equal(throwRes.body.delivered, false);
  assert.equal(throwRes.body.deliveryMode, 'persistence_failed');
});

test('blocks duplicate enquiries using SHA-256 hash without storing raw PII', async () => {
  const okFetch: typeof fetch = async () => Response.json({ success: true });
  const duplicateStore = new Map<string, { referenceId: string; expiresAt: number }>();
  const deps = freshDeps({
    webhookUrl: 'https://dispatch.example.com/api/quotes',
    fetchImpl: okFetch,
    duplicateStore,
  });

  const first = await processQuoteSubmission(JSON.stringify(VALID_PAYLOAD), '198.51.100.12', deps);
  assert.equal(first.status, 200);
  assert.equal(first.body.delivered, true);

  // Confirm duplicate store contains only a 64-char hex SHA-256 key, never raw email/name
  const keys = Array.from(duplicateStore.keys());
  assert.equal(keys.length, 1);
  assert.match(keys[0], /^[a-f0-9]{64}$/);
  assert.equal(keys[0].includes('alex.morgan'), false);

  const second = await processQuoteSubmission(JSON.stringify(VALID_PAYLOAD), '198.51.100.12', deps);
  assert.equal(second.status, 409);
  assert.equal(second.body.delivered, false);
  assert.equal(second.body.deliveryMode, 'duplicate_blocked');
  assert.equal(second.body.referenceId, first.body.referenceId);
});

test('enforces per-IP rate limiting with HTTP 429 and Retry-After header', async () => {
  const rateLimitStore = new Map<string, number[]>();
  const deps = freshDeps({
    webhookUrl: '',
    rateLimitStore,
    maxRequestsPerWindow: 2,
    rateLimitWindowMs: 60_000,
  });

  await processQuoteSubmission(JSON.stringify(VALID_PAYLOAD), '203.0.113.50', deps);
  await processQuoteSubmission(JSON.stringify(VALID_PAYLOAD), '203.0.113.50', deps);
  const third = await processQuoteSubmission(
    JSON.stringify(VALID_PAYLOAD),
    '203.0.113.50',
    deps
  );

  assert.equal(third.status, 429);
  assert.equal(third.body.delivered, false);
  assert.equal(third.body.deliveryMode, 'rate_limited');
  assert.ok(Number(third.headers?.['Retry-After']) >= 1);
});

test('generates unique collision-resistant reference IDs and deterministic fingerprints', () => {
  const ids = new Set(Array.from({ length: 50 }, () => generateSecureReferenceId()));
  assert.equal(ids.size, 50);

  const validation = validateQuotePayload(VALID_PAYLOAD);
  assert.ok(validation.normalized);
  const fp1 = computeEnquiryFingerprint(validation.normalized);
  const fp2 = computeEnquiryFingerprint({
    ...validation.normalized,
    email: validation.normalized.email.toUpperCase(),
  });
  assert.equal(fp1, fp2);
});

test('prevents duplicate outbound webhook dispatch on two simultaneous identical requests', async () => {
  let webhookCallCount = 0;
  let capturedIdempotencyHeader = '';
  let releaseFirstWebhook!: () => void;
  const firstWebhookGate = new Promise<void>((resolve) => {
    releaseFirstWebhook = resolve;
  });

  const delayedFetch: typeof fetch = async (_input, init) => {
    webhookCallCount += 1;
    const hdrs = (init?.headers ?? {}) as Record<string, string>;
    capturedIdempotencyHeader = hdrs['Idempotency-Key'] ?? '';
    await firstWebhookGate;
    return new Response(JSON.stringify({ success: true, id: 'DISP-901' }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  };

  const sharedDeps = freshDeps({
    webhookUrl: 'https://dispatch.example.com/api/quotes',
    fetchImpl: delayedFetch,
    idempotencyKey: '33bcba34-48c2-457d-8e5f-908bd7112a40',
  });

  const reqA = processQuoteSubmission(JSON.stringify(VALID_PAYLOAD), '198.51.100.20', sharedDeps);
  const reqB = processQuoteSubmission(JSON.stringify(VALID_PAYLOAD), '198.51.100.20', sharedDeps);

  // Release the first in-flight webhook after both submissions have raced into the handler
  await new Promise((r) => setTimeout(r, 15));
  releaseFirstWebhook();

  const [resA, resB] = await Promise.all([reqA, reqB]);

  assert.equal(webhookCallCount, 1, 'Webhook must be called exactly once for concurrent identical enquiries');
  assert.equal(capturedIdempotencyHeader, '33bcba34-48c2-457d-8e5f-908bd7112a40');

  const deliveredResponses = [resA, resB].filter((r) => r.status === 200 && r.body.delivered);
  const conflictResponses = [resA, resB].filter(
    (r) => r.status === 409 && r.body.deliveryMode === 'submission_in_progress'
  );

  assert.equal(deliveredResponses.length, 1);
  assert.equal(conflictResponses.length, 1);
  assert.equal(conflictResponses[0].body.delivered, false);
  assert.equal(conflictResponses[0].body.referenceId, deliveredResponses[0].body.referenceId);
});

test('rejects HTTP 200 webhook responses containing application-level errors and preserves customer inputs', async () => {
  const failingBodies = [
    { body: JSON.stringify({ success: false, error: 'Invalid API token' }), contentType: 'application/json' },
    { body: JSON.stringify({ ok: false, message: 'Quota exceeded' }), contentType: 'application/json' },
    { body: JSON.stringify({ accepted: false }), contentType: 'application/json' },
    { body: JSON.stringify({ status: 'error', message: 'Queue rejected' }), contentType: 'application/json' },
    { body: JSON.stringify({ error: 'Malformed dispatch route' }), contentType: 'application/json' },
    { body: '{}', contentType: 'application/json' },
    { body: 'null', contentType: 'application/json' },
    { body: '<html>OK</html>', contentType: 'text/html' },
    { body: '{not-valid-json', contentType: 'application/json' },
  ];

  for (const [idx, scenario] of failingBodies.entries()) {
    const mockFetch: typeof fetch = async () =>
      new Response(scenario.body, {
        status: 200,
        headers: { 'content-type': scenario.contentType },
      });

    const res = await processQuoteSubmission(
      JSON.stringify(VALID_PAYLOAD),
      `198.51.100.${30 + idx}`,
      freshDeps({
        webhookUrl: 'https://dispatch.example.com/api/quotes',
        fetchImpl: mockFetch,
      })
    );

    assert.equal(res.status, 502, `Expected 502 for body: ${scenario.body}`);
    assert.equal(res.body.delivered, false);
    assert.equal(res.body.deliveryMode, idx === 0 ? 'provider_rejected' : 'delivery_uncertain');
    assert.equal(shouldClearQuoteForm(res.body), false);
  }
});

test('marks timed-out submissions as uncertain and blocks duplicate re-dispatch on immediate retry', async () => {
  let webhookCalls = 0;
  const slowFetch: typeof fetch = async (_input, init) => {
    webhookCalls += 1;
    return new Promise<Response>((_resolve, reject) => {
      init?.signal?.addEventListener('abort', () => {
        const err = new Error('The operation was aborted.');
        err.name = 'AbortError';
        reject(err);
      });
    });
  };

  const sharedDeps = freshDeps({
    webhookUrl: 'https://dispatch.example.com/api/quotes',
    timeoutMs: 30,
    fetchImpl: slowFetch,
  });

  const first = await processQuoteSubmission(JSON.stringify(VALID_PAYLOAD), '198.51.100.40', sharedDeps);
  assert.equal(first.status, 504);
  assert.equal(first.body.delivered, false);
  assert.equal(first.body.deliveryMode, 'webhook_timeout');
  assert.equal(webhookCalls, 1);

  // Blind immediate retry must NOT call the webhook a second time
  const retry = await processQuoteSubmission(JSON.stringify(VALID_PAYLOAD), '198.51.100.40', sharedDeps);
  assert.equal(retry.status, 409);
  assert.equal(retry.body.delivered, false);
  assert.equal(retry.body.deliveryMode, 'delivery_uncertain');
  assert.equal(retry.body.referenceId, first.body.referenceId);
  assert.equal(webhookCalls, 1);
});

test('marks post-dispatch persistence failure as uncertain so retries never double-dispatch webhook', async () => {
  let webhookCalls = 0;
  const okFetch: typeof fetch = async () => {
    webhookCalls += 1;
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  };

  const sharedDeps = freshDeps({
    webhookUrl: 'https://dispatch.example.com/api/quotes',
    fetchImpl: okFetch,
    persistEnquiry: async () => false,
  });

  const first = await processQuoteSubmission(JSON.stringify(VALID_PAYLOAD), '198.51.100.45', sharedDeps);
  assert.equal(first.status, 500);
  assert.equal(first.body.deliveryMode, 'persistence_failed');
  assert.equal(webhookCalls, 1);

  const retry = await processQuoteSubmission(JSON.stringify(VALID_PAYLOAD), '198.51.100.45', sharedDeps);
  assert.equal(retry.status, 409);
  assert.equal(retry.body.deliveryMode, 'delivery_uncertain');
  assert.equal(webhookCalls, 1);
});

test('allows safe retry after explicit pre-acceptance provider rejection once provider recovers', async () => {
  let attempt = 0;
  const flakyFetch: typeof fetch = async () => {
    attempt += 1;
    if (attempt === 1) {
      return new Response(JSON.stringify({ success: false, error: 'Temporary outage' }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  };

  const sharedDeps = freshDeps({
    webhookUrl: 'https://dispatch.example.com/api/quotes',
    fetchImpl: flakyFetch,
  });

  const first = await processQuoteSubmission(JSON.stringify(VALID_PAYLOAD), '198.51.100.50', sharedDeps);
  assert.equal(first.status, 502);
  assert.equal(first.body.deliveryMode, 'provider_rejected');

  const second = await processQuoteSubmission(JSON.stringify(VALID_PAYLOAD), '198.51.100.50', sharedDeps);
  assert.equal(second.status, 200);
  assert.equal(second.body.delivered, true);
  assert.equal(second.body.deliveryMode, 'webhook_dispatched');
});


test('fingerprints include freight date and dimensions', () => {
  const quote = validateQuotePayload(VALID_PAYLOAD).normalized!;
  const original = computeEnquiryFingerprint(quote);
  assert.notEqual(computeEnquiryFingerprint({ ...quote, date: '2027-01-01' }), original);
  assert.notEqual(computeEnquiryFingerprint({ ...quote, dimensions: 'Different dimensions' }), original);
});

test('an interrupted acknowledgement blocks a second dispatch', async () => {
  let calls = 0;
  const deps = freshDeps({
    webhookUrl: 'https://dispatch.example.com/api/quotes',
    fetchImpl: async () => {
      calls++;
      return new Response(new ReadableStream({
        start(controller) { controller.error(new Error('Connection lost')); },
      }), { headers: { 'content-type': 'application/json' } });
    },
  });
  const first = await processQuoteSubmission(JSON.stringify(VALID_PAYLOAD), '198.51.100.17', deps);
  const retry = await processQuoteSubmission(JSON.stringify(VALID_PAYLOAD), '198.51.100.17', deps);
  assert.equal(first.body.deliveryMode, 'webhook_failed');
  assert.equal(retry.body.deliveryMode, 'delivery_uncertain');
  assert.equal(calls, 1);
});

test('server-side Web3Forms relay sends the documented shape and accepts a mock acknowledgement', async () => {
  const oldKey = process.env.WEB3FORMS_ACCESS_KEY;
  const sandboxKey = 'synthetic-web3forms-key';
  process.env.WEB3FORMS_ACCESS_KEY = sandboxKey;

  try {
    let calls = 0;
    const result = await processQuoteSubmission(JSON.stringify({
      ...VALID_PAYLOAD,
      name: 'Synthetic Enquiry',
      email: 'enquiry@example.test',
      phone: '0491 570 006',
    }), '198.51.100.45', freshDeps({
      fetchImpl: async (input, init) => {
        calls++;
        assert.equal(String(input), 'https://api.web3forms.com/submit');
        assert.equal(new Headers(init?.headers).get('accept'), 'application/json');
        const fields = JSON.parse(String(init?.body));
        assert.equal(fields.access_key, sandboxKey);
        assert.equal(fields.email, 'enquiry@example.test');
        assert.match(fields.subject, /Freight enquiry AS-/);
        return Response.json({ success: true, body: { message: 'Synthetic acceptance' } });
      },
    }));
    assert.equal(calls, 1);
    assert.equal(result.body.delivered, true);
    assert.doesNotMatch(JSON.stringify(result), /synthetic-web3forms-key/);
  } finally {
    if (oldKey === undefined) delete process.env.WEB3FORMS_ACCESS_KEY;
    else process.env.WEB3FORMS_ACCESS_KEY = oldKey;
  }
});
