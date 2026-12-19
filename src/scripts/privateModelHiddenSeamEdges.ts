// Presentation-only filter for the unified edge overlay (owner review 17.11,
// item 12). Builder meshes are often separate boxes that touch each other:
// e.g. the K17 low wall is three boxes (V62 long wall, V83 corner fill, V62
// short wall) and the stairwell north face is the 1F wall box under the 2F
// wall box. Their touching faces produce "seam" lines in the middle of what
// looks like one continuous surface. The source GLB is never edited.
//
// Two rules, both per edge contribution of one triangle of one mesh:
//  1. CONTACT: the triangle lies against an opposite-facing coplanar face of
//     another mesh just inside the edge -> the face is hidden, it adds nothing.
//  2. CONTINUED: just outside the edge, the same surface (same plane, same
//     facing, same look) continues in another mesh -> this mesh's lines at
//     that edge are seams; all of this mesh's contributions to the edge drop.
//  3. SELF_CONTINUED (HIGH-G Q3, owner 18.12.2026 "näkyy edelleen"): a mesh
//     whose own triangulation does not share vertices (fan around a lamp hole,
//     T-junctions) leaves every inner edge as a one-sided boundary. When the
//     same plane, facing and look of the SAME mesh continues just outside the
//     edge along its whole length (3 probes), this one contribution is an
//     inner triangulation seam, not a contour. Only this contribution drops.
// Only axis-aligned faces are tested; sloped geometry is left unchanged.

export type Vec3 = Readonly<{ x: number; y: number; z: number }>;

const PLANE_EPS = 0.0003; // 0.3 mm plane tolerance
const PROBE = 0.002; // 2 mm probe across/into the edge
const CELL = 0.25; // m, in-plane bucket size
const AXIS_MIN = 0.9999;

type Face = { id: number; owner: number; look: string; u0: number; v0: number; u1: number; v1: number; u2: number; v2: number; d: number };

const axisOf = (n: Vec3): [number, number] | null => {
  const c = [n.x, n.y, n.z];
  let axis = 0;
  for (let i = 1; i < 3; i += 1) if (Math.abs(c[i]) > Math.abs(c[axis])) axis = i;
  if (Math.abs(c[axis]) < AXIS_MIN) return null;
  return [axis, c[axis] > 0 ? 1 : -1];
};
const coord = (p: Vec3, i: number) => (i === 0 ? p.x : i === 1 ? p.y : p.z);
const inPlaneAxes = (axis: number): [number, number] => (axis === 0 ? [1, 2] : axis === 1 ? [0, 2] : [0, 1]);

