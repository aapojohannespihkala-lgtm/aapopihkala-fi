import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import {
  C80_R60_SOURCE, C80_R60_VIEWS, C80_R60_WORK_TEST_ID, C80_R58_H17_H18_SOURCE, C80_R58_H17_H18_VIEWS,
  isC80R32HSceneSource, isR32HFamilySha, r32hFamilyOf, r31ViewerLayerSceneReceipt, r31WorkTestReview, C80_R31_REVIEW_ROLES,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import { r31ViewerSourceCapabilities } from '../../src/scripts/privateModelR31SourceCapabilities.mjs';
import { c80SuccessorCowAliasOf } from '../../src/scripts/privateModelC80437SuccessorLayerInheritance.mjs';
import { R60_ELECTRICAL_NETWORK_ROOTS } from '../../src/scripts/privateModelConcealedTechnicalPresentation.mjs';

// Real scene roots of the R60 GLB (511d65c5, GPT6-SOL-R60-VISIBLE-20261201, HIGH-QA-R59): R59 8bd26e0b + six
// visible fixes (D1F centre feeds boxed 15240, 2F duplicates removed 15245, D1F ceiling overlap removed 15246,
// WW74 1974 sewer only in service views 15248/12261, JK/PK and IV2 branch 15250). Offline check at receipt
// (2.12.2026): 8951 mesh paths resolve to the same layers as R59 (0 differences, 44 COW nodes back-mapped),
// sockets 21/7, concealed networks 2/1; technical roots differ only by the intended WW74 removal from normal views.
const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r60-scene-roots.json', import.meta.url), 'utf8'));
const SHA = C80_R60_SOURCE.glbSha256;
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

test('R60 = R59 + six visible SOL fixes: descriptor, views, gate', () => {
  assert.equal(SHA, '511d65c531a633554080613eea775c2d910641e759e30b7b72b151469b1c121c');
  assert.equal(C80_R60_SOURCE.baseGlbSha256, C80_R58_H17_H18_SOURCE.glbSha256);
  assert.equal(C80_R60_SOURCE.chainGlbSha256.R59, C80_R58_H17_H18_SOURCE.glbSha256);
  assert.deepEqual(fixture.counts, { scenes: 1009, nodes: 15251, meshes: 5650, materials: 868, accessors: 12447, bufferViews: 12454 });
  assert.equal(fixture.nodes['15240'].name, 'R39T2_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WORK_TEST');
  assert.equal(fixture.nodes['15245'].name, 'R39T2_D_SAHKOVERKKO_2F_LAITTEET_YLAPOHJA_WORK_TEST');
  assert.equal(fixture.nodes['15246'].mesh, 5647);
  assert.deepEqual(R60_ELECTRICAL_NETWORK_ROOTS.map(e => e.node), [15240, 15245]);
  const j = json();
  for (const v of Object.values(C80_R60_VIEWS)) {
    const roots = j.scenes[v.sceneIndex].nodes;
    assert.equal(roots.length, v.rootCount, v.role);
    for (const r of [14348, 14349, 13978, 14148]) assert.ok(!roots.includes(r), `${v.role} ${r}`);
    assert.ok(roots.includes(15245), v.role);
    for (const r of [15240, 15246, 15250, 15188, 15206]) assert.equal(roots.includes(r), v.floor === 'BOTH', `${v.role} ${r}`);
    assert.equal(isC80R32HSceneSource(j, SHA, v.sceneIndex, v.role, v.floor), true, v.role);
    assert.ok(r31ViewerLayerSceneReceipt(j, SHA, v.sceneIndex));
    assert.ok(C80_R31_REVIEW_ROLES[v.role]);
  }
  // WW74 1974 sewer: service keeps 12261, normal shows the trimmed 15248.
  assert.ok(j.scenes[1005].nodes.includes(15248) && !j.scenes[1005].nodes.includes(12261));
  assert.ok(j.scenes[1006].nodes.includes(12261) && !j.scenes[1006].nodes.includes(15248));
  const back = json(); back.scenes[1005].nodes = [...back.scenes[1005].nodes.filter(x => x !== 15246), 13978];
  assert.equal(isC80R32HSceneSource(back, SHA, 1005, C80_R60_VIEWS.dNormal.role, 'BOTH'), false);
  assert.equal(isC80R32HSceneSource(json(), C80_R58_H17_H18_SOURCE.glbSha256, 1005, C80_R58_H17_H18_VIEWS.dNormal.role, 'BOTH'), false);
});

test('R60 keeps the R59 receipt aliases and registry entries', () => {
  for (const n of [14421, 14382, 14510]) assert.deepEqual(c80SuccessorCowAliasOf(SHA, n), c80SuccessorCowAliasOf(C80_R58_H17_H18_SOURCE.glbSha256, n));
  assert.ok(isR32HFamilySha(SHA));
  assert.equal(r32hFamilyOf(SHA).views.dNormal.sceneIndex, 1005);
  assert.equal(r31WorkTestReview({ id: C80_R60_WORK_TEST_ID, path: `/private-model/work-test/${C80_R60_WORK_TEST_ID}.glb` }).source, C80_R60_SOURCE);
  assert.equal(r31ViewerSourceCapabilities(SHA).label, 'R60 511d65c5 (scene1005)');
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const at = worker.indexOf(`id: '${C80_R60_WORK_TEST_ID}'`);
  assert.ok(at > 0);
  assert.match(worker.slice(at, at + 700), /expectedSize: 75_506_000/);
  const reg = JSON.parse(readFileSync(new URL('../../.github/work-test-candidates.json', import.meta.url), 'utf8'));
  assert.equal(reg.candidates[C80_R60_WORK_TEST_ID].driveFileId, '1jhhbqI4RMp_0DVpctWrDk5oyB3C9dJDW');
});
