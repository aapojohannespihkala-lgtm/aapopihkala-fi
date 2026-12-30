import assert from 'node:assert/strict';
import test from 'node:test';
import { D_INTERACTION_PARTS, D_INTERACTION_EFFECTS, dInteractionLocalMatrix, dInteractionEase, g1ToGltf } from './privateModelDInteractions.mjs';

const apply = (m, [x, y, z]) => [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]];
const toG1 = ([x, y, z]) => [x * 1000, -z * 1000, y * 1000];
const near = (a, b, eps = 1e-6) => a.forEach((v, i) => assert.ok(Math.abs(v - b[i]) < eps, `${a} vs ${b}`));

test('Astra ASENNOT2 batch 1: five parts and three effects with ring anchors', () => {
  assert.deepEqual(D_INTERACTION_PARTS.map((p) => p.key), ['uuni', 'varasto-rasia-vasen', 'varasto-rasia-oikea', 'pa1-yla', 'pa1-ala']);
  assert.deepEqual(D_INTERACTION_EFFECTS.map((e) => e.key), ['savo-valo', 'savo-imu', 'ilp']);
  for (const part of D_INTERACTION_PARTS) assert.equal(part.ring.length, 3);
});

test('oven door RY(4476 3008) +90: the top of the door turns down and towards +X', () => {
  const oven = D_INTERACTION_PARTS[0];
  const top = [4476, 3100, 3408]; // 400 mm above the hinge line
  near(toG1(apply(dInteractionLocalMatrix(oven, 1), g1ToGltf(top))), [4876, 3100, 3008], 1e-6);
  near(toG1(apply(dInteractionLocalMatrix(oven, 0), g1ToGltf(top))), top, 1e-9);
});

test('storage socket cover RY +100 swings its lower edge towards -X; drawers slide -X', () => {
  const flap = D_INTERACTION_PARTS[1];
  const low = toG1(apply(dInteractionLocalMatrix(flap, 1), g1ToGltf([2403.5, 10601, 2144])));
  assert.ok(low[0] < 2403.5 - 90);
  const drawer = D_INTERACTION_PARTS[3];
  near(toG1(apply(dInteractionLocalMatrix(drawer, 0.5), g1ToGltf([5776, 6250, 3562.3]))), [5636, 6250, 3562.3], 1e-6);
});

test('ease is smoothstep', () => {
  assert.equal(dInteractionEase(0), 0); assert.equal(dInteractionEase(0.5), 0.5); assert.equal(dInteractionEase(1), 1);
});
