/**
 * C80 R31 9e0bf34f: "Talotekniikka korostettuna" for the authenticated R31
 * review scenes 769-772 (owner 22.11.2026 17.08).
 *
 * R31 keeps R22's 13177 nodes byte-exact, so the R22 technical review roots
 * are reused by their original node index. R31 copy-on-write successors and
 * R31-only technical roots are listed explicitly with their exact source
 * names. Nodes that the source itself tags with a technical m5System are kept
 * too. Everything is resolved through the GLTFLoader node associations of the
 * mounted scene and fails closed (null) on any identity mismatch.
 * WORK_TEST/HOST_HOLD only: no CURRENT, as-built or installation claim.
 */
import { C80_620R22_REVIEW_MEP_NODES } from './privateModelC80620R22FloorRuntime.mjs';
import { R31_ROOFWATER_PROFILE, R110_ROOFWATER_PROFILE } from './privateModelR31RoofWater.mjs';
import { isR31FamilyViewerSha, r31ViewerLayerSceneReceipt, isR32HFamilySha, C80_R35_SOURCE, C80_R36_SOURCE, C80_R38_SOURCE, C80_R39_SOURCE, C80_R40_SOURCE, C80_R43_SOURCE, C80_R44_SOURCE, C80_R45_SOURCE, C80_R47_SOURCE, C80_R48_SOURCE, C80_R49_SOURCE, C80_R50_SOURCE, C80_R52_SOURCE, C80_R55_SOURCE, C80_R56_SOURCE, C80_R57_SOURCE, C80_R58_SOURCE, C80_R58_H17_H18_SOURCE, C80_R60_SOURCE, C80_R61_SOURCE, C80_R101_SOURCE, C80_R102_SOURCE, C80_R103_SOURCE, C80_R104_SOURCE, C80_R105_SOURCE, C80_R106_SOURCE, C80_R107_SOURCE, C80_R108_SOURCE, C80_R109_SOURCE, C80_R110_SOURCE, C80_R111_SOURCE, C80_R112_SOURCE, C80_R113_SOURCE, C80_R113L_SOURCE, C80_R114_SOURCE, C80_R115_SOURCE, C80_R116_SOURCE, C80_R117_SOURCE, C80_R118_SOURCE, C80_R119_SOURCE, C80_R120_SOURCE, C80_R120L_SOURCE, C80_R121_SOURCE, C80_R161_SOURCE, C80_R162_SOURCE, C80_R163_SOURCE, C80_R164_SOURCE, C80_R165_SOURCE, C80_R167_SOURCE, C80_R169_SOURCE, C80_R170_SOURCE, C80_R171_SOURCE, C80_R172_SOURCE, C80_R173_SOURCE, C80_R174_SOURCE, C80_R175_SOURCE, C80_R176_SOURCE, C80_R177_SOURCE, C80_R178_SOURCE, C80_R179_SOURCE, C80_R180_SOURCE, C80_R181_SOURCE, C80_R182_SOURCE, C80_R183_SOURCE, C80_R184_SOURCE, C80_R185_SOURCE, C80_R186_SOURCE, C80_R187_SOURCE, C80_R188D_SOURCE, C80_R188E_SOURCE, C80_R188F_SOURCE, C80_R188G_SOURCE, C80_R188H_SOURCE, C80_R188I_SOURCE, C80_R188P_SOURCE, C80_R188R_SOURCE, C80_R188T_SOURCE, C80_R188U_SOURCE, C80_R188V_SOURCE, C80_R188W_SOURCE, C80_R188X_SOURCE, C80_R188Y_SOURCE, C80_R188Z_SOURCE, C80_R189A_SOURCE, C80_R189B_SOURCE, C80_R189C_SOURCE, C80_R189D_SOURCE, C80_R189E_SOURCE, C80_R189F_SOURCE, C80_R189G_SOURCE, C80_R189H_SOURCE, C80_R189I_SOURCE, C80_R189J_SOURCE, C80_R189K_SOURCE, C80_R189L_SOURCE, C80_R189M_SOURCE, C80_R189N_SOURCE, C80_R189O_SOURCE, C80_R189P_SOURCE, C80_R189Q_SOURCE, C80_R189R_SOURCE, C80_R189S_SOURCE, C80_R189T_SOURCE, C80_R189U_SOURCE, C80_R189V_SOURCE, C80_R189W_SOURCE, C80_R189X_SOURCE, C80_R189Y_SOURCE, C80_R189Z_SOURCE, C80_R190A_SOURCE, C80_R190B_SOURCE, C80_R190C_SOURCE, C80_R190D_SOURCE, C80_R190E_SOURCE, C80_R190F_SOURCE, C80_R190G_SOURCE, C80_R190H_SOURCE, C80_R190I_SOURCE, C80_R190J_SOURCE } from './privateModelC80R31ReviewRuntime.mjs';

/** R31 COW successors of R22 review roots and R31-only technical roots. */
export const C80_R31_TECHNICAL_REVIEW_ADDITIONS = Object.freeze([
  [11727, 'P02_P03_1F_COLLECTOR_CONTEXT_2F_COW'],
  [12261, 'M5_WW74_C80_542_WITH_A_C_CONCEPTUAL_L100_BRANCHES_WORK_TEST_HOST_HOLD'],
  [12316, 'C80_548_K03_D2F_WC_KSO125_WALL_VISUAL_ROOT_WORK_TEST_HOST_HOLD__C80578_COW'],
  [12558, 'C80_R19_D1F_AV1_125_IV_KOTELO_LAATIKKO_JATKE_OWNER_STATED_OPTIN_WORK_TEST'],
  [12568, 'VM20_20261119_RED2_PHOTO_VISIBLE_WORK_TEST_HOST_HOLD_ROOT'],
  [13167, 'C80_620R22_S2_HEADLESS_HANDSHOWER_ONLY_R21_DONOR_EXACT_WORK_TEST_HOST_HOLD'],
  [13179, 'PK1_DN32_CONCEALED_BRANCH_TO_PA2_D4_AFTER_BASIN_TRAP'],
  [13180, 'PK1_TO_EXISTING_PA2_D4_JOIN_TEE_MODEL_ONLY'],
  [13181, 'PK1_MJ64_DN32_ONE_GRADED_ADAPTER_OLD_JOIN_TO_NEW_D4_WORK_TEST_HOST_HOLD'],
  [13227, 'C80_018_PA1_TALIS_S2_BIDETTE_WALL_BRACKET_WT_REBASED_ON_V87'],
  [13228, 'C80_018_PA1_TALIS_S2_BIDETTE_HANDLE_WT_REBASED_ON_V87'],
  [13229, 'C80_018_PA1_TALIS_S2_BIDETTE_SPRAY_HEAD_WT_REBASED_ON_V87'],
  [13230, 'C80_018_PA1_TALIS_S2_BIDETTE_SPRAY_NOZZLE_WT_REBASED_ON_V87'],
  [13231, 'C80_018_PA1_TALIS_S2_BIDETTE_PHOTO_VISIBLE_HOSE_WT_REBASED_ON_V87'],
  [13236, 'MJ04_OWNER2026_S1_GLASS_AS9000_S2_SAUNA_INLET_STUBS_COW_ROOT'],
  [13237, 'D1F-SW-01_2026_GREEN_SWITCH_OWNER_WORKTEST_ROOT'],
  [13238, 'D1F-SW-02_2026_GREEN_SWITCH_OWNER_WORKTEST_ROOT'],
  [13239, 'D1F-SW-03_COW_WALLFACE_HOSTED_ONLY_NEW_SCENES'],
  [13246, 'D2F-SW-05_COW_DOOR_WALL_HOSTED_ONLY_NEW_SCENES'],
  [13250, 'MJ64_REHOST__P02_1F_KV_LV_CONNECTIONS_WORK_TEST_ROOT_PA2_WC385_INTEGRATION_COW_PA2_ENDPOINT_REHOST_20261114_COW_HOT_COLD_CLEARANCE_428_COW'],
  [13253, 'C80_620R24_L10_D2FWC_DRAIN_BODY_AND_OUTLET_WORK_TEST_HOST_HOLD'],
  [13309, 'R25_L10_HIST2015_REASONED_WC_V75_OPTIN_BRANCH_ROOT_WORK_TEST_HOLD'],
  [13319, 'D2F_KITCHEN_2026_PHOTO_WASTE_VISIBLE_TRAP_U_ELBOW_APPLIANCE_HOSE_ROOT_WORK_TEST_D2F_KITCHEN_WASTE_SEMANTIC_PARENT_COW'],
  [13324, 'R25_K8_RK42_D1F_ELECTRICAL_ROUTE_OPTIN_ROOT_WORK_TEST_HOST_HOLD'],
  [13325, 'R28_L13_D2F_IV160_ROOFJOIN_49MM_VISUAL_COW_WORK_TEST_HOST_HOLD'],
  [13331, 'C80_620R21_K14_ROOT_T110_VIEMARI_PLUS_G2S07_RK_XPLUS94MM_OPTIN_1F_BOTH_ROOT_K1_EASTWALL_COW_ROOT_R24_L12_WW_SEMANTIC_COW_ROOT_D2F_KITCHEN_WASTE_SEMANTIC_PARENT_COW_R29_D1F_WASTE_SEMANTIC_COW'],
  [13358, 'V93_IV_B_MJ01_REV2_TECH_2F_EXCLUDE_HIST2015_HIGH_WALL_P02_COW_P02_COW_R24_L12_WW_SEMANTIC_COW_ROOT_D2F_KITCHEN_WASTE_SEMANTIC_PARENT_COW_E220S_ROOF_HOST_WT'],
  [13472, 'D2F_MIXER_HOSE_CONNECTOR_ROOT_NO_HYDRAULIC_PROOF'],
  [13488, 'NIBE_COMPACT_R300_FRONT_NORTH_WC_WORK_TEST_HOST_HOLD'],
  [13491, 'P02_2F_KV_LV_CONNECTIONS_WORK_TEST_ROOT_R300_CASING_INTERSECTIONS_EXCLUDED'],
  [13494, 'D2F_NIBE_VISIBLE_COPPER_ROUTES_ONLY_WORK_TEST'],
  [13499, 'K8_R31_RK14_2_2015_SOURCE_ASSOCIATION_OPTIN_ROOT'],
  [13500, 'D2F_RK14_3_2015_LIESITUULETIN_TO_SAVO_LOGICAL_DIAGRAM_WORK_TEST_HOST_HOLD'],
  [13505, 'V93_IV_B_MJ01_REV2_TECH_2F_EXCLUDE_HIST2015_HIGH_WALL_P02_COW_P03_ONE_V75_COW_R24_L12_WW_SEMANTIC_COW_ROOT_D2F_KITCHEN_WASTE_SEMANTIC_PARENT_COW__L12_D2F_V75_V110_COW_R31_SCENE764_COW_R31_SC767_2F_SOURCE_EXACT'],
  [13506, 'K8_RK14_1_2F_LIVING_2015_GROUP_VISUAL_WORK_ASSUMPTION_NOT_CABLE_2026__REBASED_SCENE768'],
].map(([node, name]) => Object.freeze({ node, name })));

/**
 * R32H c26d99c1 only: roof-water parts baked into the model (T12 eaves gutters + five
 * downpipes at the owner points, P6 carport gutters). Owner 23.11.2026 10.50: the
 * downpipes must stay visible in "Talotekniikka korostettuna" next to the roof-water
 * continuations. Exact name per node index; any mismatch keeps none of them.
 */
export const C80_R32H_ROOFWATER_REVIEW_ROOTS = Object.freeze([
  [13808, 'R32_T12_GUTTERS_AND_5_DOWNPIPES_OWNER_POINTS'],
  [13812, 'P6_2022_GUTTERS_CARRIER_G1_ZUP_TO_GLTF_YUP_R32'],
].map(([node, name]) => Object.freeze({ node, name })));
/**
 * R35 (FOURWAY): the T12/KATTO5 gutters, outlets and the five downpipes are the COW root 14184
 * inside the BC north envelope 14185 (13808 stays in the JSON but in no R35 view scene).
 */
export const C80_R35_ROOFWATER_REVIEW_ROOTS = Object.freeze([
  [14184, 'BC_NORTH_WATER_TRANSFER_PHOTO5_FIVE_OUTLETS_COW_ROOT'],
  [13812, 'P6_2022_GUTTERS_CARRIER_G1_ZUP_TO_GLTF_YUP_R32'],
].map(([node, name]) => Object.freeze({ node, name })));
/** R43: the gutter/downpipe parents are brown COW copies (14184->14391 inside envelope 14392, 13812->14389). */
export const C80_R43_ROOFWATER_REVIEW_ROOTS = Object.freeze([
  [14391, 'BC_NORTH_WATER_TRANSFER_PHOTO5_FIVE_OUTLETS_COW_ROOT__R43_COW'],
  [14389, 'P6_2022_GUTTERS_CARRIER_G1_ZUP_TO_GLTF_YUP_R32__R43_COW'],
].map(([node, name]) => Object.freeze({ node, name })));
const R101_WORK_TEST_RAIN_ROOTS = Object.freeze([
  [15359, 'R86_REMAP_R83_H3_RAIN5_CD_N_DOWNPIPE_OFFSET_AND_VERTICAL_WORK_TEST_NOT_GROUND_CONNECTED'],
  [15360, 'R86_REMAP_R83_H3_RAIN5_CD_S_DOWNPIPE_OFFSET_AND_VERTICAL_WORK_TEST_NOT_GROUND_CONNECTED'],
  [15361, 'R86_REMAP_R83_H3_RAIN5_CB_S_DOWNPIPE_OFFSET_AND_VERTICAL_WORK_TEST_NOT_GROUND_CONNECTED'],
  [15362, 'R86_REMAP_R83_H3_RAIN5_AB_N_DOWNPIPE_OFFSET_AND_VERTICAL_WORK_TEST_NOT_GROUND_CONNECTED'],
  [15363, 'R86_REMAP_R83_H3_RAIN5_AB_S_DOWNPIPE_OFFSET_AND_VERTICAL_WORK_TEST_NOT_GROUND_CONNECTED'],
].map(([node, name]) => Object.freeze({node, name})));
// R102: H3 C/D-north envelope COW 15587/15586 with one curved downpipe (owner card K6); R86 straight 15359 removed.
const R102_WORK_TEST_RAIN_ROOTS = Object.freeze([
  ...C80_R43_ROOFWATER_REVIEW_ROOTS.filter(r => r.node !== 14391),
  Object.freeze({node: 15586, name: 'R101_H3_CDN_CURVED_ROOT_COW__n15586'}),
  ...R101_WORK_TEST_RAIN_ROOTS.filter(r => r.node !== 15359),
]);
// R103: one curved downpipe per outlet (R86 duplicates 15360-15363 and swan necks removed); envelope COW 15699/15698.
const R103_WORK_TEST_RAIN_ROOTS = Object.freeze([
  ...C80_R43_ROOFWATER_REVIEW_ROOTS.filter(r => r.node !== 14391),
  Object.freeze({node: 15698, name: 'R101_H3_CDN_CURVED_ROOT_COW__n15586__R103'}),
  ...[[15598, 'CD_S'], [15599, 'CB_S'], [15600, 'AB_N'], [15601, 'AB_S']].map(([node, tag]) =>
    Object.freeze({node, name: `R103_${tag}_DOWNPIPE_CURVED_ONE_PIPE_PER_OUTLET_WORK_TEST`})),
]);
// R104: pipes end in the gutter wells / SW temporary gutter; wells and gutter are baked visible roof-water parts.
const R104_WORK_TEST_RAIN_ROOTS = Object.freeze([
  ...R103_WORK_TEST_RAIN_ROOTS.filter(r => ![15598, 15599, 15600, 15601].includes(r.node)),
  ...[[15705, 'CD_S'], [15706, 'CB_S'], [15707, 'AB_N'], [15708, 'AB_S']].map(([node, tag]) =>
    Object.freeze({node, name: `R104_${tag}_DOWNPIPE_CURVED_INTO_GUTTER_WELL_WORK_TEST`})),
  Object.freeze({node: 15709, name: 'R104_GUTTER_WELLS_NW_NE_SE_CB_HOOD_D300_SKIRT_D460_WORK_ASSUMPTION'}),
  Object.freeze({node: 15710, name: 'R104_SW_TEMPORARY_HALF_ROUND_GUTTER_150_ALONG_TERRACE_STEP_WORK_TEST'}),
]);
// R105: Merika Elegance 1790RS wells against the plinth; the CD north pipe is rebuilt inside the CDN root (new COW).
const R105_WORK_TEST_RAIN_ROOTS = Object.freeze([
  ...R104_WORK_TEST_RAIN_ROOTS.filter(r => ![15698, 15706, 15707, 15708, 15709].includes(r.node)),
  Object.freeze({node: 16004, name: 'R101_H3_CDN_CURVED_ROOT_COW__n15586__R103__R105'}),
  ...[[15944, 'CB_S'], [15945, 'AB_N'], [15946, 'AB_S']].map(([node, tag]) =>
    Object.freeze({node, name: `R105_${tag}_DOWNPIPE_OUTLET_INTO_ELEGANCE_BASKET_WORK_TEST`})),
  ...[[15939, 'NW'], [15940, 'NE'], [15941, 'SE'], [15942, 'CB']].map(([node, tag]) =>
    Object.freeze({node, name: `R105_GUTTER_WELL_${tag}_MERIKA_ELEGANCE_1790RS_AGAINST_PLINTH_WORK_TEST`})),
]);
// R106: the NW well is rebuilt with its outlet along the wall (new node).
const R106_WORK_TEST_RAIN_ROOTS = Object.freeze([
  ...R105_WORK_TEST_RAIN_ROOTS.filter(r => r.node !== 15939),
  Object.freeze({node: 16007, name: 'R106_GUTTER_WELL_NW_MERIKA_ELEGANCE_1790RS_OUTLET_ALONG_WALL_NORTH_WORK_TEST'}),
]);
// R108: the NE well is rebuilt with its hose along the plinth (new node).
const R108_WORK_TEST_RAIN_ROOTS = Object.freeze([
  ...R106_WORK_TEST_RAIN_ROOTS.filter(r => r.node !== 15940),
  Object.freeze({node: 16055, name: 'R108_GUTTER_WELL_NE_MERIKA_ELEGANCE_1790RS_HOSE_ALONG_PLINTH_WORK_TEST'}),
]);
// R110: the NW well outlet turns south along the wall (owner 7.12.2026 15.44, reconciled with the technical view).
const R110_WORK_TEST_RAIN_ROOTS = Object.freeze([
  ...R108_WORK_TEST_RAIN_ROOTS.filter(r => r.node !== 16007),
  Object.freeze({node: 16064, name: 'R110_GUTTER_WELL_NW_MERIKA_ELEGANCE_1790RS_OUTLET_ALONG_WALL_SOUTH_WORK_TEST'}),
]);
// R111: the downpipe outlets are round swept tubes (owner 7.12.2026 16.44); COW names follow.
const R111_WORK_TEST_RAIN_ROOTS = Object.freeze([
  ...R110_WORK_TEST_RAIN_ROOTS.filter(r => ![16004, 15705, 15944, 15945, 15946].includes(r.node)),
  Object.freeze({node: 16071, name: 'R101_H3_CDN_CURVED_ROOT_COW__n15586__R103__R105__R111'}),
  Object.freeze({node: 16070, name: 'R104_CD_S_DOWNPIPE_CURVED_INTO_GUTTER_WELL_WORK_TEST__R111'}),
  Object.freeze({node: 16068, name: 'R105_CB_S_DOWNPIPE_OUTLET_INTO_ELEGANCE_BASKET_WORK_TEST__R111'}),
  Object.freeze({node: 16066, name: 'R105_AB_N_DOWNPIPE_OUTLET_INTO_ELEGANCE_BASKET_WORK_TEST__R111'}),
  Object.freeze({node: 16067, name: 'R105_AB_S_DOWNPIPE_OUTLET_INTO_ELEGANCE_BASKET_WORK_TEST__R111'}),
]);
// R117: the NW downpipe root 16071 is rebuilt (swan-neck to ~5.00) as 16294.
const R117_WORK_TEST_RAIN_ROOTS = Object.freeze([
  ...R111_WORK_TEST_RAIN_ROOTS.filter(r => r.node !== 16071),
  Object.freeze({node: 16294, name: 'R101_H3_CDN_CURVED_ROOT_COW__n15586__R103__R105__R111__R117'}),
]);
// R161 (ChatGPT R149/R150 rain-water copies; R161 view family): CB well + downpipe and D SW downspout + funnel.
const R161_WORK_TEST_RAIN_ROOTS = Object.freeze([
  ...R117_WORK_TEST_RAIN_ROOTS,
  Object.freeze({node: 16463, name: 'R149_CB_WELL_ASSUMED_NOT_SURVEYED'}),
  Object.freeze({node: 16464, name: 'R149_CB_DOWNPIPE_FENCE_CLEAR_TRIAL'}),
  Object.freeze({node: 16470, name: 'R150_D_SW_downspout'}),
  Object.freeze({node: 16471, name: 'R150_D_SW_funnel'}),
]);
// R188d (Claude 19.12.2026): the NW downpipe root 16294 was copied by the ChatGPT G1 chain as 19061 and the CB downpipe
// 16464 by the Claude K1 row (end ring to the G1 64-gon) as 19208.
const R188D_WORK_TEST_RAIN_ROOTS = Object.freeze(R161_WORK_TEST_RAIN_ROOTS.map(r =>
  r.node === 16294 ? Object.freeze({node: 19061, name: 'R101_H3_CDN_CURVED_ROOT_COW__n15586__R103__R105__R111__R117__R188_G1_ISOLATED_G1_COW__R188C_G1_ON_R188B'})
  : r.node === 16464 ? Object.freeze({node: 19208, name: 'R149_CB_DOWNPIPE_FENCE_CLEAR_TRIAL__R188d'}) : r));
