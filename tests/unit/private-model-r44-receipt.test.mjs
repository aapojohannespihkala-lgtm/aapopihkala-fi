import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import {
  C80_R44_SOURCE, C80_R44_VIEWS, C80_R44_WORK_TEST_ID, C80_R43_SOURCE, C80_R43_VIEWS,
  isC80R32HSceneSource, isR32HFamilySha, r32hFamilyOf, r31ViewerLayerSceneReceipt, r31WorkTestReview, C80_R31_REVIEW_ROLES,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import { r31ViewerSourceCapabilities } from '../../src/scripts/privateModelR31SourceCapabilities.mjs';
import { c80R31TechnicalReviewNodeSet, C80_R31_TECHNICAL_REVIEW_ADDITIONS, C80_R44_TECHNICAL_REVIEW_COW_ADDITIONS, C80_R43_TECHNICAL_REVIEW_COW_ADDITIONS } from '../../src/scripts/privateModelC80R31TechnicalReview.mjs';
import { c80SuccessorCowAliasOf, resolveC80SuccessorNewTechnicalNode } from '../../src/scripts/privateModelC80437SuccessorLayerInheritance.mjs';
import { c80437Fingerprint } from '../../src/scripts/privateModelC80437SourceProfile.mjs';
import receipt from '../../src/scripts/privateModelC80437Receipt.json' with { type: 'json' };

// Real scene roots and the COW nodes of the R44 GLB (621790ad), extracted from the original file.
// Offline check at receipt (29/30.11.2026): every mesh path of scenes 937-940 resolves to the same
// building/technical layer as its R43 counterpart (7691 paths, 0 differences); sockets, concealed
// networks and technical roots identical.
const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r44-scene-roots.json', import.meta.url), 'utf8'));
const SHA = C80_R44_SOURCE.glbSha256;
function json() {
  const c = fixture.counts;
  const scenes = Array.from({ length: c.scenes }, () => ({ name: 'x', nodes: [] }));
  for (const [i, s] of Object.entries(fixture.scenes)) scenes[Number(i)] = structuredClone(s);
  const arr = (n) => Array.from({ length: n }, () => ({}));
  const nodes = arr(c.nodes);
  for (const [n, d] of Object.entries(fixture.nodes)) nodes[Number(n)] = structuredClone(d);
  return { asset: { extras: { ...fixture.asset } }, scene: fixture.defaultScene, scenes, nodes, meshes: arr(c.meshes),
    materials: arr(c.materials), accessors: arr(c.accessors), bufferViews: arr(c.bufferViews) };
}

test('R44 = R43 + coplanar separation: descriptor, views, gate', () => {
  assert.equal(SHA, '621790ad5a228c894200b8b3d79e45e2c7bd52c3ce0379950050218141e2dc5b');
  assert.equal(C80_R44_SOURCE.baseGlbSha256, C80_R43_SOURCE.glbSha256);
  assert.deepEqual(fixture.counts, { scenes: 941, nodes: 14516, meshes: 5546, materials: 862, accessors: 12198, bufferViews: 12205 });
  const j = json();
  for (const v of Object.values(C80_R44_VIEWS)) {
    const roots = j.scenes[v.sceneIndex].nodes;
    assert.equal(roots.length, v.rootCount, v.role);
    for (const old of [7583, 13895, 13469, 14385, 14397, 14403, 14409]) assert.ok(!roots.includes(old), `${v.role} ${old}`);
    for (const s of [14512, 14513, 14514, 14515, 14381]) assert.equal(roots.includes(s), v.floor === 'BOTH', `${v.role} ${s}`);
    assert.equal(roots.includes(14510), v.floor === 'BOTH');
    assert.equal(isC80R32HSceneSource(j, SHA, v.sceneIndex, v.role, v.floor), true, v.role);
    assert.ok(r31ViewerLayerSceneReceipt(j, SHA, v.sceneIndex));
    assert.ok(C80_R31_REVIEW_ROLES[v.role]);
    assert.equal(j.scenes[v.sceneIndex].extras.current, false);
  }
  const old = json(); old.scenes[937].nodes = old.scenes[937].nodes.map((n) => (n === 14487 ? 7583 : n));
  assert.equal(isC80R32HSceneSource(old, SHA, 937, C80_R44_VIEWS.dNormal.role, 'BOTH'), false);
  assert.equal(isC80R32HSceneSource(json(), C80_R43_SOURCE.glbSha256, 937, C80_R43_VIEWS.dNormal.role, 'BOTH'), false);
});

test('R44: COW aliases pin the exact node fingerprints and keep receipt identity', () => {
  const j = json();
  let n = 0;
  for (const [id, node] of Object.entries(fixture.nodes)) {
    const a = c80SuccessorCowAliasOf(SHA, Number(id));
    if (!a) continue;
    n++;
    assert.equal(a.name, node.name, id);
    assert.equal(a.fnv, c80437Fingerprint(j.nodes[Number(id)]), id);
    assert.ok(receipt.nodes[a.orig], `${id} -> ${a.orig}`);
    assert.equal(node.extras.R44_cowOfNode === a.orig || c80SuccessorCowAliasOf(C80_R43_SOURCE.glbSha256, node.extras.R44_cowOfNode)?.orig === a.orig, true, id);
  }
  assert.equal(n, 73);
  // Roof group COW and the moved roof step keep the roof receipt.
  assert.equal(c80437Fingerprint(j.nodes[14510]), 'de390be1');
  assert.equal(c80437Fingerprint(j.nodes[14418]), '4cd39963');
});

test('R44: technical additions, T110 vent stays drainage, registry', () => {
  const j = json();
  for (const { node, name } of C80_R31_TECHNICAL_REVIEW_ADDITIONS) if (!fixture.nodes[node]) j.nodes[node] = { ...j.nodes[node], name };
  const keep = c80R31TechnicalReviewNodeSet(j, SHA);
  for (const { node } of [...C80_R44_TECHNICAL_REVIEW_COW_ADDITIONS, ...C80_R43_TECHNICAL_REVIEW_COW_ADDITIONS]) assert.ok(keep.has(node), String(node));
  const vent = resolveC80SuccessorNewTechnicalNode(j, SHA, 939, 14381);
  assert.equal(vent, null); // 2F view has no vent root
  const both = resolveC80SuccessorNewTechnicalNode(j, SHA, 937, 14381);
  assert.equal(both?.id, 'technical-drainage');
  assert.ok(isR32HFamilySha(SHA));
  assert.equal(r32hFamilyOf(SHA).views.dNormal.sceneIndex, 937);
  assert.equal(r31WorkTestReview({ id: C80_R44_WORK_TEST_ID, path: `/private-model/work-test/${C80_R44_WORK_TEST_ID}.glb` }).source, C80_R44_SOURCE);
  assert.equal(r31ViewerSourceCapabilities(SHA).label, 'R44 621790ad (scene937)');
  const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');
  const at = worker.indexOf(`id: '${C80_R44_WORK_TEST_ID}'`);
  assert.ok(at > 0);
  assert.match(worker.slice(at, at + 700), /expectedSize: 73_287_116/);
  assert.match(worker.slice(at, at + 700), new RegExp(SHA));
  const reg = JSON.parse(readFileSync(new URL('../../.github/work-test-candidates.json', import.meta.url), 'utf8'));
  assert.ok(JSON.stringify(reg).includes(C80_R44_WORK_TEST_ID));
});
