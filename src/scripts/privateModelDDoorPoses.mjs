// Owner 30.12.2026 18.13: D apartment doors, positions "kaikki kiinni" / "kaikki auki".
// Source: Astra D-Y-3012-ASENNOT (RELEASED 30.12.2026 18.34), R189z node ids, which
// R190a/R190b keep unchanged. YLIS-G1 mm, vertical axes. + turns X towards Y (counter-
// clockwise from above). Delta from the GLB pose = sign * (angle - modelAngle).
// Presentation only: the model is not changed, the original matrices are restored exactly.
//
// Locked in the model pose (not moved by "kaikki auki"/"kaikki kiinni") until a fit exists:
// ulkovarasto (shares a lock group with the main door), terassi and parveke (frame contact).

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

/** @typedef {{key:string,label:string,nodes:number[],names:Record<number,string>,axis:[number,number],sign:1|-1,modelAngle:number,openAngle:number,floor:'1F'|'2F'}} DDoorPoseSpec */

export const D_DOOR_POSE_SPECS = Object.freeze([
  { key: 'paaovi', label: 'Pääovi', floor: '1F', nodes: [23728, ...range(23732, 23754), ...range(23758, 23762), 25019],
    names: { 23728: 'D1F_N_DOOR_V2_', 25019: 'R188I_D1F_MAIN_DOOR_LEAF_DARK_CORE' }, axis: [2826, 9046.25], sign: 1, modelAngle: 0, openAngle: 90 },
  { key: 'vh', label: 'VH', floor: '1F', nodes: [24089, ...range(24206, 24213)],
    names: { 24089: 'D2015_1F_DOOR_LEAF_VH_NORTH' }, axis: [2515, 7990], sign: 1, modelAngle: 0, openAngle: 90 },
  { key: 'ph', label: 'PH', floor: '1F', nodes: [23957, 23958, 23959, 20933, 20934, 20935, 20937, 20938, 20939],
    names: { 23957: 'C80R2_V7_D1F_KPH_BEDROOM_CORRIDOR_DOOR_LEAF' }, axis: [3814.5, 4877.5], sign: -1, modelAngle: 0, openAngle: 90 },
  { key: 'wc-1f', label: 'Ala-WC', floor: '1F', nodes: [24085, 23960, 23961, 20941, 20942, 20943, 20945, 20946, 20947],
    names: { 24085: 'HI09_R5_DOOR' }, axis: [4837, 5077], sign: -1, modelAngle: 0, openAngle: 90 },
  { key: 'sauna', label: 'Sauna', floor: '1F', nodes: [24086, 24087, 24088],
    names: { 24086: 'HI08_R1_DOOR' }, axis: [4613, 1989.5], sign: 1, modelAngle: 0, openAngle: 80 },
  { key: 'h3', label: 'H3', floor: '2F', nodes: [24697],
    names: { 24697: 'ROOM3_' }, axis: [3739, 7352], sign: 1, modelAngle: 90, openAngle: 90 },
  { key: 'h4', label: 'H4', floor: '2F', nodes: [24698, 24382, 24383],
    names: { 24698: 'ROOM4_LEAF_', 24382: 'D2F_ROOM4_' }, axis: [3447.5, 7374], sign: -1, modelAngle: 90, openAngle: 90 },
  { key: 'wc-2f', label: 'Ylä-WC', floor: '2F', nodes: [24699, 14066, 14067],
    names: { 24699: 'D2F_WC_DOOR_LEAF' }, axis: [5024, 6149], sign: 1, modelAngle: 90, openAngle: 90 },
]);

export const D_DOOR_POSE_MODES = Object.freeze(['model', 'closed', 'open']);

/** Rotation (degrees, about the vertical axis, + = X towards Y) for a door in a mode. */
export function dDoorPoseDelta(spec, mode) {
  const angle = mode === 'closed' ? 0 : mode === 'open' ? spec.openAngle : spec.modelAngle;
  return spec.sign * (angle - spec.modelAngle) || 0;
}

/** Rotate a YLIS-G1 point (mm) about the door axis by the pose of `mode`. */
export function dDoorPosePoint(spec, mode, [x, y, z]) {
  const radians = dDoorPoseDelta(spec, mode) * Math.PI / 180;
  const c = Math.cos(radians), s = Math.sin(radians);
  const dx = x - spec.axis[0], dy = y - spec.axis[1];
  return [spec.axis[0] + c * dx - s * dy, spec.axis[1] + s * dx + c * dy, z];
}

