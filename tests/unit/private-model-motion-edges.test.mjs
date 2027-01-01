import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import { createMotionEdges } from '../../src/scripts/privateModelMotionEdges.mjs';
import {
  createDInteractionEffect,
  D_INTERACTION_EFFECTS,
  g1ToGltf,
} from '../../src/scripts/privateModelDInteractions.mjs';

test('motion overlay follows only moving meshes, never duplicates an old pose', () => {
  const parent = new T.Group(),
    layer = new T.Group(),
    leaf = new T.Group();
  const box = new T.BoxGeometry(1, 2, 0.1);
  const a = new T.Mesh(box),
    b = new T.Mesh(box),
    c = new T.Mesh(box);
  parent.add(leaf, b, c);
  leaf.add(a);
  parent.updateMatrixWorld(true);
  const edges = createMotionEdges(T, layer, (depthTest) => new T.LineBasicMaterial({ depthTest }), 30);
  assert.deepEqual(edges.bind([a, b, c], [leaf, a, b], true), [c]);
  assert.equal(edges.segments, 24);
  const attr = layer.children[0].geometry.attributes.position;
  const src = attr.array.slice();
  assert.equal(edges.sync(), 0);
  for (const t of [0.2, 0.7, 1, 0]) {
    leaf.rotation.y = (Math.PI / 2) * t;
    leaf.position.x = 2 * t;
    leaf.updateMatrixWorld(true);
    assert.equal(edges.sync(), 1);
    for (let i = 0; i < 36; i += 3) {
      const expected = new T.Vector3().fromArray(src, i).applyMatrix4(a.matrixWorld);
      assert.ok(expected.distanceTo(new T.Vector3().fromArray(attr.array, i)) < 1e-6);
    }
    assert.deepEqual(attr.array.slice(72), src.slice(72));
  }
  assert.deepEqual(attr.array, src);
  edges.bind([c], [], false);
  assert.equal(layer.children.length, 0);
  assert.equal(edges.segments, 0);
  edges.clear();
});

test('ILP emits fading lines clipped to the room, without distant particles', () => {
  const ilp = D_INTERACTION_EFFECTS.find((f) => f.key === 'ilp');
  const fx = createDInteractionEffect(
    T,
    ilp,
    (xyz) => new T.Vector3(...g1ToGltf(xyz)),
    () => 0.65,
  );
  const lines = fx.group.children[0];
  assert.ok(lines.isLineSegments);
  const { position, color } = lines.geometry.attributes;
  const initial = position.array.slice();
  fx.update(0.05);
  assert.notDeepEqual(position.array, initial);
  for (let i = 0; i < position.count; i++) {
    assert.ok(position.getZ(i) >= -8.601 && position.getZ(i) < -7.94);
    if (i % 60 === 59) assert.equal(color.getW(i), 0);
  }
  fx.dispose();
});
