// What the viewer may add on top of an accepted whole-building model, keyed by
// the model's exact GLB SHA-256 (fail closed: unknown SHA -> nothing).
//
// Two separate kinds of addition:
//  - siteNetworks: independent 2D/site sources (drainage, Locus water/wastewater,
//    fibre, stormwater, low voltage). They do not depend on the building GLB and
//    must survive a model change once the new model is accepted here.
//  - runtimeExterior: temporary building geometry the viewer adds because the
//    model lacks it (gable boarding/infill/brick, downpipes + gutters, carport
//    donor, fibre box, east gable copy). A successor model that bakes a part in
//    must set that key false, so the part is never shown twice.
//
// A new model (e.g. R32) is added only after its RELEASED receipt: exact SHA,
// scene/node checks and an explicit runtimeExterior list. Never by pattern.
import { C80_R31_9E0B_SOURCE, C80_R32H_SOURCE, C80_R33_SOURCE, C80_R34_SOURCE, C80_R35_SOURCE, C80_R36_SOURCE, C80_R38_SOURCE, C80_R39_SOURCE, C80_R40_SOURCE, C80_R43_SOURCE, C80_R44_SOURCE, C80_R45_SOURCE, C80_R47_SOURCE, C80_R48_SOURCE, C80_R49_SOURCE, C80_R50_SOURCE, C80_R52_SOURCE, C80_R55_SOURCE, C80_R56_SOURCE, C80_R57_SOURCE, C80_R58_SOURCE, C80_R58_H17_H18_SOURCE, C80_R60_SOURCE, C80_R61_SOURCE, C80_R101_SOURCE, C80_R102_SOURCE, C80_R103_SOURCE, C80_R104_SOURCE, C80_R105_SOURCE, C80_R106_SOURCE, C80_R107_SOURCE, C80_R108_SOURCE, C80_R109_SOURCE, C80_R110_SOURCE, C80_R111_SOURCE, C80_R112_SOURCE, C80_R113_SOURCE, C80_R113L_SOURCE, C80_R114_SOURCE, C80_R115_SOURCE, C80_R116_SOURCE, C80_R117_SOURCE, C80_R118_SOURCE, C80_R119_SOURCE, C80_R120_SOURCE, C80_R120L_SOURCE, C80_R121_SOURCE, C80_R161_SOURCE, C80_R162_SOURCE, C80_R163_SOURCE, C80_R164_SOURCE, C80_R165_SOURCE, C80_R167_SOURCE, C80_R169_SOURCE, C80_R170_SOURCE, C80_R171_SOURCE, C80_R172_SOURCE, C80_R173_SOURCE, C80_R174_SOURCE, C80_R175_SOURCE, C80_R176_SOURCE, C80_R177_SOURCE, C80_R178_SOURCE, C80_R179_SOURCE, C80_R180_SOURCE, C80_R181_SOURCE, C80_R182_SOURCE, C80_R183_SOURCE, C80_R184_SOURCE, C80_R185_SOURCE, C80_R186_SOURCE, C80_R187_SOURCE, C80_R188D_SOURCE, C80_R188E_SOURCE, C80_R188F_SOURCE, C80_R188G_SOURCE, C80_R188H_SOURCE, C80_R188I_SOURCE, C80_R188P_SOURCE, C80_R188R_SOURCE, C80_R188T_SOURCE, C80_R188U_SOURCE, C80_R188V_SOURCE, C80_R188W_SOURCE, C80_R188X_SOURCE, C80_R188Y_SOURCE, C80_R188Z_SOURCE, C80_R189A_SOURCE, C80_R189B_SOURCE, C80_R189C_SOURCE, C80_R189D_SOURCE, C80_R189E_SOURCE, C80_R189F_SOURCE, C80_R189G_SOURCE, C80_R189H_SOURCE, C80_R189I_SOURCE, C80_R189J_SOURCE, C80_R189K_SOURCE, C80_R189L_SOURCE, C80_R189M_SOURCE, C80_R189N_SOURCE, C80_R189O_SOURCE, C80_R189P_SOURCE, C80_R189Q_SOURCE, C80_R189R_SOURCE, C80_R189S_SOURCE, C80_R189T_SOURCE, C80_R189U_SOURCE, C80_R189V_SOURCE, C80_R189W_SOURCE, C80_R189X_SOURCE, C80_R189Y_SOURCE, C80_R189Z_SOURCE, C80_R190A_SOURCE, C80_R190B_SOURCE, C80_R190C_SOURCE, C80_R190D_SOURCE, C80_R190E_SOURCE, C80_R190F_SOURCE, C80_R190G_SOURCE, C80_R190H_SOURCE, C80_R190I_SOURCE, C80_R190J_SOURCE } from './privateModelC80R31ReviewRuntime.mjs';

