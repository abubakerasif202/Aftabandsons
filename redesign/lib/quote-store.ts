/**
 * Atomic Idempotency & Rate-Limit Coordination Store for Commercial Quote Submissions.
 *
 * Prevents race-condition duplicate webhook dispatches by atomically reserving a
 * hash-only idempotency lock ('pending') BEFORE outbound network requests execute.
 *
 * Supports:
 * - InMemoryAtomicQuoteStore (synchronous atomic reservation for single-instance runtimes & tests)
 * - UpstashRestQuoteStore (distributed Redis REST adapter via atomic SET NX PX when
 *   QUOTE_IDEMPOTENCY_REDIS_URL and QUOTE_IDEMPOTENCY_REDIS_TOKEN are configured)
 */

export type QuoteIdempotencyStatus = 'pending' | 'dispatched' | 'uncertain' | 'rejected';

export interface QuoteIdempotencyRecord {
  referenceId: string;
  status: QuoteIdempotencyStatus;
  submittedAt: string;
  expiresAt: number;
  providerReference?: string;
  owner?: string;
  clientKey?: string;
}

export type QuoteIdempotencyAcquireResult =
  | { acquired: true; record: QuoteIdempotencyRecord }
  | { acquired: false; existing: QuoteIdempotencyRecord };

export interface RateLimitCheckResult {
  allowed: boolean;
  retryAfterSec: number;
}

export interface QuoteCoordinationStore {
  readonly isDistributed: boolean;
  tryAcquireIdempotency(
    key: string,
    record: QuoteIdempotencyRecord,
    nowMs: number
  ): Promise<QuoteIdempotencyAcquireResult>;
  updateIdempotency(
    key: string,
    record: QuoteIdempotencyRecord,
    nowMs: number
  ): Promise<void>;
  checkRateLimit(
    clientKey: string,
    nowMs: number,
    maxRequests: number,
    windowMs: number
  ): Promise<RateLimitCheckResult>;
}

/**
 * Legacy-compatible map record shape so existing unit tests injecting `duplicateStore`
 * continue working while gaining full atomic pending/uncertain/dispatched state tracking.
 */
export type BackingDuplicateEntry = {
  referenceId: string;
  expiresAt: number;
  status?: QuoteIdempotencyStatus;
  submittedAt?: string;
  providerReference?: string;
  owner?: string;
  clientKey?: string;
};

export class InMemoryAtomicQuoteStore implements QuoteCoordinationStore {
  public readonly isDistributed = false;
  private readonly bindings = new Map<string, string>();
  private readonly rateStore: Map<string, number[]>;
  private readonly idempotencyStore: Map<string, BackingDuplicateEntry>;

  constructor(options?: {
    rateLimitStore?: Map<string, number[]>;
    duplicateStore?: Map<string, BackingDuplicateEntry>;
  }) {
    this.rateStore = options?.rateLimitStore ?? new Map<string, number[]>();
    this.idempotencyStore =
      options?.duplicateStore ?? new Map<string, BackingDuplicateEntry>();
  }

  private purgeExpired(nowMs: number) {
    for (const [key, entry] of this.idempotencyStore.entries()) {
      if (entry.status !== 'pending' && entry.status !== 'uncertain' && entry.expiresAt <= nowMs) {
        this.idempotencyStore.delete(key);
      }
    }
  }

