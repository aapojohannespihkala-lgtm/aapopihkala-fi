import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {
  C80_R120L_SOURCE, C80_R120L_WORK_TEST_ID, C80_R121_SOURCE, C80_R121_VIEWS, C80_R121_WORK_TEST_ID,
  c80R32HViewerSceneIndices, isC80R32HSceneSource, r31WorkTestReview,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import {resolveC80437SuccessorReceiptScene} from '../../src/scripts/privateModelC80437SuccessorLayerInheritance.mjs';
import {c80R31TechnicalReviewNodeSet, resolveC80R31TechnicalReviewRoots, resolveC80R36SocketRoots} from '../../src/scripts/privateModelC80R31TechnicalReview.mjs';
import {resolveConcealedTechnicalObjects} from '../../src/scripts/privateModelConcealedTechnicalPresentation.mjs';
import {r31ViewerSourceCapabilities} from '../../src/scripts/privateModelR31SourceCapabilities.mjs';

const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r121-scene-roots.json', import.meta.url), 'utf8'));
const sha = C80_R121_SOURCE.glbSha256;
const views = Object.values(C80_R121_VIEWS);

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

test('R121 authenticates one view family and rejects a substituted root or prior SHA', () => {
  const json = sourceJson();
  assert.deepEqual([...c80R32HViewerSceneIndices(json, sha)], [292, 1271, 1272, 1273, 1274]);
  for (const {sceneIndex, role, floor} of views) {
    assert.ok(isC80R32HSceneSource(json, sha, sceneIndex, role, floor));
    assert.ok(resolveC80437SuccessorReceiptScene(json, sha, sceneIndex));
    assert.equal(isC80R32HSceneSource(json, C80_R120L_SOURCE.glbSha256, sceneIndex, role, floor), false);
    assert.equal(isC80R32HSceneSource(json, sha, sceneIndex - 40, role, floor), false);
  }
  json.scenes[1271].nodes = json.scenes[1271].nodes.filter(node => node !== 16374);
  assert.equal(resolveC80437SuccessorReceiptScene(json, sha, 1271), null);
});

test('R121 adds floor heating A/B/C as SAHKO technical roots in BOTH and keeps R120L roots, concealed networks and sockets', () => {
  const json = sourceJson();
  const technical = c80R31TechnicalReviewNodeSet(json, sha);
  for (const id of [16373, 16374, 16375, 14381, 14389, 16294, 16293, 14502, 14507, 15252, 15254, 15255, 15256, 16070, 15710, 16064, 16055, 15941, 15942, 16068, 16066, 16067]) {
    assert.ok(technical.has(id), `technical node ${id}`);
  }
  for (const id of [15359, 15360, 15361, 15362, 15363, 15706, 15707, 15708, 15709, 15939, 15940]) assert.equal(technical.has(id), false);
  for (const {sceneIndex, floor, role} of views) {
    for (const id of [15359, 15360, 15361, 15362, 15363, 11945, 16010, 15704, 11310, 15350, 14091, 16007, 15945, 15946, 15944, 15705, 16052, 16005, 16049, 16061, 16073, 16074, 16053, 16054, 16080, 16006, 14365, 14366, 14423, 8891, 16084, 16125, 16111, 16083, 15407, 15408, 15409, 15410, 15411, 15412, 15413, 15792, 16142, 16145, 16148, 16149, 16071, 16072, 16075, 12106, 6831, 10555, 10562, 6472, 16281, 2658, 16314, 16023, 15743, 16039, 16017, 15736, 16033, 16126, 16127, 16362, 16287]) assert.equal(json.scenes[sceneIndex].nodes.includes(id), false, role);
    if (floor === 'BOTH') assert.ok(json.scenes[sceneIndex].nodes.includes(16062) && json.scenes[sceneIndex].nodes.includes(16166) && json.scenes[sceneIndex].nodes.includes(16295) && [16373, 16374, 16375, 16368, 16372, 16364, 16365, 16369, 16330, 16345, 16360, 16331, 16346, 16361, 16363, 16312, 16299, 16306, 16307, 16316, 16076, 16079, 16081, 16082, 16085, 16164, 16160, 16094, 16134, 16146, 16147, 16159, 16167, 16168, 16279, 16293, 16315].every(n => json.scenes[sceneIndex].nodes.includes(n)), role);
    const {gltf, scene, associations} = mountedView(json, sceneIndex);
    const concealed = resolveConcealedTechnicalObjects(gltf, scene, sceneIndex, sha, sha);
    assert.deepEqual(concealed.objects.map(object => associations.get(object).nodes),
      floor === 'BOTH' ? [15240, 15256] : [15256], role);
    const sockets = [...resolveC80R36SocketRoots(gltf, scene, sceneIndex, sha, sha)];
    assert.ok(sockets.some(object => associations.get(object).nodes === 15351), role);
    assert.equal(sockets.length, floor === 'BOTH' ? 22 : 8, role);
  }
  assert.deepEqual(r31ViewerSourceCapabilities(sha),
    {...r31ViewerSourceCapabilities(C80_R120L_SOURCE.glbSha256), label: 'R121 73db0911 (scene12101)'});
});

test('R121 identity is the same in viewer and Worker and is separate from R120L', () => {
  const id = C80_R121_WORK_TEST_ID;
  const path = `/private-model/work-test/${id}.glb`;
  assert.equal(r31WorkTestReview({id, path}).source, C80_R121_SOURCE);
  assert.notEqual(id, C80_R120L_WORK_TEST_ID);
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const declaration = worker.split('const C80_R121_73DB_WORK_TEST_CANDIDATE = {')[1].split('} as const')[0];
  assert.ok(declaration.includes(`id: '${id}'`));
  assert.ok(declaration.includes(`objectKey: 'work-test/${id}.glb'`));
  assert.ok(declaration.includes(`expectedSha256: '${sha}'`));
  assert.match(declaration, /expectedSize: 36_402_508/);
  assert.match(worker, /\n  C80_R121_73DB_WORK_TEST_CANDIDATE,\n/);
});

test('R121 source-locked scene receipt reaches the technical review roots in BOTH but not 2F', () => {
  const json = sourceJson();
  for (const {sceneIndex, floor, role} of views) {
    const {gltf, scene} = mountedView(json, sceneIndex);
    const roots = resolveC80R31TechnicalReviewRoots(gltf, scene, sceneIndex, sha, sha);
    assert.ok(Array.isArray(roots) && roots.length > 0, role);
    const names = roots.map(object => object.name);
    for (const zone of ['A', 'B', 'C']) {
      const prefix = 'R121_D1F_FLOOR_HEATING_ZONE_' + zone + '_';
      assert.equal(names.some(name => name.startsWith(prefix)), floor === 'BOTH',
        role + ' source-locked zone ' + zone);
    }
    assert.equal(resolveC80R31TechnicalReviewRoots(gltf, scene, sceneIndex, C80_R120L_SOURCE.glbSha256, sha), null,
      role + ' rejects prior GLB SHA');
    assert.equal(resolveC80R31TechnicalReviewRoots(gltf, scene, sceneIndex, sha, C80_R120L_SOURCE.glbSha256), null,
      role + ' rejects mismatched expected SHA');
  }
});
