import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {
  C80_R188R_SOURCE, C80_R190F_SOURCE, C80_R190F_VIEWS, C80_R190F_WORK_TEST_ID,
  c80R32HViewerSceneIndices, isC80R32HSceneSource,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import {resolveC80437SuccessorBuildingNode, resolveC80437SuccessorReceiptScene} from '../../src/scripts/privateModelC80437SuccessorLayerInheritance.mjs';
import {c80R31TechnicalReviewNodeSet, resolveC80R36SocketRoots} from '../../src/scripts/privateModelC80R31TechnicalReview.mjs';
import {resolveConcealedTechnicalObjects} from '../../src/scripts/privateModelConcealedTechnicalPresentation.mjs';

const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r190f-scene-roots.json', import.meta.url), 'utf8'));
const sha = C80_R190F_SOURCE.glbSha256;
const views = Object.values(C80_R190F_VIEWS);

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

test('R190f authenticates its own four views, keeps scene 1422 as glTF default and rejects R188r SHA or a substituted root', () => {
  const json = sourceJson();
  assert.equal(C80_R190F_WORK_TEST_ID, 'c80-r190f-308819ed-astrakorjaus21-sc19046-sc19049-work-test');
  assert.equal(json.scene, 1422);
  assert.deepEqual([...c80R32HViewerSceneIndices(json, sha)], [1422, 1542, 1543, 1544, 1545]);
  for (const {sceneIndex, role, floor} of views) {
    assert.ok(isC80R32HSceneSource(json, sha, sceneIndex, role, floor), role);
    assert.ok(resolveC80437SuccessorReceiptScene(json, sha, sceneIndex), role);
    assert.equal(isC80R32HSceneSource(json, C80_R188R_SOURCE.glbSha256, sceneIndex, role, floor), false);
  }
  json.scenes[1542].nodes = json.scenes[1542].nodes.filter(node => node !== 20931);
  assert.equal(isC80R32HSceneSource(json, sha, 1542, 'R190F_D_NORMAL', 'BOTH'), false);
});

test('R190f normal views drop the concealed MEP networks (owner 22.12.), service views keep them; 22/8 sockets in every view', () => {
  const json = sourceJson();
  const technical = c80R31TechnicalReviewNodeSet(json, sha);
  for (const id of [19061, 19208, 19172, 25085]) assert.ok(technical.has(id), `technical ${id}`);
  for (const {sceneIndex, floor, role} of views) {
    const {gltf, scene, associations} = mountedView(json, sceneIndex);
    const concealed = resolveConcealedTechnicalObjects(gltf, scene, sceneIndex, sha, sha);
    const service = role.endsWith('_SERVICE');
    assert.deepEqual(concealed.objects.map(object => associations.get(object).nodes),
      !service ? [] : floor === 'BOTH' ? [25085, 25064] : [25085], role);
    assert.equal([...resolveC80R36SocketRoots(gltf, scene, sceneIndex, sha, sha)].length, floor === 'BOTH' ? 22 : 8, role);
  }
  for (const index of [1542, 1544]) for (const id of [25085, 25064]) assert.equal(json.scenes[index].nodes.includes(id), false);
});

test('R190f west wall 1F+2F is one COW surface (12439 -> 20931) on the exterior wall layer in both D views; 2F wall 12440 only in 2F views', () => {
  const json = sourceJson();
  for (const index of [1542, 1543]) {
    const part = resolveC80437SuccessorBuildingNode(json, sha, index, 20931, [20931]);
    assert.equal(part?.id, 'architecture-walls-exterior');
    assert.equal(json.scenes[index].nodes.includes(12440), false);
  }
  for (const index of [1544, 1545]) assert.ok(json.scenes[index].nodes.includes(12440));
});

test('R190f keeps the R189w D/C outer boarding COW copy (19209 -> 25008) in both D views; B/A boarding unchanged', () => {
  const json = sourceJson();
  assert.ok(json.nodes[25008].name.startsWith(json.nodes[19209].name));
  for (const index of [1542, 1543]) {
    assert.ok(json.scenes[index].nodes.includes(25008));
    assert.equal(json.scenes[index].nodes.includes(19209), false);
  }
  for (const index of [1544, 1545]) assert.equal(json.scenes[index].nodes.includes(25008), false);
  assert.equal(json.nodes[25009].name.startsWith('R112_BALCONY_ESCAPE_LADDERS_DC_AND_AB'), true);
});

test('R190f keeps every R190e node id and scene root; four LATE copies (Savo grilles, upper-WC handles) replace their 1422 roots in all four views', () => {
  const json = sourceJson();
  assert.equal(json.nodes.length, 25872);
  const swaps = [[18539, 25402], [18601, 25578], [18663, 25754], [15114, 25755], [15133, 25771], [15149, 25781], [22703, 25789], [12134, 25793],
    [16296, 25814], [16297, 25835], [16298, 25856], [15163, 25863], [15701, 25867]];
  for (const index of [1542, 1543]) for (const [oldRoot, newRoot] of swaps) {
    assert.equal(json.scenes[index].nodes.includes(oldRoot), false);
    assert.ok(json.scenes[index].nodes.includes(newRoot));
  }
  for (const index of [1544, 1545]) for (const [, newRoot] of swaps) assert.equal(json.scenes[index].nodes.includes(newRoot), false);
  const late = [[12136, 25868], [14066, 25869], [14067, 25870], [12137, 25871]];
  for (const index of [1542, 1543, 1544, 1545]) for (const [oldRoot, newRoot] of late) {
    assert.equal(json.scenes[index].nodes.includes(oldRoot), false);
    assert.ok(json.scenes[index].nodes.includes(newRoot));
  }
});

test('R190f is the desktop default (owner rule: newest model is the default)', async () => {
  const {DESKTOP_START_CANDIDATE_ID} = await import('../../src/scripts/privateModelDesktopToolbar.mjs');
  assert.equal(DESKTOP_START_CANDIDATE_ID, C80_R190F_WORK_TEST_ID);
});