  /**
   * Executes synchronously in a single JS event-loop tick so simultaneous
   * concurrent requests cannot both observe an unlocked key.
   */
  public tryAcquireIdempotency(
    key: string,
    record: QuoteIdempotencyRecord,
    nowMs: number
  ): Promise<QuoteIdempotencyAcquireResult> {
    this.purgeExpired(nowMs);
    if (record.clientKey) {
      const bound = this.bindings.get(record.clientKey);
      if (bound && bound !== key) throw new Error('Idempotency key already bound');
      this.bindings.set(record.clientKey, key);
    }
    const existing = this.idempotencyStore.get(key);

    if (existing) {
      const normalizedStatus = existing.status === 'pending' && existing.expiresAt <= nowMs
        ? 'uncertain' : existing.status ?? 'dispatched';
      // Allow a clean retry ONLY when the previous attempt was explicitly rejected before acceptance
      if (normalizedStatus !== 'rejected') {
        return Promise.resolve({
          acquired: false,
          existing: {
            referenceId: existing.referenceId,
            status: normalizedStatus,
            submittedAt: existing.submittedAt ?? new Date(nowMs).toISOString(),
            expiresAt: existing.expiresAt,
            providerReference: existing.providerReference,
          },
        });
      }
    }

    this.idempotencyStore.set(key, record);

    return Promise.resolve({ acquired: true, record });
  }

  public updateIdempotency(
    key: string,
    record: QuoteIdempotencyRecord
  ): Promise<void> {
    const existing = this.idempotencyStore.get(key);
    if (!existing || existing.status !== 'pending' || existing.owner !== record.owner) {
      return Promise.reject(new Error('Quote reservation ownership changed'));
    }
    this.idempotencyStore.set(key, record);
    return Promise.resolve();
  }

  public checkRateLimit(
    clientKey: string,
    nowMs: number,
    maxRequests: number,
    windowMs: number
  ): Promise<RateLimitCheckResult> {
    const cutoff = nowMs - windowMs;
    const recent = (this.rateStore.get(clientKey) ?? []).filter((ts) => ts > cutoff);

    if (recent.length >= maxRequests) {
      const oldest = recent[0] ?? nowMs;
      const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - nowMs) / 1000));
      this.rateStore.set(clientKey, recent);
      return Promise.resolve({ allowed: false, retryAfterSec });
    }

    recent.push(nowMs);
    this.rateStore.set(clientKey, recent);

    if (this.rateStore.size > 1000) {
      const firstKey = this.rateStore.keys().next().value;
      if (firstKey) this.rateStore.delete(firstKey);
    }

    return Promise.resolve({ allowed: true, retryAfterSec: 0 });
  }
}

/**
 * Distributed REST Redis adapter (compatible with Upstash Redis REST API)
 * for multi-instance production deployments where in-memory maps are not shared.
 */
export class UpstashRestQuoteStore implements QuoteCoordinationStore {
  public readonly isDistributed = true;
  private readonly baseUrl: string;
  private readonly token: string;
  private readonly fetchFn: typeof fetch;

  constructor(baseUrl: string, token: string, fetchFn: typeof fetch = fetch) {
    this.baseUrl = baseUrl.replace(/\/+$/, '');
    this.token = token;
    this.fetchFn = fetchFn;
  }

