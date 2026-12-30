import {C80_620R22_GLB_SHA256,C80_620R22_BACK_MAP,C80_620R22_SCENES,C80_620R22_COW_ALIASES,isC80620R22SourceScene} from './privateModelC80620R22SourceProfile.mjs';
import {C80_437_GLB_SHA256,C80_437_SCENES,isC80437SourceScene,resolveC80437TechnicalNode} from './privateModelC80437SourceProfile.mjs';
import { isM6263Mj72Kiv005Pk1SuccessorSourceScene, SUCCESSOR_R1_SCENES } from './privateModelM6263Mj72Kiv005Pk1SuccessorSourceProfile.mjs';
import { isTate4Mj62Mj63SourceScene, TATE4_MJ6263_SCENES } from './privateModelTate4Mj62Mj63SourceProfile.mjs';
import { sameSourceName } from './privateModelSourceNodeAssociations.mjs';
import { isR31FamilyViewerSha, r31ViewerLayerSceneReceipt, C80_R36_SOURCE } from './privateModelC80R31ReviewRuntime.mjs';
import { C80_614_GLB_SHA256, C80_614_SCENES, isC80614SourceScene } from './privateModelC80614SourceProfile.mjs';
import { C80_620R10_GLB_SHA256, C80_620R10_SCENES, isC80620R10SourceScene } from './privateModelC80620R10SourceProfile.mjs';
import { C80_620R11_GLB_SHA256, C80_620R11_SCENES, isC80620R11SourceScene } from './privateModelC80620R11SourceProfile.mjs';
import { C80_620R12_GLB_SHA256, C80_620R12_SCENES, isC80620R12SourceScene } from './privateModelC80620R12SourceProfile.mjs';
import { C80_620R13_GLB_SHA256, C80_620R13_SCENES, isC80620R13SourceScene } from './privateModelC80620R13SourceProfile.mjs';
import { C80_620R14_GLB_SHA256, C80_620R14_SCENES, isC80620R14SourceScene } from './privateModelC80620R14SourceProfile.mjs';
import { C80_620R15_GLB_SHA256, C80_620R15_SCENES, isC80620R15SourceScene } from './privateModelC80620R15SourceProfile.mjs';
import { C80_620R16_GLB_SHA256, C80_620R16_SCENES, isC80620R16SourceScene } from './privateModelC80620R16SourceProfile.mjs';
import { C80_620R17_GLB_SHA256, C80_620R17_SCENES, isC80620R17SourceScene } from './privateModelC80620R17SourceProfile.mjs';
import { C80_620R18_GLB_SHA256, C80_620R18_SCENES, isC80620R18SourceScene } from './privateModelC80620R18SourceProfile.mjs';
import { C80_620R19_GLB_SHA256, C80_620R19_SCENES, isC80620R19SourceScene } from './privateModelC80620R19SourceProfile.mjs';
import { C80_620R20_GLB_SHA256, C80_620R20_SCENES, isC80620R20SourceScene } from './privateModelC80620R20SourceProfile.mjs';
import { C80_620R21_GLB_SHA256, C80_620R21_SCENES, isC80620R21SourceScene } from './privateModelC80620R21SourceProfile.mjs';

// C80 614 (owner 15.11.2026: "IV-putket eivät näy WC-tilan sisätiloissa vaan
// ovat sisäkaton sisällä"): the 1F P04 sauna exhaust route and the restored
// D1F T-collector run above the KPH suspended ceiling / inside the casing.
// Interior ceilings are a Sisältö layer that is off by default, so these are
// shown only in technical review. The KSO100 wall intake (11731) stays visible.
const C80_614_CONCEALED = Object.freeze([
  ...[
    [11732, 4482, 'P04_D1F_SAUNA_140X40_VERTICAL_IN_PARTITION', 'INTERNAL_SAUNA_WALL_HIST_PLAN_ROUTING_ASSUMPTION'],
    [11733, 4483, 'P04_D1F_SAUNA_140X40_TO_D100_HIDDEN_TRANSITION', 'HIDDEN_ADAPTER_WORK_ASSUMPTION'],
    [11734, 4484, 'P04_D1F_ABOVE_SUSPENDED_CEILING_D100_BRANCH_EASTWEST', 'ABOVE_CEILING_ABOVE_SUSPENDED_CEILING_WORK_ASSUMPTION'],
    [11735, 4485, 'P04_D1F_ABOVE_SUSPENDED_CEILING_D100_BRANCH_SOUTHNORTH', 'ABOVE_CEILING_ABOVE_SUSPENDED_CEILING_WORK_ASSUMPTION'],
    [11736, 4486, 'P04_D1F_IV2_D100_SHORT_CONCEALED_DROP_TO_EXISTING_T', 'CEILING_NECK_TO_K11_IV2_WORK_ASSUMPTION'],
    [11737, 4487, 'P04_D1F_ABOVE_SUSPENDED_CEILING_D100_ELBOW_XY', 'HIDDEN_ELBOW_WORK_ASSUMPTION'],
    [11738, 4488, 'P04_D1F_ABOVE_SUSPENDED_CEILING_D100_ELBOW_YZ', 'HIDDEN_ELBOW_WORK_ASSUMPTION'],
  ].map(([node, mesh, name, part]) => ({ node, mesh, name, path: [11730, node], semantic: [node, ['part'], part], floors: ['1F', 'BOTH'] })),
  { node: 10060, mesh: 3788, name: 'C80_KV17_IV15_OPTIN__D1F_IV2015_3PORT_TCOLLECTOR_XMIRROR_WORK_TEST',
    path: [11728, 10060], semantic: [10060, ['m5System'], 'IV'], floors: ['1F', 'BOTH'] },
]);
// C80 620R10: same concealed routes; the T-collector n10060 is kept under the K14 root 12467.
const C80_620R10_CONCEALED = Object.freeze(C80_614_CONCEALED.map(e => e.node === 10060
  ? Object.freeze({ ...e, path: [12467, 10060] }) : e));
