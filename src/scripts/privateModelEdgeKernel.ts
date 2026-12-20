// Same ordered edge calculation for direct rendering and the dedicated worker.
import * as THREE from 'three';
import { coveredBoundarySpans, createCoplanarFaceIndex, surfaceLookKey } from './privateModelHiddenSeamEdges';
import { findCoplanarTJunctionBoundaryIndexes } from './privateModelHi20CoplanarTJunctionEdges';
import { VIEWER_EDGE_CREASE_DEGREES } from './privateModelEdgeVisibility';

export function computeViewerEdges(meshes: any[], isC044TwoFloorPreview: boolean) {
  const stats: Record<string, string> = {};
  const vertexKey = (point: any) =>
    [point.x, point.y, point.z].map((value) => Math.round(value * 10000)).join(',');

  type UnifiedEdgeRecord = { a: any; b: any; normals: any[]; owners: number[]; dropOwners: Set<number> | null; selfSeams: boolean[] | null; probeFace: number };

  // Owner review 17.11 item 12: touching builder boxes (K17 low wall,
  // stairwell 1F/2F wall boxes) draw seams inside one continuous surface.
  // Contributions hidden against another mesh, or continued flat by
  // another mesh of the same look, are left out (presentation only).
  const addUnifiedMeshEdges = (meshes: any[], edgeMap: Map<string, UnifiedEdgeRecord>) => {
    const faces = createCoplanarFaceIndex();
    const triangles: { owner: number; look: string; v: any[]; n: any; face: number }[] = [];
    meshes.forEach((mesh: any, owner: number) => {
      const geometry = mesh.geometry;
      const position = geometry?.getAttribute?.('position');
      if (!position || position.itemSize < 3) return;
      const look = mesh.edgeLook ?? surfaceLookKey(mesh.material);
      const index = geometry.getIndex?.();
      const triangleCount = index
        ? Math.floor(index.count / 3)
        : Math.floor(position.count / 3);
      const readVertex = (vertexIndex: number) =>
        new THREE.Vector3()
          .fromBufferAttribute(position, vertexIndex)
          .applyMatrix4(mesh.matrixWorld);
      for (let triangle = 0; triangle < triangleCount; triangle += 1) {
        const i0 = index ? index.getX(triangle * 3) : triangle * 3;
        const i1 = index ? index.getX(triangle * 3 + 1) : triangle * 3 + 1;
        const i2 = index ? index.getX(triangle * 3 + 2) : triangle * 3 + 2;
        const vertices = [readVertex(i0), readVertex(i1), readVertex(i2)];
        const normal = new THREE.Vector3()
          .subVectors(vertices[1], vertices[0])
          .cross(new THREE.Vector3().subVectors(vertices[2], vertices[0]));
        if (normal.lengthSq() < 1e-12) continue;
        normal.normalize();
        const face = faces.add(owner, look, vertices[0], vertices[1], vertices[2], normal);
        triangles.push({ owner, look, v: vertices, n: normal, face });
      }
    });

    let contactCount = 0;
    let continuedCount = 0;
    let selfSeamCount = 0;
    const direction = new THREE.Vector3();
    const inward = new THREE.Vector3();
    for (const { owner, look, v: vertices, n: normal, face } of triangles) {
      for (const [aIndex, bIndex, cIndex] of [[0, 1, 2], [1, 2, 0], [2, 0, 1]]) {
        const a = vertices[aIndex];
        const b = vertices[bIndex];
        direction.subVectors(b, a);
        if (direction.lengthSq() < 1e-18) continue;
        direction.normalize();
        inward.crossVectors(normal, direction);
        if (inward.dot(new THREE.Vector3().subVectors(vertices[cIndex], a)) < 0) inward.negate();
        const seam = faces.classify(owner, look, a, b, normal, inward);
        if (seam === 'CONTACT') { contactCount += 1; continue; }
        const aKey = vertexKey(a);
        const bKey = vertexKey(b);
        const key = aKey < bKey ? aKey + '|' + bKey : bKey + '|' + aKey;
        let record = edgeMap.get(key);
        if (!record) {
          record = { a: a.clone(), b: b.clone(), normals: [], owners: [], dropOwners: null, selfSeams: null, probeFace: -1 };
          edgeMap.set(key, record);
        }
        const selfSeam = seam === null && faces.selfContinued(owner, look, a, b, normal, inward, face);
        if (selfSeam) {
          selfSeamCount += 1;
          (record.selfSeams ??= new Array(record.normals.length).fill(false));
        }
        if (record.selfSeams) record.selfSeams.push(selfSeam);
        // Defer partial probes until shared edges have been eliminated.
        if (seam === null && !selfSeam && !record.normals.length) record.probeFace = face;
        record.normals.push(normal.clone());
        record.owners.push(owner);
        if (seam === 'CONTINUED') {
          continuedCount += 1;
          (record.dropOwners ??= new Set()).add(owner);
        }
      }
    }
    stats.edgeHiddenSeamContactCount = String(contactCount);
    stats.edgeHiddenSeamContinuedCount = String(continuedCount);
    stats.edgeSelfSeamCount = String(selfSeamCount);
    const groups = new Map<number, UnifiedEdgeRecord[]>();
    for (const record of edgeMap.values()) {
      if (record.normals.length !== 1 || record.dropOwners) continue;
      const owner = record.owners[0];
      if (Array.isArray(meshes[owner].material)) continue;
      const group = groups.get(owner);
      if (group) group.push(record);
      else groups.set(owner, [record]);
    }
    const covered = new Map<UnifiedEdgeRecord, [number, number][]>();
    for (const group of groups.values()) {
      if (group.length < 2 || group.length > 1024) continue;
      coveredBoundarySpans(group).forEach((value, key) => covered.set(key, value));
    }
    const partialMask = (record: UnifiedEdgeRecord) => {
      if (record.probeFace < 0 || record.normals.length !== 1 || record.dropOwners) return null;
      const owner = record.owners[0];
      const normal = record.normals[0];
      direction.subVectors(record.b, record.a).normalize();
      inward.crossVectors(normal, direction);
      return faces.selfCoverage(owner, meshes[owner].edgeLook ?? surfaceLookKey(meshes[owner].material),
        record.a, record.b, normal, inward, record.probeFace);
    };
    return { covered, partialMask };
  };

  /** Normals that still draw an edge after hidden-seam contributions are left out. */
  const effectiveEdgeNormals = (record: UnifiedEdgeRecord) => record.dropOwners
    ? record.normals.filter((_, i) => !record.dropOwners!.has(record.owners[i]))
    : record.normals;
  /** Effective normals without same-mesh inner triangulation seams (HIGH-G Q3). */
  const selfSeamFreeNormals = (record: UnifiedEdgeRecord) => record.selfSeams
    ? record.normals.filter((_, i) => !record.selfSeams![i] &&
      !(record.dropOwners?.has(record.owners[i]) ?? false))
    : null;

    const edgeMap = new Map<string, UnifiedEdgeRecord>();
    const { covered, partialMask } = addUnifiedMeshEdges(meshes, edgeMap);

    const creaseCos = Math.cos(THREE.MathUtils.degToRad(VIEWER_EDGE_CREASE_DEGREES));
    const normalsByRecord = new Map<UnifiedEdgeRecord, any[]>();
    for (const record of edgeMap.values()) normalsByRecord.set(record, effectiveEdgeNormals(record));
    const boundaries = [...edgeMap.values()].filter((record) => normalsByRecord.get(record)!.length === 1);
    const suppressedIndexes = isC044TwoFloorPreview
      ? findCoplanarTJunctionBoundaryIndexes(
          boundaries.map((record) => ({
            a: record.a, b: record.b, normal: normalsByRecord.get(record)![0],
          })),
          8,
        )
      : new Set<number>();
    const suppressedBoundaries = new Set(
      [...suppressedIndexes].map((index) => boundaries[index]),
    );
    stats.edgeTJunctionSuppressedCount = String(suppressedBoundaries.size);

    const points: any[] = [];
    for (const record of edgeMap.values()) {
      const normals = normalsByRecord.get(record)!;
      let keep = normals.length === 1
        ? !suppressedBoundaries.has(record)
        : false;
      if (normals.length > 1) {
        const reference = normals[0];
        keep = normals
          .slice(1)
          .some((normal) => Math.abs(reference.dot(normal)) < creaseCos);
      }
      // HIGH-G Q3: an edge that draws must still draw without its same-mesh
      // inner seam contributions; never adds a line that was not drawn.
      const selfFree = keep ? selfSeamFreeNormals(record) : null;
      if (selfFree) {
        keep = selfFree.length === 1 ||
          (selfFree.length > 1 && selfFree.slice(1).some((normal) => Math.abs(selfFree[0].dot(normal)) < creaseCos));
      }
      if (!keep) continue;
      const spans = covered.get(record);
      if (spans) {
        const at = (t: number) => record.a.clone().lerp(record.b, t);
        let start = 0;
        for (const [lo, hi] of spans) {
          if (lo > start) points.push(at(start), at(lo));
          start = hi;
        }
        if (start < 1) points.push(at(start), record.b);
        continue;
      }
      const mask = partialMask(record);
      if (mask) {
        const at = (t: number) => record.a.clone().lerp(record.b, t);
        for (let i = 0; i < mask.length; i += 1) {
          if (mask[i]) continue;
          let j = i;
          while (j + 1 < mask.length && !mask[j + 1]) j += 1;
          points.push(at(i / mask.length), at((j + 1) / mask.length));
          i = j;
        }
      } else if (keep) points.push(record.a, record.b);
    }

  const positions = new Float32Array(points.length * 3);
  for (let i = 0; i < points.length; i++) {
    positions[i*3] = points[i].x;
    positions[i*3+1] = points[i].y;
    positions[i*3+2] = points[i].z;
  }
  return { positions, stats, suppressedTJunctions: suppressedBoundaries.size };
}
