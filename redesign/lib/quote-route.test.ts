import assert from 'node:assert/strict';
import test from 'node:test';
import { NextRequest } from 'next/server';
import { POST } from '../app/api/quote/route';

test('quote endpoint rejects cross-site browser requests before coordination', async () => {
  const response = await POST(new NextRequest('https://example.test/api/quote', {
    method: 'POST', headers: { 'content-type': 'application/json', 'sec-fetch-site': 'cross-site' }, body: '{}',
  }));
  assert.equal(response.status, 403);
});

test('quote endpoint accepts only the form JSON media type', async () => {
  const response = await POST(new NextRequest('https://example.test/api/quote', {
    method: 'POST', headers: { 'content-type': 'text/plain' }, body: '{}',
  }));
  assert.equal(response.status, 415);
});
