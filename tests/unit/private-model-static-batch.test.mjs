import test from 'node:test';
import assert from 'node:assert/strict';
import { Scene, Group, Mesh, BoxGeometry, MeshStandardMaterial, PerspectiveCamera, Raycaster, Vector2, Matrix4 } from 'three';
import { createStaticBatch, staticBatchRequested } from '../../src/scripts/privateModelStaticBatch.mjs';
import { isPlainReviewQuery } from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';

test('batchStatic requires one explicit 1 and preserves the plain review gate', () => {
  for (const q of ['', '?review=a', '?batchStatic=0', '?batchStatic=1&batchStatic=1'])
    assert.equal(staticBatchRequested(q), false);
  const review = '?review=a&batchStatic=1&viewerPerf=1';
  assert.ok(staticBatchRequested(review) && isPlainReviewQuery(review));
  assert.equal(isPlainReviewQuery(review + '&pixel=1'), false);
  assert.equal(isPlainReviewQuery('?review=a&batchStatic=0'), false);
});

function fixture() {
  const scene = new Scene(), root = new Group(), parent = new Group();
  scene.add(root);
  root.add(parent);
  const geometry = new BoxGeometry();
  geometry.clearGroups();
  const material = new MeshStandardMaterial();
  const first = new Mesh(geometry, material), second = new Mesh(geometry, material);
  parent.add(first);
  root.add(second);
  second.position.x = 2;
  const camera = new PerspectiveCamera();
  camera.position.z = 5;
  camera.updateMatrixWorld();
  scene.updateMatrixWorld();
  const bindings = [first, second].map(root => ({ root, id: 'architecture-walls-exterior' }));
  const options = { root, bindings, excluded: new Set(), evidence: () => ({ state: 'unbound' }) };
  return { scene, root, parent, first, second, camera, options };
}

test('drawing two instances preserves original ray hit, point, ancestry and mask even on error', () => {
  const { scene, root, parent, first, camera, options } = fixture();
  const batch = createStaticBatch(options);
  const ray = new Raycaster();
  ray.setFromCamera(new Vector2(), camera);
  const hit = () => ray.intersectObject(scene)[0];
  const before = hit();
  assert.equal(before.object, first);
  assert.throws(() => batch.render(scene, camera, null, () => {
    const proxy = scene.children.find(o => o.isBatchedMesh);
    assert.equal(proxy.instanceCount, 2);
    assert.equal(first.layers.mask, 0);
    assert.equal(first.parent, parent);
    assert.equal(hit(), undefined);
    throw Error('draw failed');
  }), /draw failed/);
  assert.equal(first.layers.mask, 1);
  assert.deepEqual(scene.children, [root]);
  assert.equal(hit().object, first);
  assert.deepEqual(hit().point, before.point);
  assert.equal(hit().faceIndex, before.faceIndex);
  batch.dispose();
});

test('each draw mirrors ancestors, floors, selection, material replacement and transforms', () => {
  const { scene, root, parent, first, second, camera, options } = fixture();
  const batch = createStaticBatch(options);
  const check = (show, selected = null) => batch.render(scene, camera, selected, () => {
    const proxy = scene.children.find(o => o.isBatchedMesh);
    assert.equal(proxy.getVisibleAt(0), show);
    assert.equal(proxy.getVisibleAt(1), true);
    assert.equal(first.layers.mask, show ? 0 : 1);
    assert.equal(second.layers.mask, 0);
    if (show) assert.deepEqual(proxy.getMatrixAt(0, new Matrix4()), first.matrixWorld);
  });
  check(true);
  parent.visible = false;
  check(false);
  parent.visible = true;
  parent.position.y = 1;
  check(true);
  check(false, first);
  first.material = first.material.clone();
  check(false);
  root.visible = false;
  batch.render(scene, camera, null, () => assert.equal(scene.children.length, 1));
  batch.dispose();
});

test('technical, card, translucent and non-architectural parts cannot enter a batch', () => {
  for (const block of [
    f => f.options.excluded.add(f.parent),
    f => { f.options.evidence = () => ({ state: 'matched' }); },
    f => { f.options.evidence = () => ({ state: 'unavailable' }); },
    f => { f.first.userData.sourceLinks = [{}]; },
    f => { f.first.material.transparent = true; },
    f => { f.options.bindings[0].id = 'electrical'; },
  ]) {
    const f = fixture();
    block(f);
    assert.equal(createStaticBatch(f.options).parts, 0);
  }
});
