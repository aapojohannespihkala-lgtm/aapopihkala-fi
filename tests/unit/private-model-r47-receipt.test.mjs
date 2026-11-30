import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import {
  C80_R47_SOURCE, C80_R47_VIEWS, C80_R47_WORK_TEST_ID, C80_R45_SOURCE, C80_R45_VIEWS,
  isC80R32HSceneSource, isR32HFamilySha, r32hFamilyOf, r31ViewerLayerSceneReceipt, r31WorkTestReview, C80_R31_REVIEW_ROLES,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import { r31ViewerSourceCapabilities } from '../../src/scripts/privateModelR31SourceCapabilities.mjs';
import { c80SuccessorCowAliasOf } from '../../src/scripts/privateModelC80437SuccessorLayerInheritance.mjs';

// Real scene roots of the R47 GLB (0d43c39c). R45 -> R46 9e814a49 (GPT6: C/B/A 2F facades from D, massing root
// 14511 -> COW 14518) -> R47 (C/B/A 1F facades from D, roots 14759/14935/15111; 1985 KP011 entries root 14170 out).
// Offline check at receipt (30.11.2026): 7627 existing mesh paths resolve to the same layers as R45 (0 differences;
// 1186 new copy paths), sockets 21/7, concealed networks 2/1 and technical roots identical.
const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r47-scene-roots.json', import.meta.url), 'utf8'));
const SHA = C80_R47_SOURCE.glbSha256;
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

test('R47 = R45 + C/B/A facades from D: descriptor, views, gate', () => {
  assert.equal(SHA, '0d43c39c4623f6fc6f5abee7ba5dd496c28d7f478d02bd064ca6c523e6cf37e5');
  assert.equal(C80_R47_SOURCE.baseGlbSha256, '9e814a49b3cd9b00fc728fb4a9d2d304e33c5a7ce1cacc68131924bf6e075f6c');
  assert.equal(C80_R47_SOURCE.chainGlbSha256.R45, C80_R45_SOURCE.glbSha256);
  assert.deepEqual(fixture.counts, { scenes: 953, nodes: 15112, meshes: 5550, materials: 864, accessors: 12208, bufferViews: 12215 });
  assert.equal(fixture.nodes['14759'].name, 'R47_C_1F_NORTH_SOUTH_D_SOURCE_COPY_WORK_TEST_HOST_HOLD');
  assert.equal(fixture.nodes['14170'].name.startsWith('KP011_ABC_1985_NORTH_ENTRY'), true);
  const j = json();
  for (const v of Object.values(C80_R47_VIEWS)) {
    const roots = j.scenes[v.sceneIndex].nodes;
    assert.equal(roots.length, v.rootCount, v.role);
    assert.ok(!roots.includes(13502) && roots.includes(12312), v.role);
    for (const r of [14518, 14759, 14935, 15111]) assert.equal(roots.includes(r), v.floor === 'BOTH', `${v.role} ${r}`);
    assert.ok(!roots.includes(14170) && !roots.includes(14511), v.role);
    assert.equal(isC80R32HSceneSource(j, SHA, v.sceneIndex, v.role, v.floor), true, v.role);
    assert.ok(r31ViewerLayerSceneReceipt(j, SHA, v.sceneIndex));
    assert.ok(C80_R31_REVIEW_ROLES[v.role]);
  }
  const back = json(); back.scenes[949].nodes = [...back.scenes[949].nodes, 14170];
  assert.equal(isC80R32HSceneSource(back, SHA, 949, C80_R47_VIEWS.dNormal.role, 'BOTH'), false);
  assert.equal(isC80R32HSceneSource(json(), C80_R45_SOURCE.glbSha256, 949, C80_R45_VIEWS.dNormal.role, 'BOTH'), false);
});

test('R47 keeps the R44/R45 receipt aliases and registry entries', () => {
  for (const n of [14421, 14382, 14510]) assert.deepEqual(c80SuccessorCowAliasOf(SHA, n), c80SuccessorCowAliasOf(C80_R45_SOURCE.glbSha256, n));
  assert.ok(c80SuccessorCowAliasOf(SHA, 14421));
  assert.ok(isR32HFamilySha(SHA));
  assert.equal(r32hFamilyOf(SHA).views.dNormal.sceneIndex, 949);
  assert.equal(r31WorkTestReview({ id: C80_R47_WORK_TEST_ID, path: `/private-model/work-test/${C80_R47_WORK_TEST_ID}.glb` }).source, C80_R47_SOURCE);
  assert.equal(r31ViewerSourceCapabilities(SHA).label, 'R47 0d43c39c (scene949)');
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const at = worker.indexOf(`id: '${C80_R47_WORK_TEST_ID}'`);
  assert.ok(at > 0);
  assert.match(worker.slice(at, at + 700), /expectedSize: 74_181_052/);
  const reg = JSON.parse(readFileSync(new URL('../../.github/work-test-candidates.json', import.meta.url), 'utf8'));
  assert.ok(JSON.stringify(reg).includes(C80_R47_WORK_TEST_ID));
});
