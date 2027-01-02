import test from 'node:test';
import assert from 'node:assert/strict';
import { DoubleSide, BackSide, Box3, BoxGeometry, Group, Mesh, MeshStandardMaterial, Vector3 } from 'three';
import { createDFocusGhost, dApartmentOpenFootprint, dFootprintFromScope, footprintOverlap, dStoreyFootprint, architecturalCutMode, D_SECTION_FILL_COLOR, D_FOCUS_CLIP_EPSILON, D_STOREY_SPLIT_Y, D_STOREY_CUT_1F_Y, D_STOREY_CUT_2F_Y, D_FOOTPRINT_FALLBACK } from '../../src/scripts/privateModelDFocusGhost.ts';

const meshAt = (x, z, sx = 1, sz = 1, scope) => {
  const m = new Mesh(new BoxGeometry(sx, 1, sz), new MeshStandardMaterial());
  m.position.set(x, 0.5, z);
  if (scope) m.userData.ylisViewScope = scope;
  return m;
};
const F = { x0: 0, x1: 6, z0: -10, z1: 5 };

test('overlap fraction of a horizontal box against the D footprint', () => {
  assert.equal(footprintOverlap(new Box3(new Vector3(1, 0, -1), new Vector3(2, 1, 0)), F), 1);
  assert.equal(footprintOverlap(new Box3(new Vector3(10, 0, -1), new Vector3(12, 1, 0)), F), 0);
  assert.ok(Math.abs(footprintOverlap(new Box3(new Vector3(-6, 0, -1), new Vector3(6, 1, 0)), F) - 0.5) < 1e-9);
  // Planar meshes (zero thickness) inside the footprint are fully inside.
  assert.equal(footprintOverlap(new Box3(new Vector3(1, 0, -10), new Vector3(3, 2, -10)), F), 1);
  assert.equal(footprintOverlap(new Box3(new Vector3(0, 0, -5), new Vector3(0, 2, 0)), F), 1);
  assert.equal(footprintOverlap(new Box3(new Vector3(1, 0, -11), new Vector3(3, 2, -11)), F), 0);
});

test('inside stays, outside turns faint and unpickable, crossing meshes split; restore is exact', () => {
  const root = new Group();
  const inside = meshAt(3, 0), outside = meshAt(20, 0), across = meshAt(6, 0, 10, 1);
  root.add(inside, outside, across);
  const originals = [inside, outside, across].map((m) => m.material);
  const ghost = createDFocusGhost(0.1);
  const counts = ghost.apply(root, F);
  assert.deepEqual(counts, { inside: 1, outside: 1, split: 1, hidden: 0, aids: 0 });
  assert.equal(inside.material, originals[0]);
  assert.ok(outside.material.transparent && outside.material.opacity <= 0.1 && outside.material.depthWrite === false);
  assert.equal(outside.userData.viewerSuppressEdgeOverlay, true);
  const hits = []; outside.raycast({}, hits); assert.equal(hits.length, 0);
  assert.equal(across.material.clippingPlanes.length, 4);
  assert.equal(across.children.length, 1);
  assert.equal(across.children[0].material.clipIntersection, true);
  ghost.restore();
  assert.deepEqual([inside, outside, across].map((m) => m.material), originals);
  assert.equal(across.children.length, 0);
  assert.equal('viewerSuppressEdgeOverlay' in outside.userData, false);
  assert.equal(ghost.active, false);
});

test('footprint comes from the D scope, with a fallback for missing or implausible scope', () => {
  const root = new Group();
  const d = { apartmentScope: 'D', phaseScope: 'ACTIVE_IN_SELECTED_WORKTEST' };
  root.add(meshAt(0.5, -10, 1, 1, d), meshAt(6, 5, 1, 1, d), meshAt(30, 0));
  const f = dFootprintFromScope(root, 0);
  assert.deepEqual([f.x0, f.x1, f.z0, f.z1], [0, 6.5, -10.5, 5.5]);
  assert.deepEqual(dFootprintFromScope(new Group()), D_FOOTPRINT_FALLBACK);
});

