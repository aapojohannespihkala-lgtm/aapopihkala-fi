import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { r31GroundAt, R31_GROUND_GRID } from '../../src/scripts/privateModelR31GroundGrid.mjs';
import { buildR31LowVoltageOverlay, buildR31FiberOverlay, buildR31StormOverlay, R31_LOWVOLT_DISPLAY_Y,
  R31_LOWVOLT_DRAPE_DEPTH_M, R31_FIBER_DRAPE_DEPTH_M } from '../../src/scripts/privateModelR31Inspection.mjs';
import { R31_LOCUS_LOWVOLT_LINES, R31_LOCUS_LOWVOLT_SOURCE } from '../../src/scripts/privateModelR31LocusLowVoltage.mjs';
import { R31_LOCUS_FIBER_LINES } from '../../src/scripts/privateModelR31LocusFiber.mjs';
import { R31_LOCUS_STORM_LINES, R31_LOCUS_STORM_FLOW_MARKS } from '../../src/scripts/privateModelR31LocusStorm.mjs';

// Owner 7.12.2026 16.05: "tuo punainen putki leijuu ilmassa?" - the Locus low-voltage 2D line sat on a fixed
// display level (-0.75) while the site falls to about -1.6 east of the building.
test('ground grid covers the site and is null outside it', () => {
  assert.equal(R31_GROUND_GRID.step, 1);
  assert.ok(Math.abs(r31GroundAt(25.7, 10.7) - -0.91) < 0.1);
  assert.ok(r31GroundAt(-0.4, 10.7) > -0.1);
  // Outside the grid: nearest edge height; no holes (owner 7.12.2026 16.44: no jump back to a fixed level).
  assert.equal(r31GroundAt(100, 0), r31GroundAt(57.99, 0));
  assert.ok(R31_GROUND_GRID.z.every(v => typeof v === 'number'));
  assert.ok(r31GroundAt(12.7, 4.5) !== null, 'under the building');
  const floating = R31_LOCUS_LOWVOLT_LINES.flatMap(l => l.points).filter(([x, y]) => (r31GroundAt(x, y) ?? -9) < R31_LOWVOLT_DISPLAY_Y);
  assert.ok(floating.length > 100, 'the fixed display level was above the ground');
});

test('draped 2D networks stay below the local ground everywhere, also at the building (no arch); without groundAt the fixed level is unchanged', () => {
  const below = (group, depth) => {
    let checked = 0;
    // Map lines only: the storm flow-direction cones are local geometry placed by their matrix.
    for (const mesh of group.children.filter(m => !m.userData.flowMark)) {
      const pos = mesh.geometry.attributes.position;
      for (let i = 0; i < pos.count; i += 7) {
        const x = pos.getX(i), y = pos.getY(i), vy = -pos.getZ(i);
        const g = r31GroundAt(x, vy);
        // Skip the grid edge and holes, where the centre line may fall back to the fixed level.

        checked += 1;
        assert.ok(y < g - depth + 0.2, `${mesh.name} at ${x.toFixed(1)},${vy.toFixed(1)} y ${y.toFixed(2)} ground ${g.toFixed(2)}`);
      }
    }
    return checked;
  };
  const lv = buildR31LowVoltageOverlay(THREE, R31_LOCUS_LOWVOLT_LINES, R31_LOCUS_LOWVOLT_SOURCE, undefined, r31GroundAt);
  assert.equal(lv.userData.draped, true);
  assert.ok(below(lv, R31_LOWVOLT_DRAPE_DEPTH_M) > 100);
  assert.ok(below(buildR31FiberOverlay(THREE, R31_LOCUS_FIBER_LINES, undefined, r31GroundAt), R31_FIBER_DRAPE_DEPTH_M) > 50);
  below(buildR31StormOverlay(THREE, R31_LOCUS_STORM_LINES, R31_LOCUS_STORM_FLOW_MARKS, undefined, r31GroundAt), R31_FIBER_DRAPE_DEPTH_M);
  const flat = buildR31LowVoltageOverlay(THREE, R31_LOCUS_LOWVOLT_LINES, R31_LOCUS_LOWVOLT_SOURCE);
  assert.equal(flat.userData.draped, false);
  const b = new THREE.Box3().setFromObject(flat);
  assert.ok(Math.abs((b.min.y + b.max.y) / 2 - R31_LOWVOLT_DISPLAY_Y) < 0.06);
});