const C80_620R20_CONCEALED = Object.freeze(C80_620R10_CONCEALED.map(e => e.node === 10060
  ? Object.freeze({ ...e, path: [12557, 10060] }) : e));
const C80_620R21_CONCEALED = Object.freeze(C80_620R10_CONCEALED.map(e => e.node === 10060
  ? Object.freeze({ ...e, node: 12854, path: [12951, 12854], semantic: [12854, ['m5System'], 'IV'] }) : e));

// R22: preserve every source-pinned concealed path through its verified COW node aliases.
const r22Cow = n => Number(Object.entries(C80_620R22_BACK_MAP).find(([,old])=>old===n)?.[0]??n);
const C80_620R22_CONCEALED=Object.freeze(C80_620R21_CONCEALED.map(e=>({...e,node:r22Cow(e.node),path:e.path.map(r22Cow),semantic:[r22Cow(e.semantic[0]),...e.semantic.slice(1)]})));

// Filled from the SHA-verified original GLB, never appearance or name search.
// These are display roles only. Hidden routes remain unverified WORK_TEST.
const CONCEALED = [
  {
    "node": 11733,
    "mesh": 4483,
    "name": "P04_D1F_SAUNA_140X40_TO_D100_HIDDEN_TRANSITION",
    "path": [
      11730,
      11733
    ],
    "semantic": [
      11733,
      [
        "part"
      ],
      "HIDDEN_ADAPTER_WORK_ASSUMPTION"
    ],
    "floors": [
      "1F",
      "BOTH"
    ]
  },
  {
    "node": 11737,
    "mesh": 4487,
    "name": "P04_D1F_ABOVE_SUSPENDED_CEILING_D100_ELBOW_XY",
    "path": [
      11730,
      11737
    ],
    "semantic": [
      11737,
      [
        "part"
      ],
      "HIDDEN_ELBOW_WORK_ASSUMPTION"
    ],
    "floors": [
      "1F",
      "BOTH"
    ]
  },
  {
    "node": 11738,
    "mesh": 4488,
    "name": "P04_D1F_ABOVE_SUSPENDED_CEILING_D100_ELBOW_YZ",
    "path": [
      11730,
      11738
    ],
    "semantic": [
      11738,
      [
        "part"
      ],
      "HIDDEN_ELBOW_WORK_ASSUMPTION"
    ],
    "floors": [
      "1F",
      "BOTH"
    ]
  },
  {
    "node": 11829,
    "mesh": 4504,
    "name": "GPT6H_P01_RK3_3PH_2015_LIESI_TO_2026_AEG_HOB_HIDDEN_STRUCTURAL_FEED_ONE_ROUTE_WORK_TEST_HOST_HOLD",
    "path": [
      11829
    ],
    "semantic": [
      11829,
      [
        "noVisibleRoomCable"
      ],
      true
    ],
    "floors": [
      "1F",
      "2F",
      "BOTH"
    ]
  },
  {
    "node": 11905,
    "mesh": 4512,
    "name": "PK1_DN32_CONCEALED_BRANCH_TO_PA2_D4_AFTER_BASIN_TRAP",
    "path": [
      11905
    ],
    "semantic": [
      11905,
      [
        "pk1Function"
      ],
      "concealed_gravity_waste_to_D4"
    ],
    "floors": [
      "1F",
      "BOTH"
    ]
  },
  {
    "node": 11909,
    "mesh": 4515,
    "name": "GPT6H_P01_RK13_2_APK_CONCEALED_UNDERFLOOR_SINGLE_ENVELOPE_OPEN_OPEN_WORK_TEST",
    "path": [
      11908,
      11909
    ],
    "semantic": [
      11908,
      [
        "designNoVisibleRoomCable"
      ],
      true
    ],
    "floors": [
      "1F",
      "2F",
      "BOTH"
    ]
  },
  {
    "node": 11911,
    "mesh": 4516,
    "name": "GPT6H_P01_RK13_3_UUNI_SINGLE_HIDDEN_2F_FLOOR_FEED_OPEN_OPEN_NONPHYSICAL_WORK_TEST",
    "path": [
      11912,
      11911
    ],
    "semantic": [
      11911,
      [
        "confidence",
        "concealedRoute"
      ],
      "WORK_ASSUMPTION"
    ],
    "floors": [
      "1F",
      "2F",
      "BOTH"
    ]
  }
];