test('outside meshes share one faint material; small crossing meshes are classified by their centre', () => {
  const root = new Group();
  const far1 = meshAt(20, 0), far2 = meshAt(30, 0);
  const tiny = new Mesh(new BoxGeometry(0.3, 0.3, 0.3), new MeshStandardMaterial());
  tiny.position.set(25, 0.2, 0);
  far2.material = new MeshStandardMaterial({ color: 0xff0000 });
  const smallEdge = meshAt(6.2, 0, 1, 1); // centre outside x1 = 6
  const smallIn = meshAt(5.8, 0, 1, 1); // centre inside
  root.add(far1, far2, smallEdge, smallIn, tiny);
  const ghost = createDFocusGhost(0.1);
  const counts = ghost.apply(root, F);
  assert.deepEqual(counts, { inside: 1, outside: 3, split: 0, hidden: 1, aids: 0 });
  assert.equal(tiny.visible, false);
  assert.equal(far1.material, far2.material, 'one shared ghost material');
  assert.equal(smallEdge.material, far1.material);
  ghost.restore();
  assert.equal(tiny.visible, true);
});

test('storey focus: 1F below the split, 2F above; a two-storey wall is split by height', () => {
  const f1 = dStoreyFootprint(F, '1F'), f2 = dStoreyFootprint(F, '2F');
  assert.equal(f1.y1, D_STOREY_SPLIT_Y);
  assert.ok(f2.y0 === D_STOREY_SPLIT_Y && f2.y1 === undefined);
  // Owner 29.11.2026 15.53: the 2F floor surface (flat at 2.76 m) belongs to 2F, not to the 1F view;
  // the välipohja (2.50-2.70) is context in the 2F view.
  assert.equal(footprintOverlap(new Box3(new Vector3(1, 2.76, -6), new Vector3(5, 2.76, -2)), f1), 0);
  assert.equal(footprintOverlap(new Box3(new Vector3(1, 2.76, -6), new Vector3(5, 2.76, -2)), f2), 1);
  assert.equal(footprintOverlap(new Box3(new Vector3(1, 2.50, -6), new Vector3(5, 2.66, -2)), f2), 0);
  assert.equal(footprintOverlap(new Box3(new Vector3(1, 2.42, -6), new Vector3(5, 2.42, -2)), f1), 1);
  const root = new Group();
  const wall = new Mesh(new BoxGeometry(5, 5.3, 0.2), new MeshStandardMaterial());
  wall.position.set(3, 2.65, -5);
  const upper = meshAt(3, -5); upper.position.y = 4;
  root.add(wall, upper);
  const ghost = createDFocusGhost(0.1);
  const counts = ghost.apply(root, f1);
  assert.deepEqual(counts, { inside: 0, outside: 1, split: 1, hidden: 0, aids: 0 });
  assert.equal(wall.material.clippingPlanes.length, 5);
  ghost.restore();
});

test('architectural storey cut (Talotekniikka off): 1F below the 1F ceilings, 2F below the 2F ceiling', () => {
  const a1 = dStoreyFootprint(F, '1F', false), a2 = dStoreyFootprint(F, '2F', false);
  assert.equal(a1.y1, D_STOREY_CUT_1F_Y);
  assert.equal(a2.y0, D_STOREY_SPLIT_Y);
  assert.equal(a2.y1, D_STOREY_CUT_2F_Y);
  const plane = (y) => new Box3(new Vector3(1, y, -6), new Vector3(5, y, -2));
  // Owner 29.11.2026 16.17: the sauna/bathroom ceilings (2.42-2.43) and the balcony slab are faint in 1F.
  assert.equal(architecturalCutMode(plane(2.43), a1), 'outside');
  assert.equal(architecturalCutMode(new Box3(new Vector3(3.9, 2.416, -1.9), new Vector3(6.25, 2.43, -0.27)), a1), 'outside');
  assert.equal(footprintOverlap(new Box3(new Vector3(1, 2.64, -6), new Vector3(5, 2.9, -2)), a1), 0);
  // Owner 29.11.2026 21.11: the ceiling-high wardrobe tops (2.43-2.45, 0.6 m deep) stay whole.
  assert.equal(architecturalCutMode(new Box3(new Vector3(5.7, 2.43, -8.14), new Vector3(6.3, 2.45, -7.18)), a1), 'inside');
  // Only in the architectural cut, and not for big planes or parts well above it.
  assert.equal(architecturalCutMode(new Box3(new Vector3(5.7, 2.43, -8.14), new Vector3(6.3, 2.45, -7.18)), dStoreyFootprint(F, '1F', true)), null);
  assert.equal(architecturalCutMode(new Box3(new Vector3(5.7, 2.60, -8.14), new Vector3(6.3, 2.62, -7.18)), a1), null);
  assert.equal(architecturalCutMode(new Box3(new Vector3(1, 0, -6), new Vector3(5, 2.43, -2)), a1), null);
  // 2F: small skylight trims at the ceiling (5.28) are not "resting tops"; the ceiling is faint.
  assert.equal(architecturalCutMode(new Box3(new Vector3(2, 5.28, -6), new Vector3(2.8, 5.30, -5.2)), a2), null);
  assert.equal(architecturalCutMode(plane(5.28), a2), 'outside');
  assert.equal(footprintOverlap(plane(0.0), a1), 1);
  // 2F: the ceiling (5.28) and the roof walks above it are faint; the 2F floor (2.76) stays.
  assert.equal(footprintOverlap(plane(5.28), a2), 0);
  assert.equal(footprintOverlap(plane(2.76), a2), 1);
  // With Talotekniikka the bands stay open to the välipohja and the attic.
  assert.equal(dStoreyFootprint(F, '1F', true).y1, D_STOREY_SPLIT_Y);
  assert.equal(dStoreyFootprint(F, '2F', true).y1, undefined);
});

