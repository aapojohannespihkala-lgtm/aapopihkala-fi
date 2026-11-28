import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { C80_R36_SOURCE, C80_R36_VIEWS, C80_R35_SOURCE } from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import { C80_R36_SOCKET_ROOTS, C80_R37_VISUAL_SHA256, resolveC80R36SocketRoots, c80R36SocketSystemOf } from '../../src/scripts/privateModelC80R31TechnicalReview.mjs';
import { R36_ELECTRICAL_NETWORK_ROOTS, R37_ELECTRICAL_NETWORK_ROOTS, resolveConcealedTechnicalObjects, createConcealedTechnicalPresentation } from '../../src/scripts/privateModelConcealedTechnicalPresentation.mjs';
import { createTechnicalReviewPresentation } from '../../src/scripts/privateModelTechnicalReviewPresentation.mjs';

// Owner 29.11.2026 01.12: no floating dashed work-assumption lines in "Talotekniikka korostettuna";
// power sockets in electrical orange. Real names/parents of the R36 GLB (71bb9b73).
const roots = JSON.parse(readFileSync(new URL('../fixtures/private-model-r36-scene-roots.json', import.meta.url), 'utf8'));
const sockets = JSON.parse(readFileSync(new URL('../fixtures/private-model-r36-socket-roots.json', import.meta.url), 'utf8'));
const SHA = C80_R36_SOURCE.glbSha256;

function json() {
  const c = roots.counts;
  const scenes = Array.from({ length: c.scenes }, () => ({ name: 'x', nodes: [] }));
  for (const [i, s] of Object.entries(roots.scenes)) scenes[Number(i)] = { name: s.name, nodes: [...s.nodes], extras: { current: false, asBuilt: false } };
  const arr = (n) => Array.from({ length: n }, () => ({}));
  const nodes = arr(c.nodes);
  for (const [n, r] of Object.entries(roots.networkRoots)) nodes[Number(n)] = { name: r.name, children: [...r.children], extras: { m5System: 'SAHKO', ylisElectricalNetwork: r.ylisElectricalNetwork } };
  for (const [n, g] of Object.entries(roots.groupNodes)) nodes[Number(n)] = { name: g.name, mesh: g.mesh, extras: { m5System: g.m5System } };
  for (const [n, d] of Object.entries(sockets.nodes)) nodes[Number(n)] = { name: d.name, children: [...d.children], ...(d.mesh !== undefined ? { mesh: d.mesh } : {}) };
  for (const [n, d] of Object.entries(sockets.retired)) nodes[Number(n)] = { name: d.name, children: [...d.children], ...(d.mesh != null ? { mesh: d.mesh } : {}), extras: { ...d.extras } };
  return { asset: { extras: { ...roots.asset } }, scene: roots.defaultScene, scenes, nodes, meshes: arr(c.meshes),
    materials: arr(c.materials), accessors: arr(c.accessors), bufferViews: arr(c.bufferViews) };
}
function mounted(j, sceneIndex) {
  const associations = new Map();
  const make = (id, parent) => {
    const n = j.nodes[id];
    const o = { name: n.name, parent, children: [], visible: true, isMesh: n.mesh !== undefined && !(n.children?.length), material: { name: `own-${id}` }, userData: {} };
    associations.set(o, { nodes: id });
    for (const c of n.children ?? []) if (j.nodes[c]?.name) o.children.push(make(c, o));
    return o;
  };
  const scene = { children: [], parent: null };
  for (const r of j.scenes[sceneIndex].nodes) if (j.nodes[r]?.name) scene.children.push(make(r, scene));
  scene.traverse = (fn) => { const w = (o) => { fn(o); o.children.forEach(w); }; w(scene); };
  const scenes = []; scenes[sceneIndex] = scene;
  return { gltf: { parser: { json: j, associations }, scenes }, scene };
}

test('R36: 2015 diagrams are retired (hidden also in technical review), network shown only there', () => {
  for (const v of Object.values(C80_R36_VIEWS)) {
    const j = json(); const { gltf, scene } = mounted(j, v.sceneIndex);
    const found = resolveConcealedTechnicalObjects(gltf, scene, v.sceneIndex, SHA, SHA);
    assert.ok(found, v.role);
    assert.equal(found.retired.length, 3, v.role);
    const net = R36_ELECTRICAL_NETWORK_ROOTS.filter((r) => r.floors.includes(v.floor)).map((r) => r.name).sort();
    assert.deepEqual(found.objects.map((o) => o.name).sort(), net, v.role);
    const p = createConcealedTechnicalPresentation(found);
    assert.equal(p.retiredCount, 3);
    p.apply(true);
    assert.ok(found.retired.every((o) => o.visible === false) && found.objects.every((o) => o.visible === true));
    p.apply(false);
    assert.ok([...found.retired, ...found.objects].every((o) => o.visible === false));
    p.dispose();
    assert.ok([...found.retired, ...found.objects].every((o) => o.visible === true));
  }
});

