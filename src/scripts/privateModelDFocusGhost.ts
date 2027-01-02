import { BackSide, Box3, DoubleSide, FrontSide, Mesh, MeshBasicMaterial, Plane, Vector3, type Material, type Object3D } from 'three';

/**
 * D-focus presentation (owner 22.11.2026): the D apartment (or one D floor)
 * at full strength, everything else as a very faint reference.
 * Presentation only: the GLB, its nodes, source materials and metadata are
 * not changed; every swap is restored by `restore()`.
 *
 * The focus box is world X/Z (viewer Y up) plus an optional height band for
 * the floor views. Meshes inside stay untouched, meshes without source clipping share ONE faint
 * material. Clipped source materials use a cached faint variant per source
 * (not per mesh), preserving source clips without restoring shader bloat.
 * Only large meshes that cross the box (roof,
 * terrain, two-storey walls) are split with local clipping planes.
 */
export type DFootprint = {
  x0: number; x1: number; z0: number; z1: number; y0?: number; y1?: number;
  /**
   * Architectural cut only: thin horizontal planes (ceilings) at least 1 m wide in plan whose
   * underside lies at or above this height are faint context, wherever the cut height is.
   */
  ceilingFromY?: number;
  /**
   * Architectural cut only: small thin parts (< 1.2 m in plan) whose underside rests on the cut,
   * up to this much above it, stay whole inside D (ceiling-high wardrobe tops).
   */
  restingTopOverCut?: number;
  /**
   * Owner 30.12.2026 17.40 ("Koko D, katto piilossa" hides the roof, the attic and the D 2F
   * ceilings): parts whose underside lies at or above this height are hidden, not faint, and a
   * part crossing the cut inside D in plan keeps no faint remainder above it.
   */
  hideFromY?: number;
  /**
   * Astra D-Y-3012-KUVAT16 1/3 (owner 30.12.2026 17.40, one D|C wall): in "Koko D, katto piilossa"
   * the options' `faintRegion` hook may draw named neighbour masses faint inside their own clip
   * region only, before the overlap classification.
   */
  faintRegions?: boolean;
};

/** R22/R31 D-scoped objects (ylisViewScope D, active) span this world box. */
export const D_FOOTPRINT_FALLBACK: DFootprint = Object.freeze({ x0: -0.4, x1: 6.75, z0: -11.1, z1: 6.2 });
/**
 * D storey split in world Y (R22/R31 D scope): 1F content tops at 2.43 m and
 * 1F walls at 2.76 m; the 2F floor surfaces lie at 2.76 m (owner 29.11.2026 15.53:
 * "D alakerta" showed the 2F floor at full strength). The split lies just below
 * the floor surface: 1F = below it, 2F = from it upwards (the välipohja between
 * the 1F ceiling and the 2F floor is faint context in the 2F view).
 */
export const D_STOREY_SPLIT_Y = 2.755;
/** Meshes at least this long (m) are split at the focus box instead of classified whole. */
export const D_FOCUS_SPLIT_MIN_SIZE = 2.5;
/**
 * Outside small parts (fixtures, pipes, screws of the faint context) are left
 * out instead of drawn at 10 %: they add draw calls but no readable context.
 */
export const D_FOCUS_HIDE_MAX_SIZE = 0.8;
/**
 * Owner 29.11.2026 23.38 (flicker on the D/C party wall at x 6.50 in "D alakerta"): clip planes
 * sit this far (m) outside the footprint so no model face lies exactly on a clip plane.
 */
export const D_FOCUS_CLIP_EPSILON = 0.004;

const renderableMesh = (object: Object3D): object is Mesh =>
  (object as Mesh).isMesh === true && !!(object as Mesh).geometry;

/**
 * Footprint from the loaded scene's own D scope (userData.ylisViewScope, the
 * same source-bound contract the D views use). Falls back to the measured box
 * when the scope is missing or implausible.
 */
