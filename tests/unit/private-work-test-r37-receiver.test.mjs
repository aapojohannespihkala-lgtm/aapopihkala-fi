import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

const candidateId = 'c80-r37-09668bb5-d-2f-sc913-sc916-work-test';
const driveFileId = '1tPygdH07iKrE3O_XnTkxdyoHXafNxoTx';
const sha256 = '09668bb5c8f2e514b3440b02d2995ecd13583e500447253822457f721bc80c49';
const registry = JSON.parse(readFileSync(new URL('../../.github/work-test-candidates.json', import.meta.url), 'utf8'));
const worker = readFileSync(new URL('../../worker/privateWorkTest.ts', import.meta.url), 'utf8');

test('R37 original ZIP is exactly allowlisted once', () => {
  assert.equal(registry.version, 1);
  assert.deepEqual(registry.candidates[candidateId], { driveFileId });
  assert.equal(Object.keys(registry.candidates).filter(id => id === candidateId).length, 1);
  assert.deepEqual(registry.candidates['c80-r36-71bb9b73-d-2f-sc909-sc912-work-test'],
    { driveFileId: '18N66BvyEAGATYSrLYGhDBK-lKRjnyWdq' });
});

test('R37 Worker intake is SHA-pinned and remains hidden pending R2/WebGL/HUMAN_REVIEW', () => {
  const declaration = worker.match(/const C80_R37_0966_WORK_TEST_CANDIDATE = \{([\s\S]*?)\} as const satisfies PrivateWorkTestCandidate;/);
  assert.ok(declaration, 'R37 candidate declaration missing');
  const block = declaration[1];
  assert.match(block, /viewerReady:\s*false/);
  assert.ok(block.includes(`id: '${candidateId}'`));
  assert.ok(block.includes(`expectedSha256: '${sha256}'`));
  assert.match(block, /expectedSize:\s*72_225_012/);
  assert.ok(block.includes(`objectKey: 'work-test/${candidateId}.glb'`));
  const runtime = worker.split('const PRIVATE_WORK_TEST_RUNTIME_CANDIDATES = [')[1]?.split('] as const')[0]
    ?? worker.split('const PRIVATE_WORK_TEST_RUNTIME_CANDIDATES = [')[1]?.split('];')[0];
  assert.ok(runtime, 'runtime list missing');
  assert.equal(runtime.split('C80_R37_0966_WORK_TEST_CANDIDATE').length - 1, 1);
});

test('R37 does not replace the published R36 candidate', () => {
  assert.match(worker, /const C80_R36_71BB_WORK_TEST_CANDIDATE = \{/);
  assert.match(worker, /expectedSha256: '71bb9b73a96a2fee0003f3e54e845024d25cfdf0d69371e79be06aadf223b264'/);
});
