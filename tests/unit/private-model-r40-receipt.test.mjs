import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import {
  C80_R40_SOURCE, C80_R40_VIEWS, C80_R40_WORK_TEST_ID, C80_R39_SOURCE, C80_R39_VIEWS,
  isC80R32HSceneSource, isR32HFamilySha, r32hFamilyOf, r31ViewerLayerSceneReceipt, r31WorkTestReview, C80_R31_REVIEW_ROLES,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import { r31ViewerSourceCapabilities } from '../../src/scripts/privateModelR31SourceCapabilities.mjs';
import { c80R31TechnicalReviewNodeSet, C80_R31_TECHNICAL_REVIEW_ADDITIONS, C80_R36_SOCKET_ROOTS, C80_R39_SOCKET_NODES,
  resolveC80R36SocketRoots, c80R36SocketSystemOf } from '../../src/scripts/privateModelC80R31TechnicalReview.mjs';
import { R39_ELECTRICAL_NETWORK_ROOTS, resolveConcealedTechnicalObjects } from '../../src/scripts/privateModelConcealedTechnicalPresentation.mjs';

// Real scene roots and network/socket nodes of the R40 GLB (fcd19db0), extracted from the original file.
const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r40-scene-roots.json', import.meta.url), 'utf8'));
const sockets = JSON.parse(readFileSync(new URL('../fixtures/private-model-r36-socket-roots.json', import.meta.url), 'utf8'));
const SHA = C80_R40_SOURCE.glbSha256;
function json() {
  const c = fixture.counts;
  const scenes = Array.from({ length: c.scenes }, () => ({ name: 'x', nodes: [] }));
  for (const [i, s] of Object.entries(fixture.scenes)) scenes[Number(i)] = { name: s.name, nodes: [...s.nodes], extras: { current: false, asBuilt: false } };
  const arr = (n) => Array.from({ length: n }, () => ({}));
  const nodes = arr(c.nodes);
  for (const [n, d] of Object.entries(sockets.nodes)) nodes[Number(n)] = { name: d.name, children: [...d.children], ...(d.mesh !== undefined ? { mesh: d.mesh } : {}) };
  for (const [n, r] of Object.entries(fixture.networkRoots)) nodes[Number(n)] = { name: r.name, children: [...r.children], extras: { m5System: 'SAHKO', ylisElectricalNetwork: r.ylisElectricalNetwork } };
  for (const [n, k] of Object.entries(fixture.kitchenSockets)) nodes[Number(n)] = { name: k.name, children: [...k.children] };
  for (const c of fixture.kitchenSockets['12394'].children) nodes[c] = { name: `R19_KITCHEN_SOCKET_PART_${c}`, children: [] };
  nodes[fixture.duct.old.node] = { name: fixture.duct.old.name, mesh: 4690, extras: { m5System: 'IV' } };
  nodes[fixture.duct.new.node] = { name: fixture.duct.new.name, mesh: fixture.duct.new.mesh, extras: { m5System: 'IV' } };
  for (const [n, g] of Object.entries(fixture.groupNodes)) nodes[Number(n)] = { name: g.name, mesh: g.mesh, extras: { m5System: g.m5System, circuitId: g.circuitId, ...(g.deviceKind ? { deviceKind: g.deviceKind } : {}) } };
  return { asset: { extras: { ...fixture.asset } }, scene: fixture.defaultScene, scenes, nodes, meshes: arr(c.meshes),
    materials: arr(c.materials), accessors: arr(c.accessors), bufferViews: arr(c.bufferViews) };
}
function mounted(j, sceneIndex) {
  const associations = new Map();
  const make = (id, parent) => {
    const n = j.nodes[id];
    const o = { name: n.name, parent, children: [], visible: true }; associations.set(o, { nodes: id });
    for (const c of n.children ?? []) if (j.nodes[c]?.name) o.children.push(make(c, o));
    return o;
  };
  const scene = { children: [], parent: null };
  for (const r of j.scenes[sceneIndex].nodes) if (j.nodes[r]?.name) scene.children.push(make(r, scene));
  scene.traverse = (fn) => { const w = (o) => { fn(o); o.children.forEach(w); }; w(scene); };
  const scenes = []; scenes[sceneIndex] = scene;
  return { gltf: { parser: { json: j, associations }, scenes }, scene };
}

test('R40 = R39 append-only with the galvanized storage duct: descriptor, views, gate', () => {
  assert.equal(SHA, 'fcd19db0a2ca50fb7dffc63c11896fe516efe4743e16bcd655fc4fc19ade81bb');
  assert.equal(C80_R40_SOURCE.baseGlbSha256, C80_R39_SOURCE.glbSha256);
  assert.deepEqual(fixture.counts, { scenes: 925, nodes: 14340, meshes: 5514, materials: 859, accessors: 12159, bufferViews: 12166 });
  assert.equal(fixture.duct.new.material, 'R40_GALVANIZED_STEEL_DUCT');
  const j = json();
  for (const v of Object.values(C80_R40_VIEWS)) {
    const roots = j.scenes[v.sceneIndex].nodes;
    assert.ok(!roots.includes(12486), v.role);
    assert.equal(roots.includes(14339), v.floor === 'BOTH');
    assert.equal(roots.includes(14337), v.floor === 'BOTH');
    assert.ok(roots.includes(14338));
    assert.equal(isC80R32HSceneSource(j, SHA, v.sceneIndex, v.role, v.floor), true, v.role);
    assert.ok(r31ViewerLayerSceneReceipt(j, SHA, v.sceneIndex));
    assert.ok(C80_R31_REVIEW_ROLES[v.role]);
  }
  const old = json(); old.scenes[921].nodes = old.scenes[921].nodes.map((n) => (n === 14339 ? 12486 : n));
  assert.equal(isC80R32HSceneSource(old, SHA, 921, C80_R40_VIEWS.dNormal.role, 'BOTH'), false);
  assert.equal(isC80R32HSceneSource(json(), C80_R39_SOURCE.glbSha256, 917, C80_R39_VIEWS.dNormal.role, 'BOTH'), false);
});

test('R40: duct stays IV (technical review), network concealed, sockets orange, registry', () => {
  const tj = json(); for (const { node, name } of C80_R31_TECHNICAL_REVIEW_ADDITIONS) tj.nodes[node] = { ...tj.nodes[node], name };
  const keep = c80R31TechnicalReviewNodeSet(tj, SHA);
  assert.ok(keep.has(14339));
  for (const n of Object.keys(fixture.groupNodes)) assert.ok(keep.has(Number(n)), `group ${n}`);
  assert.ok(isR32HFamilySha(SHA));
  assert.equal(r32hFamilyOf(SHA).views.dNormal.sceneIndex, 921);
  assert.equal(r31WorkTestReview({ id: C80_R40_WORK_TEST_ID, path: `/private-model/work-test/${C80_R40_WORK_TEST_ID}.glb` }).source, C80_R40_SOURCE);
  assert.equal(r31ViewerSourceCapabilities(SHA).label, 'R40 fcd19db0 (scene921)');
  for (const v of Object.values(C80_R40_VIEWS)) {
    const { gltf, scene } = mounted(json(), v.sceneIndex);
    const found = resolveConcealedTechnicalObjects(gltf, scene, v.sceneIndex, SHA, SHA);
    assert.deepEqual(found.objects.map((o) => o.name).sort(),
      R39_ELECTRICAL_NETWORK_ROOTS.filter((r) => r.floors.includes(v.floor)).map((r) => r.name).sort(), v.role);
    const set = resolveC80R36SocketRoots(gltf, scene, v.sceneIndex, SHA, SHA);
    assert.ok(set && set.size > 0, v.role);
    if (v.floor === 'BOTH') for (const { name } of C80_R39_SOCKET_NODES) assert.ok([...set].some((o) => o.name === name), name);
    for (const o of set) assert.equal(c80R36SocketSystemOf(o, scene, set), 'SAHKO');
  }
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const at = worker.indexOf("id: 'c80-r40-fcd19db0-d-2f-sc921-sc924-work-test'");
  const def = worker.slice(at, at + 700);
  assert.ok(def.includes('expectedSize: 72_610_152,'));
  assert.ok(def.includes("expectedSha256: 'fcd19db0a2ca50fb7dffc63c11896fe516efe4743e16bcd655fc4fc19ade81bb'"));
  assert.match(worker, /\n  C80_R40_FCD1_WORK_TEST_CANDIDATE,\n/);
  const reg = JSON.parse(readFileSync(new URL('../../.github/work-test-candidates.json', import.meta.url), 'utf8'));
  assert.equal(reg.candidates['c80-r40-fcd19db0-d-2f-sc921-sc924-work-test'].driveFileId, C80_R40_SOURCE.zipDriveId);
});
