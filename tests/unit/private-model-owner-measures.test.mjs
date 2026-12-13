import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {DESKTOP_START_CANDIDATE_ID} from '../../src/scripts/privateModelDesktopToolbar.mjs';

// Owner field measures (SAVO600, kitchen, sauna, LEDs, doors, terrace) must hold in the DEFAULT model.
// The fixture is measured from the published GLB with tools/owner-measures/owner_measures.py.
// Background: the owner-measured SAVO600 hood fix (MJ86, 11.11.2026) lived only in an opt-in branch and was
// missing from the main chain until R173 (722.54 mm instead of 600 mm). This test stops such silent regressions.
const fixture = JSON.parse(readFileSync(new URL('../fixtures/private-model-owner-measures.json', import.meta.url), 'utf8'));
const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');

function candidateSha(id) {
  const at = worker.indexOf(`id: '${id}'`);
  assert.ok(at > 0, `candidate ${id} is declared in the Worker`);
  const block = worker.slice(at, worker.indexOf('} as const', at));
  return block.match(/expectedSha256: '([0-9a-f]{64})'/)?.[1];
}

test('owner measures were taken from the current default model', () => {
  assert.equal(fixture.candidateId, DESKTOP_START_CANDIDATE_ID,
    'default changed: rerun tools/owner-measures/owner_measures.py on the new GLB and update the fixture');
  assert.equal(fixture.glbSha256, candidateSha(DESKTOP_START_CANDIDATE_ID));
});

test('every owner measure holds in all four views of the default model', () => {
  assert.equal(Object.keys(fixture.views).length, 4);
  for (const [scene, values] of Object.entries(fixture.views)) {
    const floor = fixture.viewFloors[scene];
    for (const item of fixture.register) {
      if (item.floors === 'BOTH' && floor !== 'BOTH') continue;
      const value = values[item.id];
      assert.equal(typeof value, 'number', `${item.id} missing in scene ${scene}`);
      assert.ok(Math.abs(value - item.owner) <= item.tolMm,
        `${item.id} = ${value} mm, owner ${item.owner} mm (±${item.tolMm}) in scene ${scene}: ${item.source}`);
    }
  }
});

test('the register keeps the SAVO600 hood measure', () => {
  const savo = fixture.register.find(item => item.id === 'SAVO600_LOWER_SHELL_TO_GLASS');
  assert.equal(savo?.owner, 600);
});
