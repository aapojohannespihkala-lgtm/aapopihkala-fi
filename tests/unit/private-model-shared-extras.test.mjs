import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveSharedExtras, sharedExtrasPlugin, SHARED_EXTRAS_KEY, SHARED_EXTRAS_REF } from '../../src/scripts/privateModelSharedExtras.mjs';

const original = () => ({
  asset: { version: '2.0' },
  nodes: [
    { name: 'a', extras: { sourceLinks: [{ docId: 'x', role: 'r' }], stage: 'WORK_TEST' } },
    { name: 'b', extras: { sourceLinks: [{ docId: 'x', role: 'r' }], scope: { k: 1 } } },
    { name: 'c' },
  ],
  scenes: [{ nodes: [0, 1, 2], extras: { note: 'kept' } }],
});

const compacted = () => {
  const json = original();
  json.extras = { [SHARED_EXTRAS_KEY]: { v: 1, table: [[{ docId: 'x', role: 'r' }]] } };
  json.nodes[0].extras.sourceLinks = { [SHARED_EXTRAS_REF]: 0 };
  json.nodes[1].extras.sourceLinks = { [SHARED_EXTRAS_REF]: 0 };
  return json;
};

test('shared extras restore the exact original JSON', () => {
  const json = compacted();
  assert.equal(resolveSharedExtras(json), 2);
  assert.deepEqual(json, original());
});

test('restored values never alias between nodes', () => {
  const json = compacted();
  resolveSharedExtras(json);
  json.nodes[0].extras.sourceLinks[0].docId = 'changed';
  assert.equal(json.nodes[1].extras.sourceLinks[0].docId, 'x');
});

test('GLB without the table is untouched; broken table fails closed', () => {
  const json = original();
  assert.equal(resolveSharedExtras(json), 0);
  assert.deepEqual(json, original());
  const bad = compacted();
  bad.nodes[1].extras.sourceLinks = { [SHARED_EXTRAS_REF]: 7 };
  assert.throws(() => resolveSharedExtras(bad), /YLIS_SHARED_EXTRAS_REF/);
  const badTable = compacted();
  badTable.extras[SHARED_EXTRAS_KEY] = { v: 2, table: [] };
  assert.throws(() => resolveSharedExtras(badTable), /YLIS_SHARED_EXTRAS_TABLE/);
});

test('loader plugin resolves before root parsing', () => {
  const parser = { json: compacted() };
  sharedExtrasPlugin(parser).beforeRoot();
  assert.deepEqual(parser.json, original());
});
