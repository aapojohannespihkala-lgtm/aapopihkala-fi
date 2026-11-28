import assert from 'node:assert/strict';
import test from 'node:test';
import { R31_DRAINAGE_PROFILE } from '../../src/scripts/privateModelR31DrainageProfile.mjs';
import {
  r31DrainageRouteProfile, r31DrainageWellProfile, r31DrainageOpenEndProfiled, r31DrainageRouteCard, r31DrainageWellCard,
} from '../../src/scripts/privateModelR31Inspection.mjs';

const P = R31_DRAINAGE_PROFILE;
// Exact endpoints of the M5A-R3 Z1C scene59 source routes (glTF world, production model.glb 23.11.2026).
const SOURCE_ENDS = {
  PVK_SOK1: [[26.15, -5.405], [26.15, 0.75]], PVK_SOK3: [[26.15, -5.405], [26.15, -11.56]],
  SOK1_SOK2: [[26.15, 0.75], [-0.75, 0.75]], SOK3_BUILDING_END: [[26.15, -11.56], [-0.75, -11.56]],
  SOK2_BUILDING_END: [[-0.75, 0.75], [-0.75, -11.56]], PVK_DISCHARGE: [[26.15, -5.405], [28.65, -2.8]],
  PVK_PARKING: [[26.15, -5.405], [31.15, -5.405]],
};
const v = ([x, z], y = 0) => ({ x, y, z });

test('owner 23.11: every drain at least 1.0 m below ground and falling in the flow direction', () => {
  assert.equal(P.coverM, 1.0);
  assert.deepEqual(Object.keys(P.routes).sort(), Object.keys(SOURCE_ENDS).sort());
  for (const [name, r] of Object.entries(P.routes)) {
    assert.ok(r.coverM[0] >= 1.0 - 1e-9, `${name} cover ${r.coverM[0]}`);
    assert.ok(r.slope >= P.minSlope && r.slope >= r.sourceSlope - 1e-9, name);
    for (let i = 1; i < r.points.length; i += 1) assert.ok(r.points[i][1] <= r.points[i - 1][1] + 1e-9, `${name} rises at ${i}`);
    assert.ok(r.points[0][1] - r.points.at(-1)[1] > 0, `${name} has fall`);
  }
});

test('network is continuous: each pipe starts at or below its upstream end, PVK outlets below inlets', () => {
  const ends = {};
  for (const r of Object.values(P.routes)) (ends[r.to] ??= []).push(r.points.at(-1)[1]);
  for (const [name, r] of Object.entries(P.routes)) {
    if (ends[r.from]) assert.ok(r.points[0][1] <= Math.min(...ends[r.from]) + 1e-9, `${name} starts above ${r.from}`);
  }
  const pvkIn = Math.min(P.routes.PVK_SOK1.points.at(-1)[1], P.routes.PVK_SOK3.points.at(-1)[1]);
  for (const out of ['PVK_DISCHARGE', 'PVK_PARKING']) assert.ok(P.routes[out].points[0][1] <= pvkIn - 0.05 + 1e-9, out);
  for (const [id, w] of Object.entries(P.wells)) {
    assert.ok(w.bottomY < w.lowestPipeCentreY - P.pipeRadiusM, id);
    assert.ok(w.groundY - (w.lowestPipeCentreY + P.pipeRadiusM) >= 1.0 - 1e-9, `${id} pipe cover`);
    assert.equal(w.diameterM, 0.315);
  }
});

