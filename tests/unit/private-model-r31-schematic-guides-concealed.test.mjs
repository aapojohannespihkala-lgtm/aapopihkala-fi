import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { firstVisibleTechnicalReviewHit } from '../../src/scripts/privateModelTechnicalReviewHitPriority.mjs';
import { C80_R35_SOURCE, C80_R35_VIEWS } from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import {
  R31_FAMILY_SCHEMATIC_GUIDES, resolveConcealedTechnicalObjects, createConcealedTechnicalPresentation,
} from '../../src/scripts/privateModelConcealedTechnicalPresentation.mjs';

// Owner 29.11.2026 00.30: the 2015 circuit-group guides (RK14.2 wine cooler, RK14.1 living room)
// are schematic lines across the 2F rooms; they belong to technical review only.
const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r35-scene-roots.json', import.meta.url), 'utf8'));
const SHA = C80_R35_SOURCE.glbSha256;
function model() {
  const c = fixture.counts;
  const scenes = Array.from({ length: c.scenes }, () => ({ name: 'x', nodes: [] }));
  for (const [i, s] of Object.entries(fixture.scenes)) scenes[Number(i)] = { name: s.name, nodes: [...s.nodes], extras: { current: false, asBuilt: false } };
  const arr = (n) => Array.from({ length: n }, () => ({}));
  const nodes = arr(c.nodes);
  nodes[13499] = { name: 'K8_R31_RK14_2_2015_SOURCE_ASSOCIATION_OPTIN_ROOT', children: [13498] };
  nodes[13498] = { name: R31_FAMILY_SCHEMATIC_GUIDES[0].name, mesh: 5166, extras: { visualGeometryRole: 'SCHEMATIC_ASSOCIATION_DIAGRAM_NON_PHYSICAL' } };
  nodes[13506] = { name: R31_FAMILY_SCHEMATIC_GUIDES[1].name, mesh: 5168, extras: { ylisTechRole: 'HISTORICAL_SCHEMATIC_REVIEW_GUIDE' } };
  const json = { asset: { extras: { ...fixture.asset } }, scene: fixture.defaultScene, scenes, nodes, meshes: arr(c.meshes),
    materials: arr(c.materials), accessors: arr(c.accessors), bufferViews: arr(c.bufferViews) };
  return json;
}
function mounted(json, sceneIndex) {
  const associations = new Map();
  const make = (id, parent) => {
    const o = { name: json.nodes[id].name, parent, children: [], visible: true, userData: { ...(json.nodes[id].extras ?? {}) } };
    associations.set(o, { nodes: id });
    for (const c of json.nodes[id].children ?? []) o.children.push(make(c, o));
    return o;
  };
  const scene = { children: [], parent: null };
  for (const r of json.scenes[sceneIndex].nodes) if (json.nodes[r]?.name) scene.children.push(make(r, scene));
  scene.traverse = (fn) => { const walk = (o) => { fn(o); o.children.forEach(walk); }; walk(scene); };
  const scenes = []; scenes[sceneIndex] = scene;
  return { gltf: { parser: { json, associations }, scenes }, scene };
}

test('R35 views hide both schematic guides outside technical review', () => {
  for (const v of Object.values(C80_R35_VIEWS)) {
    const json = model(); const { gltf, scene } = mounted(json, v.sceneIndex);
    const found = resolveConcealedTechnicalObjects(gltf, scene, v.sceneIndex, SHA, SHA);
    assert.ok(found, v.role);
    assert.deepEqual(found.objects.map(o => o.name).sort(), R31_FAMILY_SCHEMATIC_GUIDES.map(g => g.name).sort());
    const p = createConcealedTechnicalPresentation(found);
    p.apply(false); assert.ok(found.objects.every(o => o.visible === false));
    p.apply(true); assert.ok(found.objects.every(o => o.visible === true));
    p.dispose(); assert.ok(found.objects.every(o => o.visible === true));
  }
});

test('schematic guides fail closed on source role, SHA and unauthenticated scenes', () => {
  const v = C80_R35_VIEWS.dNormal;
  const json = model(); json.nodes[13498].extras.visualGeometryRole = 'PHYSICAL_CABLE';
  let m = mounted(json, v.sceneIndex);
  assert.equal(resolveConcealedTechnicalObjects(m.gltf, m.scene, v.sceneIndex, SHA, SHA), null);
  const ok = model(); m = mounted(ok, v.sceneIndex);
  assert.equal(resolveConcealedTechnicalObjects(m.gltf, m.scene, v.sceneIndex, SHA, 'f'.repeat(64)), null);
  m = mounted(ok, 905);
  assert.equal(resolveConcealedTechnicalObjects(m.gltf, m.scene, 905, SHA, SHA), null);
});


test('R35 explicit nonphysical schematic guide roles cannot win frontmost pick hits', () => {
  const v = C80_R35_VIEWS.dNormal;
  const json = model();
  const { gltf, scene } = mounted(json, v.sceneIndex);
  const found = resolveConcealedTechnicalObjects(gltf, scene, v.sceneIndex, SHA, SHA);
  assert.ok(found);
  assert.equal(found.objects.length, 2);
  const wall = { name: 'verified-physical-source-surface', userData: {}, visible: true };
  const wallHit = { object: wall, distance: 2 };
  const presentation = createConcealedTechnicalPresentation(found);
  for (const reviewOn of [false, true]) {
    presentation.apply(reviewOn);
    for (const guide of found.objects) {
      const guideHit = { object: guide, distance: 1 };
      assert.equal(firstVisibleTechnicalReviewHit([guideHit, wallHit], hit => hit.object.visible), wallHit,
        'source-labelled diagram never masks real surface in either picking consumer');
    }
  }
  presentation.dispose();
  const physical = { object: { userData: { visualGeometryRole: 'PHYSICAL_CABLE' }, visible: true }, distance: 0.5 };
  assert.equal(firstVisibleTechnicalReviewHit([physical, wallHit], hit => hit.object.visible), physical,
    'ordinary source-model geometry must remain pickable');
});