export const R31_RUNTIME_EXTERIOR_KEYS = Object.freeze([
  'eastGable', 'gableBoarding', 'rainwater', 'carport', 'fiberBox',
]);

const SHA_RE = /^[a-f0-9]{64}$/;

function freezeEntry(entry) {
  const runtimeExterior = {};
  for (const key of R31_RUNTIME_EXTERIOR_KEYS) {
    runtimeExterior[key] = entry?.runtimeExterior?.[key] === true;
  }
  return Object.freeze({
    label: String(entry?.label ?? ''),
    siteNetworks: entry?.siteNetworks === true,
    runtimeExterior: Object.freeze(runtimeExterior),
  });
}

/** Build a lookup from a { sha: entry } table. Exposed for tests. */
export function createViewerSourceCapabilities(table) {
  const map = new Map();
  for (const [sha, entry] of Object.entries(table ?? {})) {
    if (SHA_RE.test(sha)) map.set(sha, freezeEntry(entry));
  }
  return (sha) => {
    if (typeof sha !== 'string') return null;
    const key = sha.toLowerCase();
    if (!SHA_RE.test(key)) return null;
    return map.get(key) ?? null;
  };
}

export const R31_VIEWER_SOURCE_CAPABILITY_TABLE = Object.freeze({
  // R31 9e0bf34f scene769: nothing of the exterior additions is in the model.
  [C80_R31_9E0B_SOURCE.glbSha256]: Object.freeze({
    label: 'R31 9e0bf34f (scene769)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: true, gableBoarding: true, rainwater: true, carport: true, fiberBox: true,
    }),
  }),
  // R32H c26d99c1 scenes 814-817: east K14 gable, gable boarding/infill/brick,
  // T12 gutters + 5 downpipes (old west pipes removed) and P6 V8 with its 2022
  // gutters are baked in (QA 30/30 + 23/23). The fibre box is not in the GLB.
  [C80_R32H_SOURCE.glbSha256]: Object.freeze({
    label: 'R32H c26d99c1 (scene814)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  // R102 f7ea8d32: owner photo-card approvals on R101 (6.12.2026).
  get [C80_R102_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R102 f7ea8d32 (scene10201)' });
  },
  // R103 adc66020: owner production observations on R102 (6.12.2026).
  get [C80_R103_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R103 adc66020 (scene10301)' });
  },
  // R104 1cb5e6ab: owner observations on R103 and Sol photo cards V1-V5 (6.12.2026).
  get [C80_R104_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R104 1cb5e6ab (scene10401)' });
  },
  // R105 b30d0890: owner observations on R104 and Sol V6 (6.12.2026).
  get [C80_R105_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R105 b30d0890 (scene10501)' });
  },
  // R106 f800f402: Sol photo cards V11-V15 (6.12.2026).
  get [C80_R106_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R106 f800f402 (scene10601)' });
  },
  // R107 4cdf7579: owner observations on R106 (6.12.2026 17.21).
  get [C80_R107_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R107 4cdf7579 (scene10701)' });
  },
  // R108 d2b2d5c1: eave principle photo, Sol V16-V20 (6.12.2026).
  get [C80_R108_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R108 d2b2d5c1 (scene10801)' });
  },
  // R109 51e08956: plinth rectangle, feedback re-check (7.12.2026).
  get [C80_R109_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R109 51e08956 (scene10901)' });
  },
  // R110 50cbc49a: gutter wells reconciled with the technical view (7.12.2026).
  get [C80_R110_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R110 50cbc49a (scene11001)' });
  },
  // R111 9ffeb5b1: round downpipe bends, D brown band to the brick pier (7.12.2026).
  get [C80_R111_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R111 9ffeb5b1 (scene11101)' });
  },
  // R112 d369a2ea: one wall-top logic N/S, balcony ladders, C brick (7.12.2026).
  get [C80_R112_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R112 d369a2ea (scene11201)' });
  },
  // R113 8f67998d: thinned eave, soffit ~6.10 at the wall (7.12.2026).
  get [C80_R113_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R113 8f67998d (scene11301)' });
  },
  // R113L c8cdb8e4: lossless repack of R113 (7.12.2026).
  get [C80_R113L_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R113L c8cdb8e4 (scene11301)' });
  },
  // R114 88bf656a: north upper zone same rhythm as the lower light row (7.12.2026).
  get [C80_R114_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R114 88bf656a (scene11401)' });
  },
  // R115 eea32692: north inter-floor band and entry recess (7.12.2026).
  get [C80_R115_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R115 eea32692 (scene11501)' });
  },
  // R116 0d7d6365: north continuity, recess ceiling, gable brick (7.12.2026).
  get [C80_R116_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R116 0d7d6365 (scene11601)' });
  },
  // R117 4cd15f21: unified north skin, gable brick ends (7.12.2026).
  get [C80_R117_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R117 4cd15f21 (scene11701)' });
  },
  // R118 61628200: D2F balcony glazing junctions (8.12.2026).
  get [C80_R118_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R118 61628200 (scene11801)' });
  },
  // R119 272eb14d: balcony glazing junctions D/C/B/A (8.12.2026).
  get [C80_R119_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R119 272eb14d (scene11901)' });
  },
  // R120 07732d71: D1F north recess + ladder hooks (8.12.2026).
  get [C80_R120_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R120 07732d71 (scene12001)' });
  },
  // R120L eeb6646f: mobile-weight copy of R120, kept scenes byte-identical (8.12.2026).
  get [C80_R120L_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R120L eeb6646f (scene12001)' });
  },
  // R121 73db0911: D1F floor heating A/B/C on R120L (9.12.2026).
  get [C80_R121_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R121 73db0911 (scene12101)' });
  },
  // R161 e4c5f8cb: R160 (ChatGPT A-D MEP) + metadata/views/single-parent, Claude 12.12.2026.
  get [C80_R161_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R161 e4c5f8cb (scene16101)' });
  },
  // R162 47bc92f0: R161 + KIV005 inner parts + floor heating B/C reroute, Claude 13.12.2026.
  get [C80_R162_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R162 47bc92f0 (scene16201)' });
  },
  // R163 a6c753a6: R162 + D2F upper light shafts + aerial roof penetrations, Claude 13.12.2026.
  get [C80_R163_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R163 a6c753a6 (scene16301)' });
  },
  // R164 c88581a7: R163 + D1F KPH photo materials, Claude 13.12.2026.
  get [C80_R164_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R164 c88581a7 (scene16401)' });
  },
  // R165 38692d37: R164 + V11A materials in all views, Claude 13.12.2026.
  get [C80_R165_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R165 38692d37 (scene16501)' });
  },
  // R167 b6c7cf3b: R165 + ChatGPT R166 roof technology in all views, materials, Claude 13.12.2026.
  get [C80_R167_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R167 b6c7cf3b (scene16701)' });
  },
  // R169 5d9ed235: R167 + D2F kitchen photo fixes, Claude 13.12.2026.
  get [C80_R169_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R169 5d9ed235 (scene16901)' });
  },
  // R170 54812220: R169 + D1F terrace window photo fixes, Claude 13.12.2026.
  get [C80_R170_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R170 54812220 (scene17001)' });
  },
  // R171 64a3d44a: R170 + D1F north door +0.35 m (plan+photo), Claude 13.12.2026.
  get [C80_R171_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R171 64a3d44a (scene17101)' });
  },
  // R172 665db1bd: R171 + D1F entry window widened west, door back (interior photo), Claude 13.12.2026.
  get [C80_R172_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R172 665db1bd (scene17201)' });
  },
  // R173 b1253ca5: R172 + D2F Savo hood 600 mm above the hob (SAVO600), Claude 13.12.2026.
  get [C80_R173_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R173 b1253ca5 (scene17301)' });
  },
  // R174 0418eee0: R173 + D attic T110/IV160 2F route (ChatGPT X1 transplant), Claude 13.12.2026.
  get [C80_R174_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R174 0418eee0 (scene17401)' });
  },
  // R175 93b03aff: R174 + arrows to service, QA markers out, K18 shelf white, Claude 13.12.2026.
  get [C80_R175_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R175 93b03aff (scene17501)' });
  },
  // R176 1b945eb1: R175 + D2F kitchen row 132 mm (photo 1.11.), Claude 13.12.2026.
  get [C80_R176_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R176 1b945eb1 (scene17601)' });
  },
  // R177 a0f14613: R176 + D1F KPH floor +80 / door clear 1935 (owner KPH07), Claude 13.12.2026.
  get [C80_R177_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R177 a0f14613 (scene17701)' });
  },
  // R178 335b7d5b: R177 + D2F kitchen left socket (photo 1.11.), Claude 14.12.2026.
  get [C80_R178_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R178 335b7d5b (scene17801)' });
  },
  // R179 1cf401ed: R178 + MJ79 angled Exxact PR03/PR05, Claude 14.12.2026.
  get [C80_R179_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R179 1cf401ed (scene17901)' });
  },
  // R180 88d0be12: R179 + D2F kitchen photo fit (spots, KIV, lamp), Claude 14.12.2026.
  get [C80_R180_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R180 88d0be12 (scene18001)' });
  },
  // R181 9266b148: R180 + D2F living room photo fit (LED grid, ceiling outlets, KIV), Claude 14.12.2026.
  get [C80_R181_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R181 9266b148 (scene18101)' });
  },
  // R182 cea26cad: R181 + D1F bedroom photo fit (switch, KIV, LED row, tile grid), Claude 14.12.2026.
  get [C80_R182_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R182 cea26cad (scene18201)' });
  },
  // R183 02d4e437: R182 + D1F inner store exhaust valve (photo 17), Claude 14.12.2026.
  get [C80_R183_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R183 02d4e437 (scene18301)' });
  },
  // R184 1c2c1283: R183 + D1F panel circuit markers (photo 20), Claude 14.12.2026.
  get [C80_R184_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R184 1c2c1283 (scene18401)' });
  },
  // R185 6fac4388: R184 + D1F bedroom socket row (owner photos), Claude 14.12.2026.
  get [C80_R185_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R185 6fac4388 (scene18501)' });
  },
  // R186 063af45b: R185 + D2F east bedroom KIV004 (owner), Claude 14.12.2026.
  get [C80_R186_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R186 063af45b (scene18601)' });
  },
  // R187 3a42d9e5: R186 + D wall electrical fixture visuals (owner 16.24), Claude 14.12.2026.
  get [C80_R187_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R187 3a42d9e5 (scene18701)' });
  },
  // R188d 10c99c6e: R187 + R188a-c G chain + Y1 K rows (owner 19.12.2026 "viety, saat tehdä"), Claude 19.12.2026.
  get [C80_R188D_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R188d 10c99c6e (scene18817)' });
  },
  // R188e 1b6f2722: R188d + D north entry rows (owner 20.12.2026 "viety, saat kytkeä ja julkaista"), Claude 20.12.2026.
  get [C80_R188E_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R188e 1b6f2722 (scene18821)' });
  },
  // R188f 8b26dbd6: R188e + owner north entry review 20.12.2026 (owner "viety, voit kytkeä ja julkaista"), Claude 20.12.2026.
  get [C80_R188F_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R188f 8b26dbd6 (scene18825)' });
  },
  // R188g 941c3230: R188f + ILP position and recess paving level from the camera-fitted photos (owner "viety saat"), Claude 20.12.2026.
  get [C80_R188G_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R188g 941c3230 (scene18829)' });
  },
  // R188h a1188e36: R188g + owner site measurements of the D north recess (owner "viety ja saat"), Claude 20.12.2026.
  get [C80_R188H_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R188h a1188e36 (scene18833)' });
  },
  // R188i b2ccc08a: R188h + owner review fixes of the D north recess (owner "viety saat"), Claude 20.12.2026.
  get [C80_R188I_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R188i b2ccc08a (scene18837)' });
  },
  // R188p 5352457e: R188i -> R188n chain + D1F entrance overall fit (ET-JATKO20, ET-210), Claude 21.12.2026.
  get [C80_R188P_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R188p 5352457e (scene18865)' });
  },
  get [C80_R188R_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R188r 46890c35 (scene18873)' });
  },
  // R188t: R188r + ET-JATKO21 K1-K8 (via R188s, unpublished) + edge-line, ET-JATKO22 photo and kitchen lamp fixes; K9 reverted (Claude 22.12.2026).
  get [C80_R188T_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R188t cc46a1ca (scene18881)' });
  },
  // R188u: R188t content (built on R188s, unpublished) + stairwell L-trim, concealed MEP hidden from normal views, ILP units from photos/SVM-14016, owner R188t review fixes (Claude 22.12.2026).
  get [C80_R188U_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R188u 7ea2d43a (scene18885)' });
  },
  // R188v: R188v content + ILP fan guard/COVER-PV/indoor profile from the SVM-14016 drawing overlay (T48-T50); R188v: R188t content (built on R188s, unpublished) + stairwell L-trim, concealed MEP hidden from normal views, ILP units from photos/SVM-14016, owner R188t review fixes (Claude 22.12.2026).
  get [C80_R188V_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R188v 94cacfa6 (scene18889)' });
  },
  // R188w: R188v-sisalto + omistajan R188v-katselmuksen korjaukset T51-T59 (ILP-ulkokotelo ja putket, telineen jalat, tolpat 55 mm ja viistot, viivat, 2F-lattian reika); Claude 22.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R188W_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R188w 0d3d8d11 (scene18893)' });
  },
  // R188x: R188w-sisalto + omistajan mitat 22.12.: eteisen lansiseina, syvennys ja otsa +200 mm (X2505), paaovi +220, ikkuna/ILP +240, venttiili 004 +170, portaiden nousut tasattu, katon reika suljettu; BIN-dedup (indeksit ennallaan); Claude 22.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R188X_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R188x f63692be (scene18897)' });
  },
  // R188y: R188x-sisalto + omistajan ulkomittasarja 190+955+200+1655+710 sovitettuna runkoon (X229..6250 = 6020): pohjoissyvennys +240 mm (nurkat X2595/X6305), ulko-ovi +20, ulkoyksikko/ritilat/putkikotelo +240, runko ennallaan; Claude 22.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R188Y_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R188y ae08103d (scene18901)' });
  },
  // R188z: R188y-sisalto + omistajan 11 kohdan katselmus 22.12.: varaston ja paadyn pystylaudoitus jatkuvaksi, pohjoissyvennyksen julkisivu yhdeksi lautakerrokseksi, sisaventtiilit ulkoritiloiden kohdalle, nissin jalkalista ja reika, reunalista puunvarinen, uuni kaapiston tasoon, hana valokuvan mukaan, ikkunaraot; Claude 22.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R188Z_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R188z 6a1a9b2a (scene18905)' });
  },
  // R189a: R188z-sisalto + omistajan tuotantokatselmus 23.12.: portaan valkoinen sivuseina yhtenaiseksi portaan alareunasta nissin vinokattoon (nissi auki), WC-oven viereisen seinan 20 mm pykala pois; Claude 23.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189A_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189a 940de93c (scene18909)' });
  },
  // R189b: R189a-sisalto + nissin reunat 23.12.: portaan sivuseinan kiila nissin aukon reunaan X2505, kiilan alapinta tumma; Claude 23.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189B_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189b 3dcbdb5b (scene18913)' });
  },
  // R189c: R189b-sisalto + Miele H 2265-1 BP ohjauspaneeli 23.12.: lasi/nupit valmistajan FBX, nayttoikkuna ja < OK > -viivat valmistajan DWG, symbolit/numerot arvio valokuvasta; Claude 23.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189C_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189c 39ae71c5 (scene18917)' });
  },
  // R189d: R189c-sisalto + omistajan tuotantokatselmus 23.12. osa 1: kello keskelle nayttoa, saarekkeen taso tumma, otekisko pois, kytkinrasian normaalit, CB-syoksyrannit ja ylemmat rannit; Claude 23.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189D_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189d 990acc58 (scene18921)' });
  },
  // R189e: R189d-sisalto + omistajan tuotantokatselmus 23.12. osa 2: kattovalot kattoon, KIV-kuvut umpiosa alas, saarekkeen pistorasia, 5 valokatkaisijaa (arvio), kynnys -> sauma, 1F ikkunarako, ikkunoiden valkkyminen, lasit lapinakyvammiksi; Claude 23.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189E_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189e 12aa8820 (scene18925)' });
  },
  // R189f: R189e-sisalto + omistajan katselmus 23.12. ilta: syoksytorvien taite kuten luoteiskulmassa, CB-etelan suppilo, C-B-pohjoisliitos lyhyella torvella, ruskeat listat ovien alle, WC-katkaisin lansiseinalle, parvekeoven sisakahva = ulkokahva, saarekkeen pistorasia valokuvan mukaan, porrassyvennyksen rako; Claude 23.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189F_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189f fd08aa42 (scene18929)' });
  },
  // ZZNOTE: YYNOTE-sisalto + D-TATE-SOVITUS-2612 ja D-PERUSNAKYMA-2612 (1,2,3) + ikkunamoduuli v13 kaikkiin 8 aukkoon (vanhat ikkunaosat pois, seina-aukot karmien mukaan, terassi-ikkunan alla ei syvennysta omistaja 27.12.); vanha scenehistoria tyhjennetty indeksit sailyttaen (omistaja 26.12.), oletusscene 1422; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189G_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189g d7740128 (scene18946)' });
  },
  // R189h: R189g-pohja (sama ketju) + ikkunamoduuli v15: ulkopuoli v13 (omistajan ulkomitat 26.12.), sisapuoli omistajan sisamitoin 27.12. (valkoinen sisalista 20 mm 5 mm seinan edessa, syvennys 15 mm 30 mm listan takana, puite 60 mm 15 mm listan takana, lasi 25 mm puitteen takana, saleikon puolella valkoinen luukku 250 mm) isoihin ikkunoihin; verhouksen aukot tasan karmin ulkoreunaan; saunat ja sijainnit kuten R189g; vanha scenehistoria tyhjennetty indeksit sailyttaen; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189H_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189h fdbcf55d (scene18950)' });
  },
  // ZZNOTE: YYNOTE-pohja (sama ketju) + ikkunamoduuli v16: ruskean karmin otsa 45 mm verhouslaudan takana kaikissa isoissa ikkunoissa ja saunoissa (omistajan terassimitta 26.12.), aukon reunat valkoisella lautapinnalla; 2F ikkunat 45,5 mm itaan (omistaja 27.12.: valkoisesta seinasta keittion ikkunalistaan 62 cm, laatat 60, poyta 59); luukun L-kahva ja kaksi lukkolevya puitteessa (omistajan kuvat 1.11.2026); terassi-ikkunan alle jatkuva verhous; terassi-ikkunan sisalista seinaan (Y 220); keittion paluuseinan laatat 60 cm; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189I_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189i b4463760 (scene18954)' });
  },
  // R189j: R189i-pohja (sama ketju) + ikkunamoduuli v16: ruskean karmin otsa 45 mm verhouslaudan takana kaikissa isoissa ikkunoissa ja saunoissa (omistajan terassimitta 26.12.), aukon reunat valkoisella lautapinnalla; 2F ikkunat 45,5 mm itaan (omistaja 27.12.: valkoisesta seinasta keittion ikkunalistaan 62 cm, laatat 60, poyta 59); luukun L-kahva ja kaksi lukkolevya puitteessa (omistajan kuvat 1.11.2026); terassi-ikkunan alle jatkuva verhous; terassi-ikkunan sisalista seinaan (Y 220); keittion paluuseinan laatat 60 cm; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189J_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189j 83a620c6 (scene18958)' });
  },
  // ZZNOTE: YYNOTE-pohja (sama ketju) + Astra D-Y-2712-F/G/H: makuuhuoneiden seinaaukot 2629-3429 ja 3729-4529 (omistajan kuva 22.11., sovitus 800+300+800), lehdet ja helat saranapieliin, alareunat 2766; yla-WC:n peilikaappi (X -67) ja allasryhma (X -69) laattapintaan 6246 (omistajan kuvat 9.-10.11.); saarekkeen normaalinakyman rasia huoltonakyman paikkaan (Y -30,5, Z +95); parvekeoven keskipuitteen ja ylareunan raot suljettu; saunojen sisalistan otsa 5 mm paneelin edessa ja vuoraus paneelipintaan; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189K_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189k 132c48b3 (scene18962)' });
  },
  // R189l: R189k-pohja (sama ketju) + Astra D-Y-2712-F/G/H: makuuhuoneiden seinaaukot 2629-3429 ja 3729-4529 (omistajan kuva 22.11., sovitus 800+300+800), lehdet ja helat saranapieliin, alareunat 2766; yla-WC:n peilikaappi (X -67) ja allasryhma (X -69) laattapintaan 6246 (omistajan kuvat 9.-10.11.); saarekkeen normaalinakyman rasia huoltonakyman paikkaan (Y -30,5, Z +95); parvekeoven keskipuitteen ja ylareunan raot suljettu; saunojen sisalistan otsa 5 mm paneelin edessa ja vuoraus paneelipintaan; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189L_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189l 0aa7ba31 (scene18966)' });
  },
  // ZZNOTE: YYNOTE-pohja (sama ketju) + omistajan katselmus 27.12. 17.43: ikkunoiden seina-aukon alapinnat peltien alle (8 ikkunaa), varaston poistokanava suoraksi, olematon kytkin pois, keittion laatoitus 45x45 kokonaisuutena, saarekkeen ja jaakaapin ylapuolen kaksoispistorasiat, portaan ylajohde lyhennetty; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189M_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189m fc5ef526 (scene18970)' });
  },
  // R189n: R189m-pohja (sama ketju) + omistajan katselmus 27.12. 17.43: ikkunoiden seina-aukon alapinnat peltien alle (8 ikkunaa), varaston poistokanava suoraksi, olematon kytkin pois, keittion laatoitus 45x45 kokonaisuutena, saarekkeen ja jaakaapin ylapuolen kaksoispistorasiat, portaan ylajohde lyhennetty; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189N_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189n a9a75e6c (scene18974)' });
  },
  // R189o: R189n-pohja (sama ketju) + Astra D-Y-2712-L kohdat 5 ja 8: pesuhuoneen allaskaappi 16 mm rungoksi sisatiloineen ja putkiaukkoineen, saarekkeen tasoon keittotason aukko; Claude 28.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189O_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189o 4c52f51b (scene18978)' });
  },
  // R189p: R189o-pohja (sama ketju) + Astra D-Y-2812-M1..M3: lieden aukko 490x560 ja kotelotila, Miele-syvennyksen katto, PH-katto seinaan, WC-paneelin kanava-aukko, 8 ikkunan ulkolasin tiiviste; Claude 28.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189P_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189p bb9faec8 (scene18982)' });
  },
  // R189q: R189p-pohja (sama ketju) + omistajan 7 mittaa 28.12. (Astra D-Y-2812-M4-MITAT), N 05, N1 (parvekeovi yksi lehti), O ja M2-jatko; Claude 29.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189Q_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189q 9fcee87b (scene18986)' });
  },
  // R189r: R189q-pohja (sama ketju) + Astra D-Y-2912-P 1-6 ja 8 (KIV 002 keittion puolelle, APK 13.2, ryhmat 3/13.1, taso, WC, huullokset, ylasauma); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189R_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189r 3114e733 (scene18990)' });
  },
  // R189s: R189r-pohja (sama ketju) + Astra D-Y-3012-SOKKO (K17 kasijohde 135, parvekekaide +180); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189S_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189s 0710dc4e (scene18994)' });
  },
  // R189t: R189s-pohja (sama ketju) + Astra D-Y-3012-Q3 korjaukset 1-7 ja RS-KUVA-1 (kaiteen kisko ja tolpat 2F-nakymiin); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189T_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189t 75d4e073 (scene18998)' });
  },
  // R189u: R189t-pohja (sama ketju) + C/B/A-parvekkeet ja hatatikkaat D:n kaidenoston mukaan (omistajan D-referenssisaanto); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189U_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189u a1a39f8a (scene19002)' });
  },
  // R189v: R189u-pohja (sama ketju) + Astra D-Y-3012-NAKYMAT 1-6 (huoltonakyma normaalin mukaan, V75-paa); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189V_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189v b3f9607c (scene19006)' });
  },
  // R189w: R189v-pohja (sama ketju) + Astra D-Y-3012-LIIKE (D/C-ulkolaudoitus 3708, tikkaiden puolajako 280, kiinnikeparit); solmut >= 25008 +1 (laudoitus COW); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189W_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189w ede97b3c (scene19010)' });
  },
  // R189x: R189w-pohja (sama ketju, samat solmut) + Astra D-Y-3012-W (D/C-tikkaat ja koukut X 6175/6625 Y -1800 R185); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189X_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189x 6f21732a (scene19014)' });
  },
  // R189y: R189x-pohja (sama ketju, samat solmut) + B/A D-referenssin mukaan (omistajan saanto 25.10.: laudoitus 2708, tikkaat/koukut D/C X +12720 Z -1000); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189Y_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189y efa17a35 (scene19018)' });
  },
  // R189z: R189y-pohja (samat solmut, BOTH-nakymissa 6 LATE-juurta uusiin kopioihin) + Astra D-Y-3012-ETELA/TERASSI; Claude 30.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R189Z_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R189z cb23eec5 (scene19022)' });
  },
  // R190a: R189z-pohja (samat solmut, 12 uutta solmua loppuun LATE-tasolla) + Astra D-Y-3012-KUVAT16 2/3; Claude 30.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R190A_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R190a ab9c722a (scene19026)' });
  },
  // R190b: R190a-pohja (samat solmut, 74 uutta solmua loppuun LATE-tasolla 3) + Astra D-Y-3012-KUVAT16 3/3 ja R190A-korjaukset; Claude 30.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R190B_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R190b e2ef075b (scene19030)' });
  },
  // R190c: R190b-pohja (samat solmut ja juuret) + H4-saranoiden kiinteat osat n24382 -> n24700 katselimen oviasentoja varten; Claude 30.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R190C_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R190c 5d4a3a44 (scene19034)' });
  },
  // R190d: R190c-pohja (samat solmut ja juuret) + Astra ASENNOT koesovitukset (varasto, sauna, terassi, parveke, paaoven tapit); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R190D_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R190d da4a65ce (scene19038)' });
  },
  // R190e: R190d-pohja (samat solmut ja juuret) + Astra AVOIMET 01 (C/B/A-kopioiden asuntotunnukset) ja 03 (terassin ylapuite, parvekkeen verhousreuna); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R190E_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R190e 67163649 (scene19042)' });
  },
  // R190f: R190e-pohja (samat solmut, LATE-kopiot 25868-25871 Savon uraukselle ja yla-WC:n kahvoille) + omistajan ovilehtimitat ja Astra D-Y-3112-R190F 03/04/08/09, tiskiallas; Claude 31.12.2026. WORK_TEST/HOST_HOLD.
  get [C80_R190F_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R190f 308819ed (scene19046)' });
  },
  get [C80_R190G_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R190g b7d591b6 (scene19050)' });
  },
  get [C80_R190H_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R190h 719c1f92 (scene19054)' });
  },
  get [C80_R190I_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R190i 310b2442 (scene19058)' });
  },
  get [C80_R190J_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R190j f98013f4 (scene19062)' });
  },
  get [C80_R101_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R61_SOURCE.glbSha256], label: 'R101 7b5370f0 (scene4201)' });
  },
  // R61 updates only indoor geometry and keeps R60's site and exterior settings.
  get [C80_R61_SOURCE.glbSha256]() {
    return Object.freeze({ ...this[C80_R60_SOURCE.glbSha256], label: 'R61 7623243b (scene1009)' });
  },
  // R60 511d65c5 scenes 1005-1008: R59 + six visible technical/ceiling fixes (SOL, HIGH-QA-R59).
  [C80_R60_SOURCE.glbSha256]: Object.freeze({
    label: 'R60 511d65c5 (scene1005)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  [C80_R58_H17_H18_SOURCE.glbSha256]: Object.freeze({
    label: 'R58 H17/H18 8bd26e0b (scene1001)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  // R58 13d6c9c8 scenes 993-996: R57 + balcony tops, fronts, sides and door leaves (H74/H76).
  [C80_R58_SOURCE.glbSha256]: Object.freeze({
    label: 'R58 13d6c9c8 (scene993)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  // R57 80a53ae6 scenes 989-992: R56 + north slope snow guards (best estimate).
  [C80_R57_SOURCE.glbSha256]: Object.freeze({
    label: 'R57 80a53ae6 (scene989)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  // R56 2ef12195 scenes 985-988: R55 + visual-only tops over the C/B/A north storages.
  [C80_R56_SOURCE.glbSha256]: Object.freeze({
    label: 'R56 2ef12195 (scene985)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  // R55 597607e6 scenes 981-984: R52 + 2F door trims + north and south white waterboards.
  [C80_R55_SOURCE.glbSha256]: Object.freeze({
    label: 'R55 597607e6 (scene981)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  // R52 11702872 scenes 969-972: R50 + C/B/A 2F balconies from D (no glazing) + 2F balcony door frames.
  [C80_R52_SOURCE.glbSha256]: Object.freeze({
    label: 'R52 11702872 (scene969)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  // R50 2eb2a518 scenes 961-964: R49 + white 1F seam board fills (High H29/H31/H36).
  [C80_R50_SOURCE.glbSha256]: Object.freeze({
    label: 'R50 2eb2a518 (scene961)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  // R40 fcd19db0 scenes 921-924 = R39 + galvanized storage duct (owner review 16.17).
  // R43 8ff802b8 scenes 933-936: R41 (KP011 ladder, T2) + R42 duct + owner review 29.11 (gutters, gables, storages).
  // R44 621790ad scenes 937-940: R43 + coplanar surface separation (model QA, owner 29.11 23.43).
  // R45 af93f17e scenes 941-944: R44 without the raster Savo keypad decal over the vector panel.
  // R49 a3e3c8f1 scenes 957-960: R48 without the old KP011 north jamb faces inside the new 1F apertures.
  [C80_R49_SOURCE.glbSha256]: Object.freeze({
    label: 'R49 a3e3c8f1 (scene957)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  // R48 2b86d311 scenes 953-956: R47 + 1F apertures through the C/B/A massing, dark depth boxes, north 2F seam bands.
  [C80_R48_SOURCE.glbSha256]: Object.freeze({
    label: 'R48 2b86d311 (scene953)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  // R47 0d43c39c scenes 949-952: R45 + C/B/A facades duplicated from D (R46 2F, R47 1F).
  [C80_R47_SOURCE.glbSha256]: Object.freeze({
    label: 'R47 0d43c39c (scene949)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  [C80_R45_SOURCE.glbSha256]: Object.freeze({
    label: 'R45 af93f17e (scene941)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  [C80_R44_SOURCE.glbSha256]: Object.freeze({
    label: 'R44 621790ad (scene937)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  [C80_R43_SOURCE.glbSha256]: Object.freeze({
    label: 'R43 8ff802b8 (scene933)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  [C80_R40_SOURCE.glbSha256]: Object.freeze({
    label: 'R40 fcd19db0 (scene921)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  // R39 a02cef91 scenes 917-920 = R38 + owner review (13.1 to the existing sockets, island south).
  [C80_R39_SOURCE.glbSha256]: Object.freeze({
    label: 'R39 a02cef91 (scene917)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  // R38 c27c39e7 scenes 913-916 = R36 with the rebuilt D network (floor split, 9.2/13.1/4.1).
  [C80_R38_SOURCE.glbSha256]: Object.freeze({
    label: 'R38 c27c39e7 (scene913)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  // R36 71bb9b73 scenes 909-912 = R35 + D electrical network (concealed, technical review).
  [C80_R36_SOURCE.glbSha256]: Object.freeze({
    label: 'R36 71bb9b73 (scene909)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  // R35 74f21501 scenes 904/906-908 = R34 FOURWAY (KATTO5, ABC/BC north, D2F LV/KV) + views: baked exterior.
  [C80_R35_SOURCE.glbSha256]: Object.freeze({
    label: 'R35 74f21501 (scene904)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  // R34 99210ea5 scenes 822-825 = R33 + facades/party wall/frieze: same baked exterior as R32H.
  [C80_R34_SOURCE.glbSha256]: Object.freeze({
    label: 'R34 99210ea5 (scene822)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
  // R33 3a226f98 scenes 818-821 = R32H + D2F WC door leaf COW: same baked exterior as R32H.
  [C80_R33_SOURCE.glbSha256]: Object.freeze({
    label: 'R33 3a226f98 (scene818)',
    siteNetworks: true,
    runtimeExterior: Object.freeze({
      eastGable: false, gableBoarding: false, rainwater: false, carport: false, fiberBox: true,
    }),
  }),
});

export const r31ViewerSourceCapabilities = createViewerSourceCapabilities(R31_VIEWER_SOURCE_CAPABILITY_TABLE);

/** True only for an accepted model that explicitly allows this runtime part. */
export function r31RuntimeExteriorAllowed(capabilities, key) {
  return Boolean(capabilities && R31_RUNTIME_EXTERIOR_KEYS.includes(key) && capabilities.runtimeExterior[key] === true);
}
