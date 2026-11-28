import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import {
  C80_R36_SOURCE, C80_R36_VIEWS, C80_R36_WORK_TEST_ID, C80_R35_SOURCE, C80_R35_VIEWS,
  isC80R32HSceneSource, isR32HFamilySha, r32hFamilyOf, r31ViewerLayerSceneReceipt, r31WorkTestReview, C80_R31_REVIEW_ROLES,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import { r31ViewerSourceCapabilities } from '../../src/scripts/privateModelR31SourceCapabilities.mjs';
import { c80R31TechnicalReviewNodeSet, C80_R31_TECHNICAL_REVIEW_ADDITIONS } from '../../src/scripts/privateModelC80R31TechnicalReview.mjs';
import { R36_ELECTRICAL_NETWORK_ROOTS, R31_FAMILY_SCHEMATIC_GUIDES, resolveConcealedTechnicalObjects } from '../../src/scripts/privateModelConcealedTechnicalPresentation.mjs';

// Real scene roots and network nodes of the R36 GLB (71bb9b73), extracted from the original file.
const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r36-scene-roots.json', import.meta.url), 'utf8'));
const SHA = C80_R36_SOURCE.glbSha256;
function json() {
  const c = fixture.counts;
  const scenes = Array.from({ length: c.scenes }, () => ({ name: 'x', nodes: [] }));
  for (const [i, s] of Object.entries(fixture.scenes)) scenes[Number(i)] = { name: s.name, nodes: [...s.nodes], extras: { current: false, asBuilt: false } };
  const arr = (n) => Array.from({ length: n }, () => ({}));
  const nodes = arr(c.nodes);
  for (const [n, r] of Object.entries(fixture.networkRoots)) nodes[Number(n)] = { name: r.name, children: [...r.children], extras: { m5System: 'SAHKO', ylisElectricalNetwork: r.ylisElectricalNetwork } };
  for (const [n, g] of Object.entries(fixture.groupNodes)) nodes[Number(n)] = { name: g.name, mesh: g.mesh, extras: { m5System: g.m5System, circuitId: g.circuitId } };
  nodes[13499] = { name: 'K8_R31_RK14_2_2015_SOURCE_ASSOCIATION_OPTIN_ROOT', children: [13498] };
  nodes[13498] = { name: R31_FAMILY_SCHEMATIC_GUIDES[0].name, mesh: 5166, extras: { visualGeometryRole: 'SCHEMATIC_ASSOCIATION_DIAGRAM_NON_PHYSICAL' } };
  nodes[13506] = { name: R31_FAMILY_SCHEMATIC_GUIDES[1].name, mesh: 5168, extras: { ylisTechRole: 'HISTORICAL_SCHEMATIC_REVIEW_GUIDE' } };
  return { asset: { extras: { ...fixture.asset } }, scene: fixture.defaultScene, scenes, nodes, meshes: arr(c.meshes),
    materials: arr(c.materials), accessors: arr(c.accessors), bufferViews: arr(c.bufferViews) };
}

test('R36 = R35 + electrical network: descriptor, views, gate', () => {
  assert.equal(SHA, '71bb9b73a96a2fee0003f3e54e845024d25cfdf0d69371e79be06aadf223b264');
  assert.equal(C80_R36_SOURCE.baseGlbSha256, C80_R35_SOURCE.glbSha256);
  assert.deepEqual(fixture.counts, { scenes: 913, nodes: 14226, meshes: 5404, materials: 854, accessors: 11832, bufferViews: 11839 });
  const j = json();
  for (const v of Object.values(C80_R36_VIEWS)) {
    const roots = j.scenes[v.sceneIndex].nodes;
    assert.equal(roots.includes(14224), v.floor === 'BOTH');
    assert.ok(roots.includes(14225));
    for (const n of [13324, 11591]) assert.ok(!roots.includes(n), `${v.role} old RK4.2 visual ${n}`);
    assert.equal(isC80R32HSceneSource(j, SHA, v.sceneIndex, v.role, v.floor), true, v.role);
    assert.ok(r31ViewerLayerSceneReceipt(j, SHA, v.sceneIndex));
    assert.ok(C80_R31_REVIEW_ROLES[v.role]);
  }
  const noNet = json(); noNet.scenes[909].nodes = noNet.scenes[909].nodes.filter((n) => n !== 14224);
  assert.equal(isC80R32HSceneSource(noNet, SHA, 909, C80_R36_VIEWS.dNormal.role, 'BOTH'), false);
  assert.equal(isC80R32HSceneSource(json(), C80_R35_SOURCE.glbSha256, 904, C80_R35_VIEWS.dNormal.role, 'BOTH'), false);
});

test('R36 network: 31 SAHKO groups, technical review roots, concealed outside technical review', () => {
  const j = json();
  const groups = Object.values(fixture.groupNodes);
  assert.equal(groups.length, 31);
  assert.ok(groups.every((g) => g.m5System === 'SAHKO'));
  const tj = json(); for (const { node, name } of C80_R31_TECHNICAL_REVIEW_ADDITIONS) tj.nodes[node] = { ...tj.nodes[node], name };
  const keep = c80R31TechnicalReviewNodeSet(tj, SHA);
  for (const n of Object.keys(fixture.groupNodes)) assert.ok(keep.has(Number(n)), `group ${n} in technical review`);
  assert.ok(isR32HFamilySha(SHA));
  assert.equal(r32hFamilyOf(SHA).views.dNormal.sceneIndex, 909);
  assert.equal(r31WorkTestReview({ id: C80_R36_WORK_TEST_ID, path: `/private-model/work-test/${C80_R36_WORK_TEST_ID}.glb` }).source, C80_R36_SOURCE);
  assert.equal(r31ViewerSourceCapabilities(SHA).label, 'R36 71bb9b73 (scene909)');
  // Concealed: both network roots (and the 2015 guides) resolve in the whole-D view.
  const associations = new Map();
  const make = (id, parent) => { const o = { name: j.nodes[id].name, parent, children: [], visible: true }; associations.set(o, { nodes: id });
    for (const c of j.nodes[id].children ?? []) if (j.nodes[c]?.name) o.children.push(make(c, o)); return o; };
  const scene = { children: [], parent: null };
  for (const r of j.scenes[909].nodes) if (j.nodes[r]?.name) scene.children.push(make(r, scene));
  scene.traverse = (fn) => { const w = (o) => { fn(o); o.children.forEach(w); }; w(scene); };
  const scenes = []; scenes[909] = scene;
  const found = resolveConcealedTechnicalObjects({ parser: { json: j, associations }, scenes }, scene, 909, SHA, SHA);
  assert.deepEqual(found.objects.map((o) => o.name).sort(),
    [...R36_ELECTRICAL_NETWORK_ROOTS, ...R31_FAMILY_SCHEMATIC_GUIDES].map((r) => r.name).sort());
});

test('worker allowlist pins the R36 GLB bytes and the registry its Drive original', () => {
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const at = worker.indexOf("id: 'c80-r36-71bb9b73-d-2f-sc909-sc912-work-test'");
  const def = worker.slice(at, at + 600);
  assert.ok(def.includes('expectedSize: 71_942_976,'));
  assert.ok(def.includes("expectedSha256: '71bb9b73a96a2fee0003f3e54e845024d25cfdf0d69371e79be06aadf223b264'"));
  assert.match(worker, /\n  C80_R36_71BB_WORK_TEST_CANDIDATE,\n/);
  const reg = JSON.parse(readFileSync(new URL('../../.github/work-test-candidates.json', import.meta.url), 'utf8'));
  assert.equal(reg.candidates['c80-r36-71bb9b73-d-2f-sc909-sc912-work-test'].driveFileId, C80_R36_SOURCE.zipDriveId);
});


import { R36_BEDROOM_LEAF_SOURCE as leafSource, auditR36BedroomLeafLinks as auditLeafLinks } from '../../src/scripts/privateModelR36BedroomLeafGate.mjs';

// These two circuit/device rows and four glTF source-node fields were read from
// original R36 ZIP SHA d271bc46 / GLB SHA 71bb9b73. No wiring is verified.
const r36BedroomLeafFixture = () => ({
  zipSha256: leafSource.zipSha256, glbSha256: leafSource.glbSha256,
  devices: [
    { circuit: '12.2', deviceNode: 11858, label: 'MH yk iso kattopistorasia CP-08' },
    { circuit: '12.3', deviceNode: 11858, label: 'MH yk pieni kattopistorasia CP-07' },
  ],
  nodes: {
    11858: { children: [11883, 11887], extras: { noCircuitsModeled: true } },
    11883: { extras: { featureKey: '2F-CP-07', electricalConnection: 'NOT_TRACED', asBuilt: false, current: false } },
    11887: { extras: { featureKey: '2F-CP-08', electricalConnection: 'NOT_TRACED', asBuilt: false, current: false } },
  },
});

test('R36 12.2/12.3 bedroom ceiling endpoints bind only aggregate root in original', () => {
  const a = auditLeafLinks(r36BedroomLeafFixture());
  assert.equal(a.status, 'AGGREGATE_LINK_HOLD');
  assert.deepEqual(a.results.map(x => [x.circuit, x.modelNode, x.leafNode]),
    [['12.2', 11858, 11887], ['12.3', 11858, 11883]]);
  assert.equal(a.currentVerified, false);
  assert.equal(a.physicalCircuitVerified, false);
});

test('R36 bedroom leaf source identity, parent, key and missing endpoint fail closed', () => {
  const a = r36BedroomLeafFixture(); a.zipSha256 = 'other';
  assert.equal(auditLeafLinks(a).status, 'SOURCE_IDENTITY_OR_EXPORT_HOLD');
  const b = r36BedroomLeafFixture(); b.nodes[11858].children = [11883];
  assert.equal(auditLeafLinks(b).status, 'SOURCE_NODE_PARITY_HOLD');
  const c = r36BedroomLeafFixture(); c.nodes[11883].extras.featureKey = '2F-CP-08';
  assert.equal(auditLeafLinks(c).status, 'SOURCE_NODE_PARITY_HOLD');
  const d = r36BedroomLeafFixture(); d.devices.pop();
  assert.equal(auditLeafLinks(d).status, 'SOURCE_NODE_PARITY_HOLD');
});

test('R36 corrected leaf pointer still cannot assert physical wiring or CURRENT', () => {
  const a = r36BedroomLeafFixture();
  a.devices[0].deviceNode = 11887; a.devices[1].deviceNode = 11883;
  assert.equal(auditLeafLinks(a).status, 'LEAF_CANDIDATES_PHYSICAL_HOLD');
  assert.equal(auditLeafLinks(a).physicalCircuitVerified, false);
  const b = r36BedroomLeafFixture(); b.nodes[11887].extras.electricalConnection = 'CONNECTED';
  assert.equal(auditLeafLinks(b).status, 'SOURCE_NODE_PARITY_HOLD');
});

import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// Optional real-original validation. The private ZIP stays outside GitHub;
// default CI records SKIP instead of claiming that fixtures prove the raw export.
test('R36 optional original ZIP export checks device rows and GLB leaf identities', {
  skip: !process.env.R36_RAW_ZIP,
}, () => {
  const script = fileURLToPath(new URL('../../src/scripts/private_model_r36_raw_export_proof.py', import.meta.url));
  const output = execFileSync('python3', [script, process.env.R36_RAW_ZIP], {
    encoding: 'utf8', timeout: 90_000, maxBuffer: 1024 * 1024,
  });
  const proof = JSON.parse(output);
  assert.equal(proof.status, 'ORIGINAL_SOURCE_GLTF_PARITY_PASS_PHYSICAL_HOLD');
  assert.equal(proof.zipSha256, leafSource.zipSha256);
  assert.equal(proof.glbSha256, leafSource.glbSha256);
  assert.deepEqual(proof.results.map(({ circuit, sourceNode, leafNode }) => [circuit, sourceNode, leafNode]),
    [['12.2', 11858, 11887], ['12.3', 11858, 11883]]);
  assert.equal(proof.currentVerified, false);
  assert.equal(proof.physicalCircuitVerified, false);
});
