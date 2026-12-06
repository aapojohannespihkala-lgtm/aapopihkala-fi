import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {
  C80_R104_SOURCE, C80_R104_WORK_TEST_ID, C80_R105_SOURCE, C80_R105_VIEWS, C80_R105_WORK_TEST_ID,
  c80R32HViewerSceneIndices, isC80R32HSceneSource, r31WorkTestReview,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import {resolveC80437SuccessorReceiptScene} from '../../src/scripts/privateModelC80437SuccessorLayerInheritance.mjs';
import {c80R31TechnicalReviewNodeSet, resolveC80R36SocketRoots} from '../../src/scripts/privateModelC80R31TechnicalReview.mjs';
import {resolveConcealedTechnicalObjects} from '../../src/scripts/privateModelConcealedTechnicalPresentation.mjs';
import {r31ViewerSourceCapabilities} from '../../src/scripts/privateModelR31SourceCapabilities.mjs';

const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r105-scene-roots.json', import.meta.url), 'utf8'));
const sha = C80_R105_SOURCE.glbSha256;
const views = Object.values(C80_R105_VIEWS);

function sourceJson() {
  const json = Object.fromEntries(Object.entries(fixture.counts).map(([key, count]) => [key, new Array(count)]));
  json.nodes = Array.from({length: fixture.counts.nodes}, () => ({}));
  Object.assign(json.nodes, structuredClone(fixture.nodes));
  Object.assign(json.scenes, structuredClone(fixture.scenes));
  return {...json, asset: {extras: fixture.asset}, scene: fixture.defaultScene};
}

function mountedView(json, index) {
  const associations = new Map();
  const scene = {traverse(visit) {
    // The minimized fixture keeps only nodes needed by the mounted selectors.
    const stack = [...json.scenes[index].nodes].reverse().map(node => [node, this]);
    while (stack.length) {
      const [node, parent] = stack.pop();
      const source = json.nodes[node];
      if (!source.name) continue;
      const object = {parent, name: source.name};
      associations.set(object, {nodes: node});
      visit(object);
      for (const child of [...(source.children ?? [])].reverse()) stack.push([child, object]);
    }
  }};
  return {scene, associations, gltf: {parser: {json, associations}, scenes: {[index]: scene}}};
}

test('R105 authenticates one view family and rejects a substituted root or prior SHA', () => {
  const json = sourceJson();
  assert.deepEqual([...c80R32HViewerSceneIndices(json, sha)], [292, 1207, 1208, 1209, 1210]);
  for (const {sceneIndex, role, floor} of views) {
    assert.ok(isC80R32HSceneSource(json, sha, sceneIndex, role, floor));
    assert.ok(resolveC80437SuccessorReceiptScene(json, sha, sceneIndex));
    assert.equal(isC80R32HSceneSource(json, C80_R104_SOURCE.glbSha256, sceneIndex, role, floor), false);
    assert.equal(isC80R32HSceneSource(json, sha, sceneIndex - 40, role, floor), false);
  }
  json.scenes[1207].nodes = json.scenes[1207].nodes.map(node => node === 15939 ? 15709 : node);
  assert.equal(resolveC80437SuccessorReceiptScene(json, sha, 1207), null);
});

test('R105 keeps concealed networks and sockets; Elegance wells against the plinth, heater guides out', () => {
  const json = sourceJson();
  const technical = c80R31TechnicalReviewNodeSet(json, sha);
  for (const id of [14381, 14389, 16004, 14502, 14507, 15252, 15254, 15255, 15256, 15705, 15710, 15939, 15940, 15941, 15942, 15944, 15945, 15946]) {
    assert.ok(technical.has(id), `technical node ${id}`);
  }
  for (const id of [15359, 15360, 15361, 15362, 15363, 15706, 15707, 15708, 15709]) assert.equal(technical.has(id), false);
  for (const {sceneIndex, floor, role} of views) {
    for (const id of [15359, 15360, 15361, 15362, 15363, 11945]) assert.equal(json.scenes[sceneIndex].nodes.includes(id), false, role);
    const {gltf, scene, associations} = mountedView(json, sceneIndex);
    const concealed = resolveConcealedTechnicalObjects(gltf, scene, sceneIndex, sha, sha);
    assert.deepEqual(concealed.objects.map(object => associations.get(object).nodes),
      floor === 'BOTH' ? [15240, 15256] : [15256], role);
    const sockets = [...resolveC80R36SocketRoots(gltf, scene, sceneIndex, sha, sha)];
    assert.ok(sockets.some(object => associations.get(object).nodes === 15351), role);
    assert.equal(sockets.length, floor === 'BOTH' ? 22 : 8, role);
  }
  assert.deepEqual(r31ViewerSourceCapabilities(sha),
    {...r31ViewerSourceCapabilities(C80_R104_SOURCE.glbSha256), label: 'R105 b30d0890 (scene10501)'});
});

test('R105 identity is the same in viewer and Worker and is separate from R104', () => {
  const id = C80_R105_WORK_TEST_ID;
  const path = `/private-model/work-test/${id}.glb`;
  assert.equal(r31WorkTestReview({id, path}).source, C80_R105_SOURCE);
  assert.notEqual(id, C80_R104_WORK_TEST_ID);
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const declaration = worker.split('const C80_R105_B30D_WORK_TEST_CANDIDATE = {')[1].split('} as const')[0];
  assert.ok(declaration.includes(`id: '${id}'`));
  assert.ok(declaration.includes(`objectKey: 'work-test/${id}.glb'`));
  assert.ok(declaration.includes(`expectedSha256: '${sha}'`));
  assert.match(declaration, /expectedSize: 89_780_588/);
  assert.match(worker, /\n  C80_R105_B30D_WORK_TEST_CANDIDATE,\n/);
});
