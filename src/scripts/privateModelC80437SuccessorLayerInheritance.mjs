import receipt from './privateModelC80437Receipt.json' with {type:'json'};
import { c80437Fingerprint } from './privateModelC80437SourceProfile.mjs';
import {
  C80_SUCC455_SAVO483_GLB_SHA256,
  isC80Succ455Savo483SourceScene,
} from './privateModelC80Succ455Room3Mj83SourceProfile.mjs';
import { isC80Succ455Savo483FirstFloorScene } from './privateModelC80Succ455Savo483FirstFloorGate.mjs';
import {
  C80_WW74_L150_GLB_SHA256, C80_WW74_L150_VIEWER_ROLES,
  isC80Ww74L150SourceScene,
} from './privateModelC80Ww74L150FloorRuntime.mjs';
import {
  C80_495_GLB_SHA256, C80_495_VIEWER_ROLES,
  isC80495SavoSewerSourceScene,
} from './privateModelC80495SavoSewerFloorRuntime.mjs';
import {
  C80_500_GLB_SHA256, C80_500_VIEWER_ROLES,
  isC80500ABCSourceScene,
} from './privateModelC80500WW1974ABCSourceProfile.mjs';
import {
  C80_524_RAIN_GLB_SHA256, C80_524_RAIN_SCENES, isC80524RainSourceScene,
} from './privateModelC80524RainZonesSourceProfile.mjs';
import {
  C80_530_V27_GLB_SHA256, C80_530_V27_SCENES, isC80530V27SourceScene,
} from './privateModelC80530V27SourceProfile.mjs';
import {
  C80_602_GLB_SHA256, C80_602_SCENES, isC80602SourceScene,
} from './privateModelC80602SourceProfile.mjs';
import {
  C80_608C_GLB_SHA256, C80_608C_SCENES, C80_608C_COW_ALIASES, C80_608C_DUCT_ROOT,
  isC80608CSourceScene,
} from './privateModelC80608CSourceProfile.mjs';
import {
  C80_614_GLB_SHA256, C80_614_SCENES, C80_614_COW_ALIASES, C80_614_DUCT_ROOT,
  isC80614SourceScene,
} from './privateModelC80614SourceProfile.mjs';
import {
  C80_620R10_GLB_SHA256, C80_620R10_SCENES, C80_620R10_COW_ALIASES,
  isC80620R10SourceScene,
} from './privateModelC80620R10SourceProfile.mjs';
import {
  C80_620R11_GLB_SHA256, C80_620R11_SCENES, C80_620R11_COW_ALIASES,
  isC80620R11SourceScene,
} from './privateModelC80620R11SourceProfile.mjs';
import {
  C80_620R12_GLB_SHA256, C80_620R12_SCENES, C80_620R12_COW_ALIASES, C80_620R12_K10_VALVE_ROOT,
  isC80620R12SourceScene,
} from './privateModelC80620R12SourceProfile.mjs';
import {
  C80_620R13_GLB_SHA256, C80_620R13_SCENES, C80_620R13_COW_ALIASES,
  isC80620R13SourceScene,
} from './privateModelC80620R13SourceProfile.mjs';
import {
  C80_620R14_GLB_SHA256, C80_620R14_SCENES, C80_620R14_COW_ALIASES,
  isC80620R14SourceScene,
} from './privateModelC80620R14SourceProfile.mjs';
import {
  C80_620R15_GLB_SHA256, C80_620R15_SCENES, C80_620R15_COW_ALIASES,
  isC80620R15SourceScene,
} from './privateModelC80620R15SourceProfile.mjs';
import {
  C80_620R16_GLB_SHA256, C80_620R16_SCENES, C80_620R16_COW_ALIASES,
  isC80620R16SourceScene,
} from './privateModelC80620R16SourceProfile.mjs';
import {
  C80_620R17_GLB_SHA256, C80_620R17_SCENES, C80_620R17_COW_ALIASES,
  isC80620R17SourceScene,
} from './privateModelC80620R17SourceProfile.mjs';
import {
  C80_620R18_GLB_SHA256, C80_620R18_SCENES, C80_620R18_COW_ALIASES,
  isC80620R18SourceScene,
} from './privateModelC80620R18SourceProfile.mjs';
import {
  C80_620R19_GLB_SHA256, C80_620R19_SCENES, C80_620R19_COW_ALIASES,
  isC80620R19SourceScene,
} from './privateModelC80620R19SourceProfile.mjs';
import {
  C80_620R20_GLB_SHA256, C80_620R20_SCENES, C80_620R20_COW_ALIASES,
  isC80620R20SourceScene,
} from './privateModelC80620R20SourceProfile.mjs';
import {
  C80_620R21_GLB_SHA256, C80_620R21_SCENES, C80_620R21_COW_ALIASES,
  isC80620R21SourceScene,
} from './privateModelC80620R21SourceProfile.mjs';
import {C80_620R22_GLB_SHA256,C80_620R22_SCENES,C80_620R22_COW_ALIASES,isC80620R22SourceScene} from './privateModelC80620R22SourceProfile.mjs';
import {C80_R31_9E0B_SOURCE,C80_R31_9E0B_VIEWS,C80_R32H_SOURCE,C80_R32H_VIEWS,C80_R33_SOURCE,C80_R33_VIEWS,C80_R34_SOURCE,C80_R34_VIEWS,C80_R35_SOURCE,C80_R35_VIEWS,C80_R36_SOURCE,C80_R36_VIEWS,C80_R38_SOURCE,C80_R38_VIEWS,C80_R39_SOURCE,C80_R39_VIEWS,C80_R40_SOURCE,C80_R40_VIEWS,C80_R43_SOURCE,C80_R43_VIEWS,r31ViewerLayerSceneReceipt} from './privateModelC80R31ReviewRuntime.mjs';

