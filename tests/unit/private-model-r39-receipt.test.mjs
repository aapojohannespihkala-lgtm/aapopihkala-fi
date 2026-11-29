import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import {
  C80_R39_SOURCE, C80_R39_VIEWS, C80_R39_WORK_TEST_ID, C80_R38_SOURCE, C80_R38_VIEWS,
  isC80R32HSceneSource, isR32HFamilySha, r32hFamilyOf, r31ViewerLayerSceneReceipt, r31WorkTestReview, C80_R31_REVIEW_ROLES,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import { r31ViewerSourceCapabilities } from '../../src/scripts/privateModelR31SourceCapabilities.mjs';
import { c80R31TechnicalReviewNodeSet, C80_R31_TECHNICAL_REVIEW_ADDITIONS, C80_R36_SOCKET_ROOTS, C80_R39_SOCKET_NODES,
  resolveC80R36SocketRoots, c80R36SocketSystemOf } from '../../src/scripts/privateModelC80R31TechnicalReview.mjs';
import { R39_ELECTRICAL_NETWORK_ROOTS, resolveConcealedTechnicalObjects } from '../../src/scripts/privateModelConcealedTechnicalPresentation.mjs';

// Real scene roots and network/socket nodes of the R39 GLB (a02cef91), extracted from the original file.
const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r39-scene-roots.json', import.meta.url), 'utf8'));
const sockets = JSON.parse(readFileSync(new URL('../fixtures/private-model-r36-socket-roots.json', import.meta.url), 'utf8'));
const SHA = C80_R39_SOURCE.glbSha256;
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

test('R39 = R38 append-only with the reviewed kitchen sockets: descriptor, views, gate', () => {
  assert.equal(SHA, 'a02cef91529a8ca5a5dd75c14d2a063e6894a2a53c544d3237b2dd0c5a260f41');
  assert.equal(C80_R39_SOURCE.baseGlbSha256, C80_R38_SOURCE.glbSha256);
  assert.deepEqual(fixture.counts, { scenes: 921, nodes: 14339, meshes: 5513, materials: 858, accessors: 12159, bufferViews: 12166 });
  const j = json();
  for (const v of Object.values(C80_R39_VIEWS)) {
    const roots = j.scenes[v.sceneIndex].nodes;
    assert.equal(roots.includes(14337), v.floor === 'BOTH');
    assert.ok(roots.includes(14338));
    for (const n of [14281, 14282, 14224, 14225, 13499, 13506, 13500]) assert.ok(!roots.includes(n), `${v.role} ${n}`);
    assert.equal(isC80R32HSceneSource(j, SHA, v.sceneIndex, v.role, v.floor), true, v.role);
    assert.ok(r31ViewerLayerSceneReceipt(j, SHA, v.sceneIndex));
    assert.ok(C80_R31_REVIEW_ROLES[v.role]);
  }
  assert.equal(isC80R32HSceneSource(json(), C80_R38_SOURCE.glbSha256, 913, C80_R38_VIEWS.dNormal.role, 'BOTH'), false);
});

test('R39 network: 13.1 runs to the existing Exxact sockets, no R38 duplicate, island socket on the south end', () => {
  const g = fixture.groupNodes;
  const all = [...fixture.networkRoots['14337'].children, ...fixture.networkRoots['14338'].children];
  assert.ok(!all.includes(14227) && !all.includes(14228));
  assert.deepEqual(Object.entries(g).filter(([, x]) => x.deviceKind === 'SOCKET').map(([n, x]) => [Number(n), x.name]),
    C80_R39_SOCKET_NODES.filter(({ node }) => node !== 12394).map(({ node, name }) => [node, name]));
  assert.equal(new Set(Object.values(g).filter((x) => !x.deviceKind).map((x) => x.circuitId)).size, 33);
});

test('R39: network concealed outside technical review, kitchen sockets orange, registry', () => {
  const tj = json(); for (const { node, name } of C80_R31_TECHNICAL_REVIEW_ADDITIONS) tj.nodes[node] = { ...tj.nodes[node], name };
  const keep = c80R31TechnicalReviewNodeSet(tj, SHA);
  for (const n of Object.keys(fixture.groupNodes)) assert.ok(keep.has(Number(n)), `group ${n} in technical review`);
  assert.ok(isR32HFamilySha(SHA));
  assert.equal(r32hFamilyOf(SHA).views.dNormal.sceneIndex, 917);
  assert.equal(r31WorkTestReview({ id: C80_R39_WORK_TEST_ID, path: `/private-model/work-test/${C80_R39_WORK_TEST_ID}.glb` }).source, C80_R39_SOURCE);
  assert.equal(r31ViewerSourceCapabilities(SHA).label, 'R39 a02cef91 (scene917)');
  for (const v of Object.values(C80_R39_VIEWS)) {
    const { gltf, scene } = mounted(json(), v.sceneIndex);
    const found = resolveConcealedTechnicalObjects(gltf, scene, v.sceneIndex, SHA, SHA);
    assert.deepEqual(found.objects.map((o) => o.name).sort(),
      R39_ELECTRICAL_NETWORK_ROOTS.filter((r) => r.floors.includes(v.floor)).map((r) => r.name).sort(), v.role);
    const set = resolveC80R36SocketRoots(gltf, scene, v.sceneIndex, SHA, SHA);
    assert.ok(set && set.size > 0, v.role);
    const names = [...set].map((o) => o.name);
    if (v.floor === 'BOTH') for (const { name } of C80_R39_SOCKET_NODES) assert.ok(names.includes(name), name);
    for (const o of set) assert.equal(c80R36SocketSystemOf(o, scene, set), 'SAHKO');
  }
  assert.equal(C80_R36_SOCKET_ROOTS.length, 18);
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const at = worker.indexOf("id: 'c80-r39-a02cef91-d-2f-sc917-sc920-work-test'");
  const def = worker.slice(at, at + 700);
  assert.ok(def.includes('expectedSize: 72_586_176,'));
  assert.ok(def.includes("expectedSha256: 'a02cef91529a8ca5a5dd75c14d2a063e6894a2a53c544d3237b2dd0c5a260f41'"));
  assert.match(worker, /\n  C80_R39_A02C_WORK_TEST_CANDIDATE,\n/);
  const reg = JSON.parse(readFileSync(new URL('../../.github/work-test-candidates.json', import.meta.url), 'utf8'));
  assert.equal(reg.candidates['c80-r39-a02cef91-d-2f-sc917-sc920-work-test'].driveFileId, C80_R39_SOURCE.zipDriveId);
});
