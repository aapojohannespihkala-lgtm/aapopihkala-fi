import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';

const file = readFileSync(new URL('../../src/scripts/privateModelWorkTest3DPoint.ts', import.meta.url), 'utf8');
const start = file.indexOf('const hasPresentationOnlyAncestor = ');
const end = file.indexOf('/** A material array', start);
assert.ok(start >= 0 && end > start, 'source predicate exists');
assert.match(file, /!hasPresentationOnlyAncestor\(object,modelRoot\)/, 'actual point picker uses the predicate');

const snippet = file.slice(start, end) + '\nexports.predicate = hasPresentationOnlyAncestor;\n';
const js = ts.transpileModule(snippet, {
  compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022},
}).outputText;
const exports = {};
vm.runInNewContext(js, {exports}, {timeout: 1000});
const isPresentationOnly = exports.predicate;

const node = (parent = null, userData = {}) => ({parent, userData});

// Owner 15.11.2026: "Piste mallissa" must work on C80/M5 source models.
// Their GLB extras set presentationOnly/PresentationOnly on whole building
// roots, so these flags must NOT exclude source surfaces. Only geometry the
// viewer itself generates (userData.viewerDerived) is excluded.
test('glTF lowercase presentationOnly on source mesh stays pickable', () => {
  const root = node();
  assert.equal(isPresentationOnly(node(root, {presentationOnly: true}), root), false);
});

test('glTF PresentationOnly whole-building root does not exclude child surfaces', () => {
  const root = node();
  const buildingRoot = node(root, {PresentationOnly: true, presentationOnly: true});
  assert.equal(isPresentationOnly(node(buildingRoot), root), false);
});

test('viewer-derived review geometry is excluded, also through an ancestor', () => {
  const root = node();
  assert.equal(isPresentationOnly(node(root, {viewerDerived: true, PresentationOnly: true}), root), true);
  const overlay = node(root, {viewerDerived: true});
  assert.equal(isPresentationOnly(node(overlay), root), true);
});

test('ordinary real visible source surface and false flags remain pickable', () => {
  const root = node();
  const normalParent = node(root, {presentationOnly: false, PresentationOnly: false, viewerDerived: false});
  assert.equal(isPresentationOnly(node(normalParent), root), false);
});

test('computed viewport edges fail closed in actual point picker before raycasting', () => {
  const start = file.indexOf('export const pickVisibleWorkTest3DPoint = ');
  assert.ok(start >= 0, 'use the real point picker implementation');
  const pickerSource = file.slice(start);
  const pickerJs = ts.transpileModule(pickerSource, {
    compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022},
  }).outputText;
  const sandbox = {
    exports: {},
    THREE: {Vector2: class {constructor(x, y) {this.x = x; this.y = y;}}},
    firstVisibleTechnicalReviewHit: () => null,
  };
  vm.runInNewContext(pickerJs, sandbox, {timeout: 1000});
  const pick = sandbox.exports.pickVisibleWorkTest3DPoint;
  assert.equal(typeof pick, 'function');

  const base = {left: 100, top: 200, width: 100, height: 100};
  const invalid = [
    {clientX: NaN}, {clientY: Infinity},
    {rect: {...base, width: 0}}, {rect: {...base, height: -1}},
    {rect: {...base, left: Number.MAX_VALUE, width: Number.MAX_VALUE}, clientX: Number.MAX_VALUE},
    {rect: {...base, top: Number.MAX_VALUE, height: Number.MAX_VALUE}, clientY: Number.MAX_VALUE},
    {clientX: 99.99}, {clientX: 200.01}, {clientY: 199.99}, {clientY: 300.01},
  ];
  const run = (input = {}) => {
    let set = 0;
    const raycaster = {
      setFromCamera() {set += 1;},
      intersectObjects() {return [];},
    };
    const point = pick({
      clientX: 125, clientY: 250, rect: base,
      camera: {}, modelRoot: {children: [{}]}, raycaster, ...input,
    });
    return {point, set};
  };
  for (const input of invalid) {
    const result = run(input);
    assert.equal(result.point, null);
    assert.equal(result.set, 0, 'invalid pointer or overflowed edge must not raycast: ' + JSON.stringify(input));
  }
  const valid = run();
  assert.equal(valid.point, null, 'valid raycast with no hit has no invented point');
  assert.equal(valid.set, 1, 'valid canvas pointer still reaches the raycaster');
});