const roofWaterRootsFor = sha => sha === C80_R188D_SOURCE.glbSha256 || sha === C80_R188E_SOURCE.glbSha256 || sha === C80_R188F_SOURCE.glbSha256 || sha === C80_R188G_SOURCE.glbSha256 || sha === C80_R188H_SOURCE.glbSha256 || sha === C80_R188I_SOURCE.glbSha256 || sha === C80_R188P_SOURCE.glbSha256 || sha === C80_R188R_SOURCE.glbSha256 || sha === C80_R188T_SOURCE.glbSha256 || sha === C80_R188U_SOURCE.glbSha256 || sha === C80_R188V_SOURCE.glbSha256 || sha === C80_R188W_SOURCE.glbSha256 || sha === C80_R188X_SOURCE.glbSha256 || sha === C80_R188Y_SOURCE.glbSha256 || sha === C80_R188Z_SOURCE.glbSha256 || sha === C80_R189A_SOURCE.glbSha256 || sha === C80_R189B_SOURCE.glbSha256 || sha === C80_R189C_SOURCE.glbSha256 || sha === C80_R189D_SOURCE.glbSha256 || sha === C80_R189E_SOURCE.glbSha256 || sha === C80_R189F_SOURCE.glbSha256 || sha === C80_R189G_SOURCE.glbSha256 || sha === C80_R189H_SOURCE.glbSha256 || sha === C80_R189I_SOURCE.glbSha256 || sha === C80_R189J_SOURCE.glbSha256 || sha === C80_R189K_SOURCE.glbSha256 || sha === C80_R189L_SOURCE.glbSha256 || sha === C80_R189M_SOURCE.glbSha256 || sha === C80_R189N_SOURCE.glbSha256 || sha === C80_R189O_SOURCE.glbSha256 || sha === C80_R189P_SOURCE.glbSha256 || sha === C80_R189Q_SOURCE.glbSha256 || sha === C80_R189R_SOURCE.glbSha256 || sha === C80_R189S_SOURCE.glbSha256 || sha === C80_R189T_SOURCE.glbSha256 || sha === C80_R189U_SOURCE.glbSha256 || sha === C80_R189V_SOURCE.glbSha256 || sha === C80_R189W_SOURCE.glbSha256 || sha === C80_R189X_SOURCE.glbSha256 || sha === C80_R189Y_SOURCE.glbSha256 || sha === C80_R189Z_SOURCE.glbSha256 || sha === C80_R190A_SOURCE.glbSha256 || sha === C80_R190B_SOURCE.glbSha256 || sha === C80_R190C_SOURCE.glbSha256 || sha === C80_R190D_SOURCE.glbSha256 || sha === C80_R190E_SOURCE.glbSha256 || sha === C80_R190F_SOURCE.glbSha256 || sha === C80_R190G_SOURCE.glbSha256 || sha === C80_R190H_SOURCE.glbSha256 || sha === C80_R190I_SOURCE.glbSha256 || sha === C80_R190J_SOURCE.glbSha256 ? R188D_WORK_TEST_RAIN_ROOTS : sha === C80_R161_SOURCE.glbSha256 || sha === C80_R162_SOURCE.glbSha256 || sha === C80_R163_SOURCE.glbSha256 || sha === C80_R164_SOURCE.glbSha256 || sha === C80_R165_SOURCE.glbSha256 || sha === C80_R167_SOURCE.glbSha256 || sha === C80_R169_SOURCE.glbSha256 || sha === C80_R170_SOURCE.glbSha256 || sha === C80_R171_SOURCE.glbSha256 || sha === C80_R172_SOURCE.glbSha256 || sha === C80_R173_SOURCE.glbSha256 || sha === C80_R174_SOURCE.glbSha256 || sha === C80_R175_SOURCE.glbSha256 || sha === C80_R176_SOURCE.glbSha256 || sha === C80_R177_SOURCE.glbSha256 || sha === C80_R178_SOURCE.glbSha256 || sha === C80_R179_SOURCE.glbSha256 || sha === C80_R180_SOURCE.glbSha256 || sha === C80_R181_SOURCE.glbSha256 || sha === C80_R182_SOURCE.glbSha256 || sha === C80_R183_SOURCE.glbSha256 || sha === C80_R184_SOURCE.glbSha256 || sha === C80_R185_SOURCE.glbSha256 || sha === C80_R186_SOURCE.glbSha256 || sha === C80_R187_SOURCE.glbSha256 ? R161_WORK_TEST_RAIN_ROOTS : sha === C80_R120_SOURCE.glbSha256 || sha === C80_R120L_SOURCE.glbSha256 || sha === C80_R121_SOURCE.glbSha256 || sha === C80_R119_SOURCE.glbSha256 || sha === C80_R118_SOURCE.glbSha256 || sha === C80_R117_SOURCE.glbSha256 ? R117_WORK_TEST_RAIN_ROOTS : sha === C80_R116_SOURCE.glbSha256 || sha === C80_R115_SOURCE.glbSha256 || sha === C80_R114_SOURCE.glbSha256 || sha === C80_R113L_SOURCE.glbSha256 || sha === C80_R113_SOURCE.glbSha256 || sha === C80_R112_SOURCE.glbSha256 || sha === C80_R111_SOURCE.glbSha256 ? R111_WORK_TEST_RAIN_ROOTS
  : sha === C80_R110_SOURCE.glbSha256 ? R110_WORK_TEST_RAIN_ROOTS
  : sha === C80_R109_SOURCE.glbSha256 || sha === C80_R108_SOURCE.glbSha256 ? R108_WORK_TEST_RAIN_ROOTS
  : sha === C80_R107_SOURCE.glbSha256 || sha === C80_R106_SOURCE.glbSha256 ? R106_WORK_TEST_RAIN_ROOTS
  : sha === C80_R105_SOURCE.glbSha256 ? R105_WORK_TEST_RAIN_ROOTS
  : sha === C80_R104_SOURCE.glbSha256 ? R104_WORK_TEST_RAIN_ROOTS
  : sha === C80_R103_SOURCE.glbSha256 ? R103_WORK_TEST_RAIN_ROOTS
  : sha === C80_R102_SOURCE.glbSha256 ? R102_WORK_TEST_RAIN_ROOTS
  : sha === C80_R101_SOURCE.glbSha256
  ? [...C80_R43_ROOFWATER_REVIEW_ROOTS, ...R101_WORK_TEST_RAIN_ROOTS]
  : sha === C80_R43_SOURCE.glbSha256 || sha === C80_R44_SOURCE.glbSha256 || sha === C80_R45_SOURCE.glbSha256 || sha === C80_R47_SOURCE.glbSha256 || sha === C80_R48_SOURCE.glbSha256 || sha === C80_R49_SOURCE.glbSha256 || sha === C80_R50_SOURCE.glbSha256 || sha === C80_R52_SOURCE.glbSha256 || sha === C80_R55_SOURCE.glbSha256 || sha === C80_R56_SOURCE.glbSha256 || sha === C80_R57_SOURCE.glbSha256 || sha === C80_R58_SOURCE.glbSha256 || sha === C80_R58_H17_H18_SOURCE.glbSha256 || sha === C80_R60_SOURCE.glbSha256 || sha === C80_R61_SOURCE.glbSha256 ? C80_R43_ROOFWATER_REVIEW_ROOTS : (sha === C80_R35_SOURCE.glbSha256 || sha === C80_R36_SOURCE.glbSha256 || sha === C80_R38_SOURCE.glbSha256 || sha === C80_R39_SOURCE.glbSha256 || sha === C80_R40_SOURCE.glbSha256 ? C80_R35_ROOFWATER_REVIEW_ROOTS : C80_R32H_ROOFWATER_REVIEW_ROOTS);

/** Review system key of the roof-water parts (gutters, downpipes). */
export const C80_R31_ROOFWATER_SYSTEM = 'SADEVESI';
// Owner 7.12.2026 15.44: the model's own gutter wells, downpipes and the SW gutter (R101+) colour as SADEVESI too,
// so the technical view shows them together with the roof-water continuations.
const ROOFWATER_ROOT_NAMES = new Set([...C80_R32H_ROOFWATER_REVIEW_ROOTS, ...C80_R35_ROOFWATER_REVIEW_ROOTS, ...C80_R43_ROOFWATER_REVIEW_ROOTS,
  ...R101_WORK_TEST_RAIN_ROOTS, ...R102_WORK_TEST_RAIN_ROOTS, ...R103_WORK_TEST_RAIN_ROOTS, ...R104_WORK_TEST_RAIN_ROOTS,
  ...R105_WORK_TEST_RAIN_ROOTS, ...R106_WORK_TEST_RAIN_ROOTS, ...R108_WORK_TEST_RAIN_ROOTS, ...R110_WORK_TEST_RAIN_ROOTS,
  ...R111_WORK_TEST_RAIN_ROOTS, ...R117_WORK_TEST_RAIN_ROOTS, ...R161_WORK_TEST_RAIN_ROOTS, ...R188D_WORK_TEST_RAIN_ROOTS].map(({ name }) => name));

// Owner 28.12.2026: the R189 series carries the same model gutter wells (R110 Elegance) and the NE surface pipe;
// without this it fell back to the R31 overlay wells, drawn twice over the model's own wells.
const R189_ROOFWATER_SHAS = new Set([C80_R189A_SOURCE, C80_R189B_SOURCE, C80_R189C_SOURCE, C80_R189D_SOURCE, C80_R189E_SOURCE,
  C80_R189F_SOURCE, C80_R189G_SOURCE, C80_R189H_SOURCE, C80_R189I_SOURCE, C80_R189J_SOURCE, C80_R189K_SOURCE, C80_R189L_SOURCE,
  C80_R189M_SOURCE, C80_R189N_SOURCE, C80_R189O_SOURCE, C80_R189P_SOURCE, C80_R189Q_SOURCE, C80_R189R_SOURCE, C80_R189S_SOURCE, C80_R189T_SOURCE, C80_R189U_SOURCE, C80_R189V_SOURCE, C80_R189W_SOURCE, C80_R189X_SOURCE, C80_R189Y_SOURCE, C80_R189Z_SOURCE, C80_R190A_SOURCE, C80_R190B_SOURCE, C80_R190C_SOURCE, C80_R190D_SOURCE, C80_R190E_SOURCE, C80_R190F_SOURCE, C80_R190G_SOURCE, C80_R190H_SOURCE, C80_R190I_SOURCE, C80_R190J_SOURCE].map(source => source.glbSha256));
/** Roof-water overlay profile for the loaded model: R110 draws surface pipes from the model's Elegance well outlets. */
export const c80RoofWaterProfileFor = sha => sha === C80_R120_SOURCE.glbSha256 || sha === C80_R120L_SOURCE.glbSha256 || sha === C80_R121_SOURCE.glbSha256 || sha === C80_R161_SOURCE.glbSha256 || sha === C80_R162_SOURCE.glbSha256 || sha === C80_R163_SOURCE.glbSha256 || sha === C80_R164_SOURCE.glbSha256 || sha === C80_R165_SOURCE.glbSha256 || sha === C80_R167_SOURCE.glbSha256 || sha === C80_R169_SOURCE.glbSha256 || sha === C80_R170_SOURCE.glbSha256 || sha === C80_R171_SOURCE.glbSha256 || sha === C80_R172_SOURCE.glbSha256 || sha === C80_R173_SOURCE.glbSha256 || sha === C80_R174_SOURCE.glbSha256 || sha === C80_R175_SOURCE.glbSha256 || sha === C80_R176_SOURCE.glbSha256 || sha === C80_R177_SOURCE.glbSha256 || sha === C80_R178_SOURCE.glbSha256 || sha === C80_R179_SOURCE.glbSha256 || sha === C80_R180_SOURCE.glbSha256 || sha === C80_R181_SOURCE.glbSha256 || sha === C80_R182_SOURCE.glbSha256 || sha === C80_R183_SOURCE.glbSha256 || sha === C80_R184_SOURCE.glbSha256 || sha === C80_R185_SOURCE.glbSha256 || sha === C80_R186_SOURCE.glbSha256 || sha === C80_R187_SOURCE.glbSha256 || sha === C80_R188D_SOURCE.glbSha256 || sha === C80_R188E_SOURCE.glbSha256 || sha === C80_R188F_SOURCE.glbSha256 || sha === C80_R188G_SOURCE.glbSha256 || sha === C80_R188H_SOURCE.glbSha256 || sha === C80_R188I_SOURCE.glbSha256 || sha === C80_R188P_SOURCE.glbSha256 || sha === C80_R188R_SOURCE.glbSha256 || sha === C80_R188T_SOURCE.glbSha256 || sha === C80_R188U_SOURCE.glbSha256 || sha === C80_R188V_SOURCE.glbSha256 || sha === C80_R188W_SOURCE.glbSha256 || sha === C80_R188W_SOURCE.glbSha256 || sha === C80_R188W_SOURCE.glbSha256 || sha === C80_R188W_SOURCE.glbSha256 || sha === C80_R188W_SOURCE.glbSha256 || sha === C80_R188W_SOURCE.glbSha256 || sha === C80_R188W_SOURCE.glbSha256 || sha === C80_R188W_SOURCE.glbSha256 || sha === C80_R188W_SOURCE.glbSha256 || sha === C80_R188W_SOURCE.glbSha256 || sha === C80_R188W_SOURCE.glbSha256 || sha === C80_R188W_SOURCE.glbSha256 || sha === C80_R188W_SOURCE.glbSha256 || sha === C80_R188W_SOURCE.glbSha256 || sha === C80_R188W_SOURCE.glbSha256 || sha === C80_R188W_SOURCE.glbSha256 || sha === C80_R188W_SOURCE.glbSha256 || sha === C80_R188W_SOURCE.glbSha256 || sha === C80_R188W_SOURCE.glbSha256 || sha === C80_R119_SOURCE.glbSha256 || sha === C80_R118_SOURCE.glbSha256 || sha === C80_R117_SOURCE.glbSha256 || sha === C80_R116_SOURCE.glbSha256 || sha === C80_R115_SOURCE.glbSha256 || sha === C80_R114_SOURCE.glbSha256 || sha === C80_R113L_SOURCE.glbSha256 || sha === C80_R113_SOURCE.glbSha256 || sha === C80_R112_SOURCE.glbSha256 || sha === C80_R111_SOURCE.glbSha256 || sha === C80_R110_SOURCE.glbSha256 || R189_ROOFWATER_SHAS.has(sha) ? R110_ROOFWATER_PROFILE : R31_ROOFWATER_PROFILE;

/** SADEVESI for a mesh inside an exact roof-water review root, otherwise null. */
export function c80R31RoofWaterSystemOf(object, root) {
  for (let node = object; node && node !== root; node = node.parent) {
    const name = typeof node.name === 'string' ? node.name : '';
    if (ROOFWATER_ROOT_NAMES.has(name) && node.userData?.presentationOnly !== true) return C80_R31_ROOFWATER_SYSTEM;
  }
  return null;
}

/** Source m5System tags that mark a technical node (ILMANVAIHTO = IV). */
export const C80_R31_TECHNICAL_SYSTEMS = Object.freeze(['SAHKO', 'VESI', 'IV', 'VIEMARI', 'ILMANVAIHTO']);

const R22_NODES = new Set(C80_620R22_REVIEW_MEP_NODES);
const ADDED = new Map(C80_R31_TECHNICAL_REVIEW_ADDITIONS.map(({ node, name }) => [node, name]));
const SYSTEMS = new Set(C80_R31_TECHNICAL_SYSTEMS);

