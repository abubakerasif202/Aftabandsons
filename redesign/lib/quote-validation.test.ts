import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateQuotePayload,
  formatReferenceId,
  buildWhatsAppQuoteUrl,
  buildMailtoQuoteUrl,
} from './quote-validation';

test('validateQuotePayload rejects empty required fields without substituting fallbacks', () => {
  const res = validateQuotePayload({
    name: '',
    email: '',
    service: '',
    pickup: '',
    delivery: '',
    details: '',
  });
  assert.equal(res.valid, false);
  assert.ok(res.fieldErrors.name);
  assert.ok(res.fieldErrors.email);
  assert.ok(res.fieldErrors.service);
  assert.ok(res.fieldErrors.pickup);
  assert.ok(res.fieldErrors.delivery);
  assert.ok(res.fieldErrors.details);
  assert.equal(res.normalized, undefined);
});

test('validateQuotePayload rejects invalid email format', () => {
  const res = validateQuotePayload({
    name: 'Alex Morgan',
    email: 'invalid-email',
    service: 'bdouble',
    pickup: 'Truganina VIC 3029',
    delivery: 'Eastern Creek NSW 2766',
    details: '22 pallets of commercial building supplies',
  });
  assert.equal(res.valid, false);
  assert.match(res.error ?? '', /valid commercial email/i);
});

test('validateQuotePayload normalizes valid commercial quote input', () => {
  const res = validateQuotePayload({
    name: '  Alex Morgan  ',
    email: ' ops@freightco.com.au ',
    phone: ' +61 412 345 678 ',
    service: 'BDOUBLE',
    pickup: ' Truganina VIC 3029 ',
    delivery: ' Eastern Creek NSW 2766 ',
    date: '2026-08-15',
    dimensions: '22 pallets, 19t',
    details: '  Curtain-sider dock load, ready 06:00  ',
  });
  assert.equal(res.valid, true);
  assert.equal(res.normalized?.service, 'bdouble');
  assert.equal(res.normalized?.name, 'Alex Morgan');
  assert.equal(res.normalized?.email, 'ops@freightco.com.au');
  assert.equal(res.normalized?.details, 'Curtain-sider dock load, ready 06:00');
});

test('formatReferenceId produces deterministic AS-XXXXXX format', () => {
  assert.equal(formatReferenceId(12345), 'AS-112345');
  assert.match(formatReferenceId(), /^AS-\d{6}$/);
});

test('dispatch helper links encode reference ID and route details', () => {
  const res = validateQuotePayload({
    name: 'Sam Patel',
    email: 'sam@warehouse.com.au',
    service: 'interstate',
    pickup: 'Melbourne VIC',
    delivery: 'Brisbane QLD',
    details: 'Full trailer commercial freight',
  });
  assert.equal(res.valid, true);
  const wa = buildWhatsAppQuoteUrl('AS-554321', res.normalized!);
  const mail = buildMailtoQuoteUrl('AS-554321', res.normalized!);
  assert.ok(wa.startsWith('https://wa.me/61448747518?text='));
  assert.ok(wa.includes('AS-554321'));
  assert.ok(mail.startsWith('mailto:admin@aftabandsons.com.au?subject='));
  assert.ok(mail.includes('Melbourne'));
});