export function createCoplanarFaceIndex() {
  const planes = new Map<number, Map<number, Face[]>>();
  // Numeric keys: plane = slot*1e7 + quantized offset; cell = u*65536 + v (offset to stay positive).
  const planeKey = (axis: number, sign: number, q: number) => (axis * 2 + (sign > 0 ? 1 : 0)) * 1e7 + q;
  const cellKey = (i: number, j: number) => (i + 32768) * 65536 + (j + 32768);
  let faceCount = 0;

  const add = (owner: number, look: string, a: Vec3, b: Vec3, c: Vec3, normal: Vec3): number => {
    const ax = axisOf(normal);
    if (!ax) return -1;
    const [axis, sign] = ax;
    const [u, v] = inPlaneAxes(axis);
    const d = coord(a, axis);
    const face: Face = {
      id: faceCount, owner, look, d,
      u0: coord(a, u), v0: coord(a, v), u1: coord(b, u), v1: coord(b, v), u2: coord(c, u), v2: coord(c, v),
    };
    const key = planeKey(axis, sign, Math.round(d / PLANE_EPS));
    let cells = planes.get(key);
    if (!cells) { cells = new Map(); planes.set(key, cells); }
    const minU = Math.floor(Math.min(face.u0, face.u1, face.u2) / CELL);
    const maxU = Math.floor(Math.max(face.u0, face.u1, face.u2) / CELL);
    const minV = Math.floor(Math.min(face.v0, face.v1, face.v2) / CELL);
    const maxV = Math.floor(Math.max(face.v0, face.v1, face.v2) / CELL);
    // Very large faces (floors, ceilings) cover many cells; cap the fan-out.
    if ((maxU - minU + 1) * (maxV - minV + 1) > 4096) return -1;
    for (let i = minU; i <= maxU; i += 1) {
      for (let j = minV; j <= maxV; j += 1) {
        const ck = cellKey(i, j);
        const list = cells.get(ck);
        if (list) list.push(face); else cells.set(ck, [face]);
      }
    }
    faceCount += 1;
    return face.id;
  };

  const inside = (pu: number, pv: number, f: Face) => {
    const s = (au: number, av: number, bu: number, bv: number) => (pu - bu) * (av - bv) - (au - bu) * (pv - bv);
    const d1 = s(f.u0, f.v0, f.u1, f.v1), d2 = s(f.u1, f.v1, f.u2, f.v2), d3 = s(f.u2, f.v2, f.u0, f.v0);
    const neg = d1 < -1e-12 || d2 < -1e-12 || d3 < -1e-12;
    const pos = d1 > 1e-12 || d2 > 1e-12 || d3 > 1e-12;
    return !(neg && pos);
  };

  // Dense cells (e.g. basin surfaces) can contain thousands of tiny coplanar faces.
  // Cache a local 16x16 subdivision on first use. Rebuild after further adds.
  const dense = new WeakMap<Face[], { size: number; buckets: Face[][] }>();
  const selectFaces = (list: Face[], u: number, v: number): Face[] => {
    if (list.length < 128) return list;
    const scale = 16 / CELL;
    const x = Math.floor(u / CELL) * 16;
    const y = Math.floor(v / CELL) * 16;
    let entry = dense.get(list);
    if (!entry || entry.size !== list.length) {
      const buckets: Face[][] = Array.from({ length: 256 }, () => []);
      for (const f of list) {
        // Match inside()'s signed-area tolerance in barycentric coordinates.
        const area = Math.abs((f.u1-f.u0)*(f.v2-f.v0) - (f.u2-f.u0)*(f.v1-f.v0));
        const margin = 2e-12 / area;
        const u0 = Math.min(f.u0, f.u1, f.u2), u1 = Math.max(f.u0, f.u1, f.u2);
        const v0 = Math.min(f.v0, f.v1, f.v2), v1 = Math.max(f.v0, f.v1, f.v2);
        const du = area > 3e-12 ? (u1-u0)*margin + 1e-10 : Infinity;
        const dv = area > 3e-12 ? (v1-v0)*margin + 1e-10 : Infinity;
        const left = Math.max(0, Math.floor((u0-du)*scale)-x);
        const right = Math.min(15, Math.floor((u1+du)*scale)-x);
        const bottom = Math.max(0, Math.floor((v0-dv)*scale)-y);
        const top = Math.min(15, Math.floor((v1+dv)*scale)-y);
        for (let i = left; i <= right; i++) {
          for (let j = bottom; j <= top; j++) buckets[i*16+j].push(f);
        }
      }
      entry = { size: list.length, buckets };
      dense.set(list, entry);
    }
    return entry.buckets[(Math.floor(u*scale)-x)*16 + Math.floor(v*scale)-y];
  };

  /**
   * True when a face on (axis, sign) contains the point (pd along axis, pu, pv in plane):
   * another owner's face, or with selfFace >= 0 a different face of the same owner.
   */
  const hit = (owner: number, axis: number, sign: number, pd: number, pu: number, pv: number, look: string | null,
    selfFace = -1) => {
    const ck = cellKey(Math.floor(pu / CELL), Math.floor(pv / CELL));
    const k0 = Math.round(pd / PLANE_EPS);
    for (let dk = -1; dk <= 1; dk += 1) {
      const list = planes.get(planeKey(axis, sign, k0 + dk))?.get(ck);
      if (!list) continue;
      for (const f of selectFaces(list, pu, pv)) {
        if (selfFace >= 0 ? (f.owner !== owner || f.id === selfFace) : f.owner === owner) continue;
        if (Math.abs(f.d - pd) > PLANE_EPS) continue;
        if (look !== null && f.look !== look) continue;
        if (inside(pu, pv, f)) return true;
      }
    }
    return false;
  };

  return {
    add,
    get faceCount() { return faceCount; },
    /**
     * Classifies one triangle edge. `inward` points from the edge into the
     * triangle (unit, in the triangle plane).
     */
    classify(owner: number, look: string, a: Vec3, b: Vec3, normal: Vec3, inward: Vec3): 'CONTACT' | 'CONTINUED' | null {
      const ax = axisOf(normal);
      if (!ax || planes.size === 0) return null;
      const [axis, sign] = ax;
      const [u, v] = inPlaneAxes(axis);
      const pd = (coord(a, axis) + coord(b, axis)) / 2;
      const mu = (coord(a, u) + coord(b, u)) / 2, mv = (coord(a, v) + coord(b, v)) / 2;
      const iu = coord(inward, u) * PROBE, iv = coord(inward, v) * PROBE;
      if (hit(owner, axis, -sign, pd, mu + iu, mv + iv, null)) return 'CONTACT';
      if (hit(owner, axis, sign, pd, mu - iu, mv - iv, look)) return 'CONTINUED';
      return null;
    },
    /**
     * Same-mesh inner seam test for the triangle edge a-b of face `faceId`
     * (the id add() returned). True only when the same owner's coplanar face
     * with the same look lies just outside the edge at 1/4, 1/2 and 3/4.
     */
    selfContinued(owner: number, look: string, a: Vec3, b: Vec3, normal: Vec3, inward: Vec3, faceId: number): boolean {
      if (faceId < 0) return false;
      const ax = axisOf(normal);
      if (!ax || planes.size === 0) return false;
      const [axis, sign] = ax;
      const [u, v] = inPlaneAxes(axis);
      const pd = (coord(a, axis) + coord(b, axis)) / 2;
      const iu = coord(inward, u) * PROBE, iv = coord(inward, v) * PROBE;
      for (const t of [0.25, 0.5, 0.75]) {
        const pu = coord(a, u) + (coord(b, u) - coord(a, u)) * t - iu;
        const pv = coord(a, v) + (coord(b, v) - coord(a, v)) * t - iv;
        if (!hit(owner, axis, sign, pd, pu, pv, look, faceId)) return false;
      }
      return true;
    },
    /**
     * Partial same-mesh seam (owner 20.12.2026: short fan stubs and one long
     * T-junction line still visible): when at least one of the 1/4, 1/2, 3/4
     * probes is covered but not all, returns `samples` flags (true = covered
     * just outside that piece of the edge). Otherwise null.
     */
    selfCoverage(owner: number, look: string, a: Vec3, b: Vec3, normal: Vec3, inward: Vec3, faceId: number,
      samples = 12): boolean[] | null {
      if (faceId < 0) return null;
      const ax = axisOf(normal);
      if (!ax || planes.size === 0) return null;
      const [axis, sign] = ax;
      const [u, v] = inPlaneAxes(axis);
      const pd = (coord(a, axis) + coord(b, axis)) / 2;
      const iu = coord(inward, u) * PROBE, iv = coord(inward, v) * PROBE;
      const covered = (t: number) => hit(owner, axis, sign, pd,
        coord(a, u) + (coord(b, u) - coord(a, u)) * t - iu,
        coord(a, v) + (coord(b, v) - coord(a, v)) * t - iv, look, faceId);
      const quick = [0.25, 0.5, 0.75].map(covered);
      if (!quick.some(Boolean) || quick.every(Boolean)) return null;
      const mask = Array.from({ length: samples }, (_, i) => covered((i + 0.5) / samples));
      return mask.some(Boolean) && !mask.every(Boolean) ? mask : null;
    },
  };
}