/** Which source nodes of the R31 JSON are review roots (pure, for tests). */
/** R43/R44: the grey T110 roof vent is a COW root of review node 12239 and stays in technical review (VIEMARI). */
export const C80_R43_TECHNICAL_REVIEW_COW_ADDITIONS = Object.freeze([
  [14381, 'C80_512_T110_2015_ROOF_VENT_OPEN_END_2F_BOTH_WORK_TEST_HOST_HOLD__R43_ROOF_GREY'],
].map(([node, name]) => Object.freeze({ node, name })));
/** R44: COW copies of two explicit review additions (their wall/floor neighbours moved 1.3 mm, model QA). */
export const C80_R44_TECHNICAL_REVIEW_COW_ADDITIONS = Object.freeze([
  [14502, 'C80_620R22_S2_HEADLESS_HANDSHOWER_ONLY_R21_DONOR_EXACT_WORK_TEST_HOST_HOLD__R44_COW'],
  [14507, 'NIBE_COMPACT_R300_FRONT_NORTH_WC_WORK_TEST_HOST_HOLD__R44_COW'],
].map(([node, name]) => Object.freeze({ node, name })));
const C80_R117_TECHNICAL_REVIEW_COW_ADDITIONS = Object.freeze([
  Object.freeze({node: 16293, name: 'C80R2_V29_KIV_WALLFIT_2F_OWNER2026_KIV005_POINT_COW_GROUP_WORK_TEST_HOST_HOLD__R117'}),
]);
// R165: the V11A material pass copied the kitchen hood root 12622 (listed by id upstream) as 17591.
const C80_R165_TECHNICAL_REVIEW_COW_ADDITIONS = Object.freeze([
  Object.freeze({node: 17591, name: 'SAVO_I7603_ISASC505_INSTALLED_HOOD_ROOT_WORK_TEST__R165'}),
]);
// R173 SAVO600: hood internals root 17591 and white shells 12623/12625 moved 122.54 mm down (18697/18698/18699),
// upper telescope 12624 extended to 437.54 mm (18701); owner 600 mm above the hob.
const C80_R173_TECHNICAL_REVIEW_COW_ADDITIONS = Object.freeze([
  Object.freeze({node: 18697, name: 'SAVO_I7603_ISASC505_INSTALLED_HOOD_ROOT_WORK_TEST__R165__R173_OWNER600'}),
  Object.freeze({node: 18698, name: 'SAVO_I7603_WHITE_LOWER_SHELL_560MM_VISUAL_PROXY_WORK_TEST__R173_OWNER600'}),
  Object.freeze({node: 18699, name: 'SAVO_I7603_VISIBLE_HORIZONTAL_BODY_JOIN_VISUAL_PROXY_WORK_TEST__R173_OWNER600'}),
  Object.freeze({node: 18701, name: 'SAVO_I7603_WHITE_UPPER_TELESCOPE_437P54MM_OWNER600_WORK_TEST__R173'}),
]);
// R177 KPH floor +80: the Bosch washer root 11996 (listed by id upstream) was copied 15.5 mm up as 18884.
const C80_R177_TECHNICAL_REVIEW_COW_ADDITIONS = Object.freeze([
  Object.freeze({node: 18884, name: 'MJ54_BOSCH_WNG254ABSN_CORRECT_PUMP_FRONT_RIGHT_WORK_TEST_HOST_HOLD_SAVO180_SG5_RIGHT_COFIT_BOSCH_FRONT_CONTROL_LEFT_RIGHT_OWNER_MANUFACTURER_CORRECT_20261111__R177_KPH80'}),
]);
// R179 MJ79: the D1F socket host root 12510 (listed by id upstream) was copied as 18928 with the angled PR03/PR05 clones.
const C80_R179_TECHNICAL_REVIEW_COW_ADDITIONS = Object.freeze([
  Object.freeze({node: 18928, name: 'D1F_PRV4_PR0607_FACE_HOST_SC334_335_ROOT__R179'}),
]);
// R180 kitchen photo fit: the KIV100 wall group root 16293 (listed by id upstream) was copied as 18936 (anchor 001 moved).
const C80_R180_TECHNICAL_REVIEW_COW_ADDITIONS = Object.freeze([
  Object.freeze({node: 18936, name: 'C80R2_V29_KIV_WALLFIT_2F_OWNER2026_KIV005_POINT_COW_GROUP_WORK_TEST_HOST_HOLD__R117__R180'}),
]);
// R181 living room photo fit: the KIV100 wall group 18936 was copied again as 18955 (anchor 003 moved) and the
// 2F ceiling outlet root 11858 (listed by id upstream) as 18967 (CP-04/CP-05 moved).
const C80_R181_TECHNICAL_REVIEW_COW_ADDITIONS = Object.freeze([
  Object.freeze({node: 18955, name: 'C80R2_V29_KIV_WALLFIT_2F_OWNER2026_KIV005_POINT_COW_GROUP_WORK_TEST_HOST_HOLD__R117__R180__R181'}),
  Object.freeze({node: 18967, name: 'OWNER_2F_CEILING_PLUG_OUTLETS_8_ROOT_WORK_TEST_HOST_HOLD__R181'}),
]);
// R185 bedroom socket row: the R179 socket host 18928 was copied as 18992 (TV point, PR03 and PR05 moved).
const C80_R185_TECHNICAL_REVIEW_COW_ADDITIONS = Object.freeze([
  Object.freeze({node: 18992, name: 'D1F_PRV4_PR0607_FACE_HOST_SC334_335_ROOT__R179__R185'}),
]);
// R186 east bedroom KIV004: the KIV100 wall group 18955 was copied again as 18994 (anchor 004 moved right of the window).
const C80_R186_TECHNICAL_REVIEW_COW_ADDITIONS = Object.freeze([
  Object.freeze({node: 18994, name: 'C80R2_V29_KIV_WALLFIT_2F_OWNER2026_KIV005_POINT_COW_GROUP_WORK_TEST_HOST_HOLD__R117__R180__R181__R186'}),
]);
// R188d: the KIV100 wall group 18994 was copied as 19172 (descendant edit) and the 2F ceiling outlet root 18967 has a
// per-view copy (NORMAL 19179 from the ChatGPT G2 chain, SERVICE 19229); each is kept only where its exact name is present.
const C80_R188D_TECHNICAL_REVIEW_COW_ADDITIONS = Object.freeze([
  Object.freeze({node: 19172, name: 'C80R2_V29_KIV_WALLFIT_2F_OWNER2026_KIV005_POINT_COW_GROUP_WORK_TEST_HOST_HOLD__R117__R180__R181__R18__R188d'}),
  Object.freeze({node: 19179, name: 'OWNER_2F_CEILING_PLUG_OUTLETS_8_ROOT_WORK_TEST_HOST_HOLD__R181__R188B_G2_NORMAL_COW__R188d'}),
  Object.freeze({node: 19229, name: 'OWNER_2F_CEILING_PLUG_OUTLETS_8_ROOT_WORK_TEST_HOST_HOLD__R181__R188d'}),
]);
// R187 D wall electrical fixtures: technical socket nodes copied as R187 roots (component swap, positions unchanged).
const C80_R187_TECHNICAL_REVIEW_COW_ADDITIONS = Object.freeze([
  Object.freeze({node: 19002, name: "C80_620R15_1F-PR-10_SOCKET_ON_BATHROOM_FACE_OF_PARTITION_X3888_WORK_TEST__R187_VQ"}),
  Object.freeze({node: 19003, name: "C80_620R15_1F-PR-11_SOCKET_ON_BATHROOM_FACE_OF_PARTITION_X3888_WORK_TEST__R187_VQ"}),
  Object.freeze({node: 19004, name: "C80_620R15_1F-PR-14_SOCKET_ON_WEST_WALL_X0220_WORK_TEST__R187_VQ"}),
  Object.freeze({node: 19013, name: "D1F_PRV4_PR0607_FACE_HOST_SC334_335_ROOT__R179__R185__R187_VQ"}),
  Object.freeze({node: 19020, name: "C80_620R15_2F-PR-PEILIKAAPPI_SOCKET_RIGHT_HALF_INSIDE_WC_MIRROR_CABINET_WORK_TEST__R187_VQ"}),
  Object.freeze({node: 19021, name: "C80_620R14_2F-PR-JAAKAAPPI_SOCKET_ABOVE_FRIDGE_FREEZER_OWNER_POINT_WORK_TEST__R187_VQ"}),
  Object.freeze({node: 19024, name: "MJ89_C_D1F_LOBBY_ONE_STACKED_TWO_SOCKET_FRAME_BELOW_A_B_PHOTO_RELATIVE_WORK_TEST_HOST_HOLD__R187_VQ"}),
]);
export function c80R31TechnicalReviewNodeSet(json, loadedSha = null) {
  const keep = new Set();
  const nodes = json?.nodes;
  if (!Array.isArray(nodes)) return keep;
  for (const n of R22_NODES) if (nodes[n]) keep.add(n);
  for (const [n, name] of ADDED) {
    // An explicit addition must still carry its exact source name.
    if (nodes[n]?.name !== name) return new Set();
    keep.add(n);
  }
  nodes.forEach((node, index) => {
    if (SYSTEMS.has(node?.extras?.m5System) && node?.extras?.presentationOnly !== true) keep.add(index);
  });
  if (loadedSha === C80_R43_SOURCE.glbSha256 || loadedSha === C80_R44_SOURCE.glbSha256 || loadedSha === C80_R45_SOURCE.glbSha256 || loadedSha === C80_R47_SOURCE.glbSha256 || loadedSha === C80_R48_SOURCE.glbSha256 || loadedSha === C80_R49_SOURCE.glbSha256 || loadedSha === C80_R50_SOURCE.glbSha256 || loadedSha === C80_R52_SOURCE.glbSha256 || loadedSha === C80_R55_SOURCE.glbSha256 || loadedSha === C80_R56_SOURCE.glbSha256 || loadedSha === C80_R57_SOURCE.glbSha256 || loadedSha === C80_R58_SOURCE.glbSha256 || loadedSha === C80_R58_H17_H18_SOURCE.glbSha256 || loadedSha === C80_R60_SOURCE.glbSha256 || loadedSha === C80_R61_SOURCE.glbSha256 || loadedSha === C80_R101_SOURCE.glbSha256 || loadedSha === C80_R102_SOURCE.glbSha256 || loadedSha === C80_R103_SOURCE.glbSha256 || loadedSha === C80_R104_SOURCE.glbSha256 || loadedSha === C80_R105_SOURCE.glbSha256 || loadedSha === C80_R106_SOURCE.glbSha256 || loadedSha === C80_R107_SOURCE.glbSha256 || loadedSha === C80_R108_SOURCE.glbSha256 || loadedSha === C80_R109_SOURCE.glbSha256 || loadedSha === C80_R110_SOURCE.glbSha256 || loadedSha === C80_R111_SOURCE.glbSha256 || loadedSha === C80_R112_SOURCE.glbSha256 || loadedSha === C80_R113_SOURCE.glbSha256 || loadedSha === C80_R113L_SOURCE.glbSha256 || loadedSha === C80_R114_SOURCE.glbSha256 || loadedSha === C80_R115_SOURCE.glbSha256 || loadedSha === C80_R116_SOURCE.glbSha256 || loadedSha === C80_R117_SOURCE.glbSha256 || loadedSha === C80_R118_SOURCE.glbSha256 || loadedSha === C80_R119_SOURCE.glbSha256 || loadedSha === C80_R120_SOURCE.glbSha256 || loadedSha === C80_R120L_SOURCE.glbSha256 || loadedSha === C80_R121_SOURCE.glbSha256 || loadedSha === C80_R161_SOURCE.glbSha256 || loadedSha === C80_R162_SOURCE.glbSha256 || loadedSha === C80_R163_SOURCE.glbSha256 || loadedSha === C80_R164_SOURCE.glbSha256 || loadedSha === C80_R165_SOURCE.glbSha256 || loadedSha === C80_R167_SOURCE.glbSha256 || loadedSha === C80_R169_SOURCE.glbSha256 || loadedSha === C80_R170_SOURCE.glbSha256 || loadedSha === C80_R171_SOURCE.glbSha256 || loadedSha === C80_R172_SOURCE.glbSha256 || loadedSha === C80_R173_SOURCE.glbSha256 || loadedSha === C80_R174_SOURCE.glbSha256 || loadedSha === C80_R175_SOURCE.glbSha256 || loadedSha === C80_R176_SOURCE.glbSha256 || loadedSha === C80_R177_SOURCE.glbSha256 || loadedSha === C80_R178_SOURCE.glbSha256 || loadedSha === C80_R179_SOURCE.glbSha256 || loadedSha === C80_R180_SOURCE.glbSha256 || loadedSha === C80_R181_SOURCE.glbSha256 || loadedSha === C80_R182_SOURCE.glbSha256 || loadedSha === C80_R183_SOURCE.glbSha256 || loadedSha === C80_R184_SOURCE.glbSha256 || loadedSha === C80_R185_SOURCE.glbSha256 || loadedSha === C80_R186_SOURCE.glbSha256 || loadedSha === C80_R187_SOURCE.glbSha256 || loadedSha === C80_R188D_SOURCE.glbSha256 || loadedSha === C80_R188E_SOURCE.glbSha256 || loadedSha === C80_R188F_SOURCE.glbSha256 || loadedSha === C80_R188G_SOURCE.glbSha256 || loadedSha === C80_R188H_SOURCE.glbSha256 || loadedSha === C80_R188I_SOURCE.glbSha256 || loadedSha === C80_R188P_SOURCE.glbSha256 || loadedSha === C80_R188R_SOURCE.glbSha256 || loadedSha === C80_R188T_SOURCE.glbSha256 || loadedSha === C80_R188U_SOURCE.glbSha256 || loadedSha === C80_R188V_SOURCE.glbSha256 || loadedSha === C80_R188W_SOURCE.glbSha256 || loadedSha === C80_R188X_SOURCE.glbSha256 || loadedSha === C80_R188Y_SOURCE.glbSha256 || loadedSha === C80_R188Z_SOURCE.glbSha256 || loadedSha === C80_R189A_SOURCE.glbSha256 || loadedSha === C80_R189B_SOURCE.glbSha256 || loadedSha === C80_R189C_SOURCE.glbSha256 || loadedSha === C80_R189D_SOURCE.glbSha256 || loadedSha === C80_R189E_SOURCE.glbSha256 || loadedSha === C80_R189F_SOURCE.glbSha256 || loadedSha === C80_R189G_SOURCE.glbSha256 || loadedSha === C80_R189H_SOURCE.glbSha256 || loadedSha === C80_R189I_SOURCE.glbSha256 || loadedSha === C80_R189J_SOURCE.glbSha256 || loadedSha === C80_R189K_SOURCE.glbSha256 || loadedSha === C80_R189L_SOURCE.glbSha256 || loadedSha === C80_R189M_SOURCE.glbSha256 || loadedSha === C80_R189N_SOURCE.glbSha256 || loadedSha === C80_R189O_SOURCE.glbSha256 || loadedSha === C80_R189P_SOURCE.glbSha256 || loadedSha === C80_R189Q_SOURCE.glbSha256 || loadedSha === C80_R189R_SOURCE.glbSha256 || loadedSha === C80_R189S_SOURCE.glbSha256 || loadedSha === C80_R189T_SOURCE.glbSha256 || loadedSha === C80_R189U_SOURCE.glbSha256 || loadedSha === C80_R189V_SOURCE.glbSha256 || loadedSha === C80_R189W_SOURCE.glbSha256 || loadedSha === C80_R189X_SOURCE.glbSha256 || loadedSha === C80_R189Y_SOURCE.glbSha256 || loadedSha === C80_R189Z_SOURCE.glbSha256 || loadedSha === C80_R190A_SOURCE.glbSha256 || loadedSha === C80_R190B_SOURCE.glbSha256 || loadedSha === C80_R190C_SOURCE.glbSha256 || loadedSha === C80_R190D_SOURCE.glbSha256 || loadedSha === C80_R190E_SOURCE.glbSha256 || loadedSha === C80_R190F_SOURCE.glbSha256 || loadedSha === C80_R190G_SOURCE.glbSha256 || loadedSha === C80_R190H_SOURCE.glbSha256 || loadedSha === C80_R190I_SOURCE.glbSha256 || loadedSha === C80_R190J_SOURCE.glbSha256) {
    for (const { node, name } of C80_R43_TECHNICAL_REVIEW_COW_ADDITIONS) if (nodes[node]?.name === name) keep.add(node);
  }
  if (loadedSha === C80_R44_SOURCE.glbSha256 || loadedSha === C80_R45_SOURCE.glbSha256 || loadedSha === C80_R47_SOURCE.glbSha256 || loadedSha === C80_R48_SOURCE.glbSha256 || loadedSha === C80_R49_SOURCE.glbSha256 || loadedSha === C80_R50_SOURCE.glbSha256 || loadedSha === C80_R52_SOURCE.glbSha256 || loadedSha === C80_R55_SOURCE.glbSha256 || loadedSha === C80_R56_SOURCE.glbSha256 || loadedSha === C80_R57_SOURCE.glbSha256 || loadedSha === C80_R58_SOURCE.glbSha256 || loadedSha === C80_R58_H17_H18_SOURCE.glbSha256 || loadedSha === C80_R60_SOURCE.glbSha256 || loadedSha === C80_R61_SOURCE.glbSha256 || loadedSha === C80_R101_SOURCE.glbSha256 || loadedSha === C80_R102_SOURCE.glbSha256 || loadedSha === C80_R103_SOURCE.glbSha256 || loadedSha === C80_R104_SOURCE.glbSha256 || loadedSha === C80_R105_SOURCE.glbSha256 || loadedSha === C80_R106_SOURCE.glbSha256 || loadedSha === C80_R107_SOURCE.glbSha256 || loadedSha === C80_R108_SOURCE.glbSha256 || loadedSha === C80_R109_SOURCE.glbSha256 || loadedSha === C80_R110_SOURCE.glbSha256 || loadedSha === C80_R111_SOURCE.glbSha256 || loadedSha === C80_R112_SOURCE.glbSha256 || loadedSha === C80_R113_SOURCE.glbSha256 || loadedSha === C80_R113L_SOURCE.glbSha256 || loadedSha === C80_R114_SOURCE.glbSha256 || loadedSha === C80_R115_SOURCE.glbSha256 || loadedSha === C80_R116_SOURCE.glbSha256 || loadedSha === C80_R117_SOURCE.glbSha256 || loadedSha === C80_R118_SOURCE.glbSha256 || loadedSha === C80_R119_SOURCE.glbSha256 || loadedSha === C80_R120_SOURCE.glbSha256 || loadedSha === C80_R120L_SOURCE.glbSha256 || loadedSha === C80_R121_SOURCE.glbSha256 || loadedSha === C80_R161_SOURCE.glbSha256 || loadedSha === C80_R162_SOURCE.glbSha256 || loadedSha === C80_R163_SOURCE.glbSha256 || loadedSha === C80_R164_SOURCE.glbSha256 || loadedSha === C80_R165_SOURCE.glbSha256 || loadedSha === C80_R167_SOURCE.glbSha256 || loadedSha === C80_R169_SOURCE.glbSha256 || loadedSha === C80_R170_SOURCE.glbSha256 || loadedSha === C80_R171_SOURCE.glbSha256 || loadedSha === C80_R172_SOURCE.glbSha256 || loadedSha === C80_R173_SOURCE.glbSha256 || loadedSha === C80_R174_SOURCE.glbSha256 || loadedSha === C80_R175_SOURCE.glbSha256 || loadedSha === C80_R176_SOURCE.glbSha256 || loadedSha === C80_R177_SOURCE.glbSha256 || loadedSha === C80_R178_SOURCE.glbSha256 || loadedSha === C80_R179_SOURCE.glbSha256 || loadedSha === C80_R180_SOURCE.glbSha256 || loadedSha === C80_R181_SOURCE.glbSha256 || loadedSha === C80_R182_SOURCE.glbSha256 || loadedSha === C80_R183_SOURCE.glbSha256 || loadedSha === C80_R184_SOURCE.glbSha256 || loadedSha === C80_R185_SOURCE.glbSha256 || loadedSha === C80_R186_SOURCE.glbSha256 || loadedSha === C80_R187_SOURCE.glbSha256 || loadedSha === C80_R188D_SOURCE.glbSha256 || loadedSha === C80_R188E_SOURCE.glbSha256 || loadedSha === C80_R188F_SOURCE.glbSha256 || loadedSha === C80_R188G_SOURCE.glbSha256 || loadedSha === C80_R188H_SOURCE.glbSha256 || loadedSha === C80_R188I_SOURCE.glbSha256 || loadedSha === C80_R188P_SOURCE.glbSha256 || loadedSha === C80_R188R_SOURCE.glbSha256 || loadedSha === C80_R188T_SOURCE.glbSha256 || loadedSha === C80_R188U_SOURCE.glbSha256 || loadedSha === C80_R188V_SOURCE.glbSha256 || loadedSha === C80_R188W_SOURCE.glbSha256 || loadedSha === C80_R188X_SOURCE.glbSha256 || loadedSha === C80_R188Y_SOURCE.glbSha256 || loadedSha === C80_R188Z_SOURCE.glbSha256 || loadedSha === C80_R189A_SOURCE.glbSha256 || loadedSha === C80_R189B_SOURCE.glbSha256 || loadedSha === C80_R189C_SOURCE.glbSha256 || loadedSha === C80_R189D_SOURCE.glbSha256 || loadedSha === C80_R189E_SOURCE.glbSha256 || loadedSha === C80_R189F_SOURCE.glbSha256 || loadedSha === C80_R189G_SOURCE.glbSha256 || loadedSha === C80_R189H_SOURCE.glbSha256 || loadedSha === C80_R189I_SOURCE.glbSha256 || loadedSha === C80_R189J_SOURCE.glbSha256 || loadedSha === C80_R189K_SOURCE.glbSha256 || loadedSha === C80_R189L_SOURCE.glbSha256 || loadedSha === C80_R189M_SOURCE.glbSha256 || loadedSha === C80_R189N_SOURCE.glbSha256 || loadedSha === C80_R189O_SOURCE.glbSha256 || loadedSha === C80_R189P_SOURCE.glbSha256 || loadedSha === C80_R189Q_SOURCE.glbSha256 || loadedSha === C80_R189R_SOURCE.glbSha256 || loadedSha === C80_R189S_SOURCE.glbSha256 || loadedSha === C80_R189T_SOURCE.glbSha256 || loadedSha === C80_R189U_SOURCE.glbSha256 || loadedSha === C80_R189V_SOURCE.glbSha256 || loadedSha === C80_R189W_SOURCE.glbSha256 || loadedSha === C80_R189X_SOURCE.glbSha256 || loadedSha === C80_R189Y_SOURCE.glbSha256 || loadedSha === C80_R189Z_SOURCE.glbSha256 || loadedSha === C80_R190A_SOURCE.glbSha256 || loadedSha === C80_R190B_SOURCE.glbSha256 || loadedSha === C80_R190C_SOURCE.glbSha256 || loadedSha === C80_R190D_SOURCE.glbSha256 || loadedSha === C80_R190E_SOURCE.glbSha256 || loadedSha === C80_R190F_SOURCE.glbSha256 || loadedSha === C80_R190G_SOURCE.glbSha256 || loadedSha === C80_R190H_SOURCE.glbSha256 || loadedSha === C80_R190I_SOURCE.glbSha256 || loadedSha === C80_R190J_SOURCE.glbSha256) {
    for (const { node, name } of C80_R44_TECHNICAL_REVIEW_COW_ADDITIONS) if (nodes[node]?.name === name) keep.add(node);
  }
  if (loadedSha === C80_R117_SOURCE.glbSha256 || loadedSha === C80_R118_SOURCE.glbSha256 || loadedSha === C80_R119_SOURCE.glbSha256 || loadedSha === C80_R120_SOURCE.glbSha256 || loadedSha === C80_R120L_SOURCE.glbSha256 || loadedSha === C80_R121_SOURCE.glbSha256 || loadedSha === C80_R161_SOURCE.glbSha256 || loadedSha === C80_R162_SOURCE.glbSha256 || loadedSha === C80_R163_SOURCE.glbSha256 || loadedSha === C80_R164_SOURCE.glbSha256 || loadedSha === C80_R165_SOURCE.glbSha256 || loadedSha === C80_R167_SOURCE.glbSha256 || loadedSha === C80_R169_SOURCE.glbSha256 || loadedSha === C80_R170_SOURCE.glbSha256 || loadedSha === C80_R171_SOURCE.glbSha256 || loadedSha === C80_R172_SOURCE.glbSha256 || loadedSha === C80_R173_SOURCE.glbSha256 || loadedSha === C80_R174_SOURCE.glbSha256 || loadedSha === C80_R175_SOURCE.glbSha256 || loadedSha === C80_R176_SOURCE.glbSha256 || loadedSha === C80_R177_SOURCE.glbSha256 || loadedSha === C80_R178_SOURCE.glbSha256 || loadedSha === C80_R179_SOURCE.glbSha256 || loadedSha === C80_R180_SOURCE.glbSha256 || loadedSha === C80_R181_SOURCE.glbSha256 || loadedSha === C80_R182_SOURCE.glbSha256 || loadedSha === C80_R183_SOURCE.glbSha256 || loadedSha === C80_R184_SOURCE.glbSha256 || loadedSha === C80_R185_SOURCE.glbSha256 || loadedSha === C80_R186_SOURCE.glbSha256 || loadedSha === C80_R187_SOURCE.glbSha256 || loadedSha === C80_R188D_SOURCE.glbSha256 || loadedSha === C80_R188E_SOURCE.glbSha256 || loadedSha === C80_R188F_SOURCE.glbSha256 || loadedSha === C80_R188G_SOURCE.glbSha256 || loadedSha === C80_R188H_SOURCE.glbSha256 || loadedSha === C80_R188I_SOURCE.glbSha256 || loadedSha === C80_R188P_SOURCE.glbSha256 || loadedSha === C80_R188R_SOURCE.glbSha256 || loadedSha === C80_R188T_SOURCE.glbSha256 || loadedSha === C80_R188U_SOURCE.glbSha256 || loadedSha === C80_R188V_SOURCE.glbSha256 || loadedSha === C80_R188W_SOURCE.glbSha256 || loadedSha === C80_R188X_SOURCE.glbSha256 || loadedSha === C80_R188Y_SOURCE.glbSha256 || loadedSha === C80_R188Z_SOURCE.glbSha256 || loadedSha === C80_R189A_SOURCE.glbSha256 || loadedSha === C80_R189B_SOURCE.glbSha256 || loadedSha === C80_R189C_SOURCE.glbSha256 || loadedSha === C80_R189D_SOURCE.glbSha256 || loadedSha === C80_R189E_SOURCE.glbSha256 || loadedSha === C80_R189F_SOURCE.glbSha256 || loadedSha === C80_R189G_SOURCE.glbSha256 || loadedSha === C80_R189H_SOURCE.glbSha256 || loadedSha === C80_R189I_SOURCE.glbSha256 || loadedSha === C80_R189J_SOURCE.glbSha256 || loadedSha === C80_R189K_SOURCE.glbSha256 || loadedSha === C80_R189L_SOURCE.glbSha256 || loadedSha === C80_R189M_SOURCE.glbSha256 || loadedSha === C80_R189N_SOURCE.glbSha256 || loadedSha === C80_R189O_SOURCE.glbSha256 || loadedSha === C80_R189P_SOURCE.glbSha256 || loadedSha === C80_R189Q_SOURCE.glbSha256 || loadedSha === C80_R189R_SOURCE.glbSha256 || loadedSha === C80_R189S_SOURCE.glbSha256 || loadedSha === C80_R189T_SOURCE.glbSha256 || loadedSha === C80_R189U_SOURCE.glbSha256 || loadedSha === C80_R189V_SOURCE.glbSha256 || loadedSha === C80_R189W_SOURCE.glbSha256 || loadedSha === C80_R189X_SOURCE.glbSha256 || loadedSha === C80_R189Y_SOURCE.glbSha256 || loadedSha === C80_R189Z_SOURCE.glbSha256 || loadedSha === C80_R190A_SOURCE.glbSha256 || loadedSha === C80_R190B_SOURCE.glbSha256 || loadedSha === C80_R190C_SOURCE.glbSha256 || loadedSha === C80_R190D_SOURCE.glbSha256 || loadedSha === C80_R190E_SOURCE.glbSha256 || loadedSha === C80_R190F_SOURCE.glbSha256 || loadedSha === C80_R190G_SOURCE.glbSha256 || loadedSha === C80_R190H_SOURCE.glbSha256 || loadedSha === C80_R190I_SOURCE.glbSha256 || loadedSha === C80_R190J_SOURCE.glbSha256) {
    // R117: KIV005 group 12106 rebuilt (exterior grille parts dark metal) as 16293.
    for (const { node, name } of C80_R117_TECHNICAL_REVIEW_COW_ADDITIONS) if (nodes[node]?.name === name) keep.add(node);
  }
  if (loadedSha === C80_R165_SOURCE.glbSha256 || loadedSha === C80_R167_SOURCE.glbSha256 || loadedSha === C80_R169_SOURCE.glbSha256 || loadedSha === C80_R170_SOURCE.glbSha256 || loadedSha === C80_R171_SOURCE.glbSha256 || loadedSha === C80_R172_SOURCE.glbSha256 || loadedSha === C80_R173_SOURCE.glbSha256 || loadedSha === C80_R174_SOURCE.glbSha256 || loadedSha === C80_R175_SOURCE.glbSha256 || loadedSha === C80_R176_SOURCE.glbSha256 || loadedSha === C80_R177_SOURCE.glbSha256 || loadedSha === C80_R178_SOURCE.glbSha256 || loadedSha === C80_R179_SOURCE.glbSha256 || loadedSha === C80_R180_SOURCE.glbSha256 || loadedSha === C80_R181_SOURCE.glbSha256 || loadedSha === C80_R182_SOURCE.glbSha256 || loadedSha === C80_R183_SOURCE.glbSha256 || loadedSha === C80_R184_SOURCE.glbSha256 || loadedSha === C80_R185_SOURCE.glbSha256 || loadedSha === C80_R186_SOURCE.glbSha256 || loadedSha === C80_R187_SOURCE.glbSha256 || loadedSha === C80_R188D_SOURCE.glbSha256 || loadedSha === C80_R188E_SOURCE.glbSha256 || loadedSha === C80_R188F_SOURCE.glbSha256 || loadedSha === C80_R188G_SOURCE.glbSha256 || loadedSha === C80_R188H_SOURCE.glbSha256 || loadedSha === C80_R188I_SOURCE.glbSha256 || loadedSha === C80_R188P_SOURCE.glbSha256 || loadedSha === C80_R188R_SOURCE.glbSha256 || loadedSha === C80_R188T_SOURCE.glbSha256 || loadedSha === C80_R188U_SOURCE.glbSha256 || loadedSha === C80_R188V_SOURCE.glbSha256 || loadedSha === C80_R188W_SOURCE.glbSha256 || loadedSha === C80_R188X_SOURCE.glbSha256 || loadedSha === C80_R188Y_SOURCE.glbSha256 || loadedSha === C80_R188Z_SOURCE.glbSha256 || loadedSha === C80_R189A_SOURCE.glbSha256 || loadedSha === C80_R189B_SOURCE.glbSha256 || loadedSha === C80_R189C_SOURCE.glbSha256 || loadedSha === C80_R189D_SOURCE.glbSha256 || loadedSha === C80_R189E_SOURCE.glbSha256 || loadedSha === C80_R189F_SOURCE.glbSha256 || loadedSha === C80_R189G_SOURCE.glbSha256 || loadedSha === C80_R189H_SOURCE.glbSha256 || loadedSha === C80_R189I_SOURCE.glbSha256 || loadedSha === C80_R189J_SOURCE.glbSha256 || loadedSha === C80_R189K_SOURCE.glbSha256 || loadedSha === C80_R189L_SOURCE.glbSha256 || loadedSha === C80_R189M_SOURCE.glbSha256 || loadedSha === C80_R189N_SOURCE.glbSha256 || loadedSha === C80_R189O_SOURCE.glbSha256 || loadedSha === C80_R189P_SOURCE.glbSha256 || loadedSha === C80_R189Q_SOURCE.glbSha256 || loadedSha === C80_R189R_SOURCE.glbSha256 || loadedSha === C80_R189S_SOURCE.glbSha256 || loadedSha === C80_R189T_SOURCE.glbSha256 || loadedSha === C80_R189U_SOURCE.glbSha256 || loadedSha === C80_R189V_SOURCE.glbSha256 || loadedSha === C80_R189W_SOURCE.glbSha256 || loadedSha === C80_R189X_SOURCE.glbSha256 || loadedSha === C80_R189Y_SOURCE.glbSha256 || loadedSha === C80_R189Z_SOURCE.glbSha256 || loadedSha === C80_R190A_SOURCE.glbSha256 || loadedSha === C80_R190B_SOURCE.glbSha256 || loadedSha === C80_R190C_SOURCE.glbSha256 || loadedSha === C80_R190D_SOURCE.glbSha256 || loadedSha === C80_R190E_SOURCE.glbSha256 || loadedSha === C80_R190F_SOURCE.glbSha256 || loadedSha === C80_R190G_SOURCE.glbSha256 || loadedSha === C80_R190H_SOURCE.glbSha256 || loadedSha === C80_R190I_SOURCE.glbSha256 || loadedSha === C80_R190J_SOURCE.glbSha256) {
    for (const { node, name } of C80_R165_TECHNICAL_REVIEW_COW_ADDITIONS) if (nodes[node]?.name === name) keep.add(node);
  }
  if (loadedSha === C80_R173_SOURCE.glbSha256 || loadedSha === C80_R174_SOURCE.glbSha256 || loadedSha === C80_R175_SOURCE.glbSha256 || loadedSha === C80_R176_SOURCE.glbSha256 || loadedSha === C80_R177_SOURCE.glbSha256 || loadedSha === C80_R178_SOURCE.glbSha256 || loadedSha === C80_R179_SOURCE.glbSha256 || loadedSha === C80_R180_SOURCE.glbSha256 || loadedSha === C80_R181_SOURCE.glbSha256 || loadedSha === C80_R182_SOURCE.glbSha256 || loadedSha === C80_R183_SOURCE.glbSha256 || loadedSha === C80_R184_SOURCE.glbSha256 || loadedSha === C80_R185_SOURCE.glbSha256 || loadedSha === C80_R186_SOURCE.glbSha256 || loadedSha === C80_R187_SOURCE.glbSha256 || loadedSha === C80_R188D_SOURCE.glbSha256 || loadedSha === C80_R188E_SOURCE.glbSha256 || loadedSha === C80_R188F_SOURCE.glbSha256 || loadedSha === C80_R188G_SOURCE.glbSha256 || loadedSha === C80_R188H_SOURCE.glbSha256 || loadedSha === C80_R188I_SOURCE.glbSha256 || loadedSha === C80_R188P_SOURCE.glbSha256 || loadedSha === C80_R188R_SOURCE.glbSha256 || loadedSha === C80_R188T_SOURCE.glbSha256 || loadedSha === C80_R188U_SOURCE.glbSha256 || loadedSha === C80_R188V_SOURCE.glbSha256 || loadedSha === C80_R188W_SOURCE.glbSha256 || loadedSha === C80_R188X_SOURCE.glbSha256 || loadedSha === C80_R188Y_SOURCE.glbSha256 || loadedSha === C80_R188Z_SOURCE.glbSha256 || loadedSha === C80_R189A_SOURCE.glbSha256 || loadedSha === C80_R189B_SOURCE.glbSha256 || loadedSha === C80_R189C_SOURCE.glbSha256 || loadedSha === C80_R189D_SOURCE.glbSha256 || loadedSha === C80_R189E_SOURCE.glbSha256 || loadedSha === C80_R189F_SOURCE.glbSha256 || loadedSha === C80_R189G_SOURCE.glbSha256 || loadedSha === C80_R189H_SOURCE.glbSha256 || loadedSha === C80_R189I_SOURCE.glbSha256 || loadedSha === C80_R189J_SOURCE.glbSha256 || loadedSha === C80_R189K_SOURCE.glbSha256 || loadedSha === C80_R189L_SOURCE.glbSha256 || loadedSha === C80_R189M_SOURCE.glbSha256 || loadedSha === C80_R189N_SOURCE.glbSha256 || loadedSha === C80_R189O_SOURCE.glbSha256 || loadedSha === C80_R189P_SOURCE.glbSha256 || loadedSha === C80_R189Q_SOURCE.glbSha256 || loadedSha === C80_R189R_SOURCE.glbSha256 || loadedSha === C80_R189S_SOURCE.glbSha256 || loadedSha === C80_R189T_SOURCE.glbSha256 || loadedSha === C80_R189U_SOURCE.glbSha256 || loadedSha === C80_R189V_SOURCE.glbSha256 || loadedSha === C80_R189W_SOURCE.glbSha256 || loadedSha === C80_R189X_SOURCE.glbSha256 || loadedSha === C80_R189Y_SOURCE.glbSha256 || loadedSha === C80_R189Z_SOURCE.glbSha256 || loadedSha === C80_R190A_SOURCE.glbSha256 || loadedSha === C80_R190B_SOURCE.glbSha256 || loadedSha === C80_R190C_SOURCE.glbSha256 || loadedSha === C80_R190D_SOURCE.glbSha256 || loadedSha === C80_R190E_SOURCE.glbSha256 || loadedSha === C80_R190F_SOURCE.glbSha256 || loadedSha === C80_R190G_SOURCE.glbSha256 || loadedSha === C80_R190H_SOURCE.glbSha256 || loadedSha === C80_R190I_SOURCE.glbSha256 || loadedSha === C80_R190J_SOURCE.glbSha256) {
    for (const { node, name } of C80_R173_TECHNICAL_REVIEW_COW_ADDITIONS) if (nodes[node]?.name === name) keep.add(node);
  }
  if (loadedSha === C80_R177_SOURCE.glbSha256 || loadedSha === C80_R178_SOURCE.glbSha256 || loadedSha === C80_R179_SOURCE.glbSha256 || loadedSha === C80_R180_SOURCE.glbSha256 || loadedSha === C80_R181_SOURCE.glbSha256 || loadedSha === C80_R182_SOURCE.glbSha256 || loadedSha === C80_R183_SOURCE.glbSha256 || loadedSha === C80_R184_SOURCE.glbSha256 || loadedSha === C80_R185_SOURCE.glbSha256 || loadedSha === C80_R186_SOURCE.glbSha256 || loadedSha === C80_R187_SOURCE.glbSha256 || loadedSha === C80_R188D_SOURCE.glbSha256 || loadedSha === C80_R188E_SOURCE.glbSha256 || loadedSha === C80_R188F_SOURCE.glbSha256 || loadedSha === C80_R188G_SOURCE.glbSha256 || loadedSha === C80_R188H_SOURCE.glbSha256 || loadedSha === C80_R188I_SOURCE.glbSha256 || loadedSha === C80_R188P_SOURCE.glbSha256 || loadedSha === C80_R188R_SOURCE.glbSha256 || loadedSha === C80_R188T_SOURCE.glbSha256 || loadedSha === C80_R188U_SOURCE.glbSha256 || loadedSha === C80_R188V_SOURCE.glbSha256 || loadedSha === C80_R188W_SOURCE.glbSha256 || loadedSha === C80_R188X_SOURCE.glbSha256 || loadedSha === C80_R188Y_SOURCE.glbSha256 || loadedSha === C80_R188Z_SOURCE.glbSha256 || loadedSha === C80_R189A_SOURCE.glbSha256 || loadedSha === C80_R189B_SOURCE.glbSha256 || loadedSha === C80_R189C_SOURCE.glbSha256 || loadedSha === C80_R189D_SOURCE.glbSha256 || loadedSha === C80_R189E_SOURCE.glbSha256 || loadedSha === C80_R189F_SOURCE.glbSha256 || loadedSha === C80_R189G_SOURCE.glbSha256 || loadedSha === C80_R189H_SOURCE.glbSha256 || loadedSha === C80_R189I_SOURCE.glbSha256 || loadedSha === C80_R189J_SOURCE.glbSha256 || loadedSha === C80_R189K_SOURCE.glbSha256 || loadedSha === C80_R189L_SOURCE.glbSha256 || loadedSha === C80_R189M_SOURCE.glbSha256 || loadedSha === C80_R189N_SOURCE.glbSha256 || loadedSha === C80_R189O_SOURCE.glbSha256 || loadedSha === C80_R189P_SOURCE.glbSha256 || loadedSha === C80_R189Q_SOURCE.glbSha256 || loadedSha === C80_R189R_SOURCE.glbSha256 || loadedSha === C80_R189S_SOURCE.glbSha256 || loadedSha === C80_R189T_SOURCE.glbSha256 || loadedSha === C80_R189U_SOURCE.glbSha256 || loadedSha === C80_R189V_SOURCE.glbSha256 || loadedSha === C80_R189W_SOURCE.glbSha256 || loadedSha === C80_R189X_SOURCE.glbSha256 || loadedSha === C80_R189Y_SOURCE.glbSha256 || loadedSha === C80_R189Z_SOURCE.glbSha256 || loadedSha === C80_R190A_SOURCE.glbSha256 || loadedSha === C80_R190B_SOURCE.glbSha256 || loadedSha === C80_R190C_SOURCE.glbSha256 || loadedSha === C80_R190D_SOURCE.glbSha256 || loadedSha === C80_R190E_SOURCE.glbSha256 || loadedSha === C80_R190F_SOURCE.glbSha256 || loadedSha === C80_R190G_SOURCE.glbSha256 || loadedSha === C80_R190H_SOURCE.glbSha256 || loadedSha === C80_R190I_SOURCE.glbSha256 || loadedSha === C80_R190J_SOURCE.glbSha256) {
    for (const { node, name } of C80_R177_TECHNICAL_REVIEW_COW_ADDITIONS) if (nodes[node]?.name === name) keep.add(node);
  }
  if (loadedSha === C80_R179_SOURCE.glbSha256 || loadedSha === C80_R180_SOURCE.glbSha256 || loadedSha === C80_R181_SOURCE.glbSha256 || loadedSha === C80_R182_SOURCE.glbSha256 || loadedSha === C80_R183_SOURCE.glbSha256 || loadedSha === C80_R184_SOURCE.glbSha256 || loadedSha === C80_R185_SOURCE.glbSha256 || loadedSha === C80_R186_SOURCE.glbSha256 || loadedSha === C80_R187_SOURCE.glbSha256 || loadedSha === C80_R188D_SOURCE.glbSha256 || loadedSha === C80_R188E_SOURCE.glbSha256 || loadedSha === C80_R188F_SOURCE.glbSha256 || loadedSha === C80_R188G_SOURCE.glbSha256 || loadedSha === C80_R188H_SOURCE.glbSha256 || loadedSha === C80_R188I_SOURCE.glbSha256 || loadedSha === C80_R188P_SOURCE.glbSha256 || loadedSha === C80_R188R_SOURCE.glbSha256 || loadedSha === C80_R188T_SOURCE.glbSha256 || loadedSha === C80_R188U_SOURCE.glbSha256 || loadedSha === C80_R188V_SOURCE.glbSha256 || loadedSha === C80_R188W_SOURCE.glbSha256 || loadedSha === C80_R188X_SOURCE.glbSha256 || loadedSha === C80_R188Y_SOURCE.glbSha256 || loadedSha === C80_R188Z_SOURCE.glbSha256 || loadedSha === C80_R189A_SOURCE.glbSha256 || loadedSha === C80_R189B_SOURCE.glbSha256 || loadedSha === C80_R189C_SOURCE.glbSha256 || loadedSha === C80_R189D_SOURCE.glbSha256 || loadedSha === C80_R189E_SOURCE.glbSha256 || loadedSha === C80_R189F_SOURCE.glbSha256 || loadedSha === C80_R189G_SOURCE.glbSha256 || loadedSha === C80_R189H_SOURCE.glbSha256 || loadedSha === C80_R189I_SOURCE.glbSha256 || loadedSha === C80_R189J_SOURCE.glbSha256 || loadedSha === C80_R189K_SOURCE.glbSha256 || loadedSha === C80_R189L_SOURCE.glbSha256 || loadedSha === C80_R189M_SOURCE.glbSha256 || loadedSha === C80_R189N_SOURCE.glbSha256 || loadedSha === C80_R189O_SOURCE.glbSha256 || loadedSha === C80_R189P_SOURCE.glbSha256 || loadedSha === C80_R189Q_SOURCE.glbSha256 || loadedSha === C80_R189R_SOURCE.glbSha256 || loadedSha === C80_R189S_SOURCE.glbSha256 || loadedSha === C80_R189T_SOURCE.glbSha256 || loadedSha === C80_R189U_SOURCE.glbSha256 || loadedSha === C80_R189V_SOURCE.glbSha256 || loadedSha === C80_R189W_SOURCE.glbSha256 || loadedSha === C80_R189X_SOURCE.glbSha256 || loadedSha === C80_R189Y_SOURCE.glbSha256 || loadedSha === C80_R189Z_SOURCE.glbSha256 || loadedSha === C80_R190A_SOURCE.glbSha256 || loadedSha === C80_R190B_SOURCE.glbSha256 || loadedSha === C80_R190C_SOURCE.glbSha256 || loadedSha === C80_R190D_SOURCE.glbSha256 || loadedSha === C80_R190E_SOURCE.glbSha256 || loadedSha === C80_R190F_SOURCE.glbSha256 || loadedSha === C80_R190G_SOURCE.glbSha256 || loadedSha === C80_R190H_SOURCE.glbSha256 || loadedSha === C80_R190I_SOURCE.glbSha256 || loadedSha === C80_R190J_SOURCE.glbSha256) {
    for (const { node, name } of C80_R179_TECHNICAL_REVIEW_COW_ADDITIONS) if (nodes[node]?.name === name) keep.add(node);
  }
  if (loadedSha === C80_R180_SOURCE.glbSha256) {
    for (const { node, name } of C80_R180_TECHNICAL_REVIEW_COW_ADDITIONS) if (nodes[node]?.name === name) keep.add(node);
  }
  if (loadedSha === C80_R181_SOURCE.glbSha256 || loadedSha === C80_R182_SOURCE.glbSha256 || loadedSha === C80_R183_SOURCE.glbSha256 || loadedSha === C80_R184_SOURCE.glbSha256 || loadedSha === C80_R185_SOURCE.glbSha256 || loadedSha === C80_R186_SOURCE.glbSha256 || loadedSha === C80_R187_SOURCE.glbSha256 || loadedSha === C80_R188D_SOURCE.glbSha256 || loadedSha === C80_R188E_SOURCE.glbSha256 || loadedSha === C80_R188F_SOURCE.glbSha256 || loadedSha === C80_R188G_SOURCE.glbSha256 || loadedSha === C80_R188H_SOURCE.glbSha256 || loadedSha === C80_R188I_SOURCE.glbSha256 || loadedSha === C80_R188P_SOURCE.glbSha256 || loadedSha === C80_R188R_SOURCE.glbSha256 || loadedSha === C80_R188T_SOURCE.glbSha256 || loadedSha === C80_R188U_SOURCE.glbSha256 || loadedSha === C80_R188V_SOURCE.glbSha256 || loadedSha === C80_R188W_SOURCE.glbSha256 || loadedSha === C80_R188X_SOURCE.glbSha256 || loadedSha === C80_R188Y_SOURCE.glbSha256 || loadedSha === C80_R188Z_SOURCE.glbSha256 || loadedSha === C80_R189A_SOURCE.glbSha256 || loadedSha === C80_R189B_SOURCE.glbSha256 || loadedSha === C80_R189C_SOURCE.glbSha256 || loadedSha === C80_R189D_SOURCE.glbSha256 || loadedSha === C80_R189E_SOURCE.glbSha256 || loadedSha === C80_R189F_SOURCE.glbSha256 || loadedSha === C80_R189G_SOURCE.glbSha256 || loadedSha === C80_R189H_SOURCE.glbSha256 || loadedSha === C80_R189I_SOURCE.glbSha256 || loadedSha === C80_R189J_SOURCE.glbSha256 || loadedSha === C80_R189K_SOURCE.glbSha256 || loadedSha === C80_R189L_SOURCE.glbSha256 || loadedSha === C80_R189M_SOURCE.glbSha256 || loadedSha === C80_R189N_SOURCE.glbSha256 || loadedSha === C80_R189O_SOURCE.glbSha256 || loadedSha === C80_R189P_SOURCE.glbSha256 || loadedSha === C80_R189Q_SOURCE.glbSha256 || loadedSha === C80_R189R_SOURCE.glbSha256 || loadedSha === C80_R189S_SOURCE.glbSha256 || loadedSha === C80_R189T_SOURCE.glbSha256 || loadedSha === C80_R189U_SOURCE.glbSha256 || loadedSha === C80_R189V_SOURCE.glbSha256 || loadedSha === C80_R189W_SOURCE.glbSha256 || loadedSha === C80_R189X_SOURCE.glbSha256 || loadedSha === C80_R189Y_SOURCE.glbSha256 || loadedSha === C80_R189Z_SOURCE.glbSha256 || loadedSha === C80_R190A_SOURCE.glbSha256 || loadedSha === C80_R190B_SOURCE.glbSha256 || loadedSha === C80_R190C_SOURCE.glbSha256 || loadedSha === C80_R190D_SOURCE.glbSha256 || loadedSha === C80_R190E_SOURCE.glbSha256 || loadedSha === C80_R190F_SOURCE.glbSha256 || loadedSha === C80_R190G_SOURCE.glbSha256 || loadedSha === C80_R190H_SOURCE.glbSha256 || loadedSha === C80_R190I_SOURCE.glbSha256 || loadedSha === C80_R190J_SOURCE.glbSha256) {
    for (const { node, name } of C80_R181_TECHNICAL_REVIEW_COW_ADDITIONS) if (nodes[node]?.name === name) keep.add(node);
  }
  if (loadedSha === C80_R185_SOURCE.glbSha256 || loadedSha === C80_R186_SOURCE.glbSha256 || loadedSha === C80_R187_SOURCE.glbSha256 || loadedSha === C80_R188D_SOURCE.glbSha256 || loadedSha === C80_R188E_SOURCE.glbSha256 || loadedSha === C80_R188F_SOURCE.glbSha256 || loadedSha === C80_R188G_SOURCE.glbSha256 || loadedSha === C80_R188H_SOURCE.glbSha256 || loadedSha === C80_R188I_SOURCE.glbSha256 || loadedSha === C80_R188P_SOURCE.glbSha256 || loadedSha === C80_R188R_SOURCE.glbSha256 || loadedSha === C80_R188T_SOURCE.glbSha256 || loadedSha === C80_R188U_SOURCE.glbSha256 || loadedSha === C80_R188V_SOURCE.glbSha256 || loadedSha === C80_R188W_SOURCE.glbSha256 || loadedSha === C80_R188X_SOURCE.glbSha256 || loadedSha === C80_R188Y_SOURCE.glbSha256 || loadedSha === C80_R188Z_SOURCE.glbSha256 || loadedSha === C80_R189A_SOURCE.glbSha256 || loadedSha === C80_R189B_SOURCE.glbSha256 || loadedSha === C80_R189C_SOURCE.glbSha256 || loadedSha === C80_R189D_SOURCE.glbSha256 || loadedSha === C80_R189E_SOURCE.glbSha256 || loadedSha === C80_R189F_SOURCE.glbSha256 || loadedSha === C80_R189G_SOURCE.glbSha256 || loadedSha === C80_R189H_SOURCE.glbSha256 || loadedSha === C80_R189I_SOURCE.glbSha256 || loadedSha === C80_R189J_SOURCE.glbSha256 || loadedSha === C80_R189K_SOURCE.glbSha256 || loadedSha === C80_R189L_SOURCE.glbSha256 || loadedSha === C80_R189M_SOURCE.glbSha256 || loadedSha === C80_R189N_SOURCE.glbSha256 || loadedSha === C80_R189O_SOURCE.glbSha256 || loadedSha === C80_R189P_SOURCE.glbSha256 || loadedSha === C80_R189Q_SOURCE.glbSha256 || loadedSha === C80_R189R_SOURCE.glbSha256 || loadedSha === C80_R189S_SOURCE.glbSha256 || loadedSha === C80_R189T_SOURCE.glbSha256 || loadedSha === C80_R189U_SOURCE.glbSha256 || loadedSha === C80_R189V_SOURCE.glbSha256 || loadedSha === C80_R189W_SOURCE.glbSha256 || loadedSha === C80_R189X_SOURCE.glbSha256 || loadedSha === C80_R189Y_SOURCE.glbSha256 || loadedSha === C80_R189Z_SOURCE.glbSha256 || loadedSha === C80_R190A_SOURCE.glbSha256 || loadedSha === C80_R190B_SOURCE.glbSha256 || loadedSha === C80_R190C_SOURCE.glbSha256 || loadedSha === C80_R190D_SOURCE.glbSha256 || loadedSha === C80_R190E_SOURCE.glbSha256 || loadedSha === C80_R190F_SOURCE.glbSha256 || loadedSha === C80_R190G_SOURCE.glbSha256 || loadedSha === C80_R190H_SOURCE.glbSha256 || loadedSha === C80_R190I_SOURCE.glbSha256 || loadedSha === C80_R190J_SOURCE.glbSha256) {
    for (const { node, name } of C80_R185_TECHNICAL_REVIEW_COW_ADDITIONS) if (nodes[node]?.name === name) keep.add(node);
  }
  if (loadedSha === C80_R186_SOURCE.glbSha256 || loadedSha === C80_R187_SOURCE.glbSha256 || loadedSha === C80_R188D_SOURCE.glbSha256 || loadedSha === C80_R188E_SOURCE.glbSha256 || loadedSha === C80_R188F_SOURCE.glbSha256 || loadedSha === C80_R188G_SOURCE.glbSha256 || loadedSha === C80_R188H_SOURCE.glbSha256 || loadedSha === C80_R188I_SOURCE.glbSha256 || loadedSha === C80_R188P_SOURCE.glbSha256 || loadedSha === C80_R188R_SOURCE.glbSha256 || loadedSha === C80_R188T_SOURCE.glbSha256 || loadedSha === C80_R188U_SOURCE.glbSha256 || loadedSha === C80_R188V_SOURCE.glbSha256 || loadedSha === C80_R188W_SOURCE.glbSha256 || loadedSha === C80_R188X_SOURCE.glbSha256 || loadedSha === C80_R188Y_SOURCE.glbSha256 || loadedSha === C80_R188Z_SOURCE.glbSha256 || loadedSha === C80_R189A_SOURCE.glbSha256 || loadedSha === C80_R189B_SOURCE.glbSha256 || loadedSha === C80_R189C_SOURCE.glbSha256 || loadedSha === C80_R189D_SOURCE.glbSha256 || loadedSha === C80_R189E_SOURCE.glbSha256 || loadedSha === C80_R189F_SOURCE.glbSha256 || loadedSha === C80_R189G_SOURCE.glbSha256 || loadedSha === C80_R189H_SOURCE.glbSha256 || loadedSha === C80_R189I_SOURCE.glbSha256 || loadedSha === C80_R189J_SOURCE.glbSha256 || loadedSha === C80_R189K_SOURCE.glbSha256 || loadedSha === C80_R189L_SOURCE.glbSha256 || loadedSha === C80_R189M_SOURCE.glbSha256 || loadedSha === C80_R189N_SOURCE.glbSha256 || loadedSha === C80_R189O_SOURCE.glbSha256 || loadedSha === C80_R189P_SOURCE.glbSha256 || loadedSha === C80_R189Q_SOURCE.glbSha256 || loadedSha === C80_R189R_SOURCE.glbSha256 || loadedSha === C80_R189S_SOURCE.glbSha256 || loadedSha === C80_R189T_SOURCE.glbSha256 || loadedSha === C80_R189U_SOURCE.glbSha256 || loadedSha === C80_R189V_SOURCE.glbSha256 || loadedSha === C80_R189W_SOURCE.glbSha256 || loadedSha === C80_R189X_SOURCE.glbSha256 || loadedSha === C80_R189Y_SOURCE.glbSha256 || loadedSha === C80_R189Z_SOURCE.glbSha256 || loadedSha === C80_R190A_SOURCE.glbSha256 || loadedSha === C80_R190B_SOURCE.glbSha256 || loadedSha === C80_R190C_SOURCE.glbSha256 || loadedSha === C80_R190D_SOURCE.glbSha256 || loadedSha === C80_R190E_SOURCE.glbSha256 || loadedSha === C80_R190F_SOURCE.glbSha256 || loadedSha === C80_R190G_SOURCE.glbSha256 || loadedSha === C80_R190H_SOURCE.glbSha256 || loadedSha === C80_R190I_SOURCE.glbSha256 || loadedSha === C80_R190J_SOURCE.glbSha256) {
    for (const { node, name } of C80_R186_TECHNICAL_REVIEW_COW_ADDITIONS) if (nodes[node]?.name === name) keep.add(node);
  }
  if (loadedSha === C80_R187_SOURCE.glbSha256 || loadedSha === C80_R188D_SOURCE.glbSha256 || loadedSha === C80_R188E_SOURCE.glbSha256 || loadedSha === C80_R188F_SOURCE.glbSha256 || loadedSha === C80_R188G_SOURCE.glbSha256 || loadedSha === C80_R188H_SOURCE.glbSha256 || loadedSha === C80_R188I_SOURCE.glbSha256 || loadedSha === C80_R188P_SOURCE.glbSha256 || loadedSha === C80_R188R_SOURCE.glbSha256 || loadedSha === C80_R188T_SOURCE.glbSha256 || loadedSha === C80_R188U_SOURCE.glbSha256 || loadedSha === C80_R188V_SOURCE.glbSha256 || loadedSha === C80_R188W_SOURCE.glbSha256 || loadedSha === C80_R188X_SOURCE.glbSha256 || loadedSha === C80_R188Y_SOURCE.glbSha256 || loadedSha === C80_R188Z_SOURCE.glbSha256 || loadedSha === C80_R189A_SOURCE.glbSha256 || loadedSha === C80_R189B_SOURCE.glbSha256 || loadedSha === C80_R189C_SOURCE.glbSha256 || loadedSha === C80_R189D_SOURCE.glbSha256 || loadedSha === C80_R189E_SOURCE.glbSha256 || loadedSha === C80_R189F_SOURCE.glbSha256 || loadedSha === C80_R189G_SOURCE.glbSha256 || loadedSha === C80_R189H_SOURCE.glbSha256 || loadedSha === C80_R189I_SOURCE.glbSha256 || loadedSha === C80_R189J_SOURCE.glbSha256 || loadedSha === C80_R189K_SOURCE.glbSha256 || loadedSha === C80_R189L_SOURCE.glbSha256 || loadedSha === C80_R189M_SOURCE.glbSha256 || loadedSha === C80_R189N_SOURCE.glbSha256 || loadedSha === C80_R189O_SOURCE.glbSha256 || loadedSha === C80_R189P_SOURCE.glbSha256 || loadedSha === C80_R189Q_SOURCE.glbSha256 || loadedSha === C80_R189R_SOURCE.glbSha256 || loadedSha === C80_R189S_SOURCE.glbSha256 || loadedSha === C80_R189T_SOURCE.glbSha256 || loadedSha === C80_R189U_SOURCE.glbSha256 || loadedSha === C80_R189V_SOURCE.glbSha256 || loadedSha === C80_R189W_SOURCE.glbSha256 || loadedSha === C80_R189X_SOURCE.glbSha256 || loadedSha === C80_R189Y_SOURCE.glbSha256 || loadedSha === C80_R189Z_SOURCE.glbSha256 || loadedSha === C80_R190A_SOURCE.glbSha256 || loadedSha === C80_R190B_SOURCE.glbSha256 || loadedSha === C80_R190C_SOURCE.glbSha256 || loadedSha === C80_R190D_SOURCE.glbSha256 || loadedSha === C80_R190E_SOURCE.glbSha256 || loadedSha === C80_R190F_SOURCE.glbSha256 || loadedSha === C80_R190G_SOURCE.glbSha256 || loadedSha === C80_R190H_SOURCE.glbSha256 || loadedSha === C80_R190I_SOURCE.glbSha256 || loadedSha === C80_R190J_SOURCE.glbSha256) {
    for (const { node, name } of C80_R187_TECHNICAL_REVIEW_COW_ADDITIONS) if (nodes[node]?.name === name) keep.add(node);
  }
  if (loadedSha === C80_R188D_SOURCE.glbSha256 || loadedSha === C80_R188E_SOURCE.glbSha256 || loadedSha === C80_R188F_SOURCE.glbSha256 || loadedSha === C80_R188G_SOURCE.glbSha256 || loadedSha === C80_R188H_SOURCE.glbSha256 || loadedSha === C80_R188I_SOURCE.glbSha256 || loadedSha === C80_R188P_SOURCE.glbSha256 || loadedSha === C80_R188R_SOURCE.glbSha256 || loadedSha === C80_R188T_SOURCE.glbSha256 || loadedSha === C80_R188U_SOURCE.glbSha256 || loadedSha === C80_R188V_SOURCE.glbSha256 || loadedSha === C80_R188W_SOURCE.glbSha256 || loadedSha === C80_R188X_SOURCE.glbSha256 || loadedSha === C80_R188Y_SOURCE.glbSha256 || loadedSha === C80_R188Z_SOURCE.glbSha256 || loadedSha === C80_R189A_SOURCE.glbSha256 || loadedSha === C80_R189B_SOURCE.glbSha256 || loadedSha === C80_R189C_SOURCE.glbSha256 || loadedSha === C80_R189D_SOURCE.glbSha256 || loadedSha === C80_R189E_SOURCE.glbSha256 || loadedSha === C80_R189F_SOURCE.glbSha256 || loadedSha === C80_R189G_SOURCE.glbSha256 || loadedSha === C80_R189H_SOURCE.glbSha256 || loadedSha === C80_R189I_SOURCE.glbSha256 || loadedSha === C80_R189J_SOURCE.glbSha256 || loadedSha === C80_R189K_SOURCE.glbSha256 || loadedSha === C80_R189L_SOURCE.glbSha256 || loadedSha === C80_R189M_SOURCE.glbSha256 || loadedSha === C80_R189N_SOURCE.glbSha256 || loadedSha === C80_R189O_SOURCE.glbSha256 || loadedSha === C80_R189P_SOURCE.glbSha256 || loadedSha === C80_R189Q_SOURCE.glbSha256 || loadedSha === C80_R189R_SOURCE.glbSha256 || loadedSha === C80_R189S_SOURCE.glbSha256 || loadedSha === C80_R189T_SOURCE.glbSha256 || loadedSha === C80_R189U_SOURCE.glbSha256 || loadedSha === C80_R189V_SOURCE.glbSha256 || loadedSha === C80_R189W_SOURCE.glbSha256 || loadedSha === C80_R189X_SOURCE.glbSha256 || loadedSha === C80_R189Y_SOURCE.glbSha256 || loadedSha === C80_R189Z_SOURCE.glbSha256 || loadedSha === C80_R190A_SOURCE.glbSha256 || loadedSha === C80_R190B_SOURCE.glbSha256 || loadedSha === C80_R190C_SOURCE.glbSha256 || loadedSha === C80_R190D_SOURCE.glbSha256 || loadedSha === C80_R190E_SOURCE.glbSha256 || loadedSha === C80_R190F_SOURCE.glbSha256 || loadedSha === C80_R190G_SOURCE.glbSha256 || loadedSha === C80_R190H_SOURCE.glbSha256 || loadedSha === C80_R190I_SOURCE.glbSha256 || loadedSha === C80_R190J_SOURCE.glbSha256) {
    for (const { node, name } of C80_R188D_TECHNICAL_REVIEW_COW_ADDITIONS) if (nodes[node]?.name === name) keep.add(node);
  }
  if (loadedSha === C80_R190G_SOURCE.glbSha256 || loadedSha === C80_R190H_SOURCE.glbSha256 || loadedSha === C80_R190I_SOURCE.glbSha256 || loadedSha === C80_R190J_SOURCE.glbSha256) {
    for (const {node, name} of R190G_SOCKET_LIST) {
      if ((node === 25895 || node === 25909) && nodes[node]?.name === name) keep.add(node);
    }
  }
  if (isR32HFamilySha(loadedSha)) {
    // Optional on top: a mismatch drops only the roof-water roots, not the review.
    const roof = roofWaterRootsFor(loadedSha);
    if (roof.every(({ node, name }) => nodes[node]?.name === name)) for (const { node } of roof) keep.add(node);
  }
  return keep;
}

