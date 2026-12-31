import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {
  createDInteractionPresentation,
  resolveDInteractions,
  hasR190gInteractionFit,
  D_INTERACTION_PARTS,
  splitTriangles,
} from '../../src/scripts/privateModelDInteractions.mjs';
import { dDoorPoseSpecsFor, hasR190gDoorFit } from '../../src/scripts/privateModelDDoorPoses.mjs';

const rows = [
  ['n21', 25877, 23719, [2661, 10598, 3722.5], [2450, 10558, 4285], [2663.75, 10383.26, 4285]],
  ['n22', 25878, 23720, [5546, 10598, 3722.5], [5335, 10558, 4285], [5548.75, 10383.26, 4285]],
  ['s2', 25879, 23722, [3954, 212, 3322.5], [4165, 252, 4085], [3951.25, 426.74, 4085]],
  ['n1', 25880, 23723, [5587, 8902, 913], [5370, 8862, 1475], [5588.71, 8681.35, 1475]],
  ['s1', 25881, 23724, [893, 210, 930], [1110, 250, 1490], [891.29, 430.65, 1490]],
  ['terassi-kansi', 25893, 11558, [550, -130, 1115], [550, -160, 1017], [584, -240, 1139.5]],
  ['parveke-kansi', 25907, 11572, [540, -130, 3885], [540, -160, 3787], [574, -240, 3909.5]],
];
function fixture(top = false) {
  const root = new THREE.Group(),
    nodes = [],
    associations = new Map(),
    objects = new Map();
  root.position.set(1, 2, -3);
  root.rotation.y = 0.41;
  function add(id, name, source, present = true) {
    nodes[id] = { name, extras: { IKK2612COW: { sourceNode: source } } };
    if (!present) return;
    const o = new THREE.Group();
    o.name = name;
    o.position.set(0.03, 0.07, -0.2);
    root.add(o);
    objects.set(id, o);
    associations.set(o, { nodes: id });
  }
  for (const [k, id, src, pivot] of rows) {
    const lid = id >= 25893;
    const present = !top || !['s1', 'n1', 'terassi-kansi'].includes(k);
    const prefix = lid ? 'D_' + pivot[2] : 'D_' + k.toUpperCase();
    add(id, prefix + (lid ? '_CLOSED_COMMON_WEATHER_FLAP' : '_VENT_LEAF_AND_HANDLE') + '__R190g', src, present);
    if (lid) add(id + 1, prefix + '_FIXED_FLAP_PIN__R190g', src + 1, present);
    else add(src, 'frame', 0, present);
  }
  add(25869, 'D2F_WC_LEVER_SIDE_M', 0);
  add(25870, 'D2F_WC_LEVER_SIDE_P', 0);
  add(25910, 'D_2F_H3_MOVING_HINGE_LINKS__R190g', 24701);
  add(25911, 'D_2F_H4_MOVING_HINGE_LINKS__R190g', 24382);
  root.updateMatrixWorld(true);
  const json = { nodes };
  const args = [{ scenes: [root], parser: { json, associations } }, root, 0, 'same', 'same', () => true];
  return { root, json, objects, args };
}
const close = (u, v, eps = 1e-8) => assert.ok(u.distanceTo(v) < eps, u.toArray() + ' vs ' + v.toArray());
const point = ([x, y, z]) => new THREE.Vector3(x / 1000, z / 1000, -y / 1000);
for (const [key, id, src, axis, grip, end] of rows)
  test('R190g ' + key, () => {
    const { root, objects, args } = fixture();
    const part = createDInteractionPresentation(THREE, resolveDInteractions(...args));
    const obj = objects.get(id),
      fixed = objects.get(id >= 25893 ? id + 1 : src);
    const original = obj.matrix.clone(),
      stationary = fixed.matrixWorld.clone();
    assert.deepEqual(
      part.part(key).objects.map((o) => o.uuid),
      [obj.uuid],
    );
    const world = (v) => point(v).applyMatrix4(root.matrixWorld);
    close(part.ringWorld(key, 0), world(grip));
    close(part.ringWorld(key, 1), world(end), 0.00002);
    for (const f of [0.5, 1, 1, 0, 1]) {
      assert.equal(part.set(key, f), true);
      const pivot = point(axis),
        lid = id >= 25893;
      const rot = lid ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      const p = new THREE.Vector3(0.08, -0.12, 0.42);
      const wanted = p
        .clone()
        .applyMatrix4(original)
        .sub(pivot)
        .applyAxisAngle(rot, ((lid ? -90 : 80) * f * Math.PI) / 180)
        .add(pivot)
        .applyMatrix4(root.matrixWorld);
      close(p.applyMatrix4(obj.matrixWorld), wanted);
      assert.ok(fixed.matrixWorld.equals(stationary));
      if (!f) assert.ok(obj.matrix.equals(original));
    }
    part.dispose();
    assert.ok(obj.matrix.equals(original));
  });
