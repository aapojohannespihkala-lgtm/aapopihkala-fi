// Display-only fittings for the two verified normal R190j views. Positions
// come from the loaded scene. Dimensions below are local offsets in mm.
// Do not use the GPU's world-space bounding boxes (the scene can be rotated).
const Z = [0, 0, 1],
  Y = [0, 1, 0],
  X = [1, 0, 0];
export function sourceBounds(root, mesh) {
  mesh.updateWorldMatrix(true, false);
  const transform = root.matrixWorld.clone().invert().multiply(mesh.matrixWorld);
  const p = mesh.position.clone();
  const attr = mesh.geometry.getAttribute('position');
  let x = Infinity,
    y = Infinity,
    z = Infinity,
    x1 = -Infinity,
    y1 = -Infinity,
    z1 = -Infinity;
  for (let i = 0; i < attr.count; i++) {
    p.fromBufferAttribute(attr, i).applyMatrix4(transform);
    x = Math.min(x, p.x);
    x1 = Math.max(x1, p.x);
    y = Math.min(y, -p.z);
    y1 = Math.max(y1, -p.z);
    z = Math.min(z, p.y);
    z1 = Math.max(z1, p.y);
  }
  return [x, x1, y, y1, z, z1].map((n) => Math.round(n * 1e5) / 100);
}

// Match names only inside the verified scene. Each group is atomic. Duplicate
// associations, missing pieces and unexpected group lengths disable the fit.
export function fittingGroups(json, objects) {
  const groups = new Map();
  const add = (role, mesh) => {
    if (!groups.has(role)) groups.set(role, []);
    groups.get(role).push(mesh);
  };
  for (const [id, mesh] of objects) {
    const node = json.nodes[id],
      name = node?.name ?? '';
    if (name.startsWith('OM_KORJ7_01_SAVO_VENT_NEGATIVE_Z_LIVING_ROOMS_')) add('livingVent', mesh);
    if (name.startsWith('OM_KORJ7_01_SAVO_VENT_POSITIVE_Z_BALCONY_')) add('balconyVent', mesh);
    if (node?.extras?.modelRole === 'K07_SAVO_CONTROL_PANEL') add('hood', mesh);
    if (name.includes('ENTRY_ELECTRIC_CENTRE_PANEL_')) add('panel', mesh);
    if (name.includes('ENTRY_SWITCH_ROCKER_KNOB_AND_CENTRE_LATCH')) add('latch', mesh);
    if (name.includes('BOSCH_1_')) {
      if (name.includes('WNG254ABSN_MAIN_CABINET_')) add('washer', mesh);
      if (name.includes('FRONT_MAIN_FACE_')) add('fascia', mesh);
      if (name.includes('BOSCH_1_DOOR_')) add('washerDoor', mesh);
      if (name.includes('DOOR_GLASS_DARK_PORTHOLE') || name.includes('DOOR_GLASS_CENTER_REFLECTIVE'))
        add('porthole', mesh);
      if (name.includes('DRUM_VANE_SILHOUETTE')) add('fins', mesh);
    }
    if (name.startsWith('K18_PHYSICAL_PREVIEW__GLASS_')) {
      if (name.includes('GLASS_A_ARC')) add('glassA', mesh);
      if (name.includes('GLASS_B_ARC')) add('glassB', mesh);
      if (name.includes('GLASS_ORIGINAL_FRAME')) add('rail', mesh);
    }
    if (name.startsWith('K18_PHYSICAL_PREVIEW__B_RIGHT__') || name.includes('K18_OWNER_4_HANDLES_B_REVERSE_FACE'))
      add('handleA', mesh);
    if (name.startsWith('K18_PHYSICAL_PREVIEW__A_LEFT__') || name.includes('K18_OWNER_4_HANDLES_A_REVERSE_FACE'))
      add('handleB', mesh);
    if (name.includes('LOW3_BAY1_') && !name.includes('OWNER_WIDTH') && !/_V57(?:__|$)/.test(name)) {
      if (name.includes('DISHWASHER_LEFT_')) add('tub', mesh);
      if (name.includes('SOKKEL_')) add('plinth', mesh);
      if (name.includes('_FRONT_') || name.includes('_GROOVE_')) add('dishDoor', mesh);
    }
    if (name.includes('HIGH4_VERTICAL_JOINT_1_2P5MM')) add('seam', mesh);
    if (name.includes('PAKASTIN_BODY_')) add('pakastin', mesh);
    if (name.includes('JAAKAAPPI_BODY_')) add('jaakaappi', mesh);
    if (name.startsWith('K9_PAKASTIN_PANEL_')) add('pakastinDoor', mesh);
    if (name.startsWith('K9_JAAKAAPPI_PANEL_')) add('jaakaappiDoor', mesh);
    if (name.startsWith('R123_MIELE_11129700_IFC_CAD_3865_')) add('oven', mesh);
  }
  return groups;
}
const group = (groups, key, count = 1) => {
  const objects = groups.get(key);
  return objects?.length === count && objects.every(Boolean) ? objects : [];
};
export function hoodControl(root, groups, fx) {
  const [panel] = group(groups, 'hood');
  if (!panel?.isMesh) return null;
  const [, front, y, y1, z] = sourceBounds(root, panel);
  const pad = (rise) => [front, (y + y1) / 2, z + rise];
  const [on, off] = fx.key === 'savo-imu' ? [100.75, 72.35] : [35.35, 7.75];
  const spec = { ...fx, ring: pad(on), offRing: pad(off) };
  if (fx.kind === 'suction') {
    // Recirculation through the two grilles near the top of the column.
    spec.returns = [];
    for (const [key, sign] of [['livingVent', 1], ['balconyVent', -1]]) {
      const [vent] = group(groups, key);
      if (!vent?.isMesh) continue;
      const [x0, x1, y0, y1, low, high] = sourceBounds(root, vent);
      spec.returns.push({ at: [(x0 + x1) / 2, (sign > 0 ? y1 : y0) + sign * 5, (low + high) / 2], sign });
    }
  }
  return { panel, spec };
}