// R31/R32H family (R31 ... R35): the two 2015 circuit-group guides are schematic association
// lines, not cables (source extras say so). Owner 29.11.2026 00.30: they cut across the 2F
// rooms in the normal view; show them only in technical review. Exact node/mesh/name/parent
// and the source role field; a guide absent from the authenticated view is simply skipped.
export const R31_FAMILY_SCHEMATIC_GUIDES = Object.freeze([
  { node: 13498, mesh: 5166, name: 'K8_R31_D2F_RK14_2_VIINIKAAPPI_2015_SCHEMATIC_VISUAL_ONLY_NOT_PHYSICAL_CABLE',
    path: [13499, 13498], semantic: [13498, ['visualGeometryRole'], 'SCHEMATIC_ASSOCIATION_DIAGRAM_NON_PHYSICAL'], floors: ['2F', 'BOTH'] },
  { node: 13506, mesh: 5168, name: 'K8_RK14_1_2F_LIVING_2015_GROUP_VISUAL_WORK_ASSUMPTION_NOT_CABLE_2026__REBASED_SCENE768',
    path: [13506], semantic: [13506, ['ylisTechRole'], 'HISTORICAL_SCHEMATIC_REVIEW_GUIDE'], floors: ['2F', 'BOTH'] },
].map(e => Object.freeze({ ...e, path: Object.freeze(e.path), semantic: Object.freeze(e.semantic), floors: Object.freeze(e.floors) })));

// R36 (owner decision 29.11.2026 00.43): the D electrical network (best-estimate routes inside the
// structures) is shown in technical review only. Group roots: the whole subtree follows the root.
export const R36_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 14224, name: 'R36_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WORK_TEST', floors: ['BOTH'] },
  { node: 14225, name: 'R36_D_SAHKOVERKKO_2F_VALIPOHJA_YLAPOHJA_WORK_TEST', floors: ['2F', 'BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.node, ['ylisElectricalNetwork'], 'R36_BEST_ESTIMATE_ROUTES']), floors: Object.freeze(e.floors) })));
// R38: the rebuilt network (1F = välipohja trunk + 1F devices, 2F = 2F device legs + riser + yläpohja).
export const R38_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 14281, name: 'R38_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WORK_TEST', floors: ['BOTH'] },
  { node: 14282, name: 'R38_D_SAHKOVERKKO_2F_LAITTEET_YLAPOHJA_WORK_TEST', floors: ['2F', 'BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.node, ['ylisElectricalNetwork'], 'R38_BEST_ESTIMATE_ROUTES']), floors: Object.freeze(e.floors) })));
// R39: same structure as R38 with new roots (owner review 29.11.2026 15.11/15.14).
export const R39_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 14337, name: 'R39_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WORK_TEST', floors: ['BOTH'] },
  { node: 14338, name: 'R39_D_SAHKOVERKKO_2F_LAITTEET_YLAPOHJA_WORK_TEST', floors: ['2F', 'BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.node, ['ylisElectricalNetwork'], 'R39_BEST_ESTIMATE_ROUTES']), floors: Object.freeze(e.floors) })));

// R41/R43: the T2 circuit-group correction replaces the R39 network roots (14348/14349), without
// upgrading installation evidence (HOST_HOLD).
export const R41_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 14348, name: 'R39T2_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WORK_TEST', floors: ['BOTH'] },
  { node: 14349, name: 'R39T2_D_SAHKOVERKKO_2F_LAITTEET_YLAPOHJA_WORK_TEST', floors: ['2F', 'BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.node, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']), floors: Object.freeze(e.floors) })));
// R60 (SOL, HIGH-QA-R59 2.12.2026): COW copies of the T2 roots with the D1F centre feeds boxed and the
// 2F duplicate segments removed; same names and semantic role.
export const R60_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 15240, name: 'R39T2_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WORK_TEST', floors: ['BOTH'] },
  { node: 15245, name: 'R39T2_D_SAHKOVERKKO_2F_LAITTEET_YLAPOHJA_WORK_TEST', floors: ['2F', 'BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.node, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']), floors: Object.freeze(e.floors) })));

