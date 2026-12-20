import test from 'node:test';
import assert from 'node:assert/strict';
import { coveredBoundarySpans, createCoplanarFaceIndex, surfaceLookKey } from '../../src/scripts/privateModelHiddenSeamEdges.ts';

const v = (x, y, z) => ({ x, y, z });
const sub = (a, b) => v(a.x - b.x, a.y - b.y, a.z - b.z);
const cross = (a, b) => v(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
const norm = (a) => { const l = Math.hypot(a.x, a.y, a.z); return v(a.x / l, a.y / l, a.z / l); };
const dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;

// Axis-aligned box as 12 outward triangles (x0..x1, y0..y1, z0..z1), three.js world axes.
const box = (x0, x1, y0, y1, z0, z1) => {
  const p = (i) => v(i & 1 ? x1 : x0, i & 2 ? y1 : y0, i & 4 ? z1 : z0);
  const quads = [[0, 2, 6, 4], [1, 5, 7, 3], [0, 4, 5, 1], [2, 3, 7, 6], [0, 1, 3, 2], [4, 6, 7, 5]];
  const center = v((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  const tris = [];
  for (const [a, b, c, d] of quads) for (const t of [[a, b, c], [a, c, d]]) {
    let [A, B, C] = t.map(p);
    if (dot(cross(sub(B, A), sub(C, A)), sub(A, center)) < 0) [B, C] = [C, B];
    tris.push([A, B, C]);
  }
  return tris;
};
const edgeInfo = (tri, i) => {
  const [a, b, c] = [tri[i], tri[(i + 1) % 3], tri[(i + 2) % 3]];
  const n = norm(cross(sub(tri[1], tri[0]), sub(tri[2], tri[0])));
  let inward = norm(cross(n, norm(sub(b, a))));
  if (dot(inward, sub(c, a)) < 0) inward = v(-inward.x, -inward.y, -inward.z);
  return { a, b, n, inward };
};
const index = (meshes) => {
  const faces = createCoplanarFaceIndex();
  meshes.forEach(({ tris, look }, owner) => {
    for (const t of tris) faces.add(owner, look, t[0], t[1], t[2], norm(cross(sub(t[1], t[0]), sub(t[2], t[0]))));
  });
  return faces;
};
// Classify the triangle edge of mesh `owner` that runs exactly from p to q.
const classifyEdge = (faces, meshes, owner, p, q, wantNormal) => {
  const out = [];
  for (const t of meshes[owner].tris) for (let i = 0; i < 3; i += 1) {
    const e = edgeInfo(t, i);
    const same = (u, w) => Math.hypot(u.x - w.x, u.y - w.y, u.z - w.z) < 1e-9;
    if (!((same(e.a, p) && same(e.b, q)) || (same(e.a, q) && same(e.b, p)))) continue;
    if (wantNormal && dot(e.n, wantNormal) < 0.99) continue;
    out.push(faces.classify(owner, meshes[owner].look, e.a, e.b, e.n, e.inward));
  }
  return out;
};

// K17 low wall from C80 620R18 (G1 X,N,H -> three x, y=H, z=-N): V62 long wall,
// V83 corner fill and V62 short wall are separate touching boxes.
const white = 'eeeeee||1';
const longWall = { tris: box(0.229, 2.379, 2.76, 3.87, -5.11, -5.005), look: white };
const cornerFill = { tris: box(2.379, 2.424, 2.76, 3.87, -5.11, -5.005), look: white };
const shortWall = { tris: box(2.424, 2.449, 2.76, 3.87, -6.325, -5.005), look: white };
const k17 = [longWall, cornerFill, shortWall];

test('K17 low wall: touching faces are hidden and the front-face seams drop', () => {
  const faces = index(k17);
  // Long wall's +X end face against the corner fill's -X face: hidden contact.
  assert.deepEqual(classifyEdge(faces, k17, 0, v(2.379, 2.76, -5.005), v(2.379, 3.87, -5.005), v(1, 0, 0)), ['CONTACT']);
  // Same edge on the long wall's south (-N = +z) face: surface continues in the fill.
  assert.deepEqual(classifyEdge(faces, k17, 0, v(2.379, 2.76, -5.005), v(2.379, 3.87, -5.005), v(0, 0, 1)), ['CONTINUED']);
  // Corner fill's south face at X2.424 continues into the short wall's south face.
  assert.deepEqual(classifyEdge(faces, k17, 1, v(2.424, 2.76, -5.005), v(2.424, 3.87, -5.005), v(0, 0, 1)), ['CONTINUED']);
  // Owner's wanted concave corner X2.424 N5.11: corner fill north face is a real outer face.
  assert.deepEqual(classifyEdge(faces, k17, 1, v(2.424, 2.76, -5.11), v(2.424, 3.87, -5.11), v(0, 0, -1)), [null]);
});

test('stairwell north face: 1F wall box under the 2F wall box has no seam at H2.76', () => {
  const wall1F = { tris: box(0.22, 2.444, 2.09, 2.76, -7.335, -7.225), look: white };
  const wall2F = { tris: box(0.22, 2.629, 2.76, 4.80, -7.335, -7.225), look: white };
  const meshes = [wall1F, wall2F];
  const faces = index(meshes);
  const top = classifyEdge(faces, meshes, 0, v(0.22, 2.76, -7.225), v(2.444, 2.76, -7.225), v(0, 0, 1));
  assert.ok(top.length > 0 && top.every((r) => r === 'CONTINUED'), JSON.stringify(top));
});

test('different look or a real outer corner keeps its line', () => {
  const frame = { tris: box(2.379, 2.424, 2.76, 3.87, -5.11, -5.005), look: '6d4c41||1' };
  const meshes = [longWall, frame];
  const faces = index(meshes);
  // Wall and a differently colored flush part: the visible joint stays.
  assert.deepEqual(classifyEdge(faces, meshes, 0, v(2.379, 2.76, -5.005), v(2.379, 3.87, -5.005), v(0, 0, 1)), [null]);
  // Free outer corner of a lone box.
  const lone = [{ tris: box(0, 1, 0, 1, -1, 0), look: white }];
  assert.deepEqual(classifyEdge(index(lone), lone, 0, v(1, 0, 0), v(1, 1, 0), v(1, 0, 0)), [null]);
});

test('surface look key follows color, texture and transparency', () => {
  const mat = (hex, map, transparent = false, opacity = 1) => ({ color: { getHexString: () => hex }, map, transparent, opacity });
  assert.equal(surfaceLookKey(mat('eeeeee')), surfaceLookKey([mat('eeeeee')]));
  assert.notEqual(surfaceLookKey(mat('eeeeee')), surfaceLookKey(mat('eeeeef')));
  assert.notEqual(surfaceLookKey(mat('eeeeee', { uuid: 'a' })), surfaceLookKey(mat('eeeeee')));
  assert.notEqual(surfaceLookKey(mat('eeeeee', null, true, 0.5)), surfaceLookKey(mat('eeeeee')));
});

// HIGH-G Q3 (owner 18.12.2026): one mesh with a non-conforming triangulation
// (T-junction on a diagonal, like the fan around a 2F ceiling lamp hole in
// R160_HOST_16834) leaves its inner edges one-sided. They are seams only when
// the same mesh's coplanar face with the same look continues outside them.
test('Q3: same-mesh inner triangulation seams are found, real outer edges are kept', () => {
  const faces = createCoplanarFaceIndex();
  const up = v(0, 1, 0);
  const P = (x, z) => v(x, 2.6, z);
  const t1 = [P(0, 0), P(1, 0), P(1, -1)];
  const t2a = [P(0, 0), P(0.5, -0.5), P(0, -1)];
  const t2b = [P(0.5, -0.5), P(1, -1), P(0, -1)];
  const ids = [t1, t2a, t2b].map(t => faces.add(0, white, t[0], t[1], t[2], up));
  assert.deepEqual(ids, [0, 1, 2]);
  const seam = (t, i, id, owner = 0, look = white) => {
    const e = edgeInfo(t, i);
    return faces.selfContinued(owner, look, e.a, e.b, e.n.y < 0 ? v(0, -1, 0) : e.n, e.inward, id);
  };
  // t1's diagonal P(0,0)-P(1,-1) is covered by t2a and t2b just outside it.
  const diag = [0, 1, 2].find(i => { const e = edgeInfo(t1, i); return Math.abs(e.a.x - e.a.z * -1) < 1e-9 && Math.abs(e.b.x + e.b.z) < 1e-9 && e.a.x !== e.b.x; });
  assert.equal(seam(t1, diag, 0), true);
  // Outer square edges of t1 have nothing outside them.
  for (const i of [0, 1, 2].filter(i => i !== diag)) assert.equal(seam(t1, i, 0), false);
  // Another mesh or another look never counts as the same mesh continuing.
  assert.equal(seam(t1, diag, 0, 1), false);
  assert.equal(seam(t1, diag, 0, 0, 'ffffff||1'), false);
  // A face that add() skipped (id -1) is never classified.
  assert.equal(seam(t1, diag, -1), false);
});

test('Q3: a partly exposed edge stays (all three probes must be covered)', () => {
  const faces = createCoplanarFaceIndex();
  const up = v(0, 1, 0);
  const P = (x, z) => v(x, 2.6, z);
  const t1 = [P(0, 0), P(1, 0), P(1, -1)];
  const half = [P(0, 0), P(0.5, -0.5), P(0, -1)];
  faces.add(0, white, t1[0], t1[1], t1[2], up);
  faces.add(0, white, half[0], half[1], half[2], up);
  const i = [0, 1, 2].find(k => { const e = edgeInfo(t1, k); return Math.abs(e.a.x + e.a.z) < 1e-9 && Math.abs(e.b.x + e.b.z) < 1e-9 && e.a.x !== e.b.x; });
  const e = edgeInfo(t1, i);
  assert.equal(faces.selfContinued(0, white, e.a, e.b, up, e.inward, 0), false);
});

test('Q3: the unified edge overlay uses the same-mesh seam rule and never adds a line', async () => {
  const { readFileSync } = await import('node:fs');
  const viewer = readFileSync(new URL('../../src/pages/private-model/index.astro', import.meta.url), 'utf8');
  const src = readFileSync(new URL('../../src/scripts/privateModelEdgeKernel.ts', import.meta.url), 'utf8');
  assert.match(viewer, /computeViewerEdges\(meshes, isC044TwoFloorPreview\)/);
  assert.match(src, /faces\.selfContinued\(owner, look, a, b, normal, inward, face\)/);
  assert.match(src, /const selfFree = keep \? selfSeamFreeNormals\(record\) : null;/);
  assert.match(viewer, /'plain-seam-v4'/);
  assert.match(src, /const mask = partialMask\(record\)/);
  assert.match(src, /coveredBoundarySpans\(group\)/);
});

test('Q3: a partly covered same-mesh edge reports which pieces are covered', () => {
  const faces = createCoplanarFaceIndex();
  const up = v(0, 1, 0);
  const P = (x, z) => v(x, 2.6, z);
  const t1 = [P(0, 0), P(1, 0), P(1, -1)];
  const half = [P(0, 0), P(0.5, -0.5), P(0, -1)];
  faces.add(0, white, t1[0], t1[1], t1[2], up);
  faces.add(0, white, half[0], half[1], half[2], up);
  const i = [0, 1, 2].find(k => { const e = edgeInfo(t1, k); return Math.abs(e.a.x + e.a.z) < 1e-9 && Math.abs(e.b.x + e.b.z) < 1e-9 && e.a.x !== e.b.x; });
  const e = edgeInfo(t1, i);
  const mask = faces.selfCoverage(0, white, e.a, e.b, up, e.inward, 0, 12);
  assert.ok(Array.isArray(mask) && mask.length === 12);
  // The half of the diagonal next to P(0,0) is covered, the other half is exposed.
  const nearOrigin = (k) => { const t = (k + 0.5) / 12; const x = e.a.x + (e.b.x - e.a.x) * t; return x < 0.5; };
  for (let k = 0; k < 12; k += 1) assert.equal(mask[k], nearOrigin(k), String(k));
  // Fully covered or fully exposed edges are not partial.
  const o = edgeInfo(t1, [0, 1, 2].find(k => k !== i));
  assert.equal(faces.selfCoverage(0, white, o.a, o.b, up, o.inward, 0), null);
});

test('R188d roof: sloped T seam is covered in both directions', () => {
  const p = z => v(1, 6 + z/4, z);
  const edge = (a,b) => ({ a:p(a), b:p(b), normals:[norm(v(0,1,-0.25))] });
  const lines = [edge(0,6), edge(6,2), edge(2,0)];
  const spans = coveredBoundarySpans(lines);
  for (const l of lines) {
    const [[a,b]] = spans.get(l);
    assert.ok(a < 1e-8 && b > 1-1e-8);
  }
});

test('R188d ceiling: remove 310 and 285 mm ends, retain 1455 mm opening', () => {
  const edge = (a,b) => ({a:v(1.54,5.28,a), b:v(1.54,5.28,b), normals:[v(0,-1,0)]});
  const main = edge(-7.09,-5.04);
  const spans = coveredBoundarySpans([main,edge(-6.78,-7.09),edge(-5.04,-5.325)]);
  assert.deepEqual(spans.get(main).flat().map(x => Math.round(x*2050)), [0,310,1765,2050]);
});

test('Preserve folds, same winding, distinct planes, multi-face edges and dense fallback', () => {
  const a = v(0,0,0), b = v(2,0,0), normals = [v(0,1,0)];
  const l = {a,b,normals};
  for (const peer of [l, {a:b,b:a,normals:[v(0,0,1)]}, {a:b,b:a,normals:[v(0,-1,0)]},
    {a:v(2,0.001,0),b:v(0,0.001,0),normals}, {a:b,b:a,normals:[...normals,...normals]}])
    assert.equal(coveredBoundarySpans([l,peer]).size,0);
  assert.equal(coveredBoundarySpans([l,...Array(1024).fill({a:b,b:a,normals})]).size,0);
});

test('Dense face lookup agrees with sparse probes across negative cells, look and owner boundaries', () => {
  const dense = createCoplanarFaceIndex(), sparse = createCoplanarFaceIndex();
  const up = v(0, 1, 0), inward = v(0, 0, 1);
  const p = (x,z) => v(x, 0, z);
  for (let i=0; i<160; i++) {
    const x = -0.248 + (i % 16)*0.0001;
    dense.add(3, 'other', p(x,0.18), p(x,0.19), p(x+0.002,0.18), up);
  }
  const query = (index,x,look='stone') => index.classify(7,look,p(x-0.001,0.042),p(x+0.001,0.042),up,inward);
  assert.equal(query(dense,-0.125),null);
  for (const index of [dense,sparse]) {
    index.add(8,'stone',p(-0.2,0),p(-0.2,0.2),p(0.01,0),up);
  }
  assert.equal(query(dense,-0.125),'CONTINUED');
  assert.equal(query(dense,-0.125,'wood'),null);
  for (let i=-250; i<=0; i++) assert.equal(query(dense,i/1000),query(sparse,i/1000));
  dense.add(8,'stone',p(-0.24,0),p(-0.24,0.2),p(-0.20,0),up);
  assert.equal(query(dense,-0.23),'CONTINUED');
});

test('Dense cell retains same-owner contacts at subcell boundaries', () => {
  const faces = createCoplanarFaceIndex();
  const up = v(0,1,0), p = (x,z) => v(x,0,z);
  const a = p(0.03125,0.125), b = p(0.15625,0.125);
  const id = faces.add(1,'m',a,b,p(0.08,0.22),up);
  for (let i=0;i<130;i++) faces.add(1,'m',p(0.2,0.2),p(0.2,0.21),p(0.21,0.2),up);
  const check = () => faces.selfContinued(1,'m',a,b,up,v(0,0,1),id);
  assert.equal(check(),false);
  faces.add(1,'m',b,a,p(0.08,0.01),up);
  assert.equal(check(),true);
});


test('Worker transfers isolated geometry copies and keeps the original model usable', async () => {
  const { snapshotEdges } = await import('../../src/scripts/privateModelEdgeSnapshot.ts');
  const xyz = new Float32Array([1,2,3,4,5,6]);
  const world = Array.from({length:16}, (_,i) => Number(i%5 === 0));
  const attr = { itemSize:3, count:2, array:xyz };
  const geometry = {getAttribute:()=>attr, getIndex:()=>({count:2,getX:i=>1-i})};
  const {data,transfer} = snapshotEdges([{geometry,matrixWorld:{elements:world},material:[]}],['stone']);
  const [copy] = structuredClone(data,{transfer});
  assert.deepEqual(copy.xyz,xyz);
  assert.deepEqual([...copy.indices],[1,0]);
  assert.equal(copy.multi,true);
  assert.equal(copy.look,'stone');
  assert.notEqual(copy.world,world);
  assert.equal(xyz.byteLength,24);
  assert.equal(data[0].xyz.byteLength,0);
});

test('Worker reads interleaved geometry through the same coordinates as the renderer', async () => {
  const { snapshotEdges } = await import('../../src/scripts/privateModelEdgeSnapshot.ts');
  const attr = { itemSize:3,count:1,isInterleavedBufferAttribute:true,
    getX:()=>0.123456789, getY:()=>-2, getZ:()=>3 };
  const {data} = snapshotEdges([{geometry:{getAttribute:()=>attr},matrixWorld:{elements:[]}}],['m']);
  assert.deepEqual([...data[0].xyz],[0.123456789,-2,3]);
  assert.equal(data[0].indices,null);
});