test('Layerit transition rebinds underlying material without losing D ghost or exposing hidden meshes', () => {
  const root = new Group();
  const inside = meshAt(3, 0), outside = meshAt(20, 0), across = meshAt(6, 0, 10, 1);
  root.add(inside, outside, across);
  const original = outside.material;
  const dFocus = createDFocusGhost(0.1);
  dFocus.apply(root, F);
  assert.notEqual(outside.material, original);
  // The H-C integration restores the #2177 presentation before a Layers change.
  dFocus.restore();
  assert.equal(outside.material, original);
  const dimLayerMaterial = original.clone();
  dimLayerMaterial.transparent = true;
  dimLayerMaterial.opacity = 0.4;
  outside.material = dimLayerMaterial;
  across.visible = false;
  const counts = dFocus.apply(root, F);
  assert.deepEqual(counts, { inside: 1, outside: 1, split: 0, hidden: 0, aids: 0 });
  assert.ok(outside.material.transparent && Math.abs(outside.material.opacity - 0.1) < 1e-9 && outside.material.depthWrite === false);
  const hits = [];
  outside.raycast({}, hits);
  assert.equal(hits.length, 0);
  assert.equal(across.visible, false);
  dFocus.restore();
  assert.equal(outside.material, dimLayerMaterial);
  assert.equal(across.visible, false);
  dimLayerMaterial.dispose();
});

test('review aids (schematic, assumed routes, review guides) are left out and restored', () => {
  const root = new Group();
  const aidRoot = new Group();
  aidRoot.userData = { ylisTechRole: 'HISTORICAL_SCHEMATIC_REVIEW_GUIDE' };
  const aidMesh = meshAt(3, 0);
  aidRoot.add(aidMesh);
  const wall = meshAt(2, -2);
  root.add(aidRoot, wall);
  const ghost = createDFocusGhost(0.1, { hideObject: (o) => /SCHEMATIC/.test(o.userData?.ylisTechRole ?? '') });
  const counts = ghost.apply(root, F);
  assert.equal(counts.aids, 1);
  assert.equal(aidMesh.visible, false);
  assert.equal(wall.visible, true);
  ghost.restore();
  assert.equal(aidMesh.visible, true);
});

test('architectural 1F cut: walls end at the ceiling, ceilings faint, wardrobe tops whole, faint layer behind kept surfaces', () => {
  const a1 = dStoreyFootprint(F, '1F', false);
  const root = new Group();
  const wall = new Mesh(new BoxGeometry(5, 2.76, 0.2), new MeshStandardMaterial());
  wall.position.set(3, 1.38, -5);
  const ceiling = new Mesh(new BoxGeometry(5, 0.001, 8), new MeshStandardMaterial());
  ceiling.position.set(3, 2.43, -5);
  const wardrobeTop = new Mesh(new BoxGeometry(0.6, 0.02, 0.96), new MeshStandardMaterial());
  wardrobeTop.position.set(5, 2.44, -7.6);
  const wardrobeSide = new Mesh(new BoxGeometry(0.6, 2.45, 0.02), new MeshStandardMaterial());
  wardrobeSide.position.set(5, 1.225, -7.1);
  const originals = [wall, ceiling, wardrobeTop, wardrobeSide].map((m) => m.material);
  root.add(wall, ceiling, wardrobeTop, wardrobeSide);
  const ghost = createDFocusGhost(0.1);
  const counts = ghost.apply(root, a1);
  assert.deepEqual(counts, { inside: 2, outside: 1, split: 1, hidden: 0, aids: 0 });
  assert.equal(wardrobeTop.material, originals[2]);
  assert.equal(wardrobeSide.material, originals[3]);
  assert.ok(ceiling.material.transparent && ceiling.material.opacity <= 0.1);
  assert.equal(ceiling.material.polygonOffset, true);
  assert.ok(ceiling.material.polygonOffsetFactor > 0 && ceiling.material.polygonOffsetUnits > 0);
  assert.equal(wall.children[0].material.polygonOffset, true);
  assert.ok(wall.material.clippingPlanes.some((p) => p.normal.y === -1 && Math.abs(p.constant - (D_STOREY_CUT_1F_Y + D_FOCUS_CLIP_EPSILON)) < 1e-9));
  // Owner 29.11.2026 21.39: a cut wall is filled (back faces in one flat section colour), not hollow.
  assert.equal(wall.children.length, 2);
  assert.equal(wall.children[1].userData.dFocusSectionFill, true);
  assert.equal(wall.children[1].material.side, BackSide);
  assert.equal(wall.children[1].material.color.getHex(), D_SECTION_FILL_COLOR);
  assert.equal(wall.children[1].material.clippingPlanes.length, wall.material.clippingPlanes.length);
  ghost.restore();
  assert.equal(wall.children.length, 0);
  assert.deepEqual([wall, ceiling, wardrobeTop, wardrobeSide].map((m) => m.material), originals);
  // With Talotekniikka (no architectural cut) a split wall gets no section fill.
  const technical = createDFocusGhost(0.1);
  technical.apply(root, dStoreyFootprint(F, '1F', true));
  assert.ok(!wall.children.some((c) => c.userData.dFocusSectionFill));
  technical.restore();
});

