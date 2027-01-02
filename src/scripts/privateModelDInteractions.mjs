// D-asunnon vuorovaikutteiset osat, erä 1 (owner 31.12.2026 01.11, Astra D-Y-3112-ASENNOT2 on R190e):
// the oven door, the two storage socket covers, the two upper-WC PA1 drawers, and three display
// effects (Savo light and suction, ILP airflow). Presentation only: transforms and viewer-owned
// geometry copies; the GLB, materials and shared geometry are never changed and every change is
// restored by dispose(). Coordinates are YLIS-G1 mm (+X east, +Y north, +Z up).
import { fitR190j, fittingGroups, hoodControl } from './privateModelR190jMotion.mjs';
import { applyWorldTurn, resolveNodeObjects } from './privateModelDDoorPoses.mjs';

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

/**
 * Moving parts. `axis` = rigid rotation about the line through `point` along `dir` (right hand,
 * degrees); `move` = translation (mm). Parts given as {node, child} take one primitive mesh of a
 * multi-primitive node; {node, tris: [first, last]} takes a triangle range (viewer copy).
 */
export const D_INTERACTION_PARTS = Object.freeze([
  { key: 'uuni', label: 'Uunin luukku', floor: '2F',
    parts: [...range(22951, 22959), { node: 22968, child: 4 }],
    names: { 22957: 'R123_MIELE_11129700_IFC_CAD_3793', 22958: 'R123_MIELE_11129700_IFC_CAD_3805', 22968: 'R188S_K1B_D2F_MIELE' },
    axis: { point: [4476, 0, 3008], dir: [0, 1, 0], deg: 90 }, ring: [4523, 3060, 3455.5] },
  { key: 'varasto-rasia-vasen', label: 'Ulkovaraston pistorasian kansi (vasen)', floor: '1F',
    parts: [25783, 25787],
    names: { 25783: 'MJ72_OWNER2026_STORAGE_SOCKET_LEFT_CLOSED_FLAP', 25787: 'MJ72_OWNER2026_STORAGE_SOCKET_LEFT_LOWER_TAB' },
    axis: { point: [2403.5, 0, 2244], dir: [0, 1, 0], deg: 100 }, ring: [2391, 10601, 2133] },
  { key: 'varasto-rasia-oikea', label: 'Ulkovaraston pistorasian kansi (oikea)', floor: '1F',
    parts: [25784, 25788],
    names: { 25784: 'MJ72_OWNER2026_STORAGE_SOCKET_RIGHT_CLOSED_FLAP', 25788: 'MJ72_OWNER2026_STORAGE_SOCKET_RIGHT_LOWER_TAB' },
    axis: { point: [2403.5, 0, 2244], dir: [0, 1, 0], deg: 100 }, ring: [2391, 10521, 2133] },
  { key: 'pa1-yla', label: 'Ylä-WC:n ylälaatikko', floor: '2F',
    parts: [24518, { node: 24266, tris: [142, 261] }],
    names: { 24518: 'C80_018_PA1_2024_UPPER_DRAWER_FRONT', 24266: 'C80_018_PA1_CABINET_600MM' },
    move: [-280, 0, 0], ring: [5776, 6250, 3562.3] },
  { key: 'pa1-ala', label: 'Ylä-WC:n alalaatikko', floor: '2F',
    parts: [24519, { node: 24266, tris: [262, 309] }],
    names: { 24519: 'C80_018_PA1_2024_LOWER_DRAWER_FRONT', 24266: 'C80_018_PA1_CABINET_600MM' },
    move: [-220, 0, 0], ring: [5776, 6250, 3286.9] },
]);

