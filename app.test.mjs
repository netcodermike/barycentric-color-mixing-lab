import assert from 'node:assert/strict';
import test from 'node:test';
import { barycentric, closestProbe, mixColor } from './app.mjs';

const triangle = [[0, 0], [3, 0], [0, 3]];

test('each vertex has a pure weight and the centroid has equal weights', () => {
  triangle.forEach((point, index) => assert.deepEqual(
    barycentric(point, triangle), triangle.map((_, axis) => +(axis === index)),
  ));
  const center = barycentric([1, 1], triangle);
  assert.ok(center.every(weight => Math.abs(weight - 1 / 3) < 1e-12));
});

test('valid barycentric weights are independent of triangle scale', () => {
  const tiny = [[0, 0], [3e-8, 0], [0, 3e-8]];
  const center = barycentric([1e-8, 1e-8], tiny);
  assert.ok(center.every(weight => Math.abs(weight - 1 / 3) < 1e-12));
  assert.throws(() => barycentric([0, 1], [[0, 0], [1, 1], [2, 2]]), RangeError);
});

test('outside points project to the nearest edge or vertex', () => {
  assert.deepEqual(closestProbe([1, -3], triangle), [1, 0]);
  assert.deepEqual(closestProbe([6, -4], triangle), [3, 0]);
  assert.deepEqual(closestProbe([1, 1], triangle), [1, 1]);
});

test('linear blending yields a brighter half-white than encoded blending', () => {
  const colors = ['#000000', '#ffffff', '#000000'];
  assert.equal(mixColor(colors, [.5, .5, 0], 'srgb'), '#808080');
  assert.equal(mixColor(colors, [.5, .5, 0], 'linear'), '#bcbcbc');
  assert.throws(() => mixColor(colors, [1, 1, 1], 'srgb'), RangeError);
});
