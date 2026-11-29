import assert from 'node:assert/strict';
import test from 'node:test';
import { presetVisibilitySignature } from '../../src/scripts/privateModelPresetVisibilityProbe.mjs';

const node = (name, extra = {}) => ({ name, visible: true, children: [], ...extra });
const add = (p, c) => { c.parent = p; p.children.push(c); return c; };
function world() {
  const scene = node('scene');
  const modelRoot = add(scene, node('modelRoot'));
  const root = add(modelRoot, node('glbScene'));
  root.traverse = (fn) => { const w = (o) => { fn(o); o.children.forEach(w); }; w(root); };
  const pipe = add(root, node('DRAIN_PIPE', { isMesh: true, material: {} }));
  const wall = add(root, node('WALL', { isMesh: true, material: { transparent: true, opacity: 0.1 } }));
  const site = add(scene, node('R31_DRAINAGE'));
  const route = add(site, node('ROUTE', { isLine: true, material: {} }));
  return { scene, root, pipe, wall, site, route };
}
const sys = (o) => (o.name === 'DRAIN_PIPE' ? 'VIEMARI' : null);

test('signature counts drawn meshes, faint meshes, systems and overlay groups', () => {
  const w = world();
  const s = presetVisibilitySignature(w.scene, w.root, sys);
  assert.equal(s.meshes, 3);
  assert.equal(s.faint, 1);
  assert.deepEqual(s.systems, { VIEMARI: 1 });
  assert.deepEqual(s.groups, { R31_DRAINAGE: 1 });
});

test('hidden ancestors hide descendants; the hash changes with what is drawn', () => {
  const w = world();
  const before = presetVisibilitySignature(w.scene, w.root, sys);
  w.site.visible = false;
  const after = presetVisibilitySignature(w.scene, w.root, sys);
  assert.deepEqual(after.groups, {});
  assert.notEqual(after.hash, before.hash);
  w.site.visible = true;
  assert.equal(presetVisibilitySignature(w.scene, w.root, sys).hash, before.hash);
  assert.ok(presetVisibilitySignature(w.scene, w.root, sys, { names: true }).names.includes('WALL~'));
});
