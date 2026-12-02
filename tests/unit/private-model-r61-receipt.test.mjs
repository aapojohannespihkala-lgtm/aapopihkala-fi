import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  C80_R60_SOURCE, C80_R61_SOURCE, C80_R61_VIEWS, C80_R61_WORK_TEST_ID,
  c80R32HViewerSceneIndices, isC80R32HSceneSource, r31WorkTestReview,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import {
  c80SuccessorCowAliasOf, resolveC80437SuccessorReceiptScene,
} from '../../src/scripts/privateModelC80437SuccessorLayerInheritance.mjs';
import {
  c80R31TechnicalReviewNodeSet, resolveC80R36SocketRoots,
} from '../../src/scripts/privateModelC80R31TechnicalReview.mjs';
import { resolveConcealedTechnicalObjects } from '../../src/scripts/privateModelConcealedTechnicalPresentation.mjs';
import { r31ViewerSourceCapabilities } from '../../src/scripts/privateModelR31SourceCapabilities.mjs';

// Exact scene roots and selected viewer identities from the SHA-verified R61 GLB.
const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r61-scene-roots.json', import.meta.url), 'utf8'));
const sha = C80_R61_SOURCE.glbSha256;
const views = Object.values(C80_R61_VIEWS);

function sourceJson() {
  const json = Object.fromEntries(Object.entries(fixture.counts).map(([key, count]) => [key, new Array(count)]));
  // The review walks the entire node array, including unneeded historical nodes.
  json.nodes = Array.from({ length: fixture.counts.nodes }, () => ({}));
  Object.assign(json.nodes, structuredClone(fixture.nodes));
  Object.assign(json.scenes, structuredClone(fixture.scenes));
  return { ...json, asset: { extras: { ...fixture.asset } }, scene: fixture.defaultScene };
}

function mountedView(json, index) {
  const associations = new Map();
  const scene = {
    traverse(visit) {
      function walk(object) {
        visit(object);
        object.children.forEach(walk);
      }
      walk(this);
    },
  };
  function mount(node, parent) {
    const source = json.nodes[node];
    const object = { parent, name: source.name };
    associations.set(object, { nodes: node });
    object.children = (source.children ?? []).filter(id => json.nodes[id].name).map(id => mount(id, object));
    return object;
  }
  scene.children = json.scenes[index].nodes.filter(id => json.nodes[id].name).map(id => mount(id, scene));
  return { scene, gltf: { parser: { json, associations }, scenes: { [index]: scene } } };
}

test('R61 pins the four opt-in views and rejects the R60 electrical root', () => {
  const json = sourceJson();
  assert.equal(sha, '7623243b0f1c3deb347cc2b2245e23f72df74035423258edf183bd8f2060ad27');
  assert.equal(C80_R61_SOURCE.baseGlbSha256, C80_R60_SOURCE.glbSha256);
  assert.deepEqual([...c80R32HViewerSceneIndices(json, sha)], [292, 1009, 1010, 1011, 1012]);
  for (const { sceneIndex, role, floor } of views) {
    assert.ok(isC80R32HSceneSource(json, sha, sceneIndex, role, floor), role);
    assert.ok(resolveC80437SuccessorReceiptScene(json, sha, sceneIndex), role);
    assert.equal(isC80R32HSceneSource(json, C80_R60_SOURCE.glbSha256, sceneIndex, role, floor), false);
  }
  json.scenes[1009].nodes = json.scenes[1009].nodes.map(node => node === 15256 ? 15245 : node);
  assert.equal(isC80R32HSceneSource(json, sha, 1009, 'R61_D_NORMAL', 'BOTH'), false);
  assert.equal(resolveC80437SuccessorReceiptScene(json, sha, 1009), null);
});

test('R61 preserves R60 layer receipts and technical capabilities', () => {
  const json = sourceJson();
  assert.equal(json.nodes[15251].mesh, 5650);
  assert.equal(json.nodes[15251].extras.r61SourceNode, 13902);
  for (const id of [14421, 14382, 14510]) {
    assert.deepEqual(c80SuccessorCowAliasOf(sha, id), c80SuccessorCowAliasOf(C80_R60_SOURCE.glbSha256, id));
  }
  const oldCapabilities = r31ViewerSourceCapabilities(C80_R60_SOURCE.glbSha256);
  assert.deepEqual(r31ViewerSourceCapabilities(sha), { ...oldCapabilities, label: 'R61 7623243b (scene1009)' });
  const technical = c80R31TechnicalReviewNodeSet(json, sha);
  for (const id of [14381, 14389, 14391, 14502, 14507, 15252, 15254, 15255, 15256]) {
    assert.ok(technical.has(id), `technical node ${id}`);
  }
});

test('R61 keeps the mounted socket and concealed network counts in each view', () => {
  const json = sourceJson();
  for (const { sceneIndex, floor, role } of views) {
    const { gltf, scene } = mountedView(json, sceneIndex);
    const concealed = resolveConcealedTechnicalObjects(gltf, scene, sceneIndex, sha, sha);
    const concealedIds = concealed.objects.map(object => gltf.parser.associations.get(object).nodes);
    assert.deepEqual(concealedIds, floor === 'BOTH' ? [15240, 15256] : [15256], role);
    assert.equal(resolveC80R36SocketRoots(gltf, scene, sceneIndex, sha, sha).size, floor === 'BOTH' ? 21 : 7, role);
  }
});

test('R61 uses the same candidate and exact GLB identity in viewer and Worker', () => {
  const path = `/private-model/work-test/${C80_R61_WORK_TEST_ID}.glb`;
  assert.equal(r31WorkTestReview({ id: C80_R61_WORK_TEST_ID, path }).source, C80_R61_SOURCE);
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const declaration = worker.split("const C80_R61_7623_WORK_TEST_CANDIDATE = {")[1].split('} as const')[0];
  assert.ok(declaration.includes(`id: '${C80_R61_WORK_TEST_ID}'`));
  assert.ok(declaration.includes("expectedSize: 75_676_016"));
  assert.ok(declaration.includes(`expectedSha256: '${sha}'`));
  assert.match(worker, /\n  C80_R61_7623_WORK_TEST_CANDIDATE,\n/);
});