// Work-test identity only. The outer loader MUST authenticate the entire GLB
// bytes before supplying sha. This never approves a new physical/as-built part.
const V483 = Object.freeze({
  467:{floor:'1F',glazing:'CLOSED',cutaway:false},
  476:{floor:'2F',glazing:'CLOSED',cutaway:false},
  477:{floor:'BOTH',glazing:'CLOSED',cutaway:false},
  478:{floor:'2F',glazing:'ONE_OPEN',cutaway:false},
  479:{floor:'BOTH',glazing:'ONE_OPEN',cutaway:false},
  480:{floor:'2F',glazing:'STACKED',cutaway:false},
  481:{floor:'BOTH',glazing:'STACKED',cutaway:false},
  482:{floor:'BOTH',glazing:'CLOSED',cutaway:true},
});
// glTF scenes 518..523 of C80 524 (floor runtime roles: 1F, 2F, BOTH
// CLOSED/ONE_OPEN/STACKED and the CLOSED cutaway).
const V524 = Object.freeze({
  518:{floor:'1F',glazing:'CLOSED',cutaway:false},
  519:{floor:'2F',glazing:'CLOSED',cutaway:false},
  520:{floor:'BOTH',glazing:'CLOSED',cutaway:false},
  521:{floor:'BOTH',glazing:'ONE_OPEN',cutaway:false},
  522:{floor:'BOTH',glazing:'STACKED',cutaway:false},
  523:{floor:'BOTH',glazing:'CLOSED',cutaway:true},
});
const V530 = Object.freeze({
  524:{floor:'1F',glazing:'CLOSED',cutaway:false},
  525:{floor:'2F',glazing:'CLOSED',cutaway:false},
  526:{floor:'BOTH',glazing:'CLOSED',cutaway:false},
  527:{floor:'BOTH',glazing:'ONE_OPEN',cutaway:false},
  528:{floor:'BOTH',glazing:'STACKED',cutaway:false},
  529:{floor:'BOTH',glazing:'CLOSED',cutaway:true},
});
const V602 = Object.freeze({
  596:{floor:'1F',glazing:'CLOSED',cutaway:false},
  597:{floor:'2F',glazing:'CLOSED',cutaway:false},
  598:{floor:'BOTH',glazing:'CLOSED',cutaway:false},
  599:{floor:'BOTH',glazing:'ONE_OPEN',cutaway:false},
  600:{floor:'BOTH',glazing:'STACKED',cutaway:false},
  601:{floor:'BOTH',glazing:'CLOSED',cutaway:true},
});
const V608C = Object.freeze({
  602:{floor:'1F',glazing:'CLOSED',cutaway:false},
  603:{floor:'2F',glazing:'CLOSED',cutaway:false},
  604:{floor:'BOTH',glazing:'CLOSED',cutaway:false},
  605:{floor:'BOTH',glazing:'ONE_OPEN',cutaway:false},
  606:{floor:'BOTH',glazing:'STACKED',cutaway:false},
  607:{floor:'BOTH',glazing:'CLOSED',cutaway:true},
});
const V614 = Object.freeze({
  608:{floor:'1F',glazing:'CLOSED',cutaway:false},
  609:{floor:'2F',glazing:'CLOSED',cutaway:false},
  610:{floor:'BOTH',glazing:'CLOSED',cutaway:false},
  611:{floor:'BOTH',glazing:'ONE_OPEN',cutaway:false},
  612:{floor:'BOTH',glazing:'STACKED',cutaway:false},
  613:{floor:'BOTH',glazing:'CLOSED',cutaway:true},
});
const V620R10 = Object.freeze({
  614:{floor:'1F',glazing:'CLOSED',cutaway:false},
  615:{floor:'2F',glazing:'CLOSED',cutaway:false},
  616:{floor:'BOTH',glazing:'CLOSED',cutaway:false},
  617:{floor:'BOTH',glazing:'ONE_OPEN',cutaway:false},
  618:{floor:'BOTH',glazing:'STACKED',cutaway:false},
  619:{floor:'BOTH',glazing:'CLOSED',cutaway:true},
});
const V620R11 = Object.freeze({
  620:{floor:'1F',glazing:'CLOSED',cutaway:false},
  621:{floor:'2F',glazing:'CLOSED',cutaway:false},
  622:{floor:'BOTH',glazing:'CLOSED',cutaway:false},
  623:{floor:'BOTH',glazing:'ONE_OPEN',cutaway:false},
  624:{floor:'BOTH',glazing:'STACKED',cutaway:false},
  625:{floor:'BOTH',glazing:'CLOSED',cutaway:true},
});
const V620R12 = Object.freeze({
  626:{floor:'1F',glazing:'CLOSED',cutaway:false},
  627:{floor:'2F',glazing:'CLOSED',cutaway:false},
  628:{floor:'BOTH',glazing:'CLOSED',cutaway:false},
  629:{floor:'BOTH',glazing:'ONE_OPEN',cutaway:false},
  630:{floor:'BOTH',glazing:'STACKED',cutaway:false},
  631:{floor:'BOTH',glazing:'CLOSED',cutaway:true},
});
const V620R13 = Object.freeze({
  632:{floor:'1F',glazing:'CLOSED',cutaway:false},
  633:{floor:'2F',glazing:'CLOSED',cutaway:false},
  634:{floor:'BOTH',glazing:'CLOSED',cutaway:false},
  635:{floor:'BOTH',glazing:'ONE_OPEN',cutaway:false},
  636:{floor:'BOTH',glazing:'STACKED',cutaway:false},
  637:{floor:'BOTH',glazing:'CLOSED',cutaway:true},
});
const V620R14 = Object.freeze({
  638:{floor:'1F',glazing:'CLOSED',cutaway:false},
  639:{floor:'2F',glazing:'CLOSED',cutaway:false},
  640:{floor:'BOTH',glazing:'CLOSED',cutaway:false},
  641:{floor:'BOTH',glazing:'ONE_OPEN',cutaway:false},
  642:{floor:'BOTH',glazing:'STACKED',cutaway:false},
  643:{floor:'BOTH',glazing:'CLOSED',cutaway:true},
});
const V620R15 = Object.freeze({
  644:{floor:'1F',glazing:'CLOSED',cutaway:false},
  645:{floor:'2F',glazing:'CLOSED',cutaway:false},
  646:{floor:'BOTH',glazing:'CLOSED',cutaway:false},
  647:{floor:'BOTH',glazing:'ONE_OPEN',cutaway:false},
  648:{floor:'BOTH',glazing:'STACKED',cutaway:false},
  649:{floor:'BOTH',glazing:'CLOSED',cutaway:true},
});
const V620R16 = Object.freeze({
  650:{floor:'1F',glazing:'CLOSED',cutaway:false},
  651:{floor:'2F',glazing:'CLOSED',cutaway:false},
  652:{floor:'BOTH',glazing:'CLOSED',cutaway:false},
  653:{floor:'BOTH',glazing:'ONE_OPEN',cutaway:false},
  654:{floor:'BOTH',glazing:'STACKED',cutaway:false},
  655:{floor:'BOTH',glazing:'CLOSED',cutaway:true},
});
const V620R17 = Object.freeze({
  656:{floor:'1F',glazing:'CLOSED',cutaway:false},
  657:{floor:'2F',glazing:'CLOSED',cutaway:false},
  658:{floor:'BOTH',glazing:'CLOSED',cutaway:false},
  659:{floor:'BOTH',glazing:'ONE_OPEN',cutaway:false},
  660:{floor:'BOTH',glazing:'STACKED',cutaway:false},
  661:{floor:'BOTH',glazing:'CLOSED',cutaway:true},
});
const V620R18 = Object.freeze({
  662:{floor:'1F',glazing:'CLOSED',cutaway:false},
  663:{floor:'2F',glazing:'CLOSED',cutaway:false},
  664:{floor:'BOTH',glazing:'CLOSED',cutaway:false},
  665:{floor:'BOTH',glazing:'ONE_OPEN',cutaway:false},
  666:{floor:'BOTH',glazing:'STACKED',cutaway:false},
  667:{floor:'BOTH',glazing:'CLOSED',cutaway:true},
});
const V620R19 = Object.freeze({
  668:{floor:'1F',glazing:'CLOSED',cutaway:false},
  669:{floor:'2F',glazing:'CLOSED',cutaway:false},
  670:{floor:'BOTH',glazing:'CLOSED',cutaway:false},
  671:{floor:'BOTH',glazing:'ONE_OPEN',cutaway:false},
  672:{floor:'BOTH',glazing:'STACKED',cutaway:false},
  673:{floor:'BOTH',glazing:'CLOSED',cutaway:true},
});
const V620R20 = Object.freeze({
  674:{floor:'1F',glazing:'CLOSED',cutaway:false},
  675:{floor:'2F',glazing:'CLOSED',cutaway:false},
  676:{floor:'BOTH',glazing:'CLOSED',cutaway:false},
  677:{floor:'BOTH',glazing:'ONE_OPEN',cutaway:false},
  678:{floor:'BOTH',glazing:'STACKED',cutaway:false},
  679:{floor:'BOTH',glazing:'CLOSED',cutaway:true},
});
const V620R21 = Object.freeze({
  680:{floor:'1F',glazing:'CLOSED',cutaway:false},
  681:{floor:'2F',glazing:'CLOSED',cutaway:false},
  682:{floor:'BOTH',glazing:'CLOSED',cutaway:false},
  683:{floor:'BOTH',glazing:'ONE_OPEN',cutaway:false},
  684:{floor:'BOTH',glazing:'STACKED',cutaway:false},
  685:{floor:'BOTH',glazing:'CLOSED',cutaway:true},
});
const V620R22 = Object.freeze({
  686:{floor:'1F',glazing:'CLOSED',cutaway:false},
  687:{floor:'2F',glazing:'CLOSED',cutaway:false},
  688:{floor:'BOTH',glazing:'CLOSED',cutaway:false},
  689:{floor:'BOTH',glazing:'ONE_OPEN',cutaway:false},
  690:{floor:'BOTH',glazing:'STACKED',cutaway:false},
  691:{floor:'BOTH',glazing:'CLOSED',cutaway:true},
});
const R31_SHA = C80_R31_9E0B_SOURCE.glbSha256;
const R31 = Object.freeze(Object.fromEntries(Object.values(C80_R31_9E0B_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
// R32H keeps the R31 node indices (append-only); its own exact view gate applies.
const R32H_SHA = C80_R32H_SOURCE.glbSha256;
const R32H = Object.freeze(Object.fromEntries(Object.values(C80_R32H_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
// R33 = R32H + COW D2F WC door path (same node indices below 13840).
const R33_SHA = C80_R33_SOURCE.glbSha256;
const R33 = Object.freeze(Object.fromEntries(Object.values(C80_R33_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
// R33 COW successors keep the receipt identity of the original (R22 alias chain) node.
const R33_COW_ALIASES = Object.freeze({
  ...C80_620R22_COW_ALIASES,
  13840: Object.freeze({orig:8031,fnv:'6adbf12d',name:'D2F_WC_DOOR_LEAF_OPEN_JAMB_CLEAR_R33_COW_WORK_TEST'}),
  13841: Object.freeze({orig:12220,fnv:'d84a9216',name:'D2F_OWNERPHOTO20261114_ROOM3_ONLY_COW__R33_WCDOOR_COW'}),
  13842: Object.freeze({orig:12221,fnv:'d48d3914',name:'H1911_4_OPTIN_12493_ROOM3_OWNERPHOTO20261114_COW_SCONCE_LAYER__R33_WCDOOR_COW'}),
  13843: Object.freeze({orig:12222,fnv:'3c698bad',name:'H1911_4_OPTIN_12494_ROOM3_OWNERPHOTO20261114_COW_2F_ROOT__R33_WCDOOR_COW'}),
  13844: Object.freeze({orig:9199,fnv:'24ef311e',name:'D2F_WC_LEVER_SIDE_M__R33_WCDOOR_COW'}),
  13845: Object.freeze({orig:9200,fnv:'31f21521',name:'D2F_WC_LEVER_SIDE_P__R33_WCDOOR_COW'}),
});
// R34 = R33 + facades (new roots only; COW 13849/13850 hold no receipt node).
const R34_SHA = C80_R34_SOURCE.glbSha256;
const R34 = Object.freeze(Object.fromEntries(Object.values(C80_R34_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
// R35 = GPT FOURWAY e51bf6f5 (R34 + KATTO5/ABC/D2F/BC NORTH COW roots) + three view scenes.
const R35_SHA = C80_R35_SOURCE.glbSha256;
const R35 = Object.freeze(Object.fromEntries(Object.values(C80_R35_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
// R36 = R35 + electrical network roots 14224/14225 (no receipt nodes); same aliases and roof.
const R36_SHA = C80_R36_SOURCE.glbSha256;
const R36 = Object.freeze(Object.fromEntries(Object.values(C80_R36_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
// R38 = R36 + rebuilt network roots 14281/14282 and three socket nodes (no receipt nodes); same aliases and roof.
const R38_SHA = C80_R38_SOURCE.glbSha256;
const R38 = Object.freeze(Object.fromEntries(Object.values(C80_R38_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
// R39 = R38 + network roots 14337/14338 (owner review 15.11/15.14); same aliases and roof.
const R39_SHA = C80_R39_SOURCE.glbSha256;
const R39 = Object.freeze(Object.fromEntries(Object.values(C80_R39_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
// R40 = R39 + galvanized storage duct COW 14339 (owner 16.17); same aliases and roof.
const R40_SHA = C80_R40_SOURCE.glbSha256;
const R40 = Object.freeze(Object.fromEntries(Object.values(C80_R40_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R43_SHA = C80_R43_SOURCE.glbSha256;
const R43 = Object.freeze(Object.fromEntries(Object.values(C80_R43_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R32H_FAMILY_SHA = sha => sha===R32H_SHA || sha===R33_SHA || sha===R34_SHA || sha===R35_SHA || sha===R36_SHA || sha===R38_SHA || sha===R39_SHA || sha===R40_SHA || sha===R43_SHA;
// FOURWAY COW roots keep the receipt identity of the R34 root they replace (exact own fingerprint);
// building:true = same fixture with a FOURWAY-edited mesh (KATTO5/IV125 apertures, SA80 host).
const R35_COW_ALIASES = Object.freeze({
  ...Object.fromEntries(Object.entries(R33_COW_ALIASES).filter(([n]) => n !== '13844' && n !== '13845')),
  13897: Object.freeze({orig:11918,fnv:'0be3b196',name:"MJ46_1F_KPH_SG_JUNISTAR_WORKTEST_OWNER_LED04_HOST_PROVISIONAL_COFIT_PARENT_B47K__PH5_RIM_SEAT"}),
  13898: Object.freeze({orig:11924,fnv:'f8a75805',name:"MJ46_1F_KPH_SG_JUNISTAR_WORKTEST_OWNER_LED05_HOST_PROVISIONAL_COFIT_PARENT_B47K__PH5_RIM_SEAT"}),
  13899: Object.freeze({orig:11930,fnv:'5867e53a',name:"MJ46_1F_KPH_SG_JUNISTAR_WORKTEST_OWNER_LED06_HOST_PROVISIONAL_COFIT_PARENT_B47K__PH5_RIM_SEAT"}),
  13900: Object.freeze({orig:11936,fnv:'eb2280e1',name:"MJ46_1F_KPH_SG_JUNISTAR_WORKTEST_OWNER_LED07_HOST_PROVISIONAL_COFIT_PARENT_B47K__PH5_RIM_SEAT"}),
  13901: Object.freeze({orig:11942,fnv:'fd1029e8',name:"MJ46_1F_KPH_SG_JUNISTAR_WORKTEST_OWNER_LED09_HOST_PROVISIONAL_COFIT_PARENT_B47K__PH5_RIM_SEAT"}),
  13902: Object.freeze({orig:12521,fnv:'a022ea55',name:"C80_620R18_D1F_BATHROOM_WHITE_BOARD_CEILING_Z2430_ROOM_HEIGHT_2350_WORK_TEST__PH6_NOMINAL83",mesh:5281,building:true}),
  13909: Object.freeze({orig:12298,fnv:'3215d378',name:"K02_SMALL_GREY_1F_MARKERS_COW_WORK_TEST_HOST_HOLD__PH6_LED08_REPLACED"}),
  13917: Object.freeze({orig:12358,fnv:'ee4c6c02',name:"K02_SMALL_GREY_2F_MARKERS_COW_WORK_TEST_HOST_HOLD__WC1_PRODUCT"}),
  13923: Object.freeze({orig:13495,fnv:'e1b2e32d',name:"H1911-3_C80_R31_D1F_WC_HOLLOW_ACCESS_WALL_REPLACEMENT_WORK_TEST_HOST_HOLD__SA80HOST_WORK_TEST_HOST_HOLD",mesh:5283,building:true}),
  13924: Object.freeze({orig:13187,fnv:'4b6ea8bb',name:"C80_620R23_SAUNA_NORTH_WALL_BOARDS_SIDE_TOP_STRIPS__SA80HOST_WORK_TEST_HOST_HOLD",mesh:5284,building:true}),
  13926: Object.freeze({orig:13631,fnv:'622f129a',name:"V87_IV2015_D1F_SAUNA_KSO100_09_UNDER_BENCH__VM20_R31_H1911_3_COW__SA80_COW_WORK_TEST_HOST_HOLD__SA80HOST_WORK_TEST_HOST_HOLD"}),
  13928: Object.freeze({orig:11732,fnv:'d5d5699f',name:"P04_D1F_SAUNA_140X40_VERTICAL_IN_PARTITION__SA80_COW_WORK_TEST_HOST_HOLD__SA80HOST_WORK_TEST_HOST_HOLD"}),
  13929: Object.freeze({orig:11730,fnv:'0ae35e57',name:"P04_D1F_SAUNA_KSO100_TO_K11_IV2_TO_TCOLLECTOR_E220S_ROOT_WORK_TEST_HOST_HOLD__SA80_COW_WORK_TEST_HOST_HOLD__SA80HOST_WORK_TEST_HOST_HOLD"}),
  13930: Object.freeze({orig:13188,fnv:'91cbeb78',name:"C80_620R23_L4_SAUNA_CEILING_AND_WALL_BOARDING_WORK_TEST__SA80HOST_WORK_TEST_HOST_HOLD"}),
  13966: Object.freeze({orig:11317,fnv:'59c0e4a5',name:"V87_IV2015_D1F_RISER125_THROUGH_D2F_SHAFT_TO_ONEBORE160__LOWER_PORT_RIM_COW__HOLLOW_UPPER_TRANSITION_COW__STRAIGHT_2F_RISER_COW",mesh:5299,building:true}),
  13968: Object.freeze({orig:11681,fnv:'8b519d96',name:"P02_NIBE_COLD_RISER_2F_WORK_TEST__KV_LOCAL_45DEG_BENDS_COW",mesh:5301,building:true}),
  13969: Object.freeze({orig:11319,fnv:'922870b6',name:"V87_D2F_IV_RISER_SHAFT_BOXING_WORK_ASSUMPTION__BOXING_2_SERVICE_HOLES_COW",mesh:5302,building:true}),
  13971: Object.freeze({orig:13489,fnv:'3054bdbf',name:"P02_2F_KV_KYTKENNAT_WORK_TEST_R300_CASING_INTERSECTIONS_EXCLUDED__COFIT_COW"}),
  13972: Object.freeze({orig:13491,fnv:'6c9db3dd',name:"P02_2F_KV_LV_CONNECTIONS_WORK_TEST_ROOT_R300_CASING_INTERSECTIONS_EXCLUDED__COFIT_COW"}),
  13976: Object.freeze({orig:8003,fnv:'757793c7',name:"C80R2_V16_D2F_INNER_CEILING_WHITE_VISIBLE_FROM_BELOW_ONLY__WC1_NOMINAL83__IV_NOMINAL_CLEARANCE_COW",mesh:5304,building:true}),
  13977: Object.freeze({orig:9911,fnv:'ed32a899',name:"HL1_V35_WC_FLOOR_FROM_NODE9331__KATTO5_IV125_FINISH_APERTURE_WORK_TEST_HOST_HOLD",mesh:5305,building:true}),
  13978: Object.freeze({orig:12430,fnv:'b03f5d6d',name:"C80_614R9_D1F_CEILING_Z2430_SINGLE_POLYGON_NO_SEAMS_WORK_TEST__KATTO5_IV125_NOMINAL_OPEN_WORK_TEST_HOST_HOLD",mesh:5306,building:true}),
  14060: Object.freeze({orig:13365,fnv:'4ab0d5a3',name:"C80_P186_RAKENNUSMASSA_VIITE_682_K5_OPTIN_VISUAL_CUT",mesh:5311,building:true}),
  14061: Object.freeze({orig:13367,fnv:'ae594027',name:"C80_P186_RAKENNUSMASSA_VIITE_684_K5_OPTIN_VISUAL_CUT",mesh:5312,building:true}),
  14063: Object.freeze({orig:12468,fnv:'b5e2cccf',name:"C80_620C_TOSHIBA_G2S09_BBOX_SOURCE_COW_FROM_608C_DONOR__R34_BBOX_META_COW__K5_WPT2_COFIT"}),
  14064: Object.freeze({orig:12539,fnv:'e06a27c7',name:"C80_620R18_ILP4_POSTS_COW_REBASE__R34_BBOX_META_COW__K5_WPT2_COFIT"}),
  14065: Object.freeze({orig:12554,fnv:'8eac66d1',name:"R19_ILP4_FOUR_SUPPORTS_PAVER_CONTACT_NEW_SCENES_ONLY__R34_BBOX_META_COW__K5_WPT2_COFIT"}),
  14066: Object.freeze({orig:9199,fnv:'37ff061e',name:"D2F_WC_LEVER_SIDE_M__R33_WCDOOR_COW__ROSE_SEAT_WORK_TEST__ROOF_ELEC_ILP4_COFIT"}),
  14067: Object.freeze({orig:9200,fnv:'6c3e1d12',name:"D2F_WC_LEVER_SIDE_P__R33_WCDOOR_COW__ROSE_SEAT_WORK_TEST__ROOF_ELEC_ILP4_COFIT"}),
  14072: Object.freeze({orig:11646,fnv:'bc5c683f',name:"V93_D2F_KITCHEN_KV_V75_CLEARANCE_R2_CONCEALED_WORK_TEST__LOCAL_BEND_COFIT",mesh:5316,building:true}),
  14073: Object.freeze({orig:11648,fnv:'e4aeff18',name:"V93_D2F_KITCHEN_KVLV_CLEARANCE_V75_R2_ROOT__LOCAL_BEND_COFIT"}),
  14077: Object.freeze({orig:13315,fnv:'a06a56ef',name:"D2F_KITCHEN_2026_PHOTO_WHITE_VERTICAL_U_BEND_D2F_KITCHEN_WASTE_CLASSIFY_VIEMARI_COW__PHOTO_RIGHT_WORK_TEST"}),
  14078: Object.freeze({orig:13318,fnv:'e870efb7',name:"D2F_KITCHEN_2026_PHOTO_FLEX_BRANCH_METAL_CLAMP_D2F_KITCHEN_WASTE_CLASSIFY_VIEMARI_COW__PHOTO_BRANCH_COW"}),
  14079: Object.freeze({orig:13310,fnv:'72a96fe1',name:"M5_VV2015_D2F_KITCHEN_V75_ALAS_FLOOR_APPROACH_SC312_313_OPEN_HOST_HOLD_D2F_KITCHEN_WASTE_CLASSIFY_VIEMARI_COW__PHOTO_VISIBLE_APPROACH_SHORTENED_WORK_TEST"}),
  14081: Object.freeze({orig:13319,fnv:'c6f5d7b6',name:"D2F_KITCHEN_2026_PHOTO_WASTE_VISIBLE_TRAP_U_ELBOW_APPLIANCE_HOSE_ROOT_WORK_TEST_D2F_KITCHEN_WASTE_SEMANTIC_PARENT_COW__PHOTO_RIGHT_COW__APK_VISIBLE_LOOP"}),
  14085: Object.freeze({orig:13358,fnv:'95b943a0',name:"V93_IV_B_MJ01_REV2_TECH_2F_EXCLUDE_HIST2015_HIGH_WALL_P02_COW_P02_COW_R24_L12_WW_SEMANTIC_COW_ROOT_D2F_KITCHEN_WASTE_SEMANTIC_PARENT_COW_E220S_ROOF_HOST_WT__LOWER_PORT_COW__HOLLOW_UPPER_COW__COFIT_COW__ARKI01_APK_PHOTO_INFERRED_COFIT"}),
  14112: Object.freeze({orig:13544,fnv:'a295d43a',name:"C80_KV17_IV15_OPTIN__D1F_HOST_XMIRROR_IV15_D1F_RISER125_ORIGINAL_DONOR__VM20_R31_H1911_3_COW__LOWER_OFFSET_COW_VISUAL_SEAM_NO_DOUBLE_CAP_COW",mesh:5336,building:true}),
  14148: Object.freeze({orig:13542,fnv:'69aa702e',name:"D2F_KITCHEN_DUAL_SUPPLY_COW_OF_R34_14113_WORK_TEST_HOST_HOLD"}),
  14171: Object.freeze({orig:13364,fnv:'47d63cf0',name:"C80_P186_RAKENNUSMASSA_VIITE_681_KP011_REAL_NORTH_DOOR_CUT_COW_1985_WORK_TEST",mesh:5365,building:true}),
  14172: Object.freeze({orig:13366,fnv:'7c8c6b4d',name:"C80_P186_RAKENNUSMASSA_VIITE_683_KP011_REAL_NORTH_DOOR_CUT_COW_1985_WORK_TEST",mesh:5366,building:true}),
  14173: Object.freeze({orig:13369,fnv:'2f557b43',name:"C80_P186_ABC_RAKENNUSMASSAT_VIITE_SIX_K5_TOP_HOLES_VISUAL_OPTIN_KP011_ABC_GENUINE_NORTH_DOOR_CUT_COW_WORK_TEST"}),
});
// The authored R31 roof is present only on the two whole-D review scenes.
const R31_ROOF_ROOT = 13363;
const R31_ROOF_ROOT_FNV = 'b9e1f9aa';
const R31_ROOF_PARTS = Object.freeze({
  13333: '04909ef6', 13334: '641b7365', 13335: '0b353e0b', 13336: 'bede8ae5',
  13360: '98d31910', 13361: 'b4316ba7', 13362: '4c703065',
});
const R31_ROOF = Object.freeze({root:R31_ROOF_ROOT,rootFnv:R31_ROOF_ROOT_FNV,parts:R31_ROOF_PARTS});
// R35: FOURWAY KATTO5 roof group 13895 (COW of 13363): dark rib-visual roof planes 13860/13861
// replace 13360/13361; the K5 roof-light wells/curbs/domes are part of the roof group.
const R35_ROOF = Object.freeze({root:13895,rootFnv:'15ef7397',parts:Object.freeze({
  13860:'2035e12d', 13861:'e11a16ff', 13362:'4c703065',
  13333:'04909ef6', 13334:'641b7365', 13335:'0b353e0b', 13336:'bede8ae5',
  13862:'23fd7f51', 13863:'1f955ced', 13887:'bf48a9f6', 13865:'57af9755', 13866:'5be7c021', 13888:'0a0537a5',
  13868:'1dffe35f', 13869:'aa6dff60', 13889:'a33cbea9', 13871:'d95295d3', 13872:'852b657d', 13890:'cf948c11',
  13874:'fee9c704', 13875:'a693416e', 13891:'82b6dc23', 13877:'7eb46925', 13878:'648383d7', 13892:'879ddb5d',
  13880:'cba3d8f6', 13881:'5e420b5c', 13893:'6d364a5f', 13883:'d302fbcf', 13884:'81f3699a', 13894:'51e8577c',
})});
// SHA-locked copy-on-write aliases: a COW node keeps the receipt identity of
// its original node only when its own JSON fingerprint matches exactly.
const COW_ALIASES = Object.freeze({
  [C80_608C_GLB_SHA256]: C80_608C_COW_ALIASES,
  [C80_614_GLB_SHA256]: C80_614_COW_ALIASES,
  [C80_620R10_GLB_SHA256]: C80_620R10_COW_ALIASES,
  [C80_620R11_GLB_SHA256]: C80_620R11_COW_ALIASES,
  [C80_620R12_GLB_SHA256]: C80_620R12_COW_ALIASES,
  [C80_620R13_GLB_SHA256]: C80_620R13_COW_ALIASES,
  [C80_620R14_GLB_SHA256]: C80_620R14_COW_ALIASES,
  [C80_620R15_GLB_SHA256]: C80_620R15_COW_ALIASES,
  [C80_620R16_GLB_SHA256]: C80_620R16_COW_ALIASES,
  [C80_620R17_GLB_SHA256]: C80_620R17_COW_ALIASES,
  [C80_620R18_GLB_SHA256]: C80_620R18_COW_ALIASES,
  [C80_620R19_GLB_SHA256]: C80_620R19_COW_ALIASES,
  [C80_620R20_GLB_SHA256]: C80_620R20_COW_ALIASES,
  [C80_620R21_GLB_SHA256]: C80_620R21_COW_ALIASES,
  [C80_620R22_GLB_SHA256]: C80_620R22_COW_ALIASES,
  [R31_SHA]: C80_620R22_COW_ALIASES,
  [R32H_SHA]: C80_620R22_COW_ALIASES,
  [R33_SHA]: R33_COW_ALIASES,
  [R34_SHA]: R33_COW_ALIASES,
  [R35_SHA]: R35_COW_ALIASES,
  [R36_SHA]: R35_COW_ALIASES,
  [R38_SHA]: R35_COW_ALIASES,
  [R39_SHA]: R35_COW_ALIASES,
  [R40_SHA]: R35_COW_ALIASES,
  // R43: the 2F pink west wall (receipt building root 8199) moved 4 mm off the wall face (z-fight).
  [R43_SHA]: Object.freeze({...R35_COW_ALIASES,
    14382: Object.freeze({orig:8199,fnv:'508f0d5d',name:'C80R2_V20_D2F_PW26_PINK_WEST_WALL_CONTINUOUS_Y0P025_5P05__R43_OFFSET_NO_ZFIGHT'}),
  }),
});
const aliasOf = (sha,node) => COW_ALIASES[sha]?.[node] ?? null;
const toOrig = (sha,node) => aliasOf(sha,node)?.orig ?? node;
const forwardAliases = new Map(Object.entries(COW_ALIASES).map(([sha,table])=>
  [sha,new Map(Object.entries(table).map(([n,a])=>[a.orig,Number(n)]))]));
const toCow = (sha,node) => forwardAliases.get(sha)?.get(node) ?? node;
export const isC80LayerSuccessorSha = sha => [
  C80_SUCC455_SAVO483_GLB_SHA256, C80_WW74_L150_GLB_SHA256,
  C80_495_GLB_SHA256, C80_500_GLB_SHA256, C80_524_RAIN_GLB_SHA256,
  C80_530_V27_GLB_SHA256, C80_602_GLB_SHA256, C80_608C_GLB_SHA256,
  C80_614_GLB_SHA256, C80_620R10_GLB_SHA256, C80_620R11_GLB_SHA256,
  C80_620R12_GLB_SHA256, C80_620R13_GLB_SHA256, C80_620R14_GLB_SHA256,
  C80_620R15_GLB_SHA256, C80_620R16_GLB_SHA256, C80_620R17_GLB_SHA256,
  C80_620R18_GLB_SHA256, C80_620R19_GLB_SHA256,
  C80_620R20_GLB_SHA256, C80_620R21_GLB_SHA256, C80_620R22_GLB_SHA256,
  R31_SHA, R32H_SHA, R33_SHA, R34_SHA, R35_SHA, R36_SHA, R38_SHA, R39_SHA, R40_SHA, R43_SHA,
].includes(sha);
const specFor = (sha,index) => {
  if (sha===C80_SUCC455_SAVO483_GLB_SHA256) return V483[index];
  if (sha===C80_WW74_L150_GLB_SHA256) return C80_WW74_L150_VIEWER_ROLES[index];
  if (sha===C80_495_GLB_SHA256) return C80_495_VIEWER_ROLES[index];
  if (sha===C80_500_GLB_SHA256) return C80_500_VIEWER_ROLES[index];
  if (sha===C80_530_V27_GLB_SHA256) return V530[index];
  if (sha===C80_602_GLB_SHA256) return V602[index];
  if (sha===C80_608C_GLB_SHA256) return V608C[index];
  if (sha===C80_614_GLB_SHA256) return V614[index];
  if (sha===C80_620R10_GLB_SHA256) return V620R10[index];
  if (sha===C80_620R11_GLB_SHA256) return V620R11[index];
  if (sha===C80_620R12_GLB_SHA256) return V620R12[index];
  if (sha===C80_620R13_GLB_SHA256) return V620R13[index];
  if (sha===C80_620R14_GLB_SHA256) return V620R14[index];
  if (sha===C80_620R15_GLB_SHA256) return V620R15[index];
  if (sha===C80_620R16_GLB_SHA256) return V620R16[index];
  if (sha===C80_620R17_GLB_SHA256) return V620R17[index];
  if (sha===C80_620R18_GLB_SHA256) return V620R18[index];
  if (sha===C80_620R19_GLB_SHA256) return V620R19[index];
  if (sha===C80_620R20_GLB_SHA256) return V620R20[index];
  if (sha===C80_620R21_GLB_SHA256) return V620R21[index];
  if (sha===C80_620R22_GLB_SHA256) return V620R22[index];
  if (sha===R31_SHA) return R31[index];
  if (sha===R32H_SHA) return R32H[index];
  if (sha===R33_SHA) return R33[index];
  if (sha===R34_SHA) return R34[index];
  if (sha===R35_SHA) return R35[index];
  if (sha===R36_SHA) return R36[index];
  if (sha===R38_SHA) return R38[index];
  if (sha===R39_SHA) return R39[index];
  if (sha===R40_SHA) return R40[index];
  if (sha===R43_SHA) return R43[index];
  if (sha===C80_524_RAIN_GLB_SHA256) return V524[index];
  return null;
};
const acceptedScene = (json,sha,index) => {
  if (sha===C80_SUCC455_SAVO483_GLB_SHA256)
    return index===467
      ? isC80Succ455Savo483FirstFloorScene(json,sha,index)
      : isC80Succ455Savo483SourceScene(json,sha,index);
  if (sha===C80_WW74_L150_GLB_SHA256) return isC80Ww74L150SourceScene(json,sha,index);
  if (sha===C80_495_GLB_SHA256) return isC80495SavoSewerSourceScene(json,sha,index);
  if (sha===C80_500_GLB_SHA256) return isC80500ABCSourceScene(json,sha,index);
  if (sha===C80_530_V27_GLB_SHA256) return !!C80_530_V27_SCENES[index] &&
    isC80530V27SourceScene(json,sha,index,C80_530_V27_SCENES[index].floor);
  if (sha===C80_620R10_GLB_SHA256) return !!C80_620R10_SCENES[index] &&
    isC80620R10SourceScene(json,sha,index,C80_620R10_SCENES[index].floor);
  if (sha===C80_620R11_GLB_SHA256) return !!C80_620R11_SCENES[index] &&
    isC80620R11SourceScene(json,sha,index,C80_620R11_SCENES[index].floor);
  if (sha===C80_620R12_GLB_SHA256) return !!C80_620R12_SCENES[index] &&
    isC80620R12SourceScene(json,sha,index,C80_620R12_SCENES[index].floor);
  if (sha===C80_620R13_GLB_SHA256) return !!C80_620R13_SCENES[index] &&
    isC80620R13SourceScene(json,sha,index,C80_620R13_SCENES[index].floor);
  if (sha===C80_620R14_GLB_SHA256) return !!C80_620R14_SCENES[index] &&
    isC80620R14SourceScene(json,sha,index,C80_620R14_SCENES[index].floor);
  if (sha===C80_620R15_GLB_SHA256) return !!C80_620R15_SCENES[index] &&
    isC80620R15SourceScene(json,sha,index,C80_620R15_SCENES[index].floor);
  if (sha===C80_620R16_GLB_SHA256) return !!C80_620R16_SCENES[index] &&
    isC80620R16SourceScene(json,sha,index,C80_620R16_SCENES[index].floor);
  if (sha===C80_620R17_GLB_SHA256) return !!C80_620R17_SCENES[index] &&
    isC80620R17SourceScene(json,sha,index,C80_620R17_SCENES[index].floor);
  if (sha===C80_620R18_GLB_SHA256) return !!C80_620R18_SCENES[index] &&
    isC80620R18SourceScene(json,sha,index,C80_620R18_SCENES[index].floor);
  if (sha===C80_620R19_GLB_SHA256) return !!C80_620R19_SCENES[index] &&
    isC80620R19SourceScene(json,sha,index,C80_620R19_SCENES[index].floor);
  if (sha===C80_620R20_GLB_SHA256) return !!C80_620R20_SCENES[index] &&
    isC80620R20SourceScene(json,sha,index,C80_620R20_SCENES[index].floor);
  if (sha===C80_620R21_GLB_SHA256) return !!C80_620R21_SCENES[index] &&
    isC80620R21SourceScene(json,sha,index,C80_620R21_SCENES[index].floor);
  if (sha===C80_620R22_GLB_SHA256) return !!C80_620R22_SCENES[index] &&
    isC80620R22SourceScene(json,sha,index,C80_620R22_SCENES[index].floor);
  if (sha===R31_SHA || R32H_FAMILY_SHA(sha)) return !!r31ViewerLayerSceneReceipt(json,sha,index);
  if (sha===C80_614_GLB_SHA256) return !!C80_614_SCENES[index] &&
    isC80614SourceScene(json,sha,index,C80_614_SCENES[index].floor);
  if (sha===C80_608C_GLB_SHA256) return !!C80_608C_SCENES[index] &&
    isC80608CSourceScene(json,sha,index,C80_608C_SCENES[index].floor);
  if (sha===C80_602_GLB_SHA256) return !!C80_602_SCENES[index] &&
    isC80602SourceScene(json,sha,index,C80_602_SCENES[index].floor);
  if (sha===C80_524_RAIN_GLB_SHA256) return !!C80_524_RAIN_SCENES[index] &&
    isC80524RainSourceScene(json,sha,index,C80_524_RAIN_SCENES[index].floor);
  return false;
};
const equalPath = (left,right) => Array.isArray(left)&&Array.isArray(right)&&
  left.length===right.length&&left.every((n,i)=>n===right[i]);

// Viewer performance (owner 15.11.2026: stutter on view switches). A layer
// pass resolves ~2000 meshes against one immutable parser JSON, and each call
// used to re-authenticate the whole scene. withC80SuccessorMemo() scopes a
// cache to one synchronous pass only; outside it every call is uncached, so
// callers that mutate JSON between calls keep exact fail-closed semantics.
let activeMemo = null;
/** @template T @param {() => T} run @returns {T} */
export function withC80SuccessorMemo(run) {
  if (activeMemo) return run();
  activeMemo = { scenes: new WeakMap(), fingerprints: new WeakMap() };
  try { return run(); } finally { activeMemo = null; }
}
const nodeFingerprint = node => {
  if (!activeMemo || !node || typeof node !== 'object') return c80437Fingerprint(node);
  let value = activeMemo.fingerprints.get(node);
  if (value === undefined) {
    value = c80437Fingerprint(node);
    activeMemo.fingerprints.set(node, value);
  }
  return value;
};
export function resolveC80437SuccessorReceiptScene(json,sha,sceneIndex){
  if (!activeMemo || !json || typeof json !== 'object') return uncachedReceiptScene(json,sha,sceneIndex);
  let byKey = activeMemo.scenes.get(json);
  if (!byKey) { byKey = new Map(); activeMemo.scenes.set(json, byKey); }
  const key = `${sha}:${sceneIndex}`;
  if (!byKey.has(key)) byKey.set(key, uncachedReceiptScene(json,sha,sceneIndex));
  return byKey.get(key);
}
function uncachedReceiptScene(json,sha,sceneIndex){
  if (!Number.isInteger(sceneIndex) || !json?.scenes?.[sceneIndex] ||
      json?.asset?.extras?.current!==false || json.asset.extras.asBuilt!==false ||
      json.asset.extras.HUMAN_REVIEW!=='NOT_RUN') return null;
  const role=specFor(sha,sceneIndex);
  if (!role || !acceptedScene(json,sha,sceneIndex)) return null;
  const matches=Object.entries(receipt.scenes).filter(([,source])=>
    source.floor===role.floor && source.glazing===role.glazing &&
    source.cutaway===role.cutaway);
  return matches.length===1 ? matches[0][1] : null;
}
function exactInheritedPath(json,sceneIndex,path,sha=null) {
  if (!Array.isArray(path)||!path.length||path.length>128 ||
      new Set(path).size!==path.length) return false;
  const roots=json.scenes?.[sceneIndex]?.nodes;
  if (!Array.isArray(roots)||roots.filter(n=>n===path[0]).length!==1) return false;
  for (let i=0;i<path.length;i++){
    const n=path[i],alias=aliasOf(sha,n),actual=json.nodes?.[n];
    const base=receipt.nodes[alias?.orig??n];
    // A geometry COW alias pins its own new mesh index (alias.mesh).
    const expected=base&&alias&&'mesh' in alias?{...base,mesh:alias.mesh}:base;
    if (!Number.isInteger(n)||!expected||!actual||
        // Receipt stores a group node's mesh as null; glTF omits the key.
        // A renamed COW root pins its own new name (alias.name) with its fingerprint.
        actual.name!==(alias?.name??expected.name) || (actual.mesh??null)!==(expected.mesh??null) ||
        nodeFingerprint(actual)!==(alias?alias.fnv:expected.fnv)) return false;
    if (i>0 && json.nodes[path[i-1]]?.children?.filter(n0=>n0===n).length!==1)
      return false;
  }
  return true;
}
export function resolveC80437SuccessorBuildingNode(json,sha,sceneIndex,node,path){
  const receiptScene=resolveC80437SuccessorReceiptScene(json,sha,sceneIndex);
  if (!receiptScene || !Number.isInteger(node)) return null;
  const roof=(sha===R35_SHA||sha===R36_SHA||sha===R38_SHA||sha===R39_SHA||sha===R40_SHA||sha===R43_SHA)?R35_ROOF:(sha===R31_SHA || R32H_FAMILY_SHA(sha))?R31_ROOF:null;
  if (roof && Object.hasOwn(roof.parts,node)) {
    const root=json.nodes[roof.root], part=json.nodes[node];
    if (receiptScene.floor!=='BOTH' || !equalPath(path,[roof.root,node]) ||
        !json.scenes[sceneIndex].nodes.includes(roof.root) ||
        nodeFingerprint(root)!==roof.rootFnv ||
        nodeFingerprint(part)!==roof.parts[node]) return null;
    return {id:'roof',name:part.name,mesh:part.mesh};
  }
  const src=toOrig(sha,node);
  const entry=receiptScene.building?.[src];
  if (!entry || !Array.isArray(path)||path.at(-1)!==node ||
      !entry.paths?.some(p=>equalPath(p,path.map(n=>toOrig(sha,n)))) ||
      !exactInheritedPath(json,sceneIndex,path,sha)) return null;
  // A building geometry COW (alias.building) is the same fixture with an
  // edited mesh: report the verified pinned name/mesh of the loaded node so
  // the per-mesh layer check compares against what is actually mounted.
  const alias=aliasOf(sha,node);
  const own=alias?.building===true ? {name:alias.name??receipt.nodes[src].name,mesh:alias.mesh??receipt.nodes[src].mesh} : {};
  return {...entry,...receipt.nodes[src],...own};
}
// Preserve 437's authored per-device storey, even in a BOTH scene.
// Never derive a technical identity from a mesh name alone.
export function resolveC80437SuccessorTechnicalNode(json,sha,sceneIndex,node){
  const receiptScene=resolveC80437SuccessorReceiptScene(json,sha,sceneIndex);
  if (!receiptScene || !Number.isInteger(node)) return null;
  const src=toOrig(sha,node);
  const entry=receiptScene.technical?.[src];
  if (!entry || !entry.paths?.some(p=>p.at(-1)===src &&
    exactInheritedPath(json,sceneIndex,p.map(n=>toCow(sha,n)),sha))) return null;
  return {...entry,...receipt.nodes[src]};
}
const overrides = Object.freeze([
  { root:12193, id:'technical-electrical',storey:'1F',min:483 },
  { root:12194, id:'technical-electrical',storey:'2F',min:483 },
  { root:12224, id:'technical-electrical',storey:'2F',min:483,max:488 },
  { root:12228, id:'technical-drainage',storey:'1F',apartment:'SHARED_OTHER',min:488 },
  { root:12230, id:'technical-electrical',storey:'2F',min:495 },
  { root:12237, id:'technical-drainage',storey:'1F',apartment:'SHARED_OTHER',min:500 },
  { root:12239, id:'technical-drainage',storey:'2F',min:524 },
  { root:12242, id:'technical-drainage',storey:'2F',min:524 },
  ...[12243,12245,12247].map(root=>({ root, id:'technical-water',storey:'1F',apartment:'SHARED_OTHER',min:524 })),
  ...[12244,12246,12248].map(root=>({ root, id:'technical-water',storey:'2F',apartment:'SHARED_OTHER',min:524 })),
  { root:C80_608C_DUCT_ROOT, id:'technical-ventilation',storey:'2F',min:608 },
  { root:C80_614_DUCT_ROOT, id:'technical-ventilation',storey:'2F',min:614 },
  // 620R12: the one store exhaust valve at the owner point joins the IV layer with its duct.
  { root:C80_620R12_K10_VALVE_ROOT, id:'technical-ventilation',storey:'1F',min:621 },
  {root:13176,id:'technical-electrical',storey:'2F',min:631,max:631},
]);
const modelNumber = sha => sha===C80_SUCC455_SAVO483_GLB_SHA256 ? 483
  : sha===C80_WW74_L150_GLB_SHA256 ? 488
  : sha===C80_495_GLB_SHA256 ? 495
  : sha===C80_500_GLB_SHA256 ? 500
  : sha===C80_524_RAIN_GLB_SHA256 ? 524
  : sha===C80_530_V27_GLB_SHA256 ? 530
  : sha===C80_602_GLB_SHA256 ? 602
  : sha===C80_608C_GLB_SHA256 ? 608
  : sha===C80_614_GLB_SHA256 ? 614
  : sha===C80_620R10_GLB_SHA256 || sha===C80_620R11_GLB_SHA256 ? 620
  : sha===C80_620R12_GLB_SHA256 ? 621
  : sha===C80_620R13_GLB_SHA256 ? 622
  : sha===C80_620R14_GLB_SHA256 ? 623
  : sha===C80_620R15_GLB_SHA256 ? 624
  : sha===C80_620R16_GLB_SHA256 ? 625
  : sha===C80_620R17_GLB_SHA256 ? 626
  : sha===C80_620R18_GLB_SHA256 ? 627
  : sha===C80_620R19_GLB_SHA256 ? 628
  : sha===C80_620R20_GLB_SHA256 ? 629
  : sha===C80_620R21_GLB_SHA256 ? 630
  : sha===C80_620R22_GLB_SHA256 || sha===R31_SHA || R32H_FAMILY_SHA(sha) ? 631 : -1;
function withinRoot(json,root,node) {
  const seen=new Set(),queue=[root];
  while (queue.length) {
    const i=queue.pop();
    if (i===node) return true;
    if (seen.has(i)||seen.size>10000)return false;
    seen.add(i);
    const children=json.nodes?.[i]?.children;
    if (children!==undefined&&!Array.isArray(children))return false;
    for (const child of children??[]) {
      if (!Number.isInteger(child)||child<0||child>=json.nodes.length)return false;
      queue.push(child);
    }
  }
  return false;
}
export function resolveC80SuccessorNewTechnicalNode(json,sha,sceneIndex,node){
  if (!Number.isInteger(node) ||
      !resolveC80437SuccessorReceiptScene(json,sha,sceneIndex)) return null;
  const version=modelNumber(sha),roots=json.scenes[sceneIndex].nodes;
  for (const item of overrides) {
    if(version<item.min || version>(item.max??Infinity)||
       !Array.isArray(roots)||roots.filter(n=>n===item.root).length!==1)continue;
    if(withinRoot(json,item.root,node)) return {
      id:item.id,storey:item.storey,apartment:item.apartment??'D',kind:'WORK_TEST_NEW_ROOT',
    };
  }
  return null;
}
export function resolveC80SuccessorTechnicalNode(json,sha,sceneIndex,node){
  return resolveC80437SuccessorTechnicalNode(json,sha,sceneIndex,node) ??
    resolveC80SuccessorNewTechnicalNode(json,sha,sceneIndex,node);
}
