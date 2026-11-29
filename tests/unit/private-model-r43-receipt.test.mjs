import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import {
  C80_R43_SOURCE, C80_R43_VIEWS, C80_R43_WORK_TEST_ID, C80_R39_SOURCE, C80_R40_SOURCE, C80_R40_VIEWS,
  isC80R32HSceneSource, isR32HFamilySha, r32hFamilyOf, r31ViewerLayerSceneReceipt, r31WorkTestReview, C80_R31_REVIEW_ROLES,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import { r31ViewerSourceCapabilities } from '../../src/scripts/privateModelR31SourceCapabilities.mjs';
import { c80R31TechnicalReviewNodeSet, c80R31RoofWaterSystemOf, C80_R31_TECHNICAL_REVIEW_ADDITIONS, C80_R39_SOCKET_NODES, C80_R43_ROOFWATER_REVIEW_ROOTS,
  resolveC80R36SocketRoots, c80R36SocketSystemOf } from '../../src/scripts/privateModelC80R31TechnicalReview.mjs';
import { R41_ELECTRICAL_NETWORK_ROOTS, resolveConcealedTechnicalObjects } from '../../src/scripts/privateModelConcealedTechnicalPresentation.mjs';

// Real scene roots, network/socket, roof-water and storage nodes of the R43 GLB (8ff802b8), extracted from the original file.
const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r43-scene-roots.json', import.meta.url), 'utf8'));
const sockets = JSON.parse(readFileSync(new URL('../fixtures/private-model-r36-socket-roots.json', import.meta.url), 'utf8'));
const SHA = C80_R43_SOURCE.glbSha256;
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
  nodes[fixture.duct.node] = { name: fixture.duct.name, mesh: fixture.duct.mesh, extras: { m5System: 'IV' } };
  for (const [n, g] of Object.entries(fixture.groupNodes)) nodes[Number(n)] = { name: g.name, mesh: g.mesh, extras: { m5System: g.m5System, circuitId: g.circuitId, ...(g.deviceKind ? { deviceKind: g.deviceKind } : {}) } };
  for (const [n, r] of Object.entries(fixture.roofWater)) nodes[Number(n)] = { name: r.name, children: [...r.children] };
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

test('R43 = R39 chain (R41 KP011+T2, R42 duct) + owner review 29.11: descriptor, views, gate', () => {
  assert.equal(SHA, '8ff802b8891c4b63d088f192550282163250f88761ac332220c57183e940ab39');
  assert.equal(C80_R43_SOURCE.baseGlbSha256, C80_R43_SOURCE.chainGlbSha256.R42);
  assert.deepEqual(fixture.counts, { scenes: 937, nodes: 14410, meshes: 5546, materials: 862, accessors: 12198, bufferViews: 12205 });
  assert.equal(fixture.duct.material, 'R40_GALVANIZED_STEEL_DUCT');
  assert.equal(C80_R43_SOURCE.envelopeRoot, 14392);
  assert.equal(C80_R43_SOURCE.p6GutterRoot, 14389);
  const j = json();
  for (const v of Object.values(C80_R43_VIEWS)) {
    const roots = j.scenes[v.sceneIndex].nodes;
    assert.equal(roots.length, v.rootCount, v.role);
    for (const old of [14185, 13812, 12486, 14337, 14338, 13851, 13975, 12239, 8199, 9286]) assert.ok(!roots.includes(old), `${v.role} ${old}`);
    assert.equal(roots.includes(14348), v.floor === 'BOTH');
    assert.ok(roots.includes(14349));
    assert.equal(roots.includes(14350), v.floor === 'BOTH');
    assert.equal(roots.includes(14342), v.floor === 'BOTH');
    assert.equal(roots.includes(14343), v.floor === '2F');
    for (const s of [14397, 14403, 14409]) assert.equal(roots.includes(s), v.floor === 'BOTH', `storage ${s}`);
    assert.equal(isC80R32HSceneSource(j, SHA, v.sceneIndex, v.role, v.floor), true, v.role);
    assert.ok(r31ViewerLayerSceneReceipt(j, SHA, v.sceneIndex));
    assert.ok(C80_R31_REVIEW_ROLES[v.role]);
  }
  // The pre-R43 envelope root fails the gate; the R40 descriptor does not accept R43 scenes.
  const old = json(); old.scenes[933].nodes = old.scenes[933].nodes.map((n) => (n === 14392 ? 14185 : n));
  assert.equal(isC80R32HSceneSource(old, SHA, 933, C80_R43_VIEWS.dNormal.role, 'BOTH'), false);
  const noLadder = json(); noLadder.scenes[935].nodes = noLadder.scenes[935].nodes.filter((n) => n !== 14343);
  assert.equal(isC80R32HSceneSource(noLadder, SHA, 935, C80_R43_VIEWS.upperNormal.role, '2F'), false);
  assert.equal(isC80R32HSceneSource(json(), C80_R40_SOURCE.glbSha256, 933, C80_R40_VIEWS.dNormal.role, 'BOTH'), false);
  assert.notEqual(C80_R43_SOURCE.glbSha256, C80_R39_SOURCE.glbSha256);
});

test('R43: brown gutters stay roof water, duct IV, T2 network concealed, sockets orange, registry', () => {
  const tj = json(); for (const { node, name } of C80_R31_TECHNICAL_REVIEW_ADDITIONS) tj.nodes[node] = { ...tj.nodes[node], name };
  const keep = c80R31TechnicalReviewNodeSet(tj, SHA);
  assert.ok(keep.has(14350));
  for (const { node } of C80_R43_ROOFWATER_REVIEW_ROOTS) assert.ok(keep.has(node), `roof water ${node}`);
  // Production 29.11.2026 22.01: the brown gutter COW roots must still colour as SADEVESI.
  for (const { name } of C80_R43_ROOFWATER_REVIEW_ROOTS) {
    const root = { name: 'scene', parent: null };
    const gutter = { name, parent: root, userData: {} };
    assert.equal(c80R31RoofWaterSystemOf({ name: 'part', parent: gutter }, root), 'SADEVESI', name);
  }
  for (const n of Object.keys(fixture.groupNodes)) assert.ok(keep.has(Number(n)), `group ${n}`);
  assert.ok(isR32HFamilySha(SHA));
  assert.equal(r32hFamilyOf(SHA).views.dNormal.sceneIndex, 933);
  assert.equal(r31WorkTestReview({ id: C80_R43_WORK_TEST_ID, path: `/private-model/work-test/${C80_R43_WORK_TEST_ID}.glb` }).source, C80_R43_SOURCE);
  assert.equal(r31ViewerSourceCapabilities(SHA).label, 'R43 8ff802b8 (scene933)');
  for (const v of Object.values(C80_R43_VIEWS)) {
    const { gltf, scene } = mounted(json(), v.sceneIndex);
    const found = resolveConcealedTechnicalObjects(gltf, scene, v.sceneIndex, SHA, SHA);
    assert.deepEqual(found.objects.map((o) => o.name).sort(),
      R41_ELECTRICAL_NETWORK_ROOTS.filter((r) => r.floors.includes(v.floor)).map((r) => r.name).sort(), v.role);
    const set = resolveC80R36SocketRoots(gltf, scene, v.sceneIndex, SHA, SHA);
    assert.ok(set && set.size > 0, v.role);
    if (v.floor === 'BOTH') for (const { name } of C80_R39_SOCKET_NODES) assert.ok([...set].some((o) => o.name === name), name);
    for (const o of set) assert.equal(c80R36SocketSystemOf(o, scene, set), 'SAHKO');
  }
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const at = worker.indexOf("id: 'c80-r43-8ff802b8-d-2f-sc933-sc936-work-test'");
  const def = worker.slice(at, at + 700);
  assert.ok(def.includes('expectedSize: 73_086_932,'));
  assert.ok(def.includes("expectedSha256: '8ff802b8891c4b63d088f192550282163250f88761ac332220c57183e940ab39'"));
  assert.match(worker, /\n  C80_R43_8FF8_WORK_TEST_CANDIDATE,\n/);
  const reg = JSON.parse(readFileSync(new URL('../../.github/work-test-candidates.json', import.meta.url), 'utf8'));
  assert.equal(reg.candidates['c80-r43-8ff802b8-d-2f-sc933-sc936-work-test'].driveFileId, C80_R43_SOURCE.zipDriveId);
});