// R61 replaces only the 2F network root. The R60 1F entry still applies.
const R61_2F_ELECTRICAL_NETWORK_ROOT = Object.freeze({
  node: 15256, name: 'R39T2_D_SAHKOVERKKO_2F_LAITTEET_YLAPOHJA_WORK_TEST',
  group: true, path: Object.freeze([15256]), floors: Object.freeze(['2F', 'BOTH']),
  semantic: Object.freeze([15256, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']),
});

// R161 (Claude 12.12.2026): ChatGPT R152 copied the T2 network roots 15240/15256 to 16539/16540 (same role, R161
// adds their m5System metadata). HOST_HOLD unchanged.
export const R161_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 16539, origin: 15240, name: 'R152_parent_15240_R39T2_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WO', floors: ['BOTH'] },
  { node: 16540, origin: 15256, name: 'R152_parent_15256_R39T2_D_SAHKOVERKKO_2F_LAITTEET_YLAPOHJA_W', floors: ['2F', 'BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  // The copies carry ChatGPT provenance extras only; the semantic proof stays on the unchanged source node.
  semantic: Object.freeze([e.origin, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']), floors: Object.freeze(e.floors) })));
// R167 (Claude 13.12.2026): ChatGPT R166 copied the 2F network root 16540 to 17866 (its cable child 14291 moved to
// 17865). Same role; the root is only present in R167 scenes. HOST_HOLD unchanged.
export const R167_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 17866, origin: 15256, name: 'R166_group_16540', floors: ['2F', 'BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.origin, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']), floors: Object.freeze(e.floors) })));
// R178 (Claude 14.12.2026): the 2F network root 17866 copied as 18893 because its 13.1 cable 14336 now ends at the moved
// kitchen left socket (photo 1.11.2026). Same role; the root is only present in R178 scenes. HOST_HOLD unchanged.
export const R178_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 18893, origin: 15256, name: 'R166_group_16540__R178', floors: ['2F', 'BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.origin, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']), floors: Object.freeze(e.floors) })));
// R181 (Claude 14.12.2026): the 2F network root 18893 copied as 18966 because its 14.1 cable 15241 and 4.3 cable 16526 now drop to the
// moved living room LEDs/ceiling outlets (photo 26.4.2025) and R180 kitchen spots. Same role; the root is only present in R181 scenes. HOST_HOLD unchanged.
export const R181_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 18966, origin: 15256, name: 'R166_group_16540__R178__R181', floors: ['2F', 'BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.origin, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']), floors: Object.freeze(e.floors) })));
// R188d (Claude 19.12.2026): the 2F network root 18966 copied as 19191 (a descendant cable edit of the R188 chain). Same
// role; the root is only present in R188d scenes. HOST_HOLD unchanged.
export const R188D_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 19191, origin: 15256, name: 'R166_group_16540__R178__R181__R188d', floors: ['2F', 'BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.origin, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']), floors: Object.freeze(e.floors) })));
// R188p (Claude 21.12.2026): the 1F network root 16539 copied as 20412 (R39 cable edits of the R188n/R188p entrance
// north-wall shift). Same role; R188r and R188t retain this exact R188p root in BOTH scenes. HOST_HOLD unchanged.
export const R188P_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 20412, origin: 15240, name: 'R152_parent_15240_R39T2_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WO__R188n__R188p', floors: ['BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.origin, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']), floors: Object.freeze(e.floors) })));

// R189g (Claude 27.12.2026): D-PERUSNAKYMA-2612 re-cloned the 2F network root 19191 as 23685 (2F WC sockets/pipes moved) and
// D-TATE-SOVITUS-2612 re-cloned the 1F network root 20412 as 23536 (33-group cables into the central casing). Same roles; only
// present in R189g scenes. HOST_HOLD unchanged.
export const R189G_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 23685, origin: 15256, name: 'R166_group_16540__R178__R181__R188d__PN2612', floors: ['2F', 'BOTH'] },
  { node: 23536, origin: 15240, name: 'R152_parent_15240_R39T2_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WO__R188n__R188p__TATE2612', floors: ['BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.origin, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']), floors: Object.freeze(e.floors) })));

// R189k (Claude 27.12.2026, Astra D-Y-2712-H 4): 1F last bends fitted to the riser X 3579, 11.2 balcony end into its case,
// 14.1 end moved to SW02 -> both network roots re-cloned (23536 -> 24596, 23685 -> 24617). Same roles. HOST_HOLD unchanged.
export const R189K_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 24617, origin: 15256, name: 'R166_group_16540__R178__R181__R188d__PN2612__IKK2612', floors: ['2F', 'BOTH'] },
  { node: 24596, origin: 15240, name: 'R152_parent_15240_R39T2_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WO__R188n__R188p__TATE2612__IKK2612', floors: ['BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.origin, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']), floors: Object.freeze(e.floors) })));

// R189l: same roots re-cloned (23536 -> 24597, 23685 -> 24618).
export const R189L_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 24618, origin: 15256, name: 'R166_group_16540__R178__R181__R188d__PN2612__IKK2612', floors: ['2F', 'BOTH'] },
  { node: 24597, origin: 15240, name: 'R152_parent_15240_R39T2_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WO__R188n__R188p__TATE2612__IKK2612', floors: ['BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.origin, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']), floors: Object.freeze(e.floors) })));

// R189m: same roots re-cloned (24597 -> 24599, 24618 -> 24620).
export const R189M_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 24620, origin: 15256, name: 'R166_group_16540__R178__R181__R188d__PN2612__IKK2612', floors: ['2F', 'BOTH'] },
  { node: 24599, origin: 15240, name: 'R152_parent_15240_R39T2_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WO__R188n__R188p__TATE2612__IKK2612', floors: ['BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.origin, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']), floors: Object.freeze(e.floors) })));

