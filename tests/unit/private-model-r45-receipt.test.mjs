import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import {
  C80_R45_SOURCE, C80_R45_VIEWS, C80_R45_WORK_TEST_ID, C80_R44_SOURCE, C80_R44_VIEWS,
  isC80R32HSceneSource, isR32HFamilySha, r32hFamilyOf, r31ViewerLayerSceneReceipt, r31WorkTestReview, C80_R31_REVIEW_ROLES,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import { r31ViewerSourceCapabilities } from '../../src/scripts/privateModelR31SourceCapabilities.mjs';
import { c80SuccessorCowAliasOf } from '../../src/scripts/privateModelC80437SuccessorLayerInheritance.mjs';

// Real scene roots of the R45 GLB (af93f17e) extracted from the original file. R45 = R44 with root 13502
// (R31 raster Savo keypad decal) left out of scenes 941-944; nodes/meshes/materials/BIN identical to R44.
// Offline check at receipt (30.11.2026): 7683 mesh paths resolve to the same layers as R44, 0 differences;
// sockets 21/7, concealed networks 2/1 and technical roots identical.
const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r45-scene-roots.json', import.meta.url), 'utf8'));
const SHA = C80_R45_SOURCE.glbSha256;
function json() {
  const c = fixture.counts;
  const scenes = Array.from({ length: c.scenes }, () => ({ name: 'x', nodes: [] }));
  for (const [i, s] of Object.entries(fixture.scenes)) scenes[Number(i)] = structuredClone(s);
  const arr = (n) => Array.from({ length: n }, () => ({}));
  const nodes = arr(c.nodes);
  for (const [n, d] of Object.entries(fixture.nodes)) nodes[Number(n)] = structuredClone(d);
  return { asset: { extras: { ...fixture.asset } }, scene: fixture.defaultScene, scenes, nodes, meshes: arr(c.meshes),
    materials: arr(c.materials), accessors: arr(c.accessors), bufferViews: arr(c.bufferViews) };
}

test('R45 = R44 without the raster Savo keypad root: descriptor, views, gate', () => {
  assert.equal(SHA, 'af93f17ed0dc5ba87b7ecc3fb1a893a71693cbde0cc7e4af08b659d1a31b1002');
  assert.equal(C80_R45_SOURCE.baseGlbSha256, C80_R44_SOURCE.glbSha256);
  assert.deepEqual(fixture.counts, { scenes: 945, nodes: 14516, meshes: 5546, materials: 862, accessors: 12198, bufferViews: 12205 });
  assert.equal(fixture.nodes['12312'].name, 'SAVO_K07_NOSKEW_NO_PHOTO_TRACE_CYLINDRICAL_HORIZONTAL_LOGO');
  const j = json();
  for (const v of Object.values(C80_R45_VIEWS)) {
    const roots = j.scenes[v.sceneIndex].nodes;
    assert.equal(roots.length, v.rootCount, v.role);
    assert.ok(!roots.includes(13502), v.role);
    assert.ok(roots.includes(12312), v.role);
    assert.equal(isC80R32HSceneSource(j, SHA, v.sceneIndex, v.role, v.floor), true, v.role);
    assert.ok(r31ViewerLayerSceneReceipt(j, SHA, v.sceneIndex));
    assert.ok(C80_R31_REVIEW_ROLES[v.role]);
  }
  const back = json(); back.scenes[941].nodes = [...back.scenes[941].nodes, 13502];
  assert.equal(isC80R32HSceneSource(back, SHA, 941, C80_R45_VIEWS.dNormal.role, 'BOTH'), false);
  assert.equal(isC80R32HSceneSource(json(), C80_R44_SOURCE.glbSha256, 941, C80_R44_VIEWS.dNormal.role, 'BOTH'), false);
});

test('R45 keeps R44 receipt aliases and registry entries', () => {
  for (const n of [14421, 14382, 14510]) assert.deepEqual(c80SuccessorCowAliasOf(SHA, n), c80SuccessorCowAliasOf(C80_R44_SOURCE.glbSha256, n));
  assert.ok(c80SuccessorCowAliasOf(SHA, 14421)); assert.ok(c80SuccessorCowAliasOf(SHA, 14382));
  assert.ok(isR32HFamilySha(SHA));
  assert.equal(r32hFamilyOf(SHA).views.dNormal.sceneIndex, 941);
  assert.equal(r31WorkTestReview({ id: C80_R45_WORK_TEST_ID, path: `/private-model/work-test/${C80_R45_WORK_TEST_ID}.glb` }).source, C80_R45_SOURCE);
  assert.equal(r31ViewerSourceCapabilities(SHA).label, 'R45 af93f17e (scene941)');
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const at = worker.indexOf(`id: '${C80_R45_WORK_TEST_ID}'`);
  assert.ok(at > 0);
  assert.match(worker.slice(at, at + 700), /expectedSize: 73_315_632/);
  const reg = JSON.parse(readFileSync(new URL('../../.github/work-test-candidates.json', import.meta.url), 'utf8'));
  assert.ok(JSON.stringify(reg).includes(C80_R45_WORK_TEST_ID));
});
