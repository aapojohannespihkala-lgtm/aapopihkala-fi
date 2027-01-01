// Owner 30.12.2026 18.13: D apartment doors, positions "kaikki kiinni" / "kaikki auki".
// Source: Astra D-Y-3012-ASENNOT (RELEASED 30.12.2026 18.34), R189z node ids, which
// R190a/R190b keep unchanged. YLIS-G1 mm, vertical axes. + turns X towards Y (counter-
// clockwise from above). Delta from the GLB pose = sign * (angle - modelAngle).
// Presentation only: the model is not changed, the original matrices are restored exactly.
//
// R190d (Astra ASENNOT trial fits) frees the terrace, balcony and storage doors. The main door and the
// storage door share one lock group: "open" opens the main door, "storage" opens the storage door instead.

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

/** @typedef {{key:string,label:string,nodes:number[],names:Record<number,string>,axis:[number,number],sign:1|-1,modelAngle:number,openAngle:number,floor:'1F'|'2F'}} DDoorPoseSpec */

export const D_DOOR_POSE_SPECS = Object.freeze([
  { key: 'paaovi', label: 'Pääovi', floor: '1F', lock: 'main', nodes: [23728, ...range(23732, 23754), ...range(23758, 23762), 25019],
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
  { key: 'varasto', label: 'Ulkovarasto', floor: '1F', nodes: [24090, 24091, 24092], lock: 'storage',
    names: { 24090: 'D2015_1F_DOOR_LEAF_VARASTO' }, axis: [2594.7, 9721.5], sign: -1, modelAngle: 0, openAngle: 90 },
  { key: 'terassi', label: 'Terassi', floor: '1F', nodes: [...range(23765, 23780), ...range(23783, 23788), 15566, 15568, 15570, 15572],
    names: { 23765: 'R101_WORLD_FIT__D1F_PATIO_TRIAL', 15566: 'FRAME_CONTACT_VISUAL__R101' }, axis: [3696, -52], sign: 1, modelAngle: 0, openAngle: 90 },
  { key: 'parveke', label: 'Parveke', floor: '2F', nodes: [...range(24221, 24236), ...range(24238, 24242)],
    names: { 24221: 'K9_SC14_D2F_BALCONY_2015', 24241: 'R89_D2F_PIVOT_BOSS' }, axis: [3824.67, 93.9], sign: 1, modelAngle: 0, openAngle: 90 },
]);

// Hall cabinet doors (Astra D-Y-3012-ASENNOT, eteisen kaapit): vertical axes at X 5645 on the edge away
// from the pull, all turning west. Pairs 3/4 and 5/6 share a hinge gap and open to 80 degrees only, 7 to 82
// (Astra D-Y-3012-AVOIMET 02: cabinet 6 turned about its pull edge before; 0.1 degree sweep clean).
const cabinet = (k, leaf, handle, y, deg) => ({ key: `kaappi-${k}`, label: `Eteiskaappi ${k}`, floor: '1F',
  nodes: [leaf, handle, handle + 1, handle + 2], names: { [leaf]: 'WIDTH_UNKNOWN__PLAN_XY_APPROX__G1_AXIS_ONLY__0', [handle]: `HJ1_HANDLE_${k}_` },
  axis: [5645, y], sign: Math.sign(deg), modelAngle: 0, openAngle: Math.abs(deg) });
export const D_CABINET_POSE_SPECS = Object.freeze([
  cabinet(1, 23980, 20949, 8588.5, -90), cabinet(2, 23992, 20952, 8088.5, -90), cabinet(3, 23993, 20955, 7095.5, 80),
  cabinet(4, 24001, 20958, 7088.5, -80), cabinet(5, 24002, 20961, 6095.5, 80), cabinet(6, 24011, 20964, 6088.5, -80),
  cabinet(7, 24025, 20967, 5095.5, 82),
]);

// R190f (owner 31.12.2026: leaves H3 845, H4 845, upper WC 645; Astra D-Y-3112-R190F): stepped leaves on new
// vertical axes, the GLB still 90 degrees open. The upper-WC handles are LATE copies 25869/25870 (1422 keeps
// 14066/14067). Used only when the loaded model carries those copies, so older models keep their own axes.
export const D_DOOR_POSE_R190F = Object.freeze({
  h3: Object.freeze({ axis: [3700.5, 7384] }),
  h4: Object.freeze({ axis: [3457.5, 7384] }),
  'wc-2f': Object.freeze({ axis: [4955, 6113.5], nodes: [24699, 25869, 25870] }),
});
export const hasR190fDoorFit = json => String(json?.nodes?.[25869]?.name ?? '').startsWith('D2F_WC_LEVER_SIDE_M') &&
  String(json?.nodes?.[25870]?.name ?? '').startsWith('D2F_WC_LEVER_SIDE_P');
export function hasR190gDoorFit(json) {
  const link = (i, room, source) => json?.nodes?.[i]?.name === 'D_2F_' + room + '_MOVING_HINGE_LINKS__R190g' &&
    json.nodes[i].extras?.IKK2612COW?.sourceNode === source;
  return hasR190fDoorFit(json) && link(25910, 'H3', 24701) && link(25911, 'H4', 24382);
}
export function dDoorPoseSpecsFor(json, specs = D_DOOR_POSE_SPECS) {
  if (!hasR190fDoorFit(json)) return specs;
  const linked = hasR190gDoorFit(json);
  return specs.map(spec => {
    const fit = D_DOOR_POSE_R190F[spec.key];
    if (!fit) return spec;
    const nodes = linked && spec.key === 'h3' ? [24697, 24701, 24705, 25910]
      : linked && spec.key === 'h4' ? [24698, 24382, 24383, 25911] : fit.nodes ?? spec.nodes;
    return Object.freeze({ ...spec, ...fit, nodes });
  });
}

export const D_DOOR_POSE_MODES = Object.freeze(['model', 'closed', 'open', 'storage']);

/**
 * World matrix of the G1 planar move "translate A to P, then turn deg about the vertical axis
 * through P" for a glTF scene root: glTF frame (X, Z, -Y) / 1000, +y up, conjugated with the
 * root's world matrix so any viewer placement of the root is respected.
 */
export function g1PlanarWorldMatrix(root, from, to, deg) {
  const Matrix4 = root.matrixWorld.constructor;
  const g = ([x, y]) => [x / 1000, 0, -y / 1000];
  const [ax, , az] = g(from), [px, , pz] = g(to);
  const local = new Matrix4().makeTranslation(px, 0, pz)
    .multiply(new Matrix4().makeRotationY(deg * Math.PI / 180))
    .multiply(new Matrix4().makeTranslation(-ax, 0, -az));
  return root.matrixWorld.clone().multiply(local).multiply(root.matrixWorld.clone().invert());
}

/** object.world := turn * object.world, written back as a local transform. */
export function applyWorldTurn(object, turn) {
  const Matrix4 = object.matrix.constructor;
  const parentWorld = object.parent ? object.parent.matrixWorld.clone() : new Matrix4();
  const world = turn.clone().multiply(parentWorld.clone().multiply(object.matrix));
  parentWorld.invert().multiply(world).decompose(object.position, object.quaternion, object.scale);
  object.updateMatrix();
  object.updateMatrixWorld(true);
}

/** Resolve one object per wanted node index in a verified scene (null on a duplicate). */
export function resolveNodeObjects(gltf, scene, sceneIndex, loadedSha, expectedSha, receipt, wanted) {
  const json = gltf?.parser?.json;
  const associations = gltf?.parser?.associations;
  if (!loadedSha || expectedSha !== loadedSha) return null;
  if (typeof receipt === 'function' && !receipt(json, loadedSha, sceneIndex)) return null;
  if (gltf?.scenes?.[sceneIndex] !== scene || typeof associations?.get !== 'function' ||
      typeof scene?.traverse !== 'function') return null;
  const objects = new Map();
  scene.traverse(object => {
    const index = associations.get(object)?.nodes;
    if (!wanted.has(index) || associations.get(object.parent)?.nodes === index) return;
    objects.set(index, objects.has(index) ? null : object);
  });
  return { json, objects };
}

/** Rotation (degrees, about the vertical axis, + = X towards Y) for a door in a mode. */
export function dDoorPoseDelta(spec, mode) {
  const opens = (mode === 'open' && spec.lock !== 'storage') || (mode === 'storage' && spec.lock !== 'main');
  const angle = mode === 'closed' ? 0 : opens ? spec.openAngle : (mode === 'open' || mode === 'storage') ? 0 : spec.modelAngle;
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
export function resolveDDoorPoses(gltf, scene, sceneIndex, loadedSha, expectedSha, receipt, specs = D_DOOR_POSE_SPECS) {
  const fitted = dDoorPoseSpecsFor(gltf?.parser?.json, specs);
  const wanted = new Set(fitted.flatMap(spec => spec.nodes));
  const found = resolveNodeObjects(gltf, scene, sceneIndex, loadedSha, expectedSha, receipt, wanted);
  if (!found) return null;
  const { json, objects } = found;
  const doors = [];
  for (const spec of fitted) {
    const ok = spec.nodes.every(node => objects.get(node) &&
      (!spec.names[node] || String(json?.nodes?.[node]?.name ?? '').startsWith(spec.names[node])));
    if (ok) doors.push({ spec, objects: spec.nodes.map(node => objects.get(node)) });
  }
  return doors.length ? { root: scene, doors } : null;
}

/** Applies one mode at a time from the stored original transforms (never cumulative). */
export function createDDoorPosePresentation(resolved, modes = D_DOOR_POSE_MODES) {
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
    mode = modes.includes(nextMode) ? nextMode : 'model';
    let moved = 0;
    if (!resolved) return moved;
    const root = resolved.root;
    root.updateWorldMatrix(true, true);
    for (const { spec, objects } of resolved.doors) {
      for (const object of objects) remember(object);
      for (const object of objects) restoreObject(object);
      const delta = dDoorPoseDelta(spec, mode);
      if (delta === 0) continue;
      const turn = g1PlanarWorldMatrix(root, spec.axis, spec.axis, delta);
      for (const object of objects) applyWorldTurn(object, turn);
      moved += 1;
    }
    return moved;
  };
  const turnDoor = (key, delta) => {
    const door = resolved?.doors.find(item => item.spec.key === key);
    if (!door) return false;
    // A single hinge needs only its ancestor chain, never every sibling.
    for (const object of door.objects) object.parent?.updateWorldMatrix(true, false);
    for (const object of door.objects) remember(object);
    for (const object of door.objects) restoreObject(object);
    if (delta) {
      const turn = g1PlanarWorldMatrix(resolved.root, door.spec.axis, door.spec.axis, delta);
      for (const object of door.objects) applyWorldTurn(object, turn);
    }
    return true;
  };
  return {
    get mode() { return mode; },
    get doorCount() { return resolved?.doors.length ?? 0; },
    get doorKeys() { return resolved?.doors.map(door => door.spec.key) ?? []; },
    /** Scene root the G1 axes are measured in. */
    get root() { return resolved?.root ?? null; },
    apply,
    /** One door (spec and moving objects) of this view, or null. */
    door: key => resolved?.doors.find(item => item.spec.key === key) ?? null,
    /** One door at an arbitrary turn (degrees from the model pose) for the handle animation. */
    turnDoor,
    /** Exact restore of every remembered transform. */
    dispose() {
      for (const object of originals.keys()) restoreObject(object);
      originals.clear();
      mode = 'model';
    },
  };
}

// Balcony glazing, Astra D-Y-3012-ASENNOT 2/2 (owner MJ62: the west-end pane opens inwards, the
// other seven slide to it). Eight upper panes n24957-24964 (G2_D_2F_BALCONY_GLASS_FIELD_..._PANEL_0k),
// each its own root in all four views. 80 degrees and the stack spacing are illustrative.
export const D_BALCONY_GLASS = Object.freeze({
  nodes: Object.freeze(range(24957, 24964)),
  namePrefix: 'G2_D_2F_BALCONY_GLASS_FIELD_20261024_PANEL_0',
  axisX0: 259.494097, axisY: -1569, pitch: 754.9926314, stackDx: 25.6934665, stackDy: 14, angle: 80,
  // A turned pane is drawn only between these G1 heights (rail / roof): presentation clip.
  clipZ: Object.freeze([3910, 5258]),
});
export const D_BALCONY_GLASS_MODES = Object.freeze(['closed', 'one', 'stacked']);

/** [from, to, deg] of pane k (0 = west end) in a mode, or null when it stays as modelled. */
export function dBalconyGlassMove(k, mode) {
  const g = D_BALCONY_GLASS;
  if (mode === 'one' ? k !== 0 : mode !== 'stacked') return null;
  const from = [g.axisX0 + g.pitch * k, g.axisY];
  const to = [g.axisX0 + g.stackDx * k, g.axisY + g.stackDy * k];
  return [from, to, g.angle];
}

export function dBalconyGlassPoint(k, mode, [x, y, z]) {
  const move = dBalconyGlassMove(k, mode);
  if (!move) return [x, y, z];
  const [[ax, ay], [px, py], deg] = move;
  const r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
  const dx = x - ax, dy = y - ay;
  return [px + c * dx - s * dy, py + s * dx + c * dy, z];
}

export function resolveDBalconyGlass(gltf, scene, sceneIndex, loadedSha, expectedSha, receipt) {
  const found = resolveNodeObjects(gltf, scene, sceneIndex, loadedSha, expectedSha, receipt, new Set(D_BALCONY_GLASS.nodes));
  if (!found) return null;
  const panes = D_BALCONY_GLASS.nodes.map(node => found.objects.get(node));
  const ok = panes.every((object, k) => object &&
    String(found.json?.nodes?.[D_BALCONY_GLASS.nodes[k]]?.name ?? '').startsWith(D_BALCONY_GLASS.namePrefix + (k + 1)));
  return ok ? { root: scene, panes } : null;
}

/**
 * Turns the panes from their stored original transforms and gives each turned pane's meshes a
 * clipped material copy (G1 Z 3910-5258). A material changed by someone else meanwhile is left alone.
 * makePlane(nx, ny, nz, constant) returns a THREE.Plane in world space.
 */
export function createDBalconyGlassPresentation(resolved, makePlane) {
  const originals = new Map();
  const swapped = new Map();
  let mode = 'closed';
  const restoreMaterials = () => {
    for (const [mesh, { original, copy }] of swapped) {
      if (mesh.material === copy) mesh.material = original;
      for (const material of Array.isArray(copy) ? copy : [copy]) material.dispose?.();
    }
    swapped.clear();
  };
  const restoreObjects = () => {
    for (const [object, original] of originals) {
      object.position.copy(original.position);
      object.quaternion.copy(original.quaternion);
      object.scale.copy(original.scale);
      object.updateMatrix();
      object.updateMatrixWorld(true);
    }
  };
  const clipPlanes = root => {
    const Vector3 = root.position.constructor;
    const [lo, hi] = D_BALCONY_GLASS.clipZ.map(z => new Vector3(0, z / 1000, 0).applyMatrix4(root.matrixWorld));
    const up = new Vector3(0, 1, 0).transformDirection(root.matrixWorld);
    return [makePlane(up.x, up.y, up.z, -up.dot(lo)), makePlane(-up.x, -up.y, -up.z, up.dot(hi))];
  };
  const apply = nextMode => {
    mode = D_BALCONY_GLASS_MODES.includes(nextMode) ? nextMode : 'closed';
    restoreMaterials();
    restoreObjects();
    if (!resolved) return 0;
    const root = resolved.root;
    root.updateWorldMatrix(true, true);
    let moved = 0;
    const planes = mode === 'closed' ? null : clipPlanes(root);
    resolved.panes.forEach((pane, k) => {
      const move = dBalconyGlassMove(k, mode);
      if (!move) return;
      if (!originals.has(pane)) {
        originals.set(pane, { position: pane.position.clone(), quaternion: pane.quaternion.clone(), scale: pane.scale.clone() });
      }
      applyWorldTurn(pane, g1PlanarWorldMatrix(root, move[0], move[1], move[2]));
      pane.traverse(mesh => {
        if (!mesh.isMesh || !mesh.material || swapped.has(mesh)) return;
        const original = mesh.material;
        const clip = material => {
          const copy = material.clone();
          copy.clippingPlanes = [...(material.clippingPlanes ?? []), ...planes];
          copy.clipIntersection = false;
          return copy;
        };
        const copy = Array.isArray(original) ? original.map(clip) : clip(original);
        mesh.material = copy;
        swapped.set(mesh, { original, copy });
      });
      moved += 1;
    });
    return moved;
  };
  return {
    get mode() { return mode; },
    get paneCount() { return resolved?.panes.length ?? 0; },
    /** Scene root and the pane objects (interaction ring point and occlusion). */
    get root() { return resolved?.root ?? null; },
    get objects() { return resolved?.panes ?? []; },
    apply,
    dispose() {
      restoreMaterials();
      restoreObjects();
      originals.clear();
      mode = 'closed';
    },
  };
}

// Owner 31.12.2026 00.30/00.53: game-style interaction rings. A hollow ring marks an interactive
// part (door, cabinet, balcony glazing) that the camera sees within reach; it fills under the
// cursor and a click acts with a short animation. Pure helpers; the viewer owns the overlay.
export const D_DOOR_HANDLE_TRIAL = Object.freeze({ maxDistanceM: 6, durationMs: 450 });

/** Ring shown: the part is on screen in front of the camera and within reach. */
export function dInteractionRingVisible({ distanceM, onScreen }, trial = D_DOOR_HANDLE_TRIAL) {
  return !!onScreen && distanceM <= trial.maxDistanceM;
}

/** Click target: a closed door opens, anything else closes. */
export function dDoorHandleToggleTarget(spec, currentDelta) {
  const closed = dDoorPoseDelta(spec, 'closed');
  const open = spec.sign * (spec.openAngle - spec.modelAngle) || 0;
  return Math.abs(currentDelta - closed) < 1 ? open : closed;
}

/** Ease-in-out turn between two angles, t in 0..1. */
export function dDoorHandleTurn(from, to, t) {
  const k = Math.min(1, Math.max(0, t));
  const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  return from + (to - from) * e;
}