// R189n: same roots re-cloned (24599 -> 24632, 24620 -> 24653).
export const R189N_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 24653, origin: 15256, name: 'R166_group_16540__R178__R181__R188d__PN2612__IKK2612', floors: ['2F', 'BOTH'] },
  { node: 24632, origin: 15240, name: 'R152_parent_15240_R39T2_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WO__R188n__R188p__TATE2612__IKK2612', floors: ['BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.origin, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']), floors: Object.freeze(e.floors) })));

// R189o: same roots re-cloned (24632 -> 24775, 24653 -> 24796).
export const R189O_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 24796, origin: 15256, name: 'R166_group_16540__R178__R181__R188d__PN2612__IKK2612', floors: ['2F', 'BOTH'] },
  { node: 24775, origin: 15240, name: 'R152_parent_15240_R39T2_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WO__R188n__R188p__TATE2612__IKK2612', floors: ['BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.origin, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']), floors: Object.freeze(e.floors) })));

// R189p: same roots re-cloned again (24775 -> 24779, 24796 -> 24800).
export const R189P_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 24800, origin: 15256, name: 'R166_group_16540__R178__R181__R188d__PN2612__IKK2612', floors: ['2F', 'BOTH'] },
  { node: 24779, origin: 15240, name: 'R152_parent_15240_R39T2_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WO__R188n__R188p__TATE2612__IKK2612', floors: ['BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.origin, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']), floors: Object.freeze(e.floors) })));

// R189q: same roots re-cloned again (24779 -> 25000, 24800 -> 25021).
export const R189Q_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 25021, origin: 15256, name: 'R166_group_16540__R178__R181__R188d__PN2612__IKK2612', floors: ['2F', 'BOTH'] },
  { node: 25000, origin: 15240, name: 'R152_parent_15240_R39T2_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WO__R188n__R188p__TATE2612__IKK2612', floors: ['BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.origin, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']), floors: Object.freeze(e.floors) })));

// R189r: same roots re-cloned again (25000 -> 25003, 25021 -> 25024).
export const R189R_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 25024, origin: 15256, name: 'R166_group_16540__R178__R181__R188d__PN2612__IKK2612', floors: ['2F', 'BOTH'] },
  { node: 25003, origin: 15240, name: 'R152_parent_15240_R39T2_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WO__R188n__R188p__TATE2612__IKK2612', floors: ['BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.origin, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']), floors: Object.freeze(e.floors) })));

// R189s: same roots re-cloned again (25003 -> 25018, 25024 -> 25039).
export const R189S_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 25039, origin: 15256, name: 'R166_group_16540__R178__R181__R188d__PN2612__IKK2612', floors: ['2F', 'BOTH'] },
  { node: 25018, origin: 15240, name: 'R152_parent_15240_R39T2_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WO__R188n__R188p__TATE2612__IKK2612', floors: ['BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.origin, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']), floors: Object.freeze(e.floors) })));

// R189t: same network roots and ids as R189s (R189S_ELECTRICAL_NETWORK_ROOTS covers both).

// R189u: same roots re-cloned (25039 -> 25084, 25018 -> 25063).
export const R189U_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 25084, origin: 15256, name: 'R166_group_16540__R178__R181__R188d__PN2612__IKK2612', floors: ['2F', 'BOTH'] },
  { node: 25063, origin: 15240, name: 'R152_parent_15240_R39T2_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WO__R188n__R188p__TATE2612__IKK2612', floors: ['BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.origin, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']), floors: Object.freeze(e.floors) })));

// R189v: same network roots and ids as R189u (R189U_ELECTRICAL_NETWORK_ROOTS covers both).

// R189w: network roots re-numbered (+1, D/C boarding COW): 25084 -> 25085, 25063 -> 25064.
export const R189W_ELECTRICAL_NETWORK_ROOTS = Object.freeze([
  { node: 25085, origin: 15256, name: 'R166_group_16540__R178__R181__R188d__PN2612__IKK2612', floors: ['2F', 'BOTH'] },
  { node: 25064, origin: 15240, name: 'R152_parent_15240_R39T2_D_SAHKOVERKKO_1F_KESKUS_VALIPOHJA_WO__R188n__R188p__TATE2612__IKK2612', floors: ['BOTH'] },
].map(e => Object.freeze({ ...e, group: true, path: Object.freeze([e.node]),
  semantic: Object.freeze([e.origin, ['ylisElectricalNetwork'], 'R39T2_SWITCH_GROUP_BEST_ESTIMATE']), floors: Object.freeze(e.floors) })));

// R189x: same network roots and ids as R189w (R189W_ELECTRICAL_NETWORK_ROOTS covers both).

// R189y: same network roots and ids as R189w/R189x (R189W_ELECTRICAL_NETWORK_ROOTS covers all three).

// R189z: same network roots and ids as R189w-R189y (R189W_ELECTRICAL_NETWORK_ROOTS covers them).

