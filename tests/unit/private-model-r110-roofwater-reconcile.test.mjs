import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { R31_ROOFWATER_PROFILE, R110_ROOFWATER_PROFILE } from '../../src/scripts/privateModelR31RoofWater.mjs';
import { buildR31RoofWaterOverlay } from '../../src/scripts/privateModelR31Inspection.mjs';
import { c80RoofWaterProfileFor, c80R31RoofWaterSystemOf } from '../../src/scripts/privateModelC80R31TechnicalReview.mjs';
import { C80_R109_SOURCE, C80_R110_SOURCE, C80_R111_SOURCE, C80_R112_SOURCE, C80_R189A_SOURCE, C80_R189O_SOURCE } from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';

// Owner 7.12.2026 15.44: "rännikaivojen ja talotekniikan tuon talotekniikkanäkymän hommat pitäisi yhteensovittaa".
const P = R110_ROOFWATER_PROFILE;

test('R110 uses the reconciled roof-water profile, older models keep the 23.11 overlay', () => {
  assert.equal(c80RoofWaterProfileFor(C80_R110_SOURCE.glbSha256), P);
  assert.equal(c80RoofWaterProfileFor(C80_R111_SOURCE.glbSha256), P);
  assert.equal(c80RoofWaterProfileFor(C80_R112_SOURCE.glbSha256), P);
  assert.equal(c80RoofWaterProfileFor(C80_R109_SOURCE.glbSha256), R31_ROOFWATER_PROFILE);
  // Owner 28.12.2026: the R189 series (default R189o) shows the NE surface pipe, not the 23.11 overlay wells.
  assert.equal(c80RoofWaterProfileFor(C80_R189A_SOURCE.glbSha256), P);
  assert.equal(c80RoofWaterProfileFor(C80_R189O_SOURCE.glbSha256), P);
});

test('the overlay draws no wells or gutter of its own: the model Elegance wells and SW gutter are the ones shown', () => {
  assert.deepEqual(Object.keys(P.wells), []);
  assert.deepEqual(Object.keys(P.gutters), []);
  assert.deepEqual(Object.keys(P.connectors), []);
  const group = buildR31RoofWaterOverlay(THREE, P);
  assert.equal(group.userData.profileId, P.id);
  assert.equal(group.userData.counts.ROOFWATER_WELL, 4);
  assert.equal(group.userData.counts.ROOFWATER_GUTTER, 1);
  assert.equal(group.userData.counts.ROOFWATER_PIPE, 3);
  assert.equal(group.children.filter(m => /_HOOD$|_SKIRT$/.test(m.name)).length, 0);
});

test('each pipe starts at its model well outlet, on the ground, and falls to its outlet', () => {
  for (const [id, wellId] of [['RK_NW_OUTLET', 'RK_NW'], ['RK_NE_OUTLET', 'RK_NE'], ['RK_SE_OUTLET', 'RK_SE']]) {
    const pipe = P.pipes[id], well = P.modelWells[wellId];
    const [x, , z] = pipe.points[0];
    assert.ok(Math.hypot(x - well.x, z - well.z) < 0.25, id);
    assert.equal(pipe.surface, true, id);
    const first = pipe.points[0][1], last = pipe.points.at(-1)[1];
    assert.ok(first > last, `${id} falls`);
    const group = buildR31RoofWaterOverlay(THREE, P);
    assert.match(group.getObjectByName(`R31_ROOFWATER_${id}`).userData.roofwaterCoverM, /maanpinnalla/);
  }
  // NW: along the west wall towards the south (x stays by the wall, z increases = viewer Y decreases).
  const nw = P.pipes.RK_NW_OUTLET.points;
  assert.ok(nw.every(([x]) => x > -0.5 && x < -0.2));
  assert.ok(nw.at(-1)[2] > 7);
});

test('model gutter wells and downpipes colour as SADEVESI in the technical view', () => {
  const root = { name: 'root', parent: null };
  for (const name of ['R110_GUTTER_WELL_NW_MERIKA_ELEGANCE_1790RS_OUTLET_ALONG_WALL_SOUTH_WORK_TEST',
    'R108_GUTTER_WELL_NE_MERIKA_ELEGANCE_1790RS_HOSE_ALONG_PLINTH_WORK_TEST',
    'R105_GUTTER_WELL_SE_MERIKA_ELEGANCE_1790RS_AGAINST_PLINTH_WORK_TEST',
    'R104_SW_TEMPORARY_HALF_ROUND_GUTTER_150_ALONG_TERRACE_STEP_WORK_TEST',
    'R105_AB_N_DOWNPIPE_OUTLET_INTO_ELEGANCE_BASKET_WORK_TEST__R111']) {
    const node = { name, parent: root, userData: {} };
    assert.equal(c80R31RoofWaterSystemOf({ name: 'part', parent: node, userData: {} }, root), 'SADEVESI', name);
  }
  const wall = { name: 'C80R2_WEST_FACADE_BRICK_VENEER_1F_OUTWARD_NORMALS_WORK_TEST', parent: root, userData: {} };
  assert.equal(c80R31RoofWaterSystemOf(wall, root), null);
});