// R190g: the sash with its handle, or the cover with both arms, is one node.
// Its fixed sibling stays outside the moving set. Numbers are YLIS-G1 mm.
const vent = (key, label, floor, node, source, point, ring) => ({
  key, label, floor, parts: [node], source, fixed: source,
  names: { [node]: 'D_' + key.toUpperCase() + '_VENT_LEAF_AND_HANDLE__R190g' },
  axis: { point, dir: [0, 0, 1], deg: 80 }, ring,
});
const flap = (key, label, floor, node, source, x, z) => ({
  key, label, floor, parts: [node], source, fixed: node + 1,
  names: { [node]: 'D_' + z + '_CLOSED_COMMON_WEATHER_FLAP__R190g' },
  pin: 'D_' + z + '_FIXED_FLAP_PIN__R190g',
  axis: { point: [x, -130, z], dir: [1, 0, 0], deg: -90 },
  ring: [x, -160, z - 98], endGrip: [x + 34, -154.5, z - 110],
});
export const D_INTERACTION_R190G = Object.freeze([
  vent('n21', 'Länsimakuuhuoneen tuuletusluukku', '2F', 25877, 23719, [2661,10598,3722.5], [2450,10558,4285]),
  vent('n22', 'Itämakuuhuoneen tuuletusluukku', '2F', 25878, 23720, [5546,10598,3722.5], [5335,10558,4285]),
  vent('s2', 'Keittiön tuuletusluukku', '2F', 25879, 23722, [3954,212,3322.5], [4165,252,4085]),
  vent('n1', 'Eteisen tuuletusluukku', '1F', 25880, 23723, [5587,8902,913], [5370,8862,1475]),
  vent('s1', 'Terassin tuuletusluukku', '1F', 25881, 23724, [893,210,930], [1110,250,1490]),
  flap('terassi-kansi', 'Terassin pistorasian kansi', '1F', 25893, 11558, 550, 1115),
  flap('parveke-kansi', 'Parvekkeen pistorasian kansi', '2F', 25907, 11572, 540, 3885),
]);

export function hasR190gInteractionFit(json) {
  const match = (id, name, source) => {
    const n = json?.nodes?.[id];
    return n?.name === name && n?.extras?.IKK2612COW?.sourceNode === source;
  };
  return D_INTERACTION_R190G.every(s => match(s.parts[0], s.names[s.parts[0]], s.source) &&
    (!s.pin || match(s.fixed, s.pin, s.source + 1)));
}

/** Display effects (on/off), anchored on a visible surface of their own node. */
export const D_INTERACTION_EFFECTS = Object.freeze([
  { key: 'savo-valo', label: 'Liesituulettimen valo', kind: 'light', node: 10808, name: 'HOB38_K10_SAVO',
    ring: [4141, 3550, 4272.46], lenses: [[4141, 3550, 4272.0], [3897, 3550, 4272.0]] },
  { key: 'savo-imu', label: 'Liesituulettimen imu', kind: 'suction', node: 17571, name: 'SAVO_I7603_V23_SAVO_FILTER_LONG_FRAME_BOTTOM',
    ring: [4019, 3475, 4261.46], box: { x: [3911, 4127], y: [3487, 3613], z: [3690, 4255] } },
  { key: 'ilp', label: 'Ilmalämpöpumppu', kind: 'airflow', node: 25028, name: 'R188U_T34_D1F_TOSHIBA_ILP_INDOOR_UNIT',
    ring: [4680, 8618.94, 2100], emitter: { x: [4320, 5040], y: 8600, z: 2050 }, lengthMm: 590 },
]);

/** Smoothstep easing u^2 (3 - 2u) (Astra ASENNOT2 viewer note). */
export const dInteractionEase = (t) => { const u = Math.min(1, Math.max(0, t)); return u * u * (3 - 2 * u); };

/** G1 (mm) point -> glTF scene-root frame (m): (X, Z, -Y) / 1000. */
export const g1ToGltf = ([x, y, z]) => [x / 1000, z / 1000, -y / 1000];

/** 4x4 column-major (glTF frame, m) for a part at fraction t (0 closed .. 1 open). */
export function dInteractionLocalMatrix(spec, t) {
  if (spec.move) {
    const [dx, dy, dz] = g1ToGltf(spec.move.map((v) => v * t));
    return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, dx, dy, dz, 1];
  }
  const [px, py, pz] = g1ToGltf(spec.axis.point);
  const d = spec.axis.dir; const [ux, uy, uz] = [d[0], d[2], -d[1]];
  const n = Math.hypot(ux, uy, uz); const x = ux / n, y = uy / n, z = uz / n;
  const a = spec.axis.deg * t * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), k = 1 - c;
  const r = [c + x * x * k, y * x * k + z * s, z * x * k - y * s,
    x * y * k - z * s, c + y * y * k, z * y * k + x * s,
    x * z * k + y * s, y * z * k - x * s, c + z * z * k];
  // T(p) R T(-p)
  const tx = px - (r[0] * px + r[3] * py + r[6] * pz);
  const ty = py - (r[1] * px + r[4] * py + r[7] * pz);
  const tz = pz - (r[2] * px + r[5] * py + r[8] * pz);
  return [r[0], r[1], r[2], 0, r[3], r[4], r[5], 0, r[6], r[7], r[8], 0, tx, ty, tz, 1];
}

