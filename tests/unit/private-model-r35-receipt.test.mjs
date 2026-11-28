import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import {
  C80_R35_SOURCE, C80_R35_VIEWS, C80_R35_WORK_TEST_ID, C80_R34_SOURCE, C80_R34_VIEWS,
  isC80R32HSceneSource, isR31FamilyViewerSha, isR32HFamilySha, r32hFamilyOf,
  r31ViewerLayerSceneReceipt, r31ViewerLayerBindingScope, r31WorkTestReview, C80_R31_REVIEW_ROLES,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import { r31ViewerSourceCapabilities, r31RuntimeExteriorAllowed } from '../../src/scripts/privateModelR31SourceCapabilities.mjs';
import { c80R31TechnicalReviewNodeSet, C80_R35_ROOFWATER_REVIEW_ROOTS, C80_R31_TECHNICAL_REVIEW_ADDITIONS } from '../../src/scripts/privateModelC80R31TechnicalReview.mjs';

// Real scene root lists of the R35 GLB (74f21501), extracted from the original file.
const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r35-scene-roots.json', import.meta.url), 'utf8'));
const SHA = C80_R35_SOURCE.glbSha256;
function json() {
  const c = fixture.counts;
  const scenes = Array.from({ length: c.scenes }, () => ({ name: 'x', nodes: [] }));
  for (const [i, s] of Object.entries(fixture.scenes)) scenes[Number(i)] = { name: s.name, nodes: [...s.nodes], extras: { current: false, asBuilt: false } };
  const arr = (n) => Array.from({ length: n }, () => ({}));
  return { asset: { extras: { ...fixture.asset } }, scene: fixture.defaultScene, scenes, nodes: arr(c.nodes), meshes: arr(c.meshes),
    materials: arr(c.materials), accessors: arr(c.accessors), bufferViews: arr(c.bufferViews) };
}

test('R35 fixture matches the source descriptor (FOURWAY e51bf6f5 + three views)', () => {
  assert.equal(SHA, '74f215012351846b4ad97c538aec8af8e471b76478d0d111c3a26a76ca39955c');
  assert.equal(C80_R35_SOURCE.baseGlbSha256, 'e51bf6f5ea5313b3601d4e9111fde909c44f3f0f1bed51fc4e4385c8f5770995');
  assert.deepEqual(fixture.counts, { scenes: 909, nodes: 14193, meshes: 5373, materials: 853, accessors: 11739, bufferViews: 11746 });
  for (const v of Object.values(C80_R35_VIEWS)) assert.equal(fixture.scenes[v.sceneIndex].name, v.name);
  assert.equal(C80_R35_VIEWS.dNormal.sceneIndex, 904);
});

test('every R35 view passes its gate with the COW roots of its floor and binds a layer scope', () => {
  const j = json();
  for (const v of Object.values(C80_R35_VIEWS)) {
    const roots = j.scenes[v.sceneIndex].nodes;
    for (const n of [13843, 14066, 14067, 13946, 13847, 13851]) assert.ok(roots.includes(n), `${v.role} has ${n}`);
    for (const n of [14185, 13975, 13853]) assert.equal(roots.includes(n), v.floor === 'BOTH', `${v.role} ${n}`);
    for (const n of [13809, 13850, 13844, 13845, 13846, 13852]) assert.ok(!roots.includes(n), `${v.role} no ${n}`);
    assert.equal(roots.includes(11625), v.plexi);
    assert.equal(roots.includes(14186), v.floor === '2F', `${v.role} 2F kitchen feed copy`);
    assert.equal(isC80R32HSceneSource(j, SHA, v.sceneIndex, v.role, v.floor), true, v.role);
    assert.deepEqual({ ...r31ViewerLayerSceneReceipt(j, SHA, v.sceneIndex) }, { sourceSha256: SHA, sceneIndex: v.sceneIndex, role: v.role, floor: v.floor });
    assert.deepEqual({ ...r31ViewerLayerBindingScope(j, SHA, v.sceneIndex) }, { area: 'D', floor: v.floor });
    assert.ok(C80_R31_REVIEW_ROLES[v.role]);
  }
  // FOURWAY's 905 (904 + wiring schematics) is not an R35 view.
  assert.equal(r31ViewerLayerSceneReceipt(j, SHA, 905), null);
  assert.equal(isC80R32HSceneSource(j, SHA, 822, C80_R34_VIEWS.dNormal.role, 'BOTH'), false);
});

test('R35 gate fails closed', () => {
  const v = C80_R35_VIEWS.dNormal;
  assert.equal(isC80R32HSceneSource(json(), C80_R34_SOURCE.glbSha256, v.sceneIndex, v.role, v.floor), false);
  const oldEnv = json(); const r = oldEnv.scenes[904].nodes; r[r.indexOf(14185)] = 13850;
  assert.equal(isC80R32HSceneSource(oldEnv, SHA, 904, v.role, 'BOTH'), false);
  const noWall = json(); noWall.scenes[907].nodes = noWall.scenes[907].nodes.filter((n) => n !== 13946);
  assert.equal(isC80R32HSceneSource(noWall, SHA, 907, C80_R35_VIEWS.upperNormal.role, '2F'), false);
  const plexi = json(); plexi.scenes[906].nodes.push(11625);
  assert.equal(isC80R32HSceneSource(plexi, SHA, 906, C80_R35_VIEWS.dService.role, 'BOTH'), false);
});

test('R35 is an R32H-family model: candidate, capabilities, roof-water review roots', () => {
  assert.equal(isR32HFamilySha(SHA), true);
  assert.equal(isR31FamilyViewerSha(SHA), true);
  assert.equal(r32hFamilyOf(SHA).views.dNormal.sceneIndex, 904);
  const review = r31WorkTestReview({ id: C80_R35_WORK_TEST_ID, path: `/private-model/work-test/${C80_R35_WORK_TEST_ID}.glb` });
  assert.equal(review.source, C80_R35_SOURCE);
  assert.equal(r31ViewerSourceCapabilities(SHA).label, 'R35 74f21501 (scene904)');
  for (const key of ['eastGable', 'gableBoarding', 'rainwater', 'carport']) assert.equal(r31RuntimeExteriorAllowed(r31ViewerSourceCapabilities(SHA), key), false, key);
  const nodes = Array.from({ length: 14193 }, (_, i) => ({ name: `N${i}` }));
  for (const { node, name } of [...C80_R31_TECHNICAL_REVIEW_ADDITIONS, ...C80_R35_ROOFWATER_REVIEW_ROOTS]) nodes[node] = { name };
  const keep = c80R31TechnicalReviewNodeSet({ nodes }, SHA);
  for (const { node } of C80_R35_ROOFWATER_REVIEW_ROOTS) assert.ok(keep.has(node));
});

test('worker allowlist pins the R35 GLB bytes, FOURWAY stays staged, registry pins the Drive original', () => {
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const at = worker.indexOf("id: 'c80-r35-74f21501-d-2f-sc904-sc908-work-test'");
  const def = worker.slice(at, at + 600);
  assert.ok(def.includes('expectedSize: 71_695_560,'));
  assert.ok(def.includes("expectedSha256: '74f215012351846b4ad97c538aec8af8e471b76478d0d111c3a26a76ca39955c'"));
  assert.ok(!def.split('} as const')[0].includes('viewerReady: false'));
  assert.match(worker, /\n  C80_R35_74F2_WORK_TEST_CANDIDATE,\n/);
  const reg = JSON.parse(readFileSync(new URL('../../.github/work-test-candidates.json', import.meta.url), 'utf8'));
  assert.equal(reg.candidates['c80-r35-74f21501-d-2f-sc904-sc908-work-test'].driveFileId, C80_R35_SOURCE.zipDriveId);
  assert.equal(C80_R35_SOURCE.zipDriveId, '1maBH_T3c8ThS-MCuS_CUXwajiWUiUlI-');
});