/** Look key: faces of one continuous surface share color, texture and opacity. */
export function surfaceLookKey(material: any): string {
  const m = Array.isArray(material) ? material[0] : material;
  if (!m) return 'none';
  const color = typeof m.color?.getHexString === 'function' ? m.color.getHexString() : '';
  const map = m.map?.source?.uuid ?? m.map?.uuid ?? '';
  return color + '|' + map + '|' + (m.transparent ? Number(m.opacity ?? 1).toFixed(2) : '1');
}

// A long triangle edge may border several shorter, oppositely wound edges.
// Work in 3D so pitched roofs need no special projection. Input is restricted
// to one mesh, one material and one contribution per undirected edge.
type Boundary = { a: Vec3; b: Vec3; normals: Vec3[] };
type Span = [number, number];
export function coveredBoundarySpans<T extends Boundary>(edges: T[]): Map<T, Span[]> {
  const result = new Map<T, Span[]>();
  // Bound pair work on dense assets. Fall back to the existing probes.
  if (edges.length < 2 || edges.length > 1024) return result;
  const eps = 0.00002; // 0.02 mm, smaller than the viewer vertex grid
  const lines = edges.map(edge => {
    const { a, b } = edge;
    const x = b.x - a.x, y = b.y - a.y, z = b.z - a.z;
    const len = Math.hypot(x, y, z);
    return { edge, len, x: x / len, y: y / len, z: z / len,
      min: Math.min(a.x, b.x), max: Math.max(a.x, b.x),
      low: Math.min(a.z, b.z), high: Math.max(a.z, b.z) };
  }).filter(l => l.len > eps && l.edge.normals.length === 1);
  // Sweep along X, reject disjoint Z intervals before doing projections.
  lines.sort((a, b) => a.min - b.min);
  // Prefix maxima also let the reverse scan stop at the last possible hit.
  const ends: number[] = [];
  for (const line of lines) ends.push(Math.max(ends[ends.length - 1] ?? -Infinity, line.max));
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const { edge, len, x, y, z } = line;
    const n = edge.normals[0];
    const project = (p: Vec3) => {
      const dx = p.x - edge.a.x, dy = p.y - edge.a.y, dz = p.z - edge.a.z;
      const t = dx*x + dy*y + dz*z;
      return (dx-t*x)**2 + (dy-t*y)**2 + (dz-t*z)**2 <= eps*eps ? t : NaN;
    };
    const spans: Span[] = [];
    let start = i;
    while (start > 0 && ends[start - 1] + eps >= line.min) start--;
    for (let j = start; j < lines.length; j++) {
      const other = lines[j];
      if (other.min > line.max + eps) break;
      if (other.max + eps < line.min || other.high + eps < line.low || line.high + eps < other.low) continue;
      if (x*other.x + y*other.y + z*other.z > -0.99999999) continue;
      const m = other.edge.normals[0];
      if (n.x*m.x + n.y*m.y + n.z*m.z < 0.99999999) continue;
      const lo = Math.max(0, project(other.edge.b));
      const hi = Math.min(len, project(other.edge.a));
      if (hi - lo > eps) spans.push([lo <= eps ? 0 : lo / len, len - hi <= eps ? 1 : hi / len]);
    }
    if (!spans.length) continue;
    const merged: Span[] = [];
    for (const span of spans.sort((a,b) => a[0]-b[0])) {
      const last = merged[merged.length - 1];
      if (last && span[0] <= last[1] + eps/len) last[1] = Math.max(last[1], span[1]);
      else merged.push(span);
    }
    result.set(edge, merged);
  }
  return result;
}