// R190a: R189z-pohja (samat solmut, 12 uutta solmua loppuun LATE-tasolla) + Astra D-Y-3012-KUVAT16 2/3; Claude 30.12.2026. WORK_TEST/HOST_HOLD.

// R190b: R190a-pohja (samat solmut, 74 uutta solmua loppuun LATE-tasolla 3) + Astra D-Y-3012-KUVAT16 3/3 ja R190A-korjaukset; Claude 30.12.2026. WORK_TEST/HOST_HOLD.

// R190c: R190b-pohja (samat solmut ja juuret) + H4-saranoiden kiinteat osat n24382 -> n24700 katselimen oviasentoja varten; Claude 30.12.2026. WORK_TEST/HOST_HOLD.

// R190d: R190c-pohja (samat solmut ja juuret) + Astra ASENNOT koesovitukset (varasto, sauna, terassi, parveke, paaoven tapit); Claude 30.12.2026. WORK_TEST/HOST_HOLD.

// R190e: R190d-pohja (samat solmut ja juuret) + Astra AVOIMET 01 (C/B/A-kopioiden asuntotunnukset) ja 03 (terassin ylapuite, parvekkeen verhousreuna); Claude 30.12.2026. WORK_TEST/HOST_HOLD.

// R190f: R190e-pohja (samat solmut, LATE-kopiot 25868-25871 Savon uraukselle ja yla-WC:n kahvoille) + omistajan ovilehtimitat ja Astra D-Y-3112-R190F 03/04/08/09, tiskiallas; Claude 31.12.2026. WORK_TEST/HOST_HOLD.

// R36 (owner 29.11.2026 01.12): the D network replaces the 2015 group diagrams, so the floating
// schematic/logical lines are not shown in technical review either ("ei työoletuksia katkoviivalla").
// The two guides above plus the RK14.3 hood diagram stay in the GLB (append-only) but are always hidden.
export const R36_RETIRED_2015_DIAGRAM_NODES = Object.freeze([13498, 13506, 13500]);
export const R36_RK14_3_LOGICAL_DIAGRAM = Object.freeze({
  node: 13500, mesh: 5167, name: 'D2F_RK14_3_2015_LIESITUULETIN_TO_SAVO_LOGICAL_DIAGRAM_WORK_TEST_HOST_HOLD',
  path: Object.freeze([13500]), semantic: Object.freeze([13500, ['sourceRole'], 'HISTORICAL_2015_GROUP_TO_EXISTING_2026_HOOD_VISUAL']),
  floors: Object.freeze(['2F', 'BOTH']), retired: true,
});