export const dFootprintFromScope = (root: Object3D, pad = 0.25): DFootprint => {
  const box = new Box3(), part = new Box3();
  root.updateMatrixWorld(true);
  root.traverse((object) => {
    const scope = object.userData?.ylisViewScope;
    if (scope?.apartmentScope !== 'D' || scope?.phaseScope !== 'ACTIVE_IN_SELECTED_WORKTEST') return;
    object.traverse((child) => {
      if (!renderableMesh(child)) return;
      if (!child.geometry.boundingBox) child.geometry.computeBoundingBox();
      part.copy(child.geometry.boundingBox!).applyMatrix4(child.matrixWorld);
      box.union(part);
    });
  });
  if (box.isEmpty()) return D_FOOTPRINT_FALLBACK;
  const w = box.max.x - box.min.x, d = box.max.z - box.min.z;
  if (!(w > 3 && w < 12 && d > 6 && d < 26)) return D_FOOTPRINT_FALLBACK;
  return { x0: box.min.x - pad, x1: box.max.x + pad, z0: box.min.z - pad, z1: box.max.z + pad };
};

/**
 * Architectural cut heights of the storey views (owner 29.11.2026 16.17), used when
 * "Talotekniikka korostettuna" is off: 1F walls end at the 1F ceiling height (2.43 m), so the
 * partitions are at one height and the balcony slab is faint; the ceilings themselves (sauna
 * 2.42, bathroom and rooms 2.43) are faint as thin planes (`ceilingFromY`). Owner 29.11.2026
 * 21.11: a 2.40 cut opened the tops of the ceiling-high wardrobes (tops 2.43-2.45), so small
 * furniture tops resting on the cut stay whole. 2F is cut just below the 2F ceiling (5.28 m) so
 * the walls end without attic/roof structures (roof walks faint, skylight wells faint).
 */
export const D_STOREY_CUT_1F_Y = 2.43;
export const D_STOREY_CUT_2F_Y = 5.24;
/** Ceilings (thin, >= 1 m planes) from these heights are faint in the architectural cut. */
export const D_STOREY_CEILING_1F_FROM_Y = 2.30;
export const D_STOREY_CEILING_2F_FROM_Y = 5.0;
/** Thin horizontal parts up to this thick and this wide count as planes / furniture tops. */
const THIN_PLANE_Y = 0.06;
const CEILING_MIN_PLAN = 1.0;
const FURNITURE_TOP_MAX_PLAN = 1.2;
/** 1F wardrobe tops reach 2.45 m; the 2F ceiling (5.28) is too close to its cut for this rule. */
export const D_STOREY_1F_RESTING_TOP_OVER_CUT = 0.05;

/**
 * The same footprint limited to one D storey. With `technical` the bands stay open towards the
 * välipohja/attic (technical routes there belong to the storey's review); without it the
 * architectural cut applies.
 */
/**
 * Owner 30.12.2026 17.40: "Koko D, katto piilossa" = the whole D apartment cut just below the 2F
 * ceiling (as the 2F architectural cut), with the roof, the attic and the 2F ceilings hidden;
 * the other apartments below the cut stay faint context.
 */
export const dApartmentOpenFootprint = (f: DFootprint): DFootprint => ({
  ...f, y0: undefined, y1: D_STOREY_CUT_2F_Y,
  ceilingFromY: D_STOREY_CEILING_2F_FROM_Y, hideFromY: D_STOREY_CEILING_2F_FROM_Y,
});

export const dStoreyFootprint = (f: DFootprint, storey: '1F' | '2F', technical = true): DFootprint =>
  storey === '1F'
    ? technical
      ? { ...f, y0: undefined, y1: D_STOREY_SPLIT_Y }
      : {
        ...f, y0: undefined, y1: D_STOREY_CUT_1F_Y,
        ceilingFromY: D_STOREY_CEILING_1F_FROM_Y, restingTopOverCut: D_STOREY_1F_RESTING_TOP_OVER_CUT,
      }
    : technical
      ? { ...f, y0: D_STOREY_SPLIT_Y, y1: undefined }
      : { ...f, y0: D_STOREY_SPLIT_Y, y1: D_STOREY_CUT_2F_Y, ceilingFromY: D_STOREY_CEILING_2F_FROM_Y };

