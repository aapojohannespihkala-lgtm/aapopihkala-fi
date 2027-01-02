import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createUnifiedEdgeMemo } from '../../src/scripts/privateModelUnifiedEdgeMemo.ts';

const viewer = readFileSync(
  new URL('../../src/pages/private-model/index.astro', import.meta.url),
  'utf8',
);

test('unified edge memo releases old position arrays without changing stable keys', () => {
  const position = { array: new Float32Array(6), version: 0, count: 2, itemSize: 3 };
  const mesh = {
    geometry: {
      getAttribute: (name) => name === 'position' ? position : undefined,
      getIndex: () => null,
    },
    matrixWorld: { elements: new Float32Array(16) },
  };
  const memo = createUnifiedEdgeMemo(2);
  const key = memo.keyOf([mesh], 'plain-seam');
  memo.set(key, new Float32Array([1, 2, 3, 4, 5, 6]), 7);
  assert.equal(memo.size, 1);
  assert.equal(memo.get(key).suppressedTJunctions, 7);
  memo.clear();
  assert.equal(memo.size, 0);
  assert.equal(memo.get(key), null);
  assert.equal(memo.keyOf([mesh], 'plain-seam'), key);
});

test('viewer evicts edge memo only on a different loaded GLTF, not on scene changes', () => {
  const onLoad = viewer.indexOf('onLayersModelLoaded = (gltf, session) => {');
  assert.ok(onLoad >= 0);
  const loadingBody = viewer.slice(onLoad, onLoad + 2000);
  assert.match(
    loadingBody,
    /if \(layersGltf && layersGltf !== gltf\) unifiedEdgeMemo\.clear\(\);\s*layersGltf = gltf;/,
  );

  const sceneSwitch = viewer.indexOf('const setModelScene = (root: any) => {');
  const afterSceneSwitch = viewer.indexOf('const restoreDReviewStyling', sceneSwitch);
  assert.ok(sceneSwitch >= 0 && afterSceneSwitch > sceneSwitch);
  assert.doesNotMatch(viewer.slice(sceneSwitch, afterSceneSwitch), /unifiedEdgeMemo\.clear\(/);
});

// Integration-only guard: PR2509 memo replacement and PR2510's one original
// interaction-tools dock must both remain in the compiled viewer source.
test('T20 integration keeps the PR2510 mobile tools beside PR2509 memo eviction', () => {
  assert.match(viewer, /if \(layersGltf && layersGltf !== gltf\) unifiedEdgeMemo\.clear\(\);/);
  assert.match(viewer, /id="mobile-interaction-tools" class="interaction-tools" role="group"/);
  assert.match(viewer, /mountMobileViewerTools\(\{/);
  assert.equal((viewer.match(/id="mobile-interaction-tools" class="interaction-tools"/g) ?? []).length, 1);
});
