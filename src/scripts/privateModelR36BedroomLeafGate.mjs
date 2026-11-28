// R36 SOURCE-only regression. Model endpoints and glTF nodes came from the
// SHA-pinned original ZIP; no physical circuit, host, or CURRENT claim follows.
export const R36_BEDROOM_LEAF_SOURCE = Object.freeze({
  zipSha256: 'd271bc46ce5b3a98e40fb08a2cc69952de0109b1472c94140315b6c2769580d3',
  glbSha256: '71bb9b73a96a2fee0003f3e54e845024d25cfdf0d69371e79be06aadf223b264',
  aggregateNode: 11858,
  expected: Object.freeze([
    Object.freeze({ circuit: '12.2', leaf: 11887, featureKey: '2F-CP-08' }),
    Object.freeze({ circuit: '12.3', leaf: 11883, featureKey: '2F-CP-07' }),
  ]),
});

// Pure source QA. Returns HOLD in every branch, including a future leaf-link fix.
export function auditR36BedroomLeafLinks({ zipSha256, glbSha256, devices, nodes } = {}) {
  const expected = R36_BEDROOM_LEAF_SOURCE;
  const hold = status => ({ status, currentVerified: false, physicalCircuitVerified: false });
  if (zipSha256 !== expected.zipSha256 || glbSha256 !== expected.glbSha256 ||
      !Array.isArray(devices) || !nodes || typeof nodes !== 'object') {
    return hold('SOURCE_IDENTITY_OR_EXPORT_HOLD');
  }
  const root = nodes[expected.aggregateNode];
  if (root?.extras?.noCircuitsModeled !== true || !Array.isArray(root?.children)) {
    return hold('AGGREGATE_ROOT_SEMANTIC_HOLD');
  }
  const results = [];
  for (const e of expected.expected) {
    const matches = devices.filter(d => d.circuit === e.circuit && d.label?.includes('kattopistorasia'));
    const endpoint = matches[0];
    const leaf = nodes[e.leaf];
    if (matches.length !== 1 || !root.children.includes(e.leaf) ||
        leaf?.extras?.featureKey !== e.featureKey ||
        leaf.extras?.electricalConnection !== 'NOT_TRACED' ||
        leaf.extras?.asBuilt !== false || leaf.extras?.current !== false ||
        ![expected.aggregateNode, e.leaf].includes(endpoint?.deviceNode)) {
      return hold('SOURCE_NODE_PARITY_HOLD');
    }
    results.push({ circuit: e.circuit, modelNode: endpoint.deviceNode, leafNode: e.leaf,
      status: endpoint.deviceNode === e.leaf ? 'LEAF_CANDIDATE_PHYSICAL_HOLD'
        : 'AGGREGATE_LINK_HOLD' });
  }
  return { status: results.every(r => r.status === 'LEAF_CANDIDATE_PHYSICAL_HOLD')
    ? 'LEAF_CANDIDATES_PHYSICAL_HOLD' : 'AGGREGATE_LINK_HOLD',
  results, currentVerified: false, physicalCircuitVerified: false };
}