/**
 * Architectural cut refinements for one mesh box: 'outside' for a ceiling plane, 'inside' for a
 * small furniture top resting on the cut (inside D in plan), null = the ordinary classification.
 */
export const architecturalCutMode = (box: Box3, f: DFootprint): 'inside' | 'outside' | null => {
  if (!Number.isFinite(f.ceilingFromY)) return null;
  const sx = box.max.x - box.min.x, sy = box.max.y - box.min.y, sz = box.max.z - box.min.z;
  if (sy > THIN_PLANE_Y) return null;
  if (Math.min(sx, sz) >= CEILING_MIN_PLAN && box.min.y >= f.ceilingFromY! - 1e-4 &&
      box.max.y <= (f.y1 ?? Infinity) + 0.1) return 'outside';
  if (Number.isFinite(f.y1) && Number.isFinite(f.restingTopOverCut) &&
      Math.max(sx, sz) < FURNITURE_TOP_MAX_PLAN &&
      box.min.y >= f.y1! - 0.01 && box.min.y <= f.y1! + f.restingTopOverCut!) {
    const cx = (box.min.x + box.max.x) / 2, cz = (box.min.z + box.max.z) / 2;
    return cx >= f.x0 && cx <= f.x1 && cz >= f.z0 && cz <= f.z1 ? 'inside' : null;
  }
  return null;
};

const span = (lo: number, hi: number, a: number | undefined, b: number | undefined) => {
  // A flat extent (single-plane wall, window glass, facade face, floor) is
  // inside when its plane lies within the range. Owner 22.11.2026 14.46: 154
  // planar R31 meshes (walls, windows) were measured as 0 % inside and faded.
  if (hi - lo < 1e-3) return lo >= (a ?? -Infinity) - 1e-4 && lo <= (b ?? Infinity) + 1e-4 ? 1 : 0;
  const size = hi - lo;
  const o = Math.max(0, Math.min(hi, b ?? Infinity) - Math.max(lo, a ?? -Infinity));
  return Math.min(1, o / size);
};

/** Fraction of a mesh's bbox that lies inside the focus box. */
export const footprintOverlap = (box: Box3, f: DFootprint) =>
  span(box.min.x, box.max.x, f.x0, f.x1) * span(box.min.z, box.max.z, f.z0, f.z1) *
  span(box.min.y, box.max.y, f.y0, f.y1);

const insideCenter = (box: Box3, f: DFootprint) => {
  const c = box.getCenter(new Vector3());
  return c.x >= f.x0 && c.x <= f.x1 && c.z >= f.z0 && c.z <= f.z1 &&
    c.y >= (f.y0 ?? -Infinity) && c.y <= (f.y1 ?? Infinity);
};

type Snapshot = {
  material: Material | Material[];
  visible: boolean;
  raycast: Mesh['raycast'];
  ownRaycast: boolean;
  suppressEdges: unknown;
  hadSuppressEdges: boolean;
  ghostChild: Mesh | null;
  capChild?: Mesh | null;
  temporary: Material[];
};

/**
 * Owner 29.11.2026 21.39 ("väliseinissä voisi olla täyte tai siis niin että sisään ei näe"):
 * in the architectural storey cut a cut wall shows a flat section fill instead of its hollow
 * inside. The kept part draws its front faces only; the inside (back faces) of the same clipped
 * geometry is drawn in one unlit fill colour.
 */
export const D_SECTION_FILL_COLOR = 0xcfcac1;

const noRaycast: Mesh['raycast'] = () => {};

