import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import { createMotionEdges } from '../../src/scripts/privateModelMotionEdges.mjs';
import {
  createDInteractionPresentation,
  resolveDInteractions,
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

test('ILP uses three stationary wind arrows, pulses color only and respects a blocked outlet', () => {
  const ilp = D_INTERACTION_EFFECTS.find((f) => f.key === 'ilp');
  const create = (limit) => createDInteractionEffect(
    T, ilp, (xyz) => new T.Vector3(...g1ToGltf(xyz)), (_, __, max) => Math.min(max, limit),
  );
  const fx = create(.45);
  assert.equal(fx.group.children.length, 1);
  const arrows = fx.group.children[0];
  assert.ok(arrows.isMesh);
  const { position, color } = arrows.geometry.attributes;
  const initial = position.array.slice(), colors = color.array.slice();
  assert.equal(position.count, 3 * 21 * 8);
  fx.update(.17);
  assert.deepEqual(position.array, initial);
  assert.notDeepEqual(color.array, colors);
  const point = new T.Vector3();
  for (let lane = 0; lane < 3; lane++) {
    const start = lane * position.count / 3;
    const origin = new T.Vector3().fromBufferAttribute(position, start);
    for (let i = start; i < start + position.count / 3; i++)
      assert.ok(point.fromBufferAttribute(position, i).distanceTo(origin) <= .45);
  }
  fx.dispose();
  const blocked = create(.025);
  assert.equal(blocked.group.children.length, 0);
  blocked.update(.1);
  blocked.dispose();
});

test('ILP leaves meet across the outlet, open in parallel on separate shafts and return exactly', () => {
  const root = new T.Group(), indoor = new T.Group();
  root.add(indoor);
  const block = (width, depth, height, y, z) => new T.Mesh(
    new T.BoxGeometry(width,height,depth).translate(0,z,-y),
    new T.MeshBasicMaterial({ side: T.DoubleSide }),
  );
  indoor.add(block(.83,.26,.29,.13,.145), block(.82,.01,.22,0,.15),
    block(.78,.09,.003,.057,-.012), block(.72,.04,.019,.04,-.02), block(.79,.1,.08,.02,-.05));
  const originals = indoor.children.map(o => o.geometry);
  const detail = new Map([[25028,indoor]]);
  const air = { spec: D_INTERACTION_EFFECTS.find(f => f.key === 'ilp') };
  const p = createDInteractionPresentation(T, {root, detail, groups:new Map(), parts:[], effects:[air]});
  const outlet = p.detail.outlet;
  const [front,rear] = outlet.children.slice(-2);
  assert.ok(front.children.length);
  const corners = mesh => Array.from({length: 24}, (_,i) =>
    new T.Vector3().fromBufferAttribute(mesh.geometry.attributes.position, i).applyMatrix4(mesh.matrixWorld));
  const under = (x,y) => new T.Raycaster(new T.Vector3(x,-.3,-y), new T.Vector3(0,1,0))
    .intersectObjects(indoor.children.slice(2), true)[0]?.object;
  const closed = () => {
    root.updateMatrixWorld(true);
    for (const x of [-.388,-.19,0,.19,.388])
      for (const y of [.01,.035,.065,.09]) assert.equal(under(x,y)?.uuid, (y < .05 ? front : rear).uuid);
    const seam = corners(front).filter(v => corners(rear).some(w => v.distanceTo(w) < 1e-7));
    assert.equal(new Set(seam.map(v => v.toArray().join())).size, 4);
  };
  closed();
  for (const t of [.6,.21,1,0,1,0]) {
    p.detail.air(t);
    if (!t) {
      for (const leaf of [front,rear]) assert.ok(leaf.matrix.equals(new T.Matrix4()));
      closed();
    } else {
      assert.ok(front.quaternion.angleTo(rear.quaternion) < 1e-6);
      assert.ok(front.position.distanceTo(rear.position) > .001);
      if (t === 1) {
        const flow = createDInteractionEffect(T, air.spec, xyz => new T.Vector3(...g1ToGltf(xyz)), (_,__,max) => max);
        const pos = flow.group.children[0].geometry.attributes.position;
        const axis = new T.Vector3(0,0,1).applyAxisAngle(new T.Vector3(1,0,0), -Math.atan2(28,102))
          .applyQuaternion(front.quaternion);
        for (let lane = 0; lane < 3; lane++) {
          const start = lane * 21 * 8;
          const at = i => new T.Vector3().fromBufferAttribute(pos, start+i);
          const tip = at(160).sub(at(0));
          assert.ok(tip.length() > 1.5 && tip.angleTo(axis) < 1e-5);
          for (let i=8; i<160; i+=8)
            assert.ok(at(i).lerp(at(i+4),.5).sub(at(0)).angleTo(axis) < 1e-5);
        }
        flow.dispose();
      }
    }
  }
  p.dispose();
  for (const [k, mesh] of indoor.children.entries()) {
    assert.equal(mesh.geometry, originals[k]);
    assert.equal(mesh.children.length,0);
  }
});

test('R190j cabinet door and latch rotate together without moving the switch, then unmount cleanly', () => {
  const root = new T.Group(),
    panel = new T.Mesh(new T.BoxGeometry(0.03, 0.9, 0.545)),
    latch = new T.Group();
  const face = new T.Mesh(new T.BoxGeometry(1, 1, 1, 4, 4, 4)),
    knob = new T.Mesh(new T.BoxGeometry());
  root.add(panel, latch);
  latch.add(face, knob);
  const oldFace = face.geometry,
    oldPanel = panel.geometry;
  const source = {
    root,
    detail: new Map(),
    groups: new Map([
      ['panel', [panel]],
      ['latch', [latch]],
    ]),
    parts: [],
    effects: [],
  };
  for (let i = 0; i < 2; i++) {
    const p = createDInteractionPresentation(T, source);
    assert.deepEqual(p.keys, ['keskus']);
    const [lid, lock, handle] = p.part('keskus').objects;
    assert.equal(handle, knob);
    p.set('keskus', 1);
    assert.ok(lid.matrix.equals(lock.matrix) && lid.matrix.equals(knob.matrix));
    assert.ok(!lid.matrix.equals(new T.Matrix4()));
    assert.ok(face.matrix.equals(new T.Matrix4()));
    p.dispose();
    assert.equal(panel.geometry, oldPanel);
    assert.equal(face.geometry, oldFace);
    assert.equal(panel.children.length + face.children.length, 0);
    assert.ok(knob.matrix.equals(new T.Matrix4()));
    assert.equal(source.parts.length, 0);
  }
});

test('vent handles turn from down towards the hinge and return to rest', () => {
  const root = new T.Group(),
    detail = new Map();
  for (const id of [25877, 25881]) {
    const sash = new T.Group();
    sash.add(new T.Mesh(), new T.Mesh(new T.BoxGeometry(1, 1, 1, 2, 2, 2)));
    root.add(sash);
    detail.set(id, sash);
  }
  const parts = ['n21', 's1'].map((key, i) => ({
    spec: { key, ring: [0, 0, 0] },
    pieces: [{ object: detail.get(i ? 25881 : 25877) }],
  }));
  const p = createDInteractionPresentation(T, { root, detail, groups: new Map(), parts, effects: [] });
  for (const [k, id, dir] of [
    ['n21', 25877, 1],
    ['s1', 25881, -1],
  ]) {
    const lever = detail.get(id).children[1].children[0];
    const down = new T.Vector3(0, -1, 0);
    p.detail.handle(k, 1);
    assert.ok(
      down
        .clone()
        .transformDirection(lever.matrix)
        .distanceTo(new T.Vector3(dir, 0, 0)) < 1e-6,
    );
    p.detail.handle(k, 0);
    assert.ok(down.clone().transformDirection(lever.matrix).distanceTo(down) < 1e-6);
  }
  p.dispose();
});

test('Savo K07 panel owns the two ON/OFF pairs without moving the emitters or exposing fallback controls', () => {
  const sha = 'f98013f423df72c566e21cd8c058fec8468d8cf70d79e38fb6d7668cf82bd714';
  const root = new T.Group(),
    associations = new Map(),
    nodes = [];
  const gltf = { parser: { json: { nodes }, associations }, scenes: { 1542: root } };
  const bind = (id, meta) => {
    const obj = new T.Mesh();
    nodes[id] = meta;
    associations.set(obj, { nodes: id });
    root.add(obj);
    return obj;
  };
  const resolve = (valid = true) => resolveDInteractions(gltf, root, 1542, sha, sha, () => valid);
  for (const fx of D_INTERACTION_EFFECTS.slice(0, 2)) bind(fx.node, { name: fx.name });
  assert.equal(resolve(), null);
  const panel = bind(42, { extras: { modelRole: 'K07_SAVO_CONTROL_PANEL' } });
  panel.geometry = new T.BoxGeometry(0.004, 0.2, 0.06);
  panel.position.set(1, 0.1, -1);
  const [light, fan] = resolve().effects;
  assert.equal(light.panel, panel);
  assert.equal(fan.panel, panel);
  assert.equal(light.spec.lenses, D_INTERACTION_EFFECTS[0].lenses);
  assert.equal(fan.spec.box, D_INTERACTION_EFFECTS[1].box);
  assert.deepEqual(
    [fan.spec.ring, fan.spec.offRing, light.spec.ring, light.spec.offRing].map((point) => point[2]),
    [100.75, 72.35, 35.35, 7.75],
  );
  assert.deepEqual(fan.spec.returns, []);
  for (const [i, role] of ['NEGATIVE_Z_LIVING_ROOMS', 'POSITIVE_Z_BALCONY'].entries()) {
    const vent = bind(50+i, {name: 'OM_KORJ7_01_SAVO_VENT_' + role + '_TEST'});
    vent.geometry = new T.BoxGeometry(.14,.05,.016);
    vent.position.set(1,1,i ? .2 : -.2);
  }
  const spec = resolve().effects[1].spec;
  const flow = createDInteractionEffect(T, spec, xyz => new T.Vector3(...g1ToGltf(xyz)), (_,__,max) => max);
  const pos = flow.group.children[0].geometry.attributes.position;
  assert.equal(pos.count, 3*21*8);
  const at = i => new T.Vector3().fromBufferAttribute(pos,i);
  assert.ok(at(160).sub(at(0)).y > .5);
  for (const [i, sign] of [1,-1].entries()) {
    const start = (i+1)*21*8;
    assert.ok(Math.abs(at(start).z + sign*.213) < 1e-6);
    assert.ok(at(start+160).sub(at(start)).z * sign < -.6);
  }
  flow.dispose();
  const initial = fan.spec.ring;
  panel.position.x += 0.5;
  assert.equal(resolve().effects[1].spec.ring[0], initial[0] + 500);
  assert.equal(resolve(false), null);
  bind(42, nodes[42]);
  assert.equal(resolve(), null);
});
