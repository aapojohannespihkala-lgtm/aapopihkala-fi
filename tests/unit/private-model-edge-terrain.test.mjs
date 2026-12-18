import test from 'node:test';
import assert from 'node:assert/strict';
import { isEdgeMeshCandidate, VIEWER_EDGE_CREASE_DEGREES } from '../../src/scripts/privateModelEdgeVisibility.ts';

const options = {
  modelRoot: null,
  routePresentationLayers: new Set(),
  isRoofLayerMember: () => false,
  isArchBaseMaterial: () => true,
};
const mesh = (name, parentName = '') => ({
  isMesh: true, geometry: {}, name, visible: true, userData: {},
  material: { opacity: 1 }, parent: parentName ? { name: parentName, visible: true, parent: null } : null,
});

test('SCALGO site surface primitives get no edge overlay (owner 7.12.2026: square grid over the contours)', () => {
  // Multi-primitive terrain: three.js child meshes carry the glTF mesh name, not the node name.
  for (const name of [
    'R67_SITE_ORIGINAL_DEM_VISUAL_ONLY_EXTENDED_FOOTPRINT__R102_K8_DECK_CLEAR__R103__R104_SMOOTH__R108_1',
    'C80_530_V27_UNDERDECK_SOIL_NO_TRENCH_HOST_FOOTPRINT_CLIP_WORK_TEST_20261114__R108',
    'C80R2_V7_SCALGO_TERRAIN_HOLE_REFILL_MESH__R108',
  ]) assert.equal(isEdgeMeshCandidate(mesh(name), options), false, name);
});

test('architectural meshes keep their edge overlay', () => {
  for (const name of ['R108_EAVE_SOFFIT_NATURAL_WOOD_RAFTERS_AND_FASCIA_PRINCIPLE_WORK_TEST', 'D_TERRACE_V10_BAY_1_SLATS'])
    assert.equal(isEdgeMeshCandidate(mesh(name), options), true, name);
});

test('G4 derived outlines suppress fixture and pipe tessellation, not architectural hosts', () => {
  assert.equal(VIEWER_EDGE_CREASE_DEGREES, 30);
  for (const name of [
    'R188_D2F_KITCHEN_SPOT_LIGHT',
    'R187_CEILING_DOWNLIGHT',
    'R149_G1_DOWNSPOUT_PIPE',
    'R160_SERVICE_PIPE',
    'D2F_LAMP',
  ]) assert.equal(isEdgeMeshCandidate(mesh(name), options), false, name);
  for (const name of [
    'D2F_SKYLIGHT_OPENING_FRAME',
    'D2F_CEILING_APERTURE_REVEAL',
    'R188_GABLE_ROOF_SOFFIT',
    'K17_LOW_WALL',
  ]) assert.equal(isEdgeMeshCandidate(mesh(name), options), true, name);
});
