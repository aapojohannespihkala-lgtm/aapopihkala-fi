// T74: Camera-only permalink, never a model-source or authorization route.
// The fragment is client-side. It contains a camera pose and source hash, not a token.
const SHA256 = /^[0-9a-f]{64}$/i;
// glTF scene indices for the four immutable R187 WORK_TEST views, not __scene labels.
const CAMERA_VIEW_SCENES = Object.freeze({
  dNormal: 1422, dService: 1423, upperNormal: 1424, upperService: 1425,
});
export const cameraSceneIndexForView = (view) =>
  typeof view === 'string' && Object.hasOwn(CAMERA_VIEW_SCENES, view)
    ? CAMERA_VIEW_SCENES[view] : null;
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
  // v1 bookmarks remain camera-only. New viewer bookmarks are v2, bound to
  // an exact immutable R187 scene + role; a partial/forged v2 cannot fall back.
  const scoped = Object.hasOwn(pose, 'view') || Object.hasOwn(pose, 'sceneIndex');
  if (scoped && (cameraSceneIndexForView(pose.view) === null ||
      pose.sceneIndex !== cameraSceneIndexForView(pose.view))) return null;
  const fields = [scoped ? 'v2' : 'v1', pose.sha256.toLowerCase(), pose.kind,
    ...(scoped ? [pose.view, String(pose.sceneIndex)] : []),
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
  const v2 = fields?.[0] === 'v2';
  if (!fields || !(v2 ? fields.length === 9 :
      fields.length === 7 && fields[0] === 'v1')) return null;
  const start = v2 ? 5 : 3;
  const target = parseVec(fields[start]);
  const offset = parseVec(fields[start + 1]);
  const pose = {sha256:fields[1], kind:fields[2], target, offset,
    halfHeight:parseScalar(fields[start + 2]), distance:parseScalar(fields[start + 3])};
  if (v2) {
    if (!/^(1422|1423|1424|1425)$/.test(fields[4]) ||
        cameraSceneIndexForView(fields[3]) !== Number(fields[4])) return null;
    pose.view = fields[3];
    pose.sceneIndex = Number(fields[4]);
  }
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