test('no face that lies on the footprint boundary is cut by a clip plane (owner 29.11.2026 23.38)', () => {
  const ghost = createDFocusGhost(0.1);
  const root = new Group();
  // A long wall whose +x face lies exactly on x1 = 6 (the D/C party wall face) and a cut-height wall top.
  const party = new Mesh(new BoxGeometry(0.12, 2.76, 10), new MeshStandardMaterial());
  party.position.set(5.94, 1.38, -4);
  root.add(party);
  ghost.apply(root, dStoreyFootprint(F, '1F', false));
  const planes = party.material.clippingPlanes;
  const x1 = planes.find((p) => p.normal.x === -1);
  const top = planes.find((p) => p.normal.y === -1);
  // Every clip plane keeps a margin from the boundary faces (x = 6, y = 2.43).
  assert.ok(x1.constant - F.x1 >= D_FOCUS_CLIP_EPSILON - 1e-12);
  assert.ok(top.constant - D_STOREY_CUT_1F_Y >= D_FOCUS_CLIP_EPSILON - 1e-12);
  // The faint remainder uses the same grown box, so the boundary face is not drawn twice.
  const ghostPlanes = party.children[0].material.clippingPlanes;
  assert.ok(ghostPlanes.some((p) => p.normal.x === 1 && Math.abs(-p.constant - x1.constant) < 1e-12));
  ghost.restore();
});

test('restore -> other presentation swaps -> reapply keeps stack order (Talotekniikka toggle in D focus)', () => {
  const root = new Group();
  const outside = meshAt(20, 0), across = meshAt(6, 0, 10, 1);
  root.add(outside, across);
  const source = [outside, across].map((m) => m.material);
  const ghost = createDFocusGhost(0.1);
  assert.equal(ghost.reapply(), null);
  ghost.apply(root, F);
  // Talotekniikka on: D focus undone, review swaps its own material, D focus re-run on top.
  ghost.restore();
  const review = new MeshStandardMaterial({ transparent: true, opacity: 0.2 });
  for (const m of [outside, across]) m.material = review;
  assert.deepEqual(ghost.reapply(), { inside: 0, outside: 1, split: 1, hidden: 0, aids: 0 });
  // Talotekniikka off: same order back; the source materials return exactly.
  ghost.restore();
  assert.deepEqual([outside, across].map((m) => m.material), [review, review]);
  outside.material = source[0]; across.material = source[1];
  ghost.reapply();
  ghost.restore();
  assert.deepEqual([outside, across].map((m) => m.material), source);
});

