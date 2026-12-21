import assert from 'node:assert/strict';
import test from 'node:test';
import {
  C80_R188D_SOURCE, C80_R188P_SOURCE, C80_R188R_SOURCE, C80_R31_9E0B_SOURCE,
  isPlainReviewQuery, supportsBackgroundEdges,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';

test('Only a plain owner review link counts as a plain review query', () => {
  assert.equal(isPlainReviewQuery('?review=c80-r188r-x-review'), true);
  assert.equal(isPlainReviewQuery('?review=c80-r188r-x-review&viewerPerf=1'), true);
  assert.equal(isPlainReviewQuery(''), false);
  assert.equal(isPlainReviewQuery('?viewerPerf=1'), false);
  assert.equal(isPlainReviewQuery('?review='), false);
  assert.equal(isPlainReviewQuery('?review=a&review=b'), false);
  assert.equal(isPlainReviewQuery('?review=a&c008Depth=1'), false);
  assert.equal(isPlainReviewQuery('?review=a&hi20=1'), false);
  assert.equal(isPlainReviewQuery('?c80=1'), false);
});

test('Background edges and idle skip stay limited to the verified R188d lineage', () => {
  assert.equal(supportsBackgroundEdges(C80_R188D_SOURCE.glbSha256), true);
  assert.equal(supportsBackgroundEdges(C80_R188P_SOURCE.glbSha256), true);
  assert.equal(supportsBackgroundEdges(C80_R188R_SOURCE.glbSha256), true);
  assert.equal(supportsBackgroundEdges(C80_R31_9E0B_SOURCE.glbSha256), false);
  assert.equal(supportsBackgroundEdges('0'.repeat(64)), false);
  assert.equal(supportsBackgroundEdges(null), false);
});
