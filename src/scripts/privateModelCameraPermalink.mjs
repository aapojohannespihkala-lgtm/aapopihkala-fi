// T74: Camera-only permalink, never a model-source or authorization route.
// The fragment is client-side. It contains a camera pose and source hash, not a token.
const SHA256 = /^[0-9a-f]{64}$/i;
const COORD_LIMIT = 10000;
const scalar = (n, min, max) => typeof n === 'number' && Number.isFinite(n) && n >= min && n <= max;
const vec = (v, limit = COORD_LIMIT) =>
  Array.isArray(v) && v.length === 3 && v.every(n => scalar(n, -limit, limit));
const valid = (pose) => {
  if (!pose || !SHA256.test(pose.sha256 ?? '') || !['persp', 'iso'].includes(pose.kind)) return false;
  if (!vec(pose.target) || !vec(pose.offset, 1)) return false;
  const norm = Math.hypot(...pose.offset);
  if (!(norm >= .98 && norm <= 1.02)) return false;
  if (!scalar(pose.halfHeight, .05, COORD_LIMIT)) return false;
  if (!scalar(pose.distance, 0, COORD_LIMIT)) return false;
  return pose.kind !== 'iso' || pose.distance >= .05;
};
const packVec = (values) => values.map(v => v.toFixed(5)).join(',');
const parseVec = (text) => {
  const values = text.split(',');
  if (values.length !== 3 || values.some(v => !/^-?\d+(?:\.\d{1,5})?$/.test(v))) return null;
  return values.map(Number);
};
const parseScalar = (text) => /^-?\d+(?:\.\d{1,5})?$/.test(text) ? Number(text) : NaN;

export const encodeCameraViewFragment = (pose) => {
  if (!valid(pose)) return null;
  const fields = ['v1', pose.sha256.toLowerCase(), pose.kind,
    packVec(pose.target), packVec(pose.offset),
    pose.halfHeight.toFixed(5), pose.distance.toFixed(5)];
  return '#cam=' + encodeURIComponent(fields.join('|'));
};

export const decodeCameraViewFragment = (hash) => {
  if (typeof hash !== 'string' || hash.length > 450 || !hash.startsWith('#cam=')) return null;
  let fields;
  try {
    const params = new URLSearchParams(hash.slice(1));
    if ([...params.keys()].length !== 1 || !params.has('cam')) return null;
    fields = params.get('cam')?.split('|');
  } catch { return null; }
  if (!fields || fields.length !== 7 || fields[0] !== 'v1') return null;
  const target = parseVec(fields[3]);
  const offset = parseVec(fields[4]);
  const pose = {sha256:fields[1], kind:fields[2], target, offset,
    halfHeight:parseScalar(fields[5]), distance:parseScalar(fields[6])};
  return valid(pose) ? pose : null;
};

export const makeCameraViewLink = (href, pose) => {
  const fragment = encodeCameraViewFragment(pose);
  if (!fragment) return null;
  try {
    const url = new URL(href);
    if (!(url.protocol === 'https:' ||
      (url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname)))) return null;
    // Do not mix camera links with signed imports, review routes, or query credentials.
    if (url.search || (url.hash && !url.hash.startsWith('#cam='))) return null;
    url.hash = fragment;
    return url.toString();
  } catch { return null; }
};


/**
 * A camera bookmark is valid only for the already-authenticated pinned WORK_TEST
 * source and a currently mounted member of its four-view family. The dropdown
 * is not a source identity: it can still name R187 after CURRENT was loaded.
 * No URL payload may select a model, scene or access scope.
 */
export const cameraLinkSourceMatches = ({
  sourceKind, candidateId, selectedCandidateId, expectedCandidateId,
  loadedSha256, expectedSha256, activeView,
} = {}) => sourceKind === 'work-test' &&
  typeof expectedCandidateId === 'string' && expectedCandidateId.length > 0 &&
  candidateId === expectedCandidateId && selectedCandidateId === expectedCandidateId &&
  typeof expectedSha256 === 'string' && SHA256.test(expectedSha256) &&
  loadedSha256 === expectedSha256 &&
  ['dNormal', 'dService', 'upperNormal', 'upperService'].includes(activeView);
