import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {
  C80_R179_SOURCE, C80_R179_WORK_TEST_ID, C80_R180_SOURCE, C80_R180_VIEWS, C80_R180_WORK_TEST_ID,
  c80R32HViewerSceneIndices, isC80R32HSceneSource, r31WorkTestReview,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import {resolveC80437SuccessorReceiptScene} from '../../src/scripts/privateModelC80437SuccessorLayerInheritance.mjs';
import {c80R31TechnicalReviewNodeSet, resolveC80R36SocketRoots} from '../../src/scripts/privateModelC80R31TechnicalReview.mjs';
import {resolveConcealedTechnicalObjects} from '../../src/scripts/privateModelConcealedTechnicalPresentation.mjs';
import {r31ViewerSourceCapabilities} from '../../src/scripts/privateModelR31SourceCapabilities.mjs';

const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r180-scene-roots.json', import.meta.url), 'utf8'));
const sha = C80_R180_SOURCE.glbSha256;
const views = Object.values(C80_R180_VIEWS);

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

test('R180 authenticates one view family and rejects a substituted root or prior SHA', () => {
  const json = sourceJson();
  assert.deepEqual([...c80R32HViewerSceneIndices(json, sha)], [1394, 1395, 1396, 1397]);
  for (const {sceneIndex, role, floor} of views) {
    assert.ok(isC80R32HSceneSource(json, sha, sceneIndex, role, floor));
    assert.ok(resolveC80437SuccessorReceiptScene(json, sha, sceneIndex));
    assert.equal(isC80R32HSceneSource(json, C80_R179_SOURCE.glbSha256, sceneIndex, role, floor), false);
    assert.equal(isC80R32HSceneSource(json, sha, sceneIndex - 40, role, floor), false);
  }
  json.scenes[1394].nodes = json.scenes[1394].nodes.filter(node => node !== 18219);
  assert.equal(resolveC80437SuccessorReceiptScene(json, sha, 1394), null);
});

test('R180 keeps floor heating, the copied electrical networks as concealed routes and the sockets', () => {
  const json = sourceJson();
  const technical = c80R31TechnicalReviewNodeSet(json, sha);
  for (const id of [18697, 18142, 18234, 18219, 16373, 17365, 17366, 14389, 16294, 18936, 14502, 14507, 15252, 15254, 15255, 15256, 16070, 15710, 16064, 16055, 15941, 15942, 16068, 16066, 16067]) {
    assert.ok(technical.has(id), `technical node ${id}`);
  }
  for (const id of [15359, 15360, 15361, 15362, 15363, 15706, 15707, 15708, 15709, 15939, 15940]) assert.equal(technical.has(id), false);
  for (const {sceneIndex, floor, role} of views) {
    for (const id of [15359, 15360, 15361, 15362, 15363, 11945, 16010, 15704, 11310, 15350, 14091, 16007, 15945, 15946, 15944, 15705, 16052, 16005, 16049, 16061, 16073, 16074, 16053, 16054, 16080, 16006, 14365, 14366, 14423, 8891, 16084, 16125, 16111, 16083, 15407, 15408, 15409, 15410, 15411, 15412, 15413, 15792, 16142, 16145, 16148, 16149, 16071, 16072, 16075, 12106, 6831, 10555, 10562, 6472, 16281, 2658, 16314, 16023, 15743, 16039, 16017, 15736, 16033, 16126, 16127, 16362, 16287]) assert.equal(json.scenes[sceneIndex].nodes.includes(id), false, role);
    if (floor === 'BOTH') assert.ok(json.scenes[sceneIndex].nodes.includes(16062) && json.scenes[sceneIndex].nodes.includes(16166) && json.scenes[sceneIndex].nodes.includes(16295) && [17367, 17368, 18260, 16373, 17365, 17366, 16368, 18354, 16364, 16365, 16369, 16330, 16345, 16360, 16331, 16346, 16361, 16363, 16312, 16299, 16306, 16307, 16316, 16076, 16079, 16081, 17859, 16085, 16164, 16160, 16094, 16134, 16146, 16147, 16159, 16167, 16168, 16279, 18936, 16315].every(n => json.scenes[sceneIndex].nodes.includes(n)), role);
    const {gltf, scene, associations} = mountedView(json, sceneIndex);
    const concealed = resolveConcealedTechnicalObjects(gltf, scene, sceneIndex, sha, sha);
    assert.deepEqual(concealed.objects.map(object => associations.get(object).nodes),
      floor === 'BOTH' ? [16539, 18893] : [18893], role);
    const sockets = [...resolveC80R36SocketRoots(gltf, scene, sceneIndex, sha, sha)];
    assert.ok(sockets.some(object => associations.get(object).nodes === 18666), role);
    assert.equal(sockets.length, floor === 'BOTH' ? 22 : 8, role);
  }
  assert.deepEqual(r31ViewerSourceCapabilities(sha),
    {...r31ViewerSourceCapabilities(C80_R179_SOURCE.glbSha256), label: 'R180 88d0be12 (scene18001)'});
});

test('R180 identity is the same in viewer and Worker and is separate from R179', () => {
  const id = C80_R180_WORK_TEST_ID;
  const path = `/private-model/work-test/${id}.glb`;
  assert.equal(r31WorkTestReview({id, path}).source, C80_R180_SOURCE);
  assert.notEqual(id, C80_R179_WORK_TEST_ID);
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const declaration = worker.split('const C80_R180_88D0_WORK_TEST_CANDIDATE = {')[1].split('} as const')[0];
  assert.ok(declaration.includes(`id: '${id}'`));
  assert.ok(declaration.includes(`objectKey: 'work-test/${id}.glb'`));
  assert.ok(declaration.includes(`expectedSha256: '${sha}'`));
  assert.match(declaration, /expectedSize: 68_969_372/);
  assert.match(worker, /\n  C80_R180_88D0_WORK_TEST_CANDIDATE,\n/);
});

test('R180 moves the kitchen spots, the south KIV and the left wall lamp (photo 1.11.2026)', () => {
  const json = sourceJson();
  for (const {sceneIndex, role} of views) {
    const nodes = json.scenes[sceneIndex].nodes;
    for (const old of [7904, 7905, 7906, 7907, 7908, 7909, 16293, 18891]) assert.equal(nodes.includes(old), false, `${role} ${old}`);
    for (const nu of [18929, 18930, 18931, 18932, 18933, 18934, 18936, 18942]) assert.ok(nodes.includes(nu), `${role} ${nu}`);
    assert.ok(nodes.includes(18928) || role.includes('2F'), role);
  }
  assert.ok(c80R31TechnicalReviewNodeSet(json, sha).has(18936));
});

test('R180 keeps the Savo airflow arrows only in the service views', () => {
  const json = sourceJson();
  for (const {sceneIndex, role} of views) assert.equal(json.scenes[sceneIndex].nodes.includes(12051), role.endsWith('SERVICE'), role);
});

test('R180 mounts the SAVO600 hood roots in all four views and keeps one hood', () => {
  const json = sourceJson();
  for (const {sceneIndex, role} of views) {
    const nodes = json.scenes[sceneIndex].nodes;
    for (const gone of [17591, 12623, 12624, 12625, 12312]) assert.equal(nodes.includes(gone), false, role);
    for (const root of [18697, 18698, 18699, 18700, 18701, 12626, 12136, 12137]) assert.equal(nodes.filter(n => n === root).length, 1, role);
  }
  for (const id of [18697, 18698, 18699, 18701]) assert.ok(c80R31TechnicalReviewNodeSet(json, sha).has(id), String(id));
});

test('R180 keeps the R179 D attic T110/IV160 route from the BOTH geometry in the 2F views only', () => {
  const json = sourceJson();
  for (const {sceneIndex, floor, role} of views) {
    const nodes = json.scenes[sceneIndex].nodes;
    for (const gone of [18285, 18287]) assert.equal(nodes.includes(gone), false, role);
    for (const root of [18702, 18735]) assert.equal(nodes.includes(root), floor === '2F', role);
    for (const root of [18261, 18266, 18267]) assert.equal(nodes.filter(n => n === root).length, 1, role);
  }
});

test('R180 keeps the R179 MJ63 airflow arrows only in the BOTH service view and drops the QA markers', () => {
  const json = sourceJson();
  for (const {sceneIndex, role} of views) {
    const nodes = json.scenes[sceneIndex].nodes;
    for (const arrow of [12087, 12089, 12091]) assert.equal(nodes.includes(arrow), role === 'R180_D_SERVICE', role);
    assert.equal(nodes.includes(16152), false, role);
  }
});

test('R180 mounts the moved D2F kitchen row in every view that had it', () => {
  const json = sourceJson();
  for (const {sceneIndex, role} of views) {
    const nodes = json.scenes[sceneIndex].nodes;
    for (const [oldRoot, newRoot] of [[14497, 18759], [14070, 18760], [14081, 18761], [14084, 18762], [16414, 18768]]) {
      assert.equal(nodes.includes(oldRoot), false, role);
      assert.equal(nodes.filter(n => n === newRoot).length, 1, role);
    }
  }
});

test('R180 swaps the KPH floor, shower, shelf, washer and both KPH door heads in the D views only', () => {
  const json = sourceJson();
  for (const {sceneIndex, floor, role} of views) {
    const nodes = json.scenes[sceneIndex].nodes;
    for (const old of [18434, 18755, 18676, 11996, 6960, 6847]) assert.equal(nodes.includes(old), false, `${role} ${old}`);
    if (floor === 'BOTH') {
      assert.ok(nodes.includes(18870) && nodes.includes(18884) && nodes.includes(18885) && nodes.includes(18886), role);
      assert.ok(role.endsWith('SERVICE') ? nodes.includes(18883) : nodes.includes(18781), role);
    }
  }
  assert.ok(c80R31TechnicalReviewNodeSet(json, sha).has(18884));
});
