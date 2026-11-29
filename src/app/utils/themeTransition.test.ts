import test from 'node:test';
import assert from 'node:assert/strict';
import {computeSweepGeometry} from './themeTransition';

test('computeSweepGeometry computes center and farthest corner radius', () => {
  const geom = computeSweepGeometry(
    {left: 1300, top: 10, width: 42, height: 42},
    {width: 1440, height: 900},
  );
  assert.equal(geom.x, 1321);
  assert.equal(geom.y, 31);
  // Farthest corner is bottom-left (0, 900): hypot(1321, 869) = ~1581.2 -> ceil 1582
  assert.equal(geom.radius, Math.ceil(Math.hypot(1321, 869)));
});

test('computeSweepGeometry provides sensible fallback when rect is missing', () => {
  const geom = computeSweepGeometry(null, {width: 390, height: 844});
  assert.ok(geom.x > 0 && geom.x < 390);
  assert.ok(geom.y > 0 && geom.y < 844);
  assert.ok(geom.radius >= 844);
});
