import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Script, runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../../tools/qa/private-model-transition-matrix.js', import.meta.url), 'utf8');

test('transition matrix remains valid pasteable JavaScript', () => {
  assert.doesNotThrow(() => new Script(source));
});

test('camera rule compares settled rather than instantaneous readouts', () => {
  assert.match(source, /const settledCamera = async \(\) =>/);
  assert.match(source, /unchanged >= 4/);
  assert.match(source, /await wait\(250\)/);
  assert.match(source, /const cam0 = await settledCamera\(\);[\s\S]*?const camAfter = await settledCamera\(\)/);
  assert.match(source, /const camAfterToggle = await settledCamera\(\)/);
  assert.doesNotMatch(source, /camera\(\) !== cam0/);
});

test('camera rule fails closed on hidden tab, missing readout, or stalled camera', () => {
  assert.match(source, /if \(document\.hidden\) throw new Error/);
  assert.match(source, /if \(!cam \|\| !target\) throw new Error/);
  assert.match(source, /camera readout did not settle within 8 seconds/);
});

test('an aborted transition run reports failures even when it cannot start', () => {
  const qaWindow = {};
  const canvas = { dataset: { mainViewSourceSha256: 'test-source', mainViewSourceSceneIndex: '985' } };
  const fakeDocument = {
    hidden: false,
    querySelector(selector) { return selector === 'canvas' ? canvas : null; },
  };
  assert.equal(runInNewContext(source, { window: qaWindow, document: fakeDocument }), 'started');
  const state = qaWindow.__ylisTransitionQa;
  assert.equal(state.done, true);
  assert.equal(state.failures.length, 1);
  assert.equal(state.failures[0].rule, 'ERROR');
  assert.equal(state.report.failures, 1);
  assert.equal(state.report.aborted, true);
  assert.equal(state.report.sha, 'test-source');
  assert.equal(state.report.scene, '985');
  assert.match(state.report.errors[0], /missing angle:orbit/);
});
