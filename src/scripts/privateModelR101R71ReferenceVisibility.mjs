/**
 * H11 R71: WORK_TEST-only viewer mask for the three source-authenticated
 * roof-following reference wall roots. This does not change GLB bytes, camera,
 * material, transforms or other R71 nodes. G2 reference use is explicit opt-in.
 */
export const R101_R71_REFERENCE_SHA =
  '7b5370f0c10b2883df5690464e5b6dc628c9115d8d3633180d38d2914b7a8740';
export const R101_R71_REFERENCE_ROOTS = Object.freeze([15281, 15283, 15285]);
const SCENES = Object.freeze({
  1155: 'Ylisrinne_R101_D1F_HELA_PHOTO_SIDE_WORK_TEST_HOST_HOLD__scene4201',
  1156: 'Ylisrinne_R101_D1F_HELA_PHOTO_SIDE_WORK_TEST_HOST_HOLD__scene4202',
});

/**
 * Fail closed on every other GLB, floor, source scene or loader binding.
 * Return only direct, provenance-matched original source nodes.
 */
export function resolveR101R71ReferenceRoots(gltf, sceneRoot, loadedSha) {
  if (loadedSha !== R101_R71_REFERENCE_SHA || !gltf || !sceneRoot) return [];
  const sceneIndex = gltf.scenes?.indexOf(sceneRoot) ?? -1;
  if (!Object.hasOwn(SCENES, sceneIndex)) return [];
  const json = gltf.parser?.json;
  const sourceScene = json?.scenes?.[sceneIndex];
  const associations = gltf.parser?.associations;
  if (json?.scenes?.length !== 1163 || json?.nodes?.length !== 15396 ||
      sourceScene?.name !== SCENES[sceneIndex] ||
      !Array.isArray(sourceScene.nodes) || typeof associations?.get !== 'function') return [];
  if (!R101_R71_REFERENCE_ROOTS.every(id => sourceScene.nodes.includes(id) && json.nodes[id])) return [];
  const seen = new Map();
  for (const object of sceneRoot.children ?? []) {
    if (object?.parent !== sceneRoot) continue;
    const id = associations.get(object)?.nodes;
    if (!R101_R71_REFERENCE_ROOTS.includes(id)) continue;
    if (seen.has(id)) return []; // no ambiguous source-to-Three.js binding
    seen.set(id, object);
  }
  return seen.size === 3 ? R101_R71_REFERENCE_ROOTS.map(id => seen.get(id)) : [];
}

/**
 * Apply AFTER the existing Layerit/scope pass. Never force a hidden reference
 * mesh visible; explicit ON merely leaves its layer/source visibility intact.
 * Restore prior state before the next Layerit rebuild or source scene swap.
 */
export function createR101R71ReferenceMask() {
  const baselines = new Map();
  const restore = () => {
    for (const [object, wasVisible] of baselines) object.visible = wasVisible;
    baselines.clear();
  };
  return {
    restore,
    apply({ gltf, sceneRoot, loadedSha, showReferences = false }) {
      restore();
      const roots = resolveR101R71ReferenceRoots(gltf, sceneRoot, loadedSha);
      if (!showReferences) {
        for (const object of roots) {
          baselines.set(object, object.visible);
          object.visible = false;
        }
      }
      return roots.length;
    },
  };
}
