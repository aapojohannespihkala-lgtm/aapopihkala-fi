// Validation-only helper for a known R36 source-coverage gap.
// Panel labels establish a historical/source circuit, NOT a physical device,
// verified cable route, current wiring, or approval to publish a GLB.
export const R36_RK92_PANEL_CIRCUIT = Object.freeze({
  circuit: '9.2',
  label: 'KTR',
  sourceRole: '2026_PANEL_PHOTO_LABEL_ONLY',
});

const circuitKey = item => {
  if (typeof item === 'string') return item.trim();
  if (!item || typeof item !== 'object') return '';
  const v = item.circuit ?? item.circuitId ?? item.groupId ?? item.group;
  return typeof v === 'string' ? v.trim() : '';
};

export function assessR36SourceCircuitCoverage({
  expectedCircuit = R36_RK92_PANEL_CIRCUIT,
  panelSourceVerified = false,
  groups,
  devices,
  routes,
} = {}) {
  const circuit = circuitKey(expectedCircuit);
  const validArrays = [groups, devices, routes].every(Array.isArray);
  // Fail closed when a source or a machine-readable export is unavailable.
  if (!panelSourceVerified || !circuit || !validArrays) {
    return { circuit, status: 'SOURCE_OR_EXPORT_HOLD', groupCount: null,
      deviceCount: null, routeCount: null, currentVerified: false };
  }
  const count = xs => xs.filter(x => circuitKey(x) === circuit).length;
  const groupCount = count(groups);
  const deviceCount = count(devices);
  const routeCount = count(routes);
  const status = !groupCount ? 'SOURCE_COVERAGE_GAP'
    : !deviceCount ? 'DEVICE_BINDING_HOLD'
      : !routeCount ? 'ROUTE_BINDING_HOLD' : 'PHYSICAL_HOST_HOLD';
  // This helper deliberately does not accept a flag to override the HOLD.
  // CURRENT/as-built requires separate source and human review processes.
  return { circuit, status, groupCount, deviceCount, routeCount,
    currentVerified: false };
}