/** Resolve only the declared concealed route nodes in the active exact source. */
export function resolveConcealedTechnicalObjects(gltf, scene, sceneIndex, loadedSha, expectedSha) {
  const json = gltf?.parser?.json;
  const associations = gltf?.parser?.associations;
  if (isR31FamilyViewerSha(loadedSha)) {
    if (loadedSha !== expectedSha || gltf?.scenes?.[sceneIndex] !== scene ||
        typeof scene?.traverse !== 'function' || typeof associations?.get !== 'function') return null;
    const proof = r31ViewerLayerSceneReceipt(json, loadedSha, sceneIndex);
    if (!proof) return null;
    const roots = json.scenes[sceneIndex].nodes;
    const isR36 = loadedSha === C80_R36_SOURCE.glbSha256;
    const guides = isR36
      ? [...R31_FAMILY_SCHEMATIC_GUIDES.map(e => ({ ...e, retired: true })), R36_RK14_3_LOGICAL_DIAGRAM]
      : R31_FAMILY_SCHEMATIC_GUIDES;
    const specs = [...guides, ...R36_ELECTRICAL_NETWORK_ROOTS, ...R38_ELECTRICAL_NETWORK_ROOTS, ...R39_ELECTRICAL_NETWORK_ROOTS, ...R41_ELECTRICAL_NETWORK_ROOTS, ...R60_ELECTRICAL_NETWORK_ROOTS, R61_2F_ELECTRICAL_NETWORK_ROOT, ...R161_ELECTRICAL_NETWORK_ROOTS, ...R167_ELECTRICAL_NETWORK_ROOTS, ...R178_ELECTRICAL_NETWORK_ROOTS, ...R181_ELECTRICAL_NETWORK_ROOTS, ...R188D_ELECTRICAL_NETWORK_ROOTS, ...R188P_ELECTRICAL_NETWORK_ROOTS, ...R189G_ELECTRICAL_NETWORK_ROOTS, ...R189K_ELECTRICAL_NETWORK_ROOTS, ...R189L_ELECTRICAL_NETWORK_ROOTS, ...R189M_ELECTRICAL_NETWORK_ROOTS, ...R189N_ELECTRICAL_NETWORK_ROOTS, ...R189O_ELECTRICAL_NETWORK_ROOTS, ...R189P_ELECTRICAL_NETWORK_ROOTS, ...R189Q_ELECTRICAL_NETWORK_ROOTS, ...R189R_ELECTRICAL_NETWORK_ROOTS, ...R189S_ELECTRICAL_NETWORK_ROOTS, ...R189U_ELECTRICAL_NETWORK_ROOTS, ...R189W_ELECTRICAL_NETWORK_ROOTS]
      // Node ids are per GLB: a later version can reuse an earlier version's root id for another node,
      // so a spec applies only where its own node name is present (R189n reused 24596/24597).
      .filter(e => e.floors.includes(proof.floor) && roots.includes(e.path[0]) && json.nodes[e.node]?.name === e.name);
    return resolveConcealedSpecs(json, associations, scene, sceneIndex, specs, false);
  }
  if (loadedSha !== expectedSha || gltf?.scenes?.[sceneIndex] !== scene ||
      typeof scene?.traverse !== 'function' || typeof associations?.get !== 'function' ||
      (!isC80437SourceScene(json,loadedSha,sceneIndex) &&
       !isM6263Mj72Kiv005Pk1SuccessorSourceScene(json, loadedSha, sceneIndex) &&
       !isTate4Mj62Mj63SourceScene(json, loadedSha, sceneIndex) &&
       !(loadedSha === C80_614_GLB_SHA256 && isC80614SourceScene(json, loadedSha, sceneIndex)) &&
       !(loadedSha === C80_620R10_GLB_SHA256 && isC80620R10SourceScene(json, loadedSha, sceneIndex)) &&
       !(loadedSha === C80_620R11_GLB_SHA256 && isC80620R11SourceScene(json, loadedSha, sceneIndex)) &&
       !(loadedSha === C80_620R12_GLB_SHA256 && isC80620R12SourceScene(json, loadedSha, sceneIndex)) &&
       !(loadedSha === C80_620R13_GLB_SHA256 && isC80620R13SourceScene(json, loadedSha, sceneIndex)) &&
       !(loadedSha === C80_620R14_GLB_SHA256 && isC80620R14SourceScene(json, loadedSha, sceneIndex)) &&
       !(loadedSha === C80_620R15_GLB_SHA256 && isC80620R15SourceScene(json, loadedSha, sceneIndex)) &&
       !(loadedSha === C80_620R16_GLB_SHA256 && isC80620R16SourceScene(json, loadedSha, sceneIndex)) &&
       !(loadedSha === C80_620R17_GLB_SHA256 && isC80620R17SourceScene(json, loadedSha, sceneIndex)) &&
       !(loadedSha === C80_620R18_GLB_SHA256 && isC80620R18SourceScene(json, loadedSha, sceneIndex)) &&
       !(loadedSha === C80_620R19_GLB_SHA256 && isC80620R19SourceScene(json, loadedSha, sceneIndex)) &&
       !(loadedSha === C80_620R20_GLB_SHA256 && isC80620R20SourceScene(json, loadedSha, sceneIndex)) &&
       !(loadedSha === C80_620R21_GLB_SHA256 && isC80620R21SourceScene(json, loadedSha, sceneIndex)) &&
       !(loadedSha === C80_620R22_GLB_SHA256 && isC80620R22SourceScene(json, loadedSha, sceneIndex)))) return null;
  const is614 = loadedSha === C80_614_GLB_SHA256;
  // C80 620R11 keeps the 620R10 concealed routes (root 12467 and its children are unchanged).
  const is620R11 = loadedSha === C80_620R11_GLB_SHA256;
  // C80 620R12 keeps them too (it only touches the store exhaust duct and the outdoor unit).
  const is620R12 = loadedSha === C80_620R12_GLB_SHA256;
  // C80 620R13 keeps them as well (root 12467 is unchanged).
  const is620R13 = loadedSha === C80_620R13_GLB_SHA256;
  // C80 620R14 keeps them as well (root 12467 is unchanged).
  const is620R14 = loadedSha === C80_620R14_GLB_SHA256;
  // C80 620R15 keeps them as well (root 12467 is unchanged).
  const is620R15 = loadedSha === C80_620R15_GLB_SHA256;
  // C80 620R16 keeps them as well (root 12467 is unchanged).
  const is620R16 = loadedSha === C80_620R16_GLB_SHA256;
  // C80 620R17 keeps them as well (root 12467 is unchanged).
  const is620R17 = loadedSha === C80_620R17_GLB_SHA256;
  // C80 620R18 keeps them as well (root 12467 is unchanged).
  const is620R18 = loadedSha === C80_620R18_GLB_SHA256;
  // C80 620R19 keeps them as well (root 12467 is unchanged).
  const is620R19 = loadedSha === C80_620R19_GLB_SHA256;
  // C80 620R20 copies the K14 root 12467 to 12557; the T-collector n10060 stays its child.
  const is620R20 = loadedSha === C80_620R20_GLB_SHA256;
  // C80 620R21 merges the K14 root into 12951 and clones the T-collector n10060 to 12854.
  const is620R22 = loadedSha === C80_620R22_GLB_SHA256;
  const is620R21 = loadedSha === C80_620R21_GLB_SHA256;
  const is620 = is620R22 || is620R21 || is620R20 || is620R19 || is620R18 || is620R17 || is620R16 || is620R15 || is620R14 || is620R13 || is620R12 || is620R11 || loadedSha === C80_620R10_GLB_SHA256;
  const profile = is620R22 ? C80_620R22_SCENES[sceneIndex] : is620R21 ? C80_620R21_SCENES[sceneIndex] : is620R20 ? C80_620R20_SCENES[sceneIndex] : is620R19 ? C80_620R19_SCENES[sceneIndex] : is620R18 ? C80_620R18_SCENES[sceneIndex] : is620R17 ? C80_620R17_SCENES[sceneIndex] : is620R16 ? C80_620R16_SCENES[sceneIndex] : is620R15 ? C80_620R15_SCENES[sceneIndex] : is620R14 ? C80_620R14_SCENES[sceneIndex] : is620R13 ? C80_620R13_SCENES[sceneIndex] : is620R12 ? C80_620R12_SCENES[sceneIndex] : is620R11 ? C80_620R11_SCENES[sceneIndex] : is620 ? C80_620R10_SCENES[sceneIndex] : is614 ? C80_614_SCENES[sceneIndex]
    : C80_437_SCENES[sceneIndex] ?? SUCCESSOR_R1_SCENES[sceneIndex] ?? TATE4_MJ6263_SCENES[sceneIndex];
  const specs=is620R22 ? [...C80_620R22_CONCEALED] : is620R21 ? [...C80_620R21_CONCEALED] : is620R20 ? [...C80_620R20_CONCEALED] : is620 ? [...C80_620R10_CONCEALED] : is614 ? [...C80_614_CONCEALED]
    : loadedSha===C80_437_GLB_SHA256 ? CONCEALED.filter(e=>![11829,11909,11911].includes(e.node)) : CONCEALED;
  if(loadedSha===C80_437_GLB_SHA256 && profile.floor!=='2F'){
    const node=profile.floor==='1F'?12138:12139;
    const exact=resolveC80437TechnicalNode(json,loadedSha,sceneIndex,node);
    if(!exact || exact.paths.length!==1)return null;
    specs.push({node,mesh:exact.mesh,name:exact.name,path:exact.paths[0],semantic:[node,['hiddenRoutingVerified'],false],floors:[profile.floor]});
  }
  return resolveConcealedSpecs(json, associations, scene, sceneIndex,
    specs.filter(spec => spec.floors.includes(profile.floor)), profile.cutaway === true);
}

