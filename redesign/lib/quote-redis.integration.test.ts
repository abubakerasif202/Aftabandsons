import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { promisify } from 'node:util';
import { UpstashRestQuoteStore, type QuoteIdempotencyRecord } from './quote-store';

const socket = process.env.AFTAB_TEST_REDIS_SOCKET;
const exec = promisify(execFile);

test('quote Lua coordination works against isolated local Redis', { skip: !socket }, async () => {
  assert.ok(typeof socket === 'string' && socket.startsWith('/') && existsSync(socket), 'Provide the dedicated local Redis socket');
  const run = async (...args: string[]) => {
    const { stdout, stderr } = await exec(process.env.AFTAB_TEST_REDIS_CLI || 'redis-cli',
      ['-s', socket, '--json', ...args], { timeout: 3500 });
    if (stderr || stdout.startsWith('error:')) throw new Error('Local Redis rejected command');
    return JSON.parse(stdout.trim());
  };
  const bridge: typeof fetch = async (_url, init) => {
    const command = JSON.parse(String(init?.body)) as (string | number)[];
    return Response.json({ result: await run(...command.map(String)) });
  };
  const store = new UpstashRestQuoteStore('https://isolated.invalid', 'synthetic', bridge);
  const key = randomUUID();
  const clientKey = randomUUID();
  const makePending = (): QuoteIdempotencyRecord => ({
    owner: randomUUID(), clientKey, referenceId: randomUUID(), status: 'pending',
    expiresAt: Date.now() + 1000, submittedAt: new Date().toISOString(),
  });
  const first = makePending();
  const second = makePending();
  const immediate = await Promise.all([
    store.tryAcquireIdempotency(key, first, Date.now()),
    store.tryAcquireIdempotency(key, second, Date.now()),
  ]);
  assert.equal(immediate.filter((result) => result.acquired).length, 1);
  const original = immediate.find((result) => result.acquired)!.record;
  await assert.rejects(store.tryAcquireIdempotency(randomUUID(), makePending(), Date.now()));
  await store.updateIdempotency(key, { ...original, status: 'rejected' }, Date.now());

  const retries = await Promise.all(Array.from({ length: 8 }, () =>
    store.tryAcquireIdempotency(key, makePending(), Date.now())));
  assert.equal(retries.filter((result) => result.acquired).length, 1);
  const winner = retries.find((result) => result.acquired)!.record;
  await assert.rejects(store.updateIdempotency(key, { ...original, status: 'dispatched' }, Date.now()));
  const abandoned = await store.tryAcquireIdempotency(key, makePending(), winner.expiresAt + 1);
  assert.equal(abandoned.acquired, false);
  if (!abandoned.acquired) assert.equal(abandoned.existing.status, 'uncertain');
  const redisKey = `aftab:{quote}:idem:${key}`;
  assert.equal(await run('PTTL', redisKey), -1);

  await store.updateIdempotency(key, { ...winner, status: 'dispatched' }, Date.now());
  assert.ok(await run('PTTL', redisKey) > 29 * 86400000);
  const limits = await Promise.all(Array.from({ length: 12 }, () =>
    store.checkRateLimit(key, 12_345, 4, 60_000)));
  assert.equal(limits.filter((result) => result.allowed).length, 4);
  assert.ok(await run('PTTL', `aftab:quote:rl:${key}:0`) > 0);
  assert.match(JSON.stringify(await run('CONFIG', 'GET', 'maxmemory-policy')), /noeviction/);
  assert.match(JSON.stringify(await run('CONFIG', 'GET', 'appendonly')), /yes/);
});

test('Redis REST deadline extends through response bodies and fails closed', async () => {
  const { createServer } = await import('node:http');
  const server = createServer((_request, response) => {
    response.writeHead(200, { 'content-type': 'application/json' });
    response.write('{"result":');
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  assert.ok(address && typeof address === 'object');
  const store = new UpstashRestQuoteStore(`http://127.0.0.1:${address.port}`, 'synthetic');
  try {
    await assert.rejects(store.checkRateLimit('timeout-test', Date.now(), 2, 60_000),
      (error: unknown) => error instanceof Error && ['AbortError', 'TimeoutError'].includes(error.name));
  } finally {
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});
