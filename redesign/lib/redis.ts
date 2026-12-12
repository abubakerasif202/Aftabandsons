import 'server-only';
import { Redis } from '@upstash/redis';

/** Create the client only when Redis is needed so builds work without credentials. */
export function createRedisClient(): Redis {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (!url || !token) {
    throw new Error('Upstash Redis REST configuration is missing');
  }

  const endpoint = new URL(url);
  if (endpoint.protocol !== 'https:' || endpoint.username || endpoint.password) {
    throw new Error('Upstash Redis REST URL must be a credential-free HTTPS URL');
  }

  return new Redis({ url, token, retry: false, signal: () => AbortSignal.timeout(3000) });
}
