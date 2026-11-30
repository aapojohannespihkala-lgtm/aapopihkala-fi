import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import {
  C80_R48_SOURCE, C80_R48_VIEWS, C80_R48_WORK_TEST_ID, C80_R47_SOURCE, C80_R47_VIEWS,
  isC80R32HSceneSource, isR32HFamilySha, r32hFamilyOf, r31ViewerLayerSceneReceipt, r31WorkTestReview, C80_R31_REVIEW_ROLES,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import { r31ViewerSourceCapabilities } from '../../src/scripts/privateModelR31SourceCapabilities.mjs';
import { c80SuccessorCowAliasOf } from '../../src/scripts/privateModelC80437SuccessorLayerInheritance.mjs';

// Real scene roots of the R48 GLB (2b86d311). R47 -> R48 (CLAUDE-C5-R48-AUKOT-SAUMAT-20261130): 1F apertures cut
// through the C/B+A massing (COW 15112/15113 under 14518 -> 15115), dark visual-only depth boxes (root 15114) and
// D's brown bands on the north 2F seams (14582 -> 15116). Offline check at receipt (30.11.2026): 8813 mesh paths
// resolve to the same layers as R47 (0 differences), sockets 21/7, concealed networks 2/1, technical roots identical.
const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r48-scene-roots.json', import.meta.url), 'utf8'));
const SHA = C80_R48_SOURCE.glbSha256;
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

test('R48 = R47 + 1F apertures, depth boxes and north seam bands: descriptor, views, gate', () => {
  assert.equal(SHA, '2b86d3114359ae4d91fb2437ed2cccbd58f782f4a10fc3988fa6d2f6e35690ba');
  assert.equal(C80_R48_SOURCE.baseGlbSha256, C80_R47_SOURCE.glbSha256);
  assert.equal(C80_R48_SOURCE.chainGlbSha256.R47, C80_R47_SOURCE.glbSha256);
  assert.deepEqual(fixture.counts, { scenes: 957, nodes: 15117, meshes: 5554, materials: 865, accessors: 12218, bufferViews: 12225 });
  assert.equal(fixture.nodes['15114'].name, 'R48_ABC_1F_APERTURE_DARK_BACKING_VISUAL_ONLY_WORK_TEST');
  assert.equal(fixture.nodes['15115'].extras.R48_cowOfNode, 14518);
  assert.equal(fixture.nodes['15116'].extras.R48_cowOfNode, 14582);
  const j = json();
  for (const v of Object.values(C80_R48_VIEWS)) {
    const roots = j.scenes[v.sceneIndex].nodes;
    assert.equal(roots.length, v.rootCount, v.role);
    assert.ok(!roots.includes(13502) && roots.includes(12312), v.role);
    for (const r of [15114, 15115, 15116, 14759, 14935, 15111]) assert.equal(roots.includes(r), v.floor === 'BOTH', `${v.role} ${r}`);
    for (const r of [14170, 14511, 14518, 14582]) assert.ok(!roots.includes(r), `${v.role} ${r}`);
    assert.equal(isC80R32HSceneSource(j, SHA, v.sceneIndex, v.role, v.floor), true, v.role);
    assert.ok(r31ViewerLayerSceneReceipt(j, SHA, v.sceneIndex));
    assert.ok(C80_R31_REVIEW_ROLES[v.role]);
  }
  const back = json(); back.scenes[953].nodes = [...back.scenes[953].nodes, 14518];
  assert.equal(isC80R32HSceneSource(back, SHA, 953, C80_R48_VIEWS.dNormal.role, 'BOTH'), false);
  assert.equal(isC80R32HSceneSource(json(), C80_R47_SOURCE.glbSha256, 953, C80_R47_VIEWS.dNormal.role, 'BOTH'), false);
});

test('R48 keeps the R44/R47 receipt aliases and registry entries', () => {
  for (const n of [14421, 14382, 14510]) assert.deepEqual(c80SuccessorCowAliasOf(SHA, n), c80SuccessorCowAliasOf(C80_R47_SOURCE.glbSha256, n));
  assert.ok(c80SuccessorCowAliasOf(SHA, 14421));
  assert.ok(isR32HFamilySha(SHA));
  assert.equal(r32hFamilyOf(SHA).views.dNormal.sceneIndex, 953);
  assert.equal(r31WorkTestReview({ id: C80_R48_WORK_TEST_ID, path: `/private-model/work-test/${C80_R48_WORK_TEST_ID}.glb` }).source, C80_R48_SOURCE);
  assert.equal(r31ViewerSourceCapabilities(SHA).label, 'R48 2b86d311 (scene953)');
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const at = worker.indexOf(`id: '${C80_R48_WORK_TEST_ID}'`);
  assert.ok(at > 0);
  assert.match(worker.slice(at, at + 700), /expectedSize: 74_268_544/);
  const reg = JSON.parse(readFileSync(new URL('../../.github/work-test-candidates.json', import.meta.url), 'utf8'));
  assert.ok(JSON.stringify(reg).includes(C80_R48_WORK_TEST_ID));
});