/**
 * Owner 22.11.2026 15.14: dashed lines and review aids are hidden by default
 * in the D views. `hideObject` names those source roots (schematic, assumed
 * routes, review guides); their meshes are left out and restored on exit.
 */
export type DFocusGhostOptions = {
  hideObject?: (object: Object3D) => boolean;
  // Thin finishes can expose their back faces outdoors. Never cap them as walls.
  isFinish?: (mesh: Mesh) => boolean;
  /**
   * Owner 6.12.2026 15.27 ("tikkaiden osat voisi himmentää tässä näkymässä"): exterior parts that
   * are not part of the storey (the west gable ladder and its wall brackets) are faint context in
   * the storey views (footprint with a height band), whatever their position in plan.
   */
  storeyFaint?: (object: Object3D) => boolean;
  /**
   * Keep-region clip planes for a mesh that must be faint context only (never split, no section
   * fill, no kept part), or null for the ordinary classification. Used with `faintRegions`.
   */
  faintRegion?: (mesh: Mesh, worldBox: Box3) => Plane[] | null;
};

export const createDFocusGhost = (opacity = 0.1, options: DFocusGhostOptions = {}) => {
  const snapshots = new Map<Mesh, Snapshot>();
  const finishes: Mesh[] = [];
  const level = Math.max(0.03, Math.min(0.3, opacity));
  // Owner 29.11.2026 21.11 ("ensimmäisen kerroksen seinissä on paljon vilkkumista"): a faint
  // surface coplanar with a kept one (C mass on the D/C party wall, split walls) z-fought it.
  // The faint layer is pushed slightly back in depth so a kept surface always wins.
  const ghostBase = {
    color: 0xa9b6bf, transparent: true, opacity: level, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 4,
  };
  // One shared faint material for everything outside: a single shader program.
  const ghost = new MeshBasicMaterial(ghostBase);
  let ghostClipped: MeshBasicMaterial | null = null;
  const sourceClippedGhosts = new Map<Material, MeshBasicMaterial>();
  const sourceClippedOutside = new Map<Material, MeshBasicMaterial>();

  // Preserve original source clipping while keeping unclipped objects on the
  // shared fast path. Cache special materials by original source identity.
  const ghostForSource = (source: Material, focusClips: Plane[] | null): MeshBasicMaterial => {
    const originalClips = source.clippingPlanes ?? [];
    if (!originalClips.length) return focusClips ? ghostClipped! : ghost;
    const cache = focusClips ? sourceClippedOutside : sourceClippedGhosts;
    let material = cache.get(source);
    if (!material) {
      material = new MeshBasicMaterial({
        ...ghostBase,
        clippingPlanes: focusClips ? [...originalClips, ...focusClips] : [...originalClips],
        clipIntersection: focusClips ? true : source.clipIntersection,
      });
      if (focusClips) {
        // A single Three.js clipIntersection=true mixes ALL supplied planes into
        // one intersection. That leaks source-clipped fragments outside D and
        // leaves a faint duplicate INSIDE D. Instead the discard predicate must
        // be (original source clips) OR (inside the D focus volume).
        // Keep one cached material per original source, never one per mesh.
        const sourceCount = originalClips.length;
        const focusCount = focusClips.length;
        const localCount = sourceCount + focusCount;
        const sourceIntersection = source.clipIntersection;
        material.onBeforeCompile = (shader) => {
          const include = '#include <clipping_planes_fragment>';
          if (!shader.fragmentShader.includes(include)) {
            throw new Error('D-focus mixed clipping: Three.js clipping shader chunk missing');
          }
          const sourcePredicate = sourceIntersection
            ? 'sourceRejected = sourceRejected && rejected;'
            : 'sourceRejected = sourceRejected || rejected;';
          // Three.js places global renderer clips BEFORE the local material clips.
          // Global clips are always rejected as a union; local source clips
          // keep their own union/intersection, then the D box is intersected.
          shader.fragmentShader = shader.fragmentShader.replace(include, `
#if NUM_CLIPPING_PLANES > 0
  vec4 plane;
  for (int i = 0; i < NUM_CLIPPING_PLANES - ${localCount}; i++) {
    plane = clippingPlanes[i];
    if (dot(vClipPosition, plane.xyz) > plane.w) discard;
  }
  bool sourceRejected = ${sourceIntersection ? 'true' : 'false'};
  for (int i = NUM_CLIPPING_PLANES - ${localCount};
       i < NUM_CLIPPING_PLANES - ${focusCount}; i++) {
    plane = clippingPlanes[i];
    bool rejected = dot(vClipPosition, plane.xyz) > plane.w;
    ${sourcePredicate}
  }
  if (sourceRejected) discard;
  bool insideD = true;
  for (int i = NUM_CLIPPING_PLANES - ${focusCount}; i < NUM_CLIPPING_PLANES; i++) {
    plane = clippingPlanes[i];
    insideD = insideD && (dot(vClipPosition, plane.xyz) > plane.w);
  }
  if (insideD) discard;
#endif
`);
        };
        // A changed source/focus plane count needs its own compiled program.
        // Plane positions remain uniforms and do not multiply shader variants.
        material.customProgramCacheKey = () =>
          `d-focus-mixed-clip-v1:${sourceCount}:${focusCount}:${sourceIntersection ? 'I' : 'U'}`;
      }
      cache.set(source, material);
    }
    return material;
  };

  // A context copy is never a control surface. Test the actual retained
  // mesh and the anchor against the same planes as the renderer.
  let focusPlanes: Plane[] = [];
  const allowsInteraction = (owners: Object3D[], point: Vector3) => {
    if (!focusPlanes.length) return true;
    if (focusPlanes.some(plane => plane.distanceToPoint(point) < 0)) return false;
    const retained = (o: Object3D): boolean => {
      if (!o.visible || o.raycast === noRaycast) return false;
      if (renderableMesh(o)) {
        const materials = Array.isArray(o.material) ? o.material : [o.material];
        if (materials.some(m => m.visible && m.opacity > 0 &&
          !m.clippingPlanes?.some(plane => plane.distanceToPoint(point) < 0))) return true;
      }
      return o.children.some(retained);
    };
    return owners.some(o => {
      for (let parent = o.parent; parent; parent = parent.parent) if (!parent.visible) return false;
      return retained(o);
    });
  };
  const restore = () => {
    focusPlanes = [];
    for (const [mesh, s] of snapshots) {
      mesh.material = s.material;
      mesh.visible = s.visible;
      if (s.ownRaycast) mesh.raycast = s.raycast;
      else delete (mesh as any).raycast;
      if (s.hadSuppressEdges) mesh.userData.viewerSuppressEdgeOverlay = s.suppressEdges;
      else delete mesh.userData.viewerSuppressEdgeOverlay;
      if (s.ghostChild) mesh.remove(s.ghostChild);
      if (s.capChild) mesh.remove(s.capChild);
      for (const material of s.temporary) material.dispose();
    }
    snapshots.clear();
    finishes.length = 0;
    ghostClipped?.dispose();
    ghostClipped = null;
    for (const cache of [sourceClippedGhosts, sourceClippedOutside]) {
      for (const material of cache.values()) material.dispose();
      cache.clear();
    }
  };

  /** Apply to the visible meshes under `root`. Returns counts for QA. */
  let last: { root: Object3D; footprint: DFootprint } | null = null;
  const apply = (root: Object3D, footprint: DFootprint) => {
    restore();
    last = { root, footprint };
    root.updateMatrixWorld(true);
    // The clip box is the footprint grown by D_FOCUS_CLIP_EPSILON: a face lying exactly on a box
    // side (the D/C party wall face at x 6.50, wall tops at the 2.43 cut) is then wholly kept
    // instead of being split per pixel between the kept part and the faint remainder.
    const e = D_FOCUS_CLIP_EPSILON;
    const bx0 = footprint.x0 - e, bx1 = footprint.x1 + e, bz0 = footprint.z0 - e, bz1 = footprint.z1 + e;
    const keepInside = [
      new Plane(new Vector3(1, 0, 0), -bx0),
      new Plane(new Vector3(-1, 0, 0), bx1),
      new Plane(new Vector3(0, 0, 1), -bz0),
      new Plane(new Vector3(0, 0, -1), bz1),
    ];
    // Faint remainder: clipIntersection clips only where every plane clips (= inside the box).
    const clipInside = [
      new Plane(new Vector3(-1, 0, 0), bx0),
      new Plane(new Vector3(1, 0, 0), -bx1),
      new Plane(new Vector3(0, 0, -1), bz0),
      new Plane(new Vector3(0, 0, 1), -bz1),
    ];
    if (Number.isFinite(footprint.y0)) {
      keepInside.push(new Plane(new Vector3(0, 1, 0), -(footprint.y0! - e)));
      clipInside.push(new Plane(new Vector3(0, -1, 0), footprint.y0! - e));
    }
    if (Number.isFinite(footprint.y1)) {
      keepInside.push(new Plane(new Vector3(0, -1, 0), footprint.y1! + e));
      clipInside.push(new Plane(new Vector3(0, 1, 0), -(footprint.y1! + e)));
    }
    focusPlanes = keepInside;
    ghostClipped = new MeshBasicMaterial({ ...ghostBase, clippingPlanes: clipInside, clipIntersection: true });
    const meshes: Mesh[] = [];
    root.traverseVisible((object) => { if (renderableMesh(object)) meshes.push(object); });
    const box = new Box3(), size = new Vector3();
    let inside = 0, outside = 0, split = 0, hidden = 0, aids = 0;
    const aidMemo = new Map<Object3D, boolean>();
    const isAid = (object: Object3D | null): boolean => {
      if (!options.hideObject || !object || object === root) return false;
      const known = aidMemo.get(object);
      if (known !== undefined) return known;
      const value = options.hideObject(object) || isAid(object.parent);
      aidMemo.set(object, value);
      return value;
    };
    const storeyView = Number.isFinite(footprint.y0) || Number.isFinite(footprint.y1);
    const faintMemo = new Map<Object3D, boolean>();
    const isStoreyFaint = (object: Object3D | null): boolean => {
      if (!storeyView || !options.storeyFaint || !object || object === root) return false;
      const known = faintMemo.get(object);
      if (known !== undefined) return known;
      const value = options.storeyFaint(object) || isStoreyFaint(object.parent);
      faintMemo.set(object, value);
      return value;
    };
    const bulkBySource = new Map<Material, Material>();
    const finishBySource = new Map<Material, Material>();
    const capBySource = new Map<Material, MeshBasicMaterial>();
    for (const mesh of meshes) {
      if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
      box.copy(mesh.geometry.boundingBox!).applyMatrix4(mesh.matrixWorld);
      if (isAid(mesh)) {
        snapshots.set(mesh, {
          material: mesh.material, visible: mesh.visible, raycast: mesh.raycast,
          ownRaycast: Object.prototype.hasOwnProperty.call(mesh, 'raycast'),
          suppressEdges: mesh.userData.viewerSuppressEdgeOverlay,
          hadSuppressEdges: Object.prototype.hasOwnProperty.call(mesh.userData, 'viewerSuppressEdgeOverlay'),
          ghostChild: null, temporary: [],
        });
        mesh.visible = false;
        aids += 1;
        continue;
      }
      // The ceiling band can contain real fittings below the cut. Only
      // verified finishes may cross it. Keep hiding ceilings and attic.
      const finish = options.isFinish?.(mesh);
      if (Number.isFinite(footprint.hideFromY) && box.min.y >= footprint.hideFromY! - 1e-4 &&
          !(finish && box.min.y < (footprint.y1 ?? -Infinity) - 1e-4)) {
        snapshots.set(mesh, {
          material: mesh.material, visible: mesh.visible, raycast: mesh.raycast,
          ownRaycast: Object.prototype.hasOwnProperty.call(mesh, 'raycast'),
          suppressEdges: mesh.userData.viewerSuppressEdgeOverlay,
          hadSuppressEdges: Object.prototype.hasOwnProperty.call(mesh.userData, 'viewerSuppressEdgeOverlay'),
          ghostChild: null, temporary: [],
        });
        mesh.userData.viewerSuppressEdgeOverlay = true;
        mesh.visible = false;
        hidden += 1;
        continue;
      }
      const region = footprint.faintRegions && options.faintRegion ? options.faintRegion(mesh, box) : null;
      if (region) {
        snapshots.set(mesh, {
          material: mesh.material, visible: mesh.visible, raycast: mesh.raycast,
          ownRaycast: Object.prototype.hasOwnProperty.call(mesh, 'raycast'),
          suppressEdges: mesh.userData.viewerSuppressEdgeOverlay,
          hadSuppressEdges: Object.prototype.hasOwnProperty.call(mesh.userData, 'viewerSuppressEdgeOverlay'),
          ghostChild: null, temporary: [],
        });
        const snapshot = snapshots.get(mesh)!;
        const faint = (m: Material) => {
          const c = new MeshBasicMaterial({ ...ghostBase, clippingPlanes: [...(m.clippingPlanes ?? []), ...region], clipIntersection: false });
          snapshot.temporary.push(c);
          return c;
        };
        mesh.material = Array.isArray(mesh.material) ? mesh.material.map(faint) : faint(mesh.material);
        mesh.userData.viewerSuppressEdgeOverlay = true;
        mesh.raycast = noRaycast;
        outside += 1;
        continue;
      }
      const overlap = footprintOverlap(box, footprint);
      const large = Math.max(...box.getSize(size).toArray()) >= D_FOCUS_SPLIT_MIN_SIZE;
      let mode = isStoreyFaint(mesh) ? 'outside' : architecturalCutMode(box, footprint) ?? (overlap >= 0.98 ? 'inside'
        : overlap <= 0.02 ? 'outside'
          : large ? 'split'
            : insideCenter(box, footprint) ? 'inside' : 'outside');
      // Hidden-above cut: a part inside D that pokes above the cut (the 2F D|C wall ends at
      // 5.28/5.29 m, 98.4 % inside) is clipped at the same height as everything else.
      if (Number.isFinite(footprint.hideFromY) && Number.isFinite(footprint.y1) &&
          (mode === 'inside' || (finish && overlap > 0)) &&
          box.max.y > footprint.y1! + D_FOCUS_CLIP_EPSILON) mode = 'split';
      if (mode === 'inside') { inside += 1; continue; }
      const snapshot: Snapshot = {
        material: mesh.material,
        visible: mesh.visible,
        raycast: mesh.raycast,
        ownRaycast: Object.prototype.hasOwnProperty.call(mesh, 'raycast'),
        suppressEdges: mesh.userData.viewerSuppressEdgeOverlay,
        hadSuppressEdges: Object.prototype.hasOwnProperty.call(mesh.userData, 'viewerSuppressEdgeOverlay'),
        ghostChild: null,
        temporary: [],
      };
      snapshots.set(mesh, snapshot);
      mesh.userData.viewerSuppressEdgeOverlay = true;
      if (mode === 'outside' && Math.max(...box.getSize(size).toArray()) < D_FOCUS_HIDE_MAX_SIZE) {
        mesh.visible = false;
        hidden += 1;
        continue;
      }
      if (mode === 'outside') {
        mesh.material = Array.isArray(mesh.material)
          ? mesh.material.map((m) => ghostForSource(m, null)) : ghostForSource(mesh.material, null);
        mesh.raycast = noRaycast;
        outside += 1;
        continue;
      }
      // Crossing the box: the D part keeps its look (one clipped clone per
      // source material, shared between meshes), the rest is the faint material.
      const sectionFill = !finish && Number.isFinite(footprint.ceilingFromY);
      const keptBySource = finish ? finishBySource : bulkBySource;
      if (finish && !snapshot.suppressEdges) finishes.push(mesh);
      const keep = (m: Material) => {
        let c = keptBySource.get(m);
        if (!c) {
          c = m.clone();
          c.clippingPlanes = [...(m.clippingPlanes ?? []), ...keepInside];
          c.clipIntersection = false;
          if (sectionFill && c.side === DoubleSide) c.side = FrontSide;
          keptBySource.set(m, c);
          snapshot.temporary.push(c);
        }
        return c;
      };
      const cap = (m: Material) => {
        let c = capBySource.get(m);
        if (!c) {
          c = new MeshBasicMaterial({
            color: D_SECTION_FILL_COLOR, side: BackSide,
            clippingPlanes: [...(m.clippingPlanes ?? []), ...keepInside], clipIntersection: false,
          });
          capBySource.set(m, c);
          snapshot.temporary.push(c);
        }
        return c;
      };
      const originalMaterial = mesh.material;
      mesh.material = Array.isArray(originalMaterial) ? originalMaterial.map(keep) : keep(originalMaterial);
      // Hidden-above cut: a part wholly inside D in plan only crosses the cut height, so its
      // remainder is above the cut and stays hidden (no faint attic/gable over D).
      const planInside = span(box.min.x, box.max.x, footprint.x0, footprint.x1) *
        span(box.min.z, box.max.z, footprint.z0, footprint.z1) >= 0.98;
      if (Number.isFinite(footprint.hideFromY) && planInside) {
        if (sectionFill) {
          const fill = new Mesh(mesh.geometry, Array.isArray(originalMaterial) ? originalMaterial.map(cap) : cap(originalMaterial));
          fill.name = `${mesh.name}__D_SECTION_FILL`;
          fill.userData = { viewerSuppressEdgeOverlay: true, dFocusSectionFill: true };
          fill.raycast = noRaycast;
          fill.renderOrder = mesh.renderOrder;
          mesh.add(fill);
          snapshot.capChild = fill;
        }
        split += 1;
        continue;
      }
      const child = new Mesh(mesh.geometry, Array.isArray(originalMaterial)
        ? originalMaterial.map((m) => ghostForSource(m, clipInside)) : ghostForSource(originalMaterial, clipInside));
      child.name = `${mesh.name}__D_FOCUS_GHOST`;
      child.userData = { viewerSuppressEdgeOverlay: true, dFocusGhost: true };
      child.raycast = noRaycast;
      child.renderOrder = mesh.renderOrder;
      mesh.add(child);
      snapshot.ghostChild = child;
      if (sectionFill) {
        const fill = new Mesh(mesh.geometry, Array.isArray(originalMaterial) ? originalMaterial.map(cap) : cap(originalMaterial));
        fill.name = `${mesh.name}__D_SECTION_FILL`;
        fill.userData = { viewerSuppressEdgeOverlay: true, dFocusSectionFill: true };
        fill.raycast = noRaycast;
        fill.renderOrder = mesh.renderOrder;
        mesh.add(fill);
        snapshot.capChild = fill;
      }
      split += 1;
    }
    return { inside, outside, split, hidden, aids };
  };

  /**
   * Re-run the last focus after another presentation changed materials underneath it. Callers
   * restore() first, change their own materials, then reapply(), so each layer restores in stack
   * order (owner 30.11.2026: Talotekniikka off left D-roof parts faint).
   */
  const reapply = () => (last ? apply(last.root, last.footprint) : null);
  return {
    apply, restore, reapply, finishes, allowsInteraction,
    get active() { return snapshots.size > 0; },
    get planes() { return focusPlanes; },
  };
};
