/**
 * R37 RK12.2/RK12.3 model-level association check.
 *
 * This is a fail-closed semantic check of trusted externally extracted
 * metadata, NOT a parser of the original GLB or an electrical connectivity
 * test. Correct IDs, scene membership, or route geometry do not prove
 * conductors, protection, installation, current conditions or as-built state.
 */
export const R37_RK12_LEAF_EXPECTATIONS = Object.freeze([
  Object.freeze({ circuit: '12.2', expectedLeafNode: 11887, expectedPoint: '2F-CP-08' }),
  Object.freeze({ circuit: '12.3', expectedLeafNode: 11883, expectedPoint: '2F-CP-07' }),
]);

const R36_ZIP_SHA = 'd271bc46ce5b3a98e40fb08a2cc69952de0109b1472c94140315b6c2769580d3';
const R37_GLB_SHA = '09668bb5c8f2e514b3440b02d2995ecd13583e500447253822457f721bc80c49';
const AGGREGATE_NODE = 11858;

/**
 * Input assignments are source-association metadata, e.g.
 * [{circuit:'12.2', sourceNode:11858}]. routes are model route metadata,
 * e.g. [{circuit:'12.2', segmentId:14251}].
 * Digest strings are identity claims only; verify bytes externally before use.
 */
export function assessR37RK12LeafAssociations({
  r36ZipSha256, r37GlbSha256, assignments, routes,
} = {}) {
  const identityClaimMatches = r36ZipSha256 === R36_ZIP_SHA && r37GlbSha256 === R37_GLB_SHA;
  const present = Array.isArray(assignments) && Array.isArray(routes);
  const entries = R37_RK12_LEAF_EXPECTATIONS.map(({ circuit, expectedLeafNode, expectedPoint }) => {
    const a = present ? assignments.filter(x => x?.circuit === circuit) : [];
    const rs = present ? routes.filter(x => x?.circuit === circuit) : [];
    const sourceNode = a.length === 1 ? a[0]?.sourceNode : null;
    let status = 'SOURCE_EXPORT_HOLD';
    if (!identityClaimMatches) status = 'SOURCE_IDENTITY_HOLD';
    else if (present) {
      if (a.length !== 1) status = 'AMBIGUOUS_OR_MISSING_ASSIGNMENT_HOLD';
      else if (!rs.length || rs.some(x => !Number.isSafeInteger(x?.segmentId))) status = 'MODEL_ROUTE_HOLD';
      else if (sourceNode === AGGREGATE_NODE) status = 'AGGREGATE_NODE_NOT_LEAF_HOLD';
      else if (sourceNode !== expectedLeafNode) status = 'LEAF_NODE_MISMATCH_HOLD';
      else status = 'LEAF_MODEL_ASSOCIATION_ONLY';
    }
    return { circuit, expectedPoint, expectedLeafNode, sourceNode,
      routeSegments: rs.length, status, physicalConnectionVerified: false };
  });
  return {
    source: 'R36_R37_METADATA_VALIDATION_ONLY',
    identityClaimMatches, digestBytesVerifiedByThisHelper: false,
    entries, modelLeafAssociationsComplete: entries.every(x => x.status === 'LEAF_MODEL_ASSOCIATION_ONLY'),
    electricalConnectivityVerified: false, physicalHostVerified: false,
    authenticatedWebGLVerified: false, humanReview: 'NOT_RUN',
    currentVerified: false, asBuiltVerified: false, publishAllowed: false,
  };
}
