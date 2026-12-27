import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {
  C80_R187_SOURCE, C80_R187_WORK_TEST_ID, C80_R188D_SOURCE, C80_R188D_VIEWS, C80_R188D_WORK_TEST_ID,
  c80R32HViewerSceneIndices, isC80R32HSceneSource, r31WorkTestReview,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import {resolveC80437SuccessorReceiptScene} from '../../src/scripts/privateModelC80437SuccessorLayerInheritance.mjs';
import {c80R31TechnicalReviewNodeSet, resolveC80R36SocketRoots} from '../../src/scripts/privateModelC80R31TechnicalReview.mjs';
import {resolveConcealedTechnicalObjects} from '../../src/scripts/privateModelConcealedTechnicalPresentation.mjs';
import {r31ViewerSourceCapabilities} from '../../src/scripts/privateModelR31SourceCapabilities.mjs';
import {DESKTOP_START_CANDIDATE_ID} from '../../src/scripts/privateModelDesktopToolbar.mjs';

const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r188d-scene-roots.json', import.meta.url), 'utf8'));
const sha = C80_R188D_SOURCE.glbSha256;
const views = Object.values(C80_R188D_VIEWS);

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

test('R188d authenticates its own four views, keeps the R187 default scene and rejects R187 SHA or a substituted root', () => {
  const json = sourceJson();
  assert.equal(json.scene, 1422);
  assert.deepEqual([...c80R32HViewerSceneIndices(json, sha)], [1422, 1438, 1439, 1440, 1441]);
  for (const {sceneIndex, role, floor} of views) {
    assert.ok(isC80R32HSceneSource(json, sha, sceneIndex, role, floor), role);
    assert.ok(resolveC80437SuccessorReceiptScene(json, sha, sceneIndex), role);
    assert.equal(isC80R32HSceneSource(json, C80_R187_SOURCE.glbSha256, sceneIndex, role, floor), false);
    assert.equal(isC80R32HSceneSource(json, sha, sceneIndex - 16, role, floor), false);
  }
  json.scenes[1438].nodes = json.scenes[1438].nodes.filter(node => node !== 19208);
  assert.equal(isC80R32HSceneSource(json, sha, 1438, 'R188D_D_NORMAL', 'BOTH'), false);
});

test('R188d keeps the concealed 2F network copy, the 22/8 sockets and the copied technical roots', () => {
  const json = sourceJson();
  const technical = c80R31TechnicalReviewNodeSet(json, sha);
  for (const id of [19061, 19208, 19172, 19191, 19002, 19003, 19004, 19013, 19020, 19021, 19024]) assert.ok(technical.has(id), `technical ${id}`);
  for (const id of [16294, 16464, 18994, 18966]) assert.equal(technical.has(id), false, `old ${id}`);
  for (const {sceneIndex, floor, role} of views) {
    const nodes = json.scenes[sceneIndex].nodes;
    for (const old of [16294, 16464, 18966, 18994, 18967]) assert.equal(nodes.includes(old), false, `${role} ${old}`);
    assert.equal(nodes.includes(19179), role.endsWith('NORMAL'), role);
    assert.equal(nodes.includes(19229), role.endsWith('SERVICE'), role);
    const {gltf, scene, associations} = mountedView(json, sceneIndex);
    const concealed = resolveConcealedTechnicalObjects(gltf, scene, sceneIndex, sha, sha);
    assert.deepEqual(concealed.objects.map(object => associations.get(object).nodes),
      floor === 'BOTH' ? [16539, 19191] : [19191], role);
    const sockets = [...resolveC80R36SocketRoots(gltf, scene, sceneIndex, sha, sha)];
    assert.equal(sockets.length, floor === 'BOTH' ? 22 : 8, role);
    assert.ok(sockets.some(object => associations.get(object).nodes === 18666), role);
  }
  assert.deepEqual(r31ViewerSourceCapabilities(sha),
    {...r31ViewerSourceCapabilities(C80_R187_SOURCE.glbSha256), label: 'R188d 10c99c6e (scene18817)'});
});

test('R188d mounts the K1 downpipe copy and the B4 lattice copies under the fence copies in the D views', () => {
  const json = sourceJson();
  assert.equal(json.nodes[19208].name, 'R149_CB_DOWNPIPE_FENCE_CLEAR_TRIAL__R188d');
  for (const [root, copies] of [[19213, [19210, 19211, 19212]], [19217, [19214, 19215, 19216]]]) {
    for (const copy of copies) assert.ok(json.nodes[root].children.includes(copy), `${root} ${copy}`);
  }
  for (const {sceneIndex, floor, role} of views) {
    const nodes = json.scenes[sceneIndex].nodes;
    for (const root of [19208, 19213, 19217]) assert.equal(nodes.includes(root), floor === 'BOTH', `${role} ${root}`);
  }
});

test('R188d identity is the same in viewer and Worker, separate from R187, and was the desktop default 19.-27.12.2026', () => {
  const id = C80_R188D_WORK_TEST_ID;
  const path = `/private-model/work-test/${id}.glb`;
  assert.equal(r31WorkTestReview({id, path}).source, C80_R188D_SOURCE);
  assert.notEqual(id, C80_R187_WORK_TEST_ID);
  assert.notEqual(DESKTOP_START_CANDIDATE_ID, C80_R188D_WORK_TEST_ID); // default R189m since 27.12.2026
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const declaration = worker.split('const C80_R188D_10C9_WORK_TEST_CANDIDATE = {')[1].split('} as const')[0];
  assert.ok(declaration.includes(`id: '${id}'`));
  assert.ok(declaration.includes(`objectKey: 'work-test/${id}.glb'`));
  assert.ok(declaration.includes(`expectedSha256: '${sha}'`));
  assert.match(declaration, /expectedSize: 72_789_588/);
  assert.match(worker, /\n  C80_R188D_10C9_WORK_TEST_CANDIDATE,\n/);
  const candidates = JSON.parse(readFileSync(new URL('../../.github/work-test-candidates.json', import.meta.url), 'utf8'));
  assert.equal(JSON.stringify(candidates).includes(`"${id}":{"driveFileId":"1hPQW7s-10LtmEKTEPrnTWarE4y_E4vzm"}`), true);
});
