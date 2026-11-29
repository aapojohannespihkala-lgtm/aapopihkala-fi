/**
 * Preset transition QA probe (CLAUDE-PRESET-SIIRTYMAT-20261130, owner 30.11.2026 00.50:
 * "talotekniikasta katoaa esim salaojat kun vaihdoin toisesta presetistä takaisin").
 *
 * A preset's visible state must not depend on the preset it was reached from. The probe
 * summarizes what is actually drawn (effectively visible meshes, faint/ghost meshes, per
 * technical system, per site-network group) into a stable signature. It runs only on request
 * (a `ylis-qa-visibility` event on the canvas), never per frame, and changes nothing.
 */
const fnv = (text) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0;
  return h.toString(16).padStart(8, '0');
};
const faint = (material) => (Array.isArray(material) ? material : [material])
  .some((m) => m && m.transparent === true && typeof m.opacity === 'number' && m.opacity < 0.99);

/**
 * @param {object} scene three.js scene (all overlays included)
 * @param {object|null} modelSceneRoot the mounted GLB scene root (technical system lookups)
 * @param {(object:any, root:any)=>string|null} systemOf technical system of a model mesh
 * @param {{names?: boolean}} [options]
 */
export function presetVisibilitySignature(scene, modelSceneRoot, systemOf, options = {}) {
  const entries = [];
  const systems = {};
  const groups = {};
  let meshes = 0, faintMeshes = 0;
  const inModel = new Set();
  modelSceneRoot?.traverse?.((o) => inModel.add(o));
  const walk = (object, group) => {
    if (!object.visible) return;
    const g = group ?? (object.parent === scene && object !== modelSceneRoot?.parent ? (object.name || 'overlay') : null);
    if (object.isMesh || object.isLine || object.isLineSegments || object.isPoints) {
      const ghost = faint(object.material);
      meshes += 1;
      if (ghost) faintMeshes += 1;
      entries.push(`${object.name ?? ''}${ghost ? '~' : ''}`);
      if (inModel.has(object)) {
        const s = systemOf ? systemOf(object, modelSceneRoot) : null;
        if (s) systems[s] = (systems[s] ?? 0) + 1;
      } else if (g) groups[g] = (groups[g] ?? 0) + 1;
    }
    for (const child of object.children ?? []) walk(child, g);
  };
  for (const child of scene.children ?? []) walk(child, null);
  entries.sort();
  const out = { meshes, faint: faintMeshes, systems, groups, hash: fnv(entries.join('\n')) };
  if (options.names) out.names = entries;
  return out;
}