const partNode = (part) => (typeof part === 'number' ? part : part.node);

/** Resolve every part whose nodes (and name prefixes) are present in this verified scene. */
export function resolveDInteractions(gltf, scene, sceneIndex, loadedSha, expectedSha, receipt) {
  const additions = hasR190gInteractionFit(gltf?.parser?.json) ? D_INTERACTION_R190G : [];
  const specs = [...D_INTERACTION_PARTS, ...additions];
  const detailed = loadedSha === 'f98013f423df72c566e21cd8c058fec8468d8cf70d79e38fb6d7668cf82bd714' &&
    (sceneIndex === 1542 || sceneIndex === 1544) && typeof receipt === 'function';
  const wanted = new Set([...specs.flatMap(s => s.parts.map(partNode)),
    ...additions.map(s => s.fixed), ...D_INTERACTION_EFFECTS.map(fx => fx.node)]);
  // Only collect roles from nodes reachable in this specific verified scene.
  const selected = detailed ? { has: Number.isInteger } : wanted;
  const found = resolveNodeObjects(gltf, scene, sceneIndex, loadedSha, expectedSha, receipt, selected);
  if (!found) return null;
  const { json, objects } = found;
  const named = (node, prefix) => objects.get(node) && (!prefix || String(json?.nodes?.[node]?.name ?? '').startsWith(prefix));
  const parts = [];
  for (const spec of specs) {
    if (spec.fixed !== undefined && !objects.get(spec.fixed)) continue;
    if (!spec.parts.every((part) => named(partNode(part), spec.names[partNode(part)]))) continue;
    const pieces = spec.parts.map((part) => (typeof part === 'number' ? { object: objects.get(part) } : { object: objects.get(part.node), ...part }));
    if (pieces.some((piece) => piece.child !== undefined && !piece.object.children?.[piece.child]?.isMesh)) continue;
    if (pieces.some((piece) => piece.tris && !piece.object.isMesh)) continue;
    parts.push({ spec, pieces });
  }
  // Savo K07 face, verified against the model's reference photo. Fan ON/+ and
  // OFF/- are above the lamp ON and OFF. Keep the actual light and suction
  // origins under the hood. A missing panel must not move controls to a lens.
  const groups = detailed ? fittingGroups(json, objects) : null;
  const effects = [];
  for (const fx of D_INTERACTION_EFFECTS) {
    if (!named(fx.node, fx.name)) continue;
    const object = objects.get(fx.node);
    if (!detailed || !fx.key.startsWith('savo-')) {
      effects.push({spec:fx,object,panel:null});
      continue;
    }
    const control = hoodControl(scene,groups,fx);
    if (control) effects.push({object,...control});
  }
  if (!parts.length && !effects.length) return null;
  if (!detailed) return { root: scene, parts, effects };
  const detail = new Map();
  for (const id of [...wanted, 23784, 23786, 24239, 24242]) detail.set(id, objects.get(id));
  return { root: scene, parts, effects, detail, groups };
}

/** Copy of triangles [first, last] of a geometry, and the remainder (indexed or not). */
export function splitTriangles(THREE, geometry, first, last) {
  const [move, keep] = partitionTriangles(THREE, geometry, [[first, last]]);
  return { move, keep };
}

