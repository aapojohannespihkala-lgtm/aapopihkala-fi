import assert from 'node:assert/strict';
import test from 'node:test';
import {
  D_DOOR_POSE_SPECS, D_CABINET_POSE_SPECS, D_DOOR_HANDLE_TRIAL, dInteractionRingVisible, dDoorHandleToggleTarget, dDoorHandleTurn, dDoorPoseDelta, dDoorPosePoint, resolveDDoorPoses, createDDoorPosePresentation,
} from './privateModelDDoorPoses.mjs';

const spec = key => D_DOOR_POSE_SPECS.find(item => item.key === key);
const near = (actual, expected) => actual.forEach((value, i) => assert.ok(Math.abs(value - expected[i]) < 1e-6, `${actual} vs ${expected}`));

test('door table follows Astra D-Y-3012-ASENNOT: 11 doors, no duplicated node, fixed frames and thresholds left out', () => {
  assert.equal(D_DOOR_POSE_SPECS.length, 11);
  const nodes = D_DOOR_POSE_SPECS.flatMap(item => item.nodes);
  assert.equal(new Set(nodes).size, nodes.length);
  for (const fixed of [23789, 23781, 24237, 24243, 25020, 25015, 23755]) assert.equal(nodes.includes(fixed), false);
});

test('main door and storage door never open together', () => {
  assert.equal(dDoorPoseDelta(spec('paaovi'), 'open'), 90);
  assert.equal(dDoorPoseDelta(spec('varasto'), 'open'), 0);
  assert.equal(dDoorPoseDelta(spec('paaovi'), 'storage'), 0);
  assert.equal(dDoorPoseDelta(spec('varasto'), 'storage'), -90);
  assert.equal(dDoorPoseDelta(spec('terassi'), 'storage'), 90);
  assert.equal(dDoorPoseDelta(spec('h4'), 'storage'), 0);
});

test('hall cabinets: seven doors at X 5645, 3-6 limited to 80 and 7 to 82', () => {
  assert.equal(D_CABINET_POSE_SPECS.length, 7);
  assert.deepEqual(D_CABINET_POSE_SPECS.map(item => dDoorPoseDelta(item, 'open')), [-90, -90, 80, -80, 80, -80, 82]);
  // Cabinet 6 turns about the edge away from its pull (R190d n24011 Y 5595.5-6088.5, n20964 at Y 5659-5673).
  assert.equal(D_CABINET_POSE_SPECS[5].axis[1], 6088.5);
  for (const item of D_CABINET_POSE_SPECS) assert.equal(item.axis[0], 5645);
});

test('model pose never moves; closed/open deltas match the documented directions', () => {
  for (const item of D_DOOR_POSE_SPECS) assert.equal(dDoorPoseDelta(item, 'model'), 0);
  assert.equal(dDoorPoseDelta(spec('ph'), 'open'), -90);
  assert.equal(dDoorPoseDelta(spec('sauna'), 'open'), 80);
  assert.equal(dDoorPoseDelta(spec('h3'), 'closed'), -90);
  assert.equal(dDoorPoseDelta(spec('h4'), 'closed'), 90);
  assert.equal(dDoorPoseDelta(spec('wc-2f'), 'closed'), -90);
  assert.equal(dDoorPoseDelta(spec('h4'), 'open'), 0);
});

test('closing reproduces the documented closed leaves (G1 mm)', () => {
  // ylä-WC open leaf corner (4438, 6149) closes to X 5024, Y 6735.
  near(dDoorPosePoint(spec('wc-2f'), 'closed', [4438, 6149, 2773]), [5024, 6735, 2773]);
  // H4 open leaf far end (3446.5, 8205) closes towards X 2616.5.
  near(dDoorPosePoint(spec('h4'), 'closed', [3446.5, 8204, 0]), [3447.5 - 830, 7374 - 1, 0]);
  // PH closed leaf south end (3820.5, 4175) opens west into the corridor.
  near(dDoorPosePoint(spec('ph'), 'open', [3814.5, 4175, 20]), [3112, 4877.5, 20]);
});

test('resolver needs the verified scene and every node of a door', () => {
  const make = (index, name, children = []) => ({ index, name, children, parent: null });
  const scene = make(-1, 'scene');
  const objects = spec('wc-2f').nodes.map(node => make(node, node === 24699 ? 'D2F_WC_DOOR_LEAF_X' : 'x'));
  for (const object of objects) { object.parent = scene; scene.children.push(object); }
  scene.traverse = fn => { fn(scene); scene.children.forEach(fn); };
  const associations = new Map(objects.map(object => [object, { nodes: object.index }]));
  const nodes = [];
  for (const object of objects) nodes[object.index] = { name: object.name };
  const gltf = { parser: { json: { nodes }, associations }, scenes: { 1544: scene } };
  const sha = 'a'.repeat(64);
  const resolved = resolveDDoorPoses(gltf, scene, 1544, sha, sha, () => true);
  assert.deepEqual(resolved.doors.map(door => door.spec.key), ['wc-2f']);
  assert.equal(resolveDDoorPoses(gltf, scene, 1544, sha, 'b'.repeat(64), () => true), null);
  assert.equal(resolveDDoorPoses(gltf, scene, 1544, sha, sha, () => false), null);
  nodes[24699].name = 'OTHER';
  assert.equal(resolveDDoorPoses(gltf, scene, 1544, sha, sha, () => true), null);
});