/**
 * Resolve the moving objects of every door present in this verified scene. A door is used
 * only when every one of its nodes resolves by index (and, where given, by name prefix).
 */
export function resolveDDoorPoses(gltf, scene, sceneIndex, loadedSha, expectedSha, receipt) {
  const json = gltf?.parser?.json;
  const associations = gltf?.parser?.associations;
  if (!loadedSha || expectedSha !== loadedSha) return null;
  if (typeof receipt === 'function' && !receipt(json, loadedSha, sceneIndex)) return null;
  if (gltf?.scenes?.[sceneIndex] !== scene || typeof associations?.get !== 'function' ||
      typeof scene?.traverse !== 'function') return null;
  const wanted = new Set(D_DOOR_POSE_SPECS.flatMap(spec => spec.nodes));
  const objects = new Map();
  scene.traverse(object => {
    const index = associations.get(object)?.nodes;
    if (!wanted.has(index) || associations.get(object.parent)?.nodes === index) return;
    if (objects.has(index)) objects.set(index, null);
    else objects.set(index, object);
  });
  const doors = [];
  for (const spec of D_DOOR_POSE_SPECS) {
    const ok = spec.nodes.every(node => objects.get(node) &&
      (!spec.names[node] || String(json?.nodes?.[node]?.name ?? '').startsWith(spec.names[node])));
    if (ok) doors.push({ spec, objects: spec.nodes.map(node => objects.get(node)) });
  }
  return doors.length ? { root: scene, doors } : null;
}

/** Applies one mode at a time from the stored original transforms (never cumulative). */
export function createDDoorPosePresentation(resolved) {
  const originals = new Map();
  let mode = 'model';
  const remember = object => {
    if (!originals.has(object)) {
      originals.set(object, {
        position: object.position.clone(), quaternion: object.quaternion.clone(), scale: object.scale.clone(),
      });
    }
    return originals.get(object);
  };
  const restoreObject = object => {
    const original = originals.get(object);
    if (!original) return;
    object.position.copy(original.position);
    object.quaternion.copy(original.quaternion);
    object.scale.copy(original.scale);
    object.updateMatrix();
    object.updateMatrixWorld(true);
  };
  const apply = nextMode => {
    mode = D_DOOR_POSE_MODES.includes(nextMode) ? nextMode : 'model';
    let moved = 0;
    if (!resolved) return moved;
    const root = resolved.root;
    root.updateWorldMatrix(true, true);
    for (const { spec, objects } of resolved.doors) {
      for (const object of objects) remember(object);
      for (const object of objects) restoreObject(object);
      const delta = dDoorPoseDelta(spec, mode);
      if (delta === 0) continue;
      const Matrix4 = root.matrixWorld.constructor;
      const Vector3 = root.position.constructor;
      // glTF frame: (X, Z, -Y) / 1000, +Y up. A G1 rotation about +Z is a rotation about +y.
      const pivot = new Vector3(spec.axis[0] / 1000, 0, -spec.axis[1] / 1000).applyMatrix4(root.matrixWorld);
      const axis = new Vector3(0, 1, 0).transformDirection(root.matrixWorld);
      const turn = new Matrix4().makeTranslation(pivot.x, pivot.y, pivot.z)
        .multiply(new Matrix4().makeRotationAxis(axis, delta * Math.PI / 180))
        .multiply(new Matrix4().makeTranslation(-pivot.x, -pivot.y, -pivot.z));
      for (const object of objects) {
        const parent = object.parent;
        const parentWorld = parent ? parent.matrixWorld.clone() : new Matrix4();
        const world = turn.clone().multiply(parentWorld.clone().multiply(object.matrix));
        const local = parentWorld.invert().multiply(world);
        local.decompose(object.position, object.quaternion, object.scale);
        object.updateMatrix();
        object.updateMatrixWorld(true);
      }
      moved += 1;
    }
    return moved;
  };
  return {
    get mode() { return mode; },
    get doorCount() { return resolved?.doors.length ?? 0; },
    get doorKeys() { return resolved?.doors.map(door => door.spec.key) ?? []; },
    apply,
    /** Exact restore of every remembered transform. */
    dispose() {
      for (const object of originals.keys()) restoreObject(object);
      originals.clear();
      mode = 'model';
    },
  };
}