test('storey views: the west gable ladder is faint context; the whole-D view keeps it (owner 6.12.2026 15.27)', () => {
  const root = new Group();
  const ladder = meshAt(0.2, -6, 1.4, 1.4); ladder.name = 'KP011_R40_R39_WEST_LADDER_V3_2F_UP_WORK_TEST';
  ladder.scale.set(1, 4, 1); ladder.position.y = 4;
  const wall = meshAt(3, 0); wall.position.y = 3.5;
  root.add(ladder, wall);
  const original = ladder.material;
  const faint = (o) => /^KP011_|_WEST_LADDER_/.test(o.name);
  const ghost = createDFocusGhost(0.1, { storeyFaint: faint });
  ghost.apply(root, dStoreyFootprint(F, '2F'));
  assert.notEqual(ladder.material, original);
  assert.ok(ladder.material.transparent && ladder.material.opacity <= 0.1);
  assert.equal(wall.material.transparent, false);
  ghost.restore();
  assert.equal(ladder.material, original);
  ghost.apply(root, F);
  assert.notEqual(ladder.material.opacity, 0.1);
  ghost.restore();
});

test('clipped finishes keep both faces and separate edges without changing a shared wall material', () => {
  const root = new Group();
  const finish = meshAt(5, -2, 4), wall = meshAt(5, -4, 4);
  const source = wall.material;
  source.side = DoubleSide;
  finish.material = source;
  root.add(wall, finish);
  const ghost = createDFocusGhost(.1, { isFinish: mesh => mesh === finish });
  ghost.apply(root, dStoreyFootprint(F, '1F', false));
  assert.deepEqual(ghost.finishes, [finish]);
  assert.equal(finish.material.side, DoubleSide);
  assert.ok(finish.material.clippingPlanes.length >= 5);
  assert.equal(finish.userData.viewerSuppressEdgeOverlay, true);
  assert.ok(!finish.children.some(c => c.userData.dFocusSectionFill));
  assert.ok(wall.children.some(c => c.userData.dFocusSectionFill));
  ghost.restore();
  assert.equal(ghost.finishes.length, 0);
  assert.equal(finish.material, source);
  assert.equal(finish.userData.viewerSuppressEdgeOverlay, undefined);
});

test('open D retains verified high fittings and clips glazing without an opaque section', () => {
  const root = new Group();
  const part = (lower, upper) => {
    const m = meshAt(2, 0, .4, .08);
    m.scale.y = upper - lower;
    m.position.y = (lower + upper) / 2;
    root.add(m);
    return m;
  };
  const grille = part(5.156, 5.206), valve = part(5.128, 5.272);
  const ceiling = part(5.10, 5.13), attic = part(5.30, 5.40);
  const glass = part(3.905, 5.285), original = glass.material;
  glass.material.side = DoubleSide;
  glass.material.transparent = true;
  glass.material.opacity = .25;
  // A copied panel can share the finish name across the party wall.
  const neighbour = part(3.905, 5.285);
  neighbour.position.x = F.x1 + .1999;
  const finishes = new Set([grille, valve, glass, attic, neighbour]);
  const focus = createDFocusGhost(.1, { isFinish: m => finishes.has(m) });
  focus.apply(root, dApartmentOpenFootprint(F));
  assert.equal(ceiling.visible, false);
  assert.equal(attic.visible, false);
  assert.equal(grille.visible, true);
  assert.equal(neighbour.material.opacity, .1);
  assert.ok(!focus.finishes.includes(neighbour));
  assert.equal(glass.material.side, DoubleSide);
  assert.equal(glass.material.opacity, .25);
  for (const mesh of [valve, glass]) {
    assert.ok(focus.finishes.includes(mesh));
    assert.equal(mesh.children.length, 0);
    assert.ok(mesh.material.clippingPlanes.some(p => p.normal.y === -1));
  }
  focus.restore();
  assert.equal(glass.material, original);
  assert.ok(root.children.every(m => m.visible));
});

test('a control needs a retained surface and an anchor inside the current cut', () => {
  const root = new Group(), parent = new Group();
  const local = meshAt(2, 0), neighbour = meshAt(20, 0), crossing = meshAt(6, 0, 10, 1);
  parent.add(local);
  root.add(parent, neighbour, crossing);
  const focus = createDFocusGhost(), inside = new Vector3(2, .5, 0);
  focus.apply(root, dStoreyFootprint(F, '1F', false));
  assert.equal(focus.allowsInteraction([parent], inside), true);
  assert.equal(focus.allowsInteraction([neighbour], inside), false);
  assert.equal(focus.allowsInteraction([crossing], new Vector3(7, .5, 0)), false);
  assert.equal(focus.allowsInteraction([crossing], new Vector3(2, 4, 0)), false);
  parent.visible = false;
  assert.equal(focus.allowsInteraction([local], inside), false);
  parent.visible = true;
  focus.apply(root, dStoreyFootprint(F, '2F', false));
  assert.equal(focus.allowsInteraction([parent], inside), false);
  focus.restore();
  assert.equal(focus.allowsInteraction([parent], inside), true);
});