// All ranges refer to the unmodified source primitive, even when two drawers share it.
function partitionTriangles(THREE, geometry, ranges) {
  const count = (geometry.index?.count ?? geometry.attributes.position.count) / 3;
  const bins = Array.from({ length: ranges.length + 1 }, () => []);
  const owner = new Uint32Array(count);
  for (const [k, [lo, hi]] of ranges.entries()) {
    if (!Number.isInteger(lo) || !Number.isInteger(hi) || lo < 0 || hi < lo || hi >= count)
      throw new RangeError('Triangle range outside source mesh');
    for (let t = lo; t <= hi; ++t) {
      if (owner[t]) throw new RangeError('Overlapping moving parts');
      owner[t] = k + 1;
    }
  }
  for (let t = 0; t < count; t++) bins[owner[t] ? owner[t] - 1 : ranges.length].push(t);
  return bins.map(tris => {
    const out = new THREE.BufferGeometry();
    const index = geometry.index ? Array.from(geometry.index.array) : null;
    for (const [name, attr] of Object.entries(geometry.attributes)) {
      const size = attr.itemSize; const data = new attr.array.constructor(tris.length * 3 * size);
      tris.forEach((t, k) => {
        for (let v = 0; v < 3; v++) {
          const src = index ? index[t * 3 + v] : t * 3 + v;
          for (let c = 0; c < size; c++) data[(k * 3 + v) * size + c] = attr.array[src * size + c];
        }
      });
      out.setAttribute(name, new THREE.BufferAttribute(data, size, attr.normalized));
    }
    out.computeBoundingBox(); out.computeBoundingSphere();
    return out;
  });
}

/**
 * Presentation: set(key, t) puts a part at fraction t; dispose() restores transforms, removes
 * viewer copies and gives every mesh its original geometry back.
 */
export function createDInteractionPresentation(THREE, resolved) {
  // A second mount of the same receipt must start without prior display copies.
  if (resolved?.detail) resolved = { ...resolved, parts: resolved.parts.map(p => ({ ...p, spec:{...p.spec} })) };
  const detail = resolved?.detail ? fitR190j(THREE, resolved, splitTriangles) : null;
  const originals = new Map();
  const splits = [];
  const moving = new Map();
  const byMesh = new Map();
  for (const part of resolved?.parts ?? []) for (const piece of part.pieces) {
    if (!piece.tris) continue;
    if (!byMesh.has(piece.object)) byMesh.set(piece.object, []);
    byMesh.get(piece.object).push(piece);
  }
  const copies = new Map();
  for (const [mesh, pieces] of byMesh) {
    const geometry = mesh.geometry;
    const sections = partitionTriangles(THREE, geometry, pieces.map(piece => piece.tris));
    const keep = sections.pop();
    const group = { mesh, geometry, keep, children: [] };
    splits.push(group);
    pieces.forEach((piece, i) => copies.set(piece, { move: sections[i], group }));
  }
  for (const s of splits) s.mesh.geometry = s.keep;
  for (const part of resolved?.parts ?? []) {
    const objects = [];
    for (const piece of part.pieces) {
      if (piece.child !== undefined) { objects.push(piece.object.children[piece.child]); continue; }
      if (!piece.tris) { objects.push(piece.object); continue; }
      const mesh = piece.object;
      const { move, group } = copies.get(piece);
      const copy = new THREE.Mesh(move, mesh.material);
      copy.name = `${mesh.name}__VIEWER_${part.spec.key}`;
      copy.userData = { ...mesh.userData };
      copy.matrix.copy(mesh.matrix); copy.matrix.decompose(copy.position, copy.quaternion, copy.scale);
      mesh.parent.add(copy);
      group.children.push(copy);
      objects.push(copy);
    }
    moving.set(part.spec.key, { spec: part.spec, objects });
  }
  const remember = (object) => {
    if (!originals.has(object)) originals.set(object, { position: object.position.clone(), quaternion: object.quaternion.clone(), scale: object.scale.clone() });
  };
  const restore = (object) => {
    const o = originals.get(object); if (!o) return;
    object.position.copy(o.position); object.quaternion.copy(o.quaternion); object.scale.copy(o.scale);
    object.updateMatrix(); object.updateMatrixWorld(true);
  };
  const set = (key, t) => {
    const part = moving.get(key); const root = resolved?.root;
    if (!part || !root) return false;
    for (const object of part.objects) object.parent?.updateWorldMatrix(true, false);
    const local = new THREE.Matrix4().fromArray(dInteractionLocalMatrix(part.spec, t));
    const world = root.matrixWorld.clone().multiply(local).multiply(root.matrixWorld.clone().invert());
    for (const object of part.objects) { remember(object); restore(object); }
    if (t !== 0) for (const object of part.objects) applyWorldTurn(object, world);
    detail?.handle(key,t);
    return true;
  };
  return {
    detail,
    get keys() { return [...moving.keys()]; },
    get root() { return resolved?.root ?? null; },
    get effects() { return resolved?.effects ?? []; },
    part: (key) => moving.get(key) ?? null,
    set,
    /** G1 point (mm) -> world, through the scene root once. */
    world(point) {
      const root = resolved?.root; if (!root) return null;
      root.updateWorldMatrix(true, false);
      return new THREE.Vector3(...g1ToGltf(point)).applyMatrix4(root.matrixWorld);
    },
    /** World point of a G1 ring anchor carried with part `key` at fraction t. */
    ringWorld(key, t) {
      const part = moving.get(key); const root = resolved?.root;
      if (!part || !root) return null;
      const { ring, endGrip } = part.spec;
      const grip = endGrip ? ring.map((v, i) => v + (endGrip[i] - v) * t) : ring;
      const p = new THREE.Vector3(...g1ToGltf(grip)).applyMatrix4(new THREE.Matrix4().fromArray(dInteractionLocalMatrix(part.spec, t)));
      root.updateWorldMatrix(true, false);
      return p.applyMatrix4(root.matrixWorld);
    },
    dispose() {
      for (const object of originals.keys()) restore(object);
      originals.clear();
      detail?.dispose();
      for (const { mesh, geometry, keep, children } of splits) {
        mesh.geometry = geometry;
        keep.dispose();
        for (const copy of children) { copy.parent?.remove(copy); copy.geometry.dispose(); }
      }
      splits.length = 0;
    },
  };
}