function resolveConcealedSpecs(json, associations, scene, sceneIndex, specs, diagnosticScene) {
  const objects = [];
  const retired = [];
  for (const spec of specs) {
    const definition = json.nodes[spec.node];
    const [semanticNode, keys, expected] = spec.semantic;
    const semantic = keys.reduce((value, key) => value?.[key], json.nodes[semanticNode]?.extras);
    if (definition?.name !== spec.name || semantic !== expected ||
        (!spec.group && (definition.mesh !== spec.mesh || (definition.children?.length ?? 0) !== 0))) return null;
    const matches = [];
    scene.traverse(object => {
      if (associations.get(object)?.nodes === spec.node &&
          associations.get(object.parent)?.nodes !== spec.node) matches.push(object);
    });
    if (matches.length !== 1) return null;
    const object = matches[0];
    let ancestor = object;
    for (let i = spec.path.length - 1; i >= 0; i--) {
      const id = spec.path[i], source = json.nodes[id];
      const siblings = i === 0 ? json.scenes[sceneIndex].nodes : json.nodes[spec.path[i - 1]]?.children;
      if (!ancestor || associations.get(ancestor)?.nodes !== id ||
          !sameSourceName(ancestor.name, source?.name) ||
          !Array.isArray(siblings) || siblings.filter(value => value === id).length !== 1) return null;
      ancestor = ancestor.parent;
    }
    if (ancestor !== scene) return null;
    (spec.retired ? retired : objects).push(object);
  }
  return { objects, retired, diagnosticScene };
}

/**
 * Apply AFTER Layers and dispose BEFORE its baseline is restored. Inspection
 * restores only the saved local visibility: it never unhides a layer, ancestor
 * or an authored-hidden object. Camera, source geometry and materials are untouched.
 */
/** @param {{ objects: any[], retired?: any[], diagnosticScene?: boolean }} input */
export function createConcealedTechnicalPresentation({ objects, retired = [], diagnosticScene = false }) {
  const saved = new Map(objects.map(object => [object, object.visible]));
  // Retired diagrams: hidden in every mode (also technical review); restored only on dispose.
  const retiredSet = new Set(retired);
  for (const object of retired) saved.set(object, object.visible);
  let disposed = false;
  const apply = inspectionOn => {
    if (disposed) return;
    for (const [object, visible] of saved) {
      object.visible = retiredSet.has(object) ? false : (inspectionOn || diagnosticScene) ? visible : false;
    }
  };
  const dispose = () => {
    if (disposed) return;
    for (const [object, visible] of saved) object.visible = visible;
    saved.clear();
    disposed = true;
  };
  return { apply, dispose, get count() { return saved.size; }, get retiredCount() { return retiredSet.size; } };
}
