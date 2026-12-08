import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { automaticEdgeModeFor, isTouchOnlyViewer } from '../../src/scripts/privateModelLayerState.ts';

const media = (coarse, hoverNone) => (query) => ({
  matches: query === '(pointer: coarse)' ? coarse : query === '(hover: none)' ? hoverNone : false,
});

test('touch-only detection needs coarse pointer and no hover', () => {
  assert.equal(isTouchOnlyViewer(media(true, true)), true);
  assert.equal(isTouchOnlyViewer(media(true, false)), false);
  assert.equal(isTouchOnlyViewer(media(false, true)), false);
  assert.equal(isTouchOnlyViewer(undefined), false);
  assert.equal(isTouchOnlyViewer(() => { throw new Error('x'); }), false);
});

test('touch-only automatic edge overlays are off, manual choice kept, desktop unchanged', () => {
  const preset = { roofVisible: true, locusVisible: false, edgeMode: 'visible' };
  assert.deepEqual(automaticEdgeModeFor(preset, 'preset:whole-building', true), { ...preset, edgeMode: 'none' });
  assert.deepEqual(automaticEdgeModeFor({ edgeMode: 'unified' }, 'reset:model', true), { edgeMode: 'none' });
  assert.deepEqual(automaticEdgeModeFor({ edgeMode: 'visible' }, 'manual', true), { edgeMode: 'visible' });
  assert.deepEqual(automaticEdgeModeFor({ roofVisible: false }, 'preset:d-1f', true), { roofVisible: false });
  assert.equal(automaticEdgeModeFor(preset, 'preset:whole-building', false), preset);
});

test('viewer wires the policy before the first edge state and through applyViewerLayerState', () => {
  const page = readFileSync(new URL('../../src/pages/private-model/index.astro', import.meta.url), 'utf8');
  assert.match(page, /let edgeMode: EdgeMode = touchOnlyViewer \? 'none' : 'visible';/);
  assert.match(page, /const next = automaticEdgeModeFor\(requestedNext, source, touchOnlyViewer\);/);
  assert.ok(page.indexOf('const touchOnlyViewer') < page.indexOf('let edgeMode: EdgeMode'));
});
