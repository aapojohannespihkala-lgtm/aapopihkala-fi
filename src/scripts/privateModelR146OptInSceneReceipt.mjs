/**
 * R146 opt-in receipt, derived from the native R146 GLB (11 Dec 2026).
 * Source-only: NEVER an allowlist entry, a Worker candidate, or publish approval.
 * The caller must authenticate the complete GLB bytes before passing loadedSha.
 */
export const R146_OPTIN_GLB_SHA256 = '733bb4968eacab826bc2df8187ba13d680a6d5ad372fca823bc611b9666d0cbf';
export const R146_R141_PARENT_SHA256 = '26bf01caa4c2315c102660a9f341590cafc9dce3306b8cf900aaf3625ba8d998';
export const R146_R141_ZIP_ID = '1QG25DjV8Nog2JfA_MwcSK_Cg6nC78RUk';
export const R146_SOURCE_ZIP_ID = '1mKpYn6AEn6EYOws-jfQdAl_vmyZ6vv2H';

const SOURCE_SCENES = Object.freeze({
  1299: Object.freeze({name: 'Ylisrinne_R146_D2F_NORTH_K5_UPPER_UNVERIFIED_OFF_BOTH_WORK_TEST_HOST_HOLD__scene14601', floor: 'BOTH', count: 666, fnv: '17b784ae', oldIndex: 1297, oldFnv: '1ea3d327'}),
  1300: Object.freeze({name: 'Ylisrinne_R146_D2F_NORTH_K5_UPPER_UNVERIFIED_OFF_2F_WORK_TEST_HOST_HOLD__scene14602', floor: '2F', count: 213, fnv: 'ed5bb009', oldIndex: 1298, oldFnv: 'ed5bb009'}),
});
const fnv32 = values => {
  let hash = 0x811c9dc5;
  for (const char of JSON.stringify(values)) hash = Math.imul(hash ^ char.charCodeAt(0), 0x01000193) >>> 0;
  return hash.toString(16).padStart(8, '0');
};
const same = (left, right) => JSON.stringify(left) === JSON.stringify(right);

/**
 * Returns a source-only receipt after the outer SHA gate and native root checks.
 * R146 removes only n13862 from the cloned roof root of its BOTH scene.
 * R141, K17 and the R146 2F scene are kept, but the physical roof host is UNKNOWN.
 */
export function r146OptInSceneReceipt(json, loadedSha, expectedSha, sceneIndex) {
  if (loadedSha !== R146_OPTIN_GLB_SHA256 || expectedSha !== R146_OPTIN_GLB_SHA256) return null;
  const spec = SOURCE_SCENES[sceneIndex];
  if (!spec || json?.scenes?.length !== 1301 || json?.nodes?.length !== 16436 ||
      json?.meshes?.length !== 6507 || json?.accessors?.length !== 14140) return null;
  const scene = json.scenes[sceneIndex], parent = json.scenes[spec.oldIndex], extras = scene?.extras;
  if (scene?.name !== spec.name || !Array.isArray(scene.nodes) || scene.nodes.length !== spec.count ||
      fnv32(scene.nodes) !== spec.fnv || !Array.isArray(parent?.nodes) ||
      fnv32(parent.nodes) !== spec.oldFnv) return null;
  if (extras?.r146 !== true || extras?.sourceScene !== spec.oldIndex ||
      extras?.sourceZipDriveId !== R146_R141_ZIP_ID || extras?.roofHost !== 'SOURCE_HOLD' ||
      extras?.upperRoofHost !== 'UNTOUCHED_UNMAPPED' || extras?.CURRENT !== false ||
      extras?.HUMAN_REVIEW !== 'NOT_RUN' || extras?.upperShaft !== 'UNMODELED_SOURCE_HOLD' ||
      extras?.northX !== 'TRIAL_UNMEASURED') return null;
  // No newly accepted physical geometry: the new roof node is a scene-only COW.
  const oldRoof = json.nodes[16434], newRoof = json.nodes[16435];
  if (!Array.isArray(oldRoof?.children) || !Array.isArray(newRoof?.children) ||
      oldRoof.children.length !== 30 || newRoof.children.length !== 29 ||
      !oldRoof.children.includes(13862) || newRoof.children.includes(13862) ||
      !same(newRoof.children, oldRoof.children.filter(id => id !== 13862)) ||
      oldRoof.mesh !== undefined || newRoof.mesh !== undefined) return null;
  const oldBoth = json.scenes[1297]?.nodes, newBoth = json.scenes[1299]?.nodes;
  const old2F = json.scenes[1298]?.nodes, new2F = json.scenes[1300]?.nodes;
  if (!Array.isArray(oldBoth) || !Array.isArray(newBoth) || !Array.isArray(old2F) ||
      !Array.isArray(new2F) || !oldBoth.includes(16434) || newBoth.includes(16434) ||
      !newBoth.includes(16435) ||
      !same(newBoth, oldBoth.map(id => id === 16434 ? 16435 : id)) ||
      !same(old2F, new2F)) return null;
  return Object.freeze({
    sourceSha256: R146_OPTIN_GLB_SHA256,
    parentSha256: R146_R141_PARENT_SHA256,
    sceneIndex, floor: spec.floor, sceneName: spec.name,
    stage: 'WORK_TEST_HOST_HOLD', current: false, asBuilt: false,
    publishReady: false, physicalRoofHostVerified: false,
    removedActiveLegacyNode: spec.floor === 'BOTH' ? 13862 : null,
  });
}