/**
 * Review roots of the mounted, receipt-verified R31 scene (any depth), or null.
 * Kept objects colour by their own source system in the presentation.
 */
export function resolveC80R31TechnicalReviewRoots(gltf, scene, sceneIndex, loadedSha, expectedSha) {
  const json = gltf?.parser?.json;
  const associations = gltf?.parser?.associations;
  if (!isR31FamilyViewerSha(loadedSha) || expectedSha !== loadedSha) return null;
  if (!r31ViewerLayerSceneReceipt(json, loadedSha, sceneIndex)) return null;
  if (gltf?.scenes?.[sceneIndex] !== scene || typeof associations?.get !== 'function' ||
      typeof scene?.traverse !== 'function') return null;
  const keep = c80R31TechnicalReviewNodeSet(json, loadedSha);
  if (!keep.size) return null;
  const roots = [];
  scene.traverse((object) => {
    const index = associations.get(object)?.nodes;
    if (!Number.isInteger(index) || !keep.has(index)) return;
    // Name identity guard (GLTFLoader may suffix duplicate names).
    const name = json.nodes[index]?.name ?? '';
    if (typeof object.name !== 'string' || !object.name.startsWith(name.slice(0, 40))) return;
    roots.push(object);
  });
  return roots.length ? roots : null;
}

