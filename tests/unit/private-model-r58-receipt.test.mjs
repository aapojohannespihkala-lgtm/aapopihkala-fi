import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import {
  C80_R58_SOURCE, C80_R58_VIEWS, C80_R58_WORK_TEST_ID, C80_R57_SOURCE, C80_R57_VIEWS,
  isC80R32HSceneSource, isR32HFamilySha, r32hFamilyOf, r31ViewerLayerSceneReceipt, r31WorkTestReview, C80_R31_REVIEW_ROLES,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import { r31ViewerSourceCapabilities } from '../../src/scripts/privateModelR31SourceCapabilities.mjs';
import { c80SuccessorCowAliasOf } from '../../src/scripts/privateModelC80437SuccessorLayerInheritance.mjs';

// Real scene roots of the R58 GLB (13d6c9c8, CLAUDE-C11-R58-PARVEKEKOKOAMINEN-20261201): R57 + High kits H74/H76
// (balcony tops, fronts, sides, door leaves; root 15188). Offline check at receipt (1.12.2026): mesh paths resolve to
// the same layers as R57 (0 differences), sockets 21/7, concealed networks 2/1, technical roots identical.
const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r58-scene-roots.json', import.meta.url), 'utf8'));
const SHA = C80_R58_SOURCE.glbSha256;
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

test('R58 = R57 + balcony kits H74/H76: descriptor, views, gate', () => {
  assert.equal(SHA, '13d6c9c8e4ab777eaa0c099d5aad0fd3546d2a824650147cf8be993898300f68');
  assert.equal(C80_R58_SOURCE.baseGlbSha256, C80_R57_SOURCE.glbSha256);
  assert.equal(C80_R58_SOURCE.chainGlbSha256.R57, C80_R57_SOURCE.glbSha256);
  assert.deepEqual(fixture.counts, { scenes: 997, nodes: 15189, meshes: 5606, materials: 867, accessors: 12324, bufferViews: 12331 });
  assert.equal(fixture.nodes['15114'].name, 'R48_ABC_1F_APERTURE_DARK_BACKING_VISUAL_ONLY_WORK_TEST');
  assert.ok(fixture.nodes['15119'].name.endsWith('__R49_NORTH_KP011_JAMB_COW'));
  assert.equal(fixture.nodes['15120'].name, 'R50_ABC_1F_SEAM_BOARD_FILL_H29_H31_H36_WORK_TEST');
  assert.equal(fixture.nodes['15132'].name, 'R51_ABC_2F_BALCONY_SLAB_OUTER_DARK_FASCIA_H24_H37_WORK_TEST_HOST_HOLD');
  assert.equal(fixture.nodes['15133'].name, 'R52_H64_ABC_2F_D2015_DOOR_FRAMES_COW_WORK_TEST_HOST_HOLD');
  assert.equal(fixture.nodes['15149'].name, 'R53_H68_ABC_2F_EXTERIOR_DOOR_TRIMS_D2015_PROXY_WORK_TEST_HOST_HOLD');
  assert.equal(fixture.nodes['15163'].name, 'R55_H77_ABC_SOUTH_1F2F_WHITE_WATERBOARD_H70_COW_WORK_TEST_HOST_HOLD');
  assert.equal(fixture.nodes['15170'].name, 'R56_H78_ABC_NORTH_1F_STORAGE_OVERHEAD_2F_COVERAGE_ROOT_WORK_TEST_NOT_WALKABLE');
  assert.equal(fixture.nodes['15174'].name, 'R57_NORTH_SLOPE_SNOW_GUARDS_PISKO_TYPE_BEST_ESTIMATE_WORK_TEST_HOST_HOLD');
  assert.equal(fixture.nodes['15188'].name, 'R58_ABC_2F_BALCONY_DECK_FRONT_SIDES_DOORLEAVES_H74_H76_WORK_TEST_HOST_HOLD');
  const j = json();
  for (const v of Object.values(C80_R58_VIEWS)) {
    const roots = j.scenes[v.sceneIndex].nodes;
    assert.equal(roots.length, v.rootCount, v.role);
    assert.ok(!roots.includes(13502) && roots.includes(12312), v.role);
    for (const r of [15114, 15119, 15116, 15120, 15132, 15133, 15149, 15159, 15163, 15170, 15174, 15188, 14759, 14935, 15111]) assert.equal(roots.includes(r), v.floor === 'BOTH', `${v.role} ${r}`);
    for (const r of [14170, 14511, 14518, 14582, 15115]) assert.ok(!roots.includes(r), `${v.role} ${r}`);
    assert.equal(isC80R32HSceneSource(j, SHA, v.sceneIndex, v.role, v.floor), true, v.role);
    assert.ok(r31ViewerLayerSceneReceipt(j, SHA, v.sceneIndex));
    assert.ok(C80_R31_REVIEW_ROLES[v.role]);
  }
  const back = json(); back.scenes[993].nodes = [...back.scenes[993].nodes, 15115];
  assert.equal(isC80R32HSceneSource(back, SHA, 993, C80_R58_VIEWS.dNormal.role, 'BOTH'), false);
  assert.equal(isC80R32HSceneSource(json(), C80_R57_SOURCE.glbSha256, 993, C80_R57_VIEWS.dNormal.role, 'BOTH'), false);
});

test('R58 keeps the R44/R57 receipt aliases and registry entries', () => {
  for (const n of [14421, 14382, 14510]) assert.deepEqual(c80SuccessorCowAliasOf(SHA, n), c80SuccessorCowAliasOf(C80_R57_SOURCE.glbSha256, n));
  assert.ok(c80SuccessorCowAliasOf(SHA, 14421));
  assert.ok(isR32HFamilySha(SHA));
  assert.equal(r32hFamilyOf(SHA).views.dNormal.sceneIndex, 993);
  assert.equal(r31WorkTestReview({ id: C80_R58_WORK_TEST_ID, path: `/private-model/work-test/${C80_R58_WORK_TEST_ID}.glb` }).source, C80_R58_SOURCE);
  assert.equal(r31ViewerSourceCapabilities(SHA).label, 'R58 13d6c9c8 (scene993)');
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const at = worker.indexOf(`id: '${C80_R58_WORK_TEST_ID}'`);
  assert.ok(at > 0);
  assert.match(worker.slice(at, at + 700), /expectedSize: 74_848_912/);
  const reg = JSON.parse(readFileSync(new URL('../../.github/work-test-candidates.json', import.meta.url), 'utf8'));
  assert.ok(JSON.stringify(reg).includes(C80_R58_WORK_TEST_ID));
});
