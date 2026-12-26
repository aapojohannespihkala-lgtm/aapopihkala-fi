import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { WebGLRenderLists } from '../../node_modules/three/src/renderers/webgl/WebGLRenderLists.js';
import { installReversedDepthRenderOrder } from '../../src/scripts/privateModelReversedDepthRenderOrder.mjs';

// Exercise three's real render list, including its reversal step.
const rows = [
  // name, groupOrder, renderOrder, distance from the camera (0 near, 1 far)
  ['edges', 0, 30, 0.2], ['far-glass', 0, 0, 0.9], ['near-glass', 0, 0, 0.1],
  ['trace', 0, 2300, 0.8], ['target', 0, 2200, 0.5], ['measure-line', 1000, 1000, 0.5],
];
const TOP = ['target', 'trace', 'measure-line'];
const draw = (transparent, reversedDepth, fixed = true) => {
  let opaqueSort = null, transparentSort = null;
  const renderer = { setOpaqueSort: f => { opaqueSort = f; }, setTransparentSort: f => { transparentSort = f; } };
  let chained = 0;
  const scene = { onBeforeRender: () => { chained++; } };
  if (fixed) installReversedDepthRenderOrder(renderer, scene);
  scene.onBeforeRender(renderer, scene, { reversedDepth });
  assert.equal(chained, 1);
  const list = new WebGLRenderLists().get({}, 0);
  list.init();
  rows.forEach(([name, groupOrder, renderOrder, distance], id) => list.push(
    { id, name, renderOrder }, {}, { id: 1, transparent, transmission: 0 }, groupOrder,
    reversedDepth ? 1 - distance : distance, null));
  list.finish();
  list.sort(opaqueSort, transparentSort, reversedDepth);
  return (transparent ? list.transparent : list.opaque).map(item => item.object.name);
};

test('without reversed depth the order is exactly the three default', () => {
  for (const transparent of [false, true]) {
    assert.deepEqual(draw(transparent, false), draw(transparent, false, false));
  }
});

test('reversed depth draws top overlays last and in ascending order', () => {
  for (const transparent of [false, true]) {
    assert.deepEqual(draw(transparent, true).slice(-3), TOP);
  }
});

test('reversed depth keeps the reviewed order of everything below the overlays', () => {
  for (const transparent of [false, true]) {
    const three = draw(transparent, true, false).filter(name => !TOP.includes(name));
    assert.deepEqual(draw(transparent, true).slice(0, -3), three);
  }
  assert.deepEqual(draw(true, true).slice(0, -3), ['edges', 'far-glass', 'near-glass']);
});

test('three still inverts renderOrder itself, so the workaround is needed', () => {
  // If this fails after a three upgrade, remove the workaround.
  assert.equal(draw(true, true, false)[0], 'measure-line');
});

test('the private viewer installs the workaround on its renderer', () => {
  const source = readFileSync('src/pages/private-model/index.astro', 'utf8');
  assert.match(source, /installReversedDepthRenderOrder\(renderer, scene\);/);
});