test('presentation with no source is inert', () => {
  const pose = createDDoorPosePresentation(null);
  assert.equal(pose.apply('open'), 0);
  assert.equal(pose.doorCount, 0);
  pose.dispose();
  assert.equal(pose.mode, 'model');
});

import { D_BALCONY_GLASS, dBalconyGlassMove, dBalconyGlassPoint, createDBalconyGlassPresentation } from './privateModelDDoorPoses.mjs';

test('balcony glazing: closed moves nothing, one turns only the west pane, the stack matches Astra', () => {
  assert.equal(D_BALCONY_GLASS.nodes.length, 8);
  for (let k = 0; k < 8; k += 1) assert.equal(dBalconyGlassMove(k, 'closed'), null);
  assert.ok(dBalconyGlassMove(0, 'one'));
  for (let k = 1; k < 8; k += 1) assert.equal(dBalconyGlassMove(k, 'one'), null);
  const points = [];
  for (let k = 0; k < 8; k += 1) {
    const x0 = 253.5 + 754.992631 * k;
    for (const x of [x0, x0 + 749.063]) for (const y of [-1573, -1565]) points.push(dBalconyGlassPoint(k, 'stacked', [x, y, 4595]));
  }
  const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
  assert.ok(Math.abs(Math.min(...xs) - 254.5) < 0.1 && Math.abs(Math.max(...xs) - 572.3) < 0.1);
  assert.ok(Math.abs(Math.min(...ys) + 1575.6) < 0.1 && Math.abs(Math.max(...ys) + 738.5) < 0.1);
  // The west pane's turn is the same in "one" and "stacked" (its axis does not move).
  assert.deepEqual(dBalconyGlassPoint(0, 'one', [1002.6, -1565, 0]), dBalconyGlassPoint(0, 'stacked', [1002.6, -1565, 0]));
});

test('glazing presentation with no source is inert', () => {
  const glass = createDBalconyGlassPresentation(null, () => null);
  assert.equal(glass.apply('stacked'), 0);
  glass.dispose();
  assert.equal(glass.mode, 'closed');
});

test('interaction rings: on screen within reach; click toggles a door between closed and open', () => {
  assert.equal(dInteractionRingVisible({ distanceM: 3, onScreen: true }), true);
  assert.equal(dInteractionRingVisible({ distanceM: 7, onScreen: true }), false);
  assert.equal(dInteractionRingVisible({ distanceM: 3, onScreen: false }), false);
  const h4 = D_DOOR_POSE_SPECS.find(item => item.key === 'h4');
  // H4 is open (90) in the model pose: closing turns +90 (sign -1), opening returns to 0.
  assert.equal(dDoorHandleToggleTarget(h4, 0), 90);
  assert.equal(dDoorHandleToggleTarget(h4, 90), 0);
  const cabinet = D_CABINET_POSE_SPECS[0];
  assert.equal(dDoorHandleToggleTarget(cabinet, 0), -90);
  assert.equal(dDoorHandleToggleTarget(cabinet, -90), 0);
  assert.equal(dDoorHandleTurn(0, 90, 0), 0);
  assert.equal(dDoorHandleTurn(0, 90, 0.5), 45);
  assert.equal(dDoorHandleTurn(0, 90, 1), 90);
});

import { D_DOOR_POSE_R190F, dDoorPoseSpecsFor, hasR190fDoorFit } from './privateModelDDoorPoses.mjs';

test('R190f door fit: new axes close the 845/845/645 leaves onto Astra D-Y-3112-R190F; older models keep theirs', () => {
  const json = { nodes: [] };
  json.nodes[25869] = { name: 'D2F_WC_LEVER_SIDE_M__R33_WCDOOR_COW__IKK2612' };
  json.nodes[25870] = { name: 'D2F_WC_LEVER_SIDE_P__R33_WCDOOR_COW__IKK2612' };
  assert.equal(hasR190fDoorFit(json), true);
  assert.equal(hasR190fDoorFit({ nodes: [] }), false);
  assert.equal(dDoorPoseSpecsFor({ nodes: [] }), D_DOOR_POSE_SPECS);
  const fit = key => dDoorPoseSpecsFor(json).find(item => item.key === key);
  assert.deepEqual(fit('wc-2f').nodes, [24699, 25869, 25870]);
  assert.deepEqual(fit('h3').nodes, spec('h3').nodes);
  // 90-degree wide-face corners (Astra table) close to the owner-measured closed leaves.
  near(dDoorPosePoint(fit('h3'), 'closed', [3711.5, 8235, 0]), [4551.5, 7373, 0]);
  near(dDoorPosePoint(fit('h3'), 'closed', [3711.5, 7390, 0]), [3706.5, 7373, 0]);
  near(dDoorPosePoint(fit('h4'), 'closed', [3434.5, 8235, 0]), [2606.5, 7361, 0]);
  near(dDoorPosePoint(fit('wc-2f'), 'closed', [4304, 6124.5, 0]), [4966, 6764.5, 0]);
  near(dDoorPosePoint(fit('wc-2f'), 'closed', [4949, 6124.5, 0]), [4966, 6119.5, 0]);
  assert.equal(Object.keys(D_DOOR_POSE_R190F).length, 3);
});
