import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {
  C80_R186_SOURCE, C80_R186_WORK_TEST_ID, C80_R187_SOURCE, C80_R187_VIEWS, C80_R187_WORK_TEST_ID,
  c80R32HViewerSceneIndices, isC80R32HSceneSource, r31WorkTestReview,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import {resolveC80437SuccessorReceiptScene} from '../../src/scripts/privateModelC80437SuccessorLayerInheritance.mjs';
import {c80R31TechnicalReviewNodeSet, resolveC80R36SocketRoots} from '../../src/scripts/privateModelC80R31TechnicalReview.mjs';
import {resolveConcealedTechnicalObjects} from '../../src/scripts/privateModelConcealedTechnicalPresentation.mjs';
import {r31ViewerSourceCapabilities} from '../../src/scripts/privateModelR31SourceCapabilities.mjs';

const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r187-scene-roots.json', import.meta.url), 'utf8'));
const sha = C80_R187_SOURCE.glbSha256;
const views = Object.values(C80_R187_VIEWS);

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

test('R187 authenticates one view family and rejects a substituted root or prior SHA', () => {
  const json = sourceJson();
  assert.deepEqual([...c80R32HViewerSceneIndices(json, sha)], [1422, 1423, 1424, 1425]);
  for (const {sceneIndex, role, floor} of views) {
    assert.ok(isC80R32HSceneSource(json, sha, sceneIndex, role, floor));
    assert.ok(resolveC80437SuccessorReceiptScene(json, sha, sceneIndex));
    assert.equal(isC80R32HSceneSource(json, C80_R186_SOURCE.glbSha256, sceneIndex, role, floor), false);
    assert.equal(isC80R32HSceneSource(json, sha, sceneIndex - 40, role, floor), false);
  }
  json.scenes[1422].nodes = json.scenes[1422].nodes.filter(node => node !== 18219);
  assert.equal(resolveC80437SuccessorReceiptScene(json, sha, 1422), null);
});

test('R187 keeps floor heating, the copied electrical networks as concealed routes and the sockets', () => {
  const json = sourceJson();
  const technical = c80R31TechnicalReviewNodeSet(json, sha);
  for (const id of [18697, 18142, 18234, 18219, 16373, 17365, 17366, 14389, 16294, 18994, 14502, 14507, 15252, 15254, 15255, 15256, 16070, 15710, 16064, 16055, 15941, 15942, 16068, 16066, 16067]) {
    assert.ok(technical.has(id), `technical node ${id}`);
  }
  for (const id of [15359, 15360, 15361, 15362, 15363, 15706, 15707, 15708, 15709, 15939, 15940]) assert.equal(technical.has(id), false);
  for (const {sceneIndex, floor, role} of views) {
    for (const id of [15359, 15360, 15361, 15362, 15363, 11945, 16010, 15704, 11310, 15350, 14131, 16007, 15945, 15946, 15944, 15705, 16052, 16005, 16049, 16061, 16073, 16074, 16053, 16054, 16080, 16006, 14365, 14366, 14423, 8891, 16084, 16125, 16111, 16083, 15407, 15408, 15409, 15410, 15411, 15412, 15413, 15792, 16142, 16145, 16148, 16149, 16071, 16072, 16075, 12106, 6831, 10555, 10562, 6472, 16281, 2658, 16314, 16023, 15743, 16039, 16017, 15736, 16033, 16126, 16127, 16362, 16287]) assert.equal(json.scenes[sceneIndex].nodes.includes(id), false, role);
    if (floor === 'BOTH') assert.ok(json.scenes[sceneIndex].nodes.includes(16062) && json.scenes[sceneIndex].nodes.includes(16166) && json.scenes[sceneIndex].nodes.includes(16295) && [17367, 17368, 18260, 16373, 17365, 17366, 16368, 18976, 16364, 16365, 16369, 16330, 16345, 16360, 16331, 16346, 16361, 16363, 16312, 16299, 16306, 16307, 16316, 16076, 16079, 16081, 17859, 16085, 16164, 16160, 16094, 16134, 16146, 16147, 16159, 16167, 16168, 16279, 18994, 16315].every(n => json.scenes[sceneIndex].nodes.includes(n)), role);
    const {gltf, scene, associations} = mountedView(json, sceneIndex);
    const concealed = resolveConcealedTechnicalObjects(gltf, scene, sceneIndex, sha, sha);
    assert.deepEqual(concealed.objects.map(object => associations.get(object).nodes),
      floor === 'BOTH' ? [16539, 18966] : [18966], role);
    const sockets = [...resolveC80R36SocketRoots(gltf, scene, sceneIndex, sha, sha)];
    assert.ok(sockets.some(object => associations.get(object).nodes === 18666), role);
    assert.equal(sockets.length, floor === 'BOTH' ? 22 : 8, role);
  }
  assert.deepEqual(r31ViewerSourceCapabilities(sha),
    {...r31ViewerSourceCapabilities(C80_R186_SOURCE.glbSha256), label: 'R187 3a42d9e5 (scene18701)'});
});

test('R187 identity is the same in viewer and Worker and is separate from R186', () => {
  const id = C80_R187_WORK_TEST_ID;
  const path = `/private-model/work-test/${id}.glb`;
  assert.equal(r31WorkTestReview({id, path}).source, C80_R187_SOURCE);
  assert.notEqual(id, C80_R186_WORK_TEST_ID);
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const declaration = worker.split('const C80_R187_3A42_WORK_TEST_CANDIDATE = {')[1].split('} as const')[0];
  assert.ok(declaration.includes(`id: '${id}'`));
  assert.ok(declaration.includes(`objectKey: 'work-test/${id}.glb'`));
  assert.ok(declaration.includes(`expectedSha256: '${sha}'`));
  assert.match(declaration, /expectedSize: 70_451_884/);
  assert.match(worker, /\n  C80_R187_3A42_WORK_TEST_CANDIDATE,\n/);
});

test('R187 replaces the D wall fixture visuals with shared components and keeps the 22/8 socket roots', () => {
  const json = sourceJson();
  for (const {sceneIndex, role} of views) {
    const nodes = json.scenes[sceneIndex].nodes;
    const both = role.includes('_D_');
    assert.equal(nodes.includes(18218), false, role);
    assert.equal(nodes.includes(18988), both, role);
    assert.equal(nodes.includes(18992), false, role);
    assert.equal(nodes.includes(19013), both, role);
    for (const old of [12418, 13510, 13513, 13516, 13813, 13839, 12504, 12497]) assert.equal(nodes.includes(old), false, role);
  }
  const host = json.nodes[19013];
  assert.equal(host.name, 'D1F_PRV4_PR0607_FACE_HOST_SC334_335_ROOT__R179__R185__R187_VQ');
  for (const [gone, moved] of [[18990, 18995], [18991, 18996], [18989, 18997], [12507, 19002], [12508, 19003], [12509, 19004], [11744, 19005], [11757, 19007], [11760, 19009], [11763, 19011]]) {
    assert.equal(host.children.includes(gone), false);
    assert.ok(host.children.includes(moved));
    assert.ok(json.nodes[moved].name.endsWith('__R187_VQ'));
  }
  assert.ok(host.children.includes(11747));
  const pr03 = json.nodes[18995].children.map(n => json.nodes[n].name);
  assert.ok(pr03.some(n => n.startsWith('R187_D1F_BEDROOM_EXXACT_COMBI_3GANG_COMMON_FRAME')));
  assert.ok(json.nodes[18997].children.every(n => json.nodes[n].name.includes('R187_INSERT')));
  for (const {sceneIndex, floor, role} of views) {
    const {gltf, scene, associations} = mountedView(json, sceneIndex);
    const ids = [...resolveC80R36SocketRoots(gltf, scene, sceneIndex, sha, sha)].map(o => associations.get(o).nodes);
    assert.equal(ids.length, floor === 'BOTH' ? 22 : 8, role);
    for (const old of [18990, 18991, 12507, 12418, 18889, 13829]) assert.equal(ids.includes(old), false, role);
  }
  const technical = c80R31TechnicalReviewNodeSet(json, sha);
  for (const id of [19002, 19003, 19004, 19013, 19020, 19021, 19024]) assert.ok(technical.has(id), `technical ${id}`);
});

test('R187 moves the D2F east bedroom KIV100 004 right of the window in every view', () => {
  const json = sourceJson();
  for (const {sceneIndex, role} of views) {
    const nodes = json.scenes[sceneIndex].nodes;
    assert.equal(nodes.includes(18955), false, role);
    assert.ok(nodes.includes(18994), role);
  }
  const group = json.nodes[18994].children;
  assert.equal(group.includes(16291), false);
  assert.ok(group.includes(18993));
  assert.ok(c80R31TechnicalReviewNodeSet(json, sha).has(18994));
});

test('R187 keeps the Savo airflow arrows only in the service views', () => {
  const json = sourceJson();
  for (const {sceneIndex, role} of views) assert.equal(json.scenes[sceneIndex].nodes.includes(12051), role.endsWith('SERVICE'), role);
});

test('R187 mounts the SAVO600 hood roots in all four views and keeps one hood', () => {
  const json = sourceJson();
  for (const {sceneIndex, role} of views) {
    const nodes = json.scenes[sceneIndex].nodes;
    for (const gone of [17591, 12623, 12624, 12625, 12312]) assert.equal(nodes.includes(gone), false, role);
    for (const root of [18697, 18698, 18699, 18700, 18701, 12626, 12136, 12137]) assert.equal(nodes.filter(n => n === root).length, 1, role);
  }
  for (const id of [18697, 18698, 18699, 18701]) assert.ok(c80R31TechnicalReviewNodeSet(json, sha).has(id), String(id));
});

test('R187 keeps the R179 D attic T110/IV160 route from the BOTH geometry in the 2F views only', () => {
  const json = sourceJson();
  for (const {sceneIndex, floor, role} of views) {
    const nodes = json.scenes[sceneIndex].nodes;
    for (const gone of [18285, 18287]) assert.equal(nodes.includes(gone), false, role);
    for (const root of [18702, 18735]) assert.equal(nodes.includes(root), floor === '2F', role);
    for (const root of [18261, 18266, 18267]) assert.equal(nodes.filter(n => n === root).length, 1, role);
  }
});

test('R187 keeps the R179 MJ63 airflow arrows only in the BOTH service view and drops the QA markers', () => {
  const json = sourceJson();
  for (const {sceneIndex, role} of views) {
    const nodes = json.scenes[sceneIndex].nodes;
    for (const arrow of [12087, 12089, 12091]) assert.equal(nodes.includes(arrow), role === 'R187_D_SERVICE', role);
    assert.equal(nodes.includes(16152), false, role);
  }
});

test('R187 mounts the moved D2F kitchen row in every view that had it', () => {
  const json = sourceJson();
  for (const {sceneIndex, role} of views) {
    const nodes = json.scenes[sceneIndex].nodes;
    for (const [oldRoot, newRoot] of [[14497, 18759], [14110, 18760], [14121, 18761], [14124, 18762], [16414, 18768]]) {
      assert.equal(nodes.includes(oldRoot), false, role);
      assert.equal(nodes.filter(n => n === newRoot).length, 1, role);
    }
  }
});

test('R187 swaps the KPH floor, shower, shelf, washer and both KPH door heads in the D views only', () => {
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


// Native electrical mesh receipt: generated from the original R187 source GLB.
// The separate tools/model-qa/verify-r187-electrical-native.py proves the JSON
// against the full private source when it is available outside CI. This gate
// intentionally does not claim that a static JSON fixture alone renders GLB.
const electricalNative = JSON.parse(readFileSync(
  new URL('../fixtures/private-model-r187-electrical-native.json', import.meta.url), 'utf8'));

test('R187 electrical native receipt is bound to the exact default and all four scenes', () => {
  assert.equal(electricalNative.glbSha256, sha);
  assert.equal(electricalNative.candidateId, C80_R187_WORK_TEST_ID);
  assert.equal(electricalNative.glbSizeBytes, 70451884);
  assert.deepEqual(electricalNative.views.map(v => v.sceneIndex), [1422, 1423, 1424, 1425]);
  assert.deepEqual(electricalNative.views.map(v => v.activeNodeCount), [3512, 3521, 989, 991]);
  // Socket totals are already tested from viewer selectors above. They are
  // repeated here only as the native source report's immutable receipt.
  assert.deepEqual(electricalNative.views.map(v => v.publishedSocketRoots), [22, 22, 8, 8]);
});

test('R187 exact native electrical instancing protects generic proxies, angled pairs and rockers', () => {
  const mesh = electricalNative.componentMeshIds;
  assert.equal(mesh.angledDoubleSocket, 8121);
  assert.equal(mesh.genericSocket, 8124);
  assert.equal(mesh.singleRocker, 8129);
  const expected = {
    angledDoubleSocket: [5, 5, 3, 3],
    twoCoax: [1, 1, 0, 0],
    threeGangFrame: [1, 1, 0, 0],
    genericSocket: [9, 9, 2, 2],
    oneGangFrame: [1, 1, 1, 1],
    twoGangFrame: [1, 1, 1, 1],
    verticalDoorPair: [1, 1, 1, 1],
    lobbyDouble: [1, 1, 0, 0],
    singleRocker: [8, 8, 4, 4],
  };
  for (const [component, counts] of Object.entries(expected)) {
    assert.deepEqual(electricalNative.views.map(v => v.componentNodes[component].length), counts,
      component);
  }
  assert.deepEqual(electricalNative.views[0].componentNodes.genericSocket,
    [19002, 19003, 19004, 19006, 19008, 19010, 19012, 19020, 19021]);
  assert.deepEqual(electricalNative.views[2].componentNodes.genericSocket, [19020, 19021]);
});

test('R187 does not mark the old turquoise TV ring or old socket visuals as active', () => {
  assert.equal(electricalNative.legacyTvMaterialId, 692);
  assert.ok(electricalNative.legacyNodesMustBeInactive.includes(11756));
  assert.ok(electricalNative.legacyNodesMustBeInactive.includes(12506));
  assert.ok(electricalNative.legacyNodesMustBeInactive.includes(12504));
  for (const view of electricalNative.views) {
    const activeNew = new Set(view.newNodesMustBeActive);
    for (const superseded of electricalNative.legacyNodesMustBeInactive) {
      assert.equal(activeNew.has(superseded), false,
        `${view.sceneSuffix} legacy node ${superseded} incorrectly active`);
    }
  }
});
