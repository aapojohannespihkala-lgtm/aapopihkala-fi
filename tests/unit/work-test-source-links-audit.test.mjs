import test from 'node:test';
import assert from 'node:assert/strict';
import { auditWorkTestSourceLinks, parseGlbJson } from '../../.github/scripts/work-test-source-links-audit.mjs';

const H70 = '1Xrj2ZF5BRxuOW21k15CF2x6mz1Bb3h8e';
const work = (nodes) => ({ asset: { extras: { current: false, asBuilt: false } }, nodes });
const leaf = (sourceLinks, other = {}) => ({ extras: { sourceLinks, ...other } });

test('R54-style typed direct links are valid as links only, never R2 proof', () => {
  const data = work([leaf([{ driveId: H70, role: 'SOURCE_ONLY donor' }, { docId: '1985-archive', role: 'HIST color' }])]);
  assert.deepEqual(auditWorkTestSourceLinks(data, { nodeIndices: [0], requiredDonorDriveIds: [H70] }), {
    status: 'LINKS_OK_ONLY', checkedNodes: 1, r2Verified: false, issues: [],
  });
});

test('R55 H79 six SOUTH leaves: string schema, absent H70 donor, pending R2 all remain HOLD', () => {
  const six = Array.from({ length: 6 }, () => leaf([
    'DRIVE:13u-9o...','DRIVE:1bs4Ou...','DOC:1u8jh...',
  ], { sourceLinksBoundForNewSHA: false, R2: 'REBIND_REQUIRED_NOT_RUN' }));
  const report = auditWorkTestSourceLinks(work(six), { nodeIndices: [0,1,2,3,4,5], requiredDonorDriveIds: [H70] });
  assert.equal(report.status, 'HOLD');
  assert.equal(report.checkedNodes, 6);
  assert.equal(report.r2Verified, false);
  assert.equal(report.issues.filter((x) => x.code === 'STRING_LINK_HAS_NO_ROLE').length, 18);
  assert.equal(report.issues.filter((x) => x.code === 'DIRECT_DONOR_MISSING').length, 6);
  assert.equal(report.issues.filter((x) => x.code === 'R2_OUTPUT_REBIND_PENDING').length, 6);
});

test('missing, malformed and untyped links fail explicitly', () => {
  const data = work([{}, leaf([{}]), leaf([{ driveId: H70 }]), leaf([{ driveId: H70, docId: 'x', role: 'both' }])]);
  const report = auditWorkTestSourceLinks(data, { nodeIndices: [0,1,2,3,99] });
  assert.equal(report.status, 'HOLD');
  for (const code of ['SOURCE_LINKS_MISSING','LINK_ID_TYPE_INVALID','LINK_ROLE_MISSING','NODE_NOT_FOUND']) {
    assert.ok(report.issues.some((x) => x.code === code), code);
  }
});

test('cannot promote unproven current/asBuilt/scope to WORK_TEST', () => {
  assert.equal(auditWorkTestSourceLinks({ nodes: [{}], asset: { extras: { current: true, asBuilt: false } } }, { nodeIndices: [0] }).status, 'HOLD');
  assert.equal(auditWorkTestSourceLinks({ nodes: [{}], asset: { extras: { current: false, asBuilt: true } } }, { nodeIndices: [0] }).status, 'HOLD');
  assert.throws(() => auditWorkTestSourceLinks(work([]), { nodeIndices: [0,0] }), TypeError);
});

test('empty or whitespace-only driveId/docId cannot pass LINKS_OK_ONLY', () => {
  const data = work([
    leaf([{ driveId: '', role: 'source' }]),
    leaf([{ driveId: '  ', role: 'source' }]),
    leaf([{ docId: '', role: 'historical source' }]),
    leaf([{ docId: '\t', role: 'historical source' }]),
  ]);
  const report = auditWorkTestSourceLinks(data, { nodeIndices: [0, 1, 2, 3] });
  assert.equal(report.status, 'HOLD');
  assert.equal(report.checkedNodes, 4);
  assert.equal(report.r2Verified, false);
  assert.equal(report.issues.filter((issue) => issue.code === 'LINK_ID_TYPE_INVALID').length, 4);
});

test('mixed ID keys with invalid secondary types fail closed', () => {
  const data = work([
    leaf([{ driveId: H70, docId: 123, role: 'source' }]),
    leaf([{ driveId: H70, docId: null, role: 'source' }]),
    leaf([{ driveId: H70, docId: false, role: 'source' }]),
    leaf([{ docId: 'original-doc', driveId: 7, role: 'source' }]),
    leaf([{ driveId: H70, role: 'direct donor' }]),
  ]);
  const report = auditWorkTestSourceLinks(data, { nodeIndices: [0,1,2,3,4] });
  assert.equal(report.status, 'HOLD');
  assert.equal(report.r2Verified, false);
  assert.deepEqual(report.issues.map((issue) => issue.code), Array(4).fill('LINK_ID_TYPE_INVALID'));
  assert.deepEqual(auditWorkTestSourceLinks(data, { nodeIndices: [4], requiredDonorDriveIds: [H70] }), {
    status: 'LINKS_OK_ONLY', checkedNodes: 1, r2Verified: false, issues: [],
  });
});

test('GLB parser checks original header, JSON chunk and declared length', () => {
  const json = Buffer.from(JSON.stringify(work([])));
  const padded = Buffer.concat([json, Buffer.alloc((4-json.length%4)%4, 0x20)]);
  const glb = Buffer.alloc(20 + padded.length);
  glb.write('glTF', 0, 'ascii'); glb.writeUInt32LE(2, 4); glb.writeUInt32LE(glb.length, 8);
  glb.writeUInt32LE(padded.length, 12); glb.write('JSON', 16, 'ascii'); padded.copy(glb, 20);
  assert.equal(parseGlbJson(glb).asset.extras.current, false);
  assert.throws(() => parseGlbJson(glb.subarray(0, -1)), /header/);
  const wrong = Buffer.from(glb); wrong.write('BIN\0', 16, 'ascii');
  assert.throws(() => parseGlbJson(wrong), /JSON chunk/);
});
