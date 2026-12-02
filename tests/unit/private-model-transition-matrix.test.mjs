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


// Drive the actual pasteable QA script in a deterministic browser-like VM.
// Advance simulated clock time in MessageChannel callbacks rather than sleeping.
async function simulateTransitionQa({ hidden = false, missingCamera = false, movingCamera = false, unstableCamera = false, inertTechnical = false, missingTechnicalState = false, technicalMovesCamera = false } = {}) {
  let now = 0;
  let preset = 'whole-building';
  let cameraReadouts = 0;
  const canvas = {
    dataset: {
      technicalReview: missingTechnicalState ? undefined : 'off',
      mainViewSourceSha256: 'test-source',
      mainViewSourceSceneIndex: '985',
    },
    dispatchEvent() {
      this.dataset.qaVisibility = JSON.stringify({
        names: ['stable-model-mesh'], faint: 0, systems: {}, groups: {},
      });
    },
  };
  const doc = {
    hidden,
    querySelector(selector) {
      if (selector === 'canvas') return canvas;
      if (selector === '.viewer-info') {
        return {
          get innerText() {
            if (missingCamera) return '';
            let position = 'fixed-camera';
            if (technicalMovesCamera && canvas.dataset.technicalReview === 'on') position = 'shifted-camera';
            if (movingCamera) position = preset;
            if (unstableCamera) position = `moving-${++cameraReadouts}`;
            return 'CAM\n' + position + '\nTARGET\nfixed-target';
          },
        };
      }
      const kind = /data-desk-kind="([^"]+)"/.exec(selector)?.[1];
      const id = /data-desk-id="([^"]+)"/.exec(selector)?.[1];
      if (!kind || !id) return null;
      return {
        click() {
          if (kind === 'preset' && id === 'technical') {
            if (!inertTechnical) canvas.dataset.technicalReview = canvas.dataset.technicalReview === 'on' ? 'off' : 'on';
          } else if (kind === 'preset') preset = id;
        },
      };
    },
  };
  class FakeMessageChannel {
    constructor() {
      this.port1 = { onmessage: null, close() {} };
      this.port2 = { postMessage: () => queueMicrotask(() => this.port1.onmessage?.()) };
    }
  }
  const qaWindow = {};
  assert.equal(runInNewContext(source, {
    window: qaWindow,
    document: doc,
    performance: { now: () => (now += 500) },
    MessageChannel: FakeMessageChannel,
    CustomEvent: class { constructor(type, options) { this.type = type; this.detail = options?.detail; } },
    Date,
  }), 'started');
  // All fake delays run in microtasks; setImmediate observes the completed async run.
  await new Promise((resolve) => setImmediate(resolve));
  return qaWindow.__ylisTransitionQa;
}

test('complete transition matrix passes with a stable camera and path-independent meshes', async () => {
  const state = await simulateTransitionQa();
  assert.equal(state.done, true);
  assert.equal(state.report?.aborted, undefined);
  assert.equal(state.report?.sha, 'test-source');
  assert.equal(state.report?.scene, '985');
  assert.equal(state.report?.steps, 160);
  assert.equal(state.report?.failures, 0);
  assert.equal(state.failures.length, 0);
  assert.equal(Object.keys(state.report.states).length, 10);
});

test('moving the camera on a preset change is reported as a C regression', async () => {
  const state = await simulateTransitionQa({ movingCamera: true });
  assert.equal(state.done, true);
  assert.equal(state.report?.aborted, undefined);
  assert.ok(state.failures.some((failure) => failure.rule === 'C'));
  assert.equal(state.failures.some((failure) => failure.rule === 'ERROR'), false);
});

test('both Talotekniikka clicks report camera movement even if the second restores the original pose', async () => {
  const state = await simulateTransitionQa({ technicalMovesCamera: true });
  assert.equal(state.report?.aborted, undefined);
  const failures = state.failures.filter(({ rule, toggle }) => rule === 'C' && toggle === 'Talotekniikka');
  assert.equal(failures.length, 20);
  assert.equal(failures.filter(({ technicalState }) => technicalState === 'on').length, 10);
  assert.equal(failures.filter(({ technicalState }) => technicalState === 'off').length, 10);
});

for (const [label, mode, pattern] of [
  ['hidden document', { hidden: true }, /visible tab/],
  ['missing camera readout', { missingCamera: true }, /CAM\/TARGET/],
  ['camera never settles', { unstableCamera: true }, /did not settle within 8 seconds/],
]) {
  test(label + ' aborts with a final fail-closed report', async () => {
    const state = await simulateTransitionQa(mode);
    assert.equal(state.done, true);
    assert.equal(state.report?.aborted, true);
    assert.equal(state.report?.failures, 1);
    assert.equal(state.failures[0].rule, 'ERROR');
    assert.match(state.report.errors[0], pattern);
    assert.equal(state.report?.sha, 'test-source');
    assert.equal(state.report?.scene, '985');
  });
}


test('ignored Talotekniikka click aborts rather than silently testing off twice', async () => {
  const state = await simulateTransitionQa({ inertTechnical: true });
  assert.equal(state.done, true);
  assert.equal(state.report?.aborted, true);
  assert.equal(state.failures.at(-1)?.rule, 'ERROR');
  assert.match(state.report.errors.at(-1), /Talotekniikka toggle failed to reach on/);
  assert.ok(state.steps > 0, 'off matrix ran before on toggle was rejected');
});

test('missing Talotekniikka state fails closed before matrix acceptance', async () => {
  const state = await simulateTransitionQa({ missingTechnicalState: true });
  assert.equal(state.done, true);
  assert.equal(state.report?.aborted, true);
  assert.equal(state.report?.steps, 0);
  assert.match(state.report.errors.at(-1), /Talotekniikka state unavailable/);
});