test('2F, old model, missing pin, stale name, invalid source, SHA and receipt', () => {
  const a = fixture(true);
  assert.deepEqual(
    resolveDInteractions(...a.args).parts.map((p) => p.spec.key),
    ['n21', 'n22', 's2', 'parveke-kansi'],
  );
  assert.equal(hasR190gInteractionFit({ nodes: a.json.nodes.slice(0, 25872) }), false);
  a.root.remove(a.objects.get(25908));
  assert.equal(resolveDInteractions(...a.args).parts.length, 3);
  const b = fixture();
  b.json.nodes[25877].name = 'other';
  assert.equal(resolveDInteractions(...b.args), null);
  const c = fixture();
  c.json.nodes[25907].extras.IKK2612COW.sourceNode = 0;
  assert.equal(resolveDInteractions(...c.args), null);
  const d = fixture();
  d.args[4] = 'other';
  assert.equal(resolveDInteractions(...d.args), null);
  d.args[4] = 'same';
  d.args[5] = () => false;
  assert.equal(resolveDInteractions(...d.args), null);
});
test('moving hinge links only on the matching model', () => {
  const { json } = fixture();
  const ids = (k) => dDoorPoseSpecsFor(json).find((s) => s.key === k).nodes;
  assert.ok(hasR190gDoorFit(json));
  assert.deepEqual(ids('h3'), [24697, 24701, 24705, 25910]);
  assert.deepEqual(ids('h4'), [24698, 24382, 24383, 25911]);
  assert.deepEqual(ids('wc-2f'), [24699, 25869, 25870]);
  json.nodes.length = 25872;
  assert.deepEqual(ids('h3'), [24697]);
  assert.deepEqual(ids('h4'), [24698, 24382, 24383]);
});
for (const indexed of [true, false])
  for (const reverse of [true, false])
    test('PA1 exact original ranges, indexed=' + indexed + ' reverse=' + reverse, () => {
      const root = new THREE.Group(),
        g = new THREE.BufferGeometry(),
        v = new Float32Array(340 * 9);
      for (let i = 0; i < 1020; i++) v[3 * i] = Math.floor(i / 3);
      g.setAttribute('position', new THREE.BufferAttribute(v, 3));
      if (indexed) g.setIndex(Array.from({ length: 1020 }, (_, i) => i));
      const shared = new THREE.Mesh(g),
        outside = new THREE.Mesh(g);
      root.add(shared, outside);
      const parts = D_INTERACTION_PARTS.filter((s) => s.key.startsWith('pa1-')).map((spec) => ({
        spec,
        pieces: [{ object: shared, tris: spec.parts[1].tris }],
      }));
      if (reverse) parts.reverse();
      const app = createDInteractionPresentation(THREE, { root, parts });
      const all = Array.from({ length: 340 }, (_, i) => i);
      const ids = (o) =>
        Array.from({ length: o.geometry.attributes.position.count / 3 }, (_, i) =>
          o.geometry.attributes.position.getX(3 * i),
        );
      const upper = app.part('pa1-yla').objects[0],
        lower = app.part('pa1-ala').objects[0];
      assert.deepEqual(ids(upper), all.slice(142, 262));
      assert.deepEqual(ids(lower), all.slice(262, 310));
      assert.deepEqual(ids(shared), all.slice(0, 142).concat(all.slice(310)));
      assert.equal(outside.geometry, g);
      app.set('pa1-ala', 1);
      assert.equal(lower.position.x, -0.22);
      assert.equal(upper.position.x, 0);
      let disposed = 0;
      for (const o of [shared, lower, upper]) o.geometry.addEventListener('dispose', () => disposed++);
      app.dispose();
      app.dispose();
      assert.equal(disposed, 3);
      assert.equal(shared.geometry, g);
      assert.equal(root.children.length, 2);
      assert.throws(() => splitTriangles(THREE, g, 262, 340), RangeError);
    });
