import { createHash } from 'node:crypto';
import { isIP } from 'node:net';
import { NextRequest, NextResponse } from 'next/server';
import { MAX_QUOTE_BODY_BYTES } from '@/lib/quote-validation';
import { processQuoteSubmission } from '@/lib/quote-service';

function extractClientKey(req: NextRequest): string {
  const forwarded = process.env.VERCEL === '1'
    ? req.headers.get('x-vercel-forwarded-for')
    : null;
  const ip = forwarded?.split(',')[0]?.trim() ?? '';
  return isIP(ip) ? createHash('sha256').update(ip).digest('hex') : 'unknown-client';
}

export async function POST(req: NextRequest) {
  if (req.headers.get('sec-fetch-site') === 'cross-site') {
    return NextResponse.json({ delivered: false, error: 'Cross-site submissions are unavailable.' }, { status: 403 });
  }
  if (req.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return NextResponse.json({ delivered: false, error: 'Expected a JSON enquiry.' }, { status: 415 });
  }

  try {
    const contentLengthHeader = req.headers.get('content-length');
    if (contentLengthHeader) {
      const declaredBytes = Number(contentLengthHeader);
      if (Number.isFinite(declaredBytes) && declaredBytes > MAX_QUOTE_BODY_BYTES) {
        return NextResponse.json(
          {
            delivered: false,
            error: `Enquiry payload exceeds the ${MAX_QUOTE_BODY_BYTES}-byte maximum size limit.`,
          },
          { status: 413 }
        );
      }
    }

    const reader = req.body?.getReader();
    const chunks: Uint8Array[] = [];
    let bytes = 0;
    if (reader) {
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          bytes += value.byteLength;
          if (bytes > MAX_QUOTE_BODY_BYTES) {
            void reader.cancel().catch(() => {});
            return NextResponse.json({ delivered: false, error: 'Enquiry payload is too large.' }, { status: 413 });
          }
          chunks.push(value);
        }
      } finally {
        reader.releaseLock();
      }
    }
    const rawBody = Buffer.concat(chunks).toString('utf8');
    const clientKey = extractClientKey(req);
    const idempotencyKey = req.headers.get('idempotency-key');
    const result = await processQuoteSubmission(rawBody, clientKey, {
      idempotencyKey,
    });

    return NextResponse.json(result.body, {
      status: result.status,
      headers: result.headers,
    });
  } catch {
    return NextResponse.json(
      {
        delivered: false,
        error:
          'Unable to process enquiry request. Please call +61 448 747 518 or email admin@aftabandsons.com.au directly.',
      },
      { status: 503 }
    );
  }
}
