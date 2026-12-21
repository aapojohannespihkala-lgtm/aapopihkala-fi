import assert from 'node:assert/strict';
import test from 'node:test';
import { c80SuccessorCowAliasOf } from '../../src/scripts/privateModelC80437SuccessorLayerInheritance.mjs';
import { C80_R188D_SOURCE, C80_R188P_SOURCE, C80_R188R_SOURCE } from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';

test('COW alias lookups resolve each inherited table once (viewer load time)', () => {
  for (const sha of [C80_R188D_SOURCE.glbSha256, C80_R188P_SOURCE.glbSha256, C80_R188R_SOURCE.glbSha256]) {
    c80SuccessorCowAliasOf(sha, 0);
    const started = performance.now();
    for (let node = 0; node < 21000; node++) c80SuccessorCowAliasOf(sha, node);
    assert.ok(performance.now() - started < 500, 'alias lookups stay fast');
  }
});

test('Repeated alias lookups return the same receipt values', () => {
  const sha = C80_R188R_SOURCE.glbSha256;
  for (let node = 0; node < 21000; node += 7)
    assert.deepEqual(c80SuccessorCowAliasOf(sha, node), c80SuccessorCowAliasOf(sha, node));
});
