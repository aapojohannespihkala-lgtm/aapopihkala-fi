import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import {
  C80_R50_SOURCE, C80_R50_VIEWS, C80_R50_WORK_TEST_ID, C80_R49_SOURCE, C80_R49_VIEWS,
  isC80R32HSceneSource, isR32HFamilySha, r32hFamilyOf, r31ViewerLayerSceneReceipt, r31WorkTestReview, C80_R31_REVIEW_ROLES,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import { r31ViewerSourceCapabilities } from '../../src/scripts/privateModelR31SourceCapabilities.mjs';
import { c80SuccessorCowAliasOf } from '../../src/scripts/privateModelC80437SuccessorLayerInheritance.mjs';

// Real scene roots of the R50 GLB (2eb2a518). R49 -> R50 (CLAUDE-C6-R50-1F-SAUMAT-20261130, High H29/H31/H36):
// a visual-only root 15120 with white board fills over the grey 1F massing strips between the copied boards.
// Offline check at receipt (30.11.2026): mesh paths resolve to the same layers as R49 (0 differences), sockets 21/7,
// concealed networks 2/1, technical roots identical.
const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r50-scene-roots.json', import.meta.url), 'utf8'));
const SHA = C80_R50_SOURCE.glbSha256;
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

test('R50 = R49 + 1F seam board fills: descriptor, views, gate', () => {
  assert.equal(SHA, '2eb2a5181f0c906aa2954603f7083e8a0c2ed95e8ebc9543d436fd4f9f7d6acd');
  assert.equal(C80_R50_SOURCE.baseGlbSha256, C80_R49_SOURCE.glbSha256);
  assert.equal(C80_R50_SOURCE.chainGlbSha256.R49, C80_R49_SOURCE.glbSha256);
  assert.deepEqual(fixture.counts, { scenes: 965, nodes: 15121, meshes: 5557, materials: 865, accessors: 12226, bufferViews: 12233 });
  assert.equal(fixture.nodes['15114'].name, 'R48_ABC_1F_APERTURE_DARK_BACKING_VISUAL_ONLY_WORK_TEST');
  assert.ok(fixture.nodes['15119'].name.endsWith('__R49_NORTH_KP011_JAMB_COW'));
  assert.equal(fixture.nodes['15120'].name, 'R50_ABC_1F_SEAM_BOARD_FILL_H29_H31_H36_WORK_TEST');
  const j = json();
  for (const v of Object.values(C80_R50_VIEWS)) {
    const roots = j.scenes[v.sceneIndex].nodes;
    assert.equal(roots.length, v.rootCount, v.role);
    assert.ok(!roots.includes(13502) && roots.includes(12312), v.role);
    for (const r of [15114, 15119, 15116, 15120, 14759, 14935, 15111]) assert.equal(roots.includes(r), v.floor === 'BOTH', `${v.role} ${r}`);
    for (const r of [14170, 14511, 14518, 14582, 15115]) assert.ok(!roots.includes(r), `${v.role} ${r}`);
    assert.equal(isC80R32HSceneSource(j, SHA, v.sceneIndex, v.role, v.floor), true, v.role);
    assert.ok(r31ViewerLayerSceneReceipt(j, SHA, v.sceneIndex));
    assert.ok(C80_R31_REVIEW_ROLES[v.role]);
  }
  const back = json(); back.scenes[961].nodes = [...back.scenes[961].nodes, 15115];
  assert.equal(isC80R32HSceneSource(back, SHA, 961, C80_R50_VIEWS.dNormal.role, 'BOTH'), false);
  assert.equal(isC80R32HSceneSource(json(), C80_R49_SOURCE.glbSha256, 961, C80_R49_VIEWS.dNormal.role, 'BOTH'), false);
});

test('R50 keeps the R44/R49 receipt aliases and registry entries', () => {
  for (const n of [14421, 14382, 14510]) assert.deepEqual(c80SuccessorCowAliasOf(SHA, n), c80SuccessorCowAliasOf(C80_R49_SOURCE.glbSha256, n));
  assert.ok(c80SuccessorCowAliasOf(SHA, 14421));
  assert.ok(isR32HFamilySha(SHA));
  assert.equal(r32hFamilyOf(SHA).views.dNormal.sceneIndex, 961);
  assert.equal(r31WorkTestReview({ id: C80_R50_WORK_TEST_ID, path: `/private-model/work-test/${C80_R50_WORK_TEST_ID}.glb` }).source, C80_R50_SOURCE);
  assert.equal(r31ViewerSourceCapabilities(SHA).label, 'R50 2eb2a518 (scene961)');
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const at = worker.indexOf(`id: '${C80_R50_WORK_TEST_ID}'`);
  assert.ok(at > 0);
  assert.match(worker.slice(at, at + 700), /expectedSize: 74_372_736/);
  const reg = JSON.parse(readFileSync(new URL('../../.github/work-test-candidates.json', import.meta.url), 'utf8'));
  assert.ok(JSON.stringify(reg).includes(C80_R50_WORK_TEST_ID));
});