export function fitR190j(T, resolved, splitTriangles) {
  const { root, detail } = resolved;
  const parts = resolved.parts;
  const get = (k) => detail.get(k);
  const one = (key) => group(resolved.groups, key)[0];
  const many = (key, n) => group(resolved.groups, key, n);
  const bounds = (mesh) => sourceBounds(root, mesh);
  const undo = [],
    grips = new Map(),
    vanes = [];
  const addMotion = (key, label, floor, objects, ring, point, dir, deg) => {
    parts.push({
      spec: { key, label, floor, ring, axis: { point, dir, deg } },
      pieces: objects.map((object) => ({ object })),
    });
  };
  const local = (mesh) => {
    mesh.updateWorldMatrix(true, false);
    return mesh.matrixWorld
      .clone()
      .invert()
      .multiply(root.matrixWorld)
      .multiply(new T.Matrix4().makeRotationX(-Math.PI / 2))
      .scale(new T.Vector3(0.001, 0.001, 0.001));
  };
  // Combine repeated rails, shelves and racks by material. No extra draw per rod.
  function batch(mesh, shapes, material) {
    const data = [];
    for (const shape of shapes) {
      const g = shape.index ? shape.toNonIndexed() : shape;
      data.push(...g.getAttribute('position').array);
      if (shape !== g) g.dispose();
      shape.dispose();
    }
    const joined = new T.BufferGeometry();
    joined.setAttribute('position', new T.Float32BufferAttribute(data, 3));
    joined.computeVertexNormals();
    return piece(mesh, joined, material);
  }
  function swap(mesh, geometry) {
    const original = mesh.geometry;
    mesh.geometry = geometry;
    undo.push(() => {
      mesh.geometry = original;
      geometry.dispose();
    });
  }
  function paint(mesh, material) {
    const original = mesh.material;
    mesh.material = material;
    undo.push(() => {
      mesh.material = original;
      material.dispose();
    });
  }
  const tone = (color, opacity = 1) =>
    new T.MeshStandardMaterial({
      color,
      roughness: 0.48,
      side: T.DoubleSide,
      transparent: opacity < 1,
      opacity,
      depthWrite: opacity === 1,
    });
  const box = (x, x1, y, y1, z, z1) =>
    new T.BoxGeometry(x1 - x, y1 - y, z1 - z).translate((x + x1) / 2, (y + y1) / 2, (z + z1) / 2);
  function child(mesh, shape, material = mesh.material) {
    const copy = new T.Mesh(shape, material);
    copy.name = mesh.name + '__VIEWER_DETAIL';
    mesh.add(copy);
    undo.push(() => {
      mesh.remove(copy);
      shape.dispose();
      if (material !== mesh.material) material.dispose();
    });
    return copy;
  }
  const piece = (mesh, shape, material) => child(mesh, shape.applyMatrix4(local(mesh)), material);
  const replace = (mesh, shape) => swap(mesh, shape.applyMatrix4(local(mesh)));
  const split = (mesh, first, last) => {
    const { keep, move } = splitTriangles(T, mesh.geometry, first, last);
    swap(mesh, keep);
    return child(mesh, move);
  };
  // A cutout in a face normal to X. The winding is (Y,Z,X).
  function frame(bounds, hole) {
    const [x, x1, y, y1, z, z1] = bounds;
    const rect = (p, a, b, c, d) => {
      p.moveTo(a, c);
      p.lineTo(b, c);
      p.lineTo(b, d);
      p.lineTo(a, d);
      p.closePath();
      return p;
    };
    const shape = rect(new T.Shape(), y, y1, z, z1);
    const path = new T.Path();
    if (hole.length === 3) path.absarc(...hole, 0, Math.PI * 2, true);
    else rect(path, ...hole);
    shape.holes.push(path);
    return new T.ExtrudeGeometry(shape, { depth: x1 - x, bevelEnabled: false, curveSegments: 32 }).applyMatrix4(
      new T.Matrix4().set(0, 0, 1, x, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1),
    );
  }
  const panel = one('panel'),
    latch = one('latch');
  if (panel && latch?.children[1]) {
    const [x, x1, y, y1, z, z1] = bounds(panel);
    const hinge = x1 - 20;
    replace(panel, frame([x, hinge, y, y1, z, z1], [y + 75.9, y1 - 76.7, z + 126, z1 - 126]));
    const lid = piece(panel, box(hinge, x1, y, y1, z, z1));
    addMotion(
      'keskus',
      'Eteisen sähkökeskus',
      '1F',
      [lid, split(latch.children[0], 152, 163), latch.children[1]],
      [x1 + 7, y + 42, z + 433],
      [hinge, y1, 0],
      Z,
      90,
    );
  }

  // Free edge towards the hinge in the leaf's own frame. Keep the escutcheon fixed.
  function grip(key, parent, moving, pivot, degrees, rest = 0) {
    const m = local(parent);
    const [x, y, z] = pivot;
    const a = m.clone().multiply(new T.Matrix4().makeTranslation(x, y, z));
    const b = a.clone().invert();
    if (!grips.has(key)) grips.set(key, []);
    grips.get(key).push((t) => {
      const turn = a
        .clone()
        .multiply(new T.Matrix4().makeRotationY(((rest + degrees * t) * Math.PI) / 180))
        .multiply(b);
      moving.matrix.copy(turn);
      moving.matrix.decompose(moving.position, moving.quaternion, moving.scale);
      moving.updateMatrixWorld(true);
    });
  }
  for (const entry of parts) {
    const { key, ring } = entry.spec;
    if (!['n21', 'n22', 'n1', 's1', 's2'].includes(key)) continue;
    const mesh = entry.pieces[0].object.children[1];
    if (!mesh) continue;
    const direction = key.startsWith('n') ? 1 : -1;
    const [x, y] = ring;
    const lever = split(mesh, 12, 35);
    const spindle = bounds(lever)[5] - 6;
    grip(key, mesh, lever, [x, y + direction * 22, spindle], -90 * direction);
    entry.spec.endGrip = [x + direction * 44, y, spindle];
  }
  // Existing door node identities, offsets relative to the grip envelope.
  for (const [id, key, dx, dy, dz, rest] of [
    [23784, 'terassi', 15, 68, 9.99, 0],
    [23786, 'terassi', 14, 3.3, 11.54, 0],
    [24239, 'parveke', 10.77, 22.3, 8.95, 0],
    [24242, 'parveke', 6.5, 53.44, 12.66, 63],
  ]) {
    const mesh = get(id);
    if (!mesh) continue;
    const [left, , near, , , top] = bounds(mesh);
    const x = left + dx,
      y = near + dy,
      z = top - dz;
    const handle = id === 24239 ? split(mesh, 112, 2031) : child(mesh, mesh.geometry.clone());
    if (id !== 24239) replace(mesh, box(x - 4, x + 4, y - 2, y + 2, z - 4, z + 4));
    grip(key, mesh, handle, [x, y, z], -90, rest);
  }

  // Two thin covers, 5 mm estimated by the owner. The storage pair already has separate pivots.
  for (const i of [25783, 25784]) {
    const mesh = get(i),
      tab = get(i + 4);
    if (!mesh || !tab) continue;
    const [, back, y, y1, z, z1] = bounds(mesh);
    const [, , a, b, h] = bounds(tab);
    replace(mesh, box(back - 5, back, y, y1, z, z1));
    replace(tab, box(back - 9, back - 5, a, b, h, h + 6));
  }
  for (const [key, label, gap] of [
    ['terassi-kansi', 'Terassin', 1],
    ['parveke-kansi', 'Parvekkeen', 5],
  ]) {
    const entry = parts.find((p) => p.spec.key === key);
    if (!entry) continue;
    const mesh = entry.pieces[0].object,
      pin = get(entry.spec.fixed);
    if (!pin) continue;
    const [x, front, z] = entry.spec.axis.point;
    const y = front + 16;
    replace(pin, box(x - 87, x + 87, y + 4, y + 21.5, z - 3, z + 2));
    replace(mesh, box(x - 87.5, x - gap, y, y + 5, z - 110, z - 3.1));
    const other = piece(pin, box(x + gap, x + 87.5, y, y + 5, z - 110, z - 3.1));
    const axis = [x, y, z - 3.1],
      ring = [x - 44, y, z - 94];
    Object.assign(entry.spec, {
      label: label + ' pistorasian vasen kansi',
      axis: { point: axis, dir: X, deg: -90 },
      ring,
      endGrip: ring,
    });
    addMotion(
      key + '-2',
      label + ' pistorasian oikea kansi',
      entry.spec.floor,
      [other],
      [x + 44, y, z - 94],
      axis,
      X,
      -90,
    );
  }

  // Hinges are WORK_TEST fits. Keep the hardware attached to its own glass.
  // The wall channels stay fixed. Cut the horizontal arcs in descending
  // triangle order so the lower indices never shift during extraction.
  const rail = one('rail'),
    glassA = one('glassA'),
    glassB = one('glassB');
  const handleA = many('handleA', 34),
    handleB = many('handleB', 34);
  if (rail && glassA && glassB && handleA.length && handleB.length) {
    const [ax, , , ay, az] = bounds(glassA),
      [, bx, by, , bz] = bounds(glassB);
    const right = split(rail, 1428, 1875),
      left = split(rail, 980, 1427);
    const bottomRight = split(rail, 532, 979),
      bottomLeft = split(rail, 84, 531),
      seal = split(rail, 28, 55);
    addMotion(
      'suihku-a',
      'Suihkun läntinen lasi',
      '1F',
      [glassA, left, bottomLeft, seal, ...handleA],
      [ax + 105.07, ay - 577.76, az + 1076.5],
      [ax + 29.27, ay, 0],
      Z,
      -58,
    );
    addMotion(
      'suihku-b',
      'Suihkun eteläinen lasi',
      '1F',
      [glassB, right, bottomRight, ...handleB],
      [bx - 599.71, by + 64.1, bz + 1076.5],
      [bx, by + 29.3, 0],
      Z,
      58,
    );
  }

  // Show recesses instead of turning a door away from a solid white box.
  // The liners and racks are indicative, not a reconstruction of appliance internals.
  const cylinderX = (r, a, b, y, z) =>
    new T.CylinderGeometry(r, r, b - a, 64).rotateZ(-Math.PI / 2).translate((a + b) / 2, y, z);
  const washer = one('washer'),
    fascia = one('fascia'),
    washerDoor = many('washerDoor', 7);
  const fins = many('fins', 3),
    porthole = many('porthole', 2);
  if (washer && fascia && washerDoor.length && fins.length && porthole.length) {
    const [x, x1, a, b, bottom, top] = bounds(washer);
    const y = (a + b) / 2,
      z = bottom + 447,
      aperture = [y, z, 174];
    replace(washer, frame([x, x1 - 1, a, b, bottom + 0.5, top], aperture));
    replace(fascia, frame(bounds(fascia), aperture));
    piece(washer, cylinderX(174, x, x + 155, y, z), tone(0x44484c));
    piece(
      washer,
      new T.CylinderGeometry(173, 173, 432, 64, 1, true).rotateZ(-Math.PI / 2).translate(x + 371, y, z),
      tone(0x777d81),
    );
    for (const depth of [160, 545, 593])
      piece(washer, new T.TorusGeometry(167, 6, 8, 64).rotateY(Math.PI / 2).translate(x + depth, y, z), tone(0x383c40));
    for (const [i, fin] of fins.entries())
      replace(
        fin,
        box(x + 185, x + 515, -12, 12, 143, 170)
          .rotateX((i * 2 * Math.PI) / 3)
          .translate(0, y, z),
      );
    for (const glass of porthole) paint(glass, tone(0x263643, 0.31));
    addMotion(
      'pyykinpesukone',
      'Pyykinpesukoneen luukku',
      '1F',
      washerDoor,
      [x1 + 45, y + 211, z + 7.5],
      [x1 + 45, y - 237, 0],
      Z,
      -90,
    );
  }

  const cabinet = (body) => {
    const [x, back, y, y1, z, top] = bounds(body);
    replace(body, frame([x, back - 28, y, y1, z, top], [y + 32, y1 - 32, z + 36, top - 36]));
    piece(body, box(back - 28, back, y, y1, z, top));
    return [x, y, z];
  };
  const tub = one('tub'),
    plinth = one('plinth'),
    door = many('dishDoor', 5);
  if (tub && plinth && door.length) {
    const [x, y, z] = cabinet(tub);
    const [, back, a, b, h, h1] = bounds(plinth);
    replace(plinth, box(x + 0.3, back, a, b, h, h1));
    paint(tub, tone(0x959b9f));
    const racks = [];
    for (const level of [z + 120, z + 450]) {
      for (let u = y + 45; u < y + 555; u += 30) racks.push(box(x + 34, x + 484, u, u + 4, level, level + 4));
      for (const v of [x + 34, x + 254, x + 480]) racks.push(box(v, v + 4, y + 40, y + 555, level + 4, level + 8));
      racks.push(box(x + 34, x + 39, y + 40, y + 555, level + 8, level + 62));
    }
    batch(tub, racks, tone(0x60676b));
    piece(door[0], box(x, x + 2, y + 36, y + 559, z + 40, z + 739), tone(0x909497));
    addMotion('astianpesukone', 'Astianpesukone', '2F', door, [x - 25, y + 297, z + 670], [x - 25, 0, z - 3], Y, -90);
  }
  const seam = one('seam');
  if (seam && one('pakastin') && one('jaakaappi')) {
    const [x] = bounds(one('jaakaappi'));
    const [, , a, b, h, h1] = bounds(seam);
    replace(seam, box(x - 0.2, x, a, b, h, h1));
  }
  for (const [key, label, sign] of [
    ['pakastin', 'Pakastin', -1],
    ['jaakaappi', 'Jääkaappi', 1],
  ]) {
    const body = one(key),
      panels = many(key + 'Door', 3);
    if (!body || !panels.length) continue;
    const [x, y, z] = cabinet(body);
    piece(panels[0], box(x - 1.2, x - 0.2, y + 7, y + 588, z + 5, z + 1895));
    const shelves = [],
      fronts = [];
    for (let h = z + 40; h < z + 1790; h += 290) {
      shelves.push(box(x + 49, x + 499, y + 33, y + 562, h, h + 8));
      fronts.push(box(x + 39, x + 49, y + 35, y + 560, h, h + (sign < 0 ? 206 : 44)));
    }
    batch(body, shelves, tone(0xadc4ce, 0.65));
    batch(body, fronts, tone(0xb7cdd7, 0.53));
    addMotion(
      key,
      label,
      '2F',
      panels,
      [x - 21.3, y + (sign < 0 ? 85 : 510), z + 1120],
      [x - 21.3, y + (sign < 0 ? 593.7 : 1.3), 0],
      Z,
      sign * 90,
    );
  }

  // Retain the CAD oven envelope and reveal it through both door layers.
  const oven = one('oven'),
    windowPane = get(22968)?.children[4];
  if (oven && windowPane && get(22958) && get(22959)) {
    const [x, , a, b, z] = bounds(get(22958));
    const y = (a + b) / 2;
    const opening = [y - 182, y + 185, z + 60, z + 373];
    for (const i of [22958, 22959]) replace(get(i), frame(bounds(get(i)), opening));
    paint(windowPane, tone(0x172734, 0.52));
    piece(get(22958), box(x, x + 2, ...opening), tone(0x283641, 0.29));
    const steel = [];
    for (let h = z + 82; h <= z + 382; h += 60)
      for (const u of [y - 234, y + 225]) steel.push(box(x - 417, x - 37, u, u + 9, h, h + 5));
    for (let u = y - 228; u < y + 231; u += 22) steel.push(box(x - 417, x - 37, u, u + 3, z + 267, z + 270));
    for (const v of [x - 417, x - 41]) steel.push(box(v, v + 4, y - 230, y + 230, z + 270, z + 273));
    piece(oven, box(x - 417, x - 37, y - 232, y + 232, z + 147, z + 155), tone(0x292d32));
    piece(oven, cylinderX(110, x - 446, x - 441, y, z + 232), tone(0x31373b));
    for (const r of [28, 48, 68, 88, 106])
      steel.push(new T.TorusGeometry(r, 2, 6, 48).rotateY(Math.PI / 2).translate(x - 438, y, z + 232));
    batch(oven, steel, tone(0x9ca5ac));
  }

  // The source is already open. Rebuild the outlet in its own closed frame.
  // Owner photo and closed view: two full-width leaves meet along the underside.
  // Hinge depth, ribs and operating angle are display estimates.
  const indoor = get(25028);
  const outlet = indoor?.children[4];
  const duct = indoor?.children[2], vanesInside = indoor?.children[3];
  if (outlet?.isMesh && duct?.isMesh && vanesInside?.isMesh && indoor.children[0]?.isMesh) {
    const [a, b, y, , , top] = bounds(duct);
    const [, , front] = bounds(indoor.children[0]);
    const depth = y - front + 90;
    const drop = 28;
    const span = Math.hypot(depth, drop);
    const rear = front + depth, z = top + 8 - drop;
    // Local Y runs from the rear shaft toward the front (-Y). Keep the
    // dark recess and the vertical guides entirely behind the white skin.
    const slope = -Math.atan2(drop, depth);
    const profile = (x0, x1, u, v, lo, hi) =>
      box(x0, x1, u, v, lo, hi).rotateX(slope).translate(0, rear, z);
    replace(duct, profile(a, b, -span + 4, -2, -4, -2));
    replace(vanesInside, profile(a + 5, b - 5, -span + 7, -5, -5, -4));
    paint(vanesInside, tone(0x42484a));
    const guides = [];
    for (let k = 0; k < 16; k++) {
      const x = a + 15 + k * (b - a - 30) / 15;
      guides.push(profile(x - 1, x + 1, -span + 33, -10, -12, -5));
    }
    batch(vanesInside, guides, tone(0x85898a));
    replace(outlet, profile(a - 10, b + 10, -span, -span + 4, -18, 5));
    batch(outlet, [
      profile(a - 10, b + 10, -2, 2, -18, 5),
      profile(a - 10, a, -span + 4, -2, -18, 5),
      profile(b, b + 10, -span + 4, -2, -18, 5),
    ], outlet.material);
    const seam = (-span + 4 - 2) / 2;
    const sweep = Math.PI / 3;
    const frontLeaf = piece(outlet, profile(a, b, -span + 4, seam, -18, -15), outlet.material);
    const rearLeaf = piece(outlet, profile(a, b, seam, -2, -18, -15), outlet.material);
    const brace = [profile(a + 5, b - 5, -span + 17, -span + 20, -8, -6)];
    for (let k = 0; k <= 10; k++) {
      const x = a + 7 + k * (b - a - 14) / 10;
      brace.push(profile(x - 1, x + 1, -span + 16, -span + 21, -15, -8));
    }
    batch(frontLeaf, brace, frontLeaf.material);
    const shaft = u => new T.Vector3(0, u, -18).applyAxisAngle(new T.Vector3(...X), slope)
      .add(new T.Vector3(0, rear, z));
    for (const [blade, u] of [[frontLeaf, seam], [rearLeaf, -2]]) {
      const m = local(outlet).multiply(new T.Matrix4().makeTranslation(shaft(u)));
      const inverse = m.clone().invert();
      vanes.push((t) => {
        if (t <= 0) blade.matrix.identity();
        else blade.matrix.copy(m).multiply(new T.Matrix4().makeRotationX(Math.min(t, 1) * sweep)).multiply(inverse);
        blade.matrix.decompose(blade.position, blade.quaternion, blade.scale);
        blade.updateMatrixWorld(true);
      });
    }
    const air = resolved.effects.find(({ spec }) => spec.key === 'ilp');
    if (air) {
      // Start between the two blades and follow their open tangent.
      const mid = shaft(seam).lerp(shaft(-2), .5);
      air.spec = { ...air.spec, pitch: slope + sweep, emitter: { x: [a,b], y: mid.y, z: mid.z } };
    }
  }
  function handle(key, fraction) {
    for (const turn of grips.get(key) ?? []) turn(Math.min(1, Math.max(0, fraction * 3)));
  }
  for (const key of grips.keys()) handle(key, 0);
  return {
    handle,
    outlet,
    air(t) {
      for (const turn of vanes) turn(t);
    },
    dispose() {
      for (const fn of undo.reverse()) fn();
    },
  };
}
