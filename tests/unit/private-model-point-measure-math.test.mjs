import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {
  createPointMeasureOverlay,
  formatPointMeasureFi,
  measureBetweenPoints,
} from '../../src/scripts/privateModelPointMeasure.ts';

// Synthetic coordinates only. These are model metres, not site measurements.
const p = (x, y, height) => ({ xM: x, yM: y, sourceHeightYUpM: height });

test('T73 two-point measurement computes true 3D metres from G1 XY and Y-up height', () => {
  const result = measureBetweenPoints(p(1, 2, 3), p(4, 6, 15));
  assert.deepEqual(result, {
    dxM: 3, dyM: 4, dzM: 12, horizontalM: 5, distanceM: 13,
  });
  assert.equal(Object.isFrozen(result), true);
  const inverse = measureBetweenPoints(p(4, 6, 15), p(1, 2, 3));
  assert.deepEqual(inverse, {
    dxM: -3, dyM: -4, dzM: -12, horizontalM: 5, distanceM: 13,
  });
  assert.equal(measureBetweenPoints(p(1, 2, 3), p(1, 2, 3)).distanceM, 0);
});

test('T73 Finnish label preserves signed height and millimetre display precision', () => {
  assert.deepEqual(formatPointMeasureFi(measureBetweenPoints(
    p(1, 2, 3), p(4, 6, -9),
  )), {
    main: '13,000 m',
    detail: 'vaaka 5,000 m · ΔZ −12,000 m · ΔX +3,000 · ΔY +4,000',
  });
  const tiny = formatPointMeasureFi(measureBetweenPoints(
    p(0, 0, 0), p(-0.00000001, 0, 0),
  ));
  assert.equal(tiny.main, '0,000 m');
  assert.match(tiny.detail, /ΔX \+0,000/);
});

test('T73 markers are presentation-only children of scene, never pickable model geometry', () => {
  const scene = new THREE.Scene();
  const modelRoot = new THREE.Group();
  scene.add(modelRoot);
  const overlay = createPointMeasureOverlay(scene);
  const group = scene.children.find(child => child.name === 'POINT_MEASURE_OVERLAY');
  assert.ok(group);
  assert.equal(group.parent, scene);
  assert.equal(modelRoot.children.includes(group), false);
  assert.equal(group.userData.PresentationOnly, true);
  assert.equal(group.visible, false);

  const line = group.children.find(child => child.isLine);
  const markers = group.children.find(child => child.isPoints);
  assert.ok(line && markers);
  const a = p(2, 3, 5);
  const b = p(8, 6, 9);
  overlay.show(a, null);
  assert.equal(group.visible, true);
  assert.equal(markers.geometry.drawRange.count, 1);
  assert.equal(line.visible, false);
  assert.deepEqual(Array.from(markers.geometry.attributes.position.array.slice(0, 3)), [2, 5, -3]);
  overlay.show(a, b);
  assert.equal(markers.geometry.drawRange.count, 2);
  assert.equal(line.visible, true);
  assert.deepEqual(Array.from(line.geometry.attributes.position.array.slice(0, 6)),
    [2, 5, -3, 8, 9, -6]);
  overlay.clear();
  assert.equal(group.visible, false);
  assert.equal(modelRoot.children.length, 0);
});
