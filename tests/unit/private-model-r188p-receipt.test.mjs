import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {
  C80_R188I_SOURCE, C80_R188P_SOURCE, C80_R188P_VIEWS, C80_R188P_WORK_TEST_ID,
  c80R32HViewerSceneIndices, isC80R32HSceneSource,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import {resolveC80437SuccessorReceiptScene} from '../../src/scripts/privateModelC80437SuccessorLayerInheritance.mjs';
import {c80R31TechnicalReviewNodeSet, resolveC80R36SocketRoots} from '../../src/scripts/privateModelC80R31TechnicalReview.mjs';
import {resolveConcealedTechnicalObjects} from '../../src/scripts/privateModelConcealedTechnicalPresentation.mjs';

const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r188p-scene-roots.json', import.meta.url), 'utf8'));
const sha = C80_R188P_SOURCE.glbSha256;
const views = Object.values(C80_R188P_VIEWS);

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

test('R188p authenticates its own four views, keeps scene 1422 as glTF default and rejects R188i SHA or a substituted root', () => {
  const json = sourceJson();
  assert.equal(C80_R188P_WORK_TEST_ID, 'c80-r188p-5352457e-eteinen-sovitus-porras-sc18865-sc18868-work-test');
  assert.equal(json.scene, 1422);
  assert.deepEqual([...c80R32HViewerSceneIndices(json, sha)], [1422, 1478, 1479, 1480, 1481]);
  for (const {sceneIndex, role, floor} of views) {
    assert.ok(isC80R32HSceneSource(json, sha, sceneIndex, role, floor), role);
    assert.ok(resolveC80437SuccessorReceiptScene(json, sha, sceneIndex), role);
    assert.equal(isC80R32HSceneSource(json, C80_R188I_SOURCE.glbSha256, sceneIndex, role, floor), false);
  }
  json.scenes[1478].nodes = json.scenes[1478].nodes.filter(node => node !== 20412);
  assert.equal(isC80R32HSceneSource(json, sha, 1478, 'R188P_D_NORMAL', 'BOTH'), false);
});

test('R188p keeps the concealed 1F/2F networks (1F root re-cloned as 20412), the 22/8 sockets (PR08 root 20267) and the technical roots', () => {
  const json = sourceJson();
  const technical = c80R31TechnicalReviewNodeSet(json, sha);
  for (const id of [19061, 19208, 19172, 19191]) assert.ok(technical.has(id), `technical ${id}`);
  for (const {sceneIndex, floor, role} of views) {
    const {gltf, scene, associations} = mountedView(json, sceneIndex);
    const concealed = resolveConcealedTechnicalObjects(gltf, scene, sceneIndex, sha, sha);
    assert.deepEqual(concealed.objects.map(object => associations.get(object).nodes),
      floor === 'BOTH' ? [19191, 20412] : [19191], role);
    assert.equal([...resolveC80R36SocketRoots(gltf, scene, sceneIndex, sha, sha)].length, floor === 'BOTH' ? 22 : 8, role);
  }
});