/**
 * R36 71bb9b73 (owner 29.11.2026 01.12): power sockets of D in full electrical orange in
 * "Talotekniikka korostettuna" (also those whose source role is a light DEVICE tint).
 * Exact source node + name; telecom/TV points, appliances and plumbing "sockets" are not listed.
 */
export const C80_R36_SOCKET_ROOTS = Object.freeze([
  [12098, 'MJ72_OWNER2026_STORAGE_SOCKET_TWO_CLOSED_COVERS_UPPER_DOOR_WALL_COW_ROOT_WORK_TEST_HOST_HOLD'],
  [11560, 'D_1F_EXTERIOR_DOUBLE_OUTLET_COMMON_WEATHER_FLAP_OWNER_APPROVED_ROOT_WORK_TEST_HOST_HOLD'],
  [11574, 'D_2F_EXTERIOR_DOUBLE_OUTLET_COMMON_WEATHER_FLAP_OWNER_APPROVED_ROOT_WORK_TEST_HOST_HOLD'],
  [12507, 'C80_620R15_1F-PR-10_SOCKET_ON_BATHROOM_FACE_OF_PARTITION_X3888_WORK_TEST'],
  [12508, 'C80_620R15_1F-PR-11_SOCKET_ON_BATHROOM_FACE_OF_PARTITION_X3888_WORK_TEST'],
  [12509, 'C80_620R15_1F-PR-14_SOCKET_ON_WEST_WALL_X0220_WORK_TEST'],
  [11744, 'D1F_PR08_OWNER2026_UNDER_WINDOW_FACEHOST_WORK_TEST_ROOT_PR09_DEDUP_SC328_329_PR0305_TVPAIR_SC330_331_PR02_HOSTED_332_333_PR0607_HOSTED_SC334_335'],
  [11748, 'D1F_PR03_OWNER_PAIR_SAUNA_PARTITION_FACE_ROOT_WORK_TEST_PR02_HOSTED_332_333_PR0607_HOSTED_SC334_335'],
  [11751, 'D1F_PR05_OWNER_PAIR_SAUNA_PARTITION_FACE_ROOT_WORK_TEST_PR02_HOSTED_332_333_PR0607_HOSTED_SC334_335'],
  [11757, 'D1F_PR02_OWNER_LOWER_EDGE_10_15CM_WEST_WALL_WORK_TEST_ROOT_PR0607_HOSTED_SC334_335'],
  [11760, 'D1F_PR06_OWNER_NEAR_FLOOR_PARTITION_FACE_WORK_TEST_ROOT'],
  [11763, 'D1F_PR07_OWNER_NEAR_FLOOR_PARTITION_FACE_WORK_TEST_ROOT'],
  [11819, 'OWNER_1F_CEILING_PLUG_OUTLETS_1_ROOT_WORK_TEST_HOST_HOLD'],
  [11858, 'OWNER_2F_CEILING_PLUG_OUTLETS_8_ROOT_WORK_TEST_HOST_HOLD'],
  [12418, 'MJ89_C_D1F_LOBBY_ONE_STACKED_TWO_SOCKET_FRAME_BELOW_A_B_PHOTO_RELATIVE_WORK_TEST_HOST_HOLD'],
  [12504, 'C80_620R15_2F-PR-PEILIKAAPPI_SOCKET_RIGHT_HALF_INSIDE_WC_MIRROR_CABINET_WORK_TEST'],
  [12497, 'C80_620R14_2F-PR-JAAKAAPPI_SOCKET_ABOVE_FRIDGE_FREEZER_OWNER_POINT_WORK_TEST'],
  [13829, 'D2F_BEDROOM_DOORPAIR_TWO_GROUNDED_OUTLETS_OWNERPHOTO_WORK_TEST'],
].map(([node, name]) => Object.freeze({ node, name })));