  private async runCommand<T = unknown>(command: Array<string | number>): Promise<T> {
    const res = await this.fetchFn(this.baseUrl, {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(3000),
      headers: {
        Authorization: `Bearer ${this.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(command),
    });

    if (!res.ok) {
      throw new Error(`Distributed quote store error (${res.status})`);
    }
    const payload = (await res.json()) as { result?: T; error?: string };
    if (payload.error) {
      throw new Error('Redis rejected the coordination command');
    }
    if (!Object.hasOwn(payload, 'result')) throw new Error('Missing Redis result');
    return payload.result as T;
  }

  public async tryAcquireIdempotency(
    key: string,
    record: QuoteIdempotencyRecord,
    nowMs: number
  ): Promise<QuoteIdempotencyAcquireResult> {
    const raw = await this.runCommand<string>([
      'EVAL', `
        local binding = redis.call('GET', KEYS[2])
        if binding and binding ~= KEYS[1] then return redis.error_reply('payload mismatch') end
        local current = redis.call('GET', KEYS[1])
        if not binding then redis.call('SET', KEYS[2], KEYS[1], 'PX', ARGV[2]) end
        if current and cjson.decode(current).status ~= 'rejected' then return current end
        redis.call('SET', KEYS[1], ARGV[1])
        return ARGV[1]
      `, 2, `aftab:{quote}:idem:${key}`, `aftab:{quote}:client:${record.clientKey ?? key}`,
      JSON.stringify(record), 30 * 24 * 60 * 60 * 1000,
    ]);
    const existing = JSON.parse(raw) as QuoteIdempotencyRecord;
    if (existing.owner === record.owner) return { acquired: true, record };
    if (existing.status === 'pending' && existing.expiresAt <= nowMs) existing.status = 'uncertain';
    return { acquired: false, existing };
  }

  public async updateIdempotency(
    key: string,
    record: QuoteIdempotencyRecord,
    nowMs: number
  ): Promise<void> {
    const updated = await this.runCommand<number>([
      'EVAL', `
        local raw = redis.call('GET', KEYS[1])
        if not raw then return 0 end
        local current = cjson.decode(raw)
        if current.status ~= 'pending' or current.owner ~= ARGV[1] then return 0 end
        if ARGV[4] == 'uncertain' then
          redis.call('SET', KEYS[1], ARGV[2])
        else
          redis.call('SET', KEYS[1], ARGV[2], 'PX', ARGV[3])
        end
        return 1
      `, 1, `aftab:{quote}:idem:${key}`, record.owner ?? '', JSON.stringify(record),
      Math.max(30 * 24 * 60 * 60 * 1000, record.expiresAt - nowMs), record.status,
    ]);
    if (updated !== 1) throw new Error('Quote reservation ownership changed');
  }

  public async checkRateLimit(
    clientKey: string,
    nowMs: number,
    maxRequests: number,
    windowMs: number
  ): Promise<RateLimitCheckResult> {
    const bucket = Math.floor(nowMs / windowMs);
    const redisKey = `aftab:quote:rl:${clientKey}:${bucket}`;
    const count = await this.runCommand<number>([
      'EVAL', `
        local count = redis.call('INCR', KEYS[1])
        if count == 1 then redis.call('PEXPIRE', KEYS[1], ARGV[1]) end
        return count
      `, 1, redisKey, windowMs,
    ]);
    if (!Number.isSafeInteger(count) || count < 1) throw new Error('Invalid Redis rate result');
    if (count > maxRequests) {
      const windowEnd = (bucket + 1) * windowMs;
      const retryAfterSec = Math.max(1, Math.ceil((windowEnd - nowMs) / 1000));
      return { allowed: false, retryAfterSec };
    }
    return { allowed: true, retryAfterSec: 0 };
  }
}

const defaultInMemoryStore = new InMemoryAtomicQuoteStore();
let cachedDistributedStore: UpstashRestQuoteStore | null = null;
let cachedDistributedConfigKey = '';

export function resolveDefaultCoordinationStore(): QuoteCoordinationStore {
  const url = process.env.QUOTE_IDEMPOTENCY_REDIS_URL?.trim() || process.env.UPSTASH_REDIS_REST_URL?.trim() || '';
  const token = process.env.QUOTE_IDEMPOTENCY_REDIS_TOKEN?.trim() || process.env.UPSTASH_REDIS_REST_TOKEN?.trim() || '';

  if (url && token) {
    try {
      const parsed = new URL(url);
      if (parsed.protocol === 'https:' && !parsed.username && !parsed.password && parsed.pathname === '/' && !parsed.search && !parsed.hash) {
        const cfgKey = `${url}|${token}`;
        if (!cachedDistributedStore || cachedDistributedConfigKey !== cfgKey) {
          cachedDistributedStore = new UpstashRestQuoteStore(url, token);
          cachedDistributedConfigKey = cfgKey;
        }
        return cachedDistributedStore;
      }
    } catch {
      throw new Error('Invalid distributed quote configuration');
    }
  }

  if (url || token || process.env.NODE_ENV === 'production') {
    throw new Error('Distributed quote coordination is required');
  }
  return defaultInMemoryStore;
}
