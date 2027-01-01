import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {
  C80_R190I_SOURCE, C80_R190J_SOURCE, C80_R190J_VIEWS, C80_R190J_WORK_TEST_ID,
  c80R32HViewerSceneIndices, isC80R32HSceneSource, r31WorkTestReview,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import {resolveC80437SuccessorBuildingNode, resolveC80437SuccessorReceiptScene} from '../../src/scripts/privateModelC80437SuccessorLayerInheritance.mjs';
import {c80R31TechnicalReviewNodeSet, resolveC80R36SocketRoots} from '../../src/scripts/privateModelC80R31TechnicalReview.mjs';
import {resolveConcealedTechnicalObjects} from '../../src/scripts/privateModelConcealedTechnicalPresentation.mjs';

import {c80437Fingerprint} from '../../src/scripts/privateModelC80437SourceProfile.mjs';
import receipt from '../../src/scripts/privateModelR190jLayerFingerprints.json' with {type:'json'};

const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r190j-scene-roots.json', import.meta.url), 'utf8'));
const sha = C80_R190J_SOURCE.glbSha256;
const views = Object.values(C80_R190J_VIEWS);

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

test('R190j authenticates its own four views, keeps scene 1422 as glTF default and rejects R190i SHA or a substituted root', () => {
  const json = sourceJson();
  assert.equal(C80_R190J_WORK_TEST_ID, 'c80-r190j-f98013f4-astrakorjaus25-sc19062-sc19065-work-test');
  assert.equal(json.scene, 1422);
  assert.deepEqual([...c80R32HViewerSceneIndices(json, sha)], [1422, 1542, 1543, 1544, 1545]);
  for (const {sceneIndex, role, floor} of views) {
    assert.ok(isC80R32HSceneSource(json, sha, sceneIndex, role, floor), role);
    assert.ok(resolveC80437SuccessorReceiptScene(json, sha, sceneIndex), role);
    assert.equal(isC80R32HSceneSource(json, C80_R190I_SOURCE.glbSha256, sceneIndex, role, floor), false);
  }
  json.scenes[1542].nodes = json.scenes[1542].nodes.filter(node => node !== 20931);
  assert.equal(isC80R32HSceneSource(json, sha, 1542, 'R190J_D_NORMAL', 'BOTH'), false);
});

test('R190j normal views drop the concealed MEP networks (owner 22.12.), service views keep them; 22/8 sockets in every view', () => {
  const json = sourceJson();
  const technical = c80R31TechnicalReviewNodeSet(json, sha);
  for (const id of [19061, 19208, 19172, 25085, 25895, 25909]) assert.ok(technical.has(id), `technical ${id}`);
  for (const {sceneIndex, floor, role} of views) {
    const {gltf, scene, associations} = mountedView(json, sceneIndex);
    const concealed = resolveConcealedTechnicalObjects(gltf, scene, sceneIndex, sha, sha);
    const service = role.endsWith('_SERVICE');
    assert.deepEqual(concealed.objects.map(object => associations.get(object).nodes),
      !service ? [] : floor === 'BOTH' ? [25085, 25064] : [25085], role);
    const sockets = [...resolveC80R36SocketRoots(gltf, scene, sceneIndex, sha, sha)].map(o => associations.get(o).nodes);
    assert.equal(sockets.length, floor === 'BOTH' ? 22 : 8, role);
    assert.equal(sockets.includes(25895), floor === 'BOTH');
    assert.ok(sockets.includes(25909));
    assert.ok(!sockets.includes(11560) && !sockets.includes(11574));
  }
  for (const index of [1542, 1544]) for (const id of [25085, 25064]) assert.equal(json.scenes[index].nodes.includes(id), false);
});

test('R190j west wall 1F+2F is one COW surface (12439 -> 20931) on the exterior wall layer in both D views; 2F wall 12440 only in 2F views', () => {
  const json = sourceJson();
  for (const index of [1542, 1543]) {
    const part = resolveC80437SuccessorBuildingNode(json, sha, index, 20931, [20931]);
    assert.equal(part?.id, 'architecture-walls-exterior');
    assert.equal(json.scenes[index].nodes.includes(12440), false);
  }
  for (const index of [1544, 1545]) assert.ok(json.scenes[index].nodes.includes(12440));
});

test('R190j keeps the R189w D/C outer boarding COW copy (19209 -> 25008) in both D views; B/A boarding unchanged', () => {
  const json = sourceJson();
  assert.ok(json.nodes[25008].name.startsWith(json.nodes[19209].name));
  for (const index of [1542, 1543]) {
    assert.ok(json.scenes[index].nodes.includes(25008));
    assert.equal(json.scenes[index].nodes.includes(19209), false);
  }
  for (const index of [1544, 1545]) assert.equal(json.scenes[index].nodes.includes(25008), false);
  assert.equal(json.nodes[25009].name.startsWith('R112_BALCONY_ESCAPE_LADDERS_DC_AND_AB'), true);
});

test('R190j retains the R190g LATE roots and all node IDs', () => {
  const json = sourceJson();
  assert.equal(json.nodes.length, 25915);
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

test('R190j pins the Worker, Drive registry and exact review path to one GLB', () => {
  const id = C80_R190J_WORK_TEST_ID;
  const path = `/private-model/work-test/${id}.glb`;
  assert.equal(sha, 'f98013f423df72c566e21cd8c058fec8468d8cf70d79e38fb6d7668cf82bd714');
  assert.equal(C80_R190J_SOURCE.glbBytes, 92319320);
  assert.equal(r31WorkTestReview({id, path}).source, C80_R190J_SOURCE);
  assert.throws(() => r31WorkTestReview({id, path: path + '?x'}), /CANDIDATE_PATH_MISMATCH/);
  const registry = JSON.parse(readFileSync(new URL('../../.github/work-test-candidates.json', import.meta.url), 'utf8'));
  assert.equal(registry.candidates[id].driveFileId, '1bWrQl38hV240kapAhAjlm7jxaGQI558S');
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const start = worker.indexOf(`id: '${id}'`);
  assert.ok(start > 0);
  const block = worker.slice(start, worker.indexOf('} as const', start));
  assert.ok(block.includes(`objectKey: 'work-test/${id}.glb'`));
  assert.ok(block.includes(`expectedSha256: '${sha}'`));
  assert.ok(block.includes('expectedSize: 92_319_320'));
});

test('R190j keeps the original 16160 only upstairs and authenticates the 40 nodes from R190g', () => {
  const json = sourceJson();
  const sources = [16146, 16160, 25008, 25010, 24762, 23719, 23720, 23722, 23723, 23724,
    ...Array.from({length: 28}, (_, i) => 11547 + i), 24701, 24382];
  sources.forEach((source, i) => {
    const n = 25872 + i;
    assert.equal(json.nodes[n].extras.IKK2612COW.sourceNode, source);
    assert.equal(receipt.fingerprints[n], c80437Fingerprint(json.nodes[n]));
    assert.equal(receipt.aliases[n].fnv, receipt.fingerprints[n]);
  });
  for (const {sceneIndex, floor, role} of views) {
    const roots = json.scenes[sceneIndex].nodes;
    const both = floor === 'BOTH';
    assert.equal(roots.includes(16160), !both);
    for (const n of [11560, 11574, 16146]) assert.ok(!roots.includes(n));
    const common = [25877, 25878, 25879, 25909, 25910, 25911];
    const extra = both ? [25872, 25873, 25876, 25880, 25881, 25895] : [25874, 25875];
    assert.deepEqual(roots.filter(n => n >= 25872 && n < 25912).sort((a,b) => a-b), [...common, ...extra].sort((a,b) => a-b));
    const j = roots.indexOf(both ? 25873 : 16160);
    roots[j] = both ? 16160 : 25873;
    assert.equal(isC80R32HSceneSource(json, sha, sceneIndex, role, floor), false);
  }
});

test('R190j vent and roof fingerprints reject changed geometry and a renamed socket fails closed', () => {
  const json = sourceJson();
  for (const {sceneIndex, floor} of views) {
    const vents = floor === 'BOTH' ? [25877,25878,25879,25880,25881] : [25877,25878,25879];
    for (const n of vents) {
      const part = () => resolveC80437SuccessorBuildingNode(json, sha, sceneIndex, n, [n]);
      assert.equal(part()?.id, 'architecture-windows');
      json.nodes[n].mesh++;
      assert.equal(part(), null);
      json.nodes[n].mesh--;
    }
  }
  const n = Number(Object.keys(receipt.roof.parts)[0]);
  const roof = () => resolveC80437SuccessorBuildingNode(json, sha, 1542, n, [receipt.roof.root, n]);
  assert.equal(roof()?.id, 'roof');
  json.nodes[n].mesh++;
  assert.equal(roof(), null);
  const {gltf, scene} = mountedView(json, 1542);
  json.nodes[25909].name += '_wrong';
  assert.equal(resolveC80R36SocketRoots(gltf, scene, 1542, sha, sha), null);
});

test('R190j replaces only the WC wall in each active root list and keeps both service copies', () => {
  const prior = JSON.parse(readFileSync(new URL('../fixtures/private-model-r190i-scene-roots.json', import.meta.url), 'utf8'));
  const joint = fixture.nodes[25914];
  assert.equal(joint.extras.IKK2612COW.sourceNode, 13164);
  assert.equal(joint.extras.IKK2612COW.sourceGLBSHA256, C80_R190I_SOURCE.glbSha256);
  assert.equal(receipt.aliases[25914].fnv, c80437Fingerprint(joint));
  assert.equal(receipt.fingerprints[24384], c80437Fingerprint(fixture.nodes[24384]));
  assert.equal(fixture.counts.nodes, prior.counts.nodes + 1);
  assert.equal(fixture.counts.meshes, prior.counts.meshes + 5);
  for (const [pos, n] of [23607, 23608, 23609, 24384, 25914].entries()) {
    assert.equal(fixture.nodes[n].mesh, prior.counts.meshes + pos);
  }
  for (const {sceneIndex, role, floor} of views) {
    const json = sourceJson();
    const before = prior.scenes[sceneIndex].nodes;
    const roots = json.scenes[sceneIndex].nodes;
    assert.deepEqual(roots, before.map(n => n === 13164 ? 25914 : n));
    for (const n of [25912, 25913]) assert.equal(roots.includes(n), sceneIndex === 1543);
    const resolve = () => resolveC80437SuccessorBuildingNode(json, sha, sceneIndex, 25914, [25914]);
    assert.ok(resolve()?.id);
    json.nodes[25914].mesh++;
    assert.equal(resolve(), null);
    json.nodes[25914].mesh--;
    json.scenes[sceneIndex].nodes = before;
    assert.equal(isC80R32HSceneSource(json, sha, sceneIndex, role, floor), false);
  }
});

test('R190j is the desktop default and the pinned camera source', async () => {
  const {DESKTOP_START_CANDIDATE_ID} = await import('../../src/scripts/privateModelDesktopToolbar.mjs');
  assert.equal(DESKTOP_START_CANDIDATE_ID, C80_R190J_WORK_TEST_ID);
  const viewer = readFileSync(new URL('../../src/pages/private-model/index.astro', import.meta.url), 'utf8');
  assert.ok(viewer.includes('expectedSha256: C80_R190J_SOURCE.glbSha256'));
  assert.ok(viewer.includes('requestedCameraLink.sha256 !== C80_R190J_SOURCE.glbSha256'));
});