/** R38 c27c39e7: the three new best-estimate sockets (9.2, 13.1 x2) on top of the R36 list. */
export const C80_R38_NEW_SOCKET_NODES = Object.freeze([
  [14226, 'R38_RK9_2_PH_KTR_KAKSOISPISTORASIA_PARAS_ARVIO_WORK_TEST'],
  [14227, 'R38_RK13_1_KEITTIO_TASO_KAKSOISPISTORASIA_PARAS_ARVIO_WORK_TEST'],
  [14228, 'R38_RK13_1_KEITTIO_SAAREKE_KAKSOISPISTORASIA_PARAS_ARVIO_WORK_TEST'],
].map(([node, name]) => Object.freeze({ node, name })));
/** R39 a02cef91: 9.2, the island socket (south end) and the existing Exxact backsplash sockets (root n12394). */
export const C80_R39_SOCKET_NODES = Object.freeze([
  [14283, 'R39_RK9_2_PH_KTR_PISTORASIA_WORK_TEST'],
  [14284, 'R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST'],
  [12394, 'R19_D2F_LEFT_87x87_ONE_DOUBLE_RIGHT_158x87_TWO_DOUBLES_EXXACT_WORK_TEST'],
].map(([node, name]) => Object.freeze({ node, name })));
const R101_SINK_SOCKET = Object.freeze({node: 15351, name: 'R81_OPTIN_world'});
// R165: the sink socket root 15351 was copied by the V11A material pass as 17781.
const R165_SINK_SOCKET = Object.freeze({node: 17781, name: 'R81_OPTIN_world__R165'});
// R170: the sink socket white frame/centre got materials, so 17781 was copied again as 18666.
const R170_SINK_SOCKET = Object.freeze({node: 18666, name: 'R81_OPTIN_world__R165__R170'});
// R178: the Exxact backsplash socket root 12394 was copied as 18889 (left socket moved 144 mm, photo 1.11.2026).
const R178_BACKSPLASH_SOCKETS = Object.freeze({node: 18889, name: 'R19_D2F_LEFT_87x87_ONE_DOUBLE_RIGHT_158x87_TWO_DOUBLES_EXXACT_WORK_TEST__R178'});
// R179 MJ79: D1F bedroom PR03/PR05 roots 11748/11751 replaced by angled Exxact clones 18910/18927 (photo 12, owner 12.11.2026).
// R181: the 2F ceiling outlet root 11858 was copied as 18967 (CP-04/CP-05 moved to photo 26.4.2025).
const R181_CEILING_SOCKETS = Object.freeze({
  11858: Object.freeze({node: 18967, name: 'OWNER_2F_CEILING_PLUG_OUTLETS_8_ROOT_WORK_TEST_HOST_HOLD__R181'}),
});
const R179_MJ79_SOCKETS = Object.freeze({
  11748: Object.freeze({node: 18910, name: 'D1F_PR03_OWNER_PAIR_SAUNA_PARTITION_FACE_ROOT_WORK_TEST_PR02_HOSTED_332_333_PR0607_HOSTED_SC334_335__R179_MJ79_EXXACT_VINO'}),
  11751: Object.freeze({node: 18927, name: 'D1F_PR05_OWNER_PAIR_SAUNA_PARTITION_FACE_ROOT_WORK_TEST_PR02_HOSTED_332_333_PR0607_HOSTED_SC334_335__R179_MJ79_EXXACT_VINO'}),
});
// R185 bedroom socket row (owner photos): PR03/PR05 copied again inside host 18992.
const R185_PHOTO_SOCKETS = Object.freeze({
  11748: Object.freeze({node: 18990, name: 'D1F_PR03_OWNER_PAIR_SAUNA_PARTITION_FACE_ROOT_WORK_TEST_PR02_HOSTED_332_333_PR0607_HOSTED_SC334_335__R179_MJ79_EXXACT_VINO__R185_PHOTO'}),
  11751: Object.freeze({node: 18991, name: 'D1F_PR05_OWNER_PAIR_SAUNA_PARTITION_FACE_ROOT_WORK_TEST_PR02_HOSTED_332_333_PR0607_HOSTED_SC334_335__R179_MJ79_EXXACT_VINO__R185_PHOTO'}),
});
// R187 D wall electrical fixtures visual pass: socket roots after the R187 component swap (22 D roots, same order as R186).
const R187_SOCKET_LIST = Object.freeze([
  Object.freeze({node: 12098, name: "MJ72_OWNER2026_STORAGE_SOCKET_TWO_CLOSED_COVERS_UPPER_DOOR_WALL_COW_ROOT_WORK_TEST_HOST_HOLD"}),
  Object.freeze({node: 11560, name: "D_1F_EXTERIOR_DOUBLE_OUTLET_COMMON_WEATHER_FLAP_OWNER_APPROVED_ROOT_WORK_TEST_HOST_HOLD"}),
  Object.freeze({node: 19002, name: "C80_620R15_1F-PR-10_SOCKET_ON_BATHROOM_FACE_OF_PARTITION_X3888_WORK_TEST__R187_VQ"}),
  Object.freeze({node: 19003, name: "C80_620R15_1F-PR-11_SOCKET_ON_BATHROOM_FACE_OF_PARTITION_X3888_WORK_TEST__R187_VQ"}),
  Object.freeze({node: 19004, name: "C80_620R15_1F-PR-14_SOCKET_ON_WEST_WALL_X0220_WORK_TEST__R187_VQ"}),
  Object.freeze({node: 19005, name: "D1F_PR08_OWNER2026_UNDER_WINDOW_FACEHOST_WORK_TEST_ROOT_PR09_DEDUP_SC328_329_PR0305_TVPAIR_SC330_331_PR02_HOSTED_332_333_PR0607_HOSTED_SC334_335__R187_VQ"}),
  Object.freeze({node: 18995, name: "D1F_PR03_OWNER_PAIR_SAUNA_PARTITION_FACE_ROOT_WORK_TEST_PR02_HOSTED_332_333_PR0607_HOSTED_SC334_335__R179_MJ79_EXXACT_VINO__R185_PHOTO__R187_VQ"}),
  Object.freeze({node: 18996, name: "D1F_PR05_OWNER_PAIR_SAUNA_PARTITION_FACE_ROOT_WORK_TEST_PR02_HOSTED_332_333_PR0607_HOSTED_SC334_335__R179_MJ79_EXXACT_VINO__R185_PHOTO__R187_VQ"}),
  Object.freeze({node: 19007, name: "D1F_PR02_OWNER_LOWER_EDGE_10_15CM_WEST_WALL_WORK_TEST_ROOT_PR0607_HOSTED_SC334_335__R187_VQ"}),
  Object.freeze({node: 19009, name: "D1F_PR06_OWNER_NEAR_FLOOR_PARTITION_FACE_WORK_TEST_ROOT__R187_VQ"}),
  Object.freeze({node: 19011, name: "D1F_PR07_OWNER_NEAR_FLOOR_PARTITION_FACE_WORK_TEST_ROOT__R187_VQ"}),
  Object.freeze({node: 11819, name: "OWNER_1F_CEILING_PLUG_OUTLETS_1_ROOT_WORK_TEST_HOST_HOLD"}),
  Object.freeze({node: 18967, name: "OWNER_2F_CEILING_PLUG_OUTLETS_8_ROOT_WORK_TEST_HOST_HOLD__R181"}),
  Object.freeze({node: 11574, name: "D_2F_EXTERIOR_DOUBLE_OUTLET_COMMON_WEATHER_FLAP_OWNER_APPROVED_ROOT_WORK_TEST_HOST_HOLD"}),
  Object.freeze({node: 19024, name: "MJ89_C_D1F_LOBBY_ONE_STACKED_TWO_SOCKET_FRAME_BELOW_A_B_PHOTO_RELATIVE_WORK_TEST_HOST_HOLD__R187_VQ"}),
  Object.freeze({node: 19019, name: "R19_D2F_LEFT_87x87_ONE_DOUBLE_RIGHT_158x87_TWO_DOUBLES_EXXACT_WORK_TEST__R178__R187_VQ"}),
  Object.freeze({node: 19020, name: "C80_620R15_2F-PR-PEILIKAAPPI_SOCKET_RIGHT_HALF_INSIDE_WC_MIRROR_CABINET_WORK_TEST__R187_VQ"}),
  Object.freeze({node: 19021, name: "C80_620R14_2F-PR-JAAKAAPPI_SOCKET_ABOVE_FRIDGE_FREEZER_OWNER_POINT_WORK_TEST__R187_VQ"}),
  Object.freeze({node: 19022, name: "D2F_BEDROOM_DOORPAIR_TWO_GROUNDED_OUTLETS_OWNERPHOTO_WORK_TEST__R187_VQ"}),
  Object.freeze({node: 14283, name: "R39_RK9_2_PH_KTR_PISTORASIA_WORK_TEST"}),
  Object.freeze({node: 14284, name: "R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST"}),
  Object.freeze({node: 18666, name: "R81_OPTIN_world__R165__R170"}),
]);
// R188d: the same 22/8 D socket roots; the 2F ceiling outlet root 18967 is the per-view copy (NORMAL 19179, SERVICE 19229).
const R188D_SOCKET_LIST = Object.freeze([
  ...R187_SOCKET_LIST.filter(r => r.node !== 18967),
  Object.freeze({node: 19179, name: 'OWNER_2F_CEILING_PLUG_OUTLETS_8_ROOT_WORK_TEST_HOST_HOLD__R181__R188B_G2_NORMAL_COW__R188d'}),
  Object.freeze({node: 19229, name: 'OWNER_2F_CEILING_PLUG_OUTLETS_8_ROOT_WORK_TEST_HOST_HOLD__R181__R188d'}),
]);
// R188p (Claude 21.12.2026): the R188o/p entrance north-wall shift re-cloned the PR08 under-window socket root 19005 as 20267
// (+102 mm with the wall); the other 21 roots are the R188d nodes.
const R188P_SOCKET_LIST = Object.freeze(R188D_SOCKET_LIST.map(e => e.node === 19005
  ? Object.freeze({node: 20267, name: "D1F_PR08_OWNER2026_UNDER_WINDOW_FACEHOST_WORK_TEST_ROOT_PR09_DEDUP_SC328_329_PR0305_TVPAIR_SC330_331__R188p"})
  : e));