test('R36: power socket roots resolve exactly per floor view and fail closed', () => {
  assert.equal(C80_R36_SOCKET_ROOTS.length, 18);
  for (const { node, name } of C80_R36_SOCKET_ROOTS) assert.equal(sockets.nodes[String(node)].name, name);
  const both = mounted(json(), C80_R36_VIEWS.dNormal.sceneIndex);
  assert.equal(resolveC80R36SocketRoots(both.gltf, both.scene, 909, SHA, SHA).size, 18);
  const upper = mounted(json(), C80_R36_VIEWS.upperNormal.sceneIndex);
  assert.equal(resolveC80R36SocketRoots(upper.gltf, upper.scene, upper.gltf.scenes.length - 1, SHA, SHA).size, 5);
  assert.equal(resolveC80R36SocketRoots(both.gltf, both.scene, 909, C80_R35_SOURCE.glbSha256, C80_R35_SOURCE.glbSha256), null);
  assert.equal(resolveC80R36SocketRoots(both.gltf, both.scene, 909, SHA, 'f'.repeat(64)), null);
  const renamed = json(); renamed.nodes[12497].name = 'X';
  const r = mounted(renamed, 909);
  assert.equal(resolveC80R36SocketRoots(r.gltf, r.scene, 909, SHA, SHA), null);
});

test('R36: socket meshes get full electrical orange, also with a light DEVICE role', () => {
  const { gltf, scene } = mounted(json(), 909);
  const socketRoots = resolveC80R36SocketRoots(gltf, scene, 909, SHA, SHA);
  const fridge = [...socketRoots].find((o) => o.name.startsWith('C80_620R14_2F-PR-JAAKAAPPI'));
  fridge.userData.ylisTechRole = 'DEVICE';
  const clone = function () { return { ...this, clone }; };
  const SAHKO = { name: 'SAHKO', clone }, surface = { name: 'surface', clone };
  const p = createTechnicalReviewPresentation(scene, [...socketRoots], () => ({ surface, line: surface, systems: { SAHKO } }),
    (o) => c80R36SocketSystemOf(o, scene, socketRoots), (o) => c80R36SocketSystemOf(o, scene, socketRoots) !== null);
  assert.equal(p.apply(true), true);
  assert.equal(fridge.material, SAHKO);
  let meshes = 0;
  for (const s of socketRoots) { const w = (o) => { if (o.isMesh) { meshes += 1; assert.equal(o.material, SAHKO, o.name); } o.children.forEach(w); }; w(s); }
  assert.equal(p.systemCounts.SAHKO, meshes);
  assert.equal(p.lightRoleCount, 0);
  p.dispose();
  assert.equal(fridge.material.name, 'own-12497');
});

// R37 ZIP Drive1tPygdH07iKrE3O_XnTkxdyoHXafNxoTx verified SHA26cf0e21,
// GLB SHA09668bb5; floor-split roots differ from R36. Production receipt/registration
// are a separate acceptance step; this test must not impersonate an R37 viewer receipt.
test('R37: exact new network roots prepared, but mismatched R36 source remains closed', () => {
  assert.equal(C80_R37_VISUAL_SHA256, '09668bb5c8f2e514b3440b02d2995ecd13583e500447253822457f721bc80c49');
  assert.deepEqual(R37_ELECTRICAL_NETWORK_ROOTS.map(({ node, name, floors, semantic }) =>
    ({ node, name, floors, semantic })), [
    { node: 14267, name: 'R37_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WORK_TEST',
      floors: ['BOTH'], semantic: [14267, ['ylisElectricalNetwork'], 'R37_BEST_ESTIMATE_ROUTES'] },
    { node: 14268, name: 'R37_D_SAHKOVERKKO_2F_YLAPOHJA_RISER_WORK_TEST',
      floors: ['2F', 'BOTH'], semantic: [14268, ['ylisElectricalNetwork'], 'R37_BEST_ESTIMATE_ROUTES'] },
  ]);
  const { gltf, scene } = mounted(json(), C80_R36_VIEWS.dNormal.sceneIndex);
  assert.equal(resolveC80R36SocketRoots(gltf, scene, 909, C80_R37_VISUAL_SHA256, C80_R37_VISUAL_SHA256), null);
  assert.equal(resolveConcealedTechnicalObjects(gltf, scene, 909, C80_R37_VISUAL_SHA256, C80_R37_VISUAL_SHA256), null);
});