test('profile binds only to the exact source endpoints, wells and open ends', () => {
  for (const [name, [a, b]] of Object.entries(SOURCE_ENDS)) {
    assert.equal(r31DrainageRouteProfile(name, [v(a, -1), v([0, 0]), v(b, -1)]), P.routes[name], name);
    assert.equal(r31DrainageRouteProfile(name, [v(b), v(a)]), P.routes[name], `${name} reversed`);
    assert.equal(r31DrainageRouteProfile(name, [v([a[0] + 0.05, a[1]]), v(b)]), null, `${name} moved 5 cm`);
  }
  assert.equal(r31DrainageRouteProfile('constructor', [v([0, 0]), v([1, 1])]), null);
  assert.equal(r31DrainageRouteProfile(undefined, [v([0, 0]), v([1, 1])]), null);
  assert.equal(r31DrainageWellProfile('SOK2', v([-0.75, 0.75])), P.wells.SOK2);
  assert.equal(r31DrainageWellProfile('SOK2', v([-0.5, 0.75])), null);
  assert.equal(r31DrainageWellProfile('__proto__', v([0, 0])), null);
  assert.equal(r31DrainageOpenEndProfiled('G2_DRAIN_LINK_PVK_DISCHARGE_001'), true);
  assert.equal(r31DrainageOpenEndProfiled('G2_DRAIN_LINK_PVK_PARKING_001'), true);
  assert.equal(r31DrainageOpenEndProfiled('G2_DRAIN_LINK_UNKNOWN_001'), false);
});

test('info cards tell the source facts and the depth assumption apart', () => {
  const card = r31DrainageRouteCard('PVK_SOK1', P.routes.PVK_SOK1);
  assert.equal(card.drainFlow, 'SOK1 → PVK');
  assert.match(card.drainCoverM, /m maanpinnasta/);
  assert.match(card.drainCertainty, /^Varmaa:/);
  assert.match(card.drainUncertainty, /^Oletus: syvyys vähintään 1,0 m/);
  assert.equal(card.physicalZClaim, false);
  const well = r31DrainageWellCard('PVK', P.wells.PVK);
  assert.match(well.drainWellDepthM, /kansi maanpinnassa/);
  assert.match(well.drainUncertainty, /^Oletus:/);
});

test('owner 28.11: building-end runs end at the surveyed plugs, the NW ring stays open', () => {
  // Drainman 21.7.2026 p4: SOK2 -> end 9.8 m and SOK3 -> end 23.9 m, both 'tulppa' (KL5).
  const wellR = 0.315 / 2;
  const len = (pts) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[2] - pts[i][2]), 0);
  for (const [name, well, cam] of [['SOK2_BUILDING_END', 'SOK2', 9.8], ['SOK3_BUILDING_END', 'SOK3', 23.9]]) {
    const r = P.routes[name];
    assert.equal(r.plug.well, well); assert.equal(r.plug.cameraM, cam);
    assert.equal(r.to, well, `${name} drains plug -> well`);
    assert.ok(Math.abs(len(r.points) - (cam + wellR)) < 0.01, `${name} drawn length ${len(r.points)}`);
    const w = P.wells[well];
    assert.ok(Math.hypot(r.points.at(-1)[0] - w.x, r.points.at(-1)[2] - w.z) < 1e-6, `${name} ends in ${well}`);
    assert.deepEqual(r.points[0], r.plug.point);
  }
  // Nothing reaches the NW corner any more: the two plugs are > 5 m apart along the ring.
  const a = P.routes.SOK2_BUILDING_END.plug.point, b = P.routes.SOK3_BUILDING_END.plug.point;
  const nw = [-0.75, 0, -11.56];
  assert.ok(Math.abs(a[2] - nw[2]) + Math.abs(b[0] - nw[0]) > 5, 'open gap around the NW corner');
  for (const r of Object.values(P.routes)) assert.notEqual(r.to, 'NW_CORNER');
  const card = r31DrainageRouteCard('SOK3_BUILDING_END', P.routes.SOK3_BUILDING_END);
  assert.equal(card.drainFlow, 'tulppa → SOK3');
  assert.match(card.drainPlug, /^Päättyy tulppaan 23,90 m päässä kaivosta SOK3/);
  assert.equal(r31DrainageRouteCard('PVK_SOK1', P.routes.PVK_SOK1).drainPlug, undefined);
});
