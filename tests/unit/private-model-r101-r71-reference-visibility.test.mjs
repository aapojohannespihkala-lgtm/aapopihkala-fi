import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  createR101R71ReferenceMask, resolveR101R71ReferenceRoots,
  R101_R71_REFERENCE_ROOTS, R101_R71_REFERENCE_SHA,
} from '../../src/scripts/privateModelR101R71ReferenceVisibility.mjs';

const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-r101-scene-roots.json', import.meta.url), 'utf8'));

const makeSource = (sceneIndex = 1156) => {
  const scenes = Array.from({ length: fixture.counts.scenes }, () => ({ name: '', nodes: [] }));
  for (const [index, scene] of Object.entries(fixture.scenes)) scenes[Number(index)] = structuredClone(scene);
  const nodes = Array.from({ length: fixture.counts.nodes }, () => ({}));
  const root = { children: [] };
  const association = new Map();
  for (const id of [...R101_R71_REFERENCE_ROOTS, 9999]) {
    const object = { parent: root, visible: id !== 15283, id };
    root.children.push(object);
    association.set(object, { nodes: id });
  }
  const gltf = { scenes: Array.from({ length: fixture.counts.scenes }), parser: { json: { scenes, nodes }, associations: association } };
  gltf.scenes[sceneIndex] = root;
  return { gltf, root, source: gltf.parser.json, association };
};

test('exact R101 SHA and 4201/4202 original source roots only', () => {
  for (const index of [1155, 1156]) {
    const { gltf, root } = makeSource(index);
    assert.deepEqual(resolveR101R71ReferenceRoots(gltf, root, R101_R71_REFERENCE_SHA).map(x => x.id),
      [15281, 15283, 15285]);
  }
});

test('wrong SHA, 2F, wrong scene name, missing root and ambiguous binding fail closed', () => {
  const { gltf, root, source, association } = makeSource();
  assert.deepEqual(resolveR101R71ReferenceRoots(gltf, root, '0'.repeat(64)), []);
  source.scenes[1156].name = 'wrong source';
  assert.deepEqual(resolveR101R71ReferenceRoots(gltf, root, R101_R71_REFERENCE_SHA), []);
  source.scenes[1156].name = fixture.scenes['1156'].name;
  source.scenes[1156].nodes = source.scenes[1156].nodes.filter(x => x !== 15285);
  assert.deepEqual(resolveR101R71ReferenceRoots(gltf, root, R101_R71_REFERENCE_SHA), []);
  source.scenes[1156].nodes.push(15285);
  association.delete(root.children[0]);
  assert.deepEqual(resolveR101R71ReferenceRoots(gltf, root, R101_R71_REFERENCE_SHA), []);
  const upper = makeSource(1157);
  assert.deepEqual(resolveR101R71ReferenceRoots(upper.gltf, upper.root, R101_R71_REFERENCE_SHA), []);
});

test('standard facade hides exactly 3 nodes; explicit reference restores existing layer baselines', () => {
  const { gltf, root, source } = makeSource();
  const mask = createR101R71ReferenceMask();
  const others = root.children.find(x => x.id === 9999);
  const walls = root.children.filter(x => R101_R71_REFERENCE_ROOTS.includes(x.id));
  const sourceBefore = JSON.stringify(source.scenes[1156]);
  assert.equal(mask.apply({ gltf, sceneRoot: root, loadedSha: R101_R71_REFERENCE_SHA }), 3);
  assert.deepEqual(walls.map(x => x.visible), [false, false, false]);
  assert.equal(others.visible, true);
  assert.equal(mask.apply({ gltf, sceneRoot: root, loadedSha: R101_R71_REFERENCE_SHA, showReferences: true }), 3);
  assert.deepEqual(walls.map(x => x.visible), [true, false, true], 'Layerit-hidden node remains hidden');
  assert.equal(mask.apply({ gltf, sceneRoot: root, loadedSha: R101_R71_REFERENCE_SHA, showReferences: false }), 3);
  mask.restore();
  assert.deepEqual(walls.map(x => x.visible), [true, false, true]);
  assert.equal(JSON.stringify(source.scenes[1156]), sourceBefore);
  assert.equal(others.visible, true);
});

test('R101 facade guard stays active without generic Layerit and keeps G2 opt-in', () => {
  // Integration contract: exact verified R101 roots are masked by default even
  // if the generic Layerit adapter is not enabled for this source family.
  const viewer = readFileSync(new URL('../../src/pages/private-model/index.astro', import.meta.url), 'utf8');
  const start = viewer.indexOf('const h11References =');
  assert.ok(start >= 0, 'R101 reference visibility integration exists');
  const scope = viewer.slice(start, start + 1100);
  assert.match(scope, /const h11References = verified && root\s*\?/);
  assert.match(scope, /r101ReferenceRow\.hidden = !h11Available;/);
  assert.match(scope, /showReferences: r101ReferenceInput\.checked,/);
  assert.match(scope, /canvas\.dataset\.h11R71ReferenceWalls = r101ReferenceInput\.checked/);
  assert.doesNotMatch(scope, /h11References = verified && layersEnabled/);

  const { gltf, root } = makeSource();
  const mask = createR101R71ReferenceMask();
  const roots = resolveR101R71ReferenceRoots(gltf, root, R101_R71_REFERENCE_SHA);
  assert.equal(roots.length, 3);
  assert.equal(mask.apply({ gltf, sceneRoot: root, loadedSha: R101_R71_REFERENCE_SHA,
    showReferences: false }), 3);
  assert.deepEqual(roots.map(x => x.visible), [false, false, false]);
  // Explicit G2-reference ON remains available without generic Layerit.
  assert.equal(mask.apply({ gltf, sceneRoot: root, loadedSha: R101_R71_REFERENCE_SHA,
    showReferences: true }), 3);
  assert.deepEqual(roots.map(x => x.visible), [true, false, true]);
  mask.restore();
});

test('object isolation locks the G2 reference toggle and restores its normal guard after filtering', () => {
  const viewer = readFileSync(new URL('../../src/pages/private-model/index.astro', import.meta.url), 'utf8');
  const begin = viewer.indexOf("const filterActive = canvas.dataset.objectVisibilityFilter === 'active';");
  assert.ok(begin >= 0, 'isolation state is read in the Layerit refresh');
  const gate = viewer.slice(begin, begin + 750);
  assert.match(gate, /if \(filterActive\) \{[\s\S]*?r101ReferenceInput\.disabled = true;[\s\S]*?return;/);
  assert.match(viewer, /r101ReferenceInput\.disabled = !h11Available \|\| filterActive;/);
  assert.match(viewer, /window\.addEventListener\('ylis-object-visibility-filter', \(\) => refreshLayers\(\)\);/);
});
