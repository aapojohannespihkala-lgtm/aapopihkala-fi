import assert from 'node:assert/strict';
import test from 'node:test';
import { parseRoomLabelLayer, createRoomLabelOverlay } from './privateModelRoomLabels.mjs';

const sha = 'a'.repeat(64);
const context = { sha256: sha, sceneIndex: 1422 };
const valid = () => ({
  schema: 'ylis-room-labels-v1',
  modelSha256: sha,
  sceneIndex: 1422,
  coordinateSystem: 'GLB_Y_UP_WORLD',
  labels: [{ id: 'room-1', title: 'Test room', stage: 'WORK_TEST',
    worldPoint: [1, 2, 3], sourceRef: 'synthetic-fixture' }],
});

test('accepts one exact scene and model-bound synthetic label', () => {
  const result = parseRoomLabelLayer(valid(), context);
  assert.equal(result?.labels[0].title, 'Test room');
  assert.deepEqual(result?.labels[0].worldPoint, [1, 2, 3]);
});
test('rejects a different GLB SHA, a scene name and a different numeric scene', () => {
  assert.equal(parseRoomLabelLayer(valid(), { ...context, sha256: 'b'.repeat(64) }), null);
  assert.equal(parseRoomLabelLayer(valid(), { ...context, sceneIndex: '__scene18701' }), null);
  assert.equal(parseRoomLabelLayer(valid(), { ...context, sceneIndex: 1423 }), null);
});
test('rejects ambiguous world coordinates or unverified provenance', () => {
  const item = valid();
  item.coordinateSystem = 'G1_Z_UP';
  assert.equal(parseRoomLabelLayer(item, context), null);
  item.coordinateSystem = 'GLB_Y_UP_WORLD';
  item.labels[0].sourceRef = '';
  assert.equal(parseRoomLabelLayer(item, context), null);
});
test('rejects missing labels, unsafe positions, duplicate IDs and invalid stages', () => {
  assert.equal(parseRoomLabelLayer({ ...valid(), labels: [] }, context), null);
  const a = valid(); a.labels[0].worldPoint[0] = Number.NaN;
  assert.equal(parseRoomLabelLayer(a, context), null);
  const b = valid(); b.labels.push({ ...b.labels[0] });
  assert.equal(parseRoomLabelLayer(b, context), null);
  const c = valid(); c.labels[0].stage = 'CURRENT';
  assert.equal(parseRoomLabelLayer(c, context), null);
});
test('does not silently accept raw strings as arrays or wrong schema', () => {
  const a = valid(); a.labels[0].worldPoint = '(1,2,3)';
  assert.equal(parseRoomLabelLayer(a, context), null);
  assert.equal(parseRoomLabelLayer({ ...valid(), schema: 'v2' }, context), null);
});
test('rejects extra-long or control-character room names', () => {
  const a = valid(); a.labels[0].title = 'X'.repeat(65);
  assert.equal(parseRoomLabelLayer(a, context), null);
  a.labels[0].title = 'bad\u0000name';
  assert.equal(parseRoomLabelLayer(a, context), null);
});

test('reset invalidates the room-label identity cache and restores the exact same source', () => {
  const priorDocument = globalThis.document;
  try {
    globalThis.document = {
      createElement: () => ({ dataset: {}, style: {}, hidden: true }),
    };
    const gltf = { parser: { json: { scenes: [] } } };
    gltf.parser.json.scenes[1422] = { extras: { viewerRoomLabels: valid() } };
    let current = { gltf, sha256: sha, sceneIndex: 1422 };
    const overlay = {
      hidden: true, children: [],
      replaceChildren() { this.children.length = 0; },
      appendChild(element) { this.children.push(element); },
      setAttribute(name, value) { this[name] = value; },
    };
    const toggle = { checked: false, disabled: true, addEventListener() {} };
    const note = { textContent: '' };
    const ui = createRoomLabelOverlay({
      THREE: { Vector3: class {} },
      canvas: { clientWidth: 100, clientHeight: 100 },
      overlay, toggle, note, getContext: () => current,
    });
    ui.update(null);
    assert.equal(overlay.children.length, 1);
    assert.equal(toggle.disabled, false);

    ui.reset();
    assert.equal(overlay.children.length, 0);
    assert.equal(toggle.disabled, true);
    ui.update(null);
    assert.equal(overlay.children.length, 1, 'same SHA/scene must reload after reset');
    assert.equal(toggle.disabled, false);

    ui.reset();
    current = { ...current, sha256: 'b'.repeat(64) };
    ui.update(null);
    assert.equal(overlay.children.length, 0, 'wrong SHA must stay hidden');
    assert.equal(toggle.disabled, true);
    current = { ...current, sha256: sha };
    ui.update(null);
    assert.equal(overlay.children.length, 1, 'correct SHA may load again');
  } finally {
    if (priorDocument === undefined) delete globalThis.document;
    else globalThis.document = priorDocument;
  }
});
