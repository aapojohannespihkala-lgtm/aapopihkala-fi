import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  C80_R58_H17_H18_SOURCE as source, C80_R58_H17_H18_VIEWS as views,
  C80_R58_H17_H18_WORK_TEST_ID as id, C80_R58_SOURCE,
  c80R32HViewerSceneIndices, r31WorkTestReview, r31ViewerLayerSceneReceipt,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import { resolveH17H18SourceLeaf } from '../../src/scripts/privateModelH17H18SourceReceipt.mjs';
import { r31ViewerSourceCapabilities } from '../../src/scripts/privateModelR31SourceCapabilities.mjs';
import { c80SuccessorCowAliasOf, resolveC80437SuccessorReceiptScene } from '../../src/scripts/privateModelC80437SuccessorLayerInheritance.mjs';

const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-h17-h18-scene-roots.json', import.meta.url), 'utf8'));
const sha = '8bd26e0be8f6e5a170b549d22c889df9cbf75ab0ab22f1ac8d06bf0199c4bb68';
const fakeId = 'synthetic-drive-file-not-real';

function json() {
  const j = Object.fromEntries(Object.entries(fixture.counts).map(([table, n]) => [table, Array.from({ length: n }, () => ({}))]));
  j.asset = { extras: {
    ModelStage: 'WORK_TEST', current: false, asBuilt: false, HUMAN_REVIEW: 'NOT_RUN',
    viewerFloorScenes: { '1F': 350, '2F': 351, BOTH: 352 },
  } };
  j.scene = fixture.defaultScene;
  for (const [i, scene] of Object.entries(fixture.scenes)) j.scenes[i] = structuredClone(scene);
  for (let i = 350; i <= 357; i++) j.scenes[i] = { name: 'C80R2_history', nodes: [0] };
  return j;
}

test('H17/H18 routes four source-locked views and skips inherited floor indices', () => {
  const j = json();
  assert.equal(source.glbSha256, sha);
  assert.equal(source.baseGlbSha256, C80_R58_SOURCE.glbSha256);
  assert.deepEqual([...c80R32HViewerSceneIndices(j, sha)], [292, 1001, 1002, 1003, 1004]);
  for (const v of Object.values(views)) {
    assert.equal(r31ViewerLayerSceneReceipt(j, sha, v.sceneIndex)?.floor, v.floor);
    assert.ok(resolveC80437SuccessorReceiptScene(j, sha, v.sceneIndex));
  }
  assert.equal(r31ViewerLayerSceneReceipt(j, C80_R58_SOURCE.glbSha256, 1001), null);
  const roots = j.scenes[1001].nodes;
  [roots[0], roots[1]] = [roots[1], roots[0]];
  assert.throws(() => c80R32HViewerSceneIndices(j, sha), /SOURCE_MISMATCH/);
});

test('H17/H18 candidate keeps the protected exact-byte route and R58 capabilities', () => {
  const path = `/private-model/work-test/${id}.glb`;
  assert.equal(r31WorkTestReview({ id, path })?.source, source);
  assert.throws(() => r31WorkTestReview({ id, path: '/other.glb' }), /CANDIDATE_PATH_MISMATCH/);
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const at = worker.indexOf(`id: '${id}'`);
  assert.ok(at > 0);
  assert.match(worker.slice(at, at + 800), /expectedSize: 74_965_656/);
  assert.ok(worker.slice(at, at + 800).includes(`expectedSha256: '${sha}'`));
  assert.equal(source.zipDriveId, null);
  assert.deepEqual(r31ViewerSourceCapabilities(sha).runtimeExterior,
    r31ViewerSourceCapabilities(C80_R58_SOURCE.glbSha256).runtimeExterior);
  assert.deepEqual(c80SuccessorCowAliasOf(sha, 14421), c80SuccessorCowAliasOf(C80_R58_SOURCE.glbSha256, 14421));
});

test('H18 source receipt requires matching SHA, BOTH scene, parent, mesh and typed Drive ID', () => {
  const j = json();
  const parent = 15192;
  const leaf = 15189;
  j.nodes[parent] = { children: [leaf] };
  j.nodes[leaf] = { name: 'H18_R58_A_1F_N_GLAZING_DARK_VISUAL_ONLY_COW', mesh: 5606, extras: {
    sourceLinks: [
      '1974_1F_plan_HIST_PLAN_not_2026_material',
      'D_north_photo_2024_not_ABC_2026',
      'D_south_photo_2026_not_ABC_material',
    ].map((role, i) => ({ docId: fakeId + i, role })),
  } };
  const path = [parent, leaf];
  const receipt = resolveH17H18SourceLeaf(j, sha, 1001, leaf, path);
  assert.equal(receipt?.sources.length, 3);
  assert.equal(receipt.sources[0].url, `https://drive.google.com/file/d/${fakeId}0/view`);
  assert.equal(resolveH17H18SourceLeaf(j, sha, 1003, leaf, path), null);
  assert.equal(resolveH17H18SourceLeaf(j, C80_R58_SOURCE.glbSha256, 1001, leaf, path), null);
  assert.equal(resolveH17H18SourceLeaf(j, sha, 1001, leaf, [15196, leaf]), null);
  j.nodes[leaf].mesh++;
  assert.equal(resolveH17H18SourceLeaf(j, sha, 1001, leaf, path), null);
  j.nodes[leaf].mesh--;
  j.nodes[leaf].extras.sourceLinks[0].docId = fakeId + '/invalid';
  assert.equal(resolveH17H18SourceLeaf(j, sha, 1001, leaf, path), null);
});

test('H17 source receipt binds the typed High document and three archives', () => {
  const j = json();
  const parent = 15202;
  const leaf = 15201;
  j.nodes[parent] = { children: [leaf] };
  j.nodes[leaf] = { name: 'H17_C_2F_FACADE_UNDERSIDE_LIP_COW', mesh: 5609, extras: {
    sourceLinks: ['High_R47_H17_coplanar_GLB_world_intersection', 'R57_original_zip', 'H17_original_zip', 'R58_original_zip']
      .map((role, i) => ({ docId: fakeId + i, role })),
  } };
  const path = [parent, leaf];
  const receipt = resolveH17H18SourceLeaf(j, sha, 1002, leaf, path);
  assert.equal(receipt?.sources.length, 4);
  assert.equal(receipt.sources[0].url, `https://docs.google.com/document/d/${fakeId}0/edit`);
  assert.ok(receipt.sources.slice(1).every(s => s.url.startsWith('https://drive.google.com/file/d/')));
  j.nodes[parent].children.push(leaf);
  assert.equal(resolveH17H18SourceLeaf(j, sha, 1002, leaf, path), null);
});
