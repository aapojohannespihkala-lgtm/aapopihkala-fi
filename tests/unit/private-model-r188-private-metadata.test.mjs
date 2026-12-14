import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { PRIVATE_R188_METADATA_SCHEMA, resolvePrivateR188Metadata } from '../../src/scripts/privateModelR188PrivateMetadata.mjs';

const sha = 'a'.repeat(64);
const links = [{ role: 'source', link: 'https://docs.google.com/document/d/SYNTHETIC/edit' }];
const json = {
  nodes: [
    { name: 'SYNTHETIC_ROOT', children: [1] },
    { name: 'SYNTHETIC_DEVICE', mesh: 0, extras: { sourceLinks: links } },
    { name: 'UNBOUND_DEVICE', mesh: 1 },
  ],
  scenes: [{ name: 'SYNTHETIC_SCENE', nodes: [0, 2] }],
};
const expectedSource = { glbSha256: sha, glbBytes: 123, sceneCount: 1, nodeCount: 3 };
const context = {
  sha256: sha, expectedSource, json, trustedScenes: [{ sceneIndex: 0, name: 'SYNTHETIC_SCENE' }],
  sceneIndex: 0, nodeIndex: 1, runtimePath: [0, 1],
  selectedNodeName: 'SYNTHETIC_DEVICE', selectedSourceLinks: links,
};
const payload = {
  schema: PRIVATE_R188_METADATA_SCHEMA,
  model: { ...expectedSource, sha256: undefined },
  records: [{
    sceneIndex: 0, sceneName: 'SYNTHETIC_SCENE', nodeIndex: 1,
    nodeName: 'SYNTHETIC_DEVICE', meshIndex: 0, nodePath: [0, 1],
    title: 'Synteettinen laite',
    facts: [{ label: 'Suunnitelma', value: 'Vain historiallinen ehdokas', sourceClass: 'HIST_PLAN_2015' },
      { label: 'Huolto', value: 'Varmistamatta', sourceClass: 'UNKNOWN' },
      { label: 'Ristiriita', value: 'Vaatii lähdeselvityksen', sourceClass: 'CONFLICT_HOLD' }],
    sources: [{ title: 'Testilähde', url: 'https://docs.google.com/document/d/SYNTHETIC/edit', role: 'test' }],
    notes: ['Ei todellinen asennus.'],
  }],
};
const variant = edit => {
  const copy = structuredClone(payload);
  edit(copy);
  return copy;
};

test('private R188 sidecar: exact synthetic SHA, scene, node, path and links can show SOURCE_HOLD card', () => {
  const r = resolvePrivateR188Metadata(payload, context);
  assert.equal(r.state, 'matched');
  assert.match(r.card.status, /SOURCE_HOLD/);
  assert.equal(r.card.facts[0].kind, 'plan');
  assert.equal(r.card.facts[1].kind, 'unverified');
  assert.equal(r.card.facts[2].kind, 'unverified');
  assert.match(r.card.notes.at(-1), /Ei varmennettua/);
  assert.equal(r.card.sources[0].url, 'https://docs.google.com/document/d/SYNTHETIC/edit');
});

test('no private payload or unbound selection keeps current model unmodified', () => {
  assert.equal(resolvePrivateR188Metadata(undefined, context).state, 'unbound');
  assert.equal(resolvePrivateR188Metadata(payload, { ...context, nodeIndex: 2 }).state, 'unbound');
  assert.equal(json.nodes[1].extras.sourceLinks, links);
});

test('wrong GLB hash, size or asset shape fails closed', () => {
  assert.equal(resolvePrivateR188Metadata(payload, { ...context, sha256: 'b'.repeat(64) }).state, 'mismatch');
  assert.equal(resolvePrivateR188Metadata(variant(x => { x.model.glbBytes++; }), context).state, 'mismatch');
  assert.equal(resolvePrivateR188Metadata(payload, { ...context, json: { ...json, nodes: json.nodes.slice(1) } }).state, 'mismatch');
});

test('scene, mesh, original parent path and live parent path must all agree', () => {
  assert.equal(resolvePrivateR188Metadata(variant(x => { x.records[0].sceneName = 'WRONG'; }), context).state, 'mismatch');
  assert.equal(resolvePrivateR188Metadata(variant(x => { x.records[0].meshIndex = 99; }), context).state, 'mismatch');
  assert.equal(resolvePrivateR188Metadata(variant(x => { x.records[0].nodePath = [1]; }), context).state, 'mismatch');
  assert.equal(resolvePrivateR188Metadata(payload, { ...context, runtimePath: [1] }).state, 'mismatch');
  assert.equal(resolvePrivateR188Metadata(payload, { ...context, selectedNodeName: 'COPY' }).state, 'mismatch');
});

test('parsed GLB and selected object must have identical sourceLinks', () => {
  assert.equal(resolvePrivateR188Metadata(payload, { ...context, selectedSourceLinks: [] }).state, 'mismatch');
});

test('duplicate node bindings, unsafe links, unverified statuses and oversized entries are rejected', () => {
  assert.equal(resolvePrivateR188Metadata(variant(x => { x.records.push(structuredClone(x.records[0])); }), context).state, 'mismatch');
  assert.equal(resolvePrivateR188Metadata(variant(x => { x.records[0].sources[0].url = 'https://outside.invalid/secret'; }), context).state, 'mismatch');
  assert.equal(resolvePrivateR188Metadata(variant(x => { x.records[0].facts[0].sourceClass = 'CURRENT'; }), context).state, 'mismatch');
  assert.equal(resolvePrivateR188Metadata(variant(x => { x.records[0].facts[0].label = 'x'.repeat(300); }), context).state, 'mismatch');
});

test('canonical sourceLinkGuards run before optional R188 metadata is added', () => {
  const code = readFileSync(new URL('../../src/scripts/privateModelSourceCards.ts', import.meta.url), 'utf8');
  const overlay = code.indexOf('const r188Overlay =');
  const binding = code.indexOf('const entry = index.find(');
  const guards = code.indexOf('if (binding.sourceLinkGuards)');
  const canonicalCard = code.indexOf('const card = adaptVersionedCard(entry)');
  const supplement = code.indexOf('const supplement = r188Overlay');
  assert.ok(overlay > 0 && overlay < binding && binding < guards &&
    guards < canonicalCard && canonicalCard < supplement);
  const beforeCanonicalChecks = code.slice(overlay, guards);
  assert.doesNotMatch(beforeCanonicalChecks, /return result\\('matched', undefined, \\[overlay\\.card\\]/);
  assert.match(code.slice(canonicalCard, supplement + 220), /supplement \\? \\[card, supplement\\] : \\[card\\]/);
});

test('metadata mismatch cannot hide a verified existing source card', () => {
  const bad = resolvePrivateR188Metadata(variant(x => { x.records[0].meshIndex = 99; }), context);
  assert.equal(bad.state, 'mismatch');
  const code = readFileSync(new URL('../../src/scripts/privateModelSourceCards.ts', import.meta.url), 'utf8');
  assert.match(code, /r188Overlay\\?\\.state === 'matched' \\? r188Overlay\\.card : null/);
  assert.match(code, /return result\\('matched', undefined, supplement \\? \\[card, supplement\\] : \\[card\\], sceneIndex\\)/);
});