// R188s/R188t (Claude 21.-22.12.2026): the R188s worktop fix and the R188t kitchen wall-lamp rebuild re-cloned the 2F wall-lamp root
// 19050 (-> 20797 -> 21477), so its Exxact D2F socket child 19019 is carried as the unchanged subtree copy 21475 (same name);
// the other 21 roots are the R188p nodes.
const R188T_SOCKET_LIST = Object.freeze(R188P_SOCKET_LIST.map(e => e.node === 19019 ? Object.freeze({...e, node: 21475}) : e));
// R188u (Claude 22.12.2026): same R188p roots; the 2F wall-lamp root 19050 is re-cloned as 21518 so socket child 19019 is the
// subtree copy 21516. Normal views drop the concealed MEP roots (owner 22.12.), so the two sockets under them (14283, 14284)
// are mounted there as their own roots 20869/20870 (service views keep the originals under 20412/19191).
const R188U_SOCKET_LIST = Object.freeze([
  ...R188P_SOCKET_LIST.map(e => e.node === 19019 ? Object.freeze({...e, node: 21516}) : e),
  Object.freeze({node: 20869, name: 'R188U_T33_NORMAL_VIEW_SOCKET_FROM_14283_R39_RK9_2_PH_KTR_PISTORASIA_WORK_TEST'}),
  Object.freeze({node: 20870, name: 'R188U_T33_NORMAL_VIEW_SOCKET_FROM_14284_R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST'}),
]);
// R188v (Claude 22.12.2026): same roots and socket nodes as R188u (T48-T50 only touch the ILP units).
const R188V_SOCKET_LIST = R188U_SOCKET_LIST;
// R188w (Claude 22.12.2026): R188u/R188v sockets; the 2F wall-lamp subtree copy of socket 19019 is 21518 in R188w (new COW roots shift ids).
const R188W_SOCKET_LIST = Object.freeze(R188U_SOCKET_LIST.map(e => e.node === 21516 ? Object.freeze({...e, node: 21518}) : e));
// R188x (Claude 22.12.2026): R188w sockets. The under-window socket root 20267 moved +240 mm with the window (owner measures
// 22.12.) and is re-cloned as 22248; its face-host parent 20268 was cloned with it, so the sibling socket roots under 20268 are
// carried as unchanged subtree copies (same names). 21518 stays mounted.
const R188X_SOCKET_MOVE = Object.freeze({19002: 22244, 19003: 22245, 19004: 22246, 18995: 22252, 18996: 22254, 19007: 22258, 19009: 22260, 19011: 22262});
const R188X_SOCKET_LIST = Object.freeze(R188W_SOCKET_LIST.map(e => e.node === 20267
  ? Object.freeze({node: 22248, name: 'D1F_PR08_OWNER2026_UNDER_WINDOW_FACEHOST_WORK_TEST_ROOT_PR09_DEDUP_SC328_329_PR0305_TVPAIR_SC330_331__R188u'})
  : Object.hasOwn(R188X_SOCKET_MOVE, e.node) ? Object.freeze({...e, node: R188X_SOCKET_MOVE[e.node]}) : e));
// R188y (Claude 22.12.2026): R188x sockets; the storage socket root 12098 moved +240 mm with the storage east wall
// (north recess fitted to the owner's outside measures) and is re-cloned as 22703.
const R188Y_SOCKET_LIST = Object.freeze(R188X_SOCKET_LIST.map(e => e.node === 12098
  ? Object.freeze({node: 22703, name: 'MJ72_OWNER2026_STORAGE_SOCKET_TWO_CLOSED_COVERS_UPPER_DOOR_WALL_COW_ROOT_WORK_TEST_HOST_HOLD__R188u'})
  : e));
// R188z (Claude 22.12.2026): R188y sockets (owner review fixes; socket roots unchanged).
const R188Z_SOCKET_LIST = R188Y_SOCKET_LIST;
// R189a (Claude 23.12.2026): R188z sockets (stair side + WC wall fixes; socket roots unchanged).
const R189A_SOCKET_LIST = R188Z_SOCKET_LIST;
// R189b (Claude 23.12.2026): R189a sockets (niche edge fixes; socket roots unchanged).
const R189B_SOCKET_LIST = R189A_SOCKET_LIST;
// R189c (Claude 23.12.2026): R189b sockets (Miele control panel only; socket roots unchanged).
const R189C_SOCKET_LIST = R189B_SOCKET_LIST;
// R189d (Claude 23.12.2026): R189c sockets; the switch box 21518 (under the R101 lamp group re-cloned for the five-position
// frame normals) and the bedroom doorpair outlets 19022 are subtree copies 23043 / 23062 in R189d.
const R189D_SOCKET_MOVE = Object.freeze({21518: 23043, 19022: 23062});
const R189D_SOCKET_LIST = Object.freeze(R189C_SOCKET_LIST.map(e => Object.hasOwn(R189D_SOCKET_MOVE, e.node) ? Object.freeze({...e, node: R189D_SOCKET_MOVE[e.node]}) : e));
// R189e (Claude 23.12.2026): R189d sockets with the R189e copies: switch box copy 23043 -> 23289 (R101 lamp group re-cloned
// for the room 3 threshold seam), ceiling plug roots 19179/19229 -> 23211/23361 (plates raised to the ceiling), island and
// PH/KTR socket boxes 20870/20869 -> 23328/23327 (winding fixed). The doorpair outlets 23062 are unchanged.
const R189E_SOCKET_MOVE = Object.freeze({23043: Object.freeze({node: 23289, name: "R19_D2F_LEFT_87x87_ONE_DOUBLE_RIGHT_158x87_TWO_DOUBLES_EXXACT_WORK_TEST__R178__R187_VQ"}), 19179: Object.freeze({node: 23211, name: "OWNER_2F_CEILING_PLUG_OUTLETS_8_ROOT_WORK_TEST_HOST_HOLD__R181__R188B_G2_NORMAL_COW__R188d__R188u"}), 19229: Object.freeze({node: 23361, name: "OWNER_2F_CEILING_PLUG_OUTLETS_8_ROOT_WORK_TEST_HOST_HOLD__R181__R188d__R188u"}), 20870: Object.freeze({node: 23328, name: "R188U_T33_NORMAL_VIEW_SOCKET_FROM_14284_R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST__R188u"}), 20869: Object.freeze({node: 23327, name: "R188U_T33_NORMAL_VIEW_SOCKET_FROM_14283_R39_RK9_2_PH_KTR_PISTORASIA_WORK_TEST__R188u"})});
const R189E_SOCKET_LIST = Object.freeze(R189D_SOCKET_LIST.map(e => Object.hasOwn(R189E_SOCKET_MOVE, e.node) ? Object.freeze({...e, ...R189E_SOCKET_MOVE[e.node]}) : e));
// R189f (Claude 23.12.2026): R189e sockets with the R189f copies: switch box 23289 -> 23462 (R101 lamp group re-cloned for the
// brown door strips), island socket 23328 -> 23497 (rebuilt from the owner photo 160503).
const R189F_SOCKET_MOVE = Object.freeze({23289: Object.freeze({node: 23462, name: "R19_D2F_LEFT_87x87_ONE_DOUBLE_RIGHT_158x87_TWO_DOUBLES_EXXACT_WORK_TEST__R178__R187_VQ"}), 23328: Object.freeze({node: 23497, name: "R188U_T33_NORMAL_VIEW_SOCKET_FROM_14284_R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST__R188u__R188u"})});
const R189F_SOCKET_LIST = Object.freeze(R189E_SOCKET_LIST.map(e => Object.hasOwn(R189F_SOCKET_MOVE, e.node) ? Object.freeze({...e, ...R189F_SOCKET_MOVE[e.node]}) : e));
// R189g (Claude 27.12.2026): R189f sockets with the R189g copies (D-PERUSNAKYMA-2612 re-cloned the 2F WC and kitchen island parts).
const R189G_SOCKET_MOVE = Object.freeze({14283: Object.freeze({node: 23535, name: "R39_RK9_2_PH_KTR_PISTORASIA_WORK_TEST"}), 14284: Object.freeze({node: 23684, name: "R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST"}), 19020: Object.freeze({node: 23661, name: "C80_620R15_2F-PR-PEILIKAAPPI_SOCKET_RIGHT_HALF_INSIDE_WC_MIRROR_CABINET_WORK_TEST__R187_VQ__PN2612"})});
const R189G_SOCKET_LIST = Object.freeze(R189F_SOCKET_LIST.map(e => Object.hasOwn(R189G_SOCKET_MOVE, e.node) ? Object.freeze({...e, ...R189G_SOCKET_MOVE[e.node]}) : e));
// R189h (Claude 27.12.2026): same sockets as R189g (window-only rebuild on the same chain).
const R189H_SOCKET_LIST = R189G_SOCKET_LIST;
// R189i (Claude 27.12.2026): same sockets as R189h (window-only rebuild on the same chain).
const R189I_SOCKET_LIST = R189G_SOCKET_LIST;
// R189j (Claude 27.12.2026): same sockets as R189i (switch SW03 frame removed, sockets unchanged).
const R189J_SOCKET_LIST = R189G_SOCKET_LIST;
// R189k (Claude 27.12.2026, Astra D-Y-2712-H): bedroom-door group, WC mirror-cabinet socket, island normal-view box and the two
// electrical network roots (cable routes re-fitted) were re-cloned; their sockets keep their role under new node ids.
const R189K_SOCKET_MOVES = Object.freeze({
  23462: [24541, 'R19_D2F_LEFT_87x87_ONE_DOUBLE_RIGHT_158x87_TWO_DOUBLES_EXXACT_WORK_TEST__R178__R187_VQ'],
  23661: [24544, 'C80_620R15_2F-PR-PEILIKAAPPI_SOCKET_RIGHT_HALF_INSIDE_WC_MIRROR_CABINET_WORK_TEST__R187_VQ__PN2612__IKK2612'],
  23497: [24559, 'R188U_T33_NORMAL_VIEW_SOCKET_FROM_14284_R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST__R188u__IKK2612'],
  23535: [24595, 'R39_RK9_2_PH_KTR_PISTORASIA_WORK_TEST'],
  23684: [24616, 'R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST'],
  19024: [24357, 'MJ89_C_D1F_LOBBY_ONE_STACKED_TWO_SOCKET_FRAME_BELOW_A_B_PHOTO_RELATIVE_WORK_TEST_HOST_HOLD__R187_VQ__IKK2612'],
});
const R189K_SOCKET_LIST = Object.freeze(R189G_SOCKET_LIST.map(entry => (entry.node in R189K_SOCKET_MOVES ? Object.freeze({ ...entry, node: R189K_SOCKET_MOVES[entry.node][0], name: R189K_SOCKET_MOVES[entry.node][1] }) : entry)));
// R189l: same moves, ids re-cloned in R189l.
const R189L_SOCKET_MOVES = Object.freeze({
  23462: [24541, 'R19_D2F_LEFT_87x87_ONE_DOUBLE_RIGHT_158x87_TWO_DOUBLES_EXXACT_WORK_TEST__R178__R187_VQ'],
  23661: [24544, 'C80_620R15_2F-PR-PEILIKAAPPI_SOCKET_RIGHT_HALF_INSIDE_WC_MIRROR_CABINET_WORK_TEST__R187_VQ__PN2612__IKK2612'],
  23497: [24560, 'R188U_T33_NORMAL_VIEW_SOCKET_FROM_14284_R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST__R188u__IKK2612'],
  23535: [24596, 'R39_RK9_2_PH_KTR_PISTORASIA_WORK_TEST'],
  23684: [24617, 'R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST'],
  19024: [24357, 'MJ89_C_D1F_LOBBY_ONE_STACKED_TWO_SOCKET_FRAME_BELOW_A_B_PHOTO_RELATIVE_WORK_TEST_HOST_HOLD__R187_VQ__IKK2612'],
});
const R189L_SOCKET_LIST = Object.freeze(R189G_SOCKET_LIST.map(entry => (entry.node in R189L_SOCKET_MOVES ? Object.freeze({ ...entry, node: R189L_SOCKET_MOVES[entry.node][0], name: R189L_SOCKET_MOVES[entry.node][1] }) : entry)));
// R189m: same moves, ids re-cloned in R189m.
const R189M_SOCKET_MOVES = Object.freeze({
  23462: [24542, 'R19_D2F_LEFT_87x87_ONE_DOUBLE_RIGHT_158x87_TWO_DOUBLES_EXXACT_WORK_TEST__R178__R187_VQ'],
  23661: [24546, 'C80_620R15_2F-PR-PEILIKAAPPI_SOCKET_RIGHT_HALF_INSIDE_WC_MIRROR_CABINET_WORK_TEST__R187_VQ__PN2612__IKK2612'],
  23497: [24562, 'R188U_T33_NORMAL_VIEW_SOCKET_FROM_14284_R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST__R188u__IKK2612'],
  23535: [24598, 'R39_RK9_2_PH_KTR_PISTORASIA_WORK_TEST'],
  23684: [24619, 'R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST'],
  19024: [24361, 'MJ89_C_D1F_LOBBY_ONE_STACKED_TWO_SOCKET_FRAME_BELOW_A_B_PHOTO_RELATIVE_WORK_TEST_HOST_HOLD__R187_VQ__IKK2612'],
});
const R189M_SOCKET_LIST = Object.freeze(R189G_SOCKET_LIST.map(entry => (entry.node in R189M_SOCKET_MOVES ? Object.freeze({ ...entry, node: R189M_SOCKET_MOVES[entry.node][0], name: R189M_SOCKET_MOVES[entry.node][1] }) : entry)));
// R189n: same moves, ids re-cloned in R189n.
const R189N_SOCKET_MOVES = Object.freeze({
  23462: [24574, 'R19_D2F_LEFT_87x87_ONE_DOUBLE_RIGHT_158x87_TWO_DOUBLES_EXXACT_WORK_TEST__R178__R187_VQ'],
  23661: [24579, 'C80_620R15_2F-PR-PEILIKAAPPI_SOCKET_RIGHT_HALF_INSIDE_WC_MIRROR_CABINET_WORK_TEST__R187_VQ__PN2612__IKK2612'],
  23497: [24595, 'R188U_T33_NORMAL_VIEW_SOCKET_FROM_14284_R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST__R188u__IKK2612'],
  23535: [24631, 'R39_RK9_2_PH_KTR_PISTORASIA_WORK_TEST'],
  23684: [24652, 'R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST'],
  19024: [24390, 'MJ89_C_D1F_LOBBY_ONE_STACKED_TWO_SOCKET_FRAME_BELOW_A_B_PHOTO_RELATIVE_WORK_TEST_HOST_HOLD__R187_VQ__IKK2612'],
});
const R189N_SOCKET_LIST = Object.freeze(R189G_SOCKET_LIST.map(entry => (entry.node in R189N_SOCKET_MOVES ? Object.freeze({ ...entry, node: R189N_SOCKET_MOVES[entry.node][0], name: R189N_SOCKET_MOVES[entry.node][1] }) : entry)));
// R189o: same moves, ids re-cloned in R189o.
const R189O_SOCKET_MOVES = Object.freeze({
  23462: [24717, 'R19_D2F_LEFT_87x87_ONE_DOUBLE_RIGHT_158x87_TWO_DOUBLES_EXXACT_WORK_TEST__R178__R187_VQ'],
  23661: [24722, 'C80_620R15_2F-PR-PEILIKAAPPI_SOCKET_RIGHT_HALF_INSIDE_WC_MIRROR_CABINET_WORK_TEST__R187_VQ__PN2612__IKK2612'],
  23497: [24738, 'R188U_T33_NORMAL_VIEW_SOCKET_FROM_14284_R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST__R188u__IKK2612'],
  23535: [24774, 'R39_RK9_2_PH_KTR_PISTORASIA_WORK_TEST'],
  23684: [24795, 'R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST'],
  19024: [24533, 'MJ89_C_D1F_LOBBY_ONE_STACKED_TWO_SOCKET_FRAME_BELOW_A_B_PHOTO_RELATIVE_WORK_TEST_HOST_HOLD__R187_VQ__IKK2612'],
});
const R189O_SOCKET_LIST = Object.freeze(R189G_SOCKET_LIST.map(entry => (entry.node in R189O_SOCKET_MOVES ? Object.freeze({ ...entry, node: R189O_SOCKET_MOVES[entry.node][0], name: R189O_SOCKET_MOVES[entry.node][1] }) : entry)));
// R189p: same moves, ids re-cloned in R189p.
const R189P_SOCKET_MOVES = Object.freeze({
  23462: [24719, 'R19_D2F_LEFT_87x87_ONE_DOUBLE_RIGHT_158x87_TWO_DOUBLES_EXXACT_WORK_TEST__R178__R187_VQ'],
  23661: [24724, 'C80_620R15_2F-PR-PEILIKAAPPI_SOCKET_RIGHT_HALF_INSIDE_WC_MIRROR_CABINET_WORK_TEST__R187_VQ__PN2612__IKK2612'],
  23497: [24742, 'R188U_T33_NORMAL_VIEW_SOCKET_FROM_14284_R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST__R188u__IKK2612'],
  23535: [24778, 'R39_RK9_2_PH_KTR_PISTORASIA_WORK_TEST'],
  23684: [24799, 'R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST'],
  19024: [24535, 'MJ89_C_D1F_LOBBY_ONE_STACKED_TWO_SOCKET_FRAME_BELOW_A_B_PHOTO_RELATIVE_WORK_TEST_HOST_HOLD__R187_VQ__IKK2612'],
});
const R189P_SOCKET_LIST = Object.freeze(R189G_SOCKET_LIST.map(entry => (entry.node in R189P_SOCKET_MOVES ? Object.freeze({ ...entry, node: R189P_SOCKET_MOVES[entry.node][0], name: R189P_SOCKET_MOVES[entry.node][1] }) : entry)));
// R189q: same moves, ids re-cloned in R189q.
const R189Q_SOCKET_MOVES = Object.freeze({
  23462: [24751, 'R19_D2F_LEFT_87x87_ONE_DOUBLE_RIGHT_158x87_TWO_DOUBLES_EXXACT_WORK_TEST__R178__R187_VQ'],
  23661: [24756, 'C80_620R15_2F-PR-PEILIKAAPPI_SOCKET_RIGHT_HALF_INSIDE_WC_MIRROR_CABINET_WORK_TEST__R187_VQ__PN2612__IKK2612'],
  23497: [24963, 'R188U_T33_NORMAL_VIEW_SOCKET_FROM_14284_R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST__R188u__IKK2612'],
  23535: [24999, 'R39_RK9_2_PH_KTR_PISTORASIA_WORK_TEST'],
  23684: [25020, 'R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST'],
  19024: [24567, 'MJ89_C_D1F_LOBBY_ONE_STACKED_TWO_SOCKET_FRAME_BELOW_A_B_PHOTO_RELATIVE_WORK_TEST_HOST_HOLD__R187_VQ__IKK2612'],
  // R189q: sink socket group moved with the counter-sink sockets (Astra O 13.2), re-cloned 18666 -> 24948.
  18666: [24948, 'R81_OPTIN_world__R165__R170__IKK2612'],
});
const R189Q_SOCKET_LIST = Object.freeze(R189G_SOCKET_LIST.map(entry => (entry.node in R189Q_SOCKET_MOVES ? Object.freeze({ ...entry, node: R189Q_SOCKET_MOVES[entry.node][0], name: R189Q_SOCKET_MOVES[entry.node][1] }) : entry)));
// R189r: same moves, ids re-cloned in R189r.
const R189R_SOCKET_MOVES = Object.freeze({
  23462: [24752, 'R19_D2F_LEFT_87x87_ONE_DOUBLE_RIGHT_158x87_TWO_DOUBLES_EXXACT_WORK_TEST__R178__R187_VQ'],
  23661: [24757, 'C80_620R15_2F-PR-PEILIKAAPPI_SOCKET_RIGHT_HALF_INSIDE_WC_MIRROR_CABINET_WORK_TEST__R187_VQ__PN2612__IKK2612'],
  23497: [24966, 'R188U_T33_NORMAL_VIEW_SOCKET_FROM_14284_R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST__R188u__IKK2612'],
  23535: [25002, 'R39_RK9_2_PH_KTR_PISTORASIA_WORK_TEST'],
  23684: [25023, 'R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST'],
  19024: [24568, 'MJ89_C_D1F_LOBBY_ONE_STACKED_TWO_SOCKET_FRAME_BELOW_A_B_PHOTO_RELATIVE_WORK_TEST_HOST_HOLD__R187_VQ__IKK2612'],
  // R189r: sink socket group (moved in R189q, Astra O 13.2) re-cloned 18666 -> 24950.
  18666: [24950, 'R81_OPTIN_world__R165__R170__IKK2612'],
});
const R189R_SOCKET_LIST = Object.freeze(R189G_SOCKET_LIST.map(entry => (entry.node in R189R_SOCKET_MOVES ? Object.freeze({ ...entry, node: R189R_SOCKET_MOVES[entry.node][0], name: R189R_SOCKET_MOVES[entry.node][1] }) : entry)));
// R189s: same moves, ids re-cloned in R189s.
const R189S_SOCKET_MOVES = Object.freeze({
  23462: [24758, 'R19_D2F_LEFT_87x87_ONE_DOUBLE_RIGHT_158x87_TWO_DOUBLES_EXXACT_WORK_TEST__R178__R187_VQ'],
  23661: [24763, 'C80_620R15_2F-PR-PEILIKAAPPI_SOCKET_RIGHT_HALF_INSIDE_WC_MIRROR_CABINET_WORK_TEST__R187_VQ__PN2612__IKK2612'],
  23497: [24981, 'R188U_T33_NORMAL_VIEW_SOCKET_FROM_14284_R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST__R188u__IKK2612'],
  23535: [25017, 'R39_RK9_2_PH_KTR_PISTORASIA_WORK_TEST'],
  23684: [25038, 'R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST'],
  19024: [24574, 'MJ89_C_D1F_LOBBY_ONE_STACKED_TWO_SOCKET_FRAME_BELOW_A_B_PHOTO_RELATIVE_WORK_TEST_HOST_HOLD__R187_VQ__IKK2612'],
  // R189s: sink socket group (moved in R189q, Astra O 13.2) re-cloned 18666 -> 24956.
  18666: [24956, 'R81_OPTIN_world__R165__R170__IKK2612'],
});
const R189S_SOCKET_LIST = Object.freeze(R189G_SOCKET_LIST.map(entry => (entry.node in R189S_SOCKET_MOVES ? Object.freeze({ ...entry, node: R189S_SOCKET_MOVES[entry.node][0], name: R189S_SOCKET_MOVES[entry.node][1] }) : entry)));
// R189u: same moves as R189s, parts re-cloned in R189u (24981 -> 25026, 25017 -> 25062, 25038 -> 25083).
const R189U_SOCKET_MOVES = Object.freeze({
  23462: [24758, 'R19_D2F_LEFT_87x87_ONE_DOUBLE_RIGHT_158x87_TWO_DOUBLES_EXXACT_WORK_TEST__R178__R187_VQ'],
  23661: [24763, 'C80_620R15_2F-PR-PEILIKAAPPI_SOCKET_RIGHT_HALF_INSIDE_WC_MIRROR_CABINET_WORK_TEST__R187_VQ__PN2612__IKK2612'],
  23497: [25026, 'R188U_T33_NORMAL_VIEW_SOCKET_FROM_14284_R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST__R188u__IKK2612'],
  23535: [25062, 'R39_RK9_2_PH_KTR_PISTORASIA_WORK_TEST'],
  23684: [25083, 'R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST'],
  19024: [24574, 'MJ89_C_D1F_LOBBY_ONE_STACKED_TWO_SOCKET_FRAME_BELOW_A_B_PHOTO_RELATIVE_WORK_TEST_HOST_HOLD__R187_VQ__IKK2612'],
  // R189u: sink socket group (moved in R189q, Astra O 13.2) re-cloned 18666 -> 24956.
  18666: [24956, 'R81_OPTIN_world__R165__R170__IKK2612'],
});
const R189U_SOCKET_LIST = Object.freeze(R189G_SOCKET_LIST.map(entry => (entry.node in R189U_SOCKET_MOVES ? Object.freeze({ ...entry, node: R189U_SOCKET_MOVES[entry.node][0], name: R189U_SOCKET_MOVES[entry.node][1] }) : entry)));
// R189v: same moves as R189u; island service socket 25083 edited in R189v (name suffix).
const R189V_SOCKET_MOVES = Object.freeze({
  23462: [24758, 'R19_D2F_LEFT_87x87_ONE_DOUBLE_RIGHT_158x87_TWO_DOUBLES_EXXACT_WORK_TEST__R178__R187_VQ'],
  23661: [24763, 'C80_620R15_2F-PR-PEILIKAAPPI_SOCKET_RIGHT_HALF_INSIDE_WC_MIRROR_CABINET_WORK_TEST__R187_VQ__PN2612__IKK2612'],
  23497: [25026, 'R188U_T33_NORMAL_VIEW_SOCKET_FROM_14284_R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST__R188u__IKK2612'],
  23535: [25062, 'R39_RK9_2_PH_KTR_PISTORASIA_WORK_TEST'],
  23684: [25083, 'R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST__IKK2612'],
  19024: [24574, 'MJ89_C_D1F_LOBBY_ONE_STACKED_TWO_SOCKET_FRAME_BELOW_A_B_PHOTO_RELATIVE_WORK_TEST_HOST_HOLD__R187_VQ__IKK2612'],
  // R189u: sink socket group (moved in R189q, Astra O 13.2) re-cloned 18666 -> 24956.
  18666: [24956, 'R81_OPTIN_world__R165__R170__IKK2612'],
});
const R189V_SOCKET_LIST = Object.freeze(R189G_SOCKET_LIST.map(entry => (entry.node in R189V_SOCKET_MOVES ? Object.freeze({ ...entry, node: R189V_SOCKET_MOVES[entry.node][0], name: R189V_SOCKET_MOVES[entry.node][1] }) : entry)));
// R189w: same moves as R189v, ids >= 25008 shifted +1 (D/C boarding COW).
const R189W_SOCKET_MOVES = Object.freeze({
  23462: [24758, 'R19_D2F_LEFT_87x87_ONE_DOUBLE_RIGHT_158x87_TWO_DOUBLES_EXXACT_WORK_TEST__R178__R187_VQ'],
  23661: [24763, 'C80_620R15_2F-PR-PEILIKAAPPI_SOCKET_RIGHT_HALF_INSIDE_WC_MIRROR_CABINET_WORK_TEST__R187_VQ__PN2612__IKK2612'],
  23497: [25027, 'R188U_T33_NORMAL_VIEW_SOCKET_FROM_14284_R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST__R188u__IKK2612'],
  23535: [25063, 'R39_RK9_2_PH_KTR_PISTORASIA_WORK_TEST'],
  23684: [25084, 'R39_RK13_1_KEITTIO_SAAREKE_ETELA_PISTORASIA_WORK_TEST__IKK2612'],
  19024: [24574, 'MJ89_C_D1F_LOBBY_ONE_STACKED_TWO_SOCKET_FRAME_BELOW_A_B_PHOTO_RELATIVE_WORK_TEST_HOST_HOLD__R187_VQ__IKK2612'],
  // R189u: sink socket group (moved in R189q, Astra O 13.2) re-cloned 18666 -> 24956.
  18666: [24956, 'R81_OPTIN_world__R165__R170__IKK2612'],
});
const R189W_SOCKET_LIST = Object.freeze(R189G_SOCKET_LIST.map(entry => (entry.node in R189W_SOCKET_MOVES ? Object.freeze({ ...entry, node: R189W_SOCKET_MOVES[entry.node][0], name: R189W_SOCKET_MOVES[entry.node][1] }) : entry)));
// R190a (Claude 30.12.2026, Astra D-Y-3012-KUVAT16 2/3): R189w sockets; the storage socket root 22703 moved X +4 and is
// re-cloned as 25789 (late tier, after every R189z id).
const R190A_SOCKET_LIST = Object.freeze(R189W_SOCKET_LIST.map(e => e.node === 22703
  ? Object.freeze({node: 25789, name: 'MJ72_OWNER2026_STORAGE_SOCKET_TWO_CLOSED_COVERS_UPPER_DOOR_WALL_COW_ROOT_WORK_TEST_HOST_HOLD__R188u__IKK2612'})
  : e));
