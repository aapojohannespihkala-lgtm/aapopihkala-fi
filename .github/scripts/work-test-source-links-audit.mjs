// Read-only, non-gating provenance audit for specific WORK_TEST GLB nodes.
// This does not rebind output SHA, certify CURRENT/as-built, or modify a model.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export function parseGlbJson(bytes) {
  if (!Buffer.isBuffer(bytes) || bytes.length < 20 ||
      bytes.toString('ascii', 0, 4) !== 'glTF' || bytes.readUInt32LE(4) !== 2 ||
      bytes.readUInt32LE(8) !== bytes.length) {
    throw new Error('Invalid GLB header/length');
  }
  const size = bytes.readUInt32LE(12);
  if (bytes.toString('ascii', 16, 20) !== 'JSON' || size === 0 || 20 + size > bytes.length) {
    throw new Error('Invalid GLB JSON chunk');
  }
  return JSON.parse(bytes.toString('utf8', 20, 20 + size));
}

export function auditWorkTestSourceLinks(gltf, { nodeIndices, requiredDonorDriveIds = [] } = {}) {
  if (!Array.isArray(nodeIndices) || nodeIndices.length === 0 ||
      nodeIndices.some((n) => !Number.isInteger(n) || n < 0) ||
      new Set(nodeIndices).size !== nodeIndices.length ||
      !Array.isArray(requiredDonorDriveIds) ||
      requiredDonorDriveIds.some((id) => typeof id !== 'string' || !id.trim())) {
    throw new TypeError('Explicit unique node indices and valid donor Drive IDs required');
  }
  const issues = [];
  const nodes = gltf?.nodes;
  const extras = gltf?.asset?.extras;
  if (!Array.isArray(nodes) || extras?.current !== false || extras?.asBuilt !== false) {
    return { status: 'HOLD', checkedNodes: 0, r2Verified: false,
      issues: [{ code: 'WORK_TEST_SCOPE_UNPROVEN' }] };
  }
  for (const index of nodeIndices) {
    const node = nodes[index];
    if (!node) {
      issues.push({ node: index, code: 'NODE_NOT_FOUND' });
      continue;
    }
    const info = node.extras ?? {};
    const links = info.sourceLinks;
    if (!Array.isArray(links) || links.length === 0) {
      issues.push({ node: index, code: 'SOURCE_LINKS_MISSING' });
      continue;
    }
    const donorIds = new Set();
    for (const [linkIndex, link] of links.entries()) {
      if (typeof link === 'string') {
        issues.push({ node: index, link: linkIndex, code: 'STRING_LINK_HAS_NO_ROLE' });
        continue;
      }
      const hasDriveId = link && Object.hasOwn(link, 'driveId');
      const hasDocId = link && Object.hasOwn(link, 'docId');
      if (!link || typeof link !== 'object' || Array.isArray(link) ||
          hasDriveId === hasDocId ||
          (hasDriveId && (typeof link.driveId !== 'string' || !link.driveId.trim())) ||
          (hasDocId && (typeof link.docId !== 'string' || !link.docId.trim()))) {
        issues.push({ node: index, link: linkIndex, code: 'LINK_ID_TYPE_INVALID' });
        continue;
      }
      if (typeof link.role !== 'string' || !link.role.trim()) {
        issues.push({ node: index, link: linkIndex, code: 'LINK_ROLE_MISSING' });
      }
      if (typeof link.driveId === 'string' && link.driveId.trim()) donorIds.add(link.driveId);
    }
    for (const requiredId of requiredDonorDriveIds) {
      if (!donorIds.has(requiredId)) issues.push({ node: index, code: 'DIRECT_DONOR_MISSING', driveId: requiredId });
    }
    if (info.sourceLinksBoundForNewSHA === false ||
        String(info.R2 ?? '').includes('REBIND_REQUIRED')) {
      issues.push({ node: index, code: 'R2_OUTPUT_REBIND_PENDING' });
    }
  }
  return { status: issues.length ? 'HOLD' : 'LINKS_OK_ONLY',
    checkedNodes: nodeIndices.length, r2Verified: false, issues };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const [path, nodeCsv, ...requiredDonorDriveIds] = process.argv.slice(2);
    if (!path || !/^\d+(,\d+)*$/.test(nodeCsv ?? '')) {
      throw new Error('Usage: node work-test-source-links-audit.mjs model.glb nodeIndex[,nodeIndex...] [requiredDonorDriveId...]');
    }
    const result = auditWorkTestSourceLinks(parseGlbJson(readFileSync(path)), {
      nodeIndices: nodeCsv.split(',').map(Number), requiredDonorDriveIds,
    });
    console.log(JSON.stringify(result, null, 2));
    // HOLD is intentionally non-gating. CI/publisher policy is unchanged.
  } catch (error) {
    console.error(String(error.message ?? error));
    process.exitCode = 2;
  }
}
