import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HERO_SCROLL_PROFILES,
  evaluateConvoyTransformAtProgress,
  isOverscanSafe,
} from './hero-scroll-motion';

test('desktop and compact convoy keyframes remain edge-sealed across full scroll range', () => {
  for (const [name, profile] of Object.entries(HERO_SCROLL_PROFILES)) {
    for (let step = 0; step <= 20; step += 1) {
      const progress = step / 20;
      const frame = evaluateConvoyTransformAtProgress(profile, progress);
      assert.equal(
        isOverscanSafe(frame, profile.bleedXPercent, profile.bleedYPercent),
        true,
        `${name} profile exposed edge gap at progress=${progress}`
      );
    }
  }
});

test('desktop convoy scales up monotonically and shifts smoothly along the highway vector', () => {
  const profile = HERO_SCROLL_PROFILES.desktop;
  const atStart = evaluateConvoyTransformAtProgress(profile, 0);
  const atMid = evaluateConvoyTransformAtProgress(profile, profile.midSplitRatio);
  const atEnd = evaluateConvoyTransformAtProgress(profile, 1);

  assert.ok(atStart.scale < atMid.scale && atMid.scale < atEnd.scale);
  assert.ok(atStart.xPercent > atMid.xPercent && atMid.xPercent > atEnd.xPercent);
  assert.ok(atStart.yPercent < atMid.yPercent && atMid.yPercent < atEnd.yPercent);
});

test('evaluateConvoyTransformAtProgress clamps out-of-range scroll progress safely', () => {
  const profile = HERO_SCROLL_PROFILES.desktop;
  assert.deepEqual(
    evaluateConvoyTransformAtProgress(profile, -0.5),
    profile.convoy.start
  );
  assert.deepEqual(
    evaluateConvoyTransformAtProgress(profile, 1.8),
    profile.convoy.end
  );
});

test('isOverscanSafe detects excessive unbleeded horizontal shift', () => {
  const unsafeFrame = { scale: 1.0, xPercent: -14, yPercent: 0, rotation: 0 };
  assert.equal(isOverscanSafe(unsafeFrame, 4, 4), false);
});