/**
 * Display effects. `toWorld(g1Point)` maps G1 mm to world; `reach(origin, dir, maxM)` returns the
 * free distance (m) to the first rendered obstacle. Returns { group, update(dt), dispose() }.
 */
export function createDInteractionEffect(THREE, fx, toWorld, reach) {
  const group = new THREE.Group();
  group.name = `D_INTERACTION_EFFECT_${fx.key}`;
  const disposables = [];
  const keep = (x) => { disposables.push(x); return x; };
  let update = () => {};
  const unit = (g1From, g1To) => toWorld(g1To).sub(toWorld(g1From)).normalize();
  if (fx.kind === 'light') {
    const down = unit(fx.lenses[0], [fx.lenses[0][0], fx.lenses[0][1], fx.lenses[0][2] - 100]);
    const material = keep(new THREE.MeshBasicMaterial({ color: 0xfff4d6, side: THREE.DoubleSide }));
    const geometry = keep(new THREE.CircleGeometry(0.028, 24));
    for (const lens of fx.lenses) {
      const disc = new THREE.Mesh(geometry, material);
      const p = toWorld(lens); disc.position.copy(p); disc.lookAt(p.clone().add(down));
      group.add(disc);
    }
    const mid = toWorld([(fx.lenses[0][0] + fx.lenses[1][0]) / 2, fx.lenses[0][1], fx.lenses[0][2] - 2]);
    const light = new THREE.SpotLight(0xfff1d0, 4, 1.6, 0.8, 0.7, 1.5);
    light.position.copy(mid); light.target.position.copy(mid.clone().add(down)); group.add(light, light.target);
  } else if (fx.kind === 'suction') {
    const n = 90, positions = new Float32Array(n * 3), state = [];
    const { x, y, z } = fx.box;
    const spawn = (k, anyHeight) => {
      state[k] = { x: x[0] + Math.random() * (x[1] - x[0]), y: y[0] + Math.random() * (y[1] - y[0]),
        z: anyHeight ? z[0] + Math.random() * (z[1] - z[0]) : z[0], v: 260 + Math.random() * 180 };
    };
    for (let k = 0; k < n; k++) spawn(k, true);
    const geometry = keep(new THREE.BufferGeometry()); geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = keep(new THREE.PointsMaterial({ color: 0x8f9ba3, size: 0.012, transparent: true, opacity: 0.75, depthWrite: false }));
    group.add(new THREE.Points(geometry, material));
    update = (dt) => {
      for (let k = 0; k < n; k++) {
        const s = state[k]; s.z += s.v * dt;
        // Particles converge to the filter as they rise.
        const f = Math.min(1, (s.z - z[0]) / (z[1] - z[0]));
        const cx = (x[0] + x[1]) / 2, cy = (y[0] + y[1]) / 2;
        if (s.z > z[1]) spawn(k, false);
        const p = toWorld([s.x + (cx - s.x) * f * 0.35, s.y + (cy - s.y) * f * 0.35, s.z]);
        positions.set([p.x, p.y, p.z], k * 3);
      }
      geometry.attributes.position.needsUpdate = true;
    };
    update(0);
  } else if (fx.kind === 'airflow') {
    // Three curved wind arrows. Bake one indexed mesh at switch-on, then
    // pass a highlight along it without moving the tips or emitting particles.
    const vertices = [], indices = [], progress = [];
    const side = unit([0,0,0], [1000,0,0]);
    const forward = unit([0,0,0], [0,-1000,0]);
    const down = unit([0,0,0], [0,0,-1000]);
    const [left, right] = fx.emitter.x;
    const steps = 18, sides = 8;
    for (const lane of [-1, 0, 1]) {
      const x = (left + right) / 2 + lane * (right - left) * .34;
      const origin = toWorld([x, fx.emitter.y, fx.emitter.z + 38]);
      const run = forward.clone().addScaledVector(side, lane * .18).normalize();
      const across = run.clone().cross(down).normalize();
      const at = (u, length) => origin.clone().addScaledVector(run, length * (.92*u - .26*u*u))
        .addScaledVector(down, length * (.2*u + .49*u*u));
      const length = fx.lengthMm / 1000 * (lane ? .86 : 1);
      // Probe the bend and the flared tip, once. Avoid a minimum-length
      // arrow which could poke through a very close obstacle.
      let scale = 1;
      for (const [u, offset] of [[.42,0],[.75,0],[1,0],[.88,-.093],[.88,.093]]) {
        const d = at(u, length).addScaledVector(across, offset * length).sub(origin);
        const max = d.length() + .018;
        scale = Math.min(scale, reach(origin, d.normalize(), max) / max);
      }
      const size = length * scale;
      if (size < .11) continue;
      const start = progress.length;
      const section = (u, width, thickness) => {
        const center = at(u, size);
        const tangent = run.clone().multiplyScalar(.92 - .52*u).addScaledVector(down,.2 + .98*u);
        const normal = tangent.cross(across).normalize();
        const base = progress.length;
        for (let j = 0; j < sides; j++) {
          const angle = j * Math.PI * 2 / sides;
          const p = center.clone().addScaledVector(across, width * size * Math.cos(angle))
            .addScaledVector(normal, thickness * size * Math.sin(angle));
          vertices.push(p.x,p.y,p.z);
          progress.push(u);
          if (base > start) {
            const a = base+j, b = base+(j+1)%sides;
            indices.push(a-sides,b-sides,a, b-sides,b,a);
          }
        }
      };
      for (let j = 0; j <= steps; j++) {
        const r = .024 * Math.min(j/3,1);
        section(.87*j/steps, r, r*.75);
      }
      section(.87, .093, .022);
      section(1, 0, 0);
    }
    if (progress.length) {
      const geometry = keep(new THREE.BufferGeometry());
      const color = new THREE.BufferAttribute(new Float32Array(progress.length * 4), 4).setUsage(THREE.DynamicDrawUsage);
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
      geometry.setAttribute('color', color);
      geometry.setIndex(indices);
      const material = keep(new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true,
        depthWrite: false, toneMapped: false }));
      const arrows = new THREE.Mesh(geometry, material);
      arrows.name = 'D_AIRFLOW_ARROWS';
      group.add(arrows);
      let time = 0;
      update = dt => {
        time += dt;
        for (let i = 0; i < progress.length; i += sides) {
          const u = progress[i];
          const pulse = (.5 + .5*Math.cos(2*Math.PI*(u-time/.96)))**3;
          const alpha = Math.min(1, u*6) * (.66 + .3*pulse);
          for (let j = i; j < i+sides; j++)
            color.setXYZW(j, .018+.22*pulse, .39+.38*pulse, .78+.21*pulse, alpha);
        }
        color.needsUpdate = true;
      };
    }
    update(0);
  }
  return {
    group,
    update: (dt) => update(dt),
    dispose() { group.parent?.remove(group); for (const x of disposables) x.dispose?.(); },
  };
}
