import assert from 'node:assert/strict';
import test from 'node:test';
import { UpstashRestQuoteStore, type QuoteIdempotencyRecord } from './quote-store';

test('distributed rejected retries reserve once and stale owners cannot overwrite', async () => {
  let current: QuoteIdempotencyRecord = {
    referenceId: 'prior', owner: 'prior-owner', status: 'rejected', expiresAt: 100,
    submittedAt: '2026-12-10T00:00:00Z',
  };
  const adapter: typeof fetch = async (_url, init) => {
    const [command, script, keys, ...args] = JSON.parse(String(init?.body));
    assert.equal(command, 'EVAL');
    if (keys === 2) {
      assert.match(script, /current and cjson.decode\(current\).status ~= 'rejected'/);
      if (current.status === 'rejected') current = JSON.parse(args[2]);
      return Response.json({ result: JSON.stringify(current) });
    }
    const owner = args[1];
    const record = JSON.parse(args[2]);
    assert.match(script, /current.owner ~= ARGV\[1\]/);
    if (current.status !== 'pending' || current.owner !== owner) return Response.json({ result: 0 });
    current = record;
    return Response.json({ result: 1 });
  };
  const first = new UpstashRestQuoteStore('https://redis.example', 'test', adapter);
  const second = new UpstashRestQuoteStore('https://redis.example', 'test', adapter);
  const pending = { ...current, status: 'pending' as const, owner: 'first-owner' };
  const attempts = await Promise.all([
    first.tryAcquireIdempotency('fingerprint', pending, 1),
    second.tryAcquireIdempotency('fingerprint', { ...pending, owner: 'second-owner' }, 1),
  ]);
  assert.equal(attempts.filter((result) => result.acquired).length, 1);
  await assert.rejects(first.updateIdempotency('fingerprint', { ...pending, owner: 'prior-owner', status: 'dispatched' }, 2));
  const expired = await second.tryAcquireIdempotency('fingerprint', { ...pending, owner: 'another-owner' }, 101);
  assert.equal(expired.acquired, false);
  if (!expired.acquired) assert.equal(expired.existing.status, 'uncertain');
});

test('a Redis connection failure cannot acquire a reservation', async () => {
  const store = new UpstashRestQuoteStore('https://redis.example', 'test', async (_url, init) => {
    assert.ok(init?.signal);
    throw new Error('Redis offline');
  });
  await assert.rejects(store.tryAcquireIdempotency('fingerprint', {
    referenceId: 'test', owner: 'test-owner', status: 'pending', submittedAt: '', expiresAt: 100,
  }, 1), /Redis offline/);
});
