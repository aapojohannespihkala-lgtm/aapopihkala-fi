import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import {
  C80_R55_SOURCE, C80_R55_VIEWS, C80_R55_WORK_TEST_ID, C80_R52_SOURCE, C80_R52_VIEWS,
  isC80R32HSceneSource, isR32HFamilySha, r32hFamilyOf, r31ViewerLayerSceneReceipt, r31WorkTestReview, C80_R31_REVIEW_ROLES,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import { r31ViewerSourceCapabilities } from '../../src/scripts/privateModelR31SourceCapabilities.mjs';
import { c80SuccessorCowAliasOf } from '../../src/scripts/privateModelC80437SuccessorLayerInheritance.mjs';

// Real scene roots of the R55 GLB (597607e6, built by High). R52 -> R53 (H68 2F exterior door trims, root 15149)
// -> R54 (H72 north 2F white waterboards, root 15159) -> R55 (H77 south 1F/2F white waterboards with 2F threshold
// gaps, root 15163). Offline check at receipt (30.11.2026): mesh paths resolve to the same layers as R52
// (0 differences), sockets 21/7, concealed networks 2/1, technical roots identical.
const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r55-scene-roots.json', import.meta.url), 'utf8'));
const SHA = C80_R55_SOURCE.glbSha256;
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

test('R55 = R52 + 2F door trims and north/south waterboards: descriptor, views, gate', () => {
  assert.equal(SHA, '597607e69420960e9ab64c1225606e5df8447fc297365c9f70fcb502d68dc525');
  assert.equal(C80_R55_SOURCE.baseGlbSha256, C80_R52_SOURCE.glbSha256);
  assert.equal(C80_R55_SOURCE.chainGlbSha256.R52, C80_R52_SOURCE.glbSha256);
  assert.deepEqual(fixture.counts, { scenes: 985, nodes: 15170, meshes: 5589, materials: 866, accessors: 12290, bufferViews: 12297 });
  assert.equal(fixture.nodes['15114'].name, 'R48_ABC_1F_APERTURE_DARK_BACKING_VISUAL_ONLY_WORK_TEST');
  assert.ok(fixture.nodes['15119'].name.endsWith('__R49_NORTH_KP011_JAMB_COW'));
  assert.equal(fixture.nodes['15120'].name, 'R50_ABC_1F_SEAM_BOARD_FILL_H29_H31_H36_WORK_TEST');
  assert.equal(fixture.nodes['15132'].name, 'R51_ABC_2F_BALCONY_SLAB_OUTER_DARK_FASCIA_H24_H37_WORK_TEST_HOST_HOLD');
  assert.equal(fixture.nodes['15133'].name, 'R52_H64_ABC_2F_D2015_DOOR_FRAMES_COW_WORK_TEST_HOST_HOLD');
  assert.equal(fixture.nodes['15149'].name, 'R53_H68_ABC_2F_EXTERIOR_DOOR_TRIMS_D2015_PROXY_WORK_TEST_HOST_HOLD');
  assert.equal(fixture.nodes['15163'].name, 'R55_H77_ABC_SOUTH_1F2F_WHITE_WATERBOARD_H70_COW_WORK_TEST_HOST_HOLD');
  const j = json();
  for (const v of Object.values(C80_R55_VIEWS)) {
    const roots = j.scenes[v.sceneIndex].nodes;
    assert.equal(roots.length, v.rootCount, v.role);
    assert.ok(!roots.includes(13502) && roots.includes(12312), v.role);
    for (const r of [15114, 15119, 15116, 15120, 15132, 15133, 15149, 15159, 15163, 14759, 14935, 15111]) assert.equal(roots.includes(r), v.floor === 'BOTH', `${v.role} ${r}`);
    for (const r of [14170, 14511, 14518, 14582, 15115]) assert.ok(!roots.includes(r), `${v.role} ${r}`);
    assert.equal(isC80R32HSceneSource(j, SHA, v.sceneIndex, v.role, v.floor), true, v.role);
    assert.ok(r31ViewerLayerSceneReceipt(j, SHA, v.sceneIndex));
    assert.ok(C80_R31_REVIEW_ROLES[v.role]);
  }
  const back = json(); back.scenes[981].nodes = [...back.scenes[981].nodes, 15115];
  assert.equal(isC80R32HSceneSource(back, SHA, 981, C80_R55_VIEWS.dNormal.role, 'BOTH'), false);
  assert.equal(isC80R32HSceneSource(json(), C80_R52_SOURCE.glbSha256, 981, C80_R52_VIEWS.dNormal.role, 'BOTH'), false);
});

test('R55 keeps the R44/R52 receipt aliases and registry entries', () => {
  for (const n of [14421, 14382, 14510]) assert.deepEqual(c80SuccessorCowAliasOf(SHA, n), c80SuccessorCowAliasOf(C80_R52_SOURCE.glbSha256, n));
  assert.ok(c80SuccessorCowAliasOf(SHA, 14421));
  assert.ok(isR32HFamilySha(SHA));
  assert.equal(r32hFamilyOf(SHA).views.dNormal.sceneIndex, 981);
  assert.equal(r31WorkTestReview({ id: C80_R55_WORK_TEST_ID, path: `/private-model/work-test/${C80_R55_WORK_TEST_ID}.glb` }).source, C80_R55_SOURCE);
  assert.equal(r31ViewerSourceCapabilities(SHA).label, 'R55 597607e6 (scene981)');
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const at = worker.indexOf(`id: '${C80_R55_WORK_TEST_ID}'`);
  assert.ok(at > 0);
  assert.match(worker.slice(at, at + 700), /expectedSize: 74_667_480/);
  const reg = JSON.parse(readFileSync(new URL('../../.github/work-test-candidates.json', import.meta.url), 'utf8'));
  assert.ok(JSON.stringify(reg).includes(C80_R55_WORK_TEST_ID));
});
