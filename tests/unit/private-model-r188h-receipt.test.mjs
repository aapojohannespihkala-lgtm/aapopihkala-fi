import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {
  C80_R188D_WORK_TEST_ID, C80_R188G_SOURCE, C80_R188H_SOURCE, C80_R188H_VIEWS, C80_R188H_WORK_TEST_ID,
  c80R32HViewerSceneIndices, isC80R32HSceneSource, r31WorkTestReview,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import {resolveC80437SuccessorReceiptScene} from '../../src/scripts/privateModelC80437SuccessorLayerInheritance.mjs';
import {c80R31TechnicalReviewNodeSet, resolveC80R36SocketRoots} from '../../src/scripts/privateModelC80R31TechnicalReview.mjs';
import {resolveConcealedTechnicalObjects} from '../../src/scripts/privateModelConcealedTechnicalPresentation.mjs';
import {r31ViewerSourceCapabilities} from '../../src/scripts/privateModelR31SourceCapabilities.mjs';
import {DESKTOP_START_CANDIDATE_ID} from '../../src/scripts/privateModelDesktopToolbar.mjs';

const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r188h-scene-roots.json', import.meta.url), 'utf8'));
const sha = C80_R188H_SOURCE.glbSha256;
const views = Object.values(C80_R188H_VIEWS);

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

test('R188h authenticates its own four views, keeps scene 1422 as glTF default and rejects R188g SHA or a substituted root', () => {
  const json = sourceJson();
  assert.equal(json.scene, 1422);
  assert.deepEqual([...c80R32HViewerSceneIndices(json, sha)], [1422, 1454, 1455, 1456, 1457]);
  for (const {sceneIndex, role, floor} of views) {
    assert.ok(isC80R32HSceneSource(json, sha, sceneIndex, role, floor), role);
    assert.ok(resolveC80437SuccessorReceiptScene(json, sha, sceneIndex), role);
    assert.equal(isC80R32HSceneSource(json, C80_R188G_SOURCE.glbSha256, sceneIndex, role, floor), false);
  }
  json.scenes[1454].nodes = json.scenes[1454].nodes.filter(node => node !== 19478);
  assert.equal(isC80R32HSceneSource(json, sha, 1454, 'R188H_D_NORMAL', 'BOTH'), false);
});

test('R188h measured recess: east wall, ILP, paving, storage wall and party wall re-rooted; new east wall roots only in the D views', () => {
  const json = sourceJson();
  const [n, s, un, us] = [1454, 1455, 1456, 1457].map(i => json.scenes[i].nodes);
  for (const old of [19391, 19364, 19365, 19235, 13166]) {
    for (const nodes of [n, s]) assert.equal(nodes.includes(old), false, String(old));
  }
  for (const id of [19478, 19451, 19452, 19444, 19443, 19437, 19439, 19441]) {
    assert.ok(n.includes(id) && s.includes(id), String(id));
    assert.equal(un.includes(id) || us.includes(id), false, String(id));
  }
  assert.match(json.nodes[19478].name, /__R188h$/);
  assert.match(json.nodes[19439].name, /^R188H_D1F_EAST_WALL_NORTH_END_BROWN_BOARDING_/);
});

test('R188h keeps the R188g concealed network, the 22/8 sockets and the technical roots', () => {
  const json = sourceJson();
  const technical = c80R31TechnicalReviewNodeSet(json, sha);
  for (const id of [19061, 19208, 19172, 19191]) assert.ok(technical.has(id), `technical ${id}`);
  for (const {sceneIndex, floor, role} of views) {
    const {gltf, scene, associations} = mountedView(json, sceneIndex);
    const concealed = resolveConcealedTechnicalObjects(gltf, scene, sceneIndex, sha, sha);
    assert.deepEqual(concealed.objects.map(object => associations.get(object).nodes),
      floor === 'BOTH' ? [16539, 19191] : [19191], role);
    assert.equal([...resolveC80R36SocketRoots(gltf, scene, sceneIndex, sha, sha)].length, floor === 'BOTH' ? 22 : 8, role);
  }
  assert.deepEqual(r31ViewerSourceCapabilities(sha),
    {...r31ViewerSourceCapabilities(C80_R188G_SOURCE.glbSha256), label: 'R188h a1188e36 (scene18833)'});
});

test('R188h identity is the same in viewer and Worker and is not the desktop default', () => {
  const id = C80_R188H_WORK_TEST_ID;
  assert.equal(r31WorkTestReview({id, path: `/private-model/work-test/${id}.glb`}).source, C80_R188H_SOURCE);
  assert.notEqual(DESKTOP_START_CANDIDATE_ID, C80_R188D_WORK_TEST_ID); // default R189m since 27.12.2026
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const declaration = worker.split('const C80_R188H_A118_WORK_TEST_CANDIDATE = {')[1].split('} as const')[0];
  assert.ok(declaration.includes(`id: '${id}'`));
  assert.ok(declaration.includes(`expectedSha256: '${sha}'`));
  assert.match(declaration, /expectedSize: 77_874_832/);
  assert.match(worker, /\n  C80_R188H_A118_WORK_TEST_CANDIDATE,\n/);
  const candidates = JSON.parse(readFileSync(new URL('../../.github/work-test-candidates.json', import.meta.url), 'utf8'));
  assert.equal(JSON.stringify(candidates).includes(`"${id}":{"driveFileId":"1-RC4UjgUz8VZlU_HyKZ5C-bqWiehcBXq"}`), true);
});