// The protected scene still has 11560/11574. The mounted R190g views use these two copies.
const R190G_SOCKET_LIST = Object.freeze(R190A_SOCKET_LIST.map(e =>
  e.node === 11560 ? Object.freeze({node: 25895, name: 'D_1F_EXTERIOR_DOUBLE_OUTLET_COMMON_WEATHER_FLAP_OWNER_APPROVED_ROOT_WORK_TEST_HOST_HOLD__R190g'}) :
  e.node === 11574 ? Object.freeze({node: 25909, name: 'D_2F_EXTERIOR_DOUBLE_OUTLET_COMMON_WEATHER_FLAP_OWNER_APPROVED_ROOT_WORK_TEST_HOST_HOLD__R190g'}) : e));
const socketListFor = sha => sha === C80_R190G_SOURCE.glbSha256 || sha === C80_R190H_SOURCE.glbSha256 || sha === C80_R190I_SOURCE.glbSha256 || sha === C80_R190J_SOURCE.glbSha256 ? R190G_SOCKET_LIST
  : sha === C80_R188D_SOURCE.glbSha256 || sha === C80_R188E_SOURCE.glbSha256 || sha === C80_R188F_SOURCE.glbSha256 || sha === C80_R188G_SOURCE.glbSha256 || sha === C80_R188H_SOURCE.glbSha256 || sha === C80_R188I_SOURCE.glbSha256 ? R188D_SOCKET_LIST : sha === C80_R188P_SOURCE.glbSha256 || sha === C80_R188R_SOURCE.glbSha256 ? R188P_SOCKET_LIST : sha === C80_R188T_SOURCE.glbSha256 ? R188T_SOCKET_LIST : sha === C80_R188U_SOURCE.glbSha256 ? R188U_SOCKET_LIST : sha === C80_R188V_SOURCE.glbSha256 ? R188V_SOCKET_LIST : sha === C80_R188W_SOURCE.glbSha256 ? R188W_SOCKET_LIST : sha === C80_R188X_SOURCE.glbSha256 ? R188X_SOCKET_LIST : sha === C80_R188Y_SOURCE.glbSha256 ? R188Y_SOCKET_LIST : sha === C80_R188Z_SOURCE.glbSha256 ? R188Z_SOCKET_LIST : sha === C80_R189A_SOURCE.glbSha256 ? R189A_SOCKET_LIST : sha === C80_R189B_SOURCE.glbSha256 ? R189B_SOCKET_LIST : sha === C80_R189C_SOURCE.glbSha256 ? R189C_SOCKET_LIST : sha === C80_R189D_SOURCE.glbSha256 ? R189D_SOCKET_LIST : sha === C80_R189E_SOURCE.glbSha256 ? R189E_SOCKET_LIST : sha === C80_R189F_SOURCE.glbSha256 ? R189F_SOCKET_LIST : sha === C80_R189G_SOURCE.glbSha256 ? R189G_SOCKET_LIST : sha === C80_R189H_SOURCE.glbSha256 ? R189H_SOCKET_LIST : sha === C80_R189I_SOURCE.glbSha256 ? R189I_SOCKET_LIST : sha === C80_R189J_SOURCE.glbSha256 ? R189J_SOCKET_LIST : sha === C80_R189K_SOURCE.glbSha256 ? R189K_SOCKET_LIST : sha === C80_R189L_SOURCE.glbSha256 ? R189L_SOCKET_LIST : sha === C80_R189M_SOURCE.glbSha256 ? R189M_SOCKET_LIST : sha === C80_R189N_SOURCE.glbSha256 ? R189N_SOCKET_LIST : sha === C80_R189O_SOURCE.glbSha256 ? R189O_SOCKET_LIST : sha === C80_R189P_SOURCE.glbSha256 ? R189P_SOCKET_LIST : sha === C80_R189Q_SOURCE.glbSha256 ? R189Q_SOCKET_LIST : sha === C80_R189R_SOURCE.glbSha256 ? R189R_SOCKET_LIST : sha === C80_R189S_SOURCE.glbSha256 ? R189S_SOCKET_LIST : sha === C80_R189T_SOURCE.glbSha256 ? R189S_SOCKET_LIST : sha === C80_R189U_SOURCE.glbSha256 ? R189U_SOCKET_LIST : sha === C80_R189V_SOURCE.glbSha256 ? R189V_SOCKET_LIST : sha === C80_R189W_SOURCE.glbSha256 ? R189W_SOCKET_LIST : sha === C80_R189X_SOURCE.glbSha256 ? R189W_SOCKET_LIST : sha === C80_R189Y_SOURCE.glbSha256 ? R189W_SOCKET_LIST : sha === C80_R189Z_SOURCE.glbSha256 ? R189W_SOCKET_LIST : sha === C80_R190A_SOURCE.glbSha256 ? R190A_SOCKET_LIST : sha === C80_R190B_SOURCE.glbSha256 ? R190A_SOCKET_LIST : sha === C80_R190C_SOURCE.glbSha256 ? R190A_SOCKET_LIST : sha === C80_R190D_SOURCE.glbSha256 ? R190A_SOCKET_LIST : sha === C80_R190E_SOURCE.glbSha256 ? R190A_SOCKET_LIST : sha === C80_R190F_SOURCE.glbSha256 ? R190A_SOCKET_LIST : sha === C80_R187_SOURCE.glbSha256 ? R187_SOCKET_LIST : ( sha === C80_R165_SOURCE.glbSha256 || sha === C80_R167_SOURCE.glbSha256 || sha === C80_R169_SOURCE.glbSha256 ? [...C80_R36_SOCKET_ROOTS, ...C80_R39_SOCKET_NODES, R165_SINK_SOCKET] : sha === C80_R170_SOURCE.glbSha256 || sha === C80_R171_SOURCE.glbSha256 || sha === C80_R172_SOURCE.glbSha256 || sha === C80_R173_SOURCE.glbSha256 || sha === C80_R174_SOURCE.glbSha256 || sha === C80_R175_SOURCE.glbSha256 || sha === C80_R176_SOURCE.glbSha256 || sha === C80_R177_SOURCE.glbSha256 ? [...C80_R36_SOCKET_ROOTS, ...C80_R39_SOCKET_NODES, R170_SINK_SOCKET] : sha === C80_R178_SOURCE.glbSha256 ? [...C80_R36_SOCKET_ROOTS, ...C80_R39_SOCKET_NODES.filter(({ node }) => node !== 12394), R178_BACKSPLASH_SOCKETS, R170_SINK_SOCKET] : sha === C80_R179_SOURCE.glbSha256 || sha === C80_R180_SOURCE.glbSha256 || sha === C80_R181_SOURCE.glbSha256 || sha === C80_R182_SOURCE.glbSha256 || sha === C80_R183_SOURCE.glbSha256 || sha === C80_R184_SOURCE.glbSha256 || sha === C80_R185_SOURCE.glbSha256 || sha === C80_R186_SOURCE.glbSha256 ? [...C80_R36_SOCKET_ROOTS.map(e => (sha === C80_R185_SOURCE.glbSha256 || sha === C80_R186_SOURCE.glbSha256 ? R185_PHOTO_SOCKETS : R179_MJ79_SOCKETS)[e.node] ?? (sha === C80_R181_SOURCE.glbSha256 || sha === C80_R182_SOURCE.glbSha256 || sha === C80_R183_SOURCE.glbSha256 || sha === C80_R184_SOURCE.glbSha256 || sha === C80_R185_SOURCE.glbSha256 || sha === C80_R186_SOURCE.glbSha256 ? R181_CEILING_SOCKETS[e.node] : undefined) ?? e), ...C80_R39_SOCKET_NODES.filter(({ node }) => node !== 12394), R178_BACKSPLASH_SOCKETS, R170_SINK_SOCKET] : (sha === C80_R101_SOURCE.glbSha256 || sha === C80_R102_SOURCE.glbSha256 || sha === C80_R103_SOURCE.glbSha256 || sha === C80_R104_SOURCE.glbSha256 || sha === C80_R105_SOURCE.glbSha256 || sha === C80_R106_SOURCE.glbSha256 || sha === C80_R107_SOURCE.glbSha256 || sha === C80_R108_SOURCE.glbSha256 || sha === C80_R109_SOURCE.glbSha256 || sha === C80_R110_SOURCE.glbSha256 || sha === C80_R111_SOURCE.glbSha256 || sha === C80_R112_SOURCE.glbSha256 || sha === C80_R113_SOURCE.glbSha256 || sha === C80_R113L_SOURCE.glbSha256 || sha === C80_R114_SOURCE.glbSha256 || sha === C80_R115_SOURCE.glbSha256 || sha === C80_R116_SOURCE.glbSha256 || sha === C80_R117_SOURCE.glbSha256 || sha === C80_R118_SOURCE.glbSha256 || sha === C80_R119_SOURCE.glbSha256 || sha === C80_R120_SOURCE.glbSha256 || sha === C80_R120L_SOURCE.glbSha256 || sha === C80_R121_SOURCE.glbSha256 || sha === C80_R161_SOURCE.glbSha256 || sha === C80_R162_SOURCE.glbSha256 || sha === C80_R163_SOURCE.glbSha256 || sha === C80_R164_SOURCE.glbSha256
  ? [...C80_R36_SOCKET_ROOTS, ...C80_R39_SOCKET_NODES, R101_SINK_SOCKET]
  : sha === C80_R36_SOURCE.glbSha256 ? C80_R36_SOCKET_ROOTS
  : sha === C80_R38_SOURCE.glbSha256 ? [...C80_R36_SOCKET_ROOTS, ...C80_R38_NEW_SOCKET_NODES]
  : sha === C80_R39_SOURCE.glbSha256 || sha === C80_R40_SOURCE.glbSha256 || sha === C80_R43_SOURCE.glbSha256 || sha === C80_R44_SOURCE.glbSha256 || sha === C80_R45_SOURCE.glbSha256 || sha === C80_R47_SOURCE.glbSha256 || sha === C80_R48_SOURCE.glbSha256 || sha === C80_R49_SOURCE.glbSha256 || sha === C80_R50_SOURCE.glbSha256 || sha === C80_R52_SOURCE.glbSha256 || sha === C80_R55_SOURCE.glbSha256 || sha === C80_R56_SOURCE.glbSha256 || sha === C80_R57_SOURCE.glbSha256 || sha === C80_R58_SOURCE.glbSha256 || sha === C80_R58_H17_H18_SOURCE.glbSha256 || sha === C80_R60_SOURCE.glbSha256 || sha === C80_R61_SOURCE.glbSha256 ? [...C80_R36_SOCKET_ROOTS, ...C80_R39_SOCKET_NODES] : null));

/**
 * Mounted socket root objects of the receipt-verified R36/R38 scene (roots absent from a floor view
 * are skipped), or null. Any listed root whose source name differs fails the whole set closed.
 */
export function resolveC80R36SocketRoots(gltf, scene, sceneIndex, loadedSha, expectedSha) {
  const json = gltf?.parser?.json;
  const associations = gltf?.parser?.associations;
  const list = socketListFor(loadedSha);
  if (!list || expectedSha !== loadedSha) return null;
  if (!r31ViewerLayerSceneReceipt(json, loadedSha, sceneIndex)) return null;
  if (gltf?.scenes?.[sceneIndex] !== scene || typeof associations?.get !== 'function' ||
      typeof scene?.traverse !== 'function') return null;
  const wanted = new Map();
  for (const { node, name } of list) {
    if (json.nodes?.[node]?.name !== name) return null;
    wanted.set(node, name);
  }
  const found = new Set();
  scene.traverse((object) => {
    const index = associations.get(object)?.nodes;
    if (!wanted.has(index) || associations.get(object.parent)?.nodes === index) return;
    if (typeof object.name !== 'string' || !object.name.startsWith(wanted.get(index).slice(0, 40))) return;
    found.add(object);
  });
  return found.size ? found : null;
}

/** SAHKO for an object inside a resolved R36 socket root, otherwise null. */
export function c80R36SocketSystemOf(object, root, socketRoots) {
  if (!socketRoots) return null;
  for (let node = object; node && node !== root; node = node.parent) if (socketRoots.has(node)) return 'SAHKO';
  return null;
}
