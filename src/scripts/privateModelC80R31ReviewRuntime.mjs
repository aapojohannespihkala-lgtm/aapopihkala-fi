/**
 * C80 R31 independent opt-in viewer handoff for ONE authenticated source GLB.
 * Requires caller-calculated SHA-256 of the complete, authenticated GLB.
 * Never switches between distinct GLB assets, registers viewer routes, or
 * binds sourceLinks. A real production WebGL acceptance is still required.
 */
import {
 c80530RenderedRootPathMatches,
 c80530SnapshotRenderedSourceTree,
 c80530RenderedSourceTreeUnchanged,
} from './privateModelC80530V27FloorRuntime.mjs';
import {
 C80_R31_SCENE752_SOURCES,
 C80_R31_SCENE753_SOURCE,
 C80_R31_SCENE754_SOURCE,
 C80_R31_SCENE756_SOURCE,
 C80_R31_R300_SOURCE,
 C80_R31_R300_VIEWS,
 isC80R31Scene752Source,
 isC80R31Scene753Source,
 isC80R31Scene754Source,
 isC80R31Scene756Source,
 isC80R31R300CopperSource,
 C80_R31_SCENE771772_2F_R300_SOURCE,
 c80R31Scene752RootsFnv32,
 isC80R31Scene771772Source,
} from './privateModelC80R31Scene752SourceReceipt.mjs';
import {rehydrateIncompleteScene} from './privateModelSourceSceneRehydrate.mjs';
import {resolveC80R2ChainFloorScenes} from './privateModelC80R2ChainScenes.mjs';

export const C80_R31_R300_WORK_TEST_ID='c80-r31-r300-sc759-sc760-work-test';

/** Bind the R300 review to the one canonical protected catalog entry. */
export function r300WorkTestSource(candidate){
 if(candidate.id!==C80_R31_R300_WORK_TEST_ID)return undefined;
 if(candidate.path!==`/private-model/work-test/${C80_R31_R300_WORK_TEST_ID}.glb`)
  throw new Error('C80_R31_R300_CANDIDATE_PATH_MISMATCH');
 return C80_R31_R300_SOURCE;
}

/**
 * R31 9e0bf34f: ONE authenticated GLB with whole-D normal/service (769/770) and
 * 2F normal/service (771/772). Normal shows the R300 plexi screen, service hides it.
 * Source identity only; WORK_TEST/HOST_HOLD, never CURRENT/as-built.
 */
export const C80_R31_9E0B_WORK_TEST_ID='c80-r31-9e0bf34f-d-2f-sc769-sc772-work-test';
const S9=C80_R31_SCENE771772_2F_R300_SOURCE;
export const C80_R31_9E0B_SOURCE=Object.freeze({
 glbSha256:S9.glbSha256,glbBytes:S9.glbBytes,zipDriveId:S9.zipDriveId,zipSha256:S9.zipSha256,
 sceneCount:S9.sceneCount,nodeCount:S9.nodeCount,meshCount:S9.meshCount,
 materialCount:S9.materialCount,accessorCount:S9.accessorCount,
 bufferViewCount:S9.bufferViewCount,defaultScene:S9.defaultScene,
});
export const C80_R31_9E0B_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R31_9E0B_D_NORMAL_PLEXI_ON',sceneIndex:S9.bothNormalScene,
  rootCount:S9.bothNormalRootCount,rootFnv32:S9.bothNormalFnv32,floor:'BOTH',plexi:true,label:'D normaali'}),
 dService:Object.freeze({role:'R31_9E0B_D_SERVICE_PLEXI_OFF',sceneIndex:S9.bothServiceScene,
  rootCount:S9.bothServiceRootCount,rootFnv32:S9.bothServiceFnv32,floor:'BOTH',plexi:false,label:'D huolto'}),
 upperNormal:Object.freeze({role:S9.normal.role,sceneIndex:S9.normal.index,
  rootCount:S9.normal.rootCount,rootFnv32:S9.normal.rootFnv32,floor:'2F',plexi:true,label:'Yläkerta normaali'}),
 upperService:Object.freeze({role:S9.service.role,sceneIndex:S9.service.index,
  rootCount:S9.service.rootCount,rootFnv32:S9.service.rootFnv32,floor:'2F',plexi:false,label:'Yläkerta huolto'}),
});
/**
 * R32H c26d99c1 (CLAUDE-R32-KAYTTOON-20261123): R32 envelope (gable boarding/brick,
 * T12 gutters + 5 downpipes) + P6 V8 carport with 2022 gutters + K3 D2F hallface
 * SW04/SW05, append-only on the R31 chain (same node indices below 13761).
 * Whole-D normal/service 814/815 and 2F normal/service 816/817. WORK_TEST/HOST_HOLD.
 */
export const C80_R32H_WORK_TEST_ID='c80-r32h-c26d99c1-d-2f-sc814-sc817-work-test';
export const C80_R32H_SOURCE=Object.freeze({
 glbSha256:'c26d99c11ffef90859ff17cad5edecf7ab22d811baddfa0506794ecdbef6294c',glbBytes:64668060,
 zipDriveId:'1UM0piMfbS-XwdfbByCWJ0oL2e9molOq1',
 zipSha256:'406c60bc39ecc24f72b08f5c60f7eb4019cf6a610e5255f3d619ff8d7b9f583a',
 baseGlbSha256:'29114e10fe7de711fba1465b8b1fb310b9433893f02f189b477f7d3536dbc97d',
 sceneCount:818,nodeCount:13840,meshCount:5237,materialCount:824,
 accessorCount:11427,bufferViewCount:11433,defaultScene:292,
 envelopeRoot:13809,p6Root:7583,p6GutterRoot:13812,sw04:13813,sw05:13839,
 replacedHallRoots:Object.freeze([13507,13531]),plexi:11625,
});
export const C80_R32H_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R32H_D_NORMAL_PLEXI_ON',sceneIndex:814,rootCount:500,rootFnv32:'4c071047',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R32_HALLFACE_SW04SW05_BOTH_NORMAL_HALLFACE_WORK_TEST_HOST_HOLD__scene814'}),
 dService:Object.freeze({role:'R32H_D_SERVICE_PLEXI_OFF',sceneIndex:815,rootCount:499,rootFnv32:'b837574d',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R32_HALLFACE_SW04SW05_BOTH_SERVICE_HALLFACE_PLEXI_OFF_WORK_TEST_HOST_HOLD__scene815'}),
 upperNormal:Object.freeze({role:'R32H_2F_NORMAL_PLEXI_ON',sceneIndex:816,rootCount:204,rootFnv32:'ce2f48cc',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R32_HALLFACE_SW04SW05_2F_NORMAL_HALLFACE_WORK_TEST_HOST_HOLD__scene816'}),
 upperService:Object.freeze({role:'R32H_2F_SERVICE_PLEXI_OFF',sceneIndex:817,rootCount:203,rootFnv32:'8076a96f',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R32_HALLFACE_SW04SW05_2F_SERVICE_HALLFACE_PLEXI_OFF_WORK_TEST_HOST_HOLD__scene817'}),
});
/**
 * R33 3a226f98 (CLAUDE-D2FWC-DOOR-CLASH-R33-20261123): R32H + D2F WC open door leaf out of
 * the wall end and floor (COW 8031->13840, levers 9199/9200->13844/13845, path
 * 12643/12642/12492->13843/13842/13841). Append-only: R32H nodes/scenes/BIN identical.
 * Whole-D normal/service 818/819 and 2F normal/service 820/821. WORK_TEST/HOST_HOLD.
 */
export const C80_R33_WORK_TEST_ID='c80-r33-3a226f98-d-2f-sc818-sc821-work-test';
export const C80_R33_SOURCE=Object.freeze({
 glbSha256:'3a226f987d5605eff523029d580b760167ae4a32f13ddd51248fe933d913c54c',glbBytes:64697168,
 zipDriveId:'13Wb5Og60oBFl_gWoEcAqXL22gy7MZZFg',
 zipSha256:'1317cb338978ad921e2bd7c443947e2d68e09c8992fe0f934df2bf892a954a74',
 baseGlbSha256:C80_R32H_SOURCE.glbSha256,
 sceneCount:822,nodeCount:13846,meshCount:5237,materialCount:824,
 accessorCount:11427,bufferViewCount:11433,defaultScene:292,
 envelopeRoot:13809,p6Root:7583,p6GutterRoot:13812,sw04:13813,sw05:13839,
 replacedHallRoots:Object.freeze([13507,13531,12643,9199,9200]),plexi:11625,
 extraRoots:Object.freeze([13843,13844,13845]),wcDoorLeaf:13840,
});
export const C80_R33_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R33_D_NORMAL_PLEXI_ON',sceneIndex:818,rootCount:500,rootFnv32:'b77b9ae3',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R33_D2F_WC_DOOR_CLEAR_BOTH_NORMAL_PLEXI_ON_WORK_TEST_HOST_HOLD__scene818'}),
 dService:Object.freeze({role:'R33_D_SERVICE_PLEXI_OFF',sceneIndex:819,rootCount:499,rootFnv32:'a8f7cd19',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R33_D2F_WC_DOOR_CLEAR_BOTH_SERVICE_PLEXI_OFF_WORK_TEST_HOST_HOLD__scene819'}),
 upperNormal:Object.freeze({role:'R33_2F_NORMAL_PLEXI_ON',sceneIndex:820,rootCount:204,rootFnv32:'fa8341b8',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R33_D2F_WC_DOOR_CLEAR_2F_NORMAL_PLEXI_ON_WORK_TEST_HOST_HOLD__scene820'}),
 upperService:Object.freeze({role:'R33_2F_SERVICE_PLEXI_OFF',sceneIndex:821,rootCount:203,rootFnv32:'60e85063',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R33_D2F_WC_DOOR_CLEAR_2F_SERVICE_PLEXI_OFF_WORK_TEST_HOST_HOLD__scene821'}),
});
/**
 * R34 99210ea5 (CLAUDE-R34-JULKISIVUT-20261123, owner review 23.11.2026 20.45): R33 + D/C party
 * wall attic gable (13846), V8 south frieze above the balcony glazing (13847 -> mesh 2156),
 * unified west gable boarding (13848 in COW 13849/13850 replacing envelope 13809), north
 * facade boarding/ribbed panels/floor band (13851) and storage boarding (13852), east gable
 * pale brick (13853). Whole-D 822/823, 2F 824/825. WORK_TEST/HOST_HOLD.
 */
export const C80_R34_WORK_TEST_ID='c80-r34-99210ea5-d-2f-sc822-sc825-work-test';
export const C80_R34_SOURCE=Object.freeze({
 glbSha256:'99210ea517c18cf24fa5f9702abe12ed2a8058a0c606d38b863e19802a270725',glbBytes:65219168,
 zipDriveId:'1ZK19RQwH4OGVTbheOctRnWnj0Xk2Q2Tf',
 zipSha256:'d7d174c7d36fdda70bb8544b76207e85540ae4ed7477564d1d9f1737b58f5564',
 baseGlbSha256:C80_R33_SOURCE.glbSha256,
 sceneCount:826,nodeCount:13854,meshCount:5242,materialCount:826,
 accessorCount:11449,bufferViewCount:11455,defaultScene:292,
 envelopeRoot:13850,p6Root:7583,p6GutterRoot:13812,sw04:13813,sw05:13839,
 replacedHallRoots:Object.freeze([13507,13531,12643,9199,9200,13809]),plexi:11625,
 extraRoots:Object.freeze([13843,13844,13845,13846,13847,13851]),
 extraRootsBoth:Object.freeze([13852,13853]),wcDoorLeaf:13840,
});
export const C80_R34_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R34_D_NORMAL_PLEXI_ON',sceneIndex:822,rootCount:505,rootFnv32:'673ba191',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R34_FACADES_PARTYWALL_FRIEZE_BOTH_NORMAL_PLEXI_ON_WORK_TEST_HOST_HOLD__scene822'}),
 dService:Object.freeze({role:'R34_D_SERVICE_PLEXI_OFF',sceneIndex:823,rootCount:504,rootFnv32:'f9009603',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R34_FACADES_PARTYWALL_FRIEZE_BOTH_SERVICE_PLEXI_OFF_WORK_TEST_HOST_HOLD__scene823'}),
 upperNormal:Object.freeze({role:'R34_2F_NORMAL_PLEXI_ON',sceneIndex:824,rootCount:207,rootFnv32:'abdbe8d4',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R34_FACADES_PARTYWALL_FRIEZE_2F_NORMAL_PLEXI_ON_WORK_TEST_HOST_HOLD__scene824'}),
 upperService:Object.freeze({role:'R34_2F_SERVICE_PLEXI_OFF',sceneIndex:825,rootCount:206,rootFnv32:'241f1e49',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R34_FACADES_PARTYWALL_FRIEZE_2F_SERVICE_PLEXI_OFF_WORK_TEST_HOST_HOLD__scene825'}),
});
/**
 * R35 74f21501 (CLAUDE-FOURWAY-904-RECEIPT-20261128): GPT's R34 KANON-NEXT FOURWAY e51bf6f5
 * (GPT6-KANON-NEXT-20261128-1459-S1: KATTO5 roof, ABC north, D2F LV/KV, B/C north water transfer;
 * scene 904 BOTH, plexi on) + the three missing viewer views, append-only: 906 whole-D service,
 * 907/908 2F normal/service (R34's own 822->823/824/825 relations; 2F kitchen feed COW root
 * 14186). COW roots: envelope 14185 (was 13850), party wall 13946 (13846), WC levers
 * 14066/14067 (13844/13845), storage boarding 13975 (13852). WORK_TEST/HOST_HOLD.
 */
export const C80_R35_WORK_TEST_ID='c80-r35-74f21501-d-2f-sc904-sc908-work-test';
export const C80_R35_SOURCE=Object.freeze({
 glbSha256:'74f215012351846b4ad97c538aec8af8e471b76478d0d111c3a26a76ca39955c',glbBytes:71695560,
 zipDriveId:'1maBH_T3c8ThS-MCuS_CUXwajiWUiUlI-',
 zipSha256:'41481767e4b57a8f45ff6f9e4c685e292d806a1da712d1ed50fad7ca41736383',
 baseGlbSha256:'e51bf6f5ea5313b3601d4e9111fde909c44f3f0f1bed51fc4e4385c8f5770995',
 fourwayZipDriveId:'17xgXxFgIx6ryrovJWVfCyv6LVuoHGelx',
 sceneCount:909,nodeCount:14193,meshCount:5373,materialCount:853,
 accessorCount:11739,bufferViewCount:11746,defaultScene:292,
 envelopeRoot:14185,p6Root:7583,p6GutterRoot:13812,sw04:13813,sw05:13839,
 replacedHallRoots:Object.freeze([13507,13531,12643,9199,9200,13809,13850,13844,13845,13846,13852]),plexi:11625,
 extraRoots:Object.freeze([13843,14066,14067,13946,13847,13851]),
 extraRootsBoth:Object.freeze([13975,13853]),wcDoorLeaf:13840,
});
export const C80_R35_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R35_D_NORMAL_PLEXI_ON',sceneIndex:904,rootCount:508,rootFnv32:'bc8e29f7',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R34_KATTO5_ABC_D2F_BC_NORTH_FOURWAY_WORK_TEST_HOST_HOLD__scene904'}),
 dService:Object.freeze({role:'R35_D_SERVICE_PLEXI_OFF',sceneIndex:906,rootCount:507,rootFnv32:'cc38c27b',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R35_FOURWAY_VIEWS_BOTH_SERVICE_PLEXI_OFF_WORK_TEST_HOST_HOLD__scene906'}),
 upperNormal:Object.freeze({role:'R35_2F_NORMAL_PLEXI_ON',sceneIndex:907,rootCount:209,rootFnv32:'4033a86f',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R35_FOURWAY_VIEWS_2F_NORMAL_PLEXI_ON_WORK_TEST_HOST_HOLD__scene907'}),
 upperService:Object.freeze({role:'R35_2F_SERVICE_PLEXI_OFF',sceneIndex:908,rootCount:208,rootFnv32:'a3843a68',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R35_FOURWAY_VIEWS_2F_SERVICE_PLEXI_OFF_WORK_TEST_HOST_HOLD__scene908'}),
});
/**
 * R36 71bb9b73 (CLAUDE-SAHKOVERKKO-R36-20261129, owner decision 29.11.2026 00.43): R35 + the D
 * apartment's electrical network as best technically credible estimate (31 groups from the panel
 * n12412, roots 14224 1F/välipohja and 14225 2F/yläpohja), append-only; views 909/910 whole D,
 * 911/912 2F. The earlier partial RK4.2 route visuals 13324/11591 are not in the R36 views.
 */
export const C80_R36_WORK_TEST_ID='c80-r36-71bb9b73-d-2f-sc909-sc912-work-test';
export const C80_R36_SOURCE=Object.freeze({
 ...C80_R35_SOURCE,
 glbSha256:'71bb9b73a96a2fee0003f3e54e845024d25cfdf0d69371e79be06aadf223b264',glbBytes:71942976,
 zipDriveId:'18N66BvyEAGATYSrLYGhDBK-lKRjnyWdq',
 zipSha256:'d271bc46ce5b3a98e40fb08a2cc69952de0109b1472c94140315b6c2769580d3',
 baseGlbSha256:C80_R35_SOURCE.glbSha256,
 sceneCount:913,nodeCount:14226,meshCount:5404,materialCount:854,
 accessorCount:11832,bufferViewCount:11839,
 replacedHallRoots:Object.freeze([...C80_R35_SOURCE.replacedHallRoots,13324,11591]),
 extraRoots:Object.freeze([...C80_R35_SOURCE.extraRoots,14225]),
 extraRootsBoth:Object.freeze([...C80_R35_SOURCE.extraRootsBoth,14224]),
 electricalNetworkRoots:Object.freeze([14224,14225]),
});
export const C80_R36_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R36_D_NORMAL_PLEXI_ON',sceneIndex:909,rootCount:508,rootFnv32:'6f739479',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R36_D_SAHKOVERKKO_BOTH_NORMAL_PLEXI_ON_WORK_TEST_HOST_HOLD__scene909'}),
 dService:Object.freeze({role:'R36_D_SERVICE_PLEXI_OFF',sceneIndex:910,rootCount:507,rootFnv32:'adaa589b',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R36_D_SAHKOVERKKO_BOTH_SERVICE_PLEXI_OFF_WORK_TEST_HOST_HOLD__scene910'}),
 upperNormal:Object.freeze({role:'R36_2F_NORMAL_PLEXI_ON',sceneIndex:911,rootCount:210,rootFnv32:'0f44dcda',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R36_D_SAHKOVERKKO_2F_NORMAL_PLEXI_ON_WORK_TEST_HOST_HOLD__scene911'}),
 upperService:Object.freeze({role:'R36_2F_SERVICE_PLEXI_OFF',sceneIndex:912,rootCount:209,rootFnv32:'61e1fefb',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R36_D_SAHKOVERKKO_2F_SERVICE_PLEXI_OFF_WORK_TEST_HOST_HOLD__scene912'}),
});
/**
 * R38 c27c39e7 (CLAUDE-R38-SAHKO-FLOORFIX-20261129, owner 29.11.2026 14.17): R36 append-only with the
 * D electrical network rebuilt as roots 14281 (1F: välipohja trunk + 1F devices) and 14282 (2F device
 * legs, riser, yläpohja), new best-estimate sockets 9.2/13.1 (14226-14228) and the 4.1 feed to the roof
 * fan; R36 network roots 14224/14225 and the 2015 diagrams 13499/13506/13500 are not in the R38 views.
 */
export const C80_R38_WORK_TEST_ID='c80-r38-c27c39e7-d-2f-sc913-sc916-work-test';
export const C80_R38_SOURCE=Object.freeze({
 ...C80_R36_SOURCE,
 glbSha256:'c27c39e7a574625971f0a16666cdada82318e44bb9524a000a431f80e003696a',glbBytes:72259496,
 zipDriveId:'19vGNAS8ZRoSOQQp1qILconUbHCCjA4s_',
 zipSha256:'1dbd5fb7b17f451e598a0bb663f90db4597139a97d38e7712e2c5292e66cddbf',
 baseGlbSha256:C80_R36_SOURCE.glbSha256,
 sceneCount:917,nodeCount:14283,meshCount:5459,materialCount:856,
 accessorCount:11997,bufferViewCount:12004,
 replacedHallRoots:Object.freeze([...C80_R36_SOURCE.replacedHallRoots,14224,14225,13499,13506,13500]),
 extraRoots:Object.freeze([...C80_R35_SOURCE.extraRoots,14282]),
 extraRootsBoth:Object.freeze([...C80_R35_SOURCE.extraRootsBoth,14281]),
 electricalNetworkRoots:Object.freeze([14281,14282]),
});
export const C80_R38_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R38_D_NORMAL_PLEXI_ON',sceneIndex:913,rootCount:505,rootFnv32:'694624fc',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R38_D_SAHKO_KERROSJAKO_BOTH_NORMAL_PLEXI_ON_WORK_TEST_HOST_HOLD__scene913'}),
 dService:Object.freeze({role:'R38_D_SERVICE_PLEXI_OFF',sceneIndex:914,rootCount:504,rootFnv32:'0f61e36e',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R38_D_SAHKO_KERROSJAKO_BOTH_SERVICE_PLEXI_OFF_WORK_TEST_HOST_HOLD__scene914'}),
 upperNormal:Object.freeze({role:'R38_2F_NORMAL_PLEXI_ON',sceneIndex:915,rootCount:207,rootFnv32:'23ad3a66',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R38_D_SAHKO_KERROSJAKO_2F_NORMAL_PLEXI_ON_WORK_TEST_HOST_HOLD__scene915'}),
 upperService:Object.freeze({role:'R38_2F_SERVICE_PLEXI_OFF',sceneIndex:916,rootCount:206,rootFnv32:'5ba3b489',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R38_D_SAHKO_KERROSJAKO_2F_SERVICE_PLEXI_OFF_WORK_TEST_HOST_HOLD__scene916'}),
});
/**
 * R39 a02cef91 (CLAUDE-R39-SAHKO-INVENTAARIO-20261129, owner review 29.11.2026 15.11/15.14): R38 append-only;
 * 13.1 runs to the existing Exxact backsplash sockets n10915/n12392 (R38 duplicate n14227 not in the views),
 * island surface socket on the south end panel just above the plinth n14284 (owner photos 15.23-15.36), PH LED08 -> 16.2, living-room LED24 row -> 14.1. Network roots
 * 14337 (1F) / 14338 (2F); R38 roots 14281/14282 are not in the R39 views 917-920.
 */
export const C80_R39_WORK_TEST_ID='c80-r39-a02cef91-d-2f-sc917-sc920-work-test';
export const C80_R39_SOURCE=Object.freeze({
 ...C80_R38_SOURCE,
 glbSha256:'a02cef91529a8ca5a5dd75c14d2a063e6894a2a53c544d3237b2dd0c5a260f41',glbBytes:72586176,
 zipDriveId:'1YhS_CZLsFKq9ZVlGAdw87l4SxxeLFdDR',
 zipSha256:'233fccdba03cbe1502952493cf1d0b397527a8482a3115b46cdd15c926bce1f4',
 baseGlbSha256:C80_R38_SOURCE.glbSha256,
 sceneCount:921,nodeCount:14339,meshCount:5513,materialCount:858,
 accessorCount:12159,bufferViewCount:12166,
 replacedHallRoots:Object.freeze([...C80_R38_SOURCE.replacedHallRoots,14281,14282]),
 extraRoots:Object.freeze([...C80_R35_SOURCE.extraRoots,14338]),
 extraRootsBoth:Object.freeze([...C80_R35_SOURCE.extraRootsBoth,14337]),
 electricalNetworkRoots:Object.freeze([14337,14338]),
});
export const C80_R39_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R39_D_NORMAL_PLEXI_ON',sceneIndex:917,rootCount:505,rootFnv32:'9fb1b4cc',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R39_D_SAHKO_INVENTAARIO_BOTH_NORMAL_PLEXI_ON_WORK_TEST_HOST_HOLD__scene917'}),
 dService:Object.freeze({role:'R39_D_SERVICE_PLEXI_OFF',sceneIndex:918,rootCount:504,rootFnv32:'897ae99e',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R39_D_SAHKO_INVENTAARIO_BOTH_SERVICE_PLEXI_OFF_WORK_TEST_HOST_HOLD__scene918'}),
 upperNormal:Object.freeze({role:'R39_2F_NORMAL_PLEXI_ON',sceneIndex:919,rootCount:207,rootFnv32:'6bba43be',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R39_D_SAHKO_INVENTAARIO_2F_NORMAL_PLEXI_ON_WORK_TEST_HOST_HOLD__scene919'}),
 upperService:Object.freeze({role:'R39_2F_SERVICE_PLEXI_OFF',sceneIndex:920,rootCount:206,rootFnv32:'a3b3e3e1',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R39_D_SAHKO_INVENTAARIO_2F_SERVICE_PLEXI_OFF_WORK_TEST_HOST_HOLD__scene920'}),
});
/**
 * R40 fcd19db0 (CLAUDE-R40-NAKYMAKATSELMUS-20261129, owner 29.11.2026 16.17): R39 append-only; the outdoor
 * storage exhaust duct n12486 (teal) is replaced in the R40 views 921-924 by the COW n14339 with a
 * galvanized steel material (m5System IV kept, so Talotekniikka still colours it).
 */
export const C80_R40_WORK_TEST_ID='c80-r40-fcd19db0-d-2f-sc921-sc924-work-test';
export const C80_R40_SOURCE=Object.freeze({
 ...C80_R39_SOURCE,
 glbSha256:'fcd19db0a2ca50fb7dffc63c11896fe516efe4743e16bcd655fc4fc19ade81bb',glbBytes:72610152,
 zipDriveId:'1AgGq3JKAm9ADYiAuvbRiJZBP8BnU0lEW',
 zipSha256:'e7c7d0fc86d69b6e5190cb6cc0ffeb9f5f5f6c0c4590f826dcf7b30d2770ce17',
 baseGlbSha256:C80_R39_SOURCE.glbSha256,
 sceneCount:925,nodeCount:14340,meshCount:5514,materialCount:859,
 accessorCount:12159,bufferViewCount:12166,
 replacedHallRoots:Object.freeze([...C80_R39_SOURCE.replacedHallRoots,12486]),
 extraRootsBoth:Object.freeze([...C80_R39_SOURCE.extraRootsBoth,14339]),
});
export const C80_R40_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R40_D_NORMAL_PLEXI_ON',sceneIndex:921,rootCount:505,rootFnv32:'2cbcd425',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R40_D_NAKYMAT_BOTH_NORMAL_PLEXI_ON_WORK_TEST_HOST_HOLD__scene921'}),
 dService:Object.freeze({role:'R40_D_SERVICE_PLEXI_OFF',sceneIndex:922,rootCount:504,rootFnv32:'c4780007',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R40_D_NAKYMAT_BOTH_SERVICE_PLEXI_OFF_WORK_TEST_HOST_HOLD__scene922'}),
 upperNormal:Object.freeze({role:'R40_2F_NORMAL_PLEXI_ON',sceneIndex:923,rootCount:207,rootFnv32:'6bba43be',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R40_D_NAKYMAT_2F_NORMAL_PLEXI_ON_WORK_TEST_HOST_HOLD__scene923'}),
 upperService:Object.freeze({role:'R40_2F_SERVICE_PLEXI_OFF',sceneIndex:924,rootCount:206,rootFnv32:'a3b3e3e1',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R40_D_NAKYMAT_2F_SERVICE_PLEXI_OFF_WORK_TEST_HOST_HOLD__scene924'}),
});
/**
 * R43 8ff802b8 (CLAUDE-R43-KOURUT-PAADYT-20261129, owner 29.11.2026 21.11-21.39): append-only on the
 * R39 chain R41 0cc6f495 (KP011 west ladder + T2 switch-group correction, 14348/14349/14342/14343),
 * R42 55974bfd (galvanized storage duct 14350) and R43 (brown gutters/downpipes, brown-outside gable
 * triangles with battens, grey roof vent, coplanar layer offsets, C/B/A outdoor storages best
 * estimate). Views 933-936. COW roots: envelope 14392 (14185), carport gutters 14389 (13812),
 * 13975->14365, 13851->14366, 12239->14381, 8199->14382, 9286->14385; storages 14397/14403/14409.
 * WORK_TEST/HOST_HOLD only.
 */
export const C80_R43_WORK_TEST_ID='c80-r43-8ff802b8-d-2f-sc933-sc936-work-test';
export const C80_R43_SOURCE=Object.freeze({
 ...C80_R39_SOURCE,
 glbSha256:'8ff802b8891c4b63d088f192550282163250f88761ac332220c57183e940ab39',glbBytes:73086932,
 zipDriveId:'1PBfelXT9GbM6r8UJ_mNpuMpAUdPAwDan',
 zipSha256:'ac7ace9bd356b48b4659cd3edb7e2a8353a6ef089dfcbbf15ad33957cd3472f5',
 baseGlbSha256:'55974bfd036160683f6096f20ef1664ef1b9e2ca0615182627494a3ec8a34afb',
 chainGlbSha256:Object.freeze({R41:'0cc6f4958e3d9d1486ff6a796e0df8f453c6ce258863afe786f6f57f3a23951f',R42:'55974bfd036160683f6096f20ef1664ef1b9e2ca0615182627494a3ec8a34afb'}),
 sceneCount:937,nodeCount:14410,meshCount:5546,materialCount:862,
 accessorCount:12198,bufferViewCount:12205,
 envelopeRoot:14392,p6GutterRoot:14389,
 replacedHallRoots:Object.freeze([...C80_R39_SOURCE.replacedHallRoots,14337,14338,12486,14185,13812,13851,13975,12239,8199,9286]),
 extraRoots:Object.freeze([13843,14066,14067,13946,13847,14366,14349,14382]),
 extraRootsBoth:Object.freeze([14365,13853,14348,14342,14350,14381,14385,14397,14403,14409]),
 extraRootsUpper:Object.freeze([14343]),
 electricalNetworkRoots:Object.freeze([14348,14349]),
});
export const C80_R43_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R43_D_NORMAL',sceneIndex:933,rootCount:509,rootFnv32:'771e6350',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R43_KOURUT_PAADYT_VARASTOT_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene933'}),
 dService:Object.freeze({role:'R43_D_SERVICE',sceneIndex:934,rootCount:508,rootFnv32:'db65fb56',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R43_KOURUT_PAADYT_VARASTOT_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene934'}),
 upperNormal:Object.freeze({role:'R43_2F_NORMAL',sceneIndex:935,rootCount:208,rootFnv32:'fb63e440',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R43_KOURUT_PAADYT_VARASTOT_2F_NORMAL_WORK_TEST_HOST_HOLD__scene935'}),
 upperService:Object.freeze({role:'R43_2F_SERVICE',sceneIndex:936,rootCount:207,rootFnv32:'3afa9a4f',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R43_KOURUT_PAADYT_VARASTOT_2F_SERVICE_WORK_TEST_HOST_HOLD__scene936'}),
});
/**
 * R44 621790ad (CLAUDE-R44-QA-ZFIGHT-20261129, owner 29.11.2026 23.38/23.43): R43 8ff802b8 append-only
 * + coplanar surface separation from the Ylisrinne model QA (74 thinner layers moved 1.3 mm away from
 * the surface they shared, COW). Views 937-940. COW roots: P6 carrier 7583->14487, 13843->14509,
 * 9286 world 14385->14512, storages 14397/14403/14409->14513/14514/14515 (+ 38 other replaced roots).
 * WORK_TEST/HOST_HOLD only.
 */
export const C80_R44_WORK_TEST_ID='c80-r44-621790ad-d-2f-sc937-sc940-work-test';
export const C80_R44_SOURCE=Object.freeze({
 ...C80_R43_SOURCE,
 glbSha256:'621790ad5a228c894200b8b3d79e45e2c7bd52c3ce0379950050218141e2dc5b',glbBytes:73287116,
 zipDriveId:'1ZL57jpXsc5rBGLOPGtCtgrX46L-E0wLC',
 zipSha256:'85be72b1329c21eaf888e64741469add52e183ffde6c9e1770dd738ce673bd67',
 baseGlbSha256:'8ff802b8891c4b63d088f192550282163250f88761ac332220c57183e940ab39',
 chainGlbSha256:Object.freeze({...C80_R43_SOURCE.chainGlbSha256,R43:'8ff802b8891c4b63d088f192550282163250f88761ac332220c57183e940ab39'}),
 sceneCount:941,nodeCount:14516,meshCount:5546,materialCount:862,
 accessorCount:12198,bufferViewCount:12205,
 p6Root:14487,
 replacedHallRoots:Object.freeze([...C80_R43_SOURCE.replacedHallRoots,6431,6564,7356,7583,9006,9272,9277,9280,9762,9764,10563,10566,10773,10774,10775,10778,10779,10780,10783,10784,10785,12408,12417,12634,12635,12636,12637,13141,13165,13167,13185,13247,13466,13469,13488,13843,13895,13977,14087,14173,14385,14397,14403,14409]),
 extraRoots:Object.freeze([14509,14066,14067,13946,13847,14366,14349,14382]),
 extraRootsBoth:Object.freeze([14365,13853,14348,14342,14350,14381,14512,14513,14514,14515]),
});
export const C80_R44_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R44_D_NORMAL',sceneIndex:937,rootCount:509,rootFnv32:'bed91e24',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R44_VALKKYMINEN_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene937'}),
 dService:Object.freeze({role:'R44_D_SERVICE',sceneIndex:938,rootCount:508,rootFnv32:'707efb93',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R44_VALKKYMINEN_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene938'}),
 upperNormal:Object.freeze({role:'R44_2F_NORMAL',sceneIndex:939,rootCount:208,rootFnv32:'0915e63e',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R44_VALKKYMINEN_2F_NORMAL_WORK_TEST_HOST_HOLD__scene939'}),
 upperService:Object.freeze({role:'R44_2F_SERVICE',sceneIndex:940,rootCount:207,rootFnv32:'99c03df7',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R44_VALKKYMINEN_2F_SERVICE_WORK_TEST_HOST_HOLD__scene940'}),
});
/**
 * R45 af93f17e (CLAUDE-C3-R45-TUPLAT-20261130, owner 30.11.2026 18.37): R44 621790ad append-only; views 941-944 =
 * 937-940 without root 13502 (R31 raster keypad decal over the clean vector Savo panel root 12312). WORK_TEST/HOST_HOLD.
 */
export const C80_R45_WORK_TEST_ID='c80-r45-af93f17e-d-2f-sc941-sc944-work-test';
export const C80_R45_SOURCE=Object.freeze({
 ...C80_R44_SOURCE,
 glbSha256:'af93f17ed0dc5ba87b7ecc3fb1a893a71693cbde0cc7e4af08b659d1a31b1002',glbBytes:73315632,
 zipDriveId:'1lrYZ79bFBhzHSGYnF6zoVyc3-9Y7Ksm3',
 zipSha256:'49b753981808666abb901209cb37839611660be28887a216af9bf54de8fc8b89',
 baseGlbSha256:C80_R44_SOURCE.glbSha256,
 chainGlbSha256:Object.freeze({...C80_R44_SOURCE.chainGlbSha256,R44:C80_R44_SOURCE.glbSha256}),
 sceneCount:945,
 replacedHallRoots:Object.freeze([...C80_R44_SOURCE.replacedHallRoots,13502]),
});
export const C80_R45_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R45_D_NORMAL',sceneIndex:941,rootCount:508,rootFnv32:'ecfdef78',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R45_SAVO_VEKTORI_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene941'}),
 dService:Object.freeze({role:'R45_D_SERVICE',sceneIndex:942,rootCount:507,rootFnv32:'155be09d',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R45_SAVO_VEKTORI_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene942'}),
 upperNormal:Object.freeze({role:'R45_2F_NORMAL',sceneIndex:943,rootCount:207,rootFnv32:'b39baeca',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R45_SAVO_VEKTORI_2F_NORMAL_WORK_TEST_HOST_HOLD__scene943'}),
 upperService:Object.freeze({role:'R45_2F_SERVICE',sceneIndex:944,rootCount:206,rootFnv32:'26e597e5',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R45_SAVO_VEKTORI_2F_SERVICE_WORK_TEST_HOST_HOLD__scene944'}),
});
/**
 * R47 0d43c39c (CLAUDE-C4-R47-JULKISIVUT-1F-20261130, owner 30.11.2026 18.45: D's facade solutions duplicated to
 * A/B/C as a WORK_TEST starting point). R45 af93f17e -> R46 9e814a49 (GPT6-R46-ABC-FACADE-COW-20261130-R1: C/B/A 2F
 * north/south from D, massing root 14511 -> COW 14518) -> R47 (C/B/A 1F north entry + 1F south from D, roots
 * 14759/14935/15111; 1985 KP011 A/B/C north entries root 14170 left out). Views 949-952. WORK_TEST/HOST_HOLD.
 */
export const C80_R47_WORK_TEST_ID='c80-r47-0d43c39c-d-2f-sc949-sc952-work-test';
export const C80_R47_SOURCE=Object.freeze({
 ...C80_R45_SOURCE,
 glbSha256:'0d43c39c4623f6fc6f5abee7ba5dd496c28d7f478d02bd064ca6c523e6cf37e5',glbBytes:74181052,
 zipDriveId:'1d2bN_-4SzQ54PTtAEUnzPAql6_GsJ3z8',
 zipSha256:'d393d97bd2e03bc270fa261373b863e1e14269d571e5b1a6571d4431b033f547',
 baseGlbSha256:'9e814a49b3cd9b00fc728fb4a9d2d304e33c5a7ce1cacc68131924bf6e075f6c',
 chainGlbSha256:Object.freeze({...C80_R45_SOURCE.chainGlbSha256,R45:C80_R45_SOURCE.glbSha256,R46:'9e814a49b3cd9b00fc728fb4a9d2d304e33c5a7ce1cacc68131924bf6e075f6c'}),
 sceneCount:953,nodeCount:15112,meshCount:5550,materialCount:864,accessorCount:12208,bufferViewCount:12215,
 replacedHallRoots:Object.freeze([...C80_R45_SOURCE.replacedHallRoots,14170,14511]),
 extraRootsBoth:Object.freeze([...C80_R45_SOURCE.extraRootsBoth,14518,14539,14560,14581,14582,14583,14759,14935,15111]),
});
export const C80_R47_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R47_D_NORMAL',sceneIndex:949,rootCount:515,rootFnv32:'82c6abe3',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R47_ABC_1F_2F_JULKISIVUT_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene949'}),
 dService:Object.freeze({role:'R47_D_SERVICE',sceneIndex:950,rootCount:514,rootFnv32:'d8290014',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R47_ABC_1F_2F_JULKISIVUT_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene950'}),
 upperNormal:Object.freeze({role:'R47_2F_NORMAL',sceneIndex:951,rootCount:207,rootFnv32:'b39baeca',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R47_ABC_1F_2F_JULKISIVUT_2F_NORMAL_WORK_TEST_HOST_HOLD__scene951'}),
 upperService:Object.freeze({role:'R47_2F_SERVICE',sceneIndex:952,rootCount:206,rootFnv32:'26e597e5',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R47_ABC_1F_2F_JULKISIVUT_2F_SERVICE_WORK_TEST_HOST_HOLD__scene952'}),
});
/**
 * R48 2b86d311 (CLAUDE-C5-R48-AUKOT-SAUMAT-20261130): R47 + High H27/H28/H30 apertures cut through the C (14419) and
 * B+A (14412) 1F massing faces (COW 15112/15113 under 14518 -> COW 15115, old KP011 holes closed), dark visual-only
 * depth boxes behind the apertures (root 15114, H18) and D's brown bands on the north 2F pair seams (14582 -> COW
 * 15116, P1 follow-up). Views 953-956. WORK_TEST/HOST_HOLD.
 */
export const C80_R48_WORK_TEST_ID='c80-r48-2b86d311-d-2f-sc953-sc956-work-test';
export const C80_R48_SOURCE=Object.freeze({
 ...C80_R47_SOURCE,
 glbSha256:'2b86d3114359ae4d91fb2437ed2cccbd58f782f4a10fc3988fa6d2f6e35690ba',glbBytes:74268544,
 zipDriveId:'1Bt5-UTUYqwMymhw9OSGt-a0onqJ5KRVs',
 zipSha256:'024806d3731a863689e1086992debddd68a017a4d2c44816451d59bdcd1519d4',
 baseGlbSha256:C80_R47_SOURCE.glbSha256,
 chainGlbSha256:Object.freeze({...C80_R47_SOURCE.chainGlbSha256,R47:C80_R47_SOURCE.glbSha256}),
 sceneCount:957,nodeCount:15117,meshCount:5554,materialCount:865,accessorCount:12218,bufferViewCount:12225,
 replacedHallRoots:Object.freeze([...C80_R47_SOURCE.replacedHallRoots,14518,14582]),
 extraRootsBoth:Object.freeze([...C80_R47_SOURCE.extraRootsBoth.filter(x=>x!==14518&&x!==14582),15114,15115,15116]),
});
export const C80_R48_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R48_D_NORMAL',sceneIndex:953,rootCount:516,rootFnv32:'496ae9e8',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R48_ABC_AUKOT_SAUMAT_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene953'}),
 dService:Object.freeze({role:'R48_D_SERVICE',sceneIndex:954,rootCount:515,rootFnv32:'7b51a4f1',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R48_ABC_AUKOT_SAUMAT_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene954'}),
 upperNormal:Object.freeze({role:'R48_2F_NORMAL',sceneIndex:955,rootCount:207,rootFnv32:'b39baeca',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R48_ABC_AUKOT_SAUMAT_2F_NORMAL_WORK_TEST_HOST_HOLD__scene955'}),
 upperService:Object.freeze({role:'R48_2F_SERVICE',sceneIndex:956,rootCount:206,rootFnv32:'26e597e5',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R48_ABC_AUKOT_SAUMAT_2F_SERVICE_WORK_TEST_HOST_HOLD__scene956'}),
});
/**
 * R49 a3e3c8f1 (GPT6-R49-JAMB-MODEL-COW-20261130-A1, High H38/H34 lateral): R48 without the old KP011 north
 * door/window jamb faces inside the new C/B/A 1F apertures (COW 15117/15118 of 15112/15113 under 15115 -> COW 15119).
 * Also fixes the declared buffer length. Views 957-960. WORK_TEST/HOST_HOLD.
 */
export const C80_R49_WORK_TEST_ID='c80-r49-a3e3c8f1-d-2f-sc957-sc960-work-test';
export const C80_R49_SOURCE=Object.freeze({
 ...C80_R48_SOURCE,
 glbSha256:'a3e3c8f18e9eedd2931a42c13201370c4ed18700e6189ce22f50e79ba5a63b38',glbBytes:74339212,
 zipDriveId:'1EFwP3UqSCItgrSZ8KLLKYHcCR0p1Axrx',
 zipSha256:'e62c8a61826ac9a18ac40fa3f28240c8ea6a485da7e344091512771e1a7e1eae',
 baseGlbSha256:C80_R48_SOURCE.glbSha256,
 chainGlbSha256:Object.freeze({...C80_R48_SOURCE.chainGlbSha256,R48:C80_R48_SOURCE.glbSha256}),
 sceneCount:961,nodeCount:15120,meshCount:5556,materialCount:865,accessorCount:12222,bufferViewCount:12229,
 replacedHallRoots:Object.freeze([...C80_R48_SOURCE.replacedHallRoots,15115]),
 extraRootsBoth:Object.freeze([...C80_R48_SOURCE.extraRootsBoth.filter(x=>x!==15115),15119]),
});
export const C80_R49_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R49_D_NORMAL',sceneIndex:957,rootCount:516,rootFnv32:'deab7d6c',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R49_ABC_NORTH_KP011_JAMB_COW_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene957'}),
 dService:Object.freeze({role:'R49_D_SERVICE',sceneIndex:958,rootCount:515,rootFnv32:'e3d0e31d',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R49_ABC_NORTH_KP011_JAMB_COW_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene958'}),
 upperNormal:Object.freeze({role:'R49_2F_NORMAL',sceneIndex:959,rootCount:207,rootFnv32:'b39baeca',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R49_ABC_NORTH_KP011_JAMB_COW_2F_NORMAL_WORK_TEST_HOST_HOLD__scene959'}),
 upperService:Object.freeze({role:'R49_2F_SERVICE',sceneIndex:960,rootCount:206,rootFnv32:'26e597e5',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R49_ABC_NORTH_KP011_JAMB_COW_2F_SERVICE_WORK_TEST_HOST_HOLD__scene960'}),
});
/**
 * R50 2eb2a518 (CLAUDE-C6-R50-1F-SAUMAT-20261130, High H29/H31/H36): R49 + white board fills over the grey 1F
 * massing strips between the copied boards (root 15120, north C/B and B/A, south D/C, C/B and B/A). Views 961-964. WORK_TEST/HOST_HOLD.
 */
export const C80_R50_WORK_TEST_ID='c80-r50-2eb2a518-d-2f-sc961-sc964-work-test';
export const C80_R50_SOURCE=Object.freeze({
 ...C80_R49_SOURCE,
 glbSha256:'2eb2a5181f0c906aa2954603f7083e8a0c2ed95e8ebc9543d436fd4f9f7d6acd',glbBytes:74372736,
 zipDriveId:'1ksZ52x88CaODdjX4baIbfcvKzyx-XZrv',
 zipSha256:'55c73ec1fa54801c114ef0682defcbdd6e58893da7a77d270ad925cc23b2752d',
 baseGlbSha256:C80_R49_SOURCE.glbSha256,
 chainGlbSha256:Object.freeze({...C80_R49_SOURCE.chainGlbSha256,R49:C80_R49_SOURCE.glbSha256}),
 sceneCount:965,nodeCount:15121,meshCount:5557,materialCount:865,accessorCount:12226,bufferViewCount:12233,
 replacedHallRoots:Object.freeze([...C80_R49_SOURCE.replacedHallRoots]),
 extraRootsBoth:Object.freeze([...C80_R49_SOURCE.extraRootsBoth,15120]),
});
export const C80_R50_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R50_D_NORMAL',sceneIndex:961,rootCount:517,rootFnv32:'039ff534',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R50_ABC_1F_SAUMAT_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene961'}),
 dService:Object.freeze({role:'R50_D_SERVICE',sceneIndex:962,rootCount:516,rootFnv32:'aec41c77',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R50_ABC_1F_SAUMAT_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene962'}),
 upperNormal:Object.freeze({role:'R50_2F_NORMAL',sceneIndex:963,rootCount:207,rootFnv32:'b39baeca',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R50_ABC_1F_SAUMAT_2F_NORMAL_WORK_TEST_HOST_HOLD__scene963'}),
 upperService:Object.freeze({role:'R50_2F_SERVICE',sceneIndex:964,rootCount:206,rootFnv32:'26e597e5',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R50_ABC_1F_SAUMAT_2F_SERVICE_WORK_TEST_HOST_HOLD__scene964'}),
});
/**
 * R52 11702872 (High: GPT6-R51-H44-BALCONIES R51 8d553808 + GPT6-R52-H64-DOORFRAME-APPEND): R50 + C/B/A 2F south
 * balcony slab and dark front from D (root 15132, H24/H37, no WP3 glazing) + 2F balcony door frames and thresholds from the
 * D 2015 proxy (root 15133, H54). R51 scenes 965-968 stay in the file; viewer receives views 969-972. WORK_TEST/HOST_HOLD.
 */
export const C80_R52_WORK_TEST_ID='c80-r52-11702872-d-2f-sc969-sc972-work-test';
export const C80_R52_SOURCE=Object.freeze({
 ...C80_R50_SOURCE,
 glbSha256:'117028721f6d5b89ace5b158c154d2fd4f7ee10477da2f8a5ca0e9e02c078e55',glbBytes:74533476,
 zipDriveId:'1bs4OuWE5Aw8vi5uQvoqwpM-mI7ziK5hB',
 zipSha256:'83d35533eb76f82ec3709e0c2a2a2b6ed2a23178e35b8d9c08343fcc58e0c179',
 baseGlbSha256:C80_R50_SOURCE.glbSha256,
 chainGlbSha256:Object.freeze({...C80_R50_SOURCE.chainGlbSha256,R50:C80_R50_SOURCE.glbSha256}),
 sceneCount:973,nodeCount:15149,meshCount:5580,materialCount:865,accessorCount:12272,bufferViewCount:12279,
 replacedHallRoots:Object.freeze([...C80_R50_SOURCE.replacedHallRoots]),
 extraRootsBoth:Object.freeze([...C80_R50_SOURCE.extraRootsBoth,15132,15133]),
});
export const C80_R52_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R52_D_NORMAL',sceneIndex:969,rootCount:519,rootFnv32:'1e5e317f',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R52_ABC_2F_DOORFRAMES_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene969'}),
 dService:Object.freeze({role:'R52_D_SERVICE',sceneIndex:970,rootCount:518,rootFnv32:'5553ac04',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R52_ABC_2F_DOORFRAMES_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene970'}),
 upperNormal:Object.freeze({role:'R52_2F_NORMAL',sceneIndex:971,rootCount:207,rootFnv32:'b39baeca',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R52_ABC_2F_DOORFRAMES_2F_NORMAL_WORK_TEST_HOST_HOLD__scene971'}),
 upperService:Object.freeze({role:'R52_2F_SERVICE',sceneIndex:972,rootCount:206,rootFnv32:'26e597e5',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R52_ABC_2F_DOORFRAMES_2F_SERVICE_WORK_TEST_HOST_HOLD__scene972'}),
});
/**
 * R55 597607e6 (High chain on R52: R53 GPT6 H68 2F exterior door trims root 15149, R54 H72 north 2F white waterboards
 * root 15159, R55 H77 south 1F/2F white waterboards with 2F threshold gaps root 15163). R53/R54 scenes 973-980 stay in
 * the file; viewer receives views 981-984. WORK_TEST/HOST_HOLD.
 */
export const C80_R55_WORK_TEST_ID='c80-r55-597607e6-d-2f-sc981-sc984-work-test';
export const C80_R55_SOURCE=Object.freeze({
 ...C80_R52_SOURCE,
 glbSha256:'597607e69420960e9ab64c1225606e5df8447fc297365c9f70fcb502d68dc525',glbBytes:74667480,
 zipDriveId:'1qNGIQDQntiOu99A0sZUlanUc-1RQ4ahP',
 zipSha256:'a7caaa84204758aaf92786d5af5b26591f0e5c0e8d61d203d3f4bea329b84e0d',
 baseGlbSha256:C80_R52_SOURCE.glbSha256,
 chainGlbSha256:Object.freeze({...C80_R52_SOURCE.chainGlbSha256,R52:C80_R52_SOURCE.glbSha256}),
 sceneCount:985,nodeCount:15170,meshCount:5589,materialCount:866,accessorCount:12290,bufferViewCount:12297,
 replacedHallRoots:Object.freeze([...C80_R52_SOURCE.replacedHallRoots]),
 extraRootsBoth:Object.freeze([...C80_R52_SOURCE.extraRootsBoth,15149,15159,15163]),
});
export const C80_R55_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R55_D_NORMAL',sceneIndex:981,rootCount:522,rootFnv32:'acf846d8',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R55_ABC_NORTH_AND_SOUTH_WATERBOARDS_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene981'}),
 dService:Object.freeze({role:'R55_D_SERVICE',sceneIndex:982,rootCount:521,rootFnv32:'ef9ac3dd',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R55_ABC_NORTH_AND_SOUTH_WATERBOARDS_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene982'}),
 upperNormal:Object.freeze({role:'R55_2F_NORMAL',sceneIndex:983,rootCount:207,rootFnv32:'b39baeca',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R55_ABC_NORTH_AND_SOUTH_WATERBOARDS_2F_NORMAL_WORK_TEST_HOST_HOLD__scene983'}),
 upperService:Object.freeze({role:'R55_2F_SERVICE',sceneIndex:984,rootCount:206,rootFnv32:'26e597e5',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R55_ABC_NORTH_AND_SOUTH_WATERBOARDS_2F_SERVICE_WORK_TEST_HOST_HOLD__scene984'}),
});
/**
 * R56 2ef12195 (High GPT6 H78 on R55): visual-only, not walkable top surfaces over the C/B/A north 1F storages
 * (H75 donor, root 15170). Views 985-988. WORK_TEST/HOST_HOLD.
 */
export const C80_R56_WORK_TEST_ID='c80-r56-2ef12195-d-2f-sc985-sc988-work-test';
export const C80_R56_SOURCE=Object.freeze({
 ...C80_R55_SOURCE,
 glbSha256:'2ef12195a7357ac99c1dfadb29599abd5cab98de6abae1b77c5dfdb649bc3893',glbBytes:74711124,
 zipDriveId:'1qCz2qW8WGKK6TKVxwekyFwIZ2TsLz1oN',
 zipSha256:'ee2202b42a78a5b770187af99af6d7f6d1097fcc130b03df30ea9e459fd841b9',
 baseGlbSha256:C80_R55_SOURCE.glbSha256,
 chainGlbSha256:Object.freeze({...C80_R55_SOURCE.chainGlbSha256,R55:C80_R55_SOURCE.glbSha256}),
 sceneCount:989,nodeCount:15174,meshCount:5592,materialCount:867,accessorCount:12296,bufferViewCount:12303,
 replacedHallRoots:Object.freeze([...C80_R55_SOURCE.replacedHallRoots]),
 extraRootsBoth:Object.freeze([...C80_R55_SOURCE.extraRootsBoth,15170]),
});
export const C80_R56_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R56_D_NORMAL',sceneIndex:985,rootCount:523,rootFnv32:'e52db96e',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R56_ABC_STORAGE_TOP_VISUAL_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene985'}),
 dService:Object.freeze({role:'R56_D_SERVICE',sceneIndex:986,rootCount:522,rootFnv32:'cff5624d',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R56_ABC_STORAGE_TOP_VISUAL_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene986'}),
 upperNormal:Object.freeze({role:'R56_2F_NORMAL',sceneIndex:987,rootCount:207,rootFnv32:'b39baeca',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R56_ABC_STORAGE_TOP_VISUAL_2F_NORMAL_WORK_TEST_HOST_HOLD__scene987'}),
 upperService:Object.freeze({role:'R56_2F_SERVICE',sceneIndex:988,rootCount:206,rootFnv32:'26e597e5',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R56_ABC_STORAGE_TOP_VISUAL_2F_SERVICE_WORK_TEST_HOST_HOLD__scene988'}),
});
/**
 * R57 80a53ae6 (CLAUDE-C10-R57-LUMIESTEET-20261201): R56 + PiSko-type two-tube snow guard rows on the CD and AB north
 * slopes near the eave (root 15174), best estimate from the 2026 oblique aerial photo and the 2017 roof documents.
 * Views 989-992. WORK_TEST/HOST_HOLD.
 */
export const C80_R57_WORK_TEST_ID='c80-r57-80a53ae6-d-2f-sc989-sc992-work-test';
export const C80_R57_SOURCE=Object.freeze({
 ...C80_R56_SOURCE,
 glbSha256:'80a53ae690b50166587f7db9cc8926ba5382287c990236dc02e59e00655ea5d9',glbBytes:74784728,
 zipDriveId:'1KX3Pi4XAG9q4CcX0hJKUytYvKkGtlno8',
 zipSha256:'5998ecb2566087e7247c217502295e3af7a748ba91f02b3ea24b00dbd64b5c36',
 baseGlbSha256:C80_R56_SOURCE.glbSha256,
 chainGlbSha256:Object.freeze({...C80_R56_SOURCE.chainGlbSha256,R56:C80_R56_SOURCE.glbSha256}),
 sceneCount:993,nodeCount:15175,meshCount:5593,materialCount:867,accessorCount:12298,bufferViewCount:12305,
 replacedHallRoots:Object.freeze([...C80_R56_SOURCE.replacedHallRoots]),
 extraRootsBoth:Object.freeze([...C80_R56_SOURCE.extraRootsBoth,15174]),
});
export const C80_R57_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R57_D_NORMAL',sceneIndex:989,rootCount:524,rootFnv32:'eea3e4f8',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R57_LUMIESTEET_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene989'}),
 dService:Object.freeze({role:'R57_D_SERVICE',sceneIndex:990,rootCount:523,rootFnv32:'6a3b2c51',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R57_LUMIESTEET_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene990'}),
 upperNormal:Object.freeze({role:'R57_2F_NORMAL',sceneIndex:991,rootCount:207,rootFnv32:'b39baeca',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R57_LUMIESTEET_2F_NORMAL_WORK_TEST_HOST_HOLD__scene991'}),
 upperService:Object.freeze({role:'R57_2F_SERVICE',sceneIndex:992,rootCount:206,rootFnv32:'26e597e5',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R57_LUMIESTEET_2F_SERVICE_WORK_TEST_HOST_HOLD__scene992'}),
});
/**
 * R58 13d6c9c8 (CLAUDE-C11-R58-PARVEKEKOKOAMINEN-20261201): R57 + High kits H74 (H62 balcony tops at floor -50 mm, H66
 * front continuation to floor +1.0 m, H69 open side screens) and H76 dark 2F balcony door leaves (root 15188). Visual only,
 * not walkable, not safety guards. Views 993-996. WORK_TEST/HOST_HOLD.
 */
export const C80_R58_WORK_TEST_ID='c80-r58-13d6c9c8-d-2f-sc993-sc996-work-test';
export const C80_R58_SOURCE=Object.freeze({
 ...C80_R57_SOURCE,
 glbSha256:'13d6c9c8e4ab777eaa0c099d5aad0fd3546d2a824650147cf8be993898300f68',glbBytes:74848912,
 zipDriveId:'1J1qbLr42g5Jpu0ryCaQHePjiqpD8IHJT',
 zipSha256:'1fe4f8651aae31f3dc32a0af652f792a3366c10d047ede0de0ecba17dd0ecbad',
 baseGlbSha256:C80_R57_SOURCE.glbSha256,
 chainGlbSha256:Object.freeze({...C80_R57_SOURCE.chainGlbSha256,R57:C80_R57_SOURCE.glbSha256}),
 sceneCount:997,nodeCount:15189,meshCount:5606,materialCount:867,accessorCount:12324,bufferViewCount:12331,
 replacedHallRoots:Object.freeze([...C80_R57_SOURCE.replacedHallRoots]),
 extraRootsBoth:Object.freeze([...C80_R57_SOURCE.extraRootsBoth,15188]),
});
export const C80_R58_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R58_D_NORMAL',sceneIndex:993,rootCount:525,rootFnv32:'57f91bc4',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R58_PARVEKKEET_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene993'}),
 dService:Object.freeze({role:'R58_D_SERVICE',sceneIndex:994,rootCount:524,rootFnv32:'40053cdf',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R58_PARVEKKEET_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene994'}),
 upperNormal:Object.freeze({role:'R58_2F_NORMAL',sceneIndex:995,rootCount:207,rootFnv32:'b39baeca',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R58_PARVEKKEET_2F_NORMAL_WORK_TEST_HOST_HOLD__scene995'}),
 upperService:Object.freeze({role:'R58_2F_SERVICE',sceneIndex:996,rootCount:206,rootFnv32:'26e597e5',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R58_PARVEKKEET_2F_SERVICE_WORK_TEST_HOST_HOLD__scene996'}),
});
// R58 successor with H17 underside and H18 glazing COW branches.
export const C80_R58_H17_H18_WORK_TEST_ID = 'c80-r58-h17-h18-8bd26e0b-d-2f-sc1001-sc1004-work-test';
export const C80_R58_H17_H18_SOURCE = Object.freeze({
  ...C80_R58_SOURCE,
  glbSha256: '8bd26e0be8f6e5a170b549d22c889df9cbf75ab0ab22f1ac8d06bf0199c4bb68',
  glbBytes: 74965656,
  zipDriveId: null,
  zipSha256: null,
  baseGlbSha256: C80_R58_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R58_SOURCE.chainGlbSha256, R58: C80_R58_SOURCE.glbSha256 }),
  sceneCount: 1005,
  nodeCount: 15207,
  meshCount: 5610,
  materialCount: 868,
  accessorCount: 12327,
  bufferViewCount: 12334,
  replacedHallRoots: Object.freeze([...C80_R58_SOURCE.replacedHallRoots, 15111, 14935, 14759, 14539, 14560, 14581]),
  extraRootsBoth: Object.freeze([
    ...C80_R58_SOURCE.extraRootsBoth.filter(root => ![15111, 14935, 14759, 14539, 14560, 14581].includes(root)),
    15192, 15196, 15200, 15202, 15204, 15206,
  ]),
});
export const C80_R58_H17_H18_VIEWS = Object.freeze({
  dNormal: Object.freeze({
    role: 'R58_H17_H18_D_NORMAL', sceneIndex: 1001, rootCount: 525, rootFnv32: 'c7ad0d5d',
    floor: 'BOTH', plexi: true, label: 'D normaali',
    name: 'Ylisrinne_R58_H17_H18_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene1001',
  }),
  dService: Object.freeze({
    role: 'R58_H17_H18_D_SERVICE', sceneIndex: 1002, rootCount: 524, rootFnv32: '7427669e',
    floor: 'BOTH', plexi: false, label: 'D huolto',
    name: 'Ylisrinne_R58_H17_H18_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene1002',
  }),
  upperNormal: Object.freeze({
    role: 'R58_H17_H18_2F_NORMAL', sceneIndex: 1003, rootCount: 207, rootFnv32: 'b39baeca',
    floor: '2F', plexi: true, label: 'Yläkerta normaali',
    name: 'Ylisrinne_R58_H17_H18_2F_NORMAL_WORK_TEST_HOST_HOLD__scene1003',
  }),
  upperService: Object.freeze({
    role: 'R58_H17_H18_2F_SERVICE', sceneIndex: 1004, rootCount: 206, rootFnv32: '26e597e5',
    floor: '2F', plexi: false, label: 'Yläkerta huolto',
    name: 'Ylisrinne_R58_H17_H18_2F_SERVICE_WORK_TEST_HOST_HOLD__scene1004',
  }),
});

/**
 * R60 511d65c5 (GPT6-SOL-R60-VISIBLE-20261201, HIGH-QA-R59): R59 8bd26e0b + six visible fixes: D1F 33 centre feeds
 * boxed (15240), 2F duplicate segments removed (15245), wall-routed JK/PK supply (15250), IV2 collector above the
 * ceiling (in 15250), single D1F ceiling without the 0.34 m2 overlap (15246), 1974 WW74 sewer only in service views
 * (15248 normal). Views 1005-1008. WORK_TEST/HOST_HOLD.
 */
export const C80_R60_WORK_TEST_ID='c80-r60-511d65c5-d-2f-sc1005-sc1008-work-test';
export const C80_R60_SOURCE=Object.freeze({
 ...C80_R58_H17_H18_SOURCE,
 glbSha256:'511d65c531a633554080613eea775c2d910641e759e30b7b72b151469b1c121c',glbBytes:75506000,
 zipDriveId:'1jhhbqI4RMp_0DVpctWrDk5oyB3C9dJDW',
 zipSha256:'63dd26709f6f86140488ad6a15146e515089a4776e57f48ae6fb4b15922fb60e',
 baseGlbSha256:C80_R58_H17_H18_SOURCE.glbSha256,
 chainGlbSha256:Object.freeze({...C80_R58_H17_H18_SOURCE.chainGlbSha256,R59:C80_R58_H17_H18_SOURCE.glbSha256}),
 sceneCount:1009,nodeCount:15251,meshCount:5650,materialCount:868,accessorCount:12447,bufferViewCount:12454,
 // 12261 (1974 WW74) stays in the service views; the normal views use 15248 instead.
 replacedHallRoots:Object.freeze([...C80_R58_H17_H18_SOURCE.replacedHallRoots,13978,14148,14348,14349]),
 extraRoots:Object.freeze([...(C80_R58_H17_H18_SOURCE.extraRoots??[]).filter(x=>x!==14349),15245]),
 electricalNetworkRoots:Object.freeze([15240,15245]),
 extraRootsBoth:Object.freeze([...C80_R58_H17_H18_SOURCE.extraRootsBoth.filter(x=>![12261,13978,14148,14348,14349].includes(x)),15240,15245,15246,15250]),
});
export const C80_R60_VIEWS=Object.freeze({
 dNormal:Object.freeze({role:'R60_D_NORMAL',sceneIndex:1005,rootCount:525,rootFnv32:'e5cd0a28',
  floor:'BOTH',plexi:true,label:'D normaali',name:'Ylisrinne_R60_TALOTEKNIIKKA_KATTO_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene1005'}),
 dService:Object.freeze({role:'R60_D_SERVICE',sceneIndex:1006,rootCount:524,rootFnv32:'8899876c',
  floor:'BOTH',plexi:false,label:'D huolto',name:'Ylisrinne_R60_TALOTEKNIIKKA_KATTO_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene1006'}),
 upperNormal:Object.freeze({role:'R60_2F_NORMAL',sceneIndex:1007,rootCount:207,rootFnv32:'bc481e4a',
  floor:'2F',plexi:true,label:'Yläkerta normaali',name:'Ylisrinne_R60_TALOTEKNIIKKA_KATTO_2F_NORMAL_WORK_TEST_HOST_HOLD__scene1007'}),
 upperService:Object.freeze({role:'R60_2F_SERVICE',sceneIndex:1008,rootCount:206,rootFnv32:'28099c65',
  floor:'2F',plexi:false,label:'Yläkerta huolto',name:'Ylisrinne_R60_TALOTEKNIIKKA_KATTO_2F_SERVICE_WORK_TEST_HOST_HOLD__scene1008'}),
});
/** R61: R60 with the D1F IV2 ceiling penetration and three 2F cable interferences resolved in the model. */
export const C80_R61_WORK_TEST_ID = 'c80-r61-7623243b-d-2f-sc1009-sc1012-work-test';
export const C80_R61_SOURCE = Object.freeze({
  ...C80_R60_SOURCE,
  glbSha256: '7623243b0f1c3deb347cc2b2245e23f72df74035423258edf183bd8f2060ad27',
  glbBytes: 75_676_016,
  zipDriveId: null,
  zipSha256: 'cb2725f253c26ba9e86299a20b1056c5be023f3925c51c99bdf2be76abb6279d',
  baseGlbSha256: C80_R60_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R60_SOURCE.chainGlbSha256, R60: C80_R60_SOURCE.glbSha256 }),
  sceneCount: 1013, nodeCount: 15257, meshCount: 5654, materialCount: 868, accessorCount: 12459, bufferViewCount: 12466,
  replacedHallRoots: Object.freeze([...C80_R60_SOURCE.replacedHallRoots, 13902, 15245, 15250]),
  extraRoots: Object.freeze(C80_R60_SOURCE.extraRoots.map(node => node === 15245 ? 15256 : node)),
  electricalNetworkRoots: Object.freeze([15240, 15256]),
  extraRootsBoth: Object.freeze([
    ...C80_R60_SOURCE.extraRootsBoth.filter(node => ![15245, 15250].includes(node)),
    15251, 15253, 15256,
  ]),
});
export const C80_R61_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R60_VIEWS.dNormal, role: 'R61_D_NORMAL', sceneIndex: 1009,
    rootCount: 525, rootFnv32: 'ff5a2f05',
    name: 'Ylisrinne_R61_IV2_KAAPELIT_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene1009' }),
  dService: Object.freeze({ ...C80_R60_VIEWS.dService, role: 'R61_D_SERVICE', sceneIndex: 1010,
    rootCount: 524, rootFnv32: 'f07006c1',
    name: 'Ylisrinne_R61_IV2_KAAPELIT_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene1010' }),
  upperNormal: Object.freeze({ ...C80_R60_VIEWS.upperNormal, role: 'R61_2F_NORMAL', sceneIndex: 1011,
    rootCount: 207, rootFnv32: 'cb90c3cf',
    name: 'Ylisrinne_R61_IV2_KAAPELIT_2F_NORMAL_WORK_TEST_HOST_HOLD__scene1011' }),
  upperService: Object.freeze({ ...C80_R60_VIEWS.upperService, role: 'R61_2F_SERVICE', sceneIndex: 1012,
    rootCount: 206, rootFnv32: '38a250f8',
    name: 'Ylisrinne_R61_IV2_KAAPELIT_2F_SERVICE_WORK_TEST_HOST_HOLD__scene1012' }),
});

// R101 received as one WORK_TEST view family (H74 visual option A).
export const C80_R101_WORK_TEST_ID = 'c80-r101-7b5370f0-d-2f-sc4201-sc4204-work-test';
export const C80_R101_SOURCE = Object.freeze({
  ...C80_R61_SOURCE,
  glbSha256: '7b5370f0c10b2883df5690464e5b6dc628c9115d8d3633180d38d2914b7a8740',
  glbBytes: 81_322_484,
  zipSha256: '270bda8071060db54498833fc8370feb2c54838db68f1d5b1b8d9f33e1d0f792',
  baseGlbSha256: '2fce7e99375ce36837c57ef2b2759b1bd5c143e90cf88210635464614ab48871',
  chainGlbSha256: Object.freeze({
    ...C80_R61_SOURCE.chainGlbSha256,
    R61: C80_R61_SOURCE.glbSha256,
    R96: '2fce7e99375ce36837c57ef2b2759b1bd5c143e90cf88210635464614ab48871',
  }),
  sceneCount: 1163, nodeCount: 15396, meshCount: 5751, materialCount: 885, accessorCount: 12680, bufferViewCount: 12687,
  replacedHallRoots: Object.freeze([...C80_R61_SOURCE.replacedHallRoots, 14509, 14514, 14515]),
  extraRoots: Object.freeze([
    ...C80_R61_SOURCE.extraRoots.map(id => id === 14509 ? 15317 : id),
    15307, 15308, 15312, 15313, 15314, 15328, 15351, 15373, 15379,
  ]),
  extraRootsBoth: Object.freeze([
    ...C80_R61_SOURCE.extraRootsBoth.map(id => id === 14514 ? 15280 : id === 14515 ? 15277 : id),
    15318, 15329, 15330, 15331, 15358, 15395,
  ]),
});
export const C80_R101_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R61_VIEWS.dNormal, role: 'R101_D_NORMAL', sceneIndex: 1155,
    rootCount: 552, rootFnv32: 'b54b2d1b',
    name: 'Ylisrinne_R101_D1F_HELA_PHOTO_SIDE_WORK_TEST_HOST_HOLD__scene4201' }),
  dService: Object.freeze({ ...C80_R61_VIEWS.dService, role: 'R101_D_SERVICE', sceneIndex: 1156,
    rootCount: 551, rootFnv32: 'f5f0577e',
    name: 'Ylisrinne_R101_D1F_HELA_PHOTO_SIDE_WORK_TEST_HOST_HOLD__scene4202' }),
  upperNormal: Object.freeze({ ...C80_R61_VIEWS.upperNormal, role: 'R101_2F_NORMAL', sceneIndex: 1157,
    rootCount: 211, rootFnv32: '9337068a',
    name: 'Ylisrinne_R101_D1F_HELA_PHOTO_SIDE_WORK_TEST_HOST_HOLD__scene4203' }),
  upperService: Object.freeze({ ...C80_R61_VIEWS.upperService, role: 'R101_2F_SERVICE', sceneIndex: 1158,
    rootCount: 210, rootFnv32: '67a10067',
    name: 'Ylisrinne_R101_D1F_HELA_PHOTO_SIDE_WORK_TEST_HOST_HOLD__scene4204' }),
});

/**
 * R102 f7ea8d32 (Claude 6.12.2026): owner's photo-card approvals on top of the R101 cofit head 9501 (8e7432ba).
 * Kept: H6 D/C brown band + C330 (K3), H8 A/B 2F band (K2), H11 D1F terrace door (K4), fine D fence (K5),
 * H3 single curved C/D-north downpipe (K6). Reverted to R101: H16 fascia (K1 rejected), WP3 balcony glass (no card),
 * H26 terrain alpha (K8 rejected). Added: kitchen wall lamp -75 mm (K7), terrain, soil and contours lowered under A-C decks (K8).
 * Decisions: Drive doc 1bpnEqRmrQZm_Z11hJlzzhskv6E7QX8jMjNhB0-sNhps. WORK_TEST/HOST_HOLD.
 */
export const C80_R102_WORK_TEST_ID = 'c80-r102-f7ea8d32-d-2f-sc10201-sc10204-work-test';
export const C80_R102_SOURCE = Object.freeze({
  ...C80_R101_SOURCE,
  glbSha256: 'f7ea8d3248cbe17c438310829bbfd445b1b12b54e31de33d3445daf5575b0e44',
  glbBytes: 84_015_256,
  baseGlbSha256: '8e7432ba21d9b6a6ffc136b6e4a8cbb4b48dd52cfc20898a960d748ffcd5cbae',
  chainGlbSha256: Object.freeze({ ...C80_R101_SOURCE.chainGlbSha256, R101: C80_R101_SOURCE.glbSha256,
    R101_9501: '8e7432ba21d9b6a6ffc136b6e4a8cbb4b48dd52cfc20898a960d748ffcd5cbae' }),
  sceneCount: 1199, nodeCount: 15598, meshCount: 5823, materialCount: 897, accessorCount: 12808, bufferViewCount: 12815,
  envelopeRoot: 15587,
  replacedHallRoots: Object.freeze([...C80_R101_SOURCE.replacedHallRoots, 14392, 14494, 15395, 15317, 7660]),
  extraRoots: Object.freeze(C80_R101_SOURCE.extraRoots.map(id => id === 15317 ? 15593 : id)),
  extraRootsBoth: Object.freeze([
    ...C80_R101_SOURCE.extraRootsBoth.map(id => id === 15395 ? 15573 : id),
    15584, 15555, 15596, 15597, 15406, 15407, 15408, 15409, 15410, 15411, 15412, 15413, 15574, 15575, 15576, 15579, 15580, 15581,
  ]),
});
export const C80_R102_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R101_VIEWS.dNormal, role: 'R102_D_NORMAL', sceneIndex: 1195, rootCount: 565, rootFnv32: '3ee15e17',
    name: 'Ylisrinne_R102_OMISTAJAN_KUVAHYVAKSYNNAT_K2_K8_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene10201' }),
  dService: Object.freeze({ ...C80_R101_VIEWS.dService, role: 'R102_D_SERVICE', sceneIndex: 1196, rootCount: 564, rootFnv32: 'f59aa4d6',
    name: 'Ylisrinne_R102_OMISTAJAN_KUVAHYVAKSYNNAT_K2_K8_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene10202' }),
  upperNormal: Object.freeze({ ...C80_R101_VIEWS.upperNormal, role: 'R102_2F_NORMAL', sceneIndex: 1197, rootCount: 214, rootFnv32: '7c7e89bf',
    name: 'Ylisrinne_R102_OMISTAJAN_KUVAHYVAKSYNNAT_K2_K8_2F_NORMAL_WORK_TEST_HOST_HOLD__scene10203' }),
  upperService: Object.freeze({ ...C80_R101_VIEWS.upperService, role: 'R102_2F_SERVICE', sceneIndex: 1198, rootCount: 213, rootFnv32: 'c6aceee0',
    name: 'Ylisrinne_R102_OMISTAJAN_KUVAHYVAKSYNNAT_K2_K8_2F_SERVICE_WORK_TEST_HOST_HOLD__scene10204' }),
});

/**
 * R103 adc66020 (Claude 6.12.2026): owner's production observations on R102 (Drive doc 1bpnEqRmrQZm_Z11hJlzzhskv6E7QX8jMjNhB0-sNhps).
 * One curved downpipe per outlet like approved K6 (R86 duplicates 15360-15363 and swan necks removed); D L-step board ends at
 * the wall corner; terrain lowered also between decks and walls; party walls opaque white, A east end white, D west gable light;
 * plinth meets wall bottom and reaches below grade; R46 dark eave band behind the D frieze removed (double eave); north upper band
 * white boarding; A-C 2F balconies copied from D (glazing, fronts, rail, frieze, soffit, end panel). WORK_TEST/HOST_HOLD.
 */
export const C80_R103_WORK_TEST_ID = 'c80-r103-adc66020-d-2f-sc10301-sc10304-work-test';
const R103_REPLACED = Object.freeze({15587:15699,13853:15611,14583:15617,15116:15618,15132:15700,15188:15701,15358:15695,15596:15606,15597:15607,15281:15608,15283:15609,15285:15610,12547:15602,12548:15603,14088:15614,14417:15615});
export const C80_R103_SOURCE = Object.freeze({
  ...C80_R102_SOURCE,
  glbSha256: 'adc660200e8af75f895b733dc64ae3e4f2e4499cc438811d1c49d9b12dbafdf9',
  glbBytes: 86_059_472,
  baseGlbSha256: C80_R102_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R102_SOURCE.chainGlbSha256, R102: C80_R102_SOURCE.glbSha256 }),
  sceneCount: 1203, nodeCount: 15702, meshCount: 5844, materialCount: 897, accessorCount: 12849, bufferViewCount: 12856,
  envelopeRoot: 15699,
  replacedHallRoots: Object.freeze([...C80_R102_SOURCE.replacedHallRoots, ...Object.keys(R103_REPLACED).map(Number), 15329, 15330, 15331, 15360, 15361, 15362, 15363]),
  extraRoots: C80_R102_SOURCE.extraRoots,
  extraRootsBoth: Object.freeze([
    ...C80_R102_SOURCE.extraRootsBoth.filter(id => ![15329, 15330, 15331].includes(id)).map(id => R103_REPLACED[id] ?? id),
    15598, 15599, 15600, 15601, 15602, 15603, 15608, 15609, 15610, 15614, 15615, 15616,
  ]),
});
export const C80_R103_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R102_VIEWS.dNormal, role: 'R103_D_NORMAL', sceneIndex: 1199, rootCount: 638, rootFnv32: '77f0ebc6',
    name: 'Ylisrinne_R103_OMISTAJAN_HAVAINNOT_6_12_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene10301' }),
  dService: Object.freeze({ ...C80_R102_VIEWS.dService, role: 'R103_D_SERVICE', sceneIndex: 1200, rootCount: 637, rootFnv32: 'dd121db1',
    name: 'Ylisrinne_R103_OMISTAJAN_HAVAINNOT_6_12_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene10302' }),
  upperNormal: Object.freeze({ ...C80_R102_VIEWS.upperNormal, role: 'R103_2F_NORMAL', sceneIndex: 1201, rootCount: 214, rootFnv32: '7c7e89bf',
    name: 'Ylisrinne_R103_OMISTAJAN_HAVAINNOT_6_12_2F_NORMAL_WORK_TEST_HOST_HOLD__scene10303' }),
  upperService: Object.freeze({ ...C80_R102_VIEWS.upperService, role: 'R103_2F_SERVICE', sceneIndex: 1202, rootCount: 213, rootFnv32: 'c6aceee0',
    name: 'Ylisrinne_R103_OMISTAJAN_HAVAINNOT_6_12_2F_SERVICE_WORK_TEST_HOST_HOLD__scene10304' }),
});

/**
 * R104 1cb5e6ab (Claude 6.12.2026): owner observations on R103 (H-R103-1..7) and Sol photo cards V1-V5 (owner approved 14.40).
 * Terrain smooth normals; D west gable brown again; D plinth straight; downpipes end in gutter wells (R31 roof-water profile) and the
 * SW temporary gutter; south fronts/frieze/glazing continuous to party lines; dark soffits, white fascia, rafter tails; north upper
 * board-and-batten; kitchen worktop to the tall unit; V1 fence, V2 roof boxes, V3 water post, V4 window sill, V5 ceiling joints.
 */
export const C80_R104_WORK_TEST_ID = 'c80-r104-1cb5e6ab-d-2f-sc10401-sc10404-work-test';
const R104_REPLACED = Object.freeze({"15584": 15914, "9003": 15815, "15606": 15915, "14480": 15909, "10564": 15817, "10565": 15818, "14424": 15908, "10567": 15820, "10568": 15821, "10569": 15822, "10570": 15823, "10571": 15824, "10572": 15825, "10573": 15826, "10574": 15827, "10575": 15828, "10576": 15829, "10577": 15830, "10578": 15831, "10579": 15832, "10580": 15833, "10581": 15834, "10582": 15835, "10583": 15836, "10584": 15837, "10585": 15838, "10586": 15839, "10587": 15840, "10588": 15841, "10589": 15842, "10590": 15843, "10591": 15844, "10592": 15845, "10593": 15846, "10594": 15847, "10595": 15848, "10596": 15849, "10597": 15850, "10598": 15851, "10599": 15852, "10600": 15853, "10601": 15854, "10602": 15855, "10603": 15856, "10604": 15857, "10605": 15858, "10606": 15859, "10607": 15860, "10608": 15861, "10609": 15862, "10610": 15863, "10611": 15864, "10612": 15865, "10613": 15866, "10614": 15867, "10615": 15868, "10616": 15869, "10617": 15870, "10618": 15871, "10619": 15872, "10620": 15873, "10621": 15874, "10622": 15875, "10623": 15876, "10624": 15877, "10625": 15878, "10626": 15879, "10627": 15880, "10628": 15881, "10629": 15882, "10630": 15883, "10631": 15884, "10632": 15885, "10633": 15886, "10634": 15887, "10635": 15888, "10636": 15889, "10637": 15890, "10638": 15891, "10639": 15892, "10640": 15893, "10641": 15894, "10642": 15895, "10643": 15896, "10644": 15897, "10645": 15898, "10646": 15899, "10647": 15900, "10648": 15901, "10649": 15902, "10650": 15903, "10651": 15904, "10652": 15905, "10653": 15906, "10654": 15907, "15314": 15916, "15695": 15917, "15699": 15919, "15618": 15792, "15608": 15786, "15609": 15787, "15610": 15788, "15574": 15795, "15575": 15796, "15576": 15797, "15579": 15798, "15580": 15799, "15581": 15800, "15620": 15711, "15621": 15712, "15622": 15713, "15623": 15714, "15624": 15715, "15625": 15716, "15626": 15717, "15627": 15718, "15628": 15719, "15629": 15720, "15630": 15721, "15631": 15722, "15632": 15723, "15633": 15724, "15634": 15725, "15635": 15726, "15636": 15727, "15637": 15728, "15638": 15729, "15639": 15730, "15640": 15731, "15641": 15732, "15642": 15733, "15643": 15734, "15644": 15735, "15645": 15736, "15646": 15737, "15647": 15738, "15648": 15739, "15649": 15740, "15650": 15741, "15651": 15742, "15652": 15743, "15653": 15744, "15654": 15745, "15655": 15746, "15656": 15747, "15657": 15748, "15658": 15749, "15659": 15750, "15660": 15751, "15661": 15752, "15662": 15753, "15663": 15754, "15664": 15755, "15665": 15756, "15666": 15757, "15667": 15758, "15668": 15759, "15669": 15760, "15670": 15761, "15671": 15762, "15672": 15763, "15673": 15764, "15674": 15765, "15675": 15766, "15676": 15767, "15677": 15768, "15678": 15769, "15679": 15770, "15680": 15771, "15681": 15772, "15682": 15773, "15683": 15774, "15684": 15775, "15685": 15776, "15686": 15777, "15687": 15778, "15688": 15779, "15689": 15780, "15690": 15781, "15691": 15782, "15692": 15783, "15693": 15784, "15694": 15785});
export const C80_R104_SOURCE = Object.freeze({
  ...C80_R103_SOURCE,
  glbSha256: '1cb5e6ab6f3849062ab1ae26eb68b242222beff149f8d7e299885c96615cec25',
  glbBytes: 87_867_472,
  baseGlbSha256: C80_R103_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R103_SOURCE.chainGlbSha256, R103: C80_R103_SOURCE.glbSha256 }),
  sceneCount: 1207, nodeCount: 15920, meshCount: 6054, materialCount: 898, accessorCount: 13147, bufferViewCount: 13154,
  envelopeRoot: 15919,
  replacedHallRoots: Object.freeze([...C80_R103_SOURCE.replacedHallRoots, ...Object.keys(R104_REPLACED).map(Number), 14426, 15598, 15599, 15600, 15601]),
  extraRoots: Object.freeze(C80_R103_SOURCE.extraRoots.map(id => R104_REPLACED[id] ?? id)),
  extraRootsBoth: Object.freeze([
    ...C80_R103_SOURCE.extraRootsBoth.filter(id => ![15598, 15599, 15600, 15601].includes(id)).map(id => R104_REPLACED[id] ?? id),
    15704, 15705, 15706, 15707, 15708, 15709, 15710, 15791, 15793, 15814, 15910, 15911,
  ]),
});
export const C80_R104_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R103_VIEWS.dNormal, role: 'R104_D_NORMAL', sceneIndex: 1203, rootCount: 645, rootFnv32: '8ae7f539',
    name: 'Ylisrinne_R104_HAVAINNOT_JA_KORTIT_V1_V5_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene10401' }),
  dService: Object.freeze({ ...C80_R103_VIEWS.dService, role: 'R104_D_SERVICE', sceneIndex: 1204, rootCount: 644, rootFnv32: '44315dfa',
    name: 'Ylisrinne_R104_HAVAINNOT_JA_KORTIT_V1_V5_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene10402' }),
  upperNormal: Object.freeze({ ...C80_R103_VIEWS.upperNormal, role: 'R104_2F_NORMAL', sceneIndex: 1205, rootCount: 214, rootFnv32: '5c28d62d',
    name: 'Ylisrinne_R104_HAVAINNOT_JA_KORTIT_V1_V5_2F_NORMAL_WORK_TEST_HOST_HOLD__scene10403' }),
  upperService: Object.freeze({ ...C80_R103_VIEWS.upperService, role: 'R104_2F_SERVICE', sceneIndex: 1206, rootCount: 213, rootFnv32: '7661c81a',
    name: 'Ylisrinne_R104_HAVAINNOT_JA_KORTIT_V1_V5_2F_SERVICE_WORK_TEST_HOST_HOLD__scene10404' }),
});

/**
 * R105 b30d0890 (Claude 6.12.2026): owner observations on R104 (H-R104-1..7, 15.27) and Sol V6.
 * D/C fence bays horizontal; Merika Elegance 1790RS gutter wells against the plinth with the downpipe outlets inside the
 * basket; north brown bands continuous over the party lines with one brown tone; south fronts meet at the party lines;
 * D terrace west brick faces wound outwards (storey cut); MJ56 heater clearance guides out; C/B and B/A yard divisions.
 */
export const C80_R105_WORK_TEST_ID = 'c80-r105-b30d0890-d-2f-sc10501-sc10504-work-test';
const R105_REPLACED = Object.freeze({"6519": 15999, "6524": 15998, "15711": 15948, "15712": 15949, "15713": 15950, "15714": 15951, "15715": 15952, "15716": 15953, "15717": 15954, "15718": 15955, "15719": 15956, "15720": 15957, "15721": 15958, "15722": 15959, "15723": 15960, "15724": 15961, "15725": 15962, "15726": 15963, "15727": 15964, "15728": 15965, "15729": 15966, "15730": 15967, "15731": 15968, "15732": 15969, "15733": 15970, "15734": 15971, "15735": 15972, "15761": 15973, "15762": 15974, "15763": 15975, "15764": 15976, "15765": 15977, "15766": 15978, "15767": 15979, "15768": 15980, "15769": 15981, "15770": 15982, "15771": 15983, "15772": 15984, "15773": 15985, "15774": 15986, "15775": 15987, "15776": 15988, "15777": 15989, "15778": 15990, "15779": 15991, "15780": 15992, "15781": 15993, "15782": 15994, "15783": 15995, "15784": 15996, "15785": 15997, "15795": 15920, "15796": 15921, "15797": 15922, "15798": 15923, "15799": 15924, "15800": 15925, "15914": 16003, "15919": 16005});
export const C80_R105_SOURCE = Object.freeze({
  ...C80_R104_SOURCE,
  glbSha256: 'b30d0890dfa44bd05e010c8f2798b73d141195ea788c3b24750fc7b92fe5d00e',
  glbBytes: 89_780_588,
  baseGlbSha256: C80_R104_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R104_SOURCE.chainGlbSha256, R104: C80_R104_SOURCE.glbSha256 }),
  sceneCount: 1211, nodeCount: 16006, meshCount: 6135, materialCount: 901, accessorCount: 13423, bufferViewCount: 13430,
  envelopeRoot: 16005,
  replacedHallRoots: Object.freeze([...C80_R104_SOURCE.replacedHallRoots, ...Object.keys(R105_REPLACED).map(Number), 11945, 15706, 15707, 15708, 15709]),
  extraRoots: Object.freeze(C80_R104_SOURCE.extraRoots.map(id => R105_REPLACED[id] ?? id)),
  extraRootsBoth: Object.freeze([
    ...C80_R104_SOURCE.extraRootsBoth.filter(id => ![15706, 15707, 15708, 15709].includes(id)).map(id => R105_REPLACED[id] ?? id),
    15939, 15940, 15941, 15942, 15944, 15945, 15946, 15947, 16000,
  ]),
  extraRootsUpper: Object.freeze((C80_R104_SOURCE.extraRootsUpper ?? []).map(id => R105_REPLACED[id] ?? id)),
});
export const C80_R105_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R104_VIEWS.dNormal, role: 'R105_D_NORMAL', sceneIndex: 1207, rootCount: 649, rootFnv32: '59e6289c',
    name: 'Ylisrinne_R105_HAVAINNOT_R104_JA_V6_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene10501' }),
  dService: Object.freeze({ ...C80_R104_VIEWS.dService, role: 'R105_D_SERVICE', sceneIndex: 1208, rootCount: 648, rootFnv32: '084370a1',
    name: 'Ylisrinne_R105_HAVAINNOT_R104_JA_V6_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene10502' }),
  upperNormal: Object.freeze({ ...C80_R104_VIEWS.upperNormal, role: 'R105_2F_NORMAL', sceneIndex: 1209, rootCount: 214, rootFnv32: '2e2fece5',
    name: 'Ylisrinne_R105_HAVAINNOT_R104_JA_V6_2F_NORMAL_WORK_TEST_HOST_HOLD__scene10503' }),
  upperService: Object.freeze({ ...C80_R104_VIEWS.upperService, role: 'R105_2F_SERVICE', sceneIndex: 1210, rootCount: 213, rootFnv32: 'fd3b5df2',
    name: 'Ylisrinne_R105_HAVAINNOT_R104_JA_V6_2F_SERVICE_WORK_TEST_HOST_HOLD__scene10504' }),
});

/**
 * R106 f800f402 (Claude 6.12.2026): Sol photo cards V11-V15 "muuta malliin" items (summary 17iU1xJnK7cLLte6B9nsH_U1ph3zbAX3-WnlQZl4FcFA).
 * North band 550 mm with six boards and the D plate; NW gutter-well outlet along the wall; south lower balcony face
 * ~11 boards; low pyramid caps on the D/C main fence posts; C/B and B/A yard divisions follow the ground (owner 16.55).
 */
export const C80_R106_WORK_TEST_ID = 'c80-r106-f800f402-d-2f-sc10601-sc10604-work-test';
const R106_REPLACED = Object.freeze({"15939": 16007, "16000": 16010});
export const C80_R106_SOURCE = Object.freeze({
  ...C80_R105_SOURCE,
  glbSha256: 'f800f40269feb4c04a8aca31cd1a93796a86228d97f872db30ea5c8564775c0d',
  glbBytes: 90_185_492,
  baseGlbSha256: C80_R105_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R105_SOURCE.chainGlbSha256, R105: C80_R105_SOURCE.glbSha256 }),
  sceneCount: 1215, nodeCount: 16011, meshCount: 6140, materialCount: 901, accessorCount: 13477, bufferViewCount: 13484,
  replacedHallRoots: Object.freeze([...C80_R105_SOURCE.replacedHallRoots, ...Object.keys(R106_REPLACED).map(Number)]),
  extraRoots: Object.freeze(C80_R105_SOURCE.extraRoots.map(id => R106_REPLACED[id] ?? id)),
  extraRootsBoth: Object.freeze([...C80_R105_SOURCE.extraRootsBoth.map(id => R106_REPLACED[id] ?? id), 16006, 16008, 16009]),
  extraRootsUpper: Object.freeze((C80_R105_SOURCE.extraRootsUpper ?? []).map(id => R106_REPLACED[id] ?? id)),
});
export const C80_R106_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R105_VIEWS.dNormal, role: 'R106_D_NORMAL', sceneIndex: 1211, rootCount: 652, rootFnv32: 'df871523',
    name: 'Ylisrinne_R106_SOL_V11_V15_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene10601' }),
  dService: Object.freeze({ ...C80_R105_VIEWS.dService, role: 'R106_D_SERVICE', sceneIndex: 1212, rootCount: 651, rootFnv32: '33152d28',
    name: 'Ylisrinne_R106_SOL_V11_V15_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene10602' }),
  upperNormal: Object.freeze({ ...C80_R105_VIEWS.upperNormal, role: 'R106_2F_NORMAL', sceneIndex: 1213, rootCount: 214, rootFnv32: '2e2fece5',
    name: 'Ylisrinne_R106_SOL_V11_V15_2F_NORMAL_WORK_TEST_HOST_HOLD__scene10603' }),
  upperService: Object.freeze({ ...C80_R105_VIEWS.upperService, role: 'R106_2F_SERVICE', sceneIndex: 1214, rootCount: 213, rootFnv32: 'fd3b5df2',
    name: 'Ylisrinne_R106_SOL_V11_V15_2F_SERVICE_WORK_TEST_HOST_HOLD__scene10604' }),
});

/**
 * R107 4cdf7579 (Claude 6.12.2026): owner observations on R106 (17.21). C/B and B/A fences with the D/C elements from the
 * party-wall ends; rafter tails behind the fascia; north band under the eave brown; brown runs to the gable cladding;
 * balcony glazing ends at the party wall.
 */
export const C80_R107_WORK_TEST_ID = 'c80-r107-4cdf7579-d-2f-sc10701-sc10704-work-test';
const R107_REPLACED = Object.freeze({"15791": 16013, "15793": 16014, "15947": 16015, "15948": 16017, "15949": 16018, "15950": 16019, "15951": 16020, "15952": 16021, "15953": 16022, "15955": 16023, "15956": 16024, "15959": 16025, "15960": 16026, "15961": 16027, "15962": 16028, "15963": 16029, "15964": 16030, "15965": 16031, "15966": 16032, "15973": 16033, "15974": 16034, "15975": 16035, "15976": 16036, "15977": 16037, "15978": 16038, "15980": 16039, "15981": 16040, "15984": 16041, "15985": 16042, "15986": 16043, "15987": 16044, "15988": 16045, "15989": 16046, "15990": 16047, "15991": 16048});
export const C80_R107_SOURCE = Object.freeze({
  ...C80_R106_SOURCE,
  glbSha256: '4cdf75795eb4d62a0c1de34b35063aec378a051104ed5a36d5171b9cc08a6834',
  glbBytes: 90_480_524,
  baseGlbSha256: C80_R106_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R106_SOURCE.chainGlbSha256, R106: C80_R106_SOURCE.glbSha256 }),
  sceneCount: 1219, nodeCount: 16049, meshCount: 6178, materialCount: 901, accessorCount: 13611, bufferViewCount: 13618,
  replacedHallRoots: Object.freeze([...C80_R106_SOURCE.replacedHallRoots, ...Object.keys(R107_REPLACED).map(Number), 16010]),
  extraRoots: Object.freeze(C80_R106_SOURCE.extraRoots.map(id => R107_REPLACED[id] ?? id)),
  extraRootsBoth: Object.freeze([...C80_R106_SOURCE.extraRootsBoth.filter(id => id !== 16010).map(id => R107_REPLACED[id] ?? id), 16011, 16012, 16016]),
  extraRootsUpper: Object.freeze((C80_R106_SOURCE.extraRootsUpper ?? []).map(id => R107_REPLACED[id] ?? id)),
});
export const C80_R107_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R106_VIEWS.dNormal, role: 'R107_D_NORMAL', sceneIndex: 1215, rootCount: 654, rootFnv32: '3cc7764f',
    name: 'Ylisrinne_R107_HAVAINNOT_R106_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene10701' }),
  dService: Object.freeze({ ...C80_R106_VIEWS.dService, role: 'R107_D_SERVICE', sceneIndex: 1216, rootCount: 653, rootFnv32: 'b6f5ac60',
    name: 'Ylisrinne_R107_HAVAINNOT_R106_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene10702' }),
  upperNormal: Object.freeze({ ...C80_R106_VIEWS.upperNormal, role: 'R107_2F_NORMAL', sceneIndex: 1217, rootCount: 214, rootFnv32: '2e2fece5',
    name: 'Ylisrinne_R107_HAVAINNOT_R106_2F_NORMAL_WORK_TEST_HOST_HOLD__scene10703' }),
  upperService: Object.freeze({ ...C80_R106_VIEWS.upperService, role: 'R107_2F_SERVICE', sceneIndex: 1218, rootCount: 213, rootFnv32: 'fd3b5df2',
    name: 'Ylisrinne_R107_HAVAINNOT_R106_2F_SERVICE_WORK_TEST_HOST_HOLD__scene10704' }),
});

/**
 * R108 d2b2d5c1 (Claude 6.12.2026): owner eave photo (22.17) and Sol V16-V20. Natural wood soffits with dark rafter tails behind
 * the white fascia; north upper band white again (photo 214897224); light party-wall ends; NE hose along the plinth; terrain
 * falls away from the terraces (never raised) with ground under the decks.
 */
export const C80_R108_WORK_TEST_ID = 'c80-r108-d2b2d5c1-d-2f-sc10801-sc10804-work-test';
const R108_REPLACED = Object.freeze({"6850": 16058, "15915": 16060, "15917": 16061, "15940": 16055, "16014": 16053, "16015": 16054, "16016": 16052});
export const C80_R108_SOURCE = Object.freeze({
  ...C80_R107_SOURCE,
  glbSha256: 'd2b2d5c13e1c1f2eb346d94db0b550562243d68890e5ac076ab1df3a154966c7',
  glbBytes: 93_001_464,
  baseGlbSha256: C80_R107_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R107_SOURCE.chainGlbSha256, R107: C80_R107_SOURCE.glbSha256 }),
  sceneCount: 1223, nodeCount: 16062, meshCount: 6187, materialCount: 904, accessorCount: 13667, bufferViewCount: 13674,
  replacedHallRoots: Object.freeze([...C80_R107_SOURCE.replacedHallRoots, ...Object.keys(R108_REPLACED).map(Number), 16013]),
  extraRoots: Object.freeze(C80_R107_SOURCE.extraRoots.map(id => R108_REPLACED[id] ?? id)),
  extraRootsBoth: Object.freeze([...C80_R107_SOURCE.extraRootsBoth.filter(id => id !== 16013).map(id => R108_REPLACED[id] ?? id), 16049, 16059]),
  extraRootsUpper: Object.freeze((C80_R107_SOURCE.extraRootsUpper ?? []).map(id => R108_REPLACED[id] ?? id)),
});
export const C80_R108_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R107_VIEWS.dNormal, role: 'R108_D_NORMAL', sceneIndex: 1219, rootCount: 655, rootFnv32: 'fac2ae4e',
    name: 'Ylisrinne_R108_RAYSTAS_MAASTO_V16_V20_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene10801' }),
  dService: Object.freeze({ ...C80_R107_VIEWS.dService, role: 'R108_D_SERVICE', sceneIndex: 1220, rootCount: 654, rootFnv32: 'a10b97cd',
    name: 'Ylisrinne_R108_RAYSTAS_MAASTO_V16_V20_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene10802' }),
  upperNormal: Object.freeze({ ...C80_R107_VIEWS.upperNormal, role: 'R108_2F_NORMAL', sceneIndex: 1221, rootCount: 214, rootFnv32: '2e2fece5',
    name: 'Ylisrinne_R108_RAYSTAS_MAASTO_V16_V20_2F_NORMAL_WORK_TEST_HOST_HOLD__scene10803' }),
  upperService: Object.freeze({ ...C80_R107_VIEWS.upperService, role: 'R108_2F_SERVICE', sceneIndex: 1222, rootCount: 213, rootFnv32: 'fd3b5df2',
    name: 'Ylisrinne_R108_RAYSTAS_MAASTO_V16_V20_2F_SERVICE_WORK_TEST_HOST_HOLD__scene10804' }),
});

/**
 * R109 51e08956 (Claude 7.12.2026): owner 7.12 00.24 "sokkeli on edelleen outo. se on suorakulmio". D west plinth = one flush
 * rectangular block (photos 1000047515/16), old B/A 1985 partition 15350 removed (duplicate of the D/C-type fence), MJ73 west patolevy top edge follows the ground.
 */
export const C80_R109_WORK_TEST_ID = 'c80-r109-51e08956-d-2f-sc10901-sc10904-work-test';
const R109_REPLACED = Object.freeze({"14091": 16063});
const R109_REMOVED = Object.freeze([11310, 15350, 15704]);
export const C80_R109_SOURCE = Object.freeze({
  ...C80_R108_SOURCE,
  glbSha256: '51e089566f8ade83e2b388dfecea5e0d2d23d194c6a4db2f52ae86d51a614bf4',
  glbBytes: 93_028_792,
  baseGlbSha256: C80_R108_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R108_SOURCE.chainGlbSha256, R108: C80_R108_SOURCE.glbSha256 }),
  sceneCount: 1227, nodeCount: 16064, meshCount: 6189, materialCount: 904, accessorCount: 13673, bufferViewCount: 13680,
  replacedHallRoots: Object.freeze([...C80_R108_SOURCE.replacedHallRoots, ...Object.keys(R109_REPLACED).map(Number), ...R109_REMOVED]),
  extraRoots: Object.freeze(C80_R108_SOURCE.extraRoots.filter(id => !R109_REMOVED.includes(id)).map(id => R109_REPLACED[id] ?? id)),
  extraRootsBoth: Object.freeze([...C80_R108_SOURCE.extraRootsBoth.filter(id => !R109_REMOVED.includes(id)).map(id => R109_REPLACED[id] ?? id), 16062]),
  extraRootsUpper: Object.freeze((C80_R108_SOURCE.extraRootsUpper ?? []).filter(id => !R109_REMOVED.includes(id)).map(id => R109_REPLACED[id] ?? id)),
});
export const C80_R109_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R108_VIEWS.dNormal, role: 'R109_D_NORMAL', sceneIndex: 1223, rootCount: 653, rootFnv32: 'be5becbe',
    name: 'Ylisrinne_R109_SOKKELI_SUORAKAIDE_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene10901' }),
  dService: Object.freeze({ ...C80_R108_VIEWS.dService, role: 'R109_D_SERVICE', sceneIndex: 1224, rootCount: 652, rootFnv32: 'c9cbbd9b',
    name: 'Ylisrinne_R109_SOKKELI_SUORAKAIDE_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene10902' }),
  upperNormal: Object.freeze({ ...C80_R108_VIEWS.upperNormal, role: 'R109_2F_NORMAL', sceneIndex: 1225, rootCount: 214, rootFnv32: '2e2fece5',
    name: 'Ylisrinne_R109_SOKKELI_SUORAKAIDE_2F_NORMAL_WORK_TEST_HOST_HOLD__scene10903' }),
  upperService: Object.freeze({ ...C80_R108_VIEWS.upperService, role: 'R109_2F_SERVICE', sceneIndex: 1226, rootCount: 213, rootFnv32: 'fd3b5df2',
    name: 'Ylisrinne_R109_SOKKELI_SUORAKAIDE_2F_SERVICE_WORK_TEST_HOST_HOLD__scene10904' }),
});

/**
 * R110 50cbc49a (Claude 7.12.2026): owner 7.12 15.44 reconcile gutter wells with the technical view. NW Elegance outlet along
 * the wall to the south (terrain falls south; owner 23.11 NW discharge south of the SW gutter). Technical view draws the
 * Elegance wells from the model and surface pipes from their outlets (R110 roof-water profile).
 */
export const C80_R110_WORK_TEST_ID = 'c80-r110-50cbc49a-d-2f-sc11001-sc11004-work-test';
const R110_REPLACED = Object.freeze({"16007": 16064});
const R110_REMOVED = Object.freeze([]);
export const C80_R110_SOURCE = Object.freeze({
  ...C80_R109_SOURCE,
  glbSha256: '50cbc49a4428e17a6ed9d5476e95ea051cc645f8e513b28e6c22bf3eccc129b3',
  glbBytes: 93_321_408,
  baseGlbSha256: C80_R109_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R109_SOURCE.chainGlbSha256, R109: C80_R109_SOURCE.glbSha256 }),
  sceneCount: 1231, nodeCount: 16065, meshCount: 6190, materialCount: 904, accessorCount: 13700, bufferViewCount: 13707,
  replacedHallRoots: Object.freeze([...C80_R109_SOURCE.replacedHallRoots, ...Object.keys(R110_REPLACED).map(Number), ...R110_REMOVED]),
  extraRoots: Object.freeze(C80_R109_SOURCE.extraRoots.filter(id => !R110_REMOVED.includes(id)).map(id => R110_REPLACED[id] ?? id)),
  extraRootsBoth: Object.freeze([...C80_R109_SOURCE.extraRootsBoth.filter(id => !R110_REMOVED.includes(id)).map(id => R110_REPLACED[id] ?? id)]),
  extraRootsUpper: Object.freeze((C80_R109_SOURCE.extraRootsUpper ?? []).filter(id => !R110_REMOVED.includes(id)).map(id => R110_REPLACED[id] ?? id)),
});
export const C80_R110_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R109_VIEWS.dNormal, role: 'R110_D_NORMAL', sceneIndex: 1227, rootCount: 653, rootFnv32: 'b9723ebb',
    name: 'Ylisrinne_R110_RANNIKAIVOT_INFRA_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene11001' }),
  dService: Object.freeze({ ...C80_R109_VIEWS.dService, role: 'R110_D_SERVICE', sceneIndex: 1228, rootCount: 652, rootFnv32: 'da0b5a1e',
    name: 'Ylisrinne_R110_RANNIKAIVOT_INFRA_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene11002' }),
  upperNormal: Object.freeze({ ...C80_R109_VIEWS.upperNormal, role: 'R110_2F_NORMAL', sceneIndex: 1229, rootCount: 214, rootFnv32: '2e2fece5',
    name: 'Ylisrinne_R110_RANNIKAIVOT_INFRA_2F_NORMAL_WORK_TEST_HOST_HOLD__scene11003' }),
  upperService: Object.freeze({ ...C80_R109_VIEWS.upperService, role: 'R110_2F_SERVICE', sceneIndex: 1230, rootCount: 213, rootFnv32: 'fd3b5df2',
    name: 'Ylisrinne_R110_RANNIKAIVOT_INFRA_2F_SERVICE_WORK_TEST_HOST_HOLD__scene11004' }),
});

/**
 * R111 9ffeb5b1 (Claude 7.12.2026): owner 7.12 16.44. Downpipe outlets as round swept tubes (~40 deg bend into the
 * well/gutter), D north 2F brown ribbed band continues to the brick pier, R108 brown runs end at the pier (no boards
 * through the brick). Roof-water overlay as R110.
 */
export const C80_R111_WORK_TEST_ID = 'c80-r111-9ffeb5b1-d-2f-sc11101-sc11104-work-test';
const R111_REPLACED = Object.freeze({"16005": 16072, "15705": 16070, "15944": 16068, "15945": 16066, "15946": 16067, "16052": 16065});
const R111_REMOVED = Object.freeze([]);
export const C80_R111_SOURCE = Object.freeze({
  ...C80_R110_SOURCE,
  glbSha256: '9ffeb5b11832aaec949d4d5ef7e12a90c1f59394ec569aa025c1d18867d1aa70',
  glbBytes: 93_668_860,
  envelopeRoot: 16072,   // C/D-north envelope COW (its downpipe child was rebuilt)
  baseGlbSha256: C80_R110_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R110_SOURCE.chainGlbSha256, R110: C80_R110_SOURCE.glbSha256 }),
  sceneCount: 1235, nodeCount: 16073, meshCount: 6196, materialCount: 904, accessorCount: 13739, bufferViewCount: 13746,
  replacedHallRoots: Object.freeze([...C80_R110_SOURCE.replacedHallRoots, ...Object.keys(R111_REPLACED).map(Number), ...R111_REMOVED]),
  extraRoots: Object.freeze(C80_R110_SOURCE.extraRoots.filter(id => !R111_REMOVED.includes(id)).map(id => R111_REPLACED[id] ?? id)),
  extraRootsBoth: Object.freeze([...C80_R110_SOURCE.extraRootsBoth.filter(id => !R111_REMOVED.includes(id)).map(id => R111_REPLACED[id] ?? id)]),
  extraRootsUpper: Object.freeze((C80_R110_SOURCE.extraRootsUpper ?? []).filter(id => !R111_REMOVED.includes(id)).map(id => R111_REPLACED[id] ?? id)),
});
export const C80_R111_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R110_VIEWS.dNormal, role: 'R111_D_NORMAL', sceneIndex: 1231, rootCount: 653, rootFnv32: '79bdb358',
    name: 'Ylisrinne_R111_SYOKSYT_SOKKELIPAADYT_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene11101' }),
  dService: Object.freeze({ ...C80_R110_VIEWS.dService, role: 'R111_D_SERVICE', sceneIndex: 1232, rootCount: 652, rootFnv32: 'e05155ad',
    name: 'Ylisrinne_R111_SYOKSYT_SOKKELIPAADYT_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene11102' }),
  upperNormal: Object.freeze({ ...C80_R110_VIEWS.upperNormal, role: 'R111_2F_NORMAL', sceneIndex: 1233, rootCount: 214, rootFnv32: '2e2fece5',
    name: 'Ylisrinne_R111_SYOKSYT_SOKKELIPAADYT_2F_NORMAL_WORK_TEST_HOST_HOLD__scene11103' }),
  upperService: Object.freeze({ ...C80_R110_VIEWS.upperService, role: 'R111_2F_SERVICE', sceneIndex: 1234, rootCount: 213, rootFnv32: 'fd3b5df2',
    name: 'Ylisrinne_R111_SYOKSYT_SOKKELIPAADYT_2F_SERVICE_WORK_TEST_HOST_HOLD__scene11104' }),
});

/**
 * R112 d369a2ea (Claude 7.12.2026): owner 7.12 17.27. One wall-top logic for north and south (brown band + light
 * smooth frieze under the eave, south glazing top profile), balcony ladders D/C and A/B, C terrace east side wall brick.
 * Adds only (16073-16076, BOTH scenes). Roof-water overlay as R111.
 */
export const C80_R112_WORK_TEST_ID = 'c80-r112-d369a2ea-d-2f-sc11201-sc11204-work-test';
const R112_REPLACED = Object.freeze({});
const R112_REMOVED = Object.freeze([]);
export const C80_R112_SOURCE = Object.freeze({
  ...C80_R111_SOURCE,
  glbSha256: 'd369a2ea7e2bd45b43ecc044c7f3e33b3ba1d688cea775cbdfdc4563dfd8ddae',
  glbBytes: 93_749_124,
  baseGlbSha256: C80_R111_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R111_SOURCE.chainGlbSha256, R111: C80_R111_SOURCE.glbSha256 }),
  sceneCount: 1239, nodeCount: 16077, meshCount: 6200, materialCount: 908, accessorCount: 13769, bufferViewCount: 13776,
  replacedHallRoots: Object.freeze([...C80_R111_SOURCE.replacedHallRoots, ...Object.keys(R112_REPLACED).map(Number), ...R112_REMOVED]),
  extraRoots: Object.freeze(C80_R111_SOURCE.extraRoots.filter(id => !R112_REMOVED.includes(id)).map(id => R112_REPLACED[id] ?? id)),
  extraRootsBoth: Object.freeze([...C80_R111_SOURCE.extraRootsBoth.filter(id => !R112_REMOVED.includes(id)).map(id => R112_REPLACED[id] ?? id), 16073, 16074, 16075, 16076]),
  extraRootsUpper: Object.freeze((C80_R111_SOURCE.extraRootsUpper ?? []).filter(id => !R112_REMOVED.includes(id)).map(id => R112_REPLACED[id] ?? id)),
});
export const C80_R112_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R111_VIEWS.dNormal, role: 'R112_D_NORMAL', sceneIndex: 1235, rootCount: 657, rootFnv32: '6c875684',
    name: 'Ylisrinne_R112_SEINAN_YLAPAA_TIKKAAT_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene11201' }),
  dService: Object.freeze({ ...C80_R111_VIEWS.dService, role: 'R112_D_SERVICE', sceneIndex: 1236, rootCount: 656, rootFnv32: '854af135',
    name: 'Ylisrinne_R112_SEINAN_YLAPAA_TIKKAAT_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene11202' }),
  upperNormal: Object.freeze({ ...C80_R111_VIEWS.upperNormal, role: 'R112_2F_NORMAL', sceneIndex: 1237, rootCount: 214, rootFnv32: '2e2fece5',
    name: 'Ylisrinne_R112_SEINAN_YLAPAA_TIKKAAT_2F_NORMAL_WORK_TEST_HOST_HOLD__scene11203' }),
  upperService: Object.freeze({ ...C80_R111_VIEWS.upperService, role: 'R112_2F_SERVICE', sceneIndex: 1238, rootCount: 213, rootFnv32: 'fd3b5df2',
    name: 'Ylisrinne_R112_SEINAN_YLAPAA_TIKKAAT_2F_SERVICE_WORK_TEST_HOST_HOLD__scene11204' }),
});

/**
 * R113 8f67998d (Claude 7.12.2026): owner 7.12 18.01. Eave slab thinned (underside plane +0.134, ~72 mm deck parallel to
 * the roof), soffit/rafters raised with it (~6.10 at the wall), fascia extension to the raised edge, frieze up to the soffit.
 * Roof top unchanged (G1 roof plane Z6.15). Roof root 16061 -> 16082. Roof-water overlay as R112.
 */
export const C80_R113_WORK_TEST_ID = 'c80-r113-8f67998d-d-2f-sc11301-sc11304-work-test';
const R113_REPLACED = Object.freeze({"16049": 16079, "16061": 16082, "16073": 16080, "16074": 16081});
const R113_REMOVED = Object.freeze([]);
export const C80_R113_SOURCE = Object.freeze({
  ...C80_R112_SOURCE,
  glbSha256: '8f67998d17913f4646a8a837c6fd1e71d61cc4c70e47cd5141cc53ba0eb930a7',
  glbBytes: 94_043_004,
  baseGlbSha256: C80_R112_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R112_SOURCE.chainGlbSha256, R112: C80_R112_SOURCE.glbSha256 }),
  sceneCount: 1243, nodeCount: 16083, meshCount: 6205, materialCount: 908, accessorCount: 13798, bufferViewCount: 13805,
  replacedHallRoots: Object.freeze([...C80_R112_SOURCE.replacedHallRoots, ...Object.keys(R113_REPLACED).map(Number), ...R113_REMOVED]),
  extraRoots: Object.freeze(C80_R112_SOURCE.extraRoots.filter(id => !R113_REMOVED.includes(id)).map(id => R113_REPLACED[id] ?? id)),
  extraRootsBoth: Object.freeze([...C80_R112_SOURCE.extraRootsBoth.filter(id => !R113_REMOVED.includes(id)).map(id => R113_REPLACED[id] ?? id)]),
  extraRootsUpper: Object.freeze((C80_R112_SOURCE.extraRootsUpper ?? []).filter(id => !R113_REMOVED.includes(id)).map(id => R113_REPLACED[id] ?? id)),
});
export const C80_R113_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R112_VIEWS.dNormal, role: 'R113_D_NORMAL', sceneIndex: 1239, rootCount: 657, rootFnv32: '59b175a9',
    name: 'Ylisrinne_R113_RAYSTAS_OHENNETTU_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene11301' }),
  dService: Object.freeze({ ...C80_R112_VIEWS.dService, role: 'R113_D_SERVICE', sceneIndex: 1240, rootCount: 656, rootFnv32: 'b2aff32c',
    name: 'Ylisrinne_R113_RAYSTAS_OHENNETTU_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene11302' }),
  upperNormal: Object.freeze({ ...C80_R112_VIEWS.upperNormal, role: 'R113_2F_NORMAL', sceneIndex: 1241, rootCount: 214, rootFnv32: '2e2fece5',
    name: 'Ylisrinne_R113_RAYSTAS_OHENNETTU_2F_NORMAL_WORK_TEST_HOST_HOLD__scene11303' }),
  upperService: Object.freeze({ ...C80_R112_VIEWS.upperService, role: 'R113_2F_SERVICE', sceneIndex: 1242, rootCount: 213, rootFnv32: 'fd3b5df2',
    name: 'Ylisrinne_R113_RAYSTAS_OHENNETTU_2F_SERVICE_WORK_TEST_HOST_HOLD__scene11304' }),
});

/**
 * R113L c8cdb8e4 (Claude 7.12.2026): owner 7.12 18.31 "saat tehdä". Lossless repack of R113 8f67998d: identical-content
 * bufferViews aliased, uint32 indices -> uint16 where max < 65535. Every accessor decodes identically; nodes, scenes,
 * names, extras and counts unchanged (High C33). Same views/receipts as R113. Roof-water overlay as R113.
 */
export const C80_R113L_WORK_TEST_ID = 'c80-r113l-c8cdb8e4-d-2f-sc11301-sc11304-lossless-work-test';
const R113L_REPLACED = Object.freeze({});
const R113L_REMOVED = Object.freeze([]);
export const C80_R113L_SOURCE = Object.freeze({
  ...C80_R113_SOURCE,
  glbSha256: 'c8cdb8e43dbe712c679cda7e58fcfd2d9f4bd0a3ce4532c78ed77cb575fc0ae1',
  glbBytes: 80_816_756,
  baseGlbSha256: C80_R113_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R113_SOURCE.chainGlbSha256, R113: C80_R113_SOURCE.glbSha256 }),
  sceneCount: 1243, nodeCount: 16083, meshCount: 6205, materialCount: 908, accessorCount: 13798, bufferViewCount: 13805,
  replacedHallRoots: Object.freeze([...C80_R113_SOURCE.replacedHallRoots, ...Object.keys(R113L_REPLACED).map(Number), ...R113L_REMOVED]),
  extraRoots: Object.freeze(C80_R113_SOURCE.extraRoots.filter(id => !R113L_REMOVED.includes(id)).map(id => R113L_REPLACED[id] ?? id)),
  extraRootsBoth: Object.freeze([...C80_R113_SOURCE.extraRootsBoth.filter(id => !R113L_REMOVED.includes(id)).map(id => R113L_REPLACED[id] ?? id)]),
  extraRootsUpper: Object.freeze((C80_R113_SOURCE.extraRootsUpper ?? []).filter(id => !R113L_REMOVED.includes(id)).map(id => R113L_REPLACED[id] ?? id)),
});
export const C80_R113L_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R113_VIEWS.dNormal, role: 'R113L_D_NORMAL', sceneIndex: 1239, rootCount: 657, rootFnv32: '59b175a9',
    name: 'Ylisrinne_R113_RAYSTAS_OHENNETTU_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene11301' }),
  dService: Object.freeze({ ...C80_R113_VIEWS.dService, role: 'R113L_D_SERVICE', sceneIndex: 1240, rootCount: 656, rootFnv32: 'b2aff32c',
    name: 'Ylisrinne_R113_RAYSTAS_OHENNETTU_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene11302' }),
  upperNormal: Object.freeze({ ...C80_R113_VIEWS.upperNormal, role: 'R113L_2F_NORMAL', sceneIndex: 1241, rootCount: 214, rootFnv32: '2e2fece5',
    name: 'Ylisrinne_R113_RAYSTAS_OHENNETTU_2F_NORMAL_WORK_TEST_HOST_HOLD__scene11303' }),
  upperService: Object.freeze({ ...C80_R113_VIEWS.upperService, role: 'R113L_2F_SERVICE', sceneIndex: 1242, rootCount: 213, rootFnv32: 'fd3b5df2',
    name: 'Ylisrinne_R113_RAYSTAS_OHENNETTU_2F_SERVICE_WORK_TEST_HOST_HOLD__scene11304' }),
});

/**
 * R114 88bf656a (Claude 7.12.2026): owner 7.12 19.08/22.00. North upper light zone in the same vertical-board rhythm as the
 * lower light row (16053 -> 16083: white face + 8 mm grooves / 150 mm on the lower-row x), party strips white (16054 -> 16084),
 * brown band ~3 boards (16080 -> 16085); beige band kept. Base R113L c8cdb8e4. South unchanged. Roof-water as R113L.
 */
export const C80_R114_WORK_TEST_ID = 'c80-r114-88bf656a-d-2f-sc11401-sc11404-work-test';
const R114_REPLACED = Object.freeze({"16053": 16083, "16054": 16084, "16080": 16085});
const R114_REMOVED = Object.freeze([]);
export const C80_R114_SOURCE = Object.freeze({
  ...C80_R113L_SOURCE,
  glbSha256: '88bf656af9848611a34eae8e3c1404ad43f869f1a90658d450a82e1aa8e6bcbd',
  glbBytes: 80_940_728,
  baseGlbSha256: C80_R113L_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R113L_SOURCE.chainGlbSha256, R113L: C80_R113L_SOURCE.glbSha256 }),
  sceneCount: 1247, nodeCount: 16086, meshCount: 6208, materialCount: 908, accessorCount: 13804, bufferViewCount: 13811,
  replacedHallRoots: Object.freeze([...C80_R113L_SOURCE.replacedHallRoots, ...Object.keys(R114_REPLACED).map(Number), ...R114_REMOVED]),
  extraRoots: Object.freeze(C80_R113L_SOURCE.extraRoots.filter(id => !R114_REMOVED.includes(id)).map(id => R114_REPLACED[id] ?? id)),
  extraRootsBoth: Object.freeze([...C80_R113L_SOURCE.extraRootsBoth.filter(id => !R114_REMOVED.includes(id)).map(id => R114_REPLACED[id] ?? id)]),
  extraRootsUpper: Object.freeze((C80_R113L_SOURCE.extraRootsUpper ?? []).filter(id => !R114_REMOVED.includes(id)).map(id => R114_REPLACED[id] ?? id)),
});
export const C80_R114_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R113L_VIEWS.dNormal, role: 'R114_D_NORMAL', sceneIndex: 1243, rootCount: 657, rootFnv32: '0f000f18',
    name: 'Ylisrinne_R114_POHJOINEN_YLAVYOHYKE_SAMA_RYTMI_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene11401' }),
  dService: Object.freeze({ ...C80_R113L_VIEWS.dService, role: 'R114_D_SERVICE', sceneIndex: 1244, rootCount: 656, rootFnv32: '0e654d39',
    name: 'Ylisrinne_R114_POHJOINEN_YLAVYOHYKE_SAMA_RYTMI_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene11402' }),
  upperNormal: Object.freeze({ ...C80_R113L_VIEWS.upperNormal, role: 'R114_2F_NORMAL', sceneIndex: 1245, rootCount: 214, rootFnv32: '2e2fece5',
    name: 'Ylisrinne_R114_POHJOINEN_YLAVYOHYKE_SAMA_RYTMI_2F_NORMAL_WORK_TEST_HOST_HOLD__scene11403' }),
  upperService: Object.freeze({ ...C80_R113L_VIEWS.upperService, role: 'R114_2F_SERVICE', sceneIndex: 1246, rootCount: 213, rootFnv32: 'fd3b5df2',
    name: 'Ylisrinne_R114_POHJOINEN_YLAVYOHYKE_SAMA_RYTMI_2F_SERVICE_WORK_TEST_HOST_HOLD__scene11404' }),
});

/**
 * R115 eea32692 (Claude 7.12.2026): owner 7.12 22.07. North inter-floor band six boards 2.15-2.65, light row 2.65 -> window
 * band, 1F boards/storage fronts to ~2.12, entry-recess ceiling 2.12 (D moved, C/B/A added), C/B/A drip boards and the D
 * address plate follow (A/B -1 m). Photo 214897224 (calibrated camera) + ARK2 1985. 2F floor/interiors unchanged.
 */
export const C80_R115_WORK_TEST_ID = 'c80-r115-eea32692-d-2f-sc11501-sc11504-work-test';
const R115_REPLACED = Object.freeze({"6632": 16102, "8890": 16112, "8891": 16111, "12487": 16109, "14350": 16110, "14365": 16094, "14366": 16087, "14423": 16098, "14513": 16119, "15159": 16125, "15202": 16122, "15204": 16123, "15206": 16124, "15277": 16121, "15280": 16120, "15406": 16092, "16006": 16086, "16065": 16093, "16084": 16091});
const R115_REMOVED = Object.freeze([]);
export const C80_R115_SOURCE = Object.freeze({
  ...C80_R114_SOURCE,
  glbSha256: 'eea32692661543237237077008b9e069116bee1162841a0ec1768bafcd7fef4d',
  glbBytes: 81_073_392,
  baseGlbSha256: C80_R114_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R114_SOURCE.chainGlbSha256, R114: C80_R114_SOURCE.glbSha256 }),
  sceneCount: 1251, nodeCount: 16126, meshCount: 6241, materialCount: 908, accessorCount: 13861, bufferViewCount: 13868,
  replacedHallRoots: Object.freeze([...C80_R114_SOURCE.replacedHallRoots, ...Object.keys(R115_REPLACED).map(Number), ...R115_REMOVED]),
  extraRoots: Object.freeze(C80_R114_SOURCE.extraRoots.filter(id => !R115_REMOVED.includes(id)).map(id => R115_REPLACED[id] ?? id)),
  extraRootsBoth: Object.freeze([...C80_R114_SOURCE.extraRootsBoth.filter(id => !R115_REMOVED.includes(id)).map(id => R115_REPLACED[id] ?? id), 16113, 16114, 16115, 16116, 16117, 16118]),
  extraRootsUpper: Object.freeze((C80_R114_SOURCE.extraRootsUpper ?? []).filter(id => !R115_REMOVED.includes(id)).map(id => R115_REPLACED[id] ?? id)),
});
export const C80_R115_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R114_VIEWS.dNormal, role: 'R115_D_NORMAL', sceneIndex: 1247, rootCount: 663, rootFnv32: 'f3e70390',
    name: 'Ylisrinne_R115_POHJOINEN_VALIKAISTA_JA_SYVENNYS_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene11501' }),
  dService: Object.freeze({ ...C80_R114_VIEWS.dService, role: 'R115_D_SERVICE', sceneIndex: 1248, rootCount: 662, rootFnv32: 'c9d395a7',
    name: 'Ylisrinne_R115_POHJOINEN_VALIKAISTA_JA_SYVENNYS_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene11502' }),
  upperNormal: Object.freeze({ ...C80_R114_VIEWS.upperNormal, role: 'R115_2F_NORMAL', sceneIndex: 1249, rootCount: 214, rootFnv32: '9ab7bac9',
    name: 'Ylisrinne_R115_POHJOINEN_VALIKAISTA_JA_SYVENNYS_2F_NORMAL_WORK_TEST_HOST_HOLD__scene11503' }),
  upperService: Object.freeze({ ...C80_R114_VIEWS.upperService, role: 'R115_2F_SERVICE', sceneIndex: 1250, rootCount: 213, rootFnv32: '7c1df3b4',
    name: 'Ylisrinne_R115_POHJOINEN_VALIKAISTA_JA_SYVENNYS_2F_SERVICE_WORK_TEST_HOST_HOLD__scene11504' }),
});

/**
 * R116 0d7d6365 (Claude 7.12.2026): owner 7.12 22.57 viewer review. Recess ceilings 2.28, storage doors ~1.90 with head infill,
 * gable brick returns (wood ends at the brick, brick 6 cm north), continuous thin brown board under the six-board band (C/B/A
 * drip boards out), upper light zone flush, battens over the D/C party gap, C/B step closure. A/B -1 m. WORK_TEST/HOST_HOLD.
 */
export const C80_R116_WORK_TEST_ID = 'c80-r116-0d7d6365-d-2f-sc11601-sc11604-work-test';
const R116_REPLACED = Object.freeze({"15192": 16158, "15196": 16157, "15200": 16156, "16003": 16152, "16083": 16142, "16091": 16143, "16093": 16144, "16098": 16134, "16111": 16126, "16112": 16127, "16113": 16128, "16114": 16129, "16115": 16130, "16116": 16131, "16117": 16132, "16118": 16133, "16122": 16153, "16123": 16154, "16124": 16155});
const R116_REMOVED = Object.freeze([16125]);
export const C80_R116_SOURCE = Object.freeze({
  ...C80_R115_SOURCE,
  glbSha256: '0d7d63655b963a3c4a1b8a50c85a9d663a89319025870796becfa985961085de',
  glbBytes: 81_261_520,
  baseGlbSha256: C80_R115_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R115_SOURCE.chainGlbSha256, R115: C80_R115_SOURCE.glbSha256 }),
  sceneCount: 1255, nodeCount: 16159, meshCount: 6265, materialCount: 908, accessorCount: 13903, bufferViewCount: 13910,
  replacedHallRoots: Object.freeze([...C80_R115_SOURCE.replacedHallRoots, ...Object.keys(R116_REPLACED).map(Number), ...R116_REMOVED]),
  extraRoots: Object.freeze(C80_R115_SOURCE.extraRoots.filter(id => !R116_REMOVED.includes(id)).map(id => R116_REPLACED[id] ?? id)),
  extraRootsBoth: Object.freeze([...C80_R115_SOURCE.extraRootsBoth.filter(id => !R116_REMOVED.includes(id)).map(id => R116_REPLACED[id] ?? id), 16145, 16146, 16147, 16148, 16149]),
  extraRootsUpper: Object.freeze((C80_R115_SOURCE.extraRootsUpper ?? []).filter(id => !R116_REMOVED.includes(id)).map(id => R116_REPLACED[id] ?? id)),
});
export const C80_R116_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R115_VIEWS.dNormal, role: 'R116_D_NORMAL', sceneIndex: 1251, rootCount: 667, rootFnv32: 'e45d52e3',
    name: 'Ylisrinne_R116_POHJOINEN_JATKUVUUS_JA_SYVENNYS_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene11601' }),
  dService: Object.freeze({ ...C80_R115_VIEWS.dService, role: 'R116_D_SERVICE', sceneIndex: 1252, rootCount: 666, rootFnv32: 'f59b00c6',
    name: 'Ylisrinne_R116_POHJOINEN_JATKUVUUS_JA_SYVENNYS_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene11602' }),
  upperNormal: Object.freeze({ ...C80_R115_VIEWS.upperNormal, role: 'R116_2F_NORMAL', sceneIndex: 1253, rootCount: 214, rootFnv32: 'd9a37cbd',
    name: 'Ylisrinne_R116_POHJOINEN_JATKUVUUS_JA_SYVENNYS_2F_NORMAL_WORK_TEST_HOST_HOLD__scene11603' }),
  upperService: Object.freeze({ ...C80_R115_VIEWS.upperService, role: 'R116_2F_SERVICE', sceneIndex: 1254, rootCount: 213, rootFnv32: '3c0b6be0',
    name: 'Ylisrinne_R116_POHJOINEN_JATKUVUUS_JA_SYVENNYS_2F_SERVICE_WORK_TEST_HOST_HOLD__scene11604' }),
});

/**
 * R117 4cd15f21 (Claude 7.12.2026): owner 7.12 23.33 viewer review. One unified 2F north skin (band, light rows, window-band
 * battens, one board/batten type, one 0.150 m joint grid over the party lines), gable brick north ends as the south ends, KIV100
 * exterior dark metal, boarded storage doors, NW swan-neck ~5.00, ladders centred on the party lines. A/B -1 m. WORK_TEST/HOST_HOLD.
 */
export const C80_R117_WORK_TEST_ID = 'c80-r117-4cd15f21-d-2f-sc11701-sc11704-work-test';
const R117_REPLACED = Object.freeze({"12106": 16293, "13258": 16287, "16072": 16295, "16075": 16281, "16086": 16164, "16087": 16160, "16143": 16165, "16144": 16166, "16153": 16296, "16154": 16297, "16155": 16298});
const R117_REMOVED = Object.freeze([15407, 15408, 15409, 15410, 15411, 15412, 15413, 15792, 16142, 16145, 16148, 16149]);
export const C80_R117_SOURCE = Object.freeze({
  ...C80_R116_SOURCE,
  glbSha256: '4cd15f212973b9354924f59d783d509dd707f17201d6ea8432344c49c7925611',
  glbBytes: 81_961_568,
  baseGlbSha256: C80_R116_SOURCE.glbSha256,
  envelopeRoot: 16295,
  chainGlbSha256: Object.freeze({ ...C80_R116_SOURCE.chainGlbSha256, R116: C80_R116_SOURCE.glbSha256 }),
  sceneCount: 1259, nodeCount: 16299, meshCount: 6388, materialCount: 909, accessorCount: 13935, bufferViewCount: 13942,
  replacedHallRoots: Object.freeze([...C80_R116_SOURCE.replacedHallRoots, ...Object.keys(R117_REPLACED).map(Number), ...R117_REMOVED]),
  extraRoots: Object.freeze(C80_R116_SOURCE.extraRoots.filter(id => !R117_REMOVED.includes(id)).map(id => R117_REPLACED[id] ?? id)),
  extraRootsBoth: Object.freeze([...C80_R116_SOURCE.extraRootsBoth.filter(id => !R117_REMOVED.includes(id)).map(id => R117_REPLACED[id] ?? id), 16159, 16167, 16168, 16279]),
  extraRootsUpper: Object.freeze((C80_R116_SOURCE.extraRootsUpper ?? []).filter(id => !R117_REMOVED.includes(id)).map(id => R117_REPLACED[id] ?? id)),
});
export const C80_R117_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R116_VIEWS.dNormal, role: 'R117_D_NORMAL', sceneIndex: 1255, rootCount: 659, rootFnv32: 'a5dbaf9b',
    name: 'Ylisrinne_R117_POHJOINEN_YHTENAINEN_IHO_JA_TIILIPAADYT_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene11701' }),
  dService: Object.freeze({ ...C80_R116_VIEWS.dService, role: 'R117_D_SERVICE', sceneIndex: 1256, rootCount: 658, rootFnv32: '4a85e142',
    name: 'Ylisrinne_R117_POHJOINEN_YHTENAINEN_IHO_JA_TIILIPAADYT_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene11702' }),
  upperNormal: Object.freeze({ ...C80_R116_VIEWS.upperNormal, role: 'R117_2F_NORMAL', sceneIndex: 1257, rootCount: 212, rootFnv32: 'fcec1d1a',
    name: 'Ylisrinne_R117_POHJOINEN_YHTENAINEN_IHO_JA_TIILIPAADYT_2F_NORMAL_WORK_TEST_HOST_HOLD__scene11703' }),
  upperService: Object.freeze({ ...C80_R116_VIEWS.upperService, role: 'R117_2F_SERVICE', sceneIndex: 1258, rootCount: 211, rootFnv32: '6b39b80d',
    name: 'Ylisrinne_R117_POHJOINEN_YHTENAINEN_IHO_JA_TIILIPAADYT_2F_SERVICE_WORK_TEST_HOST_HOLD__scene11704' }),
});

/**
 * R118 61628200 (Claude 8.12.2026, H-R112-3): D2F balcony glazing junctions only. Light lower rail under the glass from the
 * brick end to the wood end (3.692-3.730), glass 3.725-5.285, dark handrail 3.652-3.692, lower inner glazing to 3.652 (transparent
 * band over the brown top 3.568), dark posts at the 1195 mm joints, top track light alu flush with the ceiling boards, D/C ladder
 * hooks under the glazing. Photo 135741/7536. C/B/A unchanged. WORK_TEST/HOST_HOLD.
 */
export const C80_R118_WORK_TEST_ID = 'c80-r118-61628200-d-2f-sc11801-sc11804-work-test';
const R118_REPLACED = Object.freeze({"2658": 16316, "6472": 16307, "6473": 16308, "6474": 16309, "6475": 16310, "6476": 16311, "6831": 16312, "10555": 16299, "10556": 16300, "10557": 16301, "10558": 16302, "10559": 16303, "10560": 16304, "10561": 16305, "10562": 16306, "16281": 16314});
const R118_REMOVED = Object.freeze([]);
export const C80_R118_SOURCE = Object.freeze({
  ...C80_R117_SOURCE,
  glbSha256: '616282004cf6c3d1a50877374fd224556e50c1bae00c79a93a9b3da395cc72cd',
  glbBytes: 82_018_916,
  baseGlbSha256: C80_R117_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R117_SOURCE.chainGlbSha256, R117: C80_R117_SOURCE.glbSha256 }),
  sceneCount: 1263, nodeCount: 16317, meshCount: 6405, materialCount: 910, accessorCount: 13957, bufferViewCount: 13964,
  replacedHallRoots: Object.freeze([...C80_R117_SOURCE.replacedHallRoots, ...Object.keys(R118_REPLACED).map(Number), ...R118_REMOVED]),
  extraRoots: Object.freeze(C80_R117_SOURCE.extraRoots.filter(id => !R118_REMOVED.includes(id)).map(id => R118_REPLACED[id] ?? id)),
  extraRootsBoth: Object.freeze([...C80_R117_SOURCE.extraRootsBoth.filter(id => !R118_REMOVED.includes(id)).map(id => R118_REPLACED[id] ?? id), 16315]),
  extraRootsUpper: Object.freeze((C80_R117_SOURCE.extraRootsUpper ?? []).filter(id => !R118_REMOVED.includes(id)).map(id => R118_REPLACED[id] ?? id)),
});
export const C80_R118_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R117_VIEWS.dNormal, role: 'R118_D_NORMAL', sceneIndex: 1259, rootCount: 660, rootFnv32: '2f8f8e9b',
    name: 'Ylisrinne_R118_D_PARVEKKEEN_LASITUSLIITOKSET_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene11801' }),
  dService: Object.freeze({ ...C80_R117_VIEWS.dService, role: 'R118_D_SERVICE', sceneIndex: 1260, rootCount: 659, rootFnv32: 'a43c59a0',
    name: 'Ylisrinne_R118_D_PARVEKKEEN_LASITUSLIITOKSET_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene11802' }),
  upperNormal: Object.freeze({ ...C80_R117_VIEWS.upperNormal, role: 'R118_2F_NORMAL', sceneIndex: 1261, rootCount: 212, rootFnv32: 'ccbd3884',
    name: 'Ylisrinne_R118_D_PARVEKKEEN_LASITUSLIITOKSET_2F_NORMAL_WORK_TEST_HOST_HOLD__scene11803' }),
  upperService: Object.freeze({ ...C80_R117_VIEWS.upperService, role: 'R118_2F_SERVICE', sceneIndex: 1262, rootCount: 211, rootFnv32: 'd78d8ae3',
    name: 'Ylisrinne_R118_D_PARVEKKEEN_LASITUSLIITOKSET_2F_SERVICE_WORK_TEST_HOST_HOLD__scene11804' }),
});

/**
 * R119 272eb14d (Claude 8.12.2026, owner 00.54 "joo voit edistää"): the R118 D2F balcony glazing junctions repeated for
 * C, B and A (A/B -1 m): light lower rail, glass 3.725-5.285, handrail 3.652-3.692, transparent band and posts over the brown top,
 * light-alu top track flush with the ceiling boards, B/A ladder hooks under the glazing. WORK_TEST/HOST_HOLD.
 */
export const C80_R119_WORK_TEST_ID = 'c80-r119-272eb14d-d-2f-sc11901-sc11904-work-test';
const R119_REPLACED = Object.freeze({"15736": 16346, "15737": 16340, "15738": 16341, "15739": 16342, "15740": 16343, "15741": 16344, "15743": 16345, "15747": 16332, "15748": 16333, "15749": 16334, "15750": 16335, "15751": 16336, "15752": 16337, "15753": 16338, "15754": 16339, "16017": 16331, "16018": 16325, "16019": 16326, "16020": 16327, "16021": 16328, "16022": 16329, "16023": 16330, "16025": 16317, "16026": 16318, "16027": 16319, "16028": 16320, "16029": 16321, "16030": 16322, "16031": 16323, "16032": 16324, "16033": 16361, "16034": 16355, "16035": 16356, "16036": 16357, "16037": 16358, "16038": 16359, "16039": 16360, "16041": 16347, "16042": 16348, "16043": 16349, "16044": 16350, "16045": 16351, "16046": 16352, "16047": 16353, "16048": 16354, "16314": 16362});
const R119_REMOVED = Object.freeze([]);
export const C80_R119_SOURCE = Object.freeze({
  ...C80_R118_SOURCE,
  glbSha256: '272eb14d29742765956919a00f73fefc838882ea1cbc3ea14310359eac75e604',
  glbBytes: 82_106_464,
  baseGlbSha256: C80_R118_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R118_SOURCE.chainGlbSha256, R118: C80_R118_SOURCE.glbSha256 }),
  sceneCount: 1267, nodeCount: 16364, meshCount: 6452, materialCount: 910, accessorCount: 14009, bufferViewCount: 14016,
  replacedHallRoots: Object.freeze([...C80_R118_SOURCE.replacedHallRoots, ...Object.keys(R119_REPLACED).map(Number), ...R119_REMOVED]),
  extraRoots: Object.freeze(C80_R118_SOURCE.extraRoots.filter(id => !R119_REMOVED.includes(id)).map(id => R119_REPLACED[id] ?? id)),
  extraRootsBoth: Object.freeze([...C80_R118_SOURCE.extraRootsBoth.filter(id => !R119_REMOVED.includes(id)).map(id => R119_REPLACED[id] ?? id), 16363]),
  extraRootsUpper: Object.freeze((C80_R118_SOURCE.extraRootsUpper ?? []).filter(id => !R119_REMOVED.includes(id)).map(id => R119_REPLACED[id] ?? id)),
});
export const C80_R119_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R118_VIEWS.dNormal, role: 'R119_D_NORMAL', sceneIndex: 1263, rootCount: 661, rootFnv32: '892b84b1',
    name: 'Ylisrinne_R119_CBA_PARVEKKEIDEN_LASITUSLIITOKSET_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene11901' }),
  dService: Object.freeze({ ...C80_R118_VIEWS.dService, role: 'R119_D_SERVICE', sceneIndex: 1264, rootCount: 660, rootFnv32: 'ac827c4c',
    name: 'Ylisrinne_R119_CBA_PARVEKKEIDEN_LASITUSLIITOKSET_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene11902' }),
  upperNormal: Object.freeze({ ...C80_R118_VIEWS.upperNormal, role: 'R119_2F_NORMAL', sceneIndex: 1265, rootCount: 212, rootFnv32: 'ccbd3884',
    name: 'Ylisrinne_R119_CBA_PARVEKKEIDEN_LASITUSLIITOKSET_2F_NORMAL_WORK_TEST_HOST_HOLD__scene11903' }),
  upperService: Object.freeze({ ...C80_R118_VIEWS.upperService, role: 'R119_2F_SERVICE', sceneIndex: 1266, rootCount: 211, rootFnv32: 'd78d8ae3',
    name: 'Ylisrinne_R119_CBA_PARVEKKEIDEN_LASITUSLIITOKSET_2F_SERVICE_WORK_TEST_HOST_HOLD__scene11904' }),
});

/**
 * R120 07732d71 (Claude 8.12.2026, High H-R119-TARKISTUS T6-T8, owner 22.15): D1F north recess ceiling planks parallel
 * to the facade, west-section louvre in the D1F north window, KIV grille frames out of the boards, curved ladder hooks.
 * Window-door distance/window width HOLD (owner measurement). WORK_TEST/HOST_HOLD.
 */
export const C80_R120_WORK_TEST_ID = 'c80-r120-07732d71-d-2f-sc12001-sc12004-work-test';
const R120_REPLACED = Object.freeze({"16287": 16372, "16362": 16368});
const R120_REMOVED = Object.freeze([16126, 16127]);
export const C80_R120_SOURCE = Object.freeze({
  ...C80_R119_SOURCE,
  glbSha256: '07732d714a795cea1f873b757744f194a039f92b12375e148a3912a3670da22f',
  glbBytes: 82_213_520,
  baseGlbSha256: C80_R119_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R119_SOURCE.chainGlbSha256, R119: C80_R119_SOURCE.glbSha256 }),
  sceneCount: 1271, nodeCount: 16373, meshCount: 6458, materialCount: 912, accessorCount: 14030, bufferViewCount: 14037,
  replacedHallRoots: Object.freeze([...C80_R119_SOURCE.replacedHallRoots, ...Object.keys(R120_REPLACED).map(Number), ...R120_REMOVED]),
  extraRoots: Object.freeze(C80_R119_SOURCE.extraRoots.filter(id => !R120_REMOVED.includes(id)).map(id => R120_REPLACED[id] ?? id)),
  extraRootsBoth: Object.freeze([...C80_R119_SOURCE.extraRootsBoth.filter(id => !R120_REMOVED.includes(id)).map(id => R120_REPLACED[id] ?? id), 16364, 16365, 16369]),
  extraRootsUpper: Object.freeze((C80_R119_SOURCE.extraRootsUpper ?? []).filter(id => !R120_REMOVED.includes(id)).map(id => R120_REPLACED[id] ?? id)),
});
export const C80_R120_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R119_VIEWS.dNormal, role: 'R120_D_NORMAL', sceneIndex: 1267, rootCount: 662, rootFnv32: '98f5d8d1',
    name: 'Ylisrinne_R120_D1F_SYVENNYS_JA_TIKASKOUKUT_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene12001' }),
  dService: Object.freeze({ ...C80_R119_VIEWS.dService, role: 'R120_D_SERVICE', sceneIndex: 1268, rootCount: 661, rootFnv32: '4e76003c',
    name: 'Ylisrinne_R120_D1F_SYVENNYS_JA_TIKASKOUKUT_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene12002' }),
  upperNormal: Object.freeze({ ...C80_R119_VIEWS.upperNormal, role: 'R120_2F_NORMAL', sceneIndex: 1269, rootCount: 212, rootFnv32: 'ccbd3884',
    name: 'Ylisrinne_R120_D1F_SYVENNYS_JA_TIKASKOUKUT_2F_NORMAL_WORK_TEST_HOST_HOLD__scene12003' }),
  upperService: Object.freeze({ ...C80_R119_VIEWS.upperService, role: 'R120_2F_SERVICE', sceneIndex: 1270, rootCount: 211, rootFnv32: 'd78d8ae3',
    name: 'Ylisrinne_R120_D1F_SYVENNYS_JA_TIKASKOUKUT_2F_SERVICE_WORK_TEST_HOST_HOLD__scene12004' }),
});

/**
 * R120L eeb6646f (Claude 8.12.2026, owner 23.25 "tee kevyempi", High H-R120 T6): mobile-weight copy of R120 07732d71.
 * Historical scenes outside the viewer set (292 + 1267-1270) keep their index and name but no roots; unreachable
 * nodes, meshes, accessors and bufferViews keep their index as empty placeholders. Every node, mesh, accessor and
 * byte reachable from the kept scenes is identical to R120. Counts, roots, FNVs and receipts as R120. 82.2 -> 38.0 MB.
 */
export const C80_R120L_WORK_TEST_ID = 'c80-r120l-eeb6646f-d-2f-sc12001-sc12004-light-work-test';
export const C80_R120L_SOURCE = Object.freeze({
  ...C80_R120_SOURCE,
  glbSha256: 'eeb6646f292d38959c0ab999b53c741079d2728119ac7c0a0f330513e33e41e4',
  glbBytes: 37_977_972,
  baseGlbSha256: C80_R120_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R120_SOURCE.chainGlbSha256, R120: C80_R120_SOURCE.glbSha256 }),
});
export const C80_R120L_VIEWS = Object.freeze(Object.fromEntries(Object.entries(C80_R120_VIEWS).map(([key, view]) =>
  [key, Object.freeze({ ...view, role: view.role.replace('R120_', 'R120L_') })])));

/**
 * R121 73db0911 (Claude 9.12.2026, owner 10.48 "lattialämmityksen jaksot ja talotekniikka malliin"): D1F electric floor
 * heating zones A (Huone 2 + corridor, DEVI DTIP-10 120 m 1200 W cc 110), B (lobby + vaatehuone, 140 m 1400 W cc 100)
 * and C (KPH + sauna, 100 m 1000 W cc 100) from the 2015 design PDF, serpentine path and cold leads to the three Themo
 * thermostats are WORK_ASSUMPTION. Base R120L eeb6646f (mobile weight). m5System SAHKO. WORK_TEST/HOST_HOLD.
 */
export const C80_R121_WORK_TEST_ID = 'c80-r121-73db0911-d-2f-sc12101-sc12104-work-test';
export const C80_R121_SOURCE = Object.freeze({
  ...C80_R120L_SOURCE,
  glbSha256: '73db0911d807afa67cf360e0cdf47e91b86d6955c7a7897cc272e842d69bd973',
  glbBytes: 36_402_508,
  baseGlbSha256: C80_R120L_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R120L_SOURCE.chainGlbSha256, R120L: C80_R120L_SOURCE.glbSha256 }),
  sceneCount: 1275, nodeCount: 16376, meshCount: 6461, materialCount: 914, accessorCount: 14048, bufferViewCount: 14055,
  extraRootsBoth: Object.freeze([...C80_R120L_SOURCE.extraRootsBoth, 16373, 16374, 16375]),
});
export const C80_R121_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R120_VIEWS.dNormal, role: 'R121_D_NORMAL', sceneIndex: 1271, rootCount: 665, rootFnv32: 'adc0901b',
    name: 'Ylisrinne_R121_D1F_LATTIALAMMITYS_ABC_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene12101' }),
  dService: Object.freeze({ ...C80_R120_VIEWS.dService, role: 'R121_D_SERVICE', sceneIndex: 1272, rootCount: 664, rootFnv32: '8e4fd970',
    name: 'Ylisrinne_R121_D1F_LATTIALAMMITYS_ABC_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene12102' }),
  upperNormal: Object.freeze({ ...C80_R120_VIEWS.upperNormal, role: 'R121_2F_NORMAL', sceneIndex: 1273, rootCount: 212, rootFnv32: 'ccbd3884',
    name: 'Ylisrinne_R121_D1F_LATTIALAMMITYS_ABC_2F_NORMAL_WORK_TEST_HOST_HOLD__scene12103' }),
  upperService: Object.freeze({ ...C80_R120_VIEWS.upperService, role: 'R121_2F_SERVICE', sceneIndex: 1274, rootCount: 211, rootFnv32: 'd78d8ae3',
    name: 'Ylisrinne_R121_D1F_LATTIALAMMITYS_ABC_2F_SERVICE_WORK_TEST_HOST_HOLD__scene12104' }),
});
/**
 * R161 e4c5f8cb (Claude 12.12.2026, owner 23.21 transfer from ChatGPT ASTRA-R161-1212-A13): ChatGPT R160 3bf6d028 A-D
 * MEP (R155 waste water, R156 exhaust air, R157-R159 cold water) on top of R121, plus m5System metadata for copied and
 * new networks, the four viewer views (BOTH/2F x normal/service) and single-parent copies for new nodes. BIN = R160.
 * Root receipt R121 -> R161 below (null = removed in the ChatGPT branch without a traceable successor). WORK_TEST/HOST_HOLD.
 */
const R161_ROOT_RECEIPT = Object.freeze({"3698": 17110, "11721": 16962, "11722": 16963, "11723": 16965, "12243": 17093, "12244": 17095, "12245": 17094, "12316": 17114, "12433": 16418, "12437": 17090, "12477": 16426, "12558": 17086, "12633": 16417, "13179": 16420, "13180": 16421, "13181": 16422, "13184": 17074, "13250": 17113, "13537": 17117, "13923": null, "13929": null, "13930": 17118, "13972": 16535, "13976": 17091, "14085": 17111, "14503": null, "14504": null, "15119": 17120, "15240": 16539, "15246": 17088, "15248": 17053, "15251": 17089, "15253": 17116, "15256": 16540, "15327": 17115, "15710": null, "15786": 17079, "15787": 17076, "15788": 17077, "15814": null, "15916": null, "15941": null, "15942": 16463, "16068": 16464, "16070": 16470, "16082": 17119, "12261": 17053, "13535": null});
export const C80_R161_WORK_TEST_ID = 'c80-r161-e4c5f8cb-ad-tate-sc16101-sc16104-work-test';
export const C80_R161_SOURCE = Object.freeze({
  ...C80_R121_SOURCE,
  glbSha256: 'e4c5f8cbe8cafa1aa7348c7f651c6aacb89313ec5bd7cb71785b890e5ed8c98f',
  glbBytes: 61_091_480,
  baseGlbSha256: '3bf6d0283479af72ddf4ba9b43929e3ba75b63a0a2145ceb4276ea638f6d0592',
  chainGlbSha256: Object.freeze({ ...C80_R121_SOURCE.chainGlbSha256, R121: C80_R121_SOURCE.glbSha256, R160: '3bf6d0283479af72ddf4ba9b43929e3ba75b63a0a2145ceb4276ea638f6d0592' }),
  sceneCount: 1328, nodeCount: 17356, meshCount: 7119, materialCount: 1015, accessorCount: 14680, bufferViewCount: 14687,
  defaultScene: 1324,
  extraRoots: Object.freeze(C80_R121_SOURCE.extraRoots.map(id => (id in R161_ROOT_RECEIPT ? R161_ROOT_RECEIPT[id] : id)).filter(id => id !== null)),
  extraRootsBoth: Object.freeze(C80_R121_SOURCE.extraRootsBoth.map(id => (id in R161_ROOT_RECEIPT ? R161_ROOT_RECEIPT[id] : id)).filter(id => id !== null)),
  extraRootsUpper: Object.freeze((C80_R121_SOURCE.extraRootsUpper ?? []).map(id => (id in R161_ROOT_RECEIPT ? R161_ROOT_RECEIPT[id] : id)).filter(id => id !== null)),
});
export const C80_R161_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R121_VIEWS.dNormal, role: 'R161_D_NORMAL', sceneIndex: 1324, rootCount: 733, rootFnv32: '6ce5d681',
    name: 'Ylisrinne_R161_AD_TATE_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene16101' }),
  dService: Object.freeze({ ...C80_R121_VIEWS.dService, role: 'R161_D_SERVICE', sceneIndex: 1325, rootCount: 737, rootFnv32: '2929dc8a',
    name: 'Ylisrinne_R161_AD_TATE_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene16102' }),
  upperNormal: Object.freeze({ ...C80_R121_VIEWS.upperNormal, role: 'R161_2F_NORMAL', sceneIndex: 1326, rootCount: 214, rootFnv32: 'cadba4df',
    name: 'Ylisrinne_R161_AD_TATE_2F_NORMAL_WORK_TEST_HOST_HOLD__scene16103' }),
  upperService: Object.freeze({ ...C80_R121_VIEWS.upperService, role: 'R161_2F_SERVICE', sceneIndex: 1327, rootCount: 213, rootFnv32: '987a535e',
    name: 'Ylisrinne_R161_AD_TATE_2F_SERVICE_WORK_TEST_HOST_HOLD__scene16104' }),
});
/**
 * R162 47bc92f0 (Claude 13.12.2026, owner 12.12 23.55): R161 + KIV005 inner parts under the 2026 photo rehost (BOTH 7/7),
 * D1F floor heating B (134.63 m, cc 92.5 mm) and C (99.29 m, cc 87.5 mm, drains/Harvia keepout >= 60 mm) rerouted,
 * missing non-geometric extras inherited onto 314 COW copies. R161 content byte-identical. WORK_TEST/HOST_HOLD.
 */
const R162_ROOT_RECEIPT = Object.freeze({"16372": 17364, "16374": 17365, "16375": 17366});
const r162Root = id => (id in R162_ROOT_RECEIPT ? R162_ROOT_RECEIPT[id] : id);
export const C80_R162_WORK_TEST_ID = 'c80-r162-47bc92f0-kiv005-ll-sc16201-sc16204-work-test';
export const C80_R162_SOURCE = Object.freeze({
  ...C80_R161_SOURCE,
  glbSha256: '47bc92f059af27869f975e49d4238af4a0da659da6895fbb4040d63abc23c84c',
  glbBytes: 61_754_988,
  baseGlbSha256: C80_R161_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R161_SOURCE.chainGlbSha256, R161: C80_R161_SOURCE.glbSha256 }),
  sceneCount: 1332, nodeCount: 17367, meshCount: 7121, materialCount: 1015, accessorCount: 14692, bufferViewCount: 14699,
  defaultScene: 1328,
  extraRoots: Object.freeze(C80_R161_SOURCE.extraRoots.map(r162Root)),
  extraRootsBoth: Object.freeze(C80_R161_SOURCE.extraRootsBoth.map(r162Root)),
  extraRootsUpper: Object.freeze((C80_R161_SOURCE.extraRootsUpper ?? []).map(r162Root)),
});
export const C80_R162_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R161_VIEWS.dNormal, role: 'R162_D_NORMAL', sceneIndex: 1328, rootCount: 733, rootFnv32: '413b5019',
    name: 'Ylisrinne_R162_AD_TATE_KIV005_LL_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene16201' }),
  dService: Object.freeze({ ...C80_R161_VIEWS.dService, role: 'R162_D_SERVICE', sceneIndex: 1329, rootCount: 737, rootFnv32: '70881d22',
    name: 'Ylisrinne_R162_AD_TATE_KIV005_LL_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene16202' }),
  upperNormal: Object.freeze({ ...C80_R161_VIEWS.upperNormal, role: 'R162_2F_NORMAL', sceneIndex: 1330, rootCount: 214, rootFnv32: 'cadba4df',
    name: 'Ylisrinne_R162_AD_TATE_KIV005_LL_2F_NORMAL_WORK_TEST_HOST_HOLD__scene16203' }),
  upperService: Object.freeze({ ...C80_R161_VIEWS.upperService, role: 'R162_2F_SERVICE', sceneIndex: 1331, rootCount: 213, rootFnv32: '987a535e',
    name: 'Ylisrinne_R162_AD_TATE_KIV005_LL_2F_SERVICE_WORK_TEST_HOST_HOLD__scene16204' }),
});
/**
 * R163 a6c753a6 (Claude 13.12.2026, owner 13.12 00.33): R162 + D2F kitchen/stair upper light shafts to the photo-fitted
 * roof domes, and roof penetrations from the 24.11.2026 aerial (WW vent caps C/B/A, boxes D/B). Only new roots;
 * R162 content byte-identical. WORK_TEST/HOST_HOLD.
 */
const R163_ROOT_RECEIPT = Object.freeze({});
const r163Root = id => (id in R163_ROOT_RECEIPT ? R163_ROOT_RECEIPT[id] : id);
export const C80_R163_WORK_TEST_ID = 'c80-r163-a6c753a6-d2f-valokuilut-sc16301-sc16304-work-test';
export const C80_R163_SOURCE = Object.freeze({
  ...C80_R162_SOURCE,
  glbSha256: 'a6c753a6ead3e3c6f40c95801a12dd8365c5bd32bada2f9953420a270adeaf22',
  glbBytes: 61_783_968,
  baseGlbSha256: C80_R162_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R162_SOURCE.chainGlbSha256, R162: C80_R162_SOURCE.glbSha256 }),
  sceneCount: 1336, nodeCount: 17375, meshCount: 7128, materialCount: 1015, accessorCount: 14712, bufferViewCount: 14719,
  defaultScene: 1332,
  extraRoots: Object.freeze(C80_R162_SOURCE.extraRoots.map(r163Root)),
  extraRootsBoth: Object.freeze(C80_R162_SOURCE.extraRootsBoth.map(r163Root)),
  extraRootsUpper: Object.freeze((C80_R162_SOURCE.extraRootsUpper ?? []).map(r163Root)),
});
export const C80_R163_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R162_VIEWS.dNormal, role: 'R163_D_NORMAL', sceneIndex: 1332, rootCount: 736, rootFnv32: '182431d6',
    name: 'Ylisrinne_R163_AD_TATE_D2F_LIGHTSHAFTS_ROOF_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene16301' }),
  dService: Object.freeze({ ...C80_R162_VIEWS.dService, role: 'R163_D_SERVICE', sceneIndex: 1333, rootCount: 740, rootFnv32: '9541531f',
    name: 'Ylisrinne_R163_AD_TATE_D2F_LIGHTSHAFTS_ROOF_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene16302' }),
  upperNormal: Object.freeze({ ...C80_R162_VIEWS.upperNormal, role: 'R163_2F_NORMAL', sceneIndex: 1334, rootCount: 215, rootFnv32: '5f2cb005',
    name: 'Ylisrinne_R163_AD_TATE_D2F_LIGHTSHAFTS_ROOF_2F_NORMAL_WORK_TEST_HOST_HOLD__scene16303' }),
  upperService: Object.freeze({ ...C80_R162_VIEWS.upperService, role: 'R163_2F_SERVICE', sceneIndex: 1335, rootCount: 214, rootFnv32: '8e2802f2',
    name: 'Ylisrinne_R163_AD_TATE_D2F_LIGHTSHAFTS_ROOF_2F_SERVICE_WORK_TEST_HOST_HOLD__scene16304' }),
});
/**
 * R164 c88581a7 (Claude 13.12.2026, owner 13.12 01.07 photo review): R163 + D1F KPH mirror cabinet and vanity get the
 * owner's photo colours (31 material-less meshes). Root 17115 -> 17406 in BOTH normal. WORK_TEST/HOST_HOLD.
 */
const R164_ROOT_RECEIPT = Object.freeze({"17115": 17406});
const r164Root = id => (id in R164_ROOT_RECEIPT ? R164_ROOT_RECEIPT[id] : id);
export const C80_R164_WORK_TEST_ID = 'c80-r164-c88581a7-kph-kuvamateriaalit-sc16401-sc16404-work-test';
export const C80_R164_SOURCE = Object.freeze({
  ...C80_R163_SOURCE,
  glbSha256: 'c88581a797ac286964b53bd5c804d8a1781745b7370f19175023a4f6aef50d6d',
  glbBytes: 61_847_788,
  baseGlbSha256: C80_R163_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R163_SOURCE.chainGlbSha256, R163: C80_R163_SOURCE.glbSha256 }),
  sceneCount: 1340, nodeCount: 17407, meshCount: 7159, materialCount: 1019, accessorCount: 14712, bufferViewCount: 14719,
  defaultScene: 1336,
  extraRoots: Object.freeze(C80_R163_SOURCE.extraRoots.map(r164Root)),
  extraRootsBoth: Object.freeze(C80_R163_SOURCE.extraRootsBoth.map(r164Root)),
  extraRootsUpper: Object.freeze((C80_R163_SOURCE.extraRootsUpper ?? []).map(r164Root)),
});
export const C80_R164_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R163_VIEWS.dNormal, role: 'R164_D_NORMAL', sceneIndex: 1336, rootCount: 736, rootFnv32: '8023e703',
    name: 'Ylisrinne_R164_AD_TATE_KPH_PHOTO_MATERIALS_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene16401' }),
  dService: Object.freeze({ ...C80_R163_VIEWS.dService, role: 'R164_D_SERVICE', sceneIndex: 1337, rootCount: 740, rootFnv32: '9541531f',
    name: 'Ylisrinne_R164_AD_TATE_KPH_PHOTO_MATERIALS_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene16402' }),
  upperNormal: Object.freeze({ ...C80_R163_VIEWS.upperNormal, role: 'R164_2F_NORMAL', sceneIndex: 1338, rootCount: 215, rootFnv32: '5f2cb005',
    name: 'Ylisrinne_R164_AD_TATE_KPH_PHOTO_MATERIALS_2F_NORMAL_WORK_TEST_HOST_HOLD__scene16403' }),
  upperService: Object.freeze({ ...C80_R163_VIEWS.upperService, role: 'R164_2F_SERVICE', sceneIndex: 1339, rootCount: 214, rootFnv32: '8e2802f2',
    name: 'Ylisrinne_R164_AD_TATE_KPH_PHOTO_MATERIALS_2F_SERVICE_WORK_TEST_HOST_HOLD__scene16404' }),
});
/**
 * R165 38692d37 (Claude 13.12.2026, owner VAIHE 11A): R164 + material fixes per mesh in all four views (576/607 -> 229
 * material-less), D2F kitchen shaft also in 2F views, sauna window photo materials. 80 roots COW'd (receipt). WORK_TEST/HOST_HOLD.
 */
const R165_ROOT_RECEIPT = Object.freeze({"16425": 17437, "7648": 17438, "9201": 17439, "9202": 17440, "9203": 17441, "9204": 17442, "9205": 17443, "9206": 17444, "9207": 17445, "9208": 17446, "12422": 17447, "12423": 17448, "12424": 17449, "12425": 17450, "12426": 17451, "12427": 17452, "12428": 17453, "12429": 17454, "8857": 17476, "16060": 17515, "15834": 17516, "15835": 17517, "15836": 17518, "15837": 17519, "15838": 17520, "15839": 17521, "15840": 17522, "15841": 17523, "15842": 17524, "15843": 17525, "15844": 17526, "15845": 17527, "15846": 17528, "15847": 17529, "15848": 17530, "15849": 17531, "15850": 17532, "15851": 17533, "15852": 17534, "15853": 17535, "15854": 17536, "15855": 17537, "15856": 17538, "15857": 17539, "15858": 17540, "15859": 17541, "15860": 17542, "15861": 17543, "15862": 17544, "15863": 17545, "15864": 17546, "15865": 17547, "15866": 17548, "15867": 17549, "15868": 17550, "15869": 17551, "15886": 17552, "15887": 17553, "15893": 17554, "15894": 17555, "15895": 17556, "15896": 17557, "15897": 17558, "15898": 17559, "15899": 17560, "15900": 17561, "15901": 17562, "15902": 17563, "15904": 17564, "15905": 17565, "15906": 17566, "15907": 17567, "12622": 17591, "17406": 17613, "17116": 17618, "16156": 17671, "16157": 17724, "16158": 17777, "15351": 17781, "13640": 17834});
const r165Root = id => (id in R165_ROOT_RECEIPT ? R165_ROOT_RECEIPT[id] : id);
export const C80_R165_WORK_TEST_ID = 'c80-r165-38692d37-v11a-materiaalit-sc16501-sc16504-work-test';
export const C80_R165_SOURCE = Object.freeze({
  ...C80_R164_SOURCE,
  glbSha256: '38692d3771092a07de463d084ad436fe183a7c8756c9b6e9f96419e6e1385595',
  glbBytes: 62_493_932,
  baseGlbSha256: C80_R164_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R164_SOURCE.chainGlbSha256, R164: C80_R164_SOURCE.glbSha256 }),
  sceneCount: 1344, nodeCount: 17835, meshCount: 7440, materialCount: 1028, accessorCount: 14712, bufferViewCount: 14719,
  defaultScene: 1340,
  extraRoots: Object.freeze(C80_R164_SOURCE.extraRoots.map(r165Root)),
  extraRootsBoth: Object.freeze(C80_R164_SOURCE.extraRootsBoth.map(r165Root)),
  extraRootsUpper: Object.freeze((C80_R164_SOURCE.extraRootsUpper ?? []).map(r165Root)),
});
export const C80_R165_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R164_VIEWS.dNormal, role: 'R165_D_NORMAL', sceneIndex: 1340, rootCount: 736, rootFnv32: 'ac05a93a',
    name: 'Ylisrinne_R165_AD_TATE_V11A_MATERIALS_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene16501' }),
  dService: Object.freeze({ ...C80_R164_VIEWS.dService, role: 'R165_D_SERVICE', sceneIndex: 1341, rootCount: 740, rootFnv32: '2a99325d',
    name: 'Ylisrinne_R165_AD_TATE_V11A_MATERIALS_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene16502' }),
  upperNormal: Object.freeze({ ...C80_R164_VIEWS.upperNormal, role: 'R165_2F_NORMAL', sceneIndex: 1342, rootCount: 217, rootFnv32: '11d5072a',
    name: 'Ylisrinne_R165_AD_TATE_V11A_MATERIALS_2F_NORMAL_WORK_TEST_HOST_HOLD__scene16503' }),
  upperService: Object.freeze({ ...C80_R164_VIEWS.upperService, role: 'R165_2F_SERVICE', sceneIndex: 1343, rootCount: 216, rootFnv32: 'df3a5309',
    name: 'Ylisrinne_R165_AD_TATE_V11A_MATERIALS_2F_SERVICE_WORK_TEST_HOST_HOLD__scene16504' }),
});
/**
 * R167 b6c7cf3b (Claude 13.12.2026, owner VAIHE 12A): R165 + ChatGPT R166 build.py roof technology (native166 205eca33) in all
 * four views (44 R166 roots mapped, 31 new BOTH roots, shaft rims 17915/17916 in 2F), R156/R165 materials restored on the
 * R166 parts, building-services material-less 82 -> 0, SC301 V50/V32 VESI -> VIEMARI. 47 roots COW'd (receipt). WORK_TEST/HOST_HOLD.
 */
const R167_ROOT_RECEIPT = Object.freeze({"17111": 18141, "14381": 18142, "17618": 18218, "13325": 17856, "17119": 17859, "17120": 17864, "16540": 17866, "15268": 17867, "17121": 18219, "17122": 18220, "17123": 18221, "17124": 18222, "17125": 18223, "17126": 18224, "17127": 18225, "17128": 18226, "17129": 18227, "17130": 18228, "17131": 18229, "17132": 18230, "17151": 18231, "17152": 18232, "17153": 18233, "17154": 18234, "17155": 18235, "17156": 18236, "17157": 18237, "17158": 18238, "17159": 18239, "17160": 18240, "17161": 18241, "17162": 18242, "17163": 18243, "17164": 18244, "17165": 18245, "17166": 18246, "17167": 18247, "17168": 18248, "17169": 18249, "17170": 18250, "17171": 18251, "17172": 18252, "17173": 18253, "17174": 18254, "17374": 18260, "16416": 18285, "12242": 18287});
const r167Root = id => (id in R167_ROOT_RECEIPT ? R167_ROOT_RECEIPT[id] : id);
export const C80_R167_WORK_TEST_ID = 'c80-r167-b6c7cf3b-v12a-r166-katto-sc16701-sc16704-work-test';
export const C80_R167_SOURCE = Object.freeze({
  ...C80_R165_SOURCE,
  glbSha256: 'b6c7cf3bd9f93b736320d0a5eba3266b3f05a8ec772e2f497a13df8199886e33',
  glbBytes: 67_448_960,
  baseGlbSha256: C80_R165_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R165_SOURCE.chainGlbSha256, R165: C80_R165_SOURCE.glbSha256 }),
  sceneCount: 1350, nodeCount: 18288, meshCount: 7894, materialCount: 1047, accessorCount: 14980, bufferViewCount: 14987,
  defaultScene: 1346,
  extraRoots: Object.freeze(C80_R165_SOURCE.extraRoots.map(r167Root)),
  extraRootsBoth: Object.freeze(C80_R165_SOURCE.extraRootsBoth.map(r167Root)),
  extraRootsUpper: Object.freeze((C80_R165_SOURCE.extraRootsUpper ?? []).map(r167Root)),
});
export const C80_R167_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R165_VIEWS.dNormal, role: 'R167_D_NORMAL', sceneIndex: 1346, rootCount: 767, rootFnv32: 'a9369bd2',
    name: 'Ylisrinne_R167_AD_TATE_V12A_R166_ROOF_INTEGRATED_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene16701' }),
  dService: Object.freeze({ ...C80_R165_VIEWS.dService, role: 'R167_D_SERVICE', sceneIndex: 1347, rootCount: 771, rootFnv32: '72c7bd85',
    name: 'Ylisrinne_R167_AD_TATE_V12A_R166_ROOF_INTEGRATED_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene16702' }),
  upperNormal: Object.freeze({ ...C80_R165_VIEWS.upperNormal, role: 'R167_2F_NORMAL', sceneIndex: 1348, rootCount: 219, rootFnv32: '11bfa956',
    name: 'Ylisrinne_R167_AD_TATE_V12A_R166_ROOF_INTEGRATED_2F_NORMAL_WORK_TEST_HOST_HOLD__scene16703' }),
  upperService: Object.freeze({ ...C80_R165_VIEWS.upperService, role: 'R167_2F_SERVICE', sceneIndex: 1349, rootCount: 218, rootFnv32: 'b75fe607',
    name: 'Ylisrinne_R167_AD_TATE_V12A_R166_ROOF_INTEGRATED_2F_SERVICE_WORK_TEST_HOST_HOLD__scene16704' }),
});
/**
 * R169 5d9ed235 (Claude 13.12.2026, owner VAIHE 12A photo comparison): R167 + D2F kitchen from owner photos 1.11.2026 (island
 * worktop light, south window sash room side white, Savo airflow arrows 12051 in service views only). WORK_TEST/HOST_HOLD.
 */
const R169_ROOT_RECEIPT = Object.freeze({"15593": 18293});
const r169Root = id => (id in R169_ROOT_RECEIPT ? R169_ROOT_RECEIPT[id] : id);
export const C80_R169_WORK_TEST_ID = 'c80-r169-5d9ed235-v12a-d2f-keittio-kuva-sc16901-sc16904-work-test';
export const C80_R169_SOURCE = Object.freeze({
  ...C80_R167_SOURCE,
  glbSha256: '5d9ed235075b4d052dab970ad6f914f7a76cc80119cc2e174ec9868647c53d28',
  glbBytes: 67_487_276,
  baseGlbSha256: C80_R167_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R167_SOURCE.chainGlbSha256, R167: C80_R167_SOURCE.glbSha256 }),
  sceneCount: 1354, nodeCount: 18294, meshCount: 7896, materialCount: 1049, accessorCount: 14983, bufferViewCount: 14990,
  defaultScene: 1350,
  extraRoots: Object.freeze(C80_R167_SOURCE.extraRoots.map(r169Root)),
  extraRootsBoth: Object.freeze(C80_R167_SOURCE.extraRootsBoth.map(r169Root)),
  extraRootsUpper: Object.freeze((C80_R167_SOURCE.extraRootsUpper ?? []).map(r169Root)),
});
export const C80_R169_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R167_VIEWS.dNormal, role: 'R169_D_NORMAL', sceneIndex: 1350, rootCount: 767, rootFnv32: '380767e9',
    name: 'Ylisrinne_R169_AD_TATE_V12A_D2F_KITCHEN_PHOTO_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene16901' }),
  dService: Object.freeze({ ...C80_R167_VIEWS.dService, role: 'R169_D_SERVICE', sceneIndex: 1351, rootCount: 772, rootFnv32: '014c41fb',
    name: 'Ylisrinne_R169_AD_TATE_V12A_D2F_KITCHEN_PHOTO_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene16902' }),
  upperNormal: Object.freeze({ ...C80_R167_VIEWS.upperNormal, role: 'R169_2F_NORMAL', sceneIndex: 1352, rootCount: 219, rootFnv32: '74a90ce9',
    name: 'Ylisrinne_R169_AD_TATE_V12A_D2F_KITCHEN_PHOTO_2F_NORMAL_WORK_TEST_HOST_HOLD__scene16903' }),
  upperService: Object.freeze({ ...C80_R167_VIEWS.upperService, role: 'R169_2F_SERVICE', sceneIndex: 1353, rootCount: 219, rootFnv32: '56214d41',
    name: 'Ylisrinne_R169_AD_TATE_V12A_D2F_KITCHEN_PHOTO_2F_SERVICE_WORK_TEST_HOST_HOLD__scene16904' }),
});
/**
 * R170 54812220 (Claude 13.12.2026, owner VAIHE 12A photo comparison): R169 + D1F terrace window (photos 31.10./4.11.):
 * vent hatch white, mullion room side white, louvre slats light grey, D1F wall grilles taupe; named WHITE parts get materials.
 */
const R170_ROOT_RECEIPT = Object.freeze({"17364": 18354, "9194": 18368, "12409": 18377, "17516": 18378, "17517": 18379, "17518": 18380, "17519": 18381, "17520": 18382, "17521": 18383, "17522": 18384, "17523": 18385, "17524": 18386, "17525": 18387, "17526": 18388, "17527": 18389, "17528": 18390, "17529": 18391, "17530": 18392, "17531": 18393, "17532": 18394, "17533": 18395, "17534": 18396, "17535": 18397, "17536": 18398, "17537": 18399, "17538": 18400, "17539": 18401, "17540": 18402, "17541": 18403, "17542": 18404, "17543": 18405, "17544": 18406, "17545": 18407, "17546": 18408, "17547": 18409, "17548": 18410, "17549": 18411, "17550": 18412, "17551": 18413, "15870": 18414, "15888": 18415, "15889": 18416, "15890": 18417, "15891": 18418, "15892": 18419, "15903": 18420, "17564": 18421, "17565": 18422, "17566": 18423, "17567": 18424, "17613": 18434, "13917": 18441, "13897": 18447, "13898": 18453, "13899": 18459, "13900": 18465, "13901": 18471, "13903": 18477, "17671": 18539, "17724": 18601, "17777": 18663, "17781": 18666, "17834": 18676});
const r170Root = id => (id in R170_ROOT_RECEIPT ? R170_ROOT_RECEIPT[id] : id);
export const C80_R170_WORK_TEST_ID = 'c80-r170-54812220-v12a-terassi-ikkuna-kuva-sc17001-sc17004-work-test';
export const C80_R170_SOURCE = Object.freeze({
  ...C80_R169_SOURCE,
  glbSha256: '54812220eafbdbfd4681cabc6a5bf2bd0400a34a935143efb6c39c107abdaf89',
  glbBytes: 68_052_772,
  baseGlbSha256: C80_R169_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R169_SOURCE.chainGlbSha256, R169: C80_R169_SOURCE.glbSha256 }),
  sceneCount: 1358, nodeCount: 18677, meshCount: 8078, materialCount: 1051, accessorCount: 14983, bufferViewCount: 14990,
  defaultScene: 1354,
  extraRoots: Object.freeze(C80_R169_SOURCE.extraRoots.map(r170Root)),
  extraRootsBoth: Object.freeze(C80_R169_SOURCE.extraRootsBoth.map(r170Root)),
  extraRootsUpper: Object.freeze((C80_R169_SOURCE.extraRootsUpper ?? []).map(r170Root)),
});
export const C80_R170_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R169_VIEWS.dNormal, role: 'R170_D_NORMAL', sceneIndex: 1354, rootCount: 767, rootFnv32: '4691827c',
    name: 'Ylisrinne_R170_AD_TATE_V12A_PHOTO_WINDOWS_WHITE_PARTS_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene17001' }),
  dService: Object.freeze({ ...C80_R169_VIEWS.dService, role: 'R170_D_SERVICE', sceneIndex: 1355, rootCount: 772, rootFnv32: '9e012cef',
    name: 'Ylisrinne_R170_AD_TATE_V12A_PHOTO_WINDOWS_WHITE_PARTS_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene17002' }),
  upperNormal: Object.freeze({ ...C80_R169_VIEWS.upperNormal, role: 'R170_2F_NORMAL', sceneIndex: 1356, rootCount: 219, rootFnv32: 'b41f0e8c',
    name: 'Ylisrinne_R170_AD_TATE_V12A_PHOTO_WINDOWS_WHITE_PARTS_2F_NORMAL_WORK_TEST_HOST_HOLD__scene17003' }),
  upperService: Object.freeze({ ...C80_R169_VIEWS.upperService, role: 'R170_2F_SERVICE', sceneIndex: 1357, rootCount: 219, rootFnv32: '2d2dcf3c',
    name: 'Ylisrinne_R170_AD_TATE_V12A_PHOTO_WINDOWS_WHITE_PARTS_2F_SERVICE_WORK_TEST_HOST_HOLD__scene17004' }),
});
/**
 * R171 64a3d44a (Claude 13.12.2026, owner hunch "ovi liian kaukana ikkunasta"): R170 + D1F north entry door moved 0.35 m east
 * towards the entrance-hall window (1974 drawing 1974-204-A-P-2 + owner photo 11.11.2026). Wall hole, door leaf group and boards above follow.
 */
const R171_ROOT_RECEIPT = Object.freeze({"12411": 18677, "14512": 18679, "12415": 18680});
const r171Root = id => (id in R171_ROOT_RECEIPT ? R171_ROOT_RECEIPT[id] : id);
export const C80_R171_WORK_TEST_ID = 'c80-r171-64a3d44a-v12a-d1f-ulko-ovi-piirustus-kuva-sc17101-sc17104-work-test';
export const C80_R171_SOURCE = Object.freeze({
  ...C80_R170_SOURCE,
  glbSha256: '64a3d44a7acaa4ac79aef0db5a09f1772dc65b46139af9e72f441873640937ad',
  glbBytes: 68_097_060,
  baseGlbSha256: C80_R170_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R170_SOURCE.chainGlbSha256, R170: C80_R170_SOURCE.glbSha256 }),
  sceneCount: 1362, nodeCount: 18681, meshCount: 8080, materialCount: 1051, accessorCount: 14988, bufferViewCount: 14995,
  defaultScene: 1358,
  extraRoots: Object.freeze(C80_R170_SOURCE.extraRoots.map(r171Root)),
  extraRootsBoth: Object.freeze(C80_R170_SOURCE.extraRootsBoth.map(r171Root)),
  extraRootsUpper: Object.freeze((C80_R170_SOURCE.extraRootsUpper ?? []).map(r171Root)),
});
export const C80_R171_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R170_VIEWS.dNormal, role: 'R171_D_NORMAL', sceneIndex: 1358, rootCount: 767, rootFnv32: 'c4ed1a30',
    name: 'Ylisrinne_R171_AD_TATE_V12A_D1F_NORTH_DOOR_PLAN_PHOTO_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene17101' }),
  dService: Object.freeze({ ...C80_R170_VIEWS.dService, role: 'R171_D_SERVICE', sceneIndex: 1359, rootCount: 772, rootFnv32: '94b41c9b',
    name: 'Ylisrinne_R171_AD_TATE_V12A_D1F_NORTH_DOOR_PLAN_PHOTO_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene17102' }),
  upperNormal: Object.freeze({ ...C80_R170_VIEWS.upperNormal, role: 'R171_2F_NORMAL', sceneIndex: 1360, rootCount: 219, rootFnv32: 'b41f0e8c',
    name: 'Ylisrinne_R171_AD_TATE_V12A_D1F_NORTH_DOOR_PLAN_PHOTO_2F_NORMAL_WORK_TEST_HOST_HOLD__scene17103' }),
  upperService: Object.freeze({ ...C80_R170_VIEWS.upperService, role: 'R171_2F_SERVICE', sceneIndex: 1361, rootCount: 219, rootFnv32: '2d2dcf3c',
    name: 'Ylisrinne_R171_AD_TATE_V12A_D1F_NORTH_DOOR_PLAN_PHOTO_2F_SERVICE_WORK_TEST_HOST_HOLD__scene17104' }),
});
/**
 * R172 665db1bd (Claude 13.12.2026, owner interior photo 19.23): R171 door move reverted (door sits at the west side wall),
 * entry window frame widened west 3.95 -> 3.70 (photo ratios + 1974 plan widths); pier door-window 0.25 m.
 */
const R172_ROOT_RECEIPT = Object.freeze({"18677": 18681, "18679": 18696, "18680": 12415, "18368": 18693, "9281": 18694, "5285": 18692});
const r172Root = id => (id in R172_ROOT_RECEIPT ? R172_ROOT_RECEIPT[id] : id);
export const C80_R172_WORK_TEST_ID = 'c80-r172-665db1bd-v12a-d1f-eteisen-ikkuna-kuva-sc17201-sc17204-work-test';
export const C80_R172_SOURCE = Object.freeze({
  ...C80_R171_SOURCE,
  glbSha256: '665db1bd6dd45ed5d87e28a34c41927c33acb4597976839e3694e86e2b57d17e',
  glbBytes: 68_149_044,
  baseGlbSha256: C80_R171_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R171_SOURCE.chainGlbSha256, R171: C80_R171_SOURCE.glbSha256 }),
  sceneCount: 1366, nodeCount: 18697, meshCount: 8093, materialCount: 1051, accessorCount: 15004, bufferViewCount: 15011,
  defaultScene: 1362,
  extraRoots: Object.freeze(C80_R171_SOURCE.extraRoots.map(r172Root)),
  extraRootsBoth: Object.freeze(C80_R171_SOURCE.extraRootsBoth.map(r172Root)),
  extraRootsUpper: Object.freeze((C80_R171_SOURCE.extraRootsUpper ?? []).map(r172Root)),
});
export const C80_R172_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R171_VIEWS.dNormal, role: 'R172_D_NORMAL', sceneIndex: 1362, rootCount: 767, rootFnv32: 'b1f64eab',
    name: 'Ylisrinne_R172_AD_TATE_V12A_D1F_NORTH_WINDOW_PHOTO_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene17201' }),
  dService: Object.freeze({ ...C80_R171_VIEWS.dService, role: 'R172_D_SERVICE', sceneIndex: 1363, rootCount: 772, rootFnv32: '2eae6422',
    name: 'Ylisrinne_R172_AD_TATE_V12A_D1F_NORTH_WINDOW_PHOTO_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene17202' }),
  upperNormal: Object.freeze({ ...C80_R171_VIEWS.upperNormal, role: 'R172_2F_NORMAL', sceneIndex: 1364, rootCount: 219, rootFnv32: 'b41f0e8c',
    name: 'Ylisrinne_R172_AD_TATE_V12A_D1F_NORTH_WINDOW_PHOTO_2F_NORMAL_WORK_TEST_HOST_HOLD__scene17203' }),
  upperService: Object.freeze({ ...C80_R171_VIEWS.upperService, role: 'R172_2F_SERVICE', sceneIndex: 1365, rootCount: 219, rootFnv32: '2d2dcf3c',
    name: 'Ylisrinne_R172_AD_TATE_V12A_D1F_NORTH_WINDOW_PHOTO_2F_SERVICE_WORK_TEST_HOST_HOLD__scene17204' }),
});
/**
 * R173 b1253ca5 (Claude 13.12.2026, High D171-SISA3-1312 SAVO600): R172 + D2F Savo IH7603W hood 600 mm above the induction glass
 * (owner 11.11.2026; donor MJ86 OWNER600 7400a70d): lower assembly down 122.54 mm, upper telescope 437.54 mm, ceiling 5.28 kept.
 */
const R173_ROOT_RECEIPT = Object.freeze({"17591": 18697, "12623": 18698, "12625": 18699, "12312": 18700, "12624": 18701});
const r173Root = id => (id in R173_ROOT_RECEIPT ? R173_ROOT_RECEIPT[id] : id);
export const C80_R173_WORK_TEST_ID = 'c80-r173-b1253ca5-v12a-d2f-savo600-sc17301-sc17304-work-test';
export const C80_R173_SOURCE = Object.freeze({
  ...C80_R172_SOURCE,
  glbSha256: 'b1253ca55042fa71ce1000b5d2db327d2852e3c588240b268560023c3c2edab6',
  glbBytes: 68_191_848,
  baseGlbSha256: C80_R172_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R172_SOURCE.chainGlbSha256, R172: C80_R172_SOURCE.glbSha256 }),
  sceneCount: 1370, nodeCount: 18702, meshCount: 8094, materialCount: 1051, accessorCount: 15005, bufferViewCount: 15012,
  defaultScene: 1366,
  extraRoots: Object.freeze(C80_R172_SOURCE.extraRoots.map(r173Root)),
  extraRootsBoth: Object.freeze(C80_R172_SOURCE.extraRootsBoth.map(r173Root)),
  extraRootsUpper: Object.freeze((C80_R172_SOURCE.extraRootsUpper ?? []).map(r173Root)),
});
export const C80_R173_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R172_VIEWS.dNormal, role: 'R173_D_NORMAL', sceneIndex: 1366, rootCount: 767, rootFnv32: '9635a795',
    name: 'Ylisrinne_R173_AD_TATE_V12A_D2F_SAVO600_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene17301' }),
  dService: Object.freeze({ ...C80_R172_VIEWS.dService, role: 'R173_D_SERVICE', sceneIndex: 1367, rootCount: 772, rootFnv32: 'fbaef40c',
    name: 'Ylisrinne_R173_AD_TATE_V12A_D2F_SAVO600_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene17302' }),
  upperNormal: Object.freeze({ ...C80_R172_VIEWS.upperNormal, role: 'R173_2F_NORMAL', sceneIndex: 1368, rootCount: 219, rootFnv32: '15d53286',
    name: 'Ylisrinne_R173_AD_TATE_V12A_D2F_SAVO600_2F_NORMAL_WORK_TEST_HOST_HOLD__scene17303' }),
  upperService: Object.freeze({ ...C80_R172_VIEWS.upperService, role: 'R173_2F_SERVICE', sceneIndex: 1369, rootCount: 219, rootFnv32: '442ba976',
    name: 'Ylisrinne_R173_AD_TATE_V12A_D2F_SAVO600_2F_SERVICE_WORK_TEST_HOST_HOLD__scene17304' }),
});
/**
 * R174 0418eee0 (Claude 13.12.2026): R173 + ChatGPT WORK-D-ROOF-TATE-1312-X1 D attic route fix in the 2F views
 * (IV160/fan/T110 from the BOTH geometry, old overlapping 2F branch out); insulation and timber-frame trials not taken.
 */
const R174_ROOT_RECEIPT = Object.freeze({"18285": 18702, "18287": 18735});
const r174Root = id => (id in R174_ROOT_RECEIPT ? R174_ROOT_RECEIPT[id] : id);
export const C80_R174_WORK_TEST_ID = 'c80-r174-0418eee0-v12a-d-ullakko-t110-iv160-sc17401-sc17404-work-test';
export const C80_R174_SOURCE = Object.freeze({
  ...C80_R173_SOURCE,
  glbSha256: '0418eee01383ba72c0395684a6b25164dcb7a20e422634ac1211f4165b24070a',
  glbBytes: 68_283_912,
  baseGlbSha256: C80_R173_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R173_SOURCE.chainGlbSha256, R173: C80_R173_SOURCE.glbSha256 }),
  sceneCount: 1374, nodeCount: 18738, meshCount: 8094, materialCount: 1051, accessorCount: 15005, bufferViewCount: 15012,
  defaultScene: 1370,
  extraRoots: Object.freeze(C80_R173_SOURCE.extraRoots.map(r174Root)),
  extraRootsBoth: Object.freeze(C80_R173_SOURCE.extraRootsBoth.map(r174Root)),
  extraRootsUpper: Object.freeze((C80_R173_SOURCE.extraRootsUpper ?? []).map(r174Root)),
});
export const C80_R174_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R173_VIEWS.dNormal, role: 'R174_D_NORMAL', sceneIndex: 1370, rootCount: 767, rootFnv32: '9635a795',
    name: 'Ylisrinne_R174_AD_TATE_V12A_D_ATTIC_T110_IV160_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene17401' }),
  dService: Object.freeze({ ...C80_R173_VIEWS.dService, role: 'R174_D_SERVICE', sceneIndex: 1371, rootCount: 772, rootFnv32: 'fbaef40c',
    name: 'Ylisrinne_R174_AD_TATE_V12A_D_ATTIC_T110_IV160_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene17402' }),
  upperNormal: Object.freeze({ ...C80_R173_VIEWS.upperNormal, role: 'R174_2F_NORMAL', sceneIndex: 1372, rootCount: 222, rootFnv32: '38d6e1db',
    name: 'Ylisrinne_R174_AD_TATE_V12A_D_ATTIC_T110_IV160_2F_NORMAL_WORK_TEST_HOST_HOLD__scene17403' }),
  upperService: Object.freeze({ ...C80_R173_VIEWS.upperService, role: 'R174_2F_SERVICE', sceneIndex: 1373, rootCount: 222, rootFnv32: '512f96cb',
    name: 'Ylisrinne_R174_AD_TATE_V12A_D_ATTIC_T110_IV160_2F_SERVICE_WORK_TEST_HOST_HOLD__scene17404' }),
});
/**
 * R175 93b03aff (Claude 13.12.2026, owner 21.17): R174 + MJ63 arrows only in SERVICE, two QA markers out, K18 KPH shelf white (photo 17.10.2026).
 */
const R175_ROOT_RECEIPT = Object.freeze({"17437": 18755, "16152": 18758});
const r175Root = id => (id in R175_ROOT_RECEIPT ? R175_ROOT_RECEIPT[id] : id);
export const C80_R175_WORK_TEST_ID = 'c80-r175-93b03aff-v12a-maalaisjarki-sc17501-sc17504-work-test';
export const C80_R175_SOURCE = Object.freeze({
  ...C80_R174_SOURCE,
  glbSha256: '93b03affdd68f950c817a907ad75d98450d446ccdbb513a884e3ea9c6ca6bd02',
  glbBytes: 68_356_152,
  baseGlbSha256: C80_R174_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R174_SOURCE.chainGlbSha256, R174: C80_R174_SOURCE.glbSha256 }),
  sceneCount: 1378, nodeCount: 18759, meshCount: 8111, materialCount: 1052, accessorCount: 15005, bufferViewCount: 15012,
  defaultScene: 1374,
  extraRoots: Object.freeze(C80_R174_SOURCE.extraRoots.map(r175Root)),
  extraRootsBoth: Object.freeze(C80_R174_SOURCE.extraRootsBoth.map(r175Root)),
  extraRootsUpper: Object.freeze((C80_R174_SOURCE.extraRootsUpper ?? []).map(r175Root)),
});
export const C80_R175_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R174_VIEWS.dNormal, role: 'R175_D_NORMAL', sceneIndex: 1374, rootCount: 764, rootFnv32: 'a8fc0058',
    name: 'Ylisrinne_R175_AD_TATE_V12A_COMMON_SENSE_FIXES_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene17501' }),
  dService: Object.freeze({ ...C80_R174_VIEWS.dService, role: 'R175_D_SERVICE', sceneIndex: 1375, rootCount: 772, rootFnv32: '74040f44',
    name: 'Ylisrinne_R175_AD_TATE_V12A_COMMON_SENSE_FIXES_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene17502' }),
  upperNormal: Object.freeze({ ...C80_R174_VIEWS.upperNormal, role: 'R175_2F_NORMAL', sceneIndex: 1376, rootCount: 222, rootFnv32: '38d6e1db',
    name: 'Ylisrinne_R175_AD_TATE_V12A_COMMON_SENSE_FIXES_2F_NORMAL_WORK_TEST_HOST_HOLD__scene17503' }),
  upperService: Object.freeze({ ...C80_R174_VIEWS.upperService, role: 'R175_2F_SERVICE', sceneIndex: 1377, rootCount: 222, rootFnv32: '512f96cb',
    name: 'Ylisrinne_R175_AD_TATE_V12A_COMMON_SENSE_FIXES_2F_SERVICE_WORK_TEST_HOST_HOLD__scene17504' }),
});
/**
 * R176 1b945eb1 (Claude 13.12.2026, owner 21.38): R175 + D2F kitchen row 132 mm towards the south wall (photo 1.11.2026 perspective fit:
 * worktop 2190, right gap 205; owner left 190 -> 215, 25 mm open). Tall row, LOW3, sink and under-sink parts move; worktop wall end stays.
 */
const R176_ROOT_RECEIPT = Object.freeze({"14497": 18759, "14070": 18760, "14081": 18761, "14084": 18762, "16414": 18768});
const r176Root = id => (id in R176_ROOT_RECEIPT ? R176_ROOT_RECEIPT[id] : id);
export const C80_R176_WORK_TEST_ID = 'c80-r176-1b945eb1-v12a-d2f-keittio-rivi-kuva-sc17601-sc17604-work-test';
export const C80_R176_SOURCE = Object.freeze({
  ...C80_R175_SOURCE,
  glbSha256: '1b945eb1f964a7a73fc7848acc1f8917d0f38a5f2b3e5120e8907c1611a7292e',
  glbBytes: 68_386_528,
  baseGlbSha256: C80_R175_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R175_SOURCE.chainGlbSha256, R175: C80_R175_SOURCE.glbSha256 }),
  sceneCount: 1382, nodeCount: 18769, meshCount: 8112, materialCount: 1052, accessorCount: 15007, bufferViewCount: 15014,
  defaultScene: 1378,
  extraRoots: Object.freeze(C80_R175_SOURCE.extraRoots.map(r176Root)),
  extraRootsBoth: Object.freeze(C80_R175_SOURCE.extraRootsBoth.map(r176Root)),
  extraRootsUpper: Object.freeze((C80_R175_SOURCE.extraRootsUpper ?? []).map(r176Root)),
});
export const C80_R176_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R175_VIEWS.dNormal, role: 'R176_D_NORMAL', sceneIndex: 1378, rootCount: 764, rootFnv32: '7ca960a8',
    name: 'Ylisrinne_R176_AD_TATE_V12A_D2F_KITCHEN_ROW_PHOTO_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene17601' }),
  dService: Object.freeze({ ...C80_R175_VIEWS.dService, role: 'R176_D_SERVICE', sceneIndex: 1379, rootCount: 772, rootFnv32: 'bd5a2344',
    name: 'Ylisrinne_R176_AD_TATE_V12A_D2F_KITCHEN_ROW_PHOTO_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene17602' }),
  upperNormal: Object.freeze({ ...C80_R175_VIEWS.upperNormal, role: 'R176_2F_NORMAL', sceneIndex: 1380, rootCount: 222, rootFnv32: 'aa936a7f',
    name: 'Ylisrinne_R176_AD_TATE_V12A_D2F_KITCHEN_ROW_PHOTO_2F_NORMAL_WORK_TEST_HOST_HOLD__scene17603' }),
  upperService: Object.freeze({ ...C80_R175_VIEWS.upperService, role: 'R176_2F_SERVICE', sceneIndex: 1381, rootCount: 222, rootFnv32: 'c373a0df',
    name: 'Ylisrinne_R176_AD_TATE_V12A_D2F_KITCHEN_ROW_PHOTO_2F_SERVICE_WORK_TEST_HOST_HOLD__scene17604' }),
});
/**
 * R177 a0f14613 (Claude 13.12.2026, owner 22.55): R176 + D1F KPH floor +80 mm over the adjacent floor and both KPH door clear tops 1935 mm
 * above the KPH floor / 2015 mm above the adjacent floor (owner field measure G2 KPH07 18.10.2026, Drive 1hqKoYCjelWzjeewlLdpowoJrgd5oqSwo).
 * KPH floor, drains, WC, washer, shower glass and K18 shelf +15.5 mm; door heads down to Z 2.028. Sauna unchanged.
 */
const R177_ROOT_RECEIPT = Object.freeze({"18434": 18781, "18755": 18870, "18676": 18883, "11996": 18884, "6960": 18885, "6847": 18886});
const r177Root = id => (id in R177_ROOT_RECEIPT ? R177_ROOT_RECEIPT[id] : id);
export const C80_R177_WORK_TEST_ID = 'c80-r177-a0f14613-v12a-d1f-kph-lattia80-ovi1935-sc17701-sc17704-work-test';
export const C80_R177_SOURCE = Object.freeze({
  ...C80_R176_SOURCE,
  glbSha256: 'a0f146130d5651b016540f850a94aac1666f6e037d7c5f04d1a1f77eaa210c9f',
  glbBytes: 68_735_080,
  baseGlbSha256: C80_R176_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R176_SOURCE.chainGlbSha256, R176: C80_R176_SOURCE.glbSha256 }),
  sceneCount: 1386, nodeCount: 18887, meshCount: 8114, materialCount: 1052, accessorCount: 15014, bufferViewCount: 15021,
  defaultScene: 1382,
  extraRoots: Object.freeze(C80_R176_SOURCE.extraRoots.map(r177Root)),
  extraRootsBoth: Object.freeze(C80_R176_SOURCE.extraRootsBoth.map(r177Root)),
  extraRootsUpper: Object.freeze((C80_R176_SOURCE.extraRootsUpper ?? []).map(r177Root)),
});
export const C80_R177_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R176_VIEWS.dNormal, role: 'R177_D_NORMAL', sceneIndex: 1382, rootCount: 764, rootFnv32: '57323b14',
    name: 'Ylisrinne_R177_AD_TATE_V12A_D1F_KPH_FLOOR80_DOOR1935_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene17701' }),
  dService: Object.freeze({ ...C80_R176_VIEWS.dService, role: 'R177_D_SERVICE', sceneIndex: 1383, rootCount: 772, rootFnv32: 'ef2379ac',
    name: 'Ylisrinne_R177_AD_TATE_V12A_D1F_KPH_FLOOR80_DOOR1935_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene17702' }),
  upperNormal: Object.freeze({ ...C80_R176_VIEWS.upperNormal, role: 'R177_2F_NORMAL', sceneIndex: 1384, rootCount: 222, rootFnv32: 'aa936a7f',
    name: 'Ylisrinne_R177_AD_TATE_V12A_D1F_KPH_FLOOR80_DOOR1935_2F_NORMAL_WORK_TEST_HOST_HOLD__scene17703' }),
  upperService: Object.freeze({ ...C80_R176_VIEWS.upperService, role: 'R177_2F_SERVICE', sceneIndex: 1385, rootCount: 222, rootFnv32: 'c373a0df',
    name: 'Ylisrinne_R177_AD_TATE_V12A_D1F_KPH_FLOOR80_DOOR1935_2F_SERVICE_WORK_TEST_HOST_HOLD__scene17704' }),
});
/**
 * R178 335b7d5b (Claude 14.12.2026, owner 23.25 "edistä"): R177 + D2F kitchen left socket 144 mm towards the right wall
 * (photo 1.11.2026 IMG_20261101_160441: centre 142 mm from the tile joint, Y 2.192). Socket group 12392/12393 -> 18887/18888.
 */
const R178_ROOT_RECEIPT = Object.freeze({"18293": 18891, "17866": 18893});
const r178Root = id => (id in R178_ROOT_RECEIPT ? R178_ROOT_RECEIPT[id] : id);
export const C80_R178_WORK_TEST_ID = 'c80-r178-335b7d5b-v12a-d2f-keittio-pistorasia-kuva-sc17801-sc17804-work-test';
export const C80_R178_SOURCE = Object.freeze({
  ...C80_R177_SOURCE,
  glbSha256: '335b7d5b77649c424124785f4ea7058b70a0bc68909094e1be8398a59cae6215',
  glbBytes: 68_775_176,
  baseGlbSha256: C80_R177_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R177_SOURCE.chainGlbSha256, R177: C80_R177_SOURCE.glbSha256 }),
  sceneCount: 1390, nodeCount: 18894, meshCount: 8115, materialCount: 1052, accessorCount: 15015, bufferViewCount: 15022,
  defaultScene: 1386,
  extraRoots: Object.freeze(C80_R177_SOURCE.extraRoots.map(r178Root)),
  extraRootsBoth: Object.freeze(C80_R177_SOURCE.extraRootsBoth.map(r178Root)),
  extraRootsUpper: Object.freeze((C80_R177_SOURCE.extraRootsUpper ?? []).map(r178Root)),
});
export const C80_R178_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R177_VIEWS.dNormal, role: 'R178_D_NORMAL', sceneIndex: 1386, rootCount: 764, rootFnv32: '7f8c7f63',
    name: 'Ylisrinne_R178_AD_TATE_V12A_D2F_KITCHEN_LEFT_SOCKET_PHOTO_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene17801' }),
  dService: Object.freeze({ ...C80_R177_VIEWS.dService, role: 'R178_D_SERVICE', sceneIndex: 1387, rootCount: 772, rootFnv32: 'c59eb23f',
    name: 'Ylisrinne_R178_AD_TATE_V12A_D2F_KITCHEN_LEFT_SOCKET_PHOTO_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene17802' }),
  upperNormal: Object.freeze({ ...C80_R177_VIEWS.upperNormal, role: 'R178_2F_NORMAL', sceneIndex: 1388, rootCount: 222, rootFnv32: '7cb55940',
    name: 'Ylisrinne_R178_AD_TATE_V12A_D2F_KITCHEN_LEFT_SOCKET_PHOTO_2F_NORMAL_WORK_TEST_HOST_HOLD__scene17803' }),
  upperService: Object.freeze({ ...C80_R177_VIEWS.upperService, role: 'R178_2F_SERVICE', sceneIndex: 1389, rootCount: 222, rootFnv32: '71cadde0',
    name: 'Ylisrinne_R178_AD_TATE_V12A_D2F_KITCHEN_LEFT_SOCKET_PHOTO_2F_SERVICE_WORK_TEST_HOST_HOLD__scene17804' }),
});
/**
 * R179 1cf401ed (Claude 14.12.2026, owner "voit jatkaa"): R178 + MJ79 D1F bedroom PR03/PR05 as angled Exxact doubles (photo 12 2025,
 * owner 12.11.2026); the lost MJ79 opt-in donor is rebuilt by cloning the kitchen angled Exxact (18887/18888). Host 12510 -> 18928.
 */
const R179_ROOT_RECEIPT = Object.freeze({"12510": 18928});
const r179Root = id => (id in R179_ROOT_RECEIPT ? R179_ROOT_RECEIPT[id] : id);
export const C80_R179_WORK_TEST_ID = 'c80-r179-1cf401ed-v12a-d1f-mj79-exxact-vino-sc17901-sc17904-work-test';
export const C80_R179_SOURCE = Object.freeze({
  ...C80_R178_SOURCE,
  glbSha256: '1cf401edda96de1d231bb1ef64c273d773d520cf09d43fdf69aa828f0e6b6b46',
  glbBytes: 68_928_588,
  baseGlbSha256: C80_R178_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R178_SOURCE.chainGlbSha256, R178: C80_R178_SOURCE.glbSha256 }),
  sceneCount: 1394, nodeCount: 18929, meshCount: 8115, materialCount: 1052, accessorCount: 15015, bufferViewCount: 15022,
  defaultScene: 1390,
  extraRoots: Object.freeze(C80_R178_SOURCE.extraRoots.map(r179Root)),
  extraRootsBoth: Object.freeze(C80_R178_SOURCE.extraRootsBoth.map(r179Root)),
  extraRootsUpper: Object.freeze((C80_R178_SOURCE.extraRootsUpper ?? []).map(r179Root)),
});
export const C80_R179_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R178_VIEWS.dNormal, role: 'R179_D_NORMAL', sceneIndex: 1390, rootCount: 764, rootFnv32: '5cceedf9',
    name: 'Ylisrinne_R179_AD_TATE_V12A_D1F_MJ79_EXXACT_VINO_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene17901' }),
  dService: Object.freeze({ ...C80_R178_VIEWS.dService, role: 'R179_D_SERVICE', sceneIndex: 1391, rootCount: 772, rootFnv32: '6cdba055',
    name: 'Ylisrinne_R179_AD_TATE_V12A_D1F_MJ79_EXXACT_VINO_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene17902' }),
  upperNormal: Object.freeze({ ...C80_R178_VIEWS.upperNormal, role: 'R179_2F_NORMAL', sceneIndex: 1392, rootCount: 222, rootFnv32: '7cb55940',
    name: 'Ylisrinne_R179_AD_TATE_V12A_D1F_MJ79_EXXACT_VINO_2F_NORMAL_WORK_TEST_HOST_HOLD__scene17903' }),
  upperService: Object.freeze({ ...C80_R178_VIEWS.upperService, role: 'R179_2F_SERVICE', sceneIndex: 1393, rootCount: 222, rootFnv32: '71cadde0',
    name: 'Ylisrinne_R179_AD_TATE_V12A_D1F_MJ79_EXXACT_VINO_2F_SERVICE_WORK_TEST_HOST_HOLD__scene17904' }),
});
/**
 * R180 88d0be12 (Claude 14.12.2026, owner 05.32): R179 + D2F kitchen photo fit (photo 1.11.2026, camera from 13 model points, 18 px):
 * 3 ceiling spots X5.15->5.99 / spacing 0.68, south-wall KIV100 anchor 001 X5.21->6.08, left wall lamp Y -0.14.
 */
const R180_ROOT_RECEIPT = Object.freeze({"7904": 18929, "7905": 18930, "7906": 18931, "7907": 18932, "7908": 18933, "7909": 18934, "16293": 18936, "18891": 18942});
const r180Root = id => (id in R180_ROOT_RECEIPT ? R180_ROOT_RECEIPT[id] : id);
export const C80_R180_WORK_TEST_ID = 'c80-r180-88d0be12-v12a-d2f-keittio-kuvasovitus-sc18001-sc18004-work-test';
export const C80_R180_SOURCE = Object.freeze({
  ...C80_R179_SOURCE,
  glbSha256: '88d0be127049bca9cb7b064026dda20e3dd35df7c8ce824e385b06132136f65e',
  glbBytes: 68_969_372,
  baseGlbSha256: C80_R179_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R179_SOURCE.chainGlbSha256, R179: C80_R179_SOURCE.glbSha256 }),
  sceneCount: 1398, nodeCount: 18943, meshCount: 8115, materialCount: 1052, accessorCount: 15015, bufferViewCount: 15022,
  defaultScene: 1394,
  extraRoots: Object.freeze(C80_R179_SOURCE.extraRoots.map(r180Root)),
  extraRootsBoth: Object.freeze(C80_R179_SOURCE.extraRootsBoth.map(r180Root)),
  extraRootsUpper: Object.freeze((C80_R179_SOURCE.extraRootsUpper ?? []).map(r180Root)),
});
export const C80_R180_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R179_VIEWS.dNormal, role: 'R180_D_NORMAL', sceneIndex: 1394, rootCount: 764, rootFnv32: '980159ef',
    name: 'Ylisrinne_R180_AD_TATE_V12A_D2F_KITCHEN_PHOTO_FIT_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18001' }),
  dService: Object.freeze({ ...C80_R179_VIEWS.dService, role: 'R180_D_SERVICE', sceneIndex: 1395, rootCount: 772, rootFnv32: 'f34fdb93',
    name: 'Ylisrinne_R180_AD_TATE_V12A_D2F_KITCHEN_PHOTO_FIT_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18002' }),
  upperNormal: Object.freeze({ ...C80_R179_VIEWS.upperNormal, role: 'R180_2F_NORMAL', sceneIndex: 1396, rootCount: 222, rootFnv32: 'dc2405fe',
    name: 'Ylisrinne_R180_AD_TATE_V12A_D2F_KITCHEN_PHOTO_FIT_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18003' }),
  upperService: Object.freeze({ ...C80_R179_VIEWS.upperService, role: 'R180_2F_SERVICE', sceneIndex: 1397, rootCount: 222, rootFnv32: 'ece8233a',
    name: 'Ylisrinne_R180_AD_TATE_V12A_D2F_KITCHEN_PHOTO_FIT_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18004' }),
});
/**
 * R181 9266b148 (Claude 14.12.2026, owner 05.32): R180 + D2F living room photo fit (photo 26.4.2025, camera 3 pts + 2 lines, <=2.1 px):
 * LED24 grid P01-P05 +90 mm along the west wall (spacing 1000 kept), ceiling outlets CP-04/CP-05 to the photo, KIV100 anchor 003 X0.96->0.43,
 * concealed 2F route 14.1 drops follow the moved LEDs and outlets, route 4.3 drops follow the R180 kitchen spots.
 */
const R181_ROOT_RECEIPT = Object.freeze({"18441": 18953, "18936": 18955, "18893": 18966, "11858": 18967});
const r181Root = id => (id in R181_ROOT_RECEIPT ? R181_ROOT_RECEIPT[id] : id);
export const C80_R181_WORK_TEST_ID = 'c80-r181-9266b148-v12a-d2f-olohuone-kuvasovitus-sc18101-sc18104-work-test';
export const C80_R181_SOURCE = Object.freeze({
  ...C80_R180_SOURCE,
  glbSha256: '9266b1481e64b7f638cdf35d8a501dda10e7d89796db787f179d507f80c24138',
  glbBytes: 69_112_144,
  baseGlbSha256: C80_R180_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R180_SOURCE.chainGlbSha256, R180: C80_R180_SOURCE.glbSha256 }),
  sceneCount: 1402, nodeCount: 18968, meshCount: 8117, materialCount: 1052, accessorCount: 15017, bufferViewCount: 15024,
  defaultScene: 1398,
  extraRoots: Object.freeze(C80_R180_SOURCE.extraRoots.map(r181Root)),
  extraRootsBoth: Object.freeze(C80_R180_SOURCE.extraRootsBoth.map(r181Root)),
  extraRootsUpper: Object.freeze((C80_R180_SOURCE.extraRootsUpper ?? []).map(r181Root)),
});
export const C80_R181_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R180_VIEWS.dNormal, role: 'R181_D_NORMAL', sceneIndex: 1398, rootCount: 764, rootFnv32: '5341ee22',
    name: 'Ylisrinne_R181_AD_TATE_V12A_D2F_LIVING_ROOM_PHOTO_FIT_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18101' }),
  dService: Object.freeze({ ...C80_R180_VIEWS.dService, role: 'R181_D_SERVICE', sceneIndex: 1399, rootCount: 772, rootFnv32: '4a8acafc',
    name: 'Ylisrinne_R181_AD_TATE_V12A_D2F_LIVING_ROOM_PHOTO_FIT_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18102' }),
  upperNormal: Object.freeze({ ...C80_R180_VIEWS.upperNormal, role: 'R181_2F_NORMAL', sceneIndex: 1400, rootCount: 222, rootFnv32: '1bdbdf39',
    name: 'Ylisrinne_R181_AD_TATE_V12A_D2F_LIVING_ROOM_PHOTO_FIT_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18103' }),
  upperService: Object.freeze({ ...C80_R180_VIEWS.upperService, role: 'R181_2F_SERVICE', sceneIndex: 1401, rootCount: 222, rootFnv32: '3bb55563',
    name: 'Ylisrinne_R181_AD_TATE_V12A_D2F_LIVING_ROOM_PHOTO_FIT_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18104' }),
});
/**
 * R182 cea26cad (Claude 14.12.2026, owner 09.47 "Vertaa lisää"): R181 + D1F bedroom photo fit (photos 12+13, 26.4.2025, two cameras):
 * light switch SW01 Y+268/Z-212 mm, KIV100 anchor 002 Z-75 mm, LED24 1F P01-P03 X+75 mm, bedroom 450 tile grid X-225/Y+240 mm.
 */
const R182_ROOT_RECEIPT = Object.freeze({"13909": 18974, "18354": 18976, "13522": 18979, "12403": 18980});
const r182Root = id => (id in R182_ROOT_RECEIPT ? R182_ROOT_RECEIPT[id] : id);
export const C80_R182_WORK_TEST_ID = 'c80-r182-cea26cad-v12a-d1f-makuuhuone-kuvasovitus-sc18201-sc18204-work-test';
export const C80_R182_SOURCE = Object.freeze({
  ...C80_R181_SOURCE,
  glbSha256: 'cea26cad23d10669dd55bf41f28de635537833c52c8cb8db3f817c2eac5919bc',
  glbBytes: 69_241_232,
  baseGlbSha256: C80_R181_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R181_SOURCE.chainGlbSha256, R181: C80_R181_SOURCE.glbSha256 }),
  sceneCount: 1406, nodeCount: 18981, meshCount: 8120, materialCount: 1052, accessorCount: 15025, bufferViewCount: 15032,
  defaultScene: 1402,
  extraRoots: Object.freeze(C80_R181_SOURCE.extraRoots.map(r182Root)),
  extraRootsBoth: Object.freeze(C80_R181_SOURCE.extraRootsBoth.map(r182Root)),
  extraRootsUpper: Object.freeze((C80_R181_SOURCE.extraRootsUpper ?? []).map(r182Root)),
});
export const C80_R182_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R181_VIEWS.dNormal, role: 'R182_D_NORMAL', sceneIndex: 1402, rootCount: 764, rootFnv32: '33d69699',
    name: 'Ylisrinne_R182_AD_TATE_V12A_D1F_BEDROOM_PHOTO_FIT_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18201' }),
  dService: Object.freeze({ ...C80_R181_VIEWS.dService, role: 'R182_D_SERVICE', sceneIndex: 1403, rootCount: 772, rootFnv32: 'c2ef3d65',
    name: 'Ylisrinne_R182_AD_TATE_V12A_D1F_BEDROOM_PHOTO_FIT_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18202' }),
  upperNormal: Object.freeze({ ...C80_R181_VIEWS.upperNormal, role: 'R182_2F_NORMAL', sceneIndex: 1404, rootCount: 222, rootFnv32: '1bdbdf39',
    name: 'Ylisrinne_R182_AD_TATE_V12A_D1F_BEDROOM_PHOTO_FIT_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18203' }),
  upperService: Object.freeze({ ...C80_R181_VIEWS.upperService, role: 'R182_2F_SERVICE', sceneIndex: 1405, rootCount: 222, rootFnv32: '3bb55563',
    name: 'Ylisrinne_R182_AD_TATE_V12A_D1F_BEDROOM_PHOTO_FIT_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18204' }),
});
/**
 * R183 02d4e437 (Claude 14.12.2026, owner 10.35 "Vertaile lisää kuvia"): R182 + D1F inner store exhaust valve (R134 root 16426)
 * moved on the north wall to photo 17 (9.1.2026): X 0.356 -> 0.720, Z 2.356 -> 2.125; duct 16110 inner end behind the valve.
 */
const R183_ROOT_RECEIPT = Object.freeze({"16426": 18981, "16110": 18982});
const r183Root = id => (id in R183_ROOT_RECEIPT ? R183_ROOT_RECEIPT[id] : id);
export const C80_R183_WORK_TEST_ID = 'c80-r183-02d4e437-v12a-d1f-sisavarasto-venttiili-sc18301-sc18304-work-test';
export const C80_R183_SOURCE = Object.freeze({
  ...C80_R182_SOURCE,
  glbSha256: '02d4e437d2023adcb34cb50a088b4dea1571c81d2fd6f01a3cab033864ad91d0',
  glbBytes: 69_262_396,
  baseGlbSha256: C80_R182_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R182_SOURCE.chainGlbSha256, R182: C80_R182_SOURCE.glbSha256 }),
  sceneCount: 1410, nodeCount: 18983, meshCount: 8121, materialCount: 1052, accessorCount: 15026, bufferViewCount: 15033,
  defaultScene: 1406,
  extraRoots: Object.freeze(C80_R182_SOURCE.extraRoots.map(r183Root)),
  extraRootsBoth: Object.freeze(C80_R182_SOURCE.extraRootsBoth.map(r183Root)),
  extraRootsUpper: Object.freeze((C80_R182_SOURCE.extraRootsUpper ?? []).map(r183Root)),
});
export const C80_R183_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R182_VIEWS.dNormal, role: 'R183_D_NORMAL', sceneIndex: 1406, rootCount: 764, rootFnv32: 'e9d8966a',
    name: 'Ylisrinne_R183_AD_TATE_V12A_D1F_INNER_STORE_VALVE_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18301' }),
  dService: Object.freeze({ ...C80_R182_VIEWS.dService, role: 'R183_D_SERVICE', sceneIndex: 1407, rootCount: 772, rootFnv32: '5446bc9e',
    name: 'Ylisrinne_R183_AD_TATE_V12A_D1F_INNER_STORE_VALVE_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18302' }),
  upperNormal: Object.freeze({ ...C80_R182_VIEWS.upperNormal, role: 'R183_2F_NORMAL', sceneIndex: 1408, rootCount: 222, rootFnv32: '1bdbdf39',
    name: 'Ylisrinne_R183_AD_TATE_V12A_D1F_INNER_STORE_VALVE_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18303' }),
  upperService: Object.freeze({ ...C80_R182_VIEWS.upperService, role: 'R183_2F_SERVICE', sceneIndex: 1409, rootCount: 222, rootFnv32: '3bb55563',
    name: 'Ylisrinne_R183_AD_TATE_V12A_D1F_INNER_STORE_VALVE_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18304' }),
});
/**
 * R184 1c2c1283 (Claude 14.12.2026, owner 11.40 "Vertaile lisää kuvia"): R183 + D1F electrical panel circuit markers from photo 20
 * (10.8.2026): added 6.3, 15.3, 16.1, 16.3 and moved 16.2 to its own slot in board group 18218 (now 18 + 4x6 circuits).
 */
const R184_ROOT_RECEIPT = Object.freeze({"18218": 18988});
const r184Root = id => (id in R184_ROOT_RECEIPT ? R184_ROOT_RECEIPT[id] : id);
export const C80_R184_WORK_TEST_ID = 'c80-r184-1c2c1283-v12a-d1f-sahkokeskus-ryhmat-sc18401-sc18404-work-test';
export const C80_R184_SOURCE = Object.freeze({
  ...C80_R183_SOURCE,
  glbSha256: '1c2c1283b1685b5670378e58fbec791c3f1186f1dba209d022e38841b72918ef',
  glbBytes: 69_291_884,
  baseGlbSha256: C80_R183_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R183_SOURCE.chainGlbSha256, R183: C80_R183_SOURCE.glbSha256 }),
  sceneCount: 1414, nodeCount: 18989, meshCount: 8121, materialCount: 1052, accessorCount: 15026, bufferViewCount: 15033,
  defaultScene: 1410,
  extraRoots: Object.freeze(C80_R183_SOURCE.extraRoots.map(r184Root)),
  extraRootsBoth: Object.freeze(C80_R183_SOURCE.extraRootsBoth.map(r184Root)),
  extraRootsUpper: Object.freeze((C80_R183_SOURCE.extraRootsUpper ?? []).map(r184Root)),
});
export const C80_R184_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R183_VIEWS.dNormal, role: 'R184_D_NORMAL', sceneIndex: 1410, rootCount: 764, rootFnv32: '36b10828',
    name: 'Ylisrinne_R184_AD_TATE_V12A_D1F_PANEL_CIRCUITS_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18401' }),
  dService: Object.freeze({ ...C80_R183_VIEWS.dService, role: 'R184_D_SERVICE', sceneIndex: 1411, rootCount: 772, rootFnv32: '0e536858',
    name: 'Ylisrinne_R184_AD_TATE_V12A_D1F_PANEL_CIRCUITS_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18402' }),
  upperNormal: Object.freeze({ ...C80_R183_VIEWS.upperNormal, role: 'R184_2F_NORMAL', sceneIndex: 1412, rootCount: 222, rootFnv32: '1bdbdf39',
    name: 'Ylisrinne_R184_AD_TATE_V12A_D1F_PANEL_CIRCUITS_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18403' }),
  upperService: Object.freeze({ ...C80_R183_VIEWS.upperService, role: 'R184_2F_SERVICE', sceneIndex: 1413, rootCount: 222, rootFnv32: '3bb55563',
    name: 'Ylisrinne_R184_AD_TATE_V12A_D1F_PANEL_CIRCUITS_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18404' }),
});
/**
 * R185 6fac4388 (Claude 14.12.2026, owner photos 16.06): R184 + D1F bedroom socket row from owner photos (14.12.2026 + 26.4.2025):
 * TV/antenna, PR03 and PR05 as one compact 3-gang row (Y 1.117-1.328, Z ~0.16) in host 18928 (now 18992).
 */
const R185_ROOT_RECEIPT = Object.freeze({"18928": 18992});
const r185Root = id => (id in R185_ROOT_RECEIPT ? R185_ROOT_RECEIPT[id] : id);
export const C80_R185_WORK_TEST_ID = 'c80-r185-6fac4388-v12a-d1f-makuuhuone-pistorasiarivi-sc18501-sc18504-work-test';
export const C80_R185_SOURCE = Object.freeze({
  ...C80_R184_SOURCE,
  glbSha256: '6fac4388ed2a12454c6b9b0410954d2bc0580e3f15f09cd085ca6e1096661c4c',
  glbBytes: 69_308_416,
  baseGlbSha256: C80_R184_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R184_SOURCE.chainGlbSha256, R184: C80_R184_SOURCE.glbSha256 }),
  sceneCount: 1418, nodeCount: 18993, meshCount: 8121, materialCount: 1052, accessorCount: 15026, bufferViewCount: 15033,
  defaultScene: 1414,
  extraRoots: Object.freeze(C80_R184_SOURCE.extraRoots.map(r185Root)),
  extraRootsBoth: Object.freeze(C80_R184_SOURCE.extraRootsBoth.map(r185Root)),
  extraRootsUpper: Object.freeze((C80_R184_SOURCE.extraRootsUpper ?? []).map(r185Root)),
});
export const C80_R185_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R184_VIEWS.dNormal, role: 'R185_D_NORMAL', sceneIndex: 1414, rootCount: 764, rootFnv32: '7ccca068',
    name: 'Ylisrinne_R185_AD_TATE_V12A_D1F_BEDROOM_SOCKET_ROW_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18501' }),
  dService: Object.freeze({ ...C80_R184_VIEWS.dService, role: 'R185_D_SERVICE', sceneIndex: 1415, rootCount: 772, rootFnv32: 'f559e398',
    name: 'Ylisrinne_R185_AD_TATE_V12A_D1F_BEDROOM_SOCKET_ROW_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18502' }),
  upperNormal: Object.freeze({ ...C80_R184_VIEWS.upperNormal, role: 'R185_2F_NORMAL', sceneIndex: 1416, rootCount: 222, rootFnv32: '1bdbdf39',
    name: 'Ylisrinne_R185_AD_TATE_V12A_D1F_BEDROOM_SOCKET_ROW_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18503' }),
  upperService: Object.freeze({ ...C80_R184_VIEWS.upperService, role: 'R185_2F_SERVICE', sceneIndex: 1417, rootCount: 222, rootFnv32: '3bb55563',
    name: 'Ylisrinne_R185_AD_TATE_V12A_D1F_BEDROOM_SOCKET_ROW_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18504' }),
});
/**
 * R186 063af45b (Claude 14.12.2026, owner 16.17 "Seinällä se on. mutta kuvassa se ei näy."): R185 + D2F east bedroom KIV100 004
 * moved from above the window (X 5.002) to the right of it (X 5.907), like the owner-placed west room KIV 005. Group 18955 -> 18994.
 */
const R186_ROOT_RECEIPT = Object.freeze({"18955": 18994});
const r186Root = id => (id in R186_ROOT_RECEIPT ? R186_ROOT_RECEIPT[id] : id);
export const C80_R186_WORK_TEST_ID = 'c80-r186-063af45b-v12a-d2f-itahuone-kiv004-sc18601-sc18604-work-test';
export const C80_R186_SOURCE = Object.freeze({
  ...C80_R185_SOURCE,
  glbSha256: '063af45b1777e805fa025c521fa1a2b8bd3369fd6689f002d4645169c22d3f2d',
  glbBytes: 69_326_180,
  baseGlbSha256: C80_R185_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R185_SOURCE.chainGlbSha256, R185: C80_R185_SOURCE.glbSha256 }),
  sceneCount: 1422, nodeCount: 18995, meshCount: 8121, materialCount: 1052, accessorCount: 15026, bufferViewCount: 15033,
  defaultScene: 1418,
  extraRoots: Object.freeze(C80_R185_SOURCE.extraRoots.map(r186Root)),
  extraRootsBoth: Object.freeze(C80_R185_SOURCE.extraRootsBoth.map(r186Root)),
  extraRootsUpper: Object.freeze((C80_R185_SOURCE.extraRootsUpper ?? []).map(r186Root)),
});
export const C80_R186_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R185_VIEWS.dNormal, role: 'R186_D_NORMAL', sceneIndex: 1418, rootCount: 764, rootFnv32: 'c81020b1',
    name: 'Ylisrinne_R186_AD_TATE_V12A_D2F_EAST_BEDROOM_KIV004_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18601' }),
  dService: Object.freeze({ ...C80_R185_VIEWS.dService, role: 'R186_D_SERVICE', sceneIndex: 1419, rootCount: 772, rootFnv32: '83c15d05',
    name: 'Ylisrinne_R186_AD_TATE_V12A_D2F_EAST_BEDROOM_KIV004_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18602' }),
  upperNormal: Object.freeze({ ...C80_R185_VIEWS.upperNormal, role: 'R186_2F_NORMAL', sceneIndex: 1420, rootCount: 222, rootFnv32: '8eb86bba',
    name: 'Ylisrinne_R186_AD_TATE_V12A_D2F_EAST_BEDROOM_KIV004_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18603' }),
  upperService: Object.freeze({ ...C80_R185_VIEWS.upperService, role: 'R186_2F_SERVICE', sceneIndex: 1421, rootCount: 222, rootFnv32: '6f8a708c',
    name: 'Ylisrinne_R186_AD_TATE_V12A_D2F_EAST_BEDROOM_KIV004_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18604' }),
});
/**
 * R187 3a42d9e5 (Claude 14.12.2026, owner 16.24, D only): R186 + visual quality pass of the D wall electrical fixtures with
 * reusable components (Exxact frames 1/2/3-gang, angled double insert, antenna 2-coax insert, generic socket proxy, switch).
 * Positions, groups, routes and walls unchanged.
 */
const R187_ROOT_RECEIPT = Object.freeze({"18992": 19013, "18979": 19038, "13525": 19034, "13839": 19042, "12418": 19024, "18942": 19044, "12504": 19020, "12497": 19021, "13519": 19032, "13813": 19045, "13510": 19026, "13513": 19028, "13516": 19030, "13528": 19036});
const r187Root = id => (id in R187_ROOT_RECEIPT ? R187_ROOT_RECEIPT[id] : id);
export const C80_R187_WORK_TEST_ID = 'c80-r187-3a42d9e5-v12a-d-sahkokalusteet-vq-sc18701-sc18704-work-test';
export const C80_R187_SOURCE = Object.freeze({
  ...C80_R186_SOURCE,
  glbSha256: '3a42d9e5d87eebb61809989dad935294f9020f68a92326758e1c39ba9d85f82c',
  glbBytes: 70_451_884,
  baseGlbSha256: C80_R186_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R186_SOURCE.chainGlbSha256, R186: C80_R186_SOURCE.glbSha256 }),
  sceneCount: 1426, nodeCount: 19046, meshCount: 8130, materialCount: 1057, accessorCount: 15101, bufferViewCount: 15108,
  defaultScene: 1422,
  extraRoots: Object.freeze(C80_R186_SOURCE.extraRoots.map(r187Root)),
  extraRootsBoth: Object.freeze(C80_R186_SOURCE.extraRootsBoth.map(r187Root)),
  extraRootsUpper: Object.freeze((C80_R186_SOURCE.extraRootsUpper ?? []).map(r187Root)),
  sw04: r187Root(C80_R186_SOURCE.sw04), sw05: r187Root(C80_R186_SOURCE.sw05),
});
export const C80_R187_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R186_VIEWS.dNormal, role: 'R187_D_NORMAL', sceneIndex: 1422, rootCount: 764, rootFnv32: 'ea023019',
    name: 'Ylisrinne_R187_AD_TATE_V12A_D_ELECTRICAL_FIXTURES_VQ_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18701' }),
  dService: Object.freeze({ ...C80_R186_VIEWS.dService, role: 'R187_D_SERVICE', sceneIndex: 1423, rootCount: 772, rootFnv32: '5bf8bd41',
    name: 'Ylisrinne_R187_AD_TATE_V12A_D_ELECTRICAL_FIXTURES_VQ_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18702' }),
  upperNormal: Object.freeze({ ...C80_R186_VIEWS.upperNormal, role: 'R187_2F_NORMAL', sceneIndex: 1424, rootCount: 222, rootFnv32: '965cf4d4',
    name: 'Ylisrinne_R187_AD_TATE_V12A_D_ELECTRICAL_FIXTURES_VQ_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18703' }),
  upperService: Object.freeze({ ...C80_R186_VIEWS.upperService, role: 'R187_2F_SERVICE', sceneIndex: 1425, rootCount: 222, rootFnv32: 'ae201da6',
    name: 'Ylisrinne_R187_AD_TATE_V12A_D_ELECTRICAL_FIXTURES_VQ_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18704' }),
});
/**
 * R188d 10c99c6e (Claude 19.12.2026, owner "viety, saat tehdä", WORK_TEST/HOST_HOLD): R187 + ChatGPT R188a-c G-chain
 * (lattice/geometry rows from R188D_MANIFEST.csv) + Claude Y1 K rows (K1-K12). Append-only COW on R188c; default scene
 * stays the R187 view 1422. The 2F ceiling outlet root 18967 has a per-view copy (NORMAL 19179 / SERVICE 19229) and is
 * not an extra root, so the shared root receipt below leaves it out.
 */
const R188D_ROOT_RECEIPT = Object.freeze({"6653": 19132, "6727": 19064, "7367": 19130, "7368": 19131, "8690": 19065, "13536": 19183, "15260": 19196, "15261": 19197, "15262": 19198, "15272": 19199, "15273": 19200, "15274": 19201, "15373": 19129, "15700": 19195, "15815": 19120, "15820": 19121, "15821": 19122, "15823": 19123, "15910": 19207, "15923": 19202, "15924": 19203, "15925": 19204, "15972": 19205, "15997": 19206, "15998": 19063, "16008": 19209, "16011": 19213, "16012": 19217, "16147": 19219, "16159": 19220, "16166": 19218, "16167": 19221, "16279": 19222, "16295": 19189, "16364": 19223, "16419": 19224, "16464": 19208, "17113": 19182, "18696": 19072, "18758": 19069, "18966": 19191, "18976": 19119, "18994": 19172, "19044": 19050});
const r188dRoot = id => (id in R188D_ROOT_RECEIPT ? R188D_ROOT_RECEIPT[id] : id);
export const C80_R188D_WORK_TEST_ID = 'c80-r188d-10c99c6e-y1-k-korjaukset-sc18817-sc18820-work-test';
export const C80_R188D_SOURCE = Object.freeze({
  ...C80_R187_SOURCE,
  glbSha256: '10c99c6e5623fe7d4896c636dabce0215319da0246e83957fce36f2574e9a9cb',
  glbBytes: 72_789_588,
  baseGlbSha256: 'c64c9fcd58fe2018cfb3908cff331e73680619bfc94cc9cbcf6871468ae7ef89',
  chainGlbSha256: Object.freeze({ ...C80_R187_SOURCE.chainGlbSha256, R187: C80_R187_SOURCE.glbSha256, R188c: 'c64c9fcd58fe2018cfb3908cff331e73680619bfc94cc9cbcf6871468ae7ef89' }),
  sceneCount: 1442, nodeCount: 19230, meshCount: 8266, materialCount: 1057, accessorCount: 15296, bufferViewCount: 15303,
  defaultScene: 1422,
  envelopeRoot: r188dRoot(C80_R187_SOURCE.envelopeRoot), p6Root: r188dRoot(C80_R187_SOURCE.p6Root),
  p6GutterRoot: r188dRoot(C80_R187_SOURCE.p6GutterRoot), plexi: r188dRoot(C80_R187_SOURCE.plexi),
  extraRoots: Object.freeze(C80_R187_SOURCE.extraRoots.map(r188dRoot)),
  extraRootsBoth: Object.freeze(C80_R187_SOURCE.extraRootsBoth.map(r188dRoot)),
  extraRootsUpper: Object.freeze((C80_R187_SOURCE.extraRootsUpper ?? []).map(r188dRoot)),
  sw04: r188dRoot(C80_R187_SOURCE.sw04), sw05: r188dRoot(C80_R187_SOURCE.sw05),
});
export const C80_R188D_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R187_VIEWS.dNormal, role: 'R188D_D_NORMAL', sceneIndex: 1438, rootCount: 764, rootFnv32: 'bd9fd3ab',
    name: 'Ylisrinne_R188d_Y1_K_FIXES_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18817' }),
  dService: Object.freeze({ ...C80_R187_VIEWS.dService, role: 'R188D_D_SERVICE', sceneIndex: 1439, rootCount: 772, rootFnv32: '39f86c0d',
    name: 'Ylisrinne_R188d_Y1_K_FIXES_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18818' }),
  upperNormal: Object.freeze({ ...C80_R187_VIEWS.upperNormal, role: 'R188D_2F_NORMAL', sceneIndex: 1440, rootCount: 222, rootFnv32: '88349756',
    name: 'Ylisrinne_R188d_Y1_K_FIXES_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18819' }),
  upperService: Object.freeze({ ...C80_R187_VIEWS.upperService, role: 'R188D_2F_SERVICE', sceneIndex: 1441, rootCount: 222, rootFnv32: '74ac7f6e',
    name: 'Ylisrinne_R188d_Y1_K_FIXES_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18820' }),
});
/**
 * R188e 1b6f2722 (Claude 20.12.2026, owner "viety, saat kytkeä ja julkaista", WORK_TEST/HOST_HOLD): R188d + the D north
 * entry rows of R188D_MANIFEST (B3-ovi P6, laatat, MJ63 SERVICE only, B2-pääovi, B3-valo, KIV/kaukalo, nurkka). The
 * BOTH NORMAL view drops the three MJ63 shaft roots (12086/88/90); five new P6 roots are BOTH only.
 */
const R188E_ROOT_RECEIPT = Object.freeze({"12086": 19299, "12087": 19300, "12088": 19301, "12089": 19302, "12090": 19303, "12091": 19304, "12145": 19236, "13485": 19293, "13486": 19294, "14065": 19289, "14490": 19283, "16094": 19295, "16102": 19235, "16164": 19296, "19069": 19242, "19072": 19246, "19119": 19280, "19219": 19297, "19222": 19298});
const r188eRoot = id => (id in R188E_ROOT_RECEIPT ? R188E_ROOT_RECEIPT[id] : id);
export const C80_R188E_WORK_TEST_ID = 'c80-r188e-1b6f2722-d-pohjoinen-sisaankaynti-sc18821-sc18824-work-test';
export const C80_R188E_SOURCE = Object.freeze({
  ...C80_R188D_SOURCE,
  glbSha256: '1b6f2722b11022fc7b29e6a9140018603977f3c205bc772221975667a9ed816f',
  glbBytes: 73_327_760,
  baseGlbSha256: C80_R188D_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188D_SOURCE.chainGlbSha256, R188d: C80_R188D_SOURCE.glbSha256 }),
  sceneCount: 1446, nodeCount: 19305, meshCount: 8330, materialCount: 1057, accessorCount: 15385, bufferViewCount: 15392,
  defaultScene: 1422,
  envelopeRoot: r188eRoot(C80_R188D_SOURCE.envelopeRoot), p6Root: r188eRoot(C80_R188D_SOURCE.p6Root),
  p6GutterRoot: r188eRoot(C80_R188D_SOURCE.p6GutterRoot), plexi: r188eRoot(C80_R188D_SOURCE.plexi),
  extraRoots: Object.freeze(C80_R188D_SOURCE.extraRoots.map(r188eRoot)),
  extraRootsBoth: Object.freeze(C80_R188D_SOURCE.extraRootsBoth.map(r188eRoot)),
  extraRootsUpper: Object.freeze((C80_R188D_SOURCE.extraRootsUpper ?? []).map(r188eRoot)),
  sw04: r188eRoot(C80_R188D_SOURCE.sw04), sw05: r188eRoot(C80_R188D_SOURCE.sw05),
});
export const C80_R188E_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188D_VIEWS.dNormal, role: 'R188E_D_NORMAL', sceneIndex: 1442, rootCount: 766, rootFnv32: '08839db9',
    name: 'Ylisrinne_R188e_D_POHJOINEN_SISAANKAYNTI_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18821' }),
  dService: Object.freeze({ ...C80_R188D_VIEWS.dService, role: 'R188E_D_SERVICE', sceneIndex: 1443, rootCount: 777, rootFnv32: 'e61fe8d1',
    name: 'Ylisrinne_R188e_D_POHJOINEN_SISAANKAYNTI_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18822' }),
  upperNormal: Object.freeze({ ...C80_R188D_VIEWS.upperNormal, role: 'R188E_2F_NORMAL', sceneIndex: 1444, rootCount: 222, rootFnv32: '88349756',
    name: 'Ylisrinne_R188e_D_POHJOINEN_SISAANKAYNTI_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18823' }),
  upperService: Object.freeze({ ...C80_R188D_VIEWS.upperService, role: 'R188E_2F_SERVICE', sceneIndex: 1445, rootCount: 222, rootFnv32: '74ac7f6e',
    name: 'Ylisrinne_R188e_D_POHJOINEN_SISAANKAYNTI_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18824' }),
});
/**
 * R188f 8b26dbd6 (Claude 20.12.2026, owner "viety, voit kytkeä ja julkaista", WORK_TEST/HOST_HOLD): R188e + owner review of
 * the D north entry 20.12.2026: boards without the old KIV cut-outs and window jamb freed, ILP photo grille (41 new roots,
 * old grille parts out of the ILP subtree), pale blue plinth strips (3 roots), fibre box, ceiling luminaire moved,
 * storage entrance P6 closures 19233/19234 removed (ventilated).
 */
const R188F_ROOT_RECEIPT = Object.freeze({"19246": 19352, "19289": 19355, "19296": 19356});
const r188fRoot = id => (id in R188F_ROOT_RECEIPT ? R188F_ROOT_RECEIPT[id] : id);
export const C80_R188F_WORK_TEST_ID = 'c80-r188f-8b26dbd6-d-pohjoinen-katselmus-sc18825-sc18828-work-test';
export const C80_R188F_SOURCE = Object.freeze({
  ...C80_R188E_SOURCE,
  glbSha256: '8b26dbd6e1a36f396b0db8dc19172136bfd1697a040a25357b304e65abdc21c1',
  glbBytes: 74_739_284,
  baseGlbSha256: C80_R188E_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188E_SOURCE.chainGlbSha256, R188e: C80_R188E_SOURCE.glbSha256 }),
  sceneCount: 1450, nodeCount: 19357, meshCount: 8378, materialCount: 1057, accessorCount: 15481, bufferViewCount: 15488,
  defaultScene: 1422,
  envelopeRoot: r188fRoot(C80_R188E_SOURCE.envelopeRoot), p6Root: r188fRoot(C80_R188E_SOURCE.p6Root),
  p6GutterRoot: r188fRoot(C80_R188E_SOURCE.p6GutterRoot), plexi: r188fRoot(C80_R188E_SOURCE.plexi),
  extraRoots: Object.freeze(C80_R188E_SOURCE.extraRoots.map(r188fRoot)),
  extraRootsBoth: Object.freeze(C80_R188E_SOURCE.extraRootsBoth.map(r188fRoot)),
  extraRootsUpper: Object.freeze((C80_R188E_SOURCE.extraRootsUpper ?? []).map(r188fRoot)),
  sw04: r188fRoot(C80_R188E_SOURCE.sw04), sw05: r188fRoot(C80_R188E_SOURCE.sw05),
});
export const C80_R188F_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188E_VIEWS.dNormal, role: 'R188F_D_NORMAL', sceneIndex: 1446, rootCount: 809, rootFnv32: '9d777805',
    name: 'Ylisrinne_R188f_D_POHJOINEN_KATSELMUS_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18825' }),
  dService: Object.freeze({ ...C80_R188E_VIEWS.dService, role: 'R188F_D_SERVICE', sceneIndex: 1447, rootCount: 820, rootFnv32: '16495489',
    name: 'Ylisrinne_R188f_D_POHJOINEN_KATSELMUS_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18826' }),
  upperNormal: Object.freeze({ ...C80_R188E_VIEWS.upperNormal, role: 'R188F_2F_NORMAL', sceneIndex: 1448, rootCount: 222, rootFnv32: '88349756',
    name: 'Ylisrinne_R188f_D_POHJOINEN_KATSELMUS_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18827' }),
  upperService: Object.freeze({ ...C80_R188E_VIEWS.upperService, role: 'R188F_2F_SERVICE', sceneIndex: 1449, rootCount: 222, rootFnv32: '74ac7f6e',
    name: 'Ylisrinne_R188f_D_POHJOINEN_KATSELMUS_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18828' }),
});
/**
 * R188g 941c3230 (Claude 20.12.2026, owner "viety saat", WORK_TEST/HOST_HOLD): R188f + photo interpretation of the D north
 * recess without a site measurement: ILP assembly X-245/Y+30/Z-140 (camera fit of the two 11.11.2026 photos), recess paving
 * Y-105 -> -220, boards/plinths to the paving, main door step face (new BOTH root).
 */
const R188G_ROOT_RECEIPT = Object.freeze({"14428": 19365, "19283": 19364, "19293": 19393, "19305": 19394, "19306": 19395, "19307": 19396, "19308": 19397, "19309": 19398, "19310": 19399, "19311": 19400, "19312": 19401, "19313": 19402, "19314": 19403, "19315": 19404, "19316": 19405, "19317": 19406, "19318": 19407, "19319": 19408, "19320": 19409, "19321": 19410, "19322": 19411, "19323": 19412, "19324": 19413, "19325": 19414, "19326": 19415, "19327": 19416, "19328": 19417, "19329": 19418, "19330": 19419, "19331": 19420, "19332": 19421, "19333": 19422, "19334": 19423, "19335": 19424, "19336": 19425, "19337": 19426, "19338": 19427, "19339": 19428, "19340": 19429, "19341": 19430, "19342": 19431, "19343": 19432, "19344": 19433, "19345": 19434, "19346": 19435, "19347": 19436, "19352": 19361, "19355": 19391});
const r188gRoot = id => (id in R188G_ROOT_RECEIPT ? R188G_ROOT_RECEIPT[id] : id);
export const C80_R188G_WORK_TEST_ID = 'c80-r188g-941c3230-d-ilp-ja-laattataso-sc18829-sc18832-work-test';
export const C80_R188G_SOURCE = Object.freeze({
  ...C80_R188F_SOURCE,
  glbSha256: '941c3230ed8dfd2cbcb71251eee6cf8b65f4a8021283124bcb9d72f46ab636b1',
  glbBytes: 76_292_324,
  baseGlbSha256: C80_R188F_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188F_SOURCE.chainGlbSha256, R188f: C80_R188F_SOURCE.glbSha256 }),
  sceneCount: 1454, nodeCount: 19437, meshCount: 8451, materialCount: 1057, accessorCount: 15603, bufferViewCount: 15610,
  defaultScene: 1422,
  envelopeRoot: r188gRoot(C80_R188F_SOURCE.envelopeRoot), p6Root: r188gRoot(C80_R188F_SOURCE.p6Root),
  p6GutterRoot: r188gRoot(C80_R188F_SOURCE.p6GutterRoot), plexi: r188gRoot(C80_R188F_SOURCE.plexi),
  extraRoots: Object.freeze(C80_R188F_SOURCE.extraRoots.map(r188gRoot)),
  extraRootsBoth: Object.freeze(C80_R188F_SOURCE.extraRootsBoth.map(r188gRoot)),
  extraRootsUpper: Object.freeze((C80_R188F_SOURCE.extraRootsUpper ?? []).map(r188gRoot)),
  sw04: r188gRoot(C80_R188F_SOURCE.sw04), sw05: r188gRoot(C80_R188F_SOURCE.sw05),
});
export const C80_R188G_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188F_VIEWS.dNormal, role: 'R188G_D_NORMAL', sceneIndex: 1450, rootCount: 810, rootFnv32: '3ccf90e4',
    name: 'Ylisrinne_R188g_D_ILP_JA_LAATTATASO_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18829' }),
  dService: Object.freeze({ ...C80_R188F_VIEWS.dService, role: 'R188G_D_SERVICE', sceneIndex: 1451, rootCount: 821, rootFnv32: '8dc265b2',
    name: 'Ylisrinne_R188g_D_ILP_JA_LAATTATASO_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18830' }),
  upperNormal: Object.freeze({ ...C80_R188F_VIEWS.upperNormal, role: 'R188G_2F_NORMAL', sceneIndex: 1452, rootCount: 222, rootFnv32: '88349756',
    name: 'Ylisrinne_R188g_D_ILP_JA_LAATTATASO_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18831' }),
  upperService: Object.freeze({ ...C80_R188F_VIEWS.upperService, role: 'R188G_2F_SERVICE', sceneIndex: 1453, rootCount: 222, rootFnv32: '74ac7f6e',
    name: 'Ylisrinne_R188g_D_ILP_JA_LAATTATASO_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18832' }),
});
/**
 * R188h a1188e36 (Claude 20.12.2026, owner "viety ja saat", WORK_TEST/HOST_HOLD): R188g + owner site measurements of the
 * D north recess 20.12.2026: east recess wall X6080 ending 1350 from the facade (brown end, fill, party wall cut, soffit patch),
 * ILP 90 from the east wall / 550 above paving / back 165 from the facade, paving Y-90, facade boards at 180 mm pitch,
 * storage north wall stub 75 mm.
 */
const R188H_ROOT_RECEIPT = Object.freeze({"13166": 19443, "19235": 19444, "19294": 19481, "19295": 19482, "19348": 19526, "19357": 19527, "19361": 19448, "19364": 19451, "19365": 19452, "19391": 19478, "19393": 19480, "19394": 19483, "19395": 19484, "19396": 19485, "19397": 19486, "19398": 19487, "19399": 19488, "19400": 19489, "19401": 19490, "19402": 19491, "19403": 19492, "19404": 19493, "19405": 19494, "19406": 19495, "19407": 19496, "19408": 19497, "19409": 19498, "19410": 19499, "19411": 19500, "19412": 19501, "19413": 19502, "19414": 19503, "19415": 19504, "19416": 19505, "19417": 19506, "19418": 19507, "19419": 19508, "19420": 19509, "19421": 19510, "19422": 19511, "19423": 19512, "19424": 19513, "19425": 19514, "19426": 19515, "19427": 19516, "19428": 19517, "19429": 19518, "19430": 19519, "19431": 19520, "19432": 19521, "19433": 19522, "19434": 19523, "19435": 19524, "19436": 19525});
const r188hRoot = id => (id in R188H_ROOT_RECEIPT ? R188H_ROOT_RECEIPT[id] : id);
export const C80_R188H_WORK_TEST_ID = 'c80-r188h-a1188e36-d-syvennys-mitattu-sc18833-sc18836-work-test';
export const C80_R188H_SOURCE = Object.freeze({
  ...C80_R188G_SOURCE,
  glbSha256: 'a1188e36f98261a94ba12603c12c15a2f6419fcff77295f0e90326b39aac82a2',
  glbBytes: 77_874_832,
  baseGlbSha256: C80_R188G_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188G_SOURCE.chainGlbSha256, R188g: C80_R188G_SOURCE.glbSha256 }),
  sceneCount: 1458, nodeCount: 19528, meshCount: 8534, materialCount: 1057, accessorCount: 15742, bufferViewCount: 15749,
  defaultScene: 1422,
  envelopeRoot: r188hRoot(C80_R188G_SOURCE.envelopeRoot), p6Root: r188hRoot(C80_R188G_SOURCE.p6Root),
  p6GutterRoot: r188hRoot(C80_R188G_SOURCE.p6GutterRoot), plexi: r188hRoot(C80_R188G_SOURCE.plexi),
  extraRoots: Object.freeze(C80_R188G_SOURCE.extraRoots.map(r188hRoot)),
  extraRootsBoth: Object.freeze(C80_R188G_SOURCE.extraRootsBoth.map(r188hRoot)),
  extraRootsUpper: Object.freeze((C80_R188G_SOURCE.extraRootsUpper ?? []).map(r188hRoot)),
  sw04: r188hRoot(C80_R188G_SOURCE.sw04), sw05: r188hRoot(C80_R188G_SOURCE.sw05),
});
export const C80_R188H_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188G_VIEWS.dNormal, role: 'R188H_D_NORMAL', sceneIndex: 1454, rootCount: 815, rootFnv32: '71873475',
    name: 'Ylisrinne_R188h_D_SYVENNYS_MITATTU_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18833' }),
  dService: Object.freeze({ ...C80_R188G_VIEWS.dService, role: 'R188H_D_SERVICE', sceneIndex: 1455, rootCount: 826, rootFnv32: '02e4638d',
    name: 'Ylisrinne_R188h_D_SYVENNYS_MITATTU_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18834' }),
  upperNormal: Object.freeze({ ...C80_R188G_VIEWS.upperNormal, role: 'R188H_2F_NORMAL', sceneIndex: 1456, rootCount: 222, rootFnv32: '88349756',
    name: 'Ylisrinne_R188h_D_SYVENNYS_MITATTU_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18835' }),
  upperService: Object.freeze({ ...C80_R188G_VIEWS.upperService, role: 'R188H_2F_SERVICE', sceneIndex: 1457, rootCount: 222, rootFnv32: '74ac7f6e',
    name: 'Ylisrinne_R188h_D_SYVENNYS_MITATTU_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18836' }),
});
/**
 * R188i b2ccc08a (Claude 20.12.2026, owner "viety saat", WORK_TEST/HOST_HOLD): R188h + owner review 20.12.2026: east wall line
 * X6080 continues to the mouth (white 1350 + brown 437, no pocket), fibre box at the storage corner with conduit, storage door
 * boards to the common bottom, main door dark core and dark seams, facade boards without extra vertical splits.
 */
const R188I_ROOT_RECEIPT = Object.freeze({"12415": 19536, "19349": 19544, "19438": 19545, "19443": 19538, "19448": 19542, "19525": 19543});
const r188iRoot = id => (id in R188I_ROOT_RECEIPT ? R188I_ROOT_RECEIPT[id] : id);
export const C80_R188I_WORK_TEST_ID = 'c80-r188i-b2ccc08a-d-syvennys-katselmus2-sc18837-sc18840-work-test';
export const C80_R188I_SOURCE = Object.freeze({
  ...C80_R188H_SOURCE,
  glbSha256: 'b2ccc08ab4a71e997dfb1d9dd9ca4dca157a3c885a41393cf75be06d9e6305fc',
  glbBytes: 77_987_880,
  baseGlbSha256: C80_R188H_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188H_SOURCE.chainGlbSha256, R188h: C80_R188H_SOURCE.glbSha256 }),
  sceneCount: 1462, nodeCount: 19546, meshCount: 8548, materialCount: 1057, accessorCount: 15764, bufferViewCount: 15771,
  defaultScene: 1422,
  envelopeRoot: r188iRoot(C80_R188H_SOURCE.envelopeRoot), p6Root: r188iRoot(C80_R188H_SOURCE.p6Root),
  p6GutterRoot: r188iRoot(C80_R188H_SOURCE.p6GutterRoot), plexi: r188iRoot(C80_R188H_SOURCE.plexi),
  extraRoots: Object.freeze(C80_R188H_SOURCE.extraRoots.map(r188iRoot)),
  extraRootsBoth: Object.freeze(C80_R188H_SOURCE.extraRootsBoth.map(r188iRoot)),
  extraRootsUpper: Object.freeze((C80_R188H_SOURCE.extraRootsUpper ?? []).map(r188iRoot)),
  sw04: r188iRoot(C80_R188H_SOURCE.sw04), sw05: r188iRoot(C80_R188H_SOURCE.sw05),
});
export const C80_R188I_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188H_VIEWS.dNormal, role: 'R188I_D_NORMAL', sceneIndex: 1458, rootCount: 817, rootFnv32: 'c83f15a6',
    name: 'Ylisrinne_R188i_D_SYVENNYS_KATSELMUS2_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18837' }),
  dService: Object.freeze({ ...C80_R188H_VIEWS.dService, role: 'R188I_D_SERVICE', sceneIndex: 1459, rootCount: 828, rootFnv32: '8c12f3be',
    name: 'Ylisrinne_R188i_D_SYVENNYS_KATSELMUS2_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18838' }),
  upperNormal: Object.freeze({ ...C80_R188H_VIEWS.upperNormal, role: 'R188I_2F_NORMAL', sceneIndex: 1460, rootCount: 222, rootFnv32: '88349756',
    name: 'Ylisrinne_R188i_D_SYVENNYS_KATSELMUS2_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18839' }),
  upperService: Object.freeze({ ...C80_R188H_VIEWS.upperService, role: 'R188I_2F_SERVICE', sceneIndex: 1461, rootCount: 222, rootFnv32: '74ac7f6e',
    name: 'Ylisrinne_R188i_D_SYVENNYS_KATSELMUS2_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18840' }),
});
/**
 * R188p 5352457e (Claude 21.12.2026, owner "joo" to wire as WORK_TEST, WORK_TEST/HOST_HOLD): chain R188i -> j..n -> p. D1F entrance
 * overall fit ET-JATKO20 + ET-210: north wall inside N8892 (5092 + 3800), wall 170, wardrobe 3500 x 605, main door leaf 75, N11 depths,
 * recess north face N7197 (owner 2105), lower stair flight 895 + post 55. Earlier unwired WORK_TEST steps R188j-R188n are included.
 */
const R188P_ROOT_RECEIPT = Object.freeze({"5323": 19923, "5327": 19925, "7361": 19915, "12404": 20085, "12410": 20081, "12412": 20082, "12413": 20083, "12414": 20084, "12431": 20270, "12432": 20271, "12434": 20273, "12441": 20269, "13137": 20265, "13263": 20377, "15312": 19921, "15313": 19930, "15607": 19608, "15828": 19906, "15829": 19907, "15871": 19908, "15883": 19909, "16365": 20413, "16418": 20272, "16539": 20412, "17084": 20080, "17476": 20165, "17515": 19657, "18288": 20032, "18377": 20226, "18681": 20075, "18692": 20078, "18693": 20217, "18694": 20077, "18980": 20227, "18988": 20337, "19013": 20268, "19130": 19922, "19131": 19924, "19223": 19754, "19230": 19756, "19231": 19757, "19236": 20079, "19242": 20143, "19280": 20203, "19356": 19753, "19437": 19804, "19441": 19806, "19444": 19607, "19451": 20206, "19452": 20228, "19478": 20363, "19480": 20367, "19481": 20378, "19482": 19752, "19483": 20414, "19484": 20415, "19485": 20416, "19486": 20417, "19487": 20418, "19488": 20419, "19489": 20420, "19490": 20421, "19491": 20422, "19492": 20423, "19493": 20424, "19494": 20425, "19495": 20426, "19496": 20427, "19497": 20428, "19498": 20429, "19499": 20430, "19500": 20431, "19501": 20432, "19502": 20433, "19503": 20434, "19504": 20435, "19505": 20436, "19506": 20437, "19507": 20438, "19508": 20439, "19509": 20440, "19510": 20441, "19511": 20442, "19512": 20443, "19513": 20444, "19514": 20445, "19515": 20446, "19516": 20447, "19517": 20448, "19518": 20449, "19519": 20450, "19520": 20451, "19521": 20452, "19522": 20453, "19523": 20454, "19524": 20455, "19526": 19801, "19527": 20458, "19529": 19807, "19530": 20460, "19531": 20461, "19536": 20072, "19538": 20074, "19542": 20169, "19543": 20456, "19544": 20457, "19545": 20459});
const r188pRoot = id => (id in R188P_ROOT_RECEIPT ? R188P_ROOT_RECEIPT[id] : id);
export const C80_R188P_WORK_TEST_ID = 'c80-r188p-5352457e-eteinen-sovitus-porras-sc18865-sc18868-work-test';
export const C80_R188P_SOURCE = Object.freeze({
  ...C80_R188I_SOURCE,
  glbSha256: '5352457e5d2c594ccf83954df17cb62c7bffd9055016e4c20126886c48a772b5',
  glbBytes: 87_135_512,
  baseGlbSha256: C80_R188I_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188I_SOURCE.chainGlbSha256, R188i: C80_R188I_SOURCE.glbSha256 }),
  sceneCount: 1482, nodeCount: 20476, meshCount: 9149, materialCount: 1057, accessorCount: 16730, bufferViewCount: 16737,
  defaultScene: 1422,
  envelopeRoot: r188pRoot(C80_R188I_SOURCE.envelopeRoot), p6Root: r188pRoot(C80_R188I_SOURCE.p6Root),
  p6GutterRoot: r188pRoot(C80_R188I_SOURCE.p6GutterRoot), plexi: r188pRoot(C80_R188I_SOURCE.plexi),
  extraRoots: Object.freeze(C80_R188I_SOURCE.extraRoots.map(r188pRoot)),
  extraRootsBoth: Object.freeze(C80_R188I_SOURCE.extraRootsBoth.map(r188pRoot)),
  extraRootsUpper: Object.freeze((C80_R188I_SOURCE.extraRootsUpper ?? []).map(r188pRoot)),
  sw04: r188pRoot(C80_R188I_SOURCE.sw04), sw05: r188pRoot(C80_R188I_SOURCE.sw05),
});
export const C80_R188P_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188I_VIEWS.dNormal, role: 'R188P_D_NORMAL', sceneIndex: 1478, rootCount: 867, rootFnv32: '74a8abc2',
    name: 'Ylisrinne_R188p_ETEINEN_SOVITUS_PORRAS_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18865' }),
  dService: Object.freeze({ ...C80_R188I_VIEWS.dService, role: 'R188P_D_SERVICE', sceneIndex: 1479, rootCount: 878, rootFnv32: '4668dfea',
    name: 'Ylisrinne_R188p_ETEINEN_SOVITUS_PORRAS_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18866' }),
  upperNormal: Object.freeze({ ...C80_R188I_VIEWS.upperNormal, role: 'R188P_2F_NORMAL', sceneIndex: 1480, rootCount: 254, rootFnv32: '1864faa0',
    name: 'Ylisrinne_R188p_ETEINEN_SOVITUS_PORRAS_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18867' }),
  upperService: Object.freeze({ ...C80_R188I_VIEWS.upperService, role: 'R188P_2F_SERVICE', sceneIndex: 1481, rootCount: 254, rootFnv32: 'af62c438',
    name: 'Ylisrinne_R188p_ETEINEN_SOVITUS_PORRAS_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18868' }),
});

// R188r inherits R188p through R188q. Only the 2F roots use the isolated copy of 17277.
const R188R_ROOT_RECEIPT = Object.freeze({"17277":20514,"19807":20489,"20085":20476,"20271":20477,"20272":20478,"20363":20486,"20367":20488,"20466":20490,"20467":20491,"20468":20492,"20470":20493});
const r188rRoot = id => (id in R188R_ROOT_RECEIPT ? R188R_ROOT_RECEIPT[id] : id);
export const C80_R188R_WORK_TEST_ID = 'c80-r188r-46890c35-eteinen-katselmuskorjaukset-sc18873-sc18876-work-test';
export const C80_R188R_SOURCE = Object.freeze({
  ...C80_R188P_SOURCE,
  glbSha256: '46890c355708f363c408afbb7ddfaf4ad633c3d666d364d38baf77c727a3040c',
  glbBytes: 87_480_488,
  baseGlbSha256: C80_R188P_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188P_SOURCE.chainGlbSha256, R188p: C80_R188P_SOURCE.glbSha256 }),
  sceneCount: 1490, nodeCount: 20515, meshCount: 9163, materialCount: 1057, accessorCount: 16760, bufferViewCount: 16767,
  defaultScene: 1422,
  envelopeRoot: r188rRoot(C80_R188P_SOURCE.envelopeRoot), p6Root: r188rRoot(C80_R188P_SOURCE.p6Root),
  p6GutterRoot: r188rRoot(C80_R188P_SOURCE.p6GutterRoot), plexi: r188rRoot(C80_R188P_SOURCE.plexi),
  extraRoots: Object.freeze(C80_R188P_SOURCE.extraRoots.map(r188rRoot)),
  extraRootsBoth: Object.freeze(C80_R188P_SOURCE.extraRootsBoth.map(r188rRoot)),
  extraRootsUpper: Object.freeze((C80_R188P_SOURCE.extraRootsUpper ?? []).map(r188rRoot)),
  sw04: r188rRoot(C80_R188P_SOURCE.sw04), sw05: r188rRoot(C80_R188P_SOURCE.sw05),
});
export const C80_R188R_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188P_VIEWS.dNormal, role: 'R188R_D_NORMAL', sceneIndex: 1486, rootCount: 867, rootFnv32: '8a6789ac',
    name: 'Ylisrinne_R188r_ETEINEN_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18873' }),
  dService: Object.freeze({ ...C80_R188P_VIEWS.dService, role: 'R188R_D_SERVICE', sceneIndex: 1487, rootCount: 878, rootFnv32: 'e5f31bbe',
    name: 'Ylisrinne_R188r_ETEINEN_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18874' }),
  upperNormal: Object.freeze({ ...C80_R188P_VIEWS.upperNormal, role: 'R188R_2F_NORMAL', sceneIndex: 1488, rootCount: 254, rootFnv32: '019b8443',
    name: 'Ylisrinne_R188r_ETEINEN_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18875' }),
  upperService: Object.freeze({ ...C80_R188P_VIEWS.upperService, role: 'R188R_2F_SERVICE', sceneIndex: 1489, rootCount: 254, rootFnv32: '482b8d7b',
    name: 'Ylisrinne_R188r_ETEINEN_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18876' }),
});

// R188t inherits R188r through R188s (R188s not published): ET-JATKO21 K1-K8, edge-line, ET-JATKO22 photo and kitchen lamp fixes (Claude 22.12.2026). COW replacements of R188r roots below; new R188S_*/R188T_* roots.
const R188T_ROOT_RECEIPT = Object.freeze({"6958":20560,"6959":20561,"9257":20716,"11604":21053,"12419":21280,"12421":20920,"12695":21753,"14507":21495,"15328":20721,"16411":20840,"17088":20717,"17118":21756,"18702":21816,"18768":21225,"18781":21401,"18884":21276,"18885":20562,"18953":21783,"19050":21477,"19172":21154,"20072":20904,"20075":20557,"20077":20559,"20143":20703,"20165":20942,"20203":21036,"20217":20714,"20226":21045,"20227":21046,"20270":20718,"20273":21281,"20337":21595,"20377":21766,"20461":20851,"20462":20852,"20471":20853,"20476":20563,"20477":20719,"20486":20823});
const r188tRoot = id => (id in R188T_ROOT_RECEIPT ? R188T_ROOT_RECEIPT[id] : id);
export const C80_R188T_WORK_TEST_ID = 'c80-r188t-cc46a1ca-eteinen-reunaviivat-valokuvat-sc18881-sc18884-work-test';
export const C80_R188T_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: 'cc46a1cab4f510b1da870893d533cf670e5b31831c65c8b18ad6adf2d244f04b',
  glbBytes: 91_097_932,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1498, nodeCount: 21817, meshCount: 9268, materialCount: 1061, accessorCount: 16959, bufferViewCount: 16966,
  defaultScene: 1422,
  envelopeRoot: r188tRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r188tRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r188tRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r188tRoot(C80_R188R_SOURCE.plexi),
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r188tRoot)),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r188tRoot)),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r188tRoot)),
  sw04: r188tRoot(C80_R188R_SOURCE.sw04), sw05: r188tRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R188T_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R188T_D_NORMAL', sceneIndex: 1494, rootCount: 886, rootFnv32: '66911948',
    name: 'Ylisrinne_R188t_ETEINEN_REUNAVIIVAT_JA_VALOKUVAT_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18881' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R188T_D_SERVICE', sceneIndex: 1495, rootCount: 897, rootFnv32: 'ef587856',
    name: 'Ylisrinne_R188t_ETEINEN_REUNAVIIVAT_JA_VALOKUVAT_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18882' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R188T_2F_NORMAL', sceneIndex: 1496, rootCount: 264, rootFnv32: 'df13f858',
    name: 'Ylisrinne_R188t_ETEINEN_REUNAVIIVAT_JA_VALOKUVAT_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18883' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R188T_2F_SERVICE', sceneIndex: 1497, rootCount: 264, rootFnv32: '8b0f9b60',
    name: 'Ylisrinne_R188t_ETEINEN_REUNAVIIVAT_JA_VALOKUVAT_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18884' }),
});

// R188u inherits R188r through R188s (R188s not published), sibling of R188t with its content + R188u T31-T47 (Claude 22.12.2026). COW replacements of R188r roots below; new R188S_*/R188T_*/R188U_* roots; normal views drop the concealed MEP roots.
const R188U_ROOT_RECEIPT = Object.freeze({"6958":20560,"6959":20561,"9257":21193,"11604":21091,"12135":21838,"12419":21319,"12421":20929,"12439":20930,"12695":21824,"14507":21532,"15328":20721,"16411":20840,"17088":21320,"17118":21827,"17439":20931,"17440":20932,"17441":20933,"17442":20934,"17443":20935,"17444":20936,"17445":20937,"17446":20938,"17447":20939,"17448":20940,"17449":20941,"17450":20942,"17451":20943,"17452":20944,"17453":20945,"17454":20946,"18702":21932,"18768":21264,"18781":21442,"18884":21315,"18885":20562,"18953":21855,"19050":21518,"19172":21192,"20072":20912,"20075":20913,"20077":20559,"20083":20947,"20143":20703,"20165":20969,"20203":21063,"20217":21074,"20226":21083,"20227":21084,"20270":20718,"20273":21322,"20337":21636,"20377":21837,"20414":21856,"20415":21857,"20416":21858,"20417":21859,"20418":21860,"20419":21861,"20420":21862,"20421":21863,"20422":21864,"20423":21865,"20424":21866,"20425":21867,"20426":21868,"20427":21869,"20428":21870,"20429":21871,"20430":21872,"20431":21873,"20432":21874,"20433":21875,"20434":21876,"20435":21877,"20436":21878,"20437":21879,"20438":21880,"20439":21881,"20440":21882,"20441":21883,"20442":21884,"20443":21885,"20444":21886,"20445":21887,"20446":21888,"20447":21889,"20448":21890,"20449":21891,"20450":21892,"20451":21893,"20452":21894,"20453":21895,"20454":21896,"20461":20851,"20462":20852,"20471":20853,"20473":21898,"20477":21321,"20486":21662,"20488":21666,"20492":21897});
const r188uRoot = id => (id in R188U_ROOT_RECEIPT ? R188U_ROOT_RECEIPT[id] : id);
export const C80_R188U_WORK_TEST_ID = 'c80-r188u-7ea2d43a-portaikko-ilp-katselmus-sc18885-sc18888-work-test';
const R188U_SERVICE_ONLY_ROOTS = Object.freeze([19191, 20412, 16373, 17365, 17366]);
export const C80_R188U_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '7ea2d43ae914bfdc92e98dd6d9ae8d0dd0473a2ff1a17d3f1a2caa989672027a',
  glbBytes: 93_122_752,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1498, nodeCount: 21933, meshCount: 9363, materialCount: 1061, accessorCount: 17128, bufferViewCount: 17135,
  defaultScene: 1422,
  envelopeRoot: r188uRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r188uRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r188uRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r188uRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r188uRoot).filter(x => !R188U_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r188uRoot).filter(x => !R188U_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r188uRoot)),
  sw04: r188uRoot(C80_R188R_SOURCE.sw04), sw05: r188uRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R188U_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R188U_D_NORMAL', sceneIndex: 1494, rootCount: 886, rootFnv32: '0fb1d9a1',
    name: 'Ylisrinne_R188u_PORTAIKKO_VALOKUVAT_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18885' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R188U_D_SERVICE', sceneIndex: 1495, rootCount: 900, rootFnv32: '8f019af6',
    name: 'Ylisrinne_R188u_PORTAIKKO_VALOKUVAT_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18886' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R188U_2F_NORMAL', sceneIndex: 1496, rootCount: 265, rootFnv32: '79574f37',
    name: 'Ylisrinne_R188u_PORTAIKKO_VALOKUVAT_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18887' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R188U_2F_SERVICE', sceneIndex: 1497, rootCount: 265, rootFnv32: 'fcf02564',
    name: 'Ylisrinne_R188u_PORTAIKKO_VALOKUVAT_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18888' }),
});

// R188v inherits R188r through R188s (R188s not published), sibling of R188t/R188v with their content + R188v T31-T47 + R188v T48-T50 (Claude 22.12.2026). COW replacements of R188r roots below; new R188S_*/R188T_*/R188V_* roots; normal views drop the concealed MEP roots.
const R188V_ROOT_RECEIPT = Object.freeze({"6958":20560,"6959":20561,"9257":21193,"11604":21091,"12135":21838,"12419":21319,"12421":20929,"12439":20930,"12695":21824,"14507":21532,"15328":20721,"16411":20840,"17088":21320,"17118":21827,"17439":20931,"17440":20932,"17441":20933,"17442":20934,"17443":20935,"17444":20936,"17445":20937,"17446":20938,"17447":20939,"17448":20940,"17449":20941,"17450":20942,"17451":20943,"17452":20944,"17453":20945,"17454":20946,"18702":21933,"18768":21264,"18781":21442,"18884":21315,"18885":20562,"18953":21855,"19050":21518,"19172":21192,"20072":20912,"20075":20913,"20077":20559,"20083":20947,"20143":20703,"20165":20969,"20203":21063,"20217":21074,"20226":21083,"20227":21084,"20270":20718,"20273":21322,"20337":21636,"20377":21837,"20414":21856,"20415":21857,"20416":21858,"20417":21859,"20418":21860,"20419":21861,"20420":21862,"20421":21863,"20422":21864,"20423":21865,"20424":21866,"20425":21867,"20426":21868,"20427":21869,"20428":21870,"20429":21871,"20430":21872,"20431":21873,"20432":21874,"20433":21875,"20434":21876,"20435":21877,"20436":21878,"20437":21879,"20438":21880,"20439":21881,"20440":21882,"20441":21883,"20442":21884,"20443":21885,"20444":21886,"20445":21887,"20446":21888,"20447":21889,"20448":21890,"20449":21891,"20450":21892,"20451":21893,"20452":21894,"20453":21895,"20454":21896,"20461":20851,"20462":20852,"20471":20853,"20473":21899,"20477":21321,"20486":21662,"20488":21666,"20491":21897,"20492":21898});
const r188vRoot = id => (id in R188V_ROOT_RECEIPT ? R188V_ROOT_RECEIPT[id] : id);
export const C80_R188V_WORK_TEST_ID = 'c80-r188v-94cacfa6-portaikko-ilp-piirustus-sc18889-sc18892-work-test';
const R188V_SERVICE_ONLY_ROOTS = Object.freeze([19191, 20412, 16373, 17365, 17366]);
export const C80_R188V_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '94cacfa641216da54752d0aaa7ecc4668d81caf9bc7dbeefc89863c37c901d3b',
  glbBytes: 93_605_888,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1498, nodeCount: 21934, meshCount: 9363, materialCount: 1061, accessorCount: 17130, bufferViewCount: 17137,
  defaultScene: 1422,
  envelopeRoot: r188vRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r188vRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r188vRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r188vRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r188vRoot).filter(x => !R188V_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r188vRoot).filter(x => !R188V_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r188vRoot)),
  sw04: r188vRoot(C80_R188R_SOURCE.sw04), sw05: r188vRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R188V_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R188V_D_NORMAL', sceneIndex: 1494, rootCount: 886, rootFnv32: 'a71e635a',
    name: 'Ylisrinne_R188v_PORTAIKKO_ILP_PIIRUSTUS_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18889' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R188V_D_SERVICE', sceneIndex: 1495, rootCount: 900, rootFnv32: 'b5c19c45',
    name: 'Ylisrinne_R188v_PORTAIKKO_ILP_PIIRUSTUS_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18890' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R188V_2F_NORMAL', sceneIndex: 1496, rootCount: 265, rootFnv32: '4f9bf67e',
    name: 'Ylisrinne_R188v_PORTAIKKO_ILP_PIIRUSTUS_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18891' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R188V_2F_SERVICE', sceneIndex: 1497, rootCount: 265, rootFnv32: '47535629',
    name: 'Ylisrinne_R188v_PORTAIKKO_ILP_PIIRUSTUS_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18892' }),
});

// R188w: R188v-sisalto + omistajan R188v-katselmuksen korjaukset T51-T59 (ILP-ulkokotelo ja putket, telineen jalat, tolpat 55 mm ja viistot, viivat, 2F-lattian reika); Claude 22.12.2026. WORK_TEST/HOST_HOLD.
const R188W_ROOT_RECEIPT = Object.freeze({"6958":20560,"6959":20561,"9257":21194,"11604":21092,"12135":21841,"12419":21320,"12421":20930,"12439":20931,"12695":21826,"14507":21534,"15328":20721,"16411":20840,"17088":21321,"17118":21829,"17439":20932,"17440":20933,"17441":20934,"17442":20935,"17443":20936,"17444":20937,"17445":20938,"17446":20939,"17447":20940,"17448":20941,"17449":20942,"17450":20943,"17451":20944,"17452":20945,"17453":20946,"17454":20947,"18702":21937,"18768":21265,"18781":21444,"18884":21316,"18885":20562,"18953":21858,"19050":21520,"19172":21193,"20072":20913,"20075":20914,"20077":20559,"20083":20948,"20143":20703,"20165":20970,"20203":21064,"20217":21075,"20226":21084,"20227":21085,"20270":20718,"20273":21324,"20337":21638,"20377":21839,"20378":21840,"20414":21859,"20415":21860,"20416":21861,"20417":21862,"20418":21863,"20419":21864,"20420":21865,"20421":21866,"20422":21867,"20423":21868,"20424":21869,"20425":21870,"20426":21871,"20427":21872,"20428":21873,"20429":21874,"20430":21875,"20431":21876,"20432":21877,"20433":21878,"20434":21879,"20435":21880,"20436":21881,"20437":21882,"20438":21883,"20439":21884,"20440":21885,"20441":21886,"20442":21887,"20443":21888,"20444":21889,"20445":21890,"20446":21891,"20447":21892,"20448":21893,"20449":21894,"20450":21895,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20461":20851,"20462":20852,"20471":20853,"20473":21903,"20477":21322,"20478":21323,"20486":21664,"20488":21668,"20491":21900,"20492":21901,"20493":21902});
const r188wRoot = id => (id in R188W_ROOT_RECEIPT ? R188W_ROOT_RECEIPT[id] : id);
export const C80_R188W_WORK_TEST_ID = 'c80-r188w-0d3d8d11-portaikko-ilp-katselmus2-sc18893-sc18896-work-test';
const R188W_SERVICE_ONLY_ROOTS = Object.freeze([19191, 20412, 16373, 17365, 17366]);
export const C80_R188W_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '0d3d8d11292e47943ecc179b2a699081bd4cfc99d268c6c4c4c48aa4c247a795',
  glbBytes: 93_648_500,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1498, nodeCount: 21938, meshCount: 9369, materialCount: 1061, accessorCount: 17143, bufferViewCount: 17150,
  defaultScene: 1422,
  envelopeRoot: r188wRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r188wRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r188wRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r188wRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r188wRoot).filter(x => !R188W_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r188wRoot).filter(x => !R188W_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r188wRoot)),
  sw04: r188wRoot(C80_R188R_SOURCE.sw04), sw05: r188wRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R188W_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R188W_D_NORMAL', sceneIndex: 1494, rootCount: 886, rootFnv32: 'd6a2b7bd',
    name: 'Ylisrinne_R188w_PORTAIKKO_ILP_KATSELMUS2_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18893' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R188W_D_SERVICE', sceneIndex: 1495, rootCount: 901, rootFnv32: '6bb61936',
    name: 'Ylisrinne_R188w_PORTAIKKO_ILP_KATSELMUS2_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18894' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R188W_2F_NORMAL', sceneIndex: 1496, rootCount: 265, rootFnv32: 'a9ec8906',
    name: 'Ylisrinne_R188w_PORTAIKKO_ILP_KATSELMUS2_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18895' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R188W_2F_SERVICE', sceneIndex: 1497, rootCount: 265, rootFnv32: 'c71a24cf',
    name: 'Ylisrinne_R188w_PORTAIKKO_ILP_KATSELMUS2_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18896' }),
});

// R188x: R188w-sisalto + omistajan mitat 22.12.: eteisen lansiseina, syvennys ja otsa +200 mm (X2505), paaovi +220, ikkuna/ILP +240, venttiili 004 +170, portaiden nousut tasattu, katon reika suljettu; BIN-dedup (indeksit ennallaan); Claude 22.12.2026. WORK_TEST/HOST_HOLD.
const R188X_ROOT_RECEIPT = Object.freeze({"6958":20560,"6959":20561,"9257":21194,"11604":21092,"12135":21841,"12419":21320,"12421":20930,"12439":20931,"12695":21826,"14507":21534,"15328":20721,"16411":20840,"17088":22264,"17118":21829,"17439":20932,"17440":20933,"17441":20934,"17442":20935,"17443":20936,"17444":20937,"17445":20938,"17446":20939,"17447":20940,"17448":20941,"17449":20942,"17450":20943,"17451":20944,"17452":20945,"17453":20946,"17454":20947,"18702":21937,"18768":21265,"18781":21444,"18884":21316,"18885":20562,"18953":21858,"19050":21520,"19172":21193,"20072":21974,"20075":21975,"20077":21977,"20078":21978,"20080":21979,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":22123,"20165":20970,"20169":22129,"20203":22223,"20217":22234,"20226":22243,"20227":21085,"20268":22263,"20269":22265,"20270":22266,"20273":22269,"20337":22373,"20377":22387,"20378":21840,"20413":22388,"20414":21859,"20415":21860,"20416":21861,"20417":21862,"20418":21863,"20419":21864,"20420":21865,"20421":21866,"20422":21867,"20423":21868,"20424":21869,"20425":21870,"20426":21871,"20427":21872,"20428":21873,"20429":21874,"20430":21875,"20431":21876,"20432":21877,"20433":21878,"20434":21879,"20435":21880,"20436":21881,"20437":21882,"20438":21883,"20439":21884,"20440":21885,"20441":21886,"20442":21887,"20443":21888,"20444":21889,"20445":21890,"20446":21891,"20447":21892,"20448":21893,"20449":21894,"20450":21895,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20457":22389,"20458":22390,"20461":22391,"20462":22392,"20469":22393,"20471":22395,"20472":22396,"20473":21903,"20474":22397,"20475":22398,"20477":22267,"20478":22268,"20486":21664,"20488":22377,"20491":21900,"20492":21901,"20493":22394});
const r188xRoot = id => (id in R188X_ROOT_RECEIPT ? R188X_ROOT_RECEIPT[id] : id);
export const C80_R188X_WORK_TEST_ID = 'c80-r188x-f63692be-eteinen-portaikko-mitat-sc18897-sc18900-work-test';
const R188X_SERVICE_ONLY_ROOTS = Object.freeze([19191, 20412, 16373, 17365, 17366]);
export const C80_R188X_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: 'f63692bea567de7588b6d26dc94315e97f2ae7b5fc25fd636166f92eeafd4435',
  glbBytes: 90_582_936,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1502, nodeCount: 22408, meshCount: 9382, materialCount: 1061, accessorCount: 17187, bufferViewCount: 17194,
  defaultScene: 1422,
  envelopeRoot: r188xRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r188xRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r188xRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r188xRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r188xRoot).filter(x => !R188X_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r188xRoot).filter(x => !R188X_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r188xRoot)),
  sw04: r188xRoot(C80_R188R_SOURCE.sw04), sw05: r188xRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R188X_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R188X_D_NORMAL', sceneIndex: 1498, rootCount: 886, rootFnv32: 'e687fdf0',
    name: 'Ylisrinne_R188x_ETEINEN_PORTAIKKO_MITAT_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18897' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R188X_D_SERVICE', sceneIndex: 1499, rootCount: 901, rootFnv32: 'e469a148',
    name: 'Ylisrinne_R188x_ETEINEN_PORTAIKKO_MITAT_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18898' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R188X_2F_NORMAL', sceneIndex: 1500, rootCount: 265, rootFnv32: '1d448079',
    name: 'Ylisrinne_R188x_ETEINEN_PORTAIKKO_MITAT_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18899' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R188X_2F_SERVICE', sceneIndex: 1501, rootCount: 265, rootFnv32: 'd3c58b2c',
    name: 'Ylisrinne_R188x_ETEINEN_PORTAIKKO_MITAT_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18900' }),
});

// R188y: R188x-sisalto + omistajan ulkomittasarja 190+955+200+1655+710 sovitettuna runkoon (X229..6250 = 6020): pohjoissyvennys +240 mm (nurkat X2595/X6305), ulko-ovi +20, ulkoyksikko/ritilat/putkikotelo +240, runko ennallaan; Claude 22.12.2026. WORK_TEST/HOST_HOLD.
const R188Y_ROOT_RECEIPT = Object.freeze({"6958":20560,"6959":20561,"9257":21194,"11604":21092,"12098":22703,"12135":21841,"12419":21320,"12421":20930,"12439":20931,"12695":21826,"14507":21534,"15328":20721,"16411":20840,"17088":22264,"17118":21829,"17439":20932,"17440":20933,"17441":20934,"17442":20935,"17443":20936,"17444":20937,"17445":20938,"17446":20939,"17447":20940,"17448":20941,"17449":20942,"17450":20943,"17451":20944,"17452":20945,"17453":20946,"17454":20947,"18702":21937,"18768":21265,"18781":21444,"18884":21316,"18885":20562,"18953":21858,"19050":21520,"19172":21193,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22736,"19753":22737,"19754":22738,"19756":22739,"19757":22740,"19801":22779,"19804":22782,"19806":22784,"20072":22444,"20074":22448,"20075":22449,"20077":21977,"20078":21978,"20079":22451,"20080":21979,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":22591,"20165":20970,"20169":22597,"20203":22691,"20206":22694,"20217":22234,"20226":22243,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":22266,"20273":22269,"20337":22373,"20377":22387,"20378":22735,"20413":22388,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":22783,"20460":22786,"20461":22787,"20462":22788,"20463":22790,"20464":22792,"20465":22793,"20469":22798,"20471":22395,"20472":22396,"20473":21903,"20474":22397,"20475":22398,"20477":22267,"20478":22268,"20486":22730,"20488":22734,"20489":22785,"20490":22794,"20491":22795,"20492":22796,"20493":22394});
const r188yRoot = id => (id in R188Y_ROOT_RECEIPT ? R188Y_ROOT_RECEIPT[id] : id);
export const C80_R188Y_WORK_TEST_ID = 'c80-r188y-ae08103d-pohjoissyvennys-ulkomitat-sc18901-sc18904-work-test';
const R188Y_SERVICE_ONLY_ROOTS = Object.freeze([19191, 20412, 16373, 17365, 17366]);
export const C80_R188Y_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: 'ae08103d855b558714b0de1df4b76cc667dce71fb2dd8abd7d1fd065325a4e30',
  glbBytes: 91_662_228,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1506, nodeCount: 22811, meshCount: 9404, materialCount: 1061, accessorCount: 17236, bufferViewCount: 17243,
  defaultScene: 1422,
  envelopeRoot: r188yRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r188yRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r188yRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r188yRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r188yRoot).filter(x => !R188Y_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r188yRoot).filter(x => !R188Y_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r188yRoot)),
  sw04: r188yRoot(C80_R188R_SOURCE.sw04), sw05: r188yRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R188Y_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R188Y_D_NORMAL', sceneIndex: 1502, rootCount: 886, rootFnv32: 'c9b73f3b',
    name: 'Ylisrinne_R188y_POHJOISSYVENNYS_ULKOMITAT_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18901' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R188Y_D_SERVICE', sceneIndex: 1503, rootCount: 901, rootFnv32: '515ebbea',
    name: 'Ylisrinne_R188y_POHJOISSYVENNYS_ULKOMITAT_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18902' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R188Y_2F_NORMAL', sceneIndex: 1504, rootCount: 265, rootFnv32: '1d448079',
    name: 'Ylisrinne_R188y_POHJOISSYVENNYS_ULKOMITAT_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18903' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R188Y_2F_SERVICE', sceneIndex: 1505, rootCount: 265, rootFnv32: 'd3c58b2c',
    name: 'Ylisrinne_R188y_POHJOISSYVENNYS_ULKOMITAT_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18904' }),
});

// R188z: R188y-sisalto + omistajan 11 kohdan katselmus 22.12.: varaston ja paadyn pystylaudoitus jatkuvaksi, pohjoissyvennyksen julkisivu yhdeksi lautakerrokseksi, sisaventtiilit ulkoritiloiden kohdalle, nissin jalkalista ja reika, reunalista puunvarinen, uuni kaapiston tasoon, hana valokuvan mukaan, ikkunaraot; Claude 22.12.2026. WORK_TEST/HOST_HOLD.
const R188Z_ROOT_RECEIPT = Object.freeze({"6958":20560,"6959":20561,"8758":22811,"9257":21194,"11604":21092,"12098":22703,"12135":21841,"12419":21320,"12421":20930,"12439":20931,"12695":21826,"14507":21534,"15328":22914,"16411":22931,"17088":22264,"17118":21829,"17439":20932,"17440":20933,"17441":20934,"17442":20935,"17443":20936,"17444":20937,"17445":20938,"17446":20939,"17447":20940,"17448":20941,"17449":20942,"17450":20943,"17451":20944,"17452":20945,"17453":20946,"17454":20947,"18702":21937,"18768":21265,"18781":21444,"18884":21316,"18885":20562,"18953":21858,"19050":21520,"19120":22912,"19172":21193,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":22739,"19757":22740,"19801":22779,"19804":22782,"19806":22784,"20072":22444,"20074":22448,"20075":22449,"20077":21977,"20078":21978,"20079":22451,"20080":21979,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":22591,"20165":20970,"20169":22817,"20203":22911,"20206":22694,"20217":22234,"20226":22243,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":22266,"20273":22269,"20337":22373,"20377":22941,"20378":22735,"20413":22388,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":22783,"20460":22786,"20461":22787,"20462":22788,"20463":22790,"20464":22792,"20465":22793,"20469":22798,"20471":22395,"20472":22396,"20473":21903,"20474":22397,"20475":22398,"20477":22913,"20478":22268,"20486":22730,"20488":22734,"20489":22943,"20490":22794,"20491":22795,"20492":22796,"20493":22394});
const r188zRoot = id => (id in R188Z_ROOT_RECEIPT ? R188Z_ROOT_RECEIPT[id] : id);
export const C80_R188Z_WORK_TEST_ID = 'c80-r188z-6a1a9b2a-katselmus11-sc18905-sc18908-work-test';
const R188Z_SERVICE_ONLY_ROOTS = Object.freeze([19191, 20412, 16373, 17365, 17366]);
export const C80_R188Z_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '6a1a9b2ae40b427d60a6ead94763a8713578a6d8f43f17f7ceba6a0fa31d04f5',
  glbBytes: 92_162_020,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1510, nodeCount: 22948, meshCount: 9416, materialCount: 1061, accessorCount: 17270, bufferViewCount: 17277,
  defaultScene: 1422,
  envelopeRoot: r188zRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r188zRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r188zRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r188zRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r188zRoot).filter(x => !R188Z_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r188zRoot).filter(x => !R188Z_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r188zRoot)),
  sw04: r188zRoot(C80_R188R_SOURCE.sw04), sw05: r188zRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R188Z_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R188Z_D_NORMAL', sceneIndex: 1506, rootCount: 886, rootFnv32: 'f0bbe45c',
    name: 'Ylisrinne_R188z_KATSELMUS11_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18905' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R188Z_D_SERVICE', sceneIndex: 1507, rootCount: 901, rootFnv32: '4e162e1d',
    name: 'Ylisrinne_R188z_KATSELMUS11_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18906' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R188Z_2F_NORMAL', sceneIndex: 1508, rootCount: 265, rootFnv32: 'e4f1c1d5',
    name: 'Ylisrinne_R188z_KATSELMUS11_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18907' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R188Z_2F_SERVICE', sceneIndex: 1509, rootCount: 265, rootFnv32: '4825f840',
    name: 'Ylisrinne_R188z_KATSELMUS11_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18908' }),
});

// R189a: R188z-sisalto + omistajan tuotantokatselmus 23.12.: portaan valkoinen sivuseina yhtenaiseksi portaan alareunasta nissin vinokattoon (nissi auki), WC-oven viereisen seinan 20 mm pykala pois; Claude 23.12.2026. WORK_TEST/HOST_HOLD.
const R189A_ROOT_RECEIPT = Object.freeze({"6958":20560,"6959":20561,"8758":22811,"9257":21194,"11604":21092,"12098":22703,"12135":22949,"12419":21320,"12421":20930,"12439":20931,"12695":21826,"14507":21534,"15328":22914,"16411":22931,"17088":22264,"17118":21829,"17439":20932,"17440":20933,"17441":20934,"17442":20935,"17443":20936,"17444":20937,"17445":20938,"17446":20939,"17447":20940,"17448":20941,"17449":20942,"17450":20943,"17451":20944,"17452":20945,"17453":20946,"17454":20947,"18702":21937,"18768":21265,"18781":21444,"18884":21316,"18885":20562,"18953":21858,"19050":21520,"19120":22912,"19172":21193,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":22739,"19757":22740,"19801":22779,"19804":22782,"19806":22784,"20072":22444,"20074":22448,"20075":22449,"20077":21977,"20078":21978,"20079":22451,"20080":21979,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":22591,"20165":20970,"20169":22817,"20203":22911,"20206":22694,"20217":22234,"20226":22243,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":22266,"20273":22269,"20337":22373,"20377":22941,"20378":22735,"20413":22388,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":22783,"20460":22786,"20461":22787,"20462":22788,"20463":22790,"20464":22792,"20465":22793,"20469":22798,"20471":22395,"20472":22396,"20473":21903,"20474":22397,"20475":22398,"20477":22948,"20478":22268,"20486":22730,"20488":22734,"20489":22943,"20490":22794,"20491":22795,"20492":22796,"20493":22394});
const r189aRoot = id => (id in R189A_ROOT_RECEIPT ? R189A_ROOT_RECEIPT[id] : id);
export const C80_R189A_WORK_TEST_ID = 'c80-r189a-940de93c-tuotantokatselmus-sc18909-sc18912-work-test';
const R189A_SERVICE_ONLY_ROOTS = Object.freeze([19191, 20412, 16373, 17365, 17366]);
export const C80_R189A_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '940de93cedde8b5d239895fdb5037cea29ebd517cf10f0c98d164dab9477e426',
  glbBytes: 92_207_756,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1514, nodeCount: 22950, meshCount: 9418, materialCount: 1061, accessorCount: 17274, bufferViewCount: 17281,
  defaultScene: 1422,
  envelopeRoot: r189aRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189aRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189aRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189aRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189aRoot).filter(x => !R189A_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189aRoot).filter(x => !R189A_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189aRoot)),
  sw04: r189aRoot(C80_R188R_SOURCE.sw04), sw05: r189aRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189A_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189A_D_NORMAL', sceneIndex: 1510, rootCount: 886, rootFnv32: 'b2b41e0d',
    name: 'Ylisrinne_R189a_TUOTANTOKATSELMUS_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18909' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189A_D_SERVICE', sceneIndex: 1511, rootCount: 901, rootFnv32: 'fea8d89a',
    name: 'Ylisrinne_R189a_TUOTANTOKATSELMUS_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18910' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189A_2F_NORMAL', sceneIndex: 1512, rootCount: 265, rootFnv32: 'bb52a736',
    name: 'Ylisrinne_R189a_TUOTANTOKATSELMUS_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18911' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189A_2F_SERVICE', sceneIndex: 1513, rootCount: 265, rootFnv32: '5d82c94f',
    name: 'Ylisrinne_R189a_TUOTANTOKATSELMUS_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18912' }),
});

// R189b: R189a-sisalto + nissin reunat 23.12.: portaan sivuseinan kiila nissin aukon reunaan X2505, kiilan alapinta tumma; Claude 23.12.2026. WORK_TEST/HOST_HOLD.
const R189B_ROOT_RECEIPT = Object.freeze({"6958":20560,"6959":20561,"8758":22811,"9257":21194,"11604":21092,"12098":22703,"12135":22949,"12419":21320,"12421":20930,"12439":20931,"12695":21826,"14507":21534,"15328":22914,"16411":22931,"17088":22264,"17118":21829,"17439":20932,"17440":20933,"17441":20934,"17442":20935,"17443":20936,"17444":20937,"17445":20938,"17446":20939,"17447":20940,"17448":20941,"17449":20942,"17450":20943,"17451":20944,"17452":20945,"17453":20946,"17454":20947,"18702":21937,"18768":21265,"18781":21444,"18884":21316,"18885":20562,"18953":21858,"19050":21520,"19120":22912,"19172":21193,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":22739,"19757":22740,"19801":22779,"19804":22782,"19806":22784,"20072":22444,"20074":22448,"20075":22449,"20077":21977,"20078":21978,"20079":22451,"20080":21979,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":22591,"20165":20970,"20169":22817,"20203":22911,"20206":22694,"20217":22234,"20226":22243,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":22266,"20273":22269,"20337":22373,"20377":22941,"20378":22735,"20413":22388,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":22783,"20460":22786,"20461":22787,"20462":22788,"20463":22790,"20464":22792,"20465":22793,"20469":22798,"20471":22395,"20472":22396,"20473":21903,"20474":22397,"20475":22398,"20477":22950,"20478":22268,"20486":22730,"20488":22734,"20489":22943,"20490":22794,"20491":22795,"20492":22796,"20493":22394});
const r189bRoot = id => (id in R189B_ROOT_RECEIPT ? R189B_ROOT_RECEIPT[id] : id);
export const C80_R189B_WORK_TEST_ID = 'c80-r189b-3dcbdb5b-nissin-reunat-sc18913-sc18916-work-test';
const R189B_SERVICE_ONLY_ROOTS = Object.freeze([19191, 20412, 16373, 17365, 17366]);
export const C80_R189B_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '3dcbdb5bf1b3a69eb4d052bef654ad1c053bf83dce8cd4fd4e3b5a587d35bb2a',
  glbBytes: 92_252_492,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1518, nodeCount: 22951, meshCount: 9419, materialCount: 1061, accessorCount: 17278, bufferViewCount: 17285,
  defaultScene: 1422,
  envelopeRoot: r189bRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189bRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189bRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189bRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189bRoot).filter(x => !R189B_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189bRoot).filter(x => !R189B_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189bRoot)),
  sw04: r189bRoot(C80_R188R_SOURCE.sw04), sw05: r189bRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189B_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189B_D_NORMAL', sceneIndex: 1514, rootCount: 886, rootFnv32: 'e7a91ed3',
    name: 'Ylisrinne_R189b_NISSIN_REUNAT_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18913' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189B_D_SERVICE', sceneIndex: 1515, rootCount: 901, rootFnv32: '0e8e6ebc',
    name: 'Ylisrinne_R189b_NISSIN_REUNAT_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18914' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189B_2F_NORMAL', sceneIndex: 1516, rootCount: 265, rootFnv32: 'a418c318',
    name: 'Ylisrinne_R189b_NISSIN_REUNAT_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18915' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189B_2F_SERVICE', sceneIndex: 1517, rootCount: 265, rootFnv32: '4ca08885',
    name: 'Ylisrinne_R189b_NISSIN_REUNAT_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18916' }),
});

// R189c: R189b-sisalto + Miele H 2265-1 BP ohjauspaneeli 23.12.: lasi/nupit valmistajan FBX, nayttoikkuna ja < OK > -viivat valmistajan DWG, symbolit/numerot arvio valokuvasta; Claude 23.12.2026. WORK_TEST/HOST_HOLD.
const R189C_ROOT_RECEIPT = Object.freeze({"6958":20560,"6959":20561,"8758":22811,"9257":21194,"11604":21092,"12098":22703,"12135":22949,"12419":21320,"12421":20930,"12439":20931,"12695":21826,"14507":21534,"15328":22914,"16411":22967,"17088":22264,"17118":21829,"17439":20932,"17440":20933,"17441":20934,"17442":20935,"17443":20936,"17444":20937,"17445":20938,"17446":20939,"17447":20940,"17448":20941,"17449":20942,"17450":20943,"17451":20944,"17452":20945,"17453":20946,"17454":20947,"18702":21937,"18768":21265,"18781":21444,"18884":21316,"18885":20562,"18953":21858,"19050":21520,"19120":22912,"19172":21193,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":22739,"19757":22740,"19801":22779,"19804":22782,"19806":22784,"20072":22444,"20074":22448,"20075":22449,"20077":21977,"20078":21978,"20079":22451,"20080":21979,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":22591,"20165":20970,"20169":22817,"20203":22911,"20206":22694,"20217":22234,"20226":22243,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":22266,"20273":22269,"20337":22373,"20377":22941,"20378":22735,"20413":22388,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":22783,"20460":22786,"20461":22787,"20462":22788,"20463":22790,"20464":22792,"20465":22793,"20469":22798,"20471":22395,"20472":22396,"20473":21903,"20474":22397,"20475":22398,"20477":22950,"20478":22268,"20486":22730,"20488":22734,"20489":22943,"20490":22794,"20491":22795,"20492":22796,"20493":22394});
const r189cRoot = id => (id in R189C_ROOT_RECEIPT ? R189C_ROOT_RECEIPT[id] : id);
export const C80_R189C_WORK_TEST_ID = 'c80-r189c-39ae71c5-uunin-paneeli-sc18917-sc18920-work-test';
const R189C_SERVICE_ONLY_ROOTS = Object.freeze([19191, 20412, 16373, 17365, 17366]);
export const C80_R189C_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '39ae71c5575e8b2700f5f7c2022f4fcba01bcb081bde1bf7156b259fa89565fe',
  glbBytes: 92_349_112,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1522, nodeCount: 22970, meshCount: 9423, materialCount: 1063, accessorCount: 17290, bufferViewCount: 17297,
  defaultScene: 1422,
  envelopeRoot: r189cRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189cRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189cRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189cRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189cRoot).filter(x => !R189C_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189cRoot).filter(x => !R189C_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189cRoot)),
  sw04: r189cRoot(C80_R188R_SOURCE.sw04), sw05: r189cRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189C_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189C_D_NORMAL', sceneIndex: 1518, rootCount: 886, rootFnv32: '34fc44d7',
    name: 'Ylisrinne_R189c_UUNIN_PANEELI_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18917' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189C_D_SERVICE', sceneIndex: 1519, rootCount: 901, rootFnv32: '919fa0b8',
    name: 'Ylisrinne_R189c_UUNIN_PANEELI_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18918' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189C_2F_NORMAL', sceneIndex: 1520, rootCount: 265, rootFnv32: '8f348174',
    name: 'Ylisrinne_R189c_UUNIN_PANEELI_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18919' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189C_2F_SERVICE', sceneIndex: 1521, rootCount: 265, rootFnv32: '8aedb421',
    name: 'Ylisrinne_R189c_UUNIN_PANEELI_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18920' }),
});

// R189d: R189c-sisalto + omistajan tuotantokatselmus 23.12. osa 1: kello keskelle nayttoa, saarekkeen taso tumma, otekisko pois, kytkinrasian normaalit, CB-syoksyrannit ja ylemmat rannit; Claude 23.12.2026. WORK_TEST/HOST_HOLD.
const R189D_ROOT_RECEIPT = Object.freeze({"6958":20560,"6959":20561,"8758":22811,"9257":21194,"11604":21092,"12098":22703,"12135":22949,"12419":21320,"12421":20930,"12439":20931,"12695":21826,"14507":21534,"15328":22914,"16411":22967,"17088":22264,"17118":21829,"17439":20932,"17440":20933,"17441":20934,"17442":20935,"17443":20936,"17444":20937,"17445":20938,"17446":20939,"17447":20940,"17448":20941,"17449":20942,"17450":20943,"17451":20944,"17452":20945,"17453":20946,"17454":20947,"18702":21937,"18768":21265,"18781":21444,"18884":21316,"18885":20562,"18953":21858,"19045":23063,"19050":23045,"19120":22912,"19172":21193,"19189":23090,"19208":23091,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":22739,"19757":22740,"19801":22779,"19804":22782,"19806":22784,"20072":22444,"20074":22448,"20075":22449,"20077":21977,"20078":21978,"20079":22451,"20080":21979,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":22591,"20165":20970,"20169":22817,"20203":22911,"20206":22694,"20217":22234,"20226":22243,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":22266,"20273":22269,"20337":22373,"20377":22941,"20378":22735,"20413":22388,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":22783,"20460":22786,"20461":22787,"20462":22788,"20463":22790,"20464":22792,"20465":22793,"20469":22798,"20471":22395,"20472":22396,"20473":21903,"20474":22397,"20475":22398,"20477":22950,"20478":22268,"20486":22730,"20488":22734,"20489":22943,"20490":22794,"20491":22795,"20492":22796,"20493":22394});
const r189dRoot = id => (id in R189D_ROOT_RECEIPT ? R189D_ROOT_RECEIPT[id] : id);
export const C80_R189D_WORK_TEST_ID = 'c80-r189d-990acc58-katselmus1-sc18921-sc18924-work-test';
const R189D_SERVICE_ONLY_ROOTS = Object.freeze([19191, 20412, 16373, 17365, 17366]);
export const C80_R189D_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '990acc58aca33a519e6949a5f0e21f05709843349c7663960aae7c71d911943e',
  glbBytes: 93_557_696,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1526, nodeCount: 23093, meshCount: 9439, materialCount: 1064, accessorCount: 17340, bufferViewCount: 17347,
  defaultScene: 1422,
  envelopeRoot: r189dRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189dRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189dRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189dRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189dRoot).filter(x => !R189D_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189dRoot).filter(x => !R189D_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189dRoot)),
  sw04: r189dRoot(C80_R188R_SOURCE.sw04), sw05: r189dRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189D_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189D_D_NORMAL', sceneIndex: 1522, rootCount: 885, rootFnv32: 'd4dd0e18',
    name: 'Ylisrinne_R189d_KATSELMUS1_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18921' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189D_D_SERVICE', sceneIndex: 1523, rootCount: 900, rootFnv32: '3b631653',
    name: 'Ylisrinne_R189d_KATSELMUS1_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18922' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189D_2F_NORMAL', sceneIndex: 1524, rootCount: 264, rootFnv32: 'cf02c28f',
    name: 'Ylisrinne_R189d_KATSELMUS1_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18923' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189D_2F_SERVICE', sceneIndex: 1525, rootCount: 264, rootFnv32: 'c41f1388',
    name: 'Ylisrinne_R189d_KATSELMUS1_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18924' }),
});

// R189e: R189d-sisalto + omistajan tuotantokatselmus 23.12. osa 2: kattovalot kattoon, KIV-kuvut umpiosa alas, saarekkeen pistorasia, 5 valokatkaisijaa (arvio), kynnys -> sauma, 1F ikkunarako, ikkunoiden valkkyminen, lasit lapinakyvammiksi; Claude 23.12.2026. WORK_TEST/HOST_HOLD.
const R189E_ROOT_RECEIPT = Object.freeze({"6958":20560,"6959":20561,"7652":23099,"7654":23100,"7657":23101,"7658":23102,"8758":22811,"9257":21194,"11604":21092,"12098":22703,"12135":22949,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12419":21320,"12421":20930,"12439":20931,"12695":21826,"14507":21534,"15328":22914,"15822":23116,"15872":23120,"15873":23121,"15874":23122,"15875":23123,"15876":23124,"15877":23125,"15878":23126,"15885":23128,"16299":23309,"16300":23310,"16301":23311,"16302":23312,"16303":23313,"16304":23314,"16305":23315,"16306":23316,"16307":23171,"16308":23172,"16309":23173,"16310":23174,"16311":23175,"16411":22967,"17088":22264,"17118":21829,"17439":20932,"17440":20933,"17441":20934,"17442":20935,"17443":20936,"17444":20937,"17445":20938,"17446":20939,"17447":20940,"17448":20941,"17449":20942,"17450":20943,"17451":20944,"17452":20945,"17453":20946,"17454":20947,"18418":23129,"18419":23130,"18702":21937,"18768":21265,"18781":21444,"18884":21316,"18885":20562,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":23308,"19045":23063,"19050":23291,"19120":22912,"19121":23114,"19122":23115,"19129":23154,"19172":21193,"19179":23211,"19189":23090,"19208":23091,"19220":23317,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":22739,"19757":22740,"19801":22779,"19804":22782,"19806":22784,"19843":23320,"19853":23321,"19861":23322,"19865":23323,"19869":23324,"19906":23117,"19907":23118,"19908":23119,"19909":23127,"19915":23160,"19921":23166,"19922":23167,"19923":23168,"19924":23169,"19925":23170,"19930":23186,"20072":22444,"20074":22448,"20075":22449,"20077":23097,"20078":23098,"20079":22451,"20080":21979,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":22591,"20165":20970,"20169":22817,"20203":22911,"20206":22694,"20217":23113,"20226":22243,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":22266,"20273":22269,"20337":22373,"20377":22941,"20378":22735,"20413":22388,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":22783,"20460":22786,"20461":22787,"20462":22788,"20463":22790,"20464":22792,"20465":22793,"20469":22798,"20471":23319,"20472":22396,"20473":21903,"20474":22397,"20475":22398,"20477":22950,"20478":22268,"20486":22730,"20488":22734,"20489":22943,"20490":22794,"20491":22795,"20492":22796,"20493":23318});
const r189eRoot = id => (id in R189E_ROOT_RECEIPT ? R189E_ROOT_RECEIPT[id] : id);
export const C80_R189E_WORK_TEST_ID = 'c80-r189e-12aa8820-katselmus2-sc18925-sc18928-work-test';
const R189E_SERVICE_ONLY_ROOTS = Object.freeze([19191, 20412, 16373, 17365, 17366]);
export const C80_R189E_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '12aa8820cb66e7cf9da77cb8fcbb9b449ca9343811faa726fa50aa66430d1ffe',
  glbBytes: 94_303_196,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1530, nodeCount: 23362, meshCount: 9515, materialCount: 1074, accessorCount: 17408, bufferViewCount: 17415,
  defaultScene: 1422,
  envelopeRoot: r189eRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189eRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189eRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189eRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189eRoot).filter(x => !R189E_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189eRoot).filter(x => !R189E_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189eRoot)),
  sw04: r189eRoot(C80_R188R_SOURCE.sw04), sw05: r189eRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189E_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189E_D_NORMAL', sceneIndex: 1526, rootCount: 888, rootFnv32: 'faf4c7f9',
    name: 'Ylisrinne_R189e_KATSELMUS2_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18925' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189E_D_SERVICE', sceneIndex: 1527, rootCount: 902, rootFnv32: '72f717d3',
    name: 'Ylisrinne_R189e_KATSELMUS2_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18926' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189E_2F_NORMAL', sceneIndex: 1528, rootCount: 266, rootFnv32: '1f8c868d',
    name: 'Ylisrinne_R189e_KATSELMUS2_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18927' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189E_2F_SERVICE', sceneIndex: 1529, rootCount: 265, rootFnv32: '34bbaed7',
    name: 'Ylisrinne_R189e_KATSELMUS2_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18928' }),
});

// R189f: R189e-sisalto + omistajan katselmus 23.12. ilta: syoksytorvien taite kuten luoteiskulmassa, CB-etelan suppilo, C-B-pohjoisliitos lyhyella torvella, ruskeat listat ovien alle, WC-katkaisin lansiseinalle, parvekeoven sisakahva = ulkokahva, saarekkeen pistorasia valokuvan mukaan, porrassyvennyksen rako; Claude 23.12.2026. WORK_TEST/HOST_HOLD.
const R189F_ROOT_RECEIPT = Object.freeze({"6958":20560,"6959":20561,"7652":23099,"7654":23100,"7657":23101,"7658":23102,"8758":22811,"9257":21194,"11604":21092,"12098":22703,"12135":22949,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12419":21320,"12421":20930,"12439":20931,"12695":21826,"14507":21534,"15328":22914,"15822":23116,"15872":23120,"15873":23121,"15874":23122,"15875":23123,"15876":23124,"15877":23125,"15878":23126,"15885":23128,"16066":23495,"16067":23496,"16299":23309,"16300":23310,"16301":23311,"16302":23312,"16303":23313,"16304":23314,"16305":23315,"16306":23316,"16307":23171,"16308":23172,"16309":23173,"16310":23174,"16311":23175,"16411":22967,"16470":23493,"17088":22264,"17118":21829,"17439":20932,"17440":20933,"17441":20934,"17442":20935,"17443":20936,"17444":20937,"17445":20938,"17446":20939,"17447":20940,"17448":20941,"17449":20942,"17450":20943,"17451":20944,"17452":20945,"17453":20946,"17454":20947,"18418":23129,"18419":23130,"18702":21937,"18768":21265,"18781":21444,"18884":21316,"18885":20562,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":23308,"19028":23466,"19045":23063,"19050":23464,"19120":22912,"19121":23114,"19122":23115,"19129":23388,"19172":21193,"19179":23211,"19189":23492,"19208":23494,"19220":23317,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":22739,"19757":22740,"19801":22779,"19804":22782,"19806":22784,"19843":23320,"19853":23321,"19861":23322,"19865":23323,"19869":23324,"19906":23117,"19907":23118,"19908":23119,"19909":23127,"19915":23160,"19921":23166,"19922":23167,"19923":23168,"19924":23169,"19925":23170,"19930":23186,"20072":22444,"20074":22448,"20075":22449,"20077":23097,"20078":23098,"20079":22451,"20080":21979,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":22591,"20165":20970,"20169":22817,"20203":22911,"20206":22694,"20217":23113,"20226":22243,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":22266,"20273":22269,"20337":22373,"20377":22941,"20378":22735,"20413":22388,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":22783,"20460":22786,"20461":22787,"20462":22788,"20463":22790,"20464":22792,"20465":22793,"20469":22798,"20471":23319,"20472":22396,"20473":21903,"20474":22397,"20475":22398,"20477":22950,"20478":22268,"20486":22730,"20488":22734,"20489":22943,"20490":22794,"20491":22795,"20492":22796,"20493":23318});
const r189fRoot = id => (id in R189F_ROOT_RECEIPT ? R189F_ROOT_RECEIPT[id] : id);
export const C80_R189F_WORK_TEST_ID = 'c80-r189f-fd08aa42-katselmus3-sc18929-sc18932-work-test';
const R189F_SERVICE_ONLY_ROOTS = Object.freeze([19191, 20412, 16373, 17365, 17366]);
export const C80_R189F_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: 'fd08aa4275209d790d96a3f2d3b0ae26c70b426eac71e9852679887f249fa6b3',
  glbBytes: 94_685_720,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1534, nodeCount: 23498, meshCount: 9527, materialCount: 1078, accessorCount: 17440, bufferViewCount: 17447,
  defaultScene: 1422,
  envelopeRoot: r189fRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189fRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189fRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189fRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189fRoot).filter(x => !R189F_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189fRoot).filter(x => !R189F_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189fRoot)),
  sw04: r189fRoot(C80_R188R_SOURCE.sw04), sw05: r189fRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189F_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189F_D_NORMAL', sceneIndex: 1530, rootCount: 890, rootFnv32: '5fb35231',
    name: 'Ylisrinne_R189f_KATSELMUS3_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18929' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189F_D_SERVICE', sceneIndex: 1531, rootCount: 905, rootFnv32: 'acd6c9e7',
    name: 'Ylisrinne_R189f_KATSELMUS3_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18930' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189F_2F_NORMAL', sceneIndex: 1532, rootCount: 266, rootFnv32: '1b286e0c',
    name: 'Ylisrinne_R189f_KATSELMUS3_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18931' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189F_2F_SERVICE', sceneIndex: 1533, rootCount: 266, rootFnv32: 'd4624f76',
    name: 'Ylisrinne_R189f_KATSELMUS3_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18932' }),
});

// ZZNOTE: YYNOTE-sisalto + D-TATE-SOVITUS-2612 ja D-PERUSNAKYMA-2612 (1,2,3) + ikkunamoduuli v13 kaikkiin 8 aukkoon (vanhat ikkunaosat pois, seina-aukot karmien mukaan, terassi-ikkunan alla ei syvennysta omistaja 27.12.); vanha scenehistoria tyhjennetty indeksit sailyttaen (omistaja 26.12.), oletusscene 1422; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const R189G_ROOT_RECEIPT = Object.freeze({"5835":23556,"5836":23557,"6517":23562,"6958":20560,"6959":20561,"7594":23728,"8758":23729,"9257":21194,"11339":23592,"11340":23593,"11341":23594,"11342":23595,"11343":23596,"11344":23597,"11345":23598,"11346":23599,"11347":23600,"11348":23601,"11604":21092,"11662":23619,"11677":23626,"11907":23643,"12098":22703,"12135":22949,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":21320,"12421":20930,"12439":20931,"12505":23662,"12695":21826,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"14507":21534,"15307":23735,"15308":23847,"15328":22914,"16066":23495,"16067":23496,"16134":23732,"16299":23309,"16300":23310,"16301":23311,"16302":23312,"16303":23313,"16304":23314,"16305":23315,"16306":23316,"16307":23171,"16308":23172,"16309":23173,"16310":23174,"16311":23175,"16411":22967,"16470":23493,"16535":23642,"17088":22264,"17089":23663,"17118":21829,"17133":23664,"17439":20932,"17440":20933,"17441":20934,"17442":20935,"17443":20936,"17444":20937,"17445":20938,"17446":20939,"17447":20940,"17448":20941,"17449":20942,"17450":20943,"17451":20944,"17452":20945,"17453":20946,"17454":20947,"18141":23591,"18702":23718,"18768":21265,"18781":23846,"18884":21316,"18885":20562,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":23308,"19020":23661,"19028":23466,"19045":23063,"19050":23464,"19120":22912,"19129":23388,"19172":21193,"19179":23211,"19182":23660,"19189":23492,"19191":23685,"19207":23848,"19208":23494,"19220":23849,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":22739,"19757":22740,"19801":22779,"19804":22782,"19806":22784,"19915":23733,"19921":23734,"19930":23736,"20072":22444,"20074":22448,"20075":22449,"20077":23727,"20079":22451,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":22591,"20165":20970,"20169":22817,"20203":22911,"20206":22694,"20217":23731,"20226":22243,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":22266,"20273":22269,"20337":22373,"20377":22941,"20378":22735,"20412":23536,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":22783,"20460":22786,"20461":22787,"20462":22788,"20463":22790,"20464":22792,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":22268,"20486":22730,"20488":23501,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r189gRoot = id => (id in R189G_ROOT_RECEIPT ? R189G_ROOT_RECEIPT[id] : id);
export const C80_R189G_WORK_TEST_ID = 'c80-r189g-d7740128-ikkunat-sc18946-sc18949-work-test';
const R189G_SERVICE_ONLY_ROOTS = Object.freeze([23685, 23536, 16373, 17365, 17366]); // R189f 19191 -> 23685 and 20412 -> 23536 (re-cloned by D-PERUSNAKYMA-2612 and D-TATE-SOVITUS-2612)
// R189g removes the old 1F north window louvre root 20413 (replaced by IKKUNAMODUULI v13), so it is no longer a required root.
const R189G_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R189G_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: 'd774012892c39a5021fd60f3a85cd849159112a0aac6dabf7e444a86198db1b0',
  glbBytes: 81_520_748,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 23850, meshCount: 9647, materialCount: 1078, accessorCount: 17754, bufferViewCount: 17761,
  defaultScene: 1422,
  envelopeRoot: r189gRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189gRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189gRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189gRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189gRoot).filter(x => !R189G_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189gRoot).filter(x => !R189G_SERVICE_ONLY_ROOTS.includes(x) && !R189G_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189gRoot)),
  sw04: r189gRoot(C80_R188R_SOURCE.sw04), sw05: r189gRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189G_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189G_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: '01172ff7',
    name: 'Ylisrinne_R189g_IKKUNAT_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18946' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189G_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: 'f1d8e8ea',
    name: 'Ylisrinne_R189g_IKKUNAT_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18947' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189G_2F_NORMAL', sceneIndex: 1544, rootCount: 233, rootFnv32: 'd979084d',
    name: 'Ylisrinne_R189g_IKKUNAT_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18948' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189G_2F_SERVICE', sceneIndex: 1545, rootCount: 233, rootFnv32: '8e774c13',
    name: 'Ylisrinne_R189g_IKKUNAT_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18949' }),
});

// R189h: R189g-pohja (sama ketju) + ikkunamoduuli v15: ulkopuoli v13 (omistajan ulkomitat 26.12.), sisapuoli omistajan sisamitoin 27.12. (valkoinen sisalista 20 mm 5 mm seinan edessa, syvennys 15 mm 30 mm listan takana, puite 60 mm 15 mm listan takana, lasi 25 mm puitteen takana, saleikon puolella valkoinen luukku 250 mm) isoihin ikkunoihin; verhouksen aukot tasan karmin ulkoreunaan; saunat ja sijainnit kuten R189g; vanha scenehistoria tyhjennetty indeksit sailyttaen; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const R189H_ROOT_RECEIPT = Object.freeze({"5835":23556,"5836":23557,"6517":23562,"6958":20560,"6959":20561,"7594":23729,"8758":23730,"9257":21194,"11339":23592,"11340":23593,"11341":23594,"11342":23595,"11343":23596,"11344":23597,"11345":23598,"11346":23599,"11347":23600,"11348":23601,"11604":21092,"11662":23619,"11677":23626,"11907":23643,"12098":22703,"12135":22949,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":21320,"12421":20930,"12439":20931,"12505":23662,"12695":21826,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"14507":21534,"15307":23742,"15308":23854,"15328":22914,"16066":23495,"16067":23496,"16134":23739,"16299":23309,"16300":23310,"16301":23311,"16302":23312,"16303":23313,"16304":23314,"16305":23315,"16306":23316,"16307":23171,"16308":23172,"16309":23173,"16310":23174,"16311":23175,"16411":22967,"16470":23493,"16535":23642,"17088":22264,"17089":23663,"17118":21829,"17133":23664,"17438":23727,"17439":20932,"17440":20933,"17441":20934,"17442":20935,"17443":20936,"17444":20937,"17445":20938,"17446":20939,"17447":20940,"17448":20941,"17449":20942,"17450":20943,"17451":20944,"17452":20945,"17453":20946,"17454":20947,"18141":23591,"18702":23718,"18768":21265,"18781":23853,"18884":21316,"18885":20562,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":23308,"19020":23661,"19028":23466,"19045":23063,"19050":23464,"19120":22912,"19129":23388,"19172":21193,"19179":23211,"19182":23660,"19189":23492,"19191":23685,"19207":23855,"19208":23494,"19220":23856,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":22739,"19757":22740,"19801":22779,"19804":22782,"19806":22784,"19915":23740,"19921":23741,"19930":23743,"20072":22444,"20074":22448,"20075":22449,"20077":23728,"20079":22451,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":22591,"20165":20970,"20169":23736,"20203":22911,"20206":22694,"20217":23738,"20226":22243,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":22266,"20273":22269,"20337":22373,"20377":22941,"20378":22735,"20412":23536,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":22783,"20460":22786,"20461":22787,"20462":22788,"20463":22790,"20464":22792,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":22268,"20486":22730,"20488":23501,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r189hRoot = id => (id in R189H_ROOT_RECEIPT ? R189H_ROOT_RECEIPT[id] : id);
export const C80_R189H_WORK_TEST_ID = 'c80-r189h-fdbcf55d-ikkunaprofiili-sc18950-sc18953-work-test';
const R189H_SERVICE_ONLY_ROOTS = Object.freeze([23685, 23536, 16373, 17365, 17366]); // R189f 19191 -> 23685 and 20412 -> 23536 (re-cloned by D-PERUSNAKYMA-2612 and D-TATE-SOVITUS-2612)
// ZZNOTE: YYNOTE-pohja (sama ketju) + ikkunamoduuli v14: omistajan profiili 27.12. (ulompi kehys 20 mm 5 mm verhouksen edessa, syvennys 15 mm, sisempi kehys 60 mm, lasi 25 mm sisemman kehyksen takana), S1 karmi 1715, saunat 1115 x 591 sisaaukkojen kohdalla, verhouksen aukot tasan karmin ulkoreunaan; vanha scenehistoria tyhjennetty indeksit sailyttaen; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const R189H_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R189H_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: 'fdbcf55d0c0717205e76c088c293a55e66895dc5bc127e1e224cc5092326caf7',
  glbBytes: 81_438_988,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 23857, meshCount: 9649, materialCount: 1078, accessorCount: 17747, bufferViewCount: 17754,
  defaultScene: 1422,
  envelopeRoot: r189hRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189hRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189hRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189hRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189hRoot).filter(x => !R189H_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189hRoot).filter(x => !R189H_SERVICE_ONLY_ROOTS.includes(x) && !R189H_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189hRoot)),
  sw04: r189hRoot(C80_R188R_SOURCE.sw04), sw05: r189hRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189H_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189H_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: 'cb797b52',
    name: 'Ylisrinne_R189h_IKKUNAPROFIILI_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18950' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189H_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: '86659bd2',
    name: 'Ylisrinne_R189h_IKKUNAPROFIILI_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18951' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189H_2F_NORMAL', sceneIndex: 1544, rootCount: 233, rootFnv32: '8355990d',
    name: 'Ylisrinne_R189h_IKKUNAPROFIILI_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18952' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189H_2F_SERVICE', sceneIndex: 1545, rootCount: 233, rootFnv32: '360fb907',
    name: 'Ylisrinne_R189h_IKKUNAPROFIILI_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18953' }),
});

// ZZNOTE: YYNOTE-pohja (sama ketju) + ikkunamoduuli v16: ruskean karmin otsa 45 mm verhouslaudan takana kaikissa isoissa ikkunoissa ja saunoissa (omistajan terassimitta 26.12.), aukon reunat valkoisella lautapinnalla; 2F ikkunat 45,5 mm itaan (omistaja 27.12.: valkoisesta seinasta keittion ikkunalistaan 62 cm, laatat 60, poyta 59); luukun L-kahva ja kaksi lukkolevya puitteessa (omistajan kuvat 1.11.2026); terassi-ikkunan alle jatkuva verhous; terassi-ikkunan sisalista seinaan (Y 220); keittion paluuseinan laatat 60 cm; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const R189I_ROOT_RECEIPT = Object.freeze({"5835":23556,"5836":23557,"6517":23562,"6958":20560,"6959":20561,"7594":23729,"8758":23730,"9257":21194,"11339":23592,"11340":23593,"11341":23594,"11342":23595,"11343":23596,"11344":23597,"11345":23598,"11346":23599,"11347":23600,"11348":23601,"11604":21092,"11662":23619,"11677":23626,"11907":23643,"12098":22703,"12135":22949,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":21320,"12421":20930,"12439":20931,"12505":23662,"12695":21826,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"14507":21534,"15307":23742,"15308":23854,"15328":22914,"16066":23495,"16067":23496,"16134":23739,"16299":23309,"16300":23310,"16301":23311,"16302":23312,"16303":23313,"16304":23314,"16305":23315,"16306":23316,"16307":23171,"16308":23172,"16309":23173,"16310":23174,"16311":23175,"16411":22967,"16470":23493,"16535":23642,"17088":22264,"17089":23663,"17118":21829,"17133":23664,"17438":23727,"17439":20932,"17440":20933,"17441":20934,"17442":20935,"17443":20936,"17444":20937,"17445":20938,"17446":20939,"17447":20940,"17448":20941,"17449":20942,"17450":20943,"17451":20944,"17452":20945,"17453":20946,"17454":20947,"18141":23591,"18702":23718,"18768":21265,"18781":23853,"18884":21316,"18885":20562,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":23308,"19020":23661,"19028":23466,"19045":23063,"19050":23464,"19120":22912,"19129":23388,"19172":21193,"19179":23211,"19182":23660,"19189":23492,"19191":23685,"19207":23855,"19208":23494,"19220":23856,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":22739,"19757":22740,"19801":22779,"19804":22782,"19806":22784,"19915":23740,"19921":23741,"19930":23743,"20072":22444,"20074":22448,"20075":22449,"20077":23728,"20079":22451,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":22591,"20165":20970,"20169":23736,"20203":22911,"20206":22694,"20217":23738,"20226":22243,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":22266,"20273":22269,"20337":22373,"20377":22941,"20378":22735,"20412":23536,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":22783,"20460":22786,"20461":22787,"20462":22788,"20463":22790,"20464":22792,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":22268,"20486":22730,"20488":23501,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r189iRoot = id => (id in R189I_ROOT_RECEIPT ? R189I_ROOT_RECEIPT[id] : id);
export const C80_R189I_WORK_TEST_ID = 'c80-r189i-b4463760-ikkunasovitus-sc18954-sc18957-work-test';
const R189I_SERVICE_ONLY_ROOTS = Object.freeze([23685, 23536, 16373, 17365, 17366]); // R189f 19191 -> 23685 and 20412 -> 23536 (re-cloned by D-PERUSNAKYMA-2612 and D-TATE-SOVITUS-2612)
// R189i: R189h-pohja (sama ketju) + ikkunamoduuli v14: omistajan profiili 27.12. (ulompi kehys 20 mm 5 mm verhouksen edessa, syvennys 15 mm, sisempi kehys 60 mm, lasi 25 mm sisemman kehyksen takana), S1 karmi 1715, saunat 1115 x 591 sisaaukkojen kohdalla, verhouksen aukot tasan karmin ulkoreunaan; vanha scenehistoria tyhjennetty indeksit sailyttaen; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const R189I_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R189I_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: 'b44637607f2d13346fdad68636dd7b4ea4c1acb18db6fdecf0b40b0a3324ad37',
  glbBytes: 81_476_096,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 23857, meshCount: 9649, materialCount: 1078, accessorCount: 17765, bufferViewCount: 17772,
  defaultScene: 1422,
  envelopeRoot: r189iRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189iRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189iRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189iRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189iRoot).filter(x => !R189I_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189iRoot).filter(x => !R189I_SERVICE_ONLY_ROOTS.includes(x) && !R189I_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189iRoot)),
  sw04: r189iRoot(C80_R188R_SOURCE.sw04), sw05: r189iRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189I_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189I_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: 'cb797b52',
    name: 'Ylisrinne_R189i_IKKUNASOVITUS_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18954' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189I_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: '86659bd2',
    name: 'Ylisrinne_R189i_IKKUNASOVITUS_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18955' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189I_2F_NORMAL', sceneIndex: 1544, rootCount: 233, rootFnv32: '8355990d',
    name: 'Ylisrinne_R189i_IKKUNASOVITUS_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18956' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189I_2F_SERVICE', sceneIndex: 1545, rootCount: 233, rootFnv32: '360fb907',
    name: 'Ylisrinne_R189i_IKKUNASOVITUS_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18957' }),
});

// R189j: R189i-pohja (sama ketju) + ikkunamoduuli v16: ruskean karmin otsa 45 mm verhouslaudan takana kaikissa isoissa ikkunoissa ja saunoissa (omistajan terassimitta 26.12.), aukon reunat valkoisella lautapinnalla; 2F ikkunat 45,5 mm itaan (omistaja 27.12.: valkoisesta seinasta keittion ikkunalistaan 62 cm, laatat 60, poyta 59); luukun L-kahva ja kaksi lukkolevya puitteessa (omistajan kuvat 1.11.2026); terassi-ikkunan alle jatkuva verhous; terassi-ikkunan sisalista seinaan (Y 220); keittion paluuseinan laatat 60 cm; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const R189J_ROOT_RECEIPT = Object.freeze({"5835":23556,"5836":23557,"6517":23562,"6848":23729,"6958":20560,"6959":20561,"7594":23730,"8758":23731,"9257":21194,"11339":23592,"11340":23593,"11341":23594,"11342":23595,"11343":23596,"11344":23597,"11345":23598,"11346":23599,"11347":23600,"11348":23601,"11604":21092,"11662":23619,"11677":23626,"11907":23643,"12098":22703,"12135":22949,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":21320,"12421":20930,"12439":20931,"12505":23662,"12695":21826,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"14507":21534,"15307":23907,"15308":24052,"15328":22914,"16066":23495,"16067":23496,"16134":23904,"16299":23309,"16300":23310,"16301":23311,"16302":23312,"16303":23313,"16304":23314,"16305":23315,"16306":23316,"16307":23171,"16308":23172,"16309":23173,"16310":23174,"16311":23175,"16411":22967,"16470":23493,"16535":23642,"17088":22264,"17089":23663,"17118":21829,"17133":23664,"17134":24056,"17438":23727,"17439":20932,"17440":20933,"17441":20934,"17442":20935,"17443":20936,"17444":20937,"17445":20938,"17446":20939,"17447":20940,"17448":20941,"17449":20942,"17450":20943,"17451":20944,"17452":20945,"17453":20946,"17454":20947,"18141":23937,"18702":23718,"18768":21265,"18781":24047,"18884":21316,"18885":20562,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":23308,"19020":23661,"19028":23466,"19030":24053,"19045":23063,"19050":23464,"19120":22912,"19129":23903,"19172":21193,"19179":23211,"19182":23660,"19189":23492,"19191":23685,"19207":24054,"19208":23494,"19220":24055,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":22739,"19757":22740,"19801":22779,"19804":22782,"19806":22784,"19915":23905,"19921":23906,"19930":23908,"20072":22444,"20074":22448,"20075":22449,"20077":23728,"20079":22451,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":23871,"20165":20970,"20169":23877,"20203":22911,"20206":22694,"20217":23879,"20226":22243,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":22266,"20273":22269,"20337":22373,"20377":22941,"20378":22735,"20412":23536,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":22783,"20460":22786,"20461":22787,"20462":22788,"20463":22790,"20464":22792,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":22268,"20486":22730,"20488":24051,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r189jRoot = id => (id in R189J_ROOT_RECEIPT ? R189J_ROOT_RECEIPT[id] : id);
export const C80_R189J_WORK_TEST_ID = 'c80-r189j-83a620c6-astrakorjaus-sc18958-sc18961-work-test';
const R189J_SERVICE_ONLY_ROOTS = Object.freeze([23685, 23536, 16373, 17365, 17366]); // R189f 19191 -> 23685 and 20412 -> 23536 (re-cloned by D-PERUSNAKYMA-2612 and D-TATE-SOVITUS-2612)
// ZZNOTE: YYNOTE-pohja (sama ketju) + Astra D-Y-2612..2712-E korjaukset: parvekeovi karmi 1055 / vapaa aukko 855 (omistaja 27.12.), seina- ja verhousaukko oven mukaan; KIV-100 kolme etelaista sisakantta putkien kohdalle (X -170); yla-WC:n poistoventtiili kahden kerroksen nakymissa paneelin alle (Z -180) ja O125-liitos; terassilasin lapi kulkeva taytepala pois D:n osalta; sisalistat mitattuihin reunoihin (eteinen X 3905-5625, terassi 635 mm lansiseinasta); saunan ovilehti laatan ylle ja vedin lehteen, PH:n ja WC:n lehdet yläkarmin alle; ILP-kotelo listan ylle; SW03-kehys pois SW05:n kohdalta; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const R189J_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R189J_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '83a620c686ef5049ca23e2b7430f5f281c50a4391ec763ac8c105eef198e47b7',
  glbBytes: 82_286_084,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 24059, meshCount: 9672, materialCount: 1078, accessorCount: 17805, bufferViewCount: 17812,
  defaultScene: 1422,
  envelopeRoot: r189jRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189jRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189jRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189jRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189jRoot).filter(x => !R189J_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189jRoot).filter(x => !R189J_SERVICE_ONLY_ROOTS.includes(x) && !R189J_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189jRoot)),
  sw04: r189jRoot(C80_R188R_SOURCE.sw04), sw05: r189jRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189J_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189J_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: '9129cbf7',
    name: 'Ylisrinne_R189j_ASTRAKORJAUS_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18958' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189J_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: '3cebf36f',
    name: 'Ylisrinne_R189j_ASTRAKORJAUS_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18959' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189J_2F_NORMAL', sceneIndex: 1544, rootCount: 233, rootFnv32: '90d16954',
    name: 'Ylisrinne_R189j_ASTRAKORJAUS_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18960' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189J_2F_SERVICE', sceneIndex: 1545, rootCount: 233, rootFnv32: '4eff8068',
    name: 'Ylisrinne_R189j_ASTRAKORJAUS_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18961' }),
});

// ZZNOTE: YYNOTE-pohja (sama ketju) + Astra D-Y-2712-F/G/H: makuuhuoneiden seinaaukot 2629-3429 ja 3729-4529 (omistajan kuva 22.11., sovitus 800+300+800), lehdet ja helat saranapieliin, alareunat 2766; yla-WC:n peilikaappi (X -67) ja allasryhma (X -69) laattapintaan 6246 (omistajan kuvat 9.-10.11.); saarekkeen normaalinakyman rasia huoltonakyman paikkaan (Y -30,5, Z +95); parvekeoven keskipuitteen ja ylareunan raot suljettu; saunojen sisalistan otsa 5 mm paneelin edessa ja vuoraus paneelipintaan; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const R189K_ROOT_RECEIPT = Object.freeze({"5835":24112,"5836":24113,"6517":24119,"6848":23810,"6958":20560,"6959":20561,"7594":23815,"8758":23816,"9197":24223,"9198":24224,"9257":21194,"11339":23592,"11340":23593,"11341":23594,"11342":24325,"11343":24326,"11344":24327,"11345":24328,"11346":24329,"11347":24330,"11348":23601,"11604":21092,"11662":24335,"11677":23626,"11907":23643,"12098":22703,"12135":22949,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24355,"12421":23809,"12439":20931,"12505":23662,"12695":21826,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"14507":21534,"15307":24114,"15308":24549,"15328":22914,"15555":23790,"16066":23495,"16067":23496,"16134":24092,"16299":23309,"16300":23310,"16301":23311,"16302":23312,"16303":23313,"16304":23314,"16305":23315,"16306":23316,"16307":23171,"16308":23172,"16309":23173,"16310":23174,"16311":23175,"16411":22967,"16470":23493,"16535":24351,"17088":22264,"17089":23663,"17090":24120,"17118":21829,"17133":23664,"17134":24553,"17438":23791,"17439":23811,"17440":20933,"17441":20934,"17442":20935,"17443":23812,"17444":20937,"17445":20938,"17446":20939,"17447":23813,"17448":20941,"17449":20942,"17450":20943,"17451":23814,"17452":20945,"17453":20946,"17454":20947,"18141":24324,"18702":24649,"18768":24295,"18781":24467,"18884":21316,"18885":20562,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":23308,"19020":24544,"19024":24357,"19028":23466,"19030":24550,"19045":23063,"19050":24543,"19120":22912,"19129":24091,"19172":24222,"19179":23211,"19182":23660,"19189":23492,"19191":24617,"19207":24551,"19208":23494,"19220":24552,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":24554,"19757":24555,"19801":22779,"19804":22782,"19806":22784,"19915":24093,"19921":24094,"19930":24121,"20072":23763,"20074":22448,"20075":22449,"20077":23792,"20079":23793,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":23956,"20165":20970,"20169":23962,"20203":24056,"20206":22694,"20217":24058,"20226":24067,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":22266,"20273":22269,"20337":22373,"20377":22941,"20378":22735,"20412":24596,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":22783,"20460":22786,"20461":22787,"20462":24556,"20463":22790,"20464":22792,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":22268,"20486":22730,"20488":24548,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r189kRoot = id => (id in R189K_ROOT_RECEIPT ? R189K_ROOT_RECEIPT[id] : id);
export const C80_R189K_WORK_TEST_ID = 'c80-r189k-132c48b3-astrakorjaus2-sc18962-sc18965-work-test';
const R189K_SERVICE_ONLY_ROOTS = Object.freeze([24617, 24596, 16373, 17365, 17366]); // R189k: network roots re-cloned (23685 -> 24617, 23536 -> 24596); // R189f 19191 -> 23685 and 20412 -> 23536 (re-cloned by D-PERUSNAKYMA-2612 and D-TATE-SOVITUS-2612)
// R189k: R189j-pohja (sama ketju) + Astra D-Y-2612..2712-E korjaukset: parvekeovi karmi 1055 / vapaa aukko 855 (omistaja 27.12.), seina- ja verhousaukko oven mukaan; KIV-100 kolme etelaista sisakantta putkien kohdalle (X -170); yla-WC:n poistoventtiili kahden kerroksen nakymissa paneelin alle (Z -180) ja O125-liitos; terassilasin lapi kulkeva taytepala pois D:n osalta; sisalistat mitattuihin reunoihin (eteinen X 3905-5625, terassi 635 mm lansiseinasta); saunan ovilehti laatan ylle ja vedin lehteen, PH:n ja WC:n lehdet yläkarmin alle; ILP-kotelo listan ylle; SW03-kehys pois SW05:n kohdalta; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const R189K_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R189K_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '132c48b34b43c9b631f1369e5caa970e2455a854254d6e4041b043a344aad715',
  glbBytes: 85_270_792,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 24650, meshCount: 9745, materialCount: 1078, accessorCount: 17940, bufferViewCount: 17947,
  defaultScene: 1422,
  envelopeRoot: r189kRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189kRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189kRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189kRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189kRoot).filter(x => !R189K_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189kRoot).filter(x => !R189K_SERVICE_ONLY_ROOTS.includes(x) && !R189K_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189kRoot)),
  sw04: r189kRoot(C80_R188R_SOURCE.sw04), sw05: r189kRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189K_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189K_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: 'e93516e9',
    name: 'Ylisrinne_R189k_ASTRAKORJAUS2_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18962' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189K_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: '28262295',
    name: 'Ylisrinne_R189k_ASTRAKORJAUS2_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18963' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189K_2F_NORMAL', sceneIndex: 1544, rootCount: 233, rootFnv32: '658eaee5',
    name: 'Ylisrinne_R189k_ASTRAKORJAUS2_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18964' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189K_2F_SERVICE', sceneIndex: 1545, rootCount: 233, rootFnv32: 'dc6d1c1d',
    name: 'Ylisrinne_R189k_ASTRAKORJAUS2_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18965' }),
});

// R189l: R189k-pohja (sama ketju) + Astra D-Y-2712-F/G/H: makuuhuoneiden seinaaukot 2629-3429 ja 3729-4529 (omistajan kuva 22.11., sovitus 800+300+800), lehdet ja helat saranapieliin, alareunat 2766; yla-WC:n peilikaappi (X -67) ja allasryhma (X -69) laattapintaan 6246 (omistajan kuvat 9.-10.11.); saarekkeen normaalinakyman rasia huoltonakyman paikkaan (Y -30,5, Z +95); parvekeoven keskipuitteen ja ylareunan raot suljettu; saunojen sisalistan otsa 5 mm paneelin edessa ja vuoraus paneelipintaan; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const R189L_ROOT_RECEIPT = Object.freeze({"5835":24112,"5836":24113,"6517":24119,"6848":23810,"6958":20560,"6959":20561,"7594":23815,"8758":23816,"9197":24223,"9198":24224,"9257":21194,"11339":23592,"11340":23593,"11341":23594,"11342":24325,"11343":24326,"11344":24327,"11345":24328,"11346":24329,"11347":24330,"11348":23601,"11604":21092,"11662":24335,"11677":23626,"11907":23643,"12098":22703,"12135":22949,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24355,"12421":23809,"12439":20931,"12505":23662,"12695":21826,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"14507":21534,"15307":24114,"15308":24549,"15328":22914,"15555":23790,"16066":23495,"16067":23496,"16134":24092,"16299":23309,"16300":23310,"16301":23311,"16302":23312,"16303":23313,"16304":23314,"16305":23315,"16306":23316,"16307":23171,"16308":23172,"16309":23173,"16310":23174,"16311":23175,"16411":22967,"16470":23493,"16535":24351,"17088":22264,"17089":23663,"17090":24120,"17118":21829,"17133":23664,"17134":24553,"17438":23791,"17439":23811,"17440":20933,"17441":20934,"17442":20935,"17443":23812,"17444":20937,"17445":20938,"17446":20939,"17447":23813,"17448":20941,"17449":20942,"17450":20943,"17451":23814,"17452":20945,"17453":20946,"17454":20947,"18141":24324,"18702":24650,"18768":24295,"18781":24467,"18884":21316,"18885":20562,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":23308,"19020":24544,"19024":24357,"19028":23466,"19030":24550,"19045":23063,"19050":24543,"19120":22912,"19129":24091,"19172":24222,"19179":23211,"19182":23660,"19189":23492,"19191":24618,"19207":24551,"19208":23494,"19220":24552,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":24554,"19757":24555,"19801":22779,"19804":22782,"19806":24556,"19915":24093,"19921":24094,"19930":24121,"20072":23763,"20074":22448,"20075":22449,"20077":23792,"20079":23793,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":23956,"20165":20970,"20169":23962,"20203":24056,"20206":22694,"20217":24058,"20226":24067,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":22266,"20273":22269,"20337":22373,"20377":22941,"20378":22735,"20412":24597,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":22783,"20460":22786,"20461":22787,"20462":24557,"20463":22790,"20464":22792,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":22268,"20486":22730,"20488":24548,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r189lRoot = id => (id in R189L_ROOT_RECEIPT ? R189L_ROOT_RECEIPT[id] : id);
export const C80_R189L_WORK_TEST_ID = 'c80-r189l-0aa7ba31-katselmus-sc18966-sc18969-work-test';
const R189L_SERVICE_ONLY_ROOTS = Object.freeze([24618, 24597, 16373, 17365, 17366]); // R189l: network roots re-cloned (23685 -> 24617, 23536 -> 24596); // R189f 19191 -> 23685 and 20412 -> 23536 (re-cloned by D-PERUSNAKYMA-2612 and D-TATE-SOVITUS-2612)
// ZZNOTE: YYNOTE-pohja (sama ketju) + omistajan katselmus 27.12. 16.47-16.52: keittion paluulaatat seinapintaan, lautojen ylapaat ikkunapeltien alle (S2F, N2F, 1FN), pystylautojen vinous korjattu (N2F saumat, 1FS), 1FS taytteen saumat jatkuvat, varaston paatylauta valkoinen; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const R189L_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R189L_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '0aa7ba313b2725cdb8101cd31abcd8e2365eb2370ea3ba08db77d62474c77a3f',
  glbBytes: 85_289_056,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 24651, meshCount: 9754, materialCount: 1078, accessorCount: 17960, bufferViewCount: 17967,
  defaultScene: 1422,
  envelopeRoot: r189lRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189lRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189lRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189lRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189lRoot).filter(x => !R189L_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189lRoot).filter(x => !R189L_SERVICE_ONLY_ROOTS.includes(x) && !R189L_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189lRoot)),
  sw04: r189lRoot(C80_R188R_SOURCE.sw04), sw05: r189lRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189L_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189L_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: '897c1455',
    name: 'Ylisrinne_R189l_KATSELMUS_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18966' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189L_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: '837adc30',
    name: 'Ylisrinne_R189l_KATSELMUS_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18967' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189L_2F_NORMAL', sceneIndex: 1544, rootCount: 233, rootFnv32: '081d4d5b',
    name: 'Ylisrinne_R189l_KATSELMUS_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18968' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189L_2F_SERVICE', sceneIndex: 1545, rootCount: 233, rootFnv32: '7e25e405',
    name: 'Ylisrinne_R189l_KATSELMUS_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18969' }),
});

// ZZNOTE: YYNOTE-pohja (sama ketju) + omistajan katselmus 27.12. 17.43: ikkunoiden seina-aukon alapinnat peltien alle (8 ikkunaa), varaston poistokanava suoraksi, olematon kytkin pois, keittion laatoitus 45x45 kokonaisuutena, saarekkeen ja jaakaapin ylapuolen kaksoispistorasiat, portaan ylajohde lyhennetty; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const R189M_ROOT_RECEIPT = Object.freeze({"5835":24114,"5836":24115,"6517":24121,"6848":23812,"6958":20560,"6959":20561,"7594":23817,"8758":23818,"9197":24225,"9198":24226,"9257":21194,"9761":24227,"11339":23592,"11340":23593,"11341":23594,"11342":24328,"11343":24329,"11344":24330,"11345":24331,"11346":24332,"11347":24333,"11348":23601,"11604":21092,"11662":24338,"11677":23626,"11907":23643,"12098":22703,"12135":22949,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24359,"12421":23811,"12439":20931,"12505":23662,"12695":21826,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"14507":21534,"15307":24116,"15308":24551,"15328":22914,"15555":23791,"16066":23495,"16067":23496,"16109":24545,"16134":24094,"16299":23309,"16300":23310,"16301":23311,"16302":23312,"16303":23313,"16304":23314,"16305":23315,"16306":23316,"16307":23171,"16308":23172,"16309":23173,"16310":23174,"16311":23175,"16411":22967,"16470":23493,"16535":24354,"17088":22264,"17089":23663,"17090":24122,"17118":21829,"17133":23664,"17134":24555,"17438":23792,"17439":23813,"17440":20933,"17441":20934,"17442":20935,"17443":23814,"17444":20937,"17445":20938,"17446":20939,"17447":23815,"17448":20941,"17449":20942,"17450":20943,"17451":23816,"17452":20945,"17453":20946,"17454":20947,"18141":24327,"18702":24652,"18768":24298,"18781":24471,"18884":21316,"18885":20562,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":23308,"18982":24355,"19020":24546,"19024":24361,"19028":23466,"19030":24552,"19045":23063,"19050":24544,"19120":22912,"19129":24093,"19172":24224,"19179":23211,"19182":23660,"19189":23492,"19191":24620,"19207":24553,"19208":23494,"19220":24554,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":24556,"19757":24557,"19801":22779,"19804":22782,"19806":24558,"19915":24095,"19921":24096,"19930":24123,"20072":23764,"20074":22448,"20075":23793,"20077":23794,"20079":23795,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":23958,"20165":20970,"20169":23964,"20203":24058,"20206":22694,"20217":24060,"20226":24069,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":22266,"20273":22269,"20337":22373,"20377":22941,"20378":22735,"20412":24599,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":22783,"20460":22786,"20461":22787,"20462":24559,"20463":22790,"20464":22792,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":22268,"20486":22730,"20488":24550,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r189mRoot = id => (id in R189M_ROOT_RECEIPT ? R189M_ROOT_RECEIPT[id] : id);
export const C80_R189M_WORK_TEST_ID = 'c80-r189m-fc5ef526-katselmus2-sc18970-sc18973-work-test';
const R189M_SERVICE_ONLY_ROOTS = Object.freeze([24620, 24599, 16373, 17365, 17366]); // R189m: network roots re-cloned (24618 -> 24620, 24597 -> 24599); // R189f 19191 -> 23685 and 20412 -> 23536 (re-cloned by D-PERUSNAKYMA-2612 and D-TATE-SOVITUS-2612)
// R189m: poistettu juuri 20413 periytyy R189l:sta.
const R189M_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R189M_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: 'fc5ef5261cc98f0c7435c67834fec9b01be9791f23bee66c6570fe732164f23a',
  glbBytes: 85_364_884,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 24653, meshCount: 9770, materialCount: 1078, accessorCount: 17999, bufferViewCount: 18006,
  defaultScene: 1422,
  envelopeRoot: r189mRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189mRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189mRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189mRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189mRoot).filter(x => !R189M_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189mRoot).filter(x => !R189M_SERVICE_ONLY_ROOTS.includes(x) && !R189M_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189mRoot)),
  sw04: r189mRoot(C80_R188R_SOURCE.sw04), sw05: r189mRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189M_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189M_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: '7440ff3b',
    name: 'Ylisrinne_R189m_KATSELMUS2_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18970' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189M_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: '68119c8e',
    name: 'Ylisrinne_R189m_KATSELMUS2_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18971' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189M_2F_NORMAL', sceneIndex: 1544, rootCount: 233, rootFnv32: 'b3c1b076',
    name: 'Ylisrinne_R189m_KATSELMUS2_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18972' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189M_2F_SERVICE', sceneIndex: 1545, rootCount: 233, rootFnv32: '8d2a3686',
    name: 'Ylisrinne_R189m_KATSELMUS2_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18973' }),
});

// R189n: R189m-pohja (sama ketju) + omistajan katselmus 27.12. 17.43: ikkunoiden seina-aukon alapinnat peltien alle (8 ikkunaa), varaston poistokanava suoraksi, olematon kytkin pois, keittion laatoitus 45x45 kokonaisuutena, saarekkeen ja jaakaapin ylapuolen kaksoispistorasiat, portaan ylajohde lyhennetty; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const R189N_ROOT_RECEIPT = Object.freeze({"5835":24115,"5836":24116,"6517":24122,"6848":23812,"6958":20560,"6959":20561,"7594":23817,"8758":23818,"9197":24226,"9198":24227,"9257":21194,"9761":24228,"11307":24070,"11339":23592,"11340":23593,"11341":23594,"11342":24357,"11343":24358,"11344":24359,"11345":24360,"11346":24361,"11347":24362,"11348":23601,"11604":21092,"11662":24367,"11677":23626,"11907":23643,"12098":22703,"12135":22949,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24388,"12421":23811,"12439":20931,"12505":23662,"12695":21826,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"14507":21534,"15307":24117,"15308":24584,"15318":24577,"15328":22914,"15555":23791,"16066":23495,"16067":23496,"16109":24578,"16134":24095,"16299":23309,"16300":23310,"16301":23311,"16302":23312,"16303":23313,"16304":23314,"16305":23315,"16306":23316,"16307":23171,"16308":23172,"16309":23173,"16310":23174,"16311":23175,"16411":22967,"16470":23493,"16535":24383,"17088":22264,"17089":23663,"17090":24123,"17118":21829,"17133":23664,"17134":24588,"17438":23792,"17439":23813,"17440":20933,"17441":20934,"17442":20935,"17443":23814,"17444":20937,"17445":20938,"17446":20939,"17447":23815,"17448":20941,"17449":20942,"17450":20943,"17451":23816,"17452":20945,"17453":20946,"17454":20947,"18141":24356,"18702":24800,"18759":24256,"18768":24327,"18781":24503,"18883":24768,"18884":21316,"18885":20562,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":23308,"18982":24384,"19020":24579,"19024":24390,"19028":23466,"19030":24585,"19045":23063,"19050":24576,"19120":22912,"19129":24094,"19172":24225,"19179":23211,"19182":23660,"19189":23492,"19191":24653,"19207":24586,"19208":23494,"19220":24587,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":24589,"19757":24590,"19801":22779,"19804":22782,"19806":24591,"19915":24096,"19921":24097,"19930":24124,"20072":23764,"20074":22448,"20075":23793,"20077":23794,"20079":23795,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":23958,"20165":20970,"20169":23964,"20203":24058,"20206":22694,"20217":24060,"20226":24069,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":24391,"20273":24393,"20337":22373,"20377":22941,"20378":22735,"20412":24632,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":22783,"20460":22786,"20461":22787,"20462":24592,"20463":22790,"20464":22792,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":24392,"20486":22730,"20488":24583,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r189nRoot = id => (id in R189N_ROOT_RECEIPT ? R189N_ROOT_RECEIPT[id] : id);
export const C80_R189N_WORK_TEST_ID = 'c80-r189n-a9a75e6c-astrakorjaus3-sc18974-sc18977-work-test';
const R189N_SERVICE_ONLY_ROOTS = Object.freeze([24653, 24632, 16373, 17365, 17366]); // R189n: network roots re-cloned (24620 -> 24653, 24599 -> 24632)
// ZZNOTE: YYNOTE-pohja (sama ketju) + Astra D-Y-2712-L (RELEASED 19.41): kolme johtoreittia kiertaa porrasaukon, saunan lauteen ja jakkaran jalat pois kaivonkannelta, PH-kytkinryhma +95,5, portaan seinaleikkaus ja alapaa laattaan, korkeiden kaappien takapinnat seinaan, matalien ovien ylareunat, vanha saunan ikkunakarmi pois huoltonakymasta; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const R189N_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R189N_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: 'a9a75e6cb53fe863cbea9e547716dd4eb1c5d3fbb9cb4d32f7d92e807f8a7d54',
  glbBytes: 85_662_148,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 24801, meshCount: 9791, materialCount: 1078, accessorCount: 18039, bufferViewCount: 18046,
  defaultScene: 1422,
  envelopeRoot: r189nRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189nRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189nRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189nRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189nRoot).filter(x => !R189N_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189nRoot).filter(x => !R189N_SERVICE_ONLY_ROOTS.includes(x) && !R189N_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189nRoot)),
  sw04: r189nRoot(C80_R188R_SOURCE.sw04), sw05: r189nRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189N_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189N_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: '2ea84667',
    name: 'Ylisrinne_R189n_ASTRAKORJAUS3_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18974' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189N_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: '230eaa38',
    name: 'Ylisrinne_R189n_ASTRAKORJAUS3_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18975' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189N_2F_NORMAL', sceneIndex: 1544, rootCount: 233, rootFnv32: '8cfdcba8',
    name: 'Ylisrinne_R189n_ASTRAKORJAUS3_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18976' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189N_2F_SERVICE', sceneIndex: 1545, rootCount: 233, rootFnv32: '3e558bca',
    name: 'Ylisrinne_R189n_ASTRAKORJAUS3_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18977' }),
});

// R189o: R189n-pohja (sama ketju) + Astra D-Y-2712-L kohdat 5 ja 8: pesuhuoneen allaskaappi 16 mm rungoksi sisatiloineen ja putkiaukkoineen, saarekkeen tasoon keittotason aukko; Claude 28.12.2026. WORK_TEST/HOST_HOLD.
const R189O_ROOT_RECEIPT = Object.freeze({"5835":24258,"5836":24259,"6517":24265,"6848":23955,"6958":20560,"6959":20561,"7594":23960,"8758":23961,"9197":24369,"9198":24370,"9257":21194,"9761":24371,"11307":24213,"11339":23592,"11340":23593,"11341":23594,"11342":24500,"11343":24501,"11344":24502,"11345":24503,"11346":24504,"11347":24505,"11348":23601,"11604":21092,"11662":24510,"11677":23626,"11907":23643,"12098":22703,"12135":22949,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24531,"12421":23954,"12439":20931,"12505":23662,"12695":21826,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"14507":21534,"15307":24260,"15308":24727,"15318":24720,"15328":22914,"15555":23791,"16066":23495,"16067":23496,"16109":24721,"16134":24238,"16299":23309,"16300":23310,"16301":23311,"16302":23312,"16303":23313,"16304":23314,"16305":23315,"16306":23316,"16307":23171,"16308":23172,"16309":23173,"16310":23174,"16311":23175,"16411":22967,"16470":23493,"16535":24526,"17088":22264,"17089":23663,"17090":24266,"17118":21829,"17133":23664,"17134":24731,"17438":23935,"17439":23956,"17440":20933,"17441":20934,"17442":20935,"17443":23957,"17444":20937,"17445":20938,"17446":20939,"17447":23958,"17448":20941,"17449":20942,"17450":20943,"17451":23959,"17452":20945,"17453":20946,"17454":20947,"18141":24499,"18702":24943,"18759":24399,"18768":24470,"18781":24646,"18870":23934,"18883":24911,"18884":21316,"18885":20562,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":23308,"18982":24527,"19020":24722,"19024":24533,"19028":23466,"19030":24728,"19045":23063,"19050":24719,"19120":22912,"19129":24237,"19172":24368,"19179":23211,"19182":23660,"19189":23492,"19191":24796,"19207":24729,"19208":23494,"19220":24730,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":24732,"19757":24733,"19801":22779,"19804":22782,"19806":24734,"19915":24239,"19921":24240,"19930":24267,"20072":23764,"20074":22448,"20075":23936,"20077":23937,"20079":23938,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":24101,"20165":20970,"20169":24107,"20203":24201,"20206":22694,"20217":24203,"20226":24212,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":24534,"20273":24536,"20337":22373,"20377":22941,"20378":22735,"20412":24775,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":22783,"20460":22786,"20461":22787,"20462":24735,"20463":22790,"20464":22792,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":24535,"20486":22730,"20488":24726,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r189oRoot = id => (id in R189O_ROOT_RECEIPT ? R189O_ROOT_RECEIPT[id] : id);
export const C80_R189O_WORK_TEST_ID = 'c80-r189o-4c52f51b-astrakorjaus4-sc18978-sc18981-work-test';
const R189O_SERVICE_ONLY_ROOTS = Object.freeze([24796, 24775, 16373, 17365, 17366]); // R189o: network roots re-cloned (24653 -> 24796, 24632 -> 24775)
// R189o: R189n-pohja (sama ketju) + Astra D-Y-2712-L (RELEASED 19.41): kolme johtoreittia kiertaa porrasaukon, saunan lauteen ja jakkaran jalat pois kaivonkannelta, PH-kytkinryhma +95,5, portaan seinaleikkaus ja alapaa laattaan, korkeiden kaappien takapinnat seinaan, matalien ovien ylareunat, vanha saunan ikkunakarmi pois huoltonakymasta; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const R189O_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R189O_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '4c52f51bebd2de361375b57a1f24b6a6f7787e3a5d56f604d77bde38106c8daf',
  glbBytes: 86_148_468,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 24944, meshCount: 9793, materialCount: 1078, accessorCount: 18045, bufferViewCount: 18052,
  defaultScene: 1422,
  envelopeRoot: r189oRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189oRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189oRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189oRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189oRoot).filter(x => !R189O_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189oRoot).filter(x => !R189O_SERVICE_ONLY_ROOTS.includes(x) && !R189O_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189oRoot)),
  sw04: r189oRoot(C80_R188R_SOURCE.sw04), sw05: r189oRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189O_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189O_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: '0f160bae',
    name: 'Ylisrinne_R189o_ASTRAKORJAUS4_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18978' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189O_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: '063bf234',
    name: 'Ylisrinne_R189o_ASTRAKORJAUS4_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18979' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189O_2F_NORMAL', sceneIndex: 1544, rootCount: 233, rootFnv32: '9c93798e',
    name: 'Ylisrinne_R189o_ASTRAKORJAUS4_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18980' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189O_2F_SERVICE', sceneIndex: 1545, rootCount: 233, rootFnv32: '4b20c762',
    name: 'Ylisrinne_R189o_ASTRAKORJAUS4_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18981' }),
});

// R189p: R189o-pohja (sama ketju) + Astra D-Y-2812-M1..M3: lieden aukko 490x560 ja kotelotila, Miele-syvennyksen katto, PH-katto seinaan, WC-paneelin kanava-aukko, 8 ikkunan ulkolasin tiiviste; Claude 28.12.2026. WORK_TEST/HOST_HOLD.
const R189P_ROOT_RECEIPT = Object.freeze({"5835":24258,"5836":24259,"6517":24265,"6848":23955,"6958":20560,"6959":20561,"7594":23960,"8758":23961,"9197":24369,"9198":24370,"9257":21194,"9761":24371,"11307":24213,"11339":23592,"11340":23593,"11341":23594,"11342":24502,"11343":24503,"11344":24504,"11345":24505,"11346":24506,"11347":24507,"11348":23601,"11604":21092,"11662":24512,"11677":23626,"11907":23643,"12098":22703,"12135":22949,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24533,"12421":23954,"12439":20931,"12505":23662,"12695":21826,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"14443":24501,"14507":21534,"15307":24260,"15308":24729,"15318":24722,"15328":22914,"15555":23791,"16066":23495,"16067":23496,"16109":24723,"16134":24238,"16299":23309,"16300":23310,"16301":23311,"16302":23312,"16303":23313,"16304":23314,"16305":23315,"16306":23316,"16307":23171,"16308":23172,"16309":23173,"16310":23174,"16311":23175,"16411":22967,"16417":24500,"16470":23493,"16535":24528,"17088":22264,"17089":24731,"17090":24266,"17118":21829,"17133":23664,"17134":24734,"17438":23935,"17439":23956,"17440":20933,"17441":20934,"17442":20935,"17443":23957,"17444":20937,"17445":20938,"17446":20939,"17447":23958,"17448":20941,"17449":20942,"17450":20943,"17451":23959,"17452":20945,"17453":20946,"17454":20947,"18141":24499,"18702":24947,"18759":24399,"18768":24470,"18781":24648,"18870":23934,"18883":24915,"18884":21316,"18885":20562,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":23308,"18982":24529,"19020":24724,"19024":24535,"19028":23466,"19030":24730,"19045":23063,"19050":24721,"19120":22912,"19129":24237,"19172":24368,"19179":23211,"19182":23660,"19189":23492,"19191":24800,"19207":24732,"19208":23494,"19220":24733,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":24735,"19757":24736,"19801":22779,"19804":22782,"19806":24737,"19915":24239,"19921":24240,"19930":24267,"20072":23764,"20074":22448,"20075":23936,"20077":23937,"20079":23938,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":24101,"20165":20970,"20169":24107,"20203":24201,"20206":22694,"20217":24203,"20226":24212,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":24536,"20273":24538,"20337":22373,"20377":22941,"20378":22735,"20412":24779,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":22783,"20460":22786,"20461":22787,"20462":24738,"20463":22790,"20464":22792,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":24537,"20486":22730,"20488":24728,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r189pRoot = id => (id in R189P_ROOT_RECEIPT ? R189P_ROOT_RECEIPT[id] : id);
export const C80_R189P_WORK_TEST_ID = 'c80-r189p-bb9faec8-astrakorjaus5-sc18982-sc18985-work-test';
const R189P_SERVICE_ONLY_ROOTS = Object.freeze([24800, 24779, 16373, 17365, 17366]); // R189p: network roots re-cloned (24653 -> 24800, 24632 -> 24779)
// R189p: R189o-pohja (sama ketju) + Astra D-Y-2812-M1..M3: lieden aukko 490x560 ja kotelotila, Miele-syvennyksen katto, PH-katto seinaan, WC-paneelin kanava-aukko, 8 ikkunan ulkolasin tiiviste; Claude 28.12.2026. WORK_TEST/HOST_HOLD.
const R189P_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R189P_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: 'bb9faec85c667a7ddb358b0f8c2ae26f28a701c3bb47bb91c0d7b2ff29a289c2',
  glbBytes: 86_312_136,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 24948, meshCount: 9798, materialCount: 1078, accessorCount: 18059, bufferViewCount: 18066,
  defaultScene: 1422,
  envelopeRoot: r189pRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189pRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189pRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189pRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189pRoot).filter(x => !R189P_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189pRoot).filter(x => !R189P_SERVICE_ONLY_ROOTS.includes(x) && !R189P_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189pRoot)),
  sw04: r189pRoot(C80_R188R_SOURCE.sw04), sw05: r189pRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189P_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189P_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: '56f1c9c7',
    name: 'Ylisrinne_R189p_ASTRAKORJAUS5_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18982' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189P_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: 'a7a83679',
    name: 'Ylisrinne_R189p_ASTRAKORJAUS5_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18983' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189P_2F_NORMAL', sceneIndex: 1544, rootCount: 233, rootFnv32: 'cea0254a',
    name: 'Ylisrinne_R189p_ASTRAKORJAUS5_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18984' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189P_2F_SERVICE', sceneIndex: 1545, rootCount: 233, rootFnv32: '00be5660',
    name: 'Ylisrinne_R189p_ASTRAKORJAUS5_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18985' }),
});

// R189q: R189p-pohja (sama ketju) + omistajan 7 mittaa 28.12. (Astra D-Y-2812-M4-MITAT), N 05, N1 (parvekeovi yksi lehti), O ja M2-jatko; Claude 29.12.2026. WORK_TEST/HOST_HOLD.
const R189Q_ROOT_RECEIPT = Object.freeze({"5835":24265,"5836":24266,"6517":24272,"6631":23938,"6848":23957,"6958":20560,"6959":20561,"7594":23962,"8758":23963,"9197":24376,"9198":24377,"9257":21194,"9761":24379,"9912":24378,"11307":24215,"11339":24511,"11340":24512,"11341":24513,"11342":24514,"11343":24515,"11344":24516,"11345":24517,"11346":24518,"11347":24519,"11348":23601,"11535":24520,"11536":24521,"11604":21092,"11624":24522,"11662":24527,"11677":23626,"11907":23643,"12098":22703,"12135":24924,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24565,"12421":23955,"12439":20931,"12505":23662,"12695":24918,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"13236":24220,"14438":24510,"14443":24509,"14507":21534,"15307":24267,"15308":24922,"15318":24754,"15328":22914,"15555":23791,"16066":23495,"16067":23496,"16109":24755,"16134":24245,"16299":23309,"16300":23310,"16301":23311,"16302":23312,"16303":23313,"16304":23314,"16305":23315,"16306":23316,"16307":23171,"16308":23172,"16309":23173,"16310":23174,"16311":23175,"16411":22967,"16417":24508,"16470":23493,"16535":24543,"17088":22264,"17089":24925,"17090":24273,"17118":24921,"17133":23664,"17134":24951,"17438":23935,"17439":23958,"17440":20933,"17441":20934,"17442":20935,"17443":23959,"17444":20937,"17445":20938,"17446":20939,"17447":23960,"17448":20941,"17449":20942,"17450":20943,"17451":23961,"17452":20945,"17453":20946,"17454":20947,"18141":24507,"18666":24948,"18702":25168,"18759":24407,"18768":24478,"18781":24680,"18870":23934,"18883":25136,"18884":21316,"18885":20562,"18886":23956,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":24942,"18982":24561,"19020":24756,"19024":24567,"19028":23466,"19030":24923,"19045":23063,"19050":24753,"19120":22912,"19129":24244,"19172":24375,"19179":23211,"19182":24560,"19189":23492,"19191":25021,"19207":24949,"19208":23494,"19220":24950,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":24952,"19757":24953,"19801":22779,"19804":22782,"19806":24955,"19915":24246,"19921":24247,"19930":24274,"20072":23764,"20074":22448,"20075":23936,"20077":23937,"20079":23939,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":24103,"20165":20970,"20169":24109,"20203":24203,"20206":22694,"20217":24205,"20226":24214,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":24568,"20273":24570,"20337":22373,"20377":22941,"20378":22735,"20412":25000,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":24954,"20460":22786,"20461":24956,"20462":24957,"20463":22790,"20464":24958,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":24569,"20486":22730,"20488":24760,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r189qRoot = id => (id in R189Q_ROOT_RECEIPT ? R189Q_ROOT_RECEIPT[id] : id);
export const C80_R189Q_WORK_TEST_ID = 'c80-r189q-9fcee87b-astrakorjaus6-sc18986-sc18989-work-test';
const R189Q_SERVICE_ONLY_ROOTS = Object.freeze([25021, 25000, 16373, 17365, 17366]); // R189q: network roots re-cloned (24653 -> 25021, 24632 -> 25000)
// R189q: R189p-pohja (sama ketju) + omistajan 7 mittaa 28.12. (Astra D-Y-2812-M4-MITAT), N 05, N1 (parvekeovi yksi lehti), O ja M2-jatko; Claude 29.12.2026. WORK_TEST/HOST_HOLD.
const R189Q_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R189Q_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '9fcee87b302461ee9a8569ef2e3779a21104587ccf249dcdfbadc4acf22641ba',
  glbBytes: 84_945_428,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 25169, meshCount: 9848, materialCount: 1078, accessorCount: 18138, bufferViewCount: 18145,
  defaultScene: 1422,
  envelopeRoot: r189qRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189qRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189qRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189qRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189qRoot).filter(x => !R189Q_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189qRoot).filter(x => !R189Q_SERVICE_ONLY_ROOTS.includes(x) && !R189Q_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189qRoot)),
  sw04: r189qRoot(C80_R188R_SOURCE.sw04), sw05: r189qRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189Q_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189Q_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: '65104322',
    name: 'Ylisrinne_R189q_ASTRAKORJAUS6_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18986' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189Q_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: 'bca90fe6',
    name: 'Ylisrinne_R189q_ASTRAKORJAUS6_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18987' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189Q_2F_NORMAL', sceneIndex: 1544, rootCount: 233, rootFnv32: 'f5420708',
    name: 'Ylisrinne_R189q_ASTRAKORJAUS6_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18988' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189Q_2F_SERVICE', sceneIndex: 1545, rootCount: 233, rootFnv32: 'd1d11c9e',
    name: 'Ylisrinne_R189q_ASTRAKORJAUS6_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18989' }),
});

// R189r: R189q-pohja (sama ketju) + Astra D-Y-2912-P 1-6 ja 8 (KIV 002 keittion puolelle, APK 13.2, ryhmat 3/13.1, taso, WC, huullokset, ylasauma); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R189R_ROOT_RECEIPT = Object.freeze({"5835":24265,"5836":24266,"6517":24272,"6631":23938,"6848":23957,"6958":20560,"6959":20561,"7594":23962,"8758":23963,"9197":24376,"9198":24377,"9257":21194,"9761":24379,"9912":24378,"10772":24509,"11307":24215,"11339":24512,"11340":24513,"11341":24514,"11342":24515,"11343":24516,"11344":24517,"11345":24518,"11346":24519,"11347":24520,"11348":23601,"11535":24521,"11536":24522,"11604":21092,"11624":24523,"11662":24528,"11677":23626,"11907":23643,"12098":22703,"12135":24926,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24566,"12421":23955,"12439":20931,"12505":24758,"12695":24920,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"13236":24220,"14438":24511,"14443":24510,"14507":21534,"15307":24267,"15308":24924,"15318":24755,"15328":22914,"15555":23791,"16066":23495,"16067":23496,"16109":24756,"16134":24245,"16299":23309,"16300":23310,"16301":23311,"16302":23312,"16303":23313,"16304":23314,"16305":23315,"16306":23316,"16307":23171,"16308":23172,"16309":23173,"16310":23174,"16311":23175,"16411":22967,"16417":24508,"16470":23493,"16535":24544,"17088":22264,"17089":24927,"17090":24273,"17118":24923,"17133":23664,"17134":24953,"17438":23935,"17439":23958,"17440":20933,"17441":20934,"17442":20935,"17443":23959,"17444":20937,"17445":20938,"17446":20939,"17447":23960,"17448":20941,"17449":20942,"17450":20943,"17451":23961,"17452":20945,"17453":20946,"17454":20947,"18141":24507,"18666":24950,"18702":25171,"18759":24407,"18768":24478,"18781":24681,"18870":23934,"18883":25139,"18884":21316,"18885":20562,"18886":23956,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":24944,"18982":24562,"19020":24757,"19024":24568,"19028":23466,"19030":24925,"19045":23063,"19050":24754,"19120":22912,"19129":24244,"19172":24375,"19179":23211,"19182":24561,"19189":23492,"19191":25024,"19207":24951,"19208":23494,"19220":24952,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":24954,"19757":24955,"19801":22779,"19804":22782,"19806":24957,"19915":24246,"19921":24247,"19930":24274,"20072":23764,"20074":22448,"20075":23936,"20077":23937,"20079":23939,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":24103,"20165":20970,"20169":24109,"20203":24203,"20206":22694,"20217":24205,"20226":24214,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":24569,"20273":24571,"20337":22373,"20377":22941,"20378":22735,"20412":25003,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":24956,"20460":22786,"20461":24958,"20462":24959,"20463":22790,"20464":24960,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":24570,"20486":22730,"20488":24762,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r189rRoot = id => (id in R189R_ROOT_RECEIPT ? R189R_ROOT_RECEIPT[id] : id);
export const C80_R189R_WORK_TEST_ID = 'c80-r189r-3114e733-astrakorjaus7-sc18990-sc18993-work-test';
const R189R_SERVICE_ONLY_ROOTS = Object.freeze([25024, 25003, 16373, 17365, 17366]); // R189r: network roots re-cloned (24653 -> 25024, 24632 -> 25003)
// R189r: R189q-pohja (sama ketju) + Astra D-Y-2912-P 1-6 ja 8 (KIV 002 keittion puolelle, APK 13.2, ryhmat 3/13.1, taso, WC, huullokset, ylasauma); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R189R_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R189R_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '3114e7337dfd4f3fecd1675bc6e4ea6cc473217281320f4ddf75e149a7d43798',
  glbBytes: 85_858_944,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 25172, meshCount: 9867, materialCount: 1078, accessorCount: 18164, bufferViewCount: 18171,
  defaultScene: 1422,
  envelopeRoot: r189rRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189rRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189rRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189rRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189rRoot).filter(x => !R189R_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189rRoot).filter(x => !R189R_SERVICE_ONLY_ROOTS.includes(x) && !R189R_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189rRoot)),
  sw04: r189rRoot(C80_R188R_SOURCE.sw04), sw05: r189rRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189R_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189R_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: '3728dd3d',
    name: 'Ylisrinne_R189r_ASTRAKORJAUS7_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18990' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189R_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: '27b51662',
    name: 'Ylisrinne_R189r_ASTRAKORJAUS7_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18991' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189R_2F_NORMAL', sceneIndex: 1544, rootCount: 233, rootFnv32: '2c51ddb7',
    name: 'Ylisrinne_R189r_ASTRAKORJAUS7_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18992' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189R_2F_SERVICE', sceneIndex: 1545, rootCount: 233, rootFnv32: '129e1f21',
    name: 'Ylisrinne_R189r_ASTRAKORJAUS7_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18993' }),
});

// R189s: R189r-pohja (sama ketju) + Astra D-Y-3012-SOKKO (K17 kasijohde 135, parvekekaide +180); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R189S_ROOT_RECEIPT = Object.freeze({"5835":24265,"5836":24266,"6517":24277,"6631":23938,"6848":23957,"6958":20560,"6959":20561,"7594":23962,"8758":23963,"9197":24382,"9198":24383,"9257":21194,"9761":24385,"9912":24384,"10772":24515,"11307":24215,"11339":24518,"11340":24519,"11341":24520,"11342":24521,"11343":24522,"11344":24523,"11345":24524,"11346":24525,"11347":24526,"11348":23601,"11535":24527,"11536":24528,"11604":21092,"11624":24529,"11662":24534,"11677":23626,"11907":23643,"12098":22703,"12135":24932,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24572,"12421":23955,"12439":20931,"12505":24764,"12695":24926,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"13236":24220,"14438":24517,"14443":24516,"14507":21534,"15307":24267,"15308":24930,"15318":24761,"15328":22914,"15555":23791,"16066":23495,"16067":23496,"16109":24762,"16134":24245,"16299":24957,"16300":24958,"16301":24959,"16302":24960,"16303":24961,"16304":24962,"16305":24963,"16306":24964,"16307":24268,"16308":24269,"16309":24270,"16310":24271,"16311":24272,"16312":24278,"16315":24967,"16411":22967,"16417":24514,"16470":23493,"16535":24550,"17088":22264,"17089":24933,"17090":24279,"17118":24929,"17133":23664,"17134":24968,"17438":23935,"17439":23958,"17440":20933,"17441":20934,"17442":20935,"17443":23959,"17444":20937,"17445":20938,"17446":20939,"17447":23960,"17448":20941,"17449":20942,"17450":20943,"17451":23961,"17452":20945,"17453":20946,"17454":20947,"18141":24513,"18666":24956,"18702":25186,"18759":24413,"18768":24484,"18781":24687,"18870":23934,"18883":25154,"18884":21316,"18885":20562,"18886":23956,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":24950,"18982":24568,"19020":24763,"19024":24574,"19028":23466,"19030":24931,"19045":23063,"19050":24760,"19120":22912,"19129":24244,"19172":24381,"19179":23211,"19182":24567,"19189":23492,"19191":25039,"19207":24965,"19208":23494,"19220":24966,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":24969,"19757":24970,"19801":22779,"19804":22782,"19806":24972,"19915":24246,"19921":24247,"19930":24280,"20072":23764,"20074":22448,"20075":23936,"20077":23937,"20079":23939,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":24103,"20165":20970,"20169":24109,"20203":24203,"20206":22694,"20217":24205,"20226":24214,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":24575,"20273":24577,"20337":22373,"20377":22941,"20378":22735,"20412":25018,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":24971,"20460":22786,"20461":24973,"20462":24974,"20463":22790,"20464":24975,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":24576,"20486":22730,"20488":24768,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r189sRoot = id => (id in R189S_ROOT_RECEIPT ? R189S_ROOT_RECEIPT[id] : id);
export const C80_R189S_WORK_TEST_ID = 'c80-r189s-0710dc4e-astrakorjaus8-sc18994-sc18997-work-test';
const R189S_SERVICE_ONLY_ROOTS = Object.freeze([25039, 25018, 16373, 17365, 17366]); // R189s: network roots re-cloned (24653 -> 25039, 24632 -> 25018)
// R189s: R189r-pohja (sama ketju) + Astra D-Y-3012-SOKKO (K17 kasijohde 135, parvekekaide +180); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R189S_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R189S_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '0710dc4edc7e35f7f98ec6b23e70d590aa748fe6d89422cd5c74008b9f7ef6b9',
  glbBytes: 85_896_092,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 25187, meshCount: 9882, materialCount: 1078, accessorCount: 18183, bufferViewCount: 18190,
  defaultScene: 1422,
  envelopeRoot: r189sRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189sRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189sRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189sRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189sRoot).filter(x => !R189S_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189sRoot).filter(x => !R189S_SERVICE_ONLY_ROOTS.includes(x) && !R189S_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189sRoot)),
  sw04: r189sRoot(C80_R188R_SOURCE.sw04), sw05: r189sRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189S_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189S_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: 'ed064d43',
    name: 'Ylisrinne_R189s_ASTRAKORJAUS8_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18994' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189S_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: 'd7844390',
    name: 'Ylisrinne_R189s_ASTRAKORJAUS8_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18995' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189S_2F_NORMAL', sceneIndex: 1544, rootCount: 233, rootFnv32: '5a9aaca5',
    name: 'Ylisrinne_R189s_ASTRAKORJAUS8_2F_NORMAL_WORK_TEST_HOST_HOLD__scene18996' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189S_2F_SERVICE', sceneIndex: 1545, rootCount: 233, rootFnv32: 'f34c6b55',
    name: 'Ylisrinne_R189s_ASTRAKORJAUS8_2F_SERVICE_WORK_TEST_HOST_HOLD__scene18997' }),
});

// R189t: R189s-pohja (sama ketju) + Astra D-Y-3012-Q3 korjaukset 1-7 ja RS-KUVA-1 (kaiteen kisko ja tolpat 2F-nakymiin); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R189T_ROOT_RECEIPT = Object.freeze({"5835":24265,"5836":24266,"6517":24277,"6631":23938,"6848":23957,"6958":20560,"6959":20561,"7594":23962,"8758":23963,"9197":24382,"9198":24383,"9257":21194,"9761":24385,"9912":24384,"10772":24515,"11307":24215,"11339":24518,"11340":24519,"11341":24520,"11342":24521,"11343":24522,"11344":24523,"11345":24524,"11346":24525,"11347":24526,"11348":23601,"11535":24527,"11536":24528,"11604":21092,"11624":24529,"11662":24534,"11677":23626,"11907":23643,"12098":22703,"12135":24932,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24572,"12421":23955,"12439":20931,"12505":24764,"12695":24926,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"13236":24220,"14438":24517,"14443":24516,"14507":21534,"15307":24267,"15308":24930,"15318":24761,"15328":22914,"15555":23791,"16066":23495,"16067":23496,"16109":24762,"16134":24245,"16299":24957,"16300":24958,"16301":24959,"16302":24960,"16303":24961,"16304":24962,"16305":24963,"16306":24964,"16307":24268,"16308":24269,"16309":24270,"16310":24271,"16311":24272,"16312":24278,"16315":24967,"16411":22967,"16417":24514,"16470":23493,"16535":24550,"17088":22264,"17089":24933,"17090":24279,"17118":24929,"17133":23664,"17134":24968,"17438":23935,"17439":23958,"17440":20933,"17441":20934,"17442":20935,"17443":23959,"17444":20937,"17445":20938,"17446":20939,"17447":23960,"17448":20941,"17449":20942,"17450":20943,"17451":23961,"17452":20945,"17453":20946,"17454":20947,"18141":24513,"18666":24956,"18702":25186,"18759":24413,"18768":24484,"18781":24687,"18870":23934,"18883":25154,"18884":21316,"18885":20562,"18886":23956,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":24950,"18982":24568,"19020":24763,"19024":24574,"19028":23466,"19030":24931,"19045":23063,"19050":24760,"19120":22912,"19129":24244,"19172":24381,"19179":23211,"19182":24567,"19189":23492,"19191":25039,"19207":24965,"19208":23494,"19220":24966,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":24969,"19757":24970,"19801":22779,"19804":22782,"19806":24972,"19915":24246,"19921":24247,"19930":24280,"20072":23764,"20074":22448,"20075":23936,"20077":23937,"20079":23939,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":24103,"20165":20970,"20169":24109,"20203":24203,"20206":22694,"20217":24205,"20226":24214,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":24575,"20273":24577,"20337":22373,"20377":22941,"20378":22735,"20412":25018,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":24971,"20460":22786,"20461":24973,"20462":24974,"20463":22790,"20464":24975,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":24576,"20486":22730,"20488":24768,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r189tRoot = id => (id in R189T_ROOT_RECEIPT ? R189T_ROOT_RECEIPT[id] : id);
export const C80_R189T_WORK_TEST_ID = 'c80-r189t-75d4e073-astrakorjaus9-sc18998-sc19001-work-test';
const R189T_SERVICE_ONLY_ROOTS = Object.freeze([25039, 25018, 16373, 17365, 17366]); // R189t: same network roots as R189s
// R189t: R189s-pohja (sama ketju) + Astra D-Y-3012-Q3 korjaukset 1-7 ja RS-KUVA-1 (kaiteen kisko ja tolpat 2F-nakymiin); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R189T_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R189T_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '75d4e073ec3f3bf3a2c8b4935fdb18efc8dae35b9764f390196ffbfbd6f541a2',
  glbBytes: 85_252_952,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 25187, meshCount: 9882, materialCount: 1078, accessorCount: 18183, bufferViewCount: 18190,
  defaultScene: 1422,
  envelopeRoot: r189tRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189tRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189tRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189tRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189tRoot).filter(x => !R189T_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189tRoot).filter(x => !R189T_SERVICE_ONLY_ROOTS.includes(x) && !R189T_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189tRoot)),
  sw04: r189tRoot(C80_R188R_SOURCE.sw04), sw05: r189tRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189T_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189T_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: 'ed064d43',
    name: 'Ylisrinne_R189t_ASTRAKORJAUS9_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene18998' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189T_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: 'd7844390',
    name: 'Ylisrinne_R189t_ASTRAKORJAUS9_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene18999' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189T_2F_NORMAL', sceneIndex: 1544, rootCount: 234, rootFnv32: 'c3b0ec86',
    name: 'Ylisrinne_R189t_ASTRAKORJAUS9_2F_NORMAL_WORK_TEST_HOST_HOLD__scene19000' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189T_2F_SERVICE', sceneIndex: 1545, rootCount: 234, rootFnv32: 'd2b50896',
    name: 'Ylisrinne_R189t_ASTRAKORJAUS9_2F_SERVICE_WORK_TEST_HOST_HOLD__scene19001' }),
});

// R189u: R189t-pohja (sama ketju) + C/B/A-parvekkeet ja hatatikkaat D:n kaidenoston mukaan (omistajan D-referenssisaanto); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R189U_ROOT_RECEIPT = Object.freeze({"5835":24265,"5836":24266,"6517":24277,"6631":23938,"6848":23957,"6958":20560,"6959":20561,"7594":23962,"8758":23963,"9197":24382,"9198":24383,"9257":21194,"9761":24385,"9912":24384,"10772":24515,"11307":24215,"11339":24518,"11340":24519,"11341":24520,"11342":24521,"11343":24522,"11344":24523,"11345":24524,"11346":24525,"11347":24526,"11348":23601,"11535":24527,"11536":24528,"11604":21092,"11624":24529,"11662":24534,"11677":23626,"11907":23643,"12098":22703,"12135":24932,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24572,"12421":23955,"12439":20931,"12505":24764,"12695":24926,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"13236":24220,"14438":24517,"14443":24516,"14507":21534,"15307":24267,"15308":24930,"15318":24761,"15328":22914,"15555":23791,"16066":23495,"16067":23496,"16109":24762,"16134":24245,"16299":24957,"16300":24958,"16301":24959,"16302":24960,"16303":24961,"16304":24962,"16305":24963,"16306":24964,"16307":24268,"16308":24269,"16309":24270,"16310":24271,"16311":24272,"16312":24278,"16315":25010,"16317":24971,"16318":24972,"16319":24973,"16320":24974,"16321":24975,"16322":24976,"16323":24977,"16324":24978,"16325":24965,"16326":24966,"16327":24967,"16328":24968,"16329":24969,"16330":24970,"16332":24985,"16333":24986,"16334":24987,"16335":24988,"16336":24989,"16337":24990,"16338":24991,"16339":24992,"16340":24979,"16341":24980,"16342":24981,"16343":24982,"16344":24983,"16345":24984,"16347":24999,"16348":25000,"16349":25001,"16350":25002,"16351":25003,"16352":25004,"16353":25005,"16354":25006,"16355":24993,"16356":24994,"16357":24995,"16358":24996,"16359":24997,"16360":24998,"16363":25011,"16368":25008,"16369":25012,"16411":22967,"16417":24514,"16470":23493,"16535":24550,"17088":22264,"17089":24933,"17090":24279,"17118":24929,"17133":23664,"17134":25013,"17438":23935,"17439":23958,"17440":20933,"17441":20934,"17442":20935,"17443":23959,"17444":20937,"17445":20938,"17446":20939,"17447":23960,"17448":20941,"17449":20942,"17450":20943,"17451":23961,"17452":20945,"17453":20946,"17454":20947,"18141":24513,"18666":24956,"18702":25231,"18759":24413,"18768":24484,"18781":24687,"18870":23934,"18883":25199,"18884":21316,"18885":20562,"18886":23956,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":24950,"18982":24568,"19020":24763,"19024":24574,"19028":23466,"19030":24931,"19045":23063,"19050":24760,"19120":22912,"19129":24244,"19172":24381,"19179":23211,"19182":24567,"19189":23492,"19191":25084,"19207":25007,"19208":23494,"19220":25009,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":25014,"19757":25015,"19801":22779,"19804":22782,"19806":25017,"19915":24246,"19921":24247,"19930":24280,"20072":23764,"20074":22448,"20075":23936,"20077":23937,"20079":23939,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":24103,"20165":20970,"20169":24109,"20203":24203,"20206":22694,"20217":24205,"20226":24214,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":24575,"20273":24577,"20337":22373,"20377":22941,"20378":22735,"20412":25063,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":25016,"20460":22786,"20461":25018,"20462":25019,"20463":22790,"20464":25020,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":24576,"20486":22730,"20488":24768,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r189uRoot = id => (id in R189U_ROOT_RECEIPT ? R189U_ROOT_RECEIPT[id] : id);
export const C80_R189U_WORK_TEST_ID = 'c80-r189u-a1a39f8a-astrakorjaus10-sc19002-sc19005-work-test';
const R189U_SERVICE_ONLY_ROOTS = Object.freeze([25084, 25063, 16373, 17365, 17366]); // R189u: network roots re-cloned (25039 -> 25084, 25018 -> 25063)
// R189u: R189t-pohja (sama ketju) + C/B/A-parvekkeet ja hatatikkaat D:n kaidenoston mukaan (omistajan D-referenssisaanto); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R189U_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R189U_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: 'a1a39f8a4c2c9938966c270ea13b9effc486e96588542c8909ec7f5e60f2103e',
  glbBytes: 85_379_928,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 25232, meshCount: 9927, materialCount: 1078, accessorCount: 18236, bufferViewCount: 18243,
  defaultScene: 1422,
  envelopeRoot: r189uRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189uRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189uRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189uRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189uRoot).filter(x => !R189U_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189uRoot).filter(x => !R189U_SERVICE_ONLY_ROOTS.includes(x) && !R189U_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189uRoot)),
  sw04: r189uRoot(C80_R188R_SOURCE.sw04), sw05: r189uRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189U_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189U_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: '22a5b02c',
    name: 'Ylisrinne_R189u_ASTRAKORJAUS10_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene19002' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189U_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: '07445bb1',
    name: 'Ylisrinne_R189u_ASTRAKORJAUS10_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene19003' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189U_2F_NORMAL', sceneIndex: 1544, rootCount: 234, rootFnv32: 'ee01fa4d',
    name: 'Ylisrinne_R189u_ASTRAKORJAUS10_2F_NORMAL_WORK_TEST_HOST_HOLD__scene19004' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189U_2F_SERVICE', sceneIndex: 1545, rootCount: 234, rootFnv32: '9907ef17',
    name: 'Ylisrinne_R189u_ASTRAKORJAUS10_2F_SERVICE_WORK_TEST_HOST_HOLD__scene19005' }),
});

// R189v: R189u-pohja (sama ketju) + Astra D-Y-3012-NAKYMAT 1-6 (huoltonakyma normaalin mukaan, V75-paa); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R189V_ROOT_RECEIPT = Object.freeze({"5835":24265,"5836":24266,"6517":24277,"6631":23938,"6848":23957,"6958":20560,"6959":20561,"7594":23962,"8758":23963,"9197":24382,"9198":24383,"9257":21194,"9761":24385,"9912":24384,"10772":24515,"11307":24215,"11339":24518,"11340":24519,"11341":24520,"11342":24521,"11343":24522,"11344":24523,"11345":24524,"11346":24525,"11347":24526,"11348":23601,"11535":24527,"11536":24528,"11604":21092,"11624":24529,"11662":24534,"11677":23626,"11907":23643,"12098":22703,"12135":24932,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24572,"12421":23955,"12439":20931,"12505":24764,"12695":24926,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"13236":24220,"14438":24517,"14443":24516,"14507":21534,"15307":24267,"15308":24930,"15318":24761,"15328":22914,"15555":23791,"16066":23495,"16067":23496,"16109":24762,"16134":24245,"16299":24957,"16300":24958,"16301":24959,"16302":24960,"16303":24961,"16304":24962,"16305":24963,"16306":24964,"16307":24268,"16308":24269,"16309":24270,"16310":24271,"16311":24272,"16312":24278,"16315":25010,"16317":24971,"16318":24972,"16319":24973,"16320":24974,"16321":24975,"16322":24976,"16323":24977,"16324":24978,"16325":24965,"16326":24966,"16327":24967,"16328":24968,"16329":24969,"16330":24970,"16332":24985,"16333":24986,"16334":24987,"16335":24988,"16336":24989,"16337":24990,"16338":24991,"16339":24992,"16340":24979,"16341":24980,"16342":24981,"16343":24982,"16344":24983,"16345":24984,"16347":24999,"16348":25000,"16349":25001,"16350":25002,"16351":25003,"16352":25004,"16353":25005,"16354":25006,"16355":24993,"16356":24994,"16357":24995,"16358":24996,"16359":24997,"16360":24998,"16363":25011,"16368":25008,"16369":25012,"16411":22967,"16417":24514,"16470":23493,"16535":24550,"17088":22264,"17089":24933,"17090":24279,"17118":24929,"17133":23664,"17134":25013,"17438":23935,"17439":23958,"17440":20933,"17441":20934,"17442":20935,"17443":23959,"17444":20937,"17445":20938,"17446":20939,"17447":23960,"17448":20941,"17449":20942,"17450":20943,"17451":23961,"17452":20945,"17453":20946,"17454":20947,"18141":24513,"18666":24956,"18702":25225,"18759":24413,"18768":24484,"18781":24687,"18870":23934,"18883":25193,"18884":21316,"18885":20562,"18886":23956,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":24950,"18982":24568,"19020":24763,"19024":24574,"19028":23466,"19030":24931,"19045":23063,"19050":24760,"19120":22912,"19129":24244,"19172":24381,"19179":23211,"19182":24567,"19189":23492,"19191":25084,"19207":25007,"19208":23494,"19220":25009,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":25014,"19757":25015,"19801":22779,"19804":22782,"19806":25017,"19915":24246,"19921":24247,"19930":24280,"20072":23764,"20074":22448,"20075":23936,"20077":23937,"20079":23939,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":24103,"20165":20970,"20169":24109,"20203":24203,"20206":22694,"20217":24205,"20226":24214,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":24575,"20273":24577,"20337":22373,"20377":22941,"20378":22735,"20412":25063,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":25016,"20460":22786,"20461":25018,"20462":25019,"20463":22790,"20464":25020,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":24576,"20486":22730,"20488":24768,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r189vRoot = id => (id in R189V_ROOT_RECEIPT ? R189V_ROOT_RECEIPT[id] : id);
export const C80_R189V_WORK_TEST_ID = 'c80-r189v-b3f9607c-astrakorjaus11-sc19006-sc19009-work-test';
const R189V_SERVICE_ONLY_ROOTS = Object.freeze([25084, 25063, 16373, 17365, 17366]); // R189v: network roots re-cloned (25039 -> 25084, 25018 -> 25063)
// R189v: R189u-pohja (sama ketju) + Astra D-Y-3012-NAKYMAT 1-6 (huoltonakyma normaalin mukaan, V75-paa); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R189V_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R189V_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: 'b3f9607cc40fe7c7fa4ba35df32bcca5a7a957865db2133647e323172443c9a2',
  glbBytes: 85_390_856,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 25226, meshCount: 9942, materialCount: 1078, accessorCount: 18252, bufferViewCount: 18259,
  defaultScene: 1422,
  envelopeRoot: r189vRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189vRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189vRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189vRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189vRoot).filter(x => !R189V_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189vRoot).filter(x => !R189V_SERVICE_ONLY_ROOTS.includes(x) && !R189V_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189vRoot)),
  sw04: r189vRoot(C80_R188R_SOURCE.sw04), sw05: r189vRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189V_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189V_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: '22a5b02c',
    name: 'Ylisrinne_R189v_ASTRAKORJAUS11_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene19006' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189V_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: 'becc71d7',
    name: 'Ylisrinne_R189v_ASTRAKORJAUS11_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene19007' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189V_2F_NORMAL', sceneIndex: 1544, rootCount: 234, rootFnv32: '40494b6b',
    name: 'Ylisrinne_R189v_ASTRAKORJAUS11_2F_NORMAL_WORK_TEST_HOST_HOLD__scene19008' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189V_2F_SERVICE', sceneIndex: 1545, rootCount: 234, rootFnv32: 'b9b64a61',
    name: 'Ylisrinne_R189v_ASTRAKORJAUS11_2F_SERVICE_WORK_TEST_HOST_HOLD__scene19009' }),
});

// R189w: R189v-pohja (sama ketju) + Astra D-Y-3012-LIIKE (D/C-ulkolaudoitus 3708, tikkaiden puolajako 280, kiinnikeparit); solmut >= 25008 +1 (laudoitus COW); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R189W_ROOT_RECEIPT = Object.freeze({"5835":24265,"5836":24266,"6517":24277,"6631":23938,"6848":23957,"6958":20560,"6959":20561,"7594":23962,"8758":23963,"9197":24382,"9198":24383,"9257":21194,"9761":24385,"9912":24384,"10772":24515,"11307":24215,"11339":24518,"11340":24519,"11341":24520,"11342":24521,"11343":24522,"11344":24523,"11345":24524,"11346":24525,"11347":24526,"11348":23601,"11535":24527,"11536":24528,"11604":21092,"11624":24529,"11662":24534,"11677":23626,"11907":23643,"12098":22703,"12135":24932,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24572,"12421":23955,"12439":20931,"12505":24764,"12695":24926,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"13236":24220,"14438":24517,"14443":24516,"14507":21534,"15307":24267,"15308":24930,"15318":24761,"15328":22914,"15555":23791,"16066":23495,"16067":23496,"16109":24762,"16134":24245,"16299":24957,"16300":24958,"16301":24959,"16302":24960,"16303":24961,"16304":24962,"16305":24963,"16306":24964,"16307":24268,"16308":24269,"16309":24270,"16310":24271,"16311":24272,"16312":24278,"16315":25011,"16317":24971,"16318":24972,"16319":24973,"16320":24974,"16321":24975,"16322":24976,"16323":24977,"16324":24978,"16325":24965,"16326":24966,"16327":24967,"16328":24968,"16329":24969,"16330":24970,"16332":24985,"16333":24986,"16334":24987,"16335":24988,"16336":24989,"16337":24990,"16338":24991,"16339":24992,"16340":24979,"16341":24980,"16342":24981,"16343":24982,"16344":24983,"16345":24984,"16347":24999,"16348":25000,"16349":25001,"16350":25002,"16351":25003,"16352":25004,"16353":25005,"16354":25006,"16355":24993,"16356":24994,"16357":24995,"16358":24996,"16359":24997,"16360":24998,"16363":25012,"16368":25009,"16369":25013,"16411":22967,"16417":24514,"16470":23493,"16535":24550,"17088":22264,"17089":24933,"17090":24279,"17118":24929,"17133":23664,"17134":25014,"17438":23935,"17439":23958,"17440":20933,"17441":20934,"17442":20935,"17443":23959,"17444":20937,"17445":20938,"17446":20939,"17447":23960,"17448":20941,"17449":20942,"17450":20943,"17451":23961,"17452":20945,"17453":20946,"17454":20947,"18141":24513,"18666":24956,"18702":25226,"18759":24413,"18768":24484,"18781":24687,"18870":23934,"18883":25194,"18884":21316,"18885":20562,"18886":23956,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":24950,"18982":24568,"19020":24763,"19024":24574,"19028":23466,"19030":24931,"19045":23063,"19050":24760,"19120":22912,"19129":24244,"19172":24381,"19179":23211,"19182":24567,"19189":23492,"19191":25085,"19207":25007,"19208":23494,"19209":25008,"19220":25010,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":25015,"19757":25016,"19801":22779,"19804":22782,"19806":25018,"19915":24246,"19921":24247,"19930":24280,"20072":23764,"20074":22448,"20075":23936,"20077":23937,"20079":23939,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":24103,"20165":20970,"20169":24109,"20203":24203,"20206":22694,"20217":24205,"20226":24214,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":24575,"20273":24577,"20337":22373,"20377":22941,"20378":22735,"20412":25064,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":25017,"20460":22786,"20461":25019,"20462":25020,"20463":22790,"20464":25021,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":24576,"20486":22730,"20488":24768,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r189wRoot = id => (id in R189W_ROOT_RECEIPT ? R189W_ROOT_RECEIPT[id] : id);
export const C80_R189W_WORK_TEST_ID = 'c80-r189w-ede97b3c-astrakorjaus12-sc19010-sc19013-work-test';
const R189W_SERVICE_ONLY_ROOTS = Object.freeze([25085, 25064, 16373, 17365, 17366]); // R189w: network roots re-cloned (25040 -> 25085, 25019 -> 25064)
// R189w: R189v-pohja (sama ketju) + Astra D-Y-3012-LIIKE (D/C-ulkolaudoitus 3708, tikkaiden puolajako 280, kiinnikeparit); solmut >= 25008 +1 (laudoitus COW); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R189W_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R189W_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: 'ede97b3c9bfbc33e971898e818c983a4186ce92d9928089c2f152c5fda28d24c',
  glbBytes: 85_393_356,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 25227, meshCount: 9943, materialCount: 1078, accessorCount: 18256, bufferViewCount: 18263,
  defaultScene: 1422,
  envelopeRoot: r189wRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189wRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189wRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189wRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189wRoot).filter(x => !R189W_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189wRoot).filter(x => !R189W_SERVICE_ONLY_ROOTS.includes(x) && !R189W_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189wRoot)),
  sw04: r189wRoot(C80_R188R_SOURCE.sw04), sw05: r189wRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189W_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189W_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: 'bbbb4598',
    name: 'Ylisrinne_R189w_ASTRAKORJAUS12_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene19010' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189W_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: '4eb002c9',
    name: 'Ylisrinne_R189w_ASTRAKORJAUS12_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene19011' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189W_2F_NORMAL', sceneIndex: 1544, rootCount: 234, rootFnv32: '2fde818c',
    name: 'Ylisrinne_R189w_ASTRAKORJAUS12_2F_NORMAL_WORK_TEST_HOST_HOLD__scene19012' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189W_2F_SERVICE', sceneIndex: 1545, rootCount: 234, rootFnv32: '0bb19138',
    name: 'Ylisrinne_R189w_ASTRAKORJAUS12_2F_SERVICE_WORK_TEST_HOST_HOLD__scene19013' }),
});

// R189x: R189w-pohja (sama ketju, samat solmut) + Astra D-Y-3012-W (D/C-tikkaat ja koukut X 6175/6625 Y -1800 R185); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R189X_ROOT_RECEIPT = Object.freeze({"5835":24265,"5836":24266,"6517":24277,"6631":23938,"6848":23957,"6958":20560,"6959":20561,"7594":23962,"8758":23963,"9197":24382,"9198":24383,"9257":21194,"9761":24385,"9912":24384,"10772":24515,"11307":24215,"11339":24518,"11340":24519,"11341":24520,"11342":24521,"11343":24522,"11344":24523,"11345":24524,"11346":24525,"11347":24526,"11348":23601,"11535":24527,"11536":24528,"11604":21092,"11624":24529,"11662":24534,"11677":23626,"11907":23643,"12098":22703,"12135":24932,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24572,"12421":23955,"12439":20931,"12505":24764,"12695":24926,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"13236":24220,"14438":24517,"14443":24516,"14507":21534,"15307":24267,"15308":24930,"15318":24761,"15328":22914,"15555":23791,"16066":23495,"16067":23496,"16109":24762,"16134":24245,"16299":24957,"16300":24958,"16301":24959,"16302":24960,"16303":24961,"16304":24962,"16305":24963,"16306":24964,"16307":24268,"16308":24269,"16309":24270,"16310":24271,"16311":24272,"16312":24278,"16315":25011,"16317":24971,"16318":24972,"16319":24973,"16320":24974,"16321":24975,"16322":24976,"16323":24977,"16324":24978,"16325":24965,"16326":24966,"16327":24967,"16328":24968,"16329":24969,"16330":24970,"16332":24985,"16333":24986,"16334":24987,"16335":24988,"16336":24989,"16337":24990,"16338":24991,"16339":24992,"16340":24979,"16341":24980,"16342":24981,"16343":24982,"16344":24983,"16345":24984,"16347":24999,"16348":25000,"16349":25001,"16350":25002,"16351":25003,"16352":25004,"16353":25005,"16354":25006,"16355":24993,"16356":24994,"16357":24995,"16358":24996,"16359":24997,"16360":24998,"16363":25012,"16368":25009,"16369":25013,"16411":22967,"16417":24514,"16470":23493,"16535":24550,"17088":22264,"17089":24933,"17090":24279,"17118":24929,"17133":23664,"17134":25014,"17438":23935,"17439":23958,"17440":20933,"17441":20934,"17442":20935,"17443":23959,"17444":20937,"17445":20938,"17446":20939,"17447":23960,"17448":20941,"17449":20942,"17450":20943,"17451":23961,"17452":20945,"17453":20946,"17454":20947,"18141":24513,"18666":24956,"18702":25226,"18759":24413,"18768":24484,"18781":24687,"18870":23934,"18883":25194,"18884":21316,"18885":20562,"18886":23956,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":24950,"18982":24568,"19020":24763,"19024":24574,"19028":23466,"19030":24931,"19045":23063,"19050":24760,"19120":22912,"19129":24244,"19172":24381,"19179":23211,"19182":24567,"19189":23492,"19191":25085,"19207":25007,"19208":23494,"19209":25008,"19220":25010,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":25015,"19757":25016,"19801":22779,"19804":22782,"19806":25018,"19915":24246,"19921":24247,"19930":24280,"20072":23764,"20074":22448,"20075":23936,"20077":23937,"20079":23939,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":24103,"20165":20970,"20169":24109,"20203":24203,"20206":22694,"20217":24205,"20226":24214,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":24575,"20273":24577,"20337":22373,"20377":22941,"20378":22735,"20412":25064,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":25017,"20460":22786,"20461":25019,"20462":25020,"20463":22790,"20464":25021,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":24576,"20486":22730,"20488":24768,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r189xRoot = id => (id in R189X_ROOT_RECEIPT ? R189X_ROOT_RECEIPT[id] : id);
export const C80_R189X_WORK_TEST_ID = 'c80-r189x-6f21732a-astrakorjaus13-sc19014-sc19017-work-test';
const R189X_SERVICE_ONLY_ROOTS = Object.freeze([25085, 25064, 16373, 17365, 17366]); // R189x: network roots re-cloned (25040 -> 25085, 25019 -> 25064)
// R189x: R189w-pohja (sama ketju, samat solmut) + Astra D-Y-3012-W (D/C-tikkaat ja koukut X 6175/6625 Y -1800 R185); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R189X_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R189X_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '6f21732a8da5ce5501f69d2c2977c2fba6725dfaa2043f4eef6270efe350f262',
  glbBytes: 85_398_244,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 25227, meshCount: 9943, materialCount: 1078, accessorCount: 18256, bufferViewCount: 18263,
  defaultScene: 1422,
  envelopeRoot: r189xRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189xRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189xRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189xRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189xRoot).filter(x => !R189X_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189xRoot).filter(x => !R189X_SERVICE_ONLY_ROOTS.includes(x) && !R189X_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189xRoot)),
  sw04: r189xRoot(C80_R188R_SOURCE.sw04), sw05: r189xRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189X_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189X_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: 'bbbb4598',
    name: 'Ylisrinne_R189x_ASTRAKORJAUS13_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene19014' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189X_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: '4eb002c9',
    name: 'Ylisrinne_R189x_ASTRAKORJAUS13_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene19015' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189X_2F_NORMAL', sceneIndex: 1544, rootCount: 234, rootFnv32: '2fde818c',
    name: 'Ylisrinne_R189x_ASTRAKORJAUS13_2F_NORMAL_WORK_TEST_HOST_HOLD__scene19016' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189X_2F_SERVICE', sceneIndex: 1545, rootCount: 234, rootFnv32: '0bb19138',
    name: 'Ylisrinne_R189x_ASTRAKORJAUS13_2F_SERVICE_WORK_TEST_HOST_HOLD__scene19017' }),
});

// R189y: R189x-pohja (sama ketju, samat solmut) + B/A D-referenssin mukaan (omistajan saanto 25.10.: laudoitus 2708, tikkaat/koukut D/C X +12720 Z -1000); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R189Y_ROOT_RECEIPT = Object.freeze({"5835":24265,"5836":24266,"6517":24277,"6631":23938,"6848":23957,"6958":20560,"6959":20561,"7594":23962,"8758":23963,"9197":24382,"9198":24383,"9257":21194,"9761":24385,"9912":24384,"10772":24515,"11307":24215,"11339":24518,"11340":24519,"11341":24520,"11342":24521,"11343":24522,"11344":24523,"11345":24524,"11346":24525,"11347":24526,"11348":23601,"11535":24527,"11536":24528,"11604":21092,"11624":24529,"11662":24534,"11677":23626,"11907":23643,"12098":22703,"12135":24932,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24572,"12421":23955,"12439":20931,"12505":24764,"12695":24926,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"13236":24220,"14438":24517,"14443":24516,"14507":21534,"15307":24267,"15308":24930,"15318":24761,"15328":22914,"15555":23791,"16066":23495,"16067":23496,"16109":24762,"16134":24245,"16299":24957,"16300":24958,"16301":24959,"16302":24960,"16303":24961,"16304":24962,"16305":24963,"16306":24964,"16307":24268,"16308":24269,"16309":24270,"16310":24271,"16311":24272,"16312":24278,"16315":25011,"16317":24971,"16318":24972,"16319":24973,"16320":24974,"16321":24975,"16322":24976,"16323":24977,"16324":24978,"16325":24965,"16326":24966,"16327":24967,"16328":24968,"16329":24969,"16330":24970,"16332":24985,"16333":24986,"16334":24987,"16335":24988,"16336":24989,"16337":24990,"16338":24991,"16339":24992,"16340":24979,"16341":24980,"16342":24981,"16343":24982,"16344":24983,"16345":24984,"16347":24999,"16348":25000,"16349":25001,"16350":25002,"16351":25003,"16352":25004,"16353":25005,"16354":25006,"16355":24993,"16356":24994,"16357":24995,"16358":24996,"16359":24997,"16360":24998,"16363":25012,"16368":25009,"16369":25013,"16411":22967,"16417":24514,"16470":23493,"16535":24550,"17088":22264,"17089":24933,"17090":24279,"17118":24929,"17133":23664,"17134":25014,"17438":23935,"17439":23958,"17440":20933,"17441":20934,"17442":20935,"17443":23959,"17444":20937,"17445":20938,"17446":20939,"17447":23960,"17448":20941,"17449":20942,"17450":20943,"17451":23961,"17452":20945,"17453":20946,"17454":20947,"18141":24513,"18666":24956,"18702":25226,"18759":24413,"18768":24484,"18781":24687,"18870":23934,"18883":25194,"18884":21316,"18885":20562,"18886":23956,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":24950,"18982":24568,"19020":24763,"19024":24574,"19028":23466,"19030":24931,"19045":23063,"19050":24760,"19120":22912,"19129":24244,"19172":24381,"19179":23211,"19182":24567,"19189":23492,"19191":25085,"19207":25007,"19208":23494,"19209":25008,"19220":25010,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":25015,"19757":25016,"19801":22779,"19804":22782,"19806":25018,"19915":24246,"19921":24247,"19930":24280,"20072":23764,"20074":22448,"20075":23936,"20077":23937,"20079":23939,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":24103,"20165":20970,"20169":24109,"20203":24203,"20206":22694,"20217":24205,"20226":24214,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":24575,"20273":24577,"20337":22373,"20377":22941,"20378":22735,"20412":25064,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":25017,"20460":22786,"20461":25019,"20462":25020,"20463":22790,"20464":25021,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":24576,"20486":22730,"20488":24768,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r189yRoot = id => (id in R189Y_ROOT_RECEIPT ? R189Y_ROOT_RECEIPT[id] : id);
export const C80_R189Y_WORK_TEST_ID = 'c80-r189y-efa17a35-astrakorjaus14-sc19018-sc19021-work-test';
const R189Y_SERVICE_ONLY_ROOTS = Object.freeze([25085, 25064, 16373, 17365, 17366]); // R189y: network roots re-cloned (25040 -> 25085, 25019 -> 25064)
// R189y: R189x-pohja (sama ketju, samat solmut) + B/A D-referenssin mukaan (omistajan saanto 25.10.: laudoitus 2708, tikkaat/koukut D/C X +12720 Z -1000); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R189Y_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R189Y_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: 'efa17a3587c4d09e28c3acfbaf16ea2cd426b7aecc22e9adcf97fac52417357a',
  glbBytes: 85_404_232,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 25227, meshCount: 9943, materialCount: 1078, accessorCount: 18256, bufferViewCount: 18263,
  defaultScene: 1422,
  envelopeRoot: r189yRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189yRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189yRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189yRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189yRoot).filter(x => !R189Y_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189yRoot).filter(x => !R189Y_SERVICE_ONLY_ROOTS.includes(x) && !R189Y_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189yRoot)),
  sw04: r189yRoot(C80_R188R_SOURCE.sw04), sw05: r189yRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189Y_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189Y_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: 'bbbb4598',
    name: 'Ylisrinne_R189y_ASTRAKORJAUS14_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene19018' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189Y_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: '4eb002c9',
    name: 'Ylisrinne_R189y_ASTRAKORJAUS14_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene19019' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189Y_2F_NORMAL', sceneIndex: 1544, rootCount: 234, rootFnv32: '2fde818c',
    name: 'Ylisrinne_R189y_ASTRAKORJAUS14_2F_NORMAL_WORK_TEST_HOST_HOLD__scene19020' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189Y_2F_SERVICE', sceneIndex: 1545, rootCount: 234, rootFnv32: '0bb19138',
    name: 'Ylisrinne_R189y_ASTRAKORJAUS14_2F_SERVICE_WORK_TEST_HOST_HOLD__scene19021' }),
});

// R189z: R189y-pohja (samat solmut, BOTH-nakymissa 6 LATE-juurta uusiin kopioihin) + Astra D-Y-3012-ETELA/TERASSI; Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R189Z_ROOT_RECEIPT = Object.freeze({"5835":24265,"5836":24266,"6517":24277,"6631":23938,"6848":23957,"6958":20560,"6959":20561,"7594":23962,"8758":23963,"9197":24382,"9198":24383,"9257":21194,"9761":24385,"9912":24384,"10772":24515,"11307":24215,"11339":24518,"11340":24519,"11341":24520,"11342":24521,"11343":24522,"11344":24523,"11345":24524,"11346":24525,"11347":24526,"11348":23601,"11535":24527,"11536":24528,"11604":21092,"11624":24529,"11662":24534,"11677":23626,"11907":23643,"12098":22703,"12135":24932,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24572,"12421":23955,"12439":20931,"12505":24764,"12695":24926,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"13236":24220,"14438":24517,"14443":24516,"14507":21534,"15114":25755,"15133":25771,"15149":25781,"15307":24267,"15308":24930,"15318":24761,"15328":22914,"15555":23791,"16066":23495,"16067":23496,"16109":24762,"16134":24245,"16299":24957,"16300":24958,"16301":24959,"16302":24960,"16303":24961,"16304":24962,"16305":24963,"16306":24964,"16307":24268,"16308":24269,"16309":24270,"16310":24271,"16311":24272,"16312":24278,"16315":25011,"16317":24971,"16318":24972,"16319":24973,"16320":24974,"16321":24975,"16322":24976,"16323":24977,"16324":24978,"16325":24965,"16326":24966,"16327":24967,"16328":24968,"16329":24969,"16330":24970,"16332":24985,"16333":24986,"16334":24987,"16335":24988,"16336":24989,"16337":24990,"16338":24991,"16339":24992,"16340":24979,"16341":24980,"16342":24981,"16343":24982,"16344":24983,"16345":24984,"16347":24999,"16348":25000,"16349":25001,"16350":25002,"16351":25003,"16352":25004,"16353":25005,"16354":25006,"16355":24993,"16356":24994,"16357":24995,"16358":24996,"16359":24997,"16360":24998,"16363":25012,"16368":25009,"16369":25013,"16411":22967,"16417":24514,"16470":23493,"16535":24550,"17088":22264,"17089":24933,"17090":24279,"17118":24929,"17133":23664,"17134":25014,"17438":23935,"17439":23958,"17440":20933,"17441":20934,"17442":20935,"17443":23959,"17444":20937,"17445":20938,"17446":20939,"17447":23960,"17448":20941,"17449":20942,"17450":20943,"17451":23961,"17452":20945,"17453":20946,"17454":20947,"18141":24513,"18539":25402,"18601":25578,"18663":25754,"18666":24956,"18702":25226,"18759":24413,"18768":24484,"18781":24687,"18870":23934,"18883":25194,"18884":21316,"18885":20562,"18886":23956,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":24950,"18982":24568,"19020":24763,"19024":24574,"19028":23466,"19030":24931,"19045":23063,"19050":24760,"19120":22912,"19129":24244,"19172":24381,"19179":23211,"19182":24567,"19189":23492,"19191":25085,"19207":25007,"19208":23494,"19209":25008,"19220":25010,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":25015,"19757":25016,"19801":22779,"19804":22782,"19806":25018,"19915":24246,"19921":24247,"19930":24280,"20072":23764,"20074":22448,"20075":23936,"20077":23937,"20079":23939,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":24103,"20165":20970,"20169":24109,"20203":24203,"20206":22694,"20217":24205,"20226":24214,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":24575,"20273":24577,"20337":22373,"20377":22941,"20378":22735,"20412":25064,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":25017,"20460":22786,"20461":25019,"20462":25020,"20463":22790,"20464":25021,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":24576,"20486":22730,"20488":24768,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r189zRoot = id => (id in R189Z_ROOT_RECEIPT ? R189Z_ROOT_RECEIPT[id] : id);
export const C80_R189Z_WORK_TEST_ID = 'c80-r189z-cb23eec5-astrakorjaus15-sc19022-sc19025-work-test';
const R189Z_SERVICE_ONLY_ROOTS = Object.freeze([25085, 25064, 16373, 17365, 17366]); // R189z: network roots re-cloned (25040 -> 25085, 25019 -> 25064)
// R189z: R189y-pohja (samat solmut, BOTH-nakymissa 6 LATE-juurta uusiin kopioihin) + Astra D-Y-3012-ETELA/TERASSI; Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R189Z_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R189Z_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: 'cb23eec5ea9a1d9cb7aec7ca14e39c44a50e5a765b5092e698e97020aae6029d',
  glbBytes: 86_261_656,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 25782, meshCount: 9989, materialCount: 1078, accessorCount: 18312, bufferViewCount: 18319,
  defaultScene: 1422,
  envelopeRoot: r189zRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r189zRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r189zRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r189zRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r189zRoot).filter(x => !R189Z_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r189zRoot).filter(x => !R189Z_SERVICE_ONLY_ROOTS.includes(x) && !R189Z_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r189zRoot)),
  sw04: r189zRoot(C80_R188R_SOURCE.sw04), sw05: r189zRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R189Z_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R189Z_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: 'f89558f4',
    name: 'Ylisrinne_R189z_ASTRAKORJAUS15_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene19022' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R189Z_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: '621b9ee1',
    name: 'Ylisrinne_R189z_ASTRAKORJAUS15_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene19023' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R189Z_2F_NORMAL', sceneIndex: 1544, rootCount: 234, rootFnv32: '2fde818c',
    name: 'Ylisrinne_R189z_ASTRAKORJAUS15_2F_NORMAL_WORK_TEST_HOST_HOLD__scene19024' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R189Z_2F_SERVICE', sceneIndex: 1545, rootCount: 234, rootFnv32: '0bb19138',
    name: 'Ylisrinne_R189z_ASTRAKORJAUS15_2F_SERVICE_WORK_TEST_HOST_HOLD__scene19025' }),
});

// R190a: R189z-pohja (samat solmut, 12 uutta solmua loppuun LATE-tasolla) + Astra D-Y-3012-KUVAT16 2/3; Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R190A_ROOT_RECEIPT = Object.freeze({"5835":24265,"5836":24266,"6517":24277,"6631":23938,"6848":23957,"6958":20560,"6959":20561,"7594":23962,"8758":23963,"9197":24382,"9198":24383,"9257":21194,"9761":24385,"9912":24384,"10772":24515,"11307":24215,"11339":24518,"11340":24519,"11341":24520,"11342":24521,"11343":24522,"11344":24523,"11345":24524,"11346":24525,"11347":24526,"11348":23601,"11535":24527,"11536":24528,"11604":21092,"11624":24529,"11662":24534,"11677":23626,"11907":23643,"12098":25789,"12134":25793,"12135":24932,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24572,"12421":23955,"12439":20931,"12505":24764,"12695":24926,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"13236":24220,"14438":24517,"14443":24516,"14507":21534,"15114":25755,"15133":25771,"15149":25781,"15307":24267,"15308":24930,"15318":24761,"15328":22914,"15555":23791,"16066":23495,"16067":23496,"16109":24762,"16134":24245,"16299":24957,"16300":24958,"16301":24959,"16302":24960,"16303":24961,"16304":24962,"16305":24963,"16306":24964,"16307":24268,"16308":24269,"16309":24270,"16310":24271,"16311":24272,"16312":24278,"16315":25011,"16317":24971,"16318":24972,"16319":24973,"16320":24974,"16321":24975,"16322":24976,"16323":24977,"16324":24978,"16325":24965,"16326":24966,"16327":24967,"16328":24968,"16329":24969,"16330":24970,"16332":24985,"16333":24986,"16334":24987,"16335":24988,"16336":24989,"16337":24990,"16338":24991,"16339":24992,"16340":24979,"16341":24980,"16342":24981,"16343":24982,"16344":24983,"16345":24984,"16347":24999,"16348":25000,"16349":25001,"16350":25002,"16351":25003,"16352":25004,"16353":25005,"16354":25006,"16355":24993,"16356":24994,"16357":24995,"16358":24996,"16359":24997,"16360":24998,"16363":25012,"16368":25009,"16369":25013,"16411":22967,"16417":24514,"16470":23493,"16535":24550,"17088":22264,"17089":24933,"17090":24279,"17118":24929,"17133":23664,"17134":25014,"17438":23935,"17439":23958,"17440":20933,"17441":20934,"17442":20935,"17443":23959,"17444":20937,"17445":20938,"17446":20939,"17447":23960,"17448":20941,"17449":20942,"17450":20943,"17451":23961,"17452":20945,"17453":20946,"17454":20947,"18141":24513,"18539":25402,"18601":25578,"18663":25754,"18666":24956,"18702":25226,"18759":24413,"18768":24484,"18781":24687,"18870":23934,"18883":25194,"18884":21316,"18885":20562,"18886":23956,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":24950,"18982":24568,"19020":24763,"19024":24574,"19028":23466,"19030":24931,"19045":23063,"19050":24760,"19120":22912,"19129":24244,"19172":24381,"19179":23211,"19182":24567,"19189":23492,"19191":25085,"19207":25007,"19208":23494,"19209":25008,"19220":25010,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":25015,"19757":25016,"19801":22779,"19804":22782,"19806":25018,"19915":24246,"19921":24247,"19930":24280,"20072":23764,"20074":22448,"20075":23936,"20077":23937,"20079":23939,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":24103,"20165":20970,"20169":24109,"20203":24203,"20206":22694,"20217":24205,"20226":24214,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":24575,"20273":24577,"20337":22373,"20377":22941,"20378":22735,"20412":25064,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":25017,"20460":22786,"20461":25019,"20462":25020,"20463":22790,"20464":25021,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":24576,"20486":22730,"20488":24768,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r190aRoot = id => (id in R190A_ROOT_RECEIPT ? R190A_ROOT_RECEIPT[id] : id);
export const C80_R190A_WORK_TEST_ID = 'c80-r190a-ab9c722a-astrakorjaus16-sc19026-sc19029-work-test';
const R190A_SERVICE_ONLY_ROOTS = Object.freeze([25085, 25064, 16373, 17365, 17366]); // R190a: network roots re-cloned (25040 -> 25085, 25019 -> 25064)
// R190a: R189z-pohja (samat solmut, 12 uutta solmua loppuun LATE-tasolla) + Astra D-Y-3012-KUVAT16 2/3; Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R190A_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R190A_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: 'ab9c722adb02e8a482662c0e7aeeb98057a98e8b1c7ff55e9551beb9beeff121',
  glbBytes: 86_317_220,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 25794, meshCount: 10004, materialCount: 1078, accessorCount: 18336, bufferViewCount: 18343,
  defaultScene: 1422,
  envelopeRoot: r190aRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r190aRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r190aRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r190aRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r190aRoot).filter(x => !R190A_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r190aRoot).filter(x => !R190A_SERVICE_ONLY_ROOTS.includes(x) && !R190A_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r190aRoot)),
  sw04: r190aRoot(C80_R188R_SOURCE.sw04), sw05: r190aRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R190A_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R190A_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: '72a95365',
    name: 'Ylisrinne_R190a_ASTRAKORJAUS16_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene19026' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R190A_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: 'dda69564',
    name: 'Ylisrinne_R190a_ASTRAKORJAUS16_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene19027' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R190A_2F_NORMAL', sceneIndex: 1544, rootCount: 234, rootFnv32: '2fde818c',
    name: 'Ylisrinne_R190a_ASTRAKORJAUS16_2F_NORMAL_WORK_TEST_HOST_HOLD__scene19028' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R190A_2F_SERVICE', sceneIndex: 1545, rootCount: 234, rootFnv32: '0bb19138',
    name: 'Ylisrinne_R190a_ASTRAKORJAUS16_2F_SERVICE_WORK_TEST_HOST_HOLD__scene19029' }),
});

// R190b: R190a-pohja (samat solmut, 74 uutta solmua loppuun LATE-tasolla 3) + Astra D-Y-3012-KUVAT16 3/3 ja R190A-korjaukset; Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R190B_ROOT_RECEIPT = Object.freeze({"5835":24265,"5836":24266,"6517":24277,"6631":23938,"6848":23957,"6958":20560,"6959":20561,"7594":23962,"8758":23963,"9197":24382,"9198":24383,"9257":21194,"9761":24385,"9912":24384,"10772":24515,"11307":24215,"11339":24518,"11340":24519,"11341":24520,"11342":24521,"11343":24522,"11344":24523,"11345":24524,"11346":24525,"11347":24526,"11348":23601,"11535":24527,"11536":24528,"11604":21092,"11624":24529,"11662":24534,"11677":23626,"11907":23643,"12098":25789,"12134":25793,"12135":24932,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24572,"12421":23955,"12439":20931,"12505":24764,"12695":24926,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"13236":24220,"14438":24517,"14443":24516,"14507":21534,"15114":25755,"15133":25771,"15149":25781,"15163":25863,"15307":24267,"15308":24930,"15318":24761,"15328":22914,"15555":23791,"15701":25867,"16066":23495,"16067":23496,"16109":24762,"16134":24245,"16296":25814,"16297":25835,"16298":25856,"16299":24957,"16300":24958,"16301":24959,"16302":24960,"16303":24961,"16304":24962,"16305":24963,"16306":24964,"16307":24268,"16308":24269,"16309":24270,"16310":24271,"16311":24272,"16312":24278,"16315":25011,"16317":24971,"16318":24972,"16319":24973,"16320":24974,"16321":24975,"16322":24976,"16323":24977,"16324":24978,"16325":24965,"16326":24966,"16327":24967,"16328":24968,"16329":24969,"16330":24970,"16332":24985,"16333":24986,"16334":24987,"16335":24988,"16336":24989,"16337":24990,"16338":24991,"16339":24992,"16340":24979,"16341":24980,"16342":24981,"16343":24982,"16344":24983,"16345":24984,"16347":24999,"16348":25000,"16349":25001,"16350":25002,"16351":25003,"16352":25004,"16353":25005,"16354":25006,"16355":24993,"16356":24994,"16357":24995,"16358":24996,"16359":24997,"16360":24998,"16363":25012,"16368":25009,"16369":25013,"16411":22967,"16417":24514,"16470":23493,"16535":24550,"17088":22264,"17089":24933,"17090":24279,"17118":24929,"17133":23664,"17134":25014,"17438":23935,"17439":23958,"17440":20933,"17441":20934,"17442":20935,"17443":23959,"17444":20937,"17445":20938,"17446":20939,"17447":23960,"17448":20941,"17449":20942,"17450":20943,"17451":23961,"17452":20945,"17453":20946,"17454":20947,"18141":24513,"18539":25402,"18601":25578,"18663":25754,"18666":24956,"18702":25226,"18759":24413,"18768":24484,"18781":24687,"18870":23934,"18883":25194,"18884":21316,"18885":20562,"18886":23956,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":24950,"18982":24568,"19020":24763,"19024":24574,"19028":23466,"19030":24931,"19045":23063,"19050":24760,"19120":22912,"19129":24244,"19172":24381,"19179":23211,"19182":24567,"19189":23492,"19191":25085,"19207":25007,"19208":23494,"19209":25008,"19220":25010,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":25015,"19757":25016,"19801":22779,"19804":22782,"19806":25018,"19915":24246,"19921":24247,"19930":24280,"20072":23764,"20074":22448,"20075":23936,"20077":23937,"20079":23939,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":24103,"20165":20970,"20169":24109,"20203":24203,"20206":22694,"20217":24205,"20226":24214,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":24575,"20273":24577,"20337":22373,"20377":22941,"20378":22735,"20412":25064,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":25017,"20460":22786,"20461":25019,"20462":25020,"20463":22790,"20464":25021,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":24576,"20486":22730,"20488":24768,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r190bRoot = id => (id in R190B_ROOT_RECEIPT ? R190B_ROOT_RECEIPT[id] : id);
export const C80_R190B_WORK_TEST_ID = 'c80-r190b-e2ef075b-astrakorjaus17-sc19030-sc19033-work-test';
const R190B_SERVICE_ONLY_ROOTS = Object.freeze([25085, 25064, 16373, 17365, 17366]); // R190b: network roots re-cloned (25040 -> 25085, 25019 -> 25064)
// R190b: R190a-pohja (samat solmut, 74 uutta solmua loppuun LATE-tasolla 3) + Astra D-Y-3012-KUVAT16 3/3 ja R190A-korjaukset; Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R190B_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R190B_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: 'e2ef075b439ebe210662ee62132c5791bd360fab959a96a7d5f8e73aafbf1267',
  glbBytes: 86_691_516,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 25868, meshCount: 10023, materialCount: 1078, accessorCount: 18368, bufferViewCount: 18375,
  defaultScene: 1422,
  envelopeRoot: r190bRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r190bRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r190bRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r190bRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r190bRoot).filter(x => !R190B_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r190bRoot).filter(x => !R190B_SERVICE_ONLY_ROOTS.includes(x) && !R190B_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r190bRoot)),
  sw04: r190bRoot(C80_R188R_SOURCE.sw04), sw05: r190bRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R190B_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R190B_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: '9f031195',
    name: 'Ylisrinne_R190b_ASTRAKORJAUS17_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene19030' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R190B_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: 'a80a91cc',
    name: 'Ylisrinne_R190b_ASTRAKORJAUS17_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene19031' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R190B_2F_NORMAL', sceneIndex: 1544, rootCount: 234, rootFnv32: '2fde818c',
    name: 'Ylisrinne_R190b_ASTRAKORJAUS17_2F_NORMAL_WORK_TEST_HOST_HOLD__scene19032' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R190B_2F_SERVICE', sceneIndex: 1545, rootCount: 234, rootFnv32: '0bb19138',
    name: 'Ylisrinne_R190b_ASTRAKORJAUS17_2F_SERVICE_WORK_TEST_HOST_HOLD__scene19033' }),
});

// R190c: R190b-pohja (samat solmut ja juuret) + H4-saranoiden kiinteat osat n24382 -> n24700 katselimen oviasentoja varten; Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R190C_ROOT_RECEIPT = Object.freeze({"5835":24265,"5836":24266,"6517":24277,"6631":23938,"6848":23957,"6958":20560,"6959":20561,"7594":23962,"8758":23963,"9197":24382,"9198":24383,"9257":21194,"9761":24385,"9912":24384,"10772":24515,"11307":24215,"11339":24518,"11340":24519,"11341":24520,"11342":24521,"11343":24522,"11344":24523,"11345":24524,"11346":24525,"11347":24526,"11348":23601,"11535":24527,"11536":24528,"11604":21092,"11624":24529,"11662":24534,"11677":23626,"11907":23643,"12098":25789,"12134":25793,"12135":24932,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24572,"12421":23955,"12439":20931,"12505":24764,"12695":24926,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"13236":24220,"14438":24517,"14443":24516,"14507":21534,"15114":25755,"15133":25771,"15149":25781,"15163":25863,"15307":24267,"15308":24930,"15318":24761,"15328":22914,"15555":23791,"15701":25867,"16066":23495,"16067":23496,"16109":24762,"16134":24245,"16296":25814,"16297":25835,"16298":25856,"16299":24957,"16300":24958,"16301":24959,"16302":24960,"16303":24961,"16304":24962,"16305":24963,"16306":24964,"16307":24268,"16308":24269,"16309":24270,"16310":24271,"16311":24272,"16312":24278,"16315":25011,"16317":24971,"16318":24972,"16319":24973,"16320":24974,"16321":24975,"16322":24976,"16323":24977,"16324":24978,"16325":24965,"16326":24966,"16327":24967,"16328":24968,"16329":24969,"16330":24970,"16332":24985,"16333":24986,"16334":24987,"16335":24988,"16336":24989,"16337":24990,"16338":24991,"16339":24992,"16340":24979,"16341":24980,"16342":24981,"16343":24982,"16344":24983,"16345":24984,"16347":24999,"16348":25000,"16349":25001,"16350":25002,"16351":25003,"16352":25004,"16353":25005,"16354":25006,"16355":24993,"16356":24994,"16357":24995,"16358":24996,"16359":24997,"16360":24998,"16363":25012,"16368":25009,"16369":25013,"16411":22967,"16417":24514,"16470":23493,"16535":24550,"17088":22264,"17089":24933,"17090":24279,"17118":24929,"17133":23664,"17134":25014,"17438":23935,"17439":23958,"17440":20933,"17441":20934,"17442":20935,"17443":23959,"17444":20937,"17445":20938,"17446":20939,"17447":23960,"17448":20941,"17449":20942,"17450":20943,"17451":23961,"17452":20945,"17453":20946,"17454":20947,"18141":24513,"18539":25402,"18601":25578,"18663":25754,"18666":24956,"18702":25226,"18759":24413,"18768":24484,"18781":24687,"18870":23934,"18883":25194,"18884":21316,"18885":20562,"18886":23956,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":24950,"18982":24568,"19020":24763,"19024":24574,"19028":23466,"19030":24931,"19045":23063,"19050":24760,"19120":22912,"19129":24244,"19172":24381,"19179":23211,"19182":24567,"19189":23492,"19191":25085,"19207":25007,"19208":23494,"19209":25008,"19220":25010,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":25015,"19757":25016,"19801":22779,"19804":22782,"19806":25018,"19915":24246,"19921":24247,"19930":24280,"20072":23764,"20074":22448,"20075":23936,"20077":23937,"20079":23939,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":24103,"20165":20970,"20169":24109,"20203":24203,"20206":22694,"20217":24205,"20226":24214,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":24575,"20273":24577,"20337":22373,"20377":22941,"20378":22735,"20412":25064,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":25017,"20460":22786,"20461":25019,"20462":25020,"20463":22790,"20464":25021,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":24576,"20486":22730,"20488":24768,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r190cRoot = id => (id in R190C_ROOT_RECEIPT ? R190C_ROOT_RECEIPT[id] : id);
export const C80_R190C_WORK_TEST_ID = 'c80-r190c-5d4a3a44-astrakorjaus18-sc19034-sc19037-work-test';
const R190C_SERVICE_ONLY_ROOTS = Object.freeze([25085, 25064, 16373, 17365, 17366]); // R190c: network roots re-cloned (25040 -> 25085, 25019 -> 25064)
// R190c: R190b-pohja (samat solmut ja juuret) + H4-saranoiden kiinteat osat n24382 -> n24700 katselimen oviasentoja varten; Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R190C_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R190C_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '5d4a3a445236cd21299bff8ccaa4f3d7df3d4c636e82ad0e5444867d9169fccf',
  glbBytes: 86_693_800,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 25868, meshCount: 10023, materialCount: 1078, accessorCount: 18368, bufferViewCount: 18375,
  defaultScene: 1422,
  envelopeRoot: r190cRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r190cRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r190cRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r190cRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r190cRoot).filter(x => !R190C_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r190cRoot).filter(x => !R190C_SERVICE_ONLY_ROOTS.includes(x) && !R190C_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r190cRoot)),
  sw04: r190cRoot(C80_R188R_SOURCE.sw04), sw05: r190cRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R190C_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R190C_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: '9f031195',
    name: 'Ylisrinne_R190c_ASTRAKORJAUS18_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene19034' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R190C_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: 'a80a91cc',
    name: 'Ylisrinne_R190c_ASTRAKORJAUS18_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene19035' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R190C_2F_NORMAL', sceneIndex: 1544, rootCount: 234, rootFnv32: '2fde818c',
    name: 'Ylisrinne_R190c_ASTRAKORJAUS18_2F_NORMAL_WORK_TEST_HOST_HOLD__scene19036' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R190C_2F_SERVICE', sceneIndex: 1545, rootCount: 234, rootFnv32: '0bb19138',
    name: 'Ylisrinne_R190c_ASTRAKORJAUS18_2F_SERVICE_WORK_TEST_HOST_HOLD__scene19037' }),
});

// R190d: R190c-pohja (samat solmut ja juuret) + Astra ASENNOT koesovitukset (varasto, sauna, terassi, parveke, paaoven tapit); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R190D_ROOT_RECEIPT = Object.freeze({"5835":24265,"5836":24266,"6517":24277,"6631":23938,"6848":23957,"6958":20560,"6959":20561,"7594":23962,"8758":23963,"9197":24382,"9198":24383,"9257":21194,"9761":24385,"9912":24384,"10772":24515,"11307":24215,"11339":24518,"11340":24519,"11341":24520,"11342":24521,"11343":24522,"11344":24523,"11345":24524,"11346":24525,"11347":24526,"11348":23601,"11535":24527,"11536":24528,"11604":21092,"11624":24529,"11662":24534,"11677":23626,"11907":23643,"12098":25789,"12134":25793,"12135":24932,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24572,"12421":23955,"12439":20931,"12505":24764,"12695":24926,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"13236":24220,"14438":24517,"14443":24516,"14507":21534,"15114":25755,"15133":25771,"15149":25781,"15163":25863,"15307":24267,"15308":24930,"15318":24761,"15328":22914,"15555":23791,"15701":25867,"16066":23495,"16067":23496,"16109":24762,"16134":24245,"16296":25814,"16297":25835,"16298":25856,"16299":24957,"16300":24958,"16301":24959,"16302":24960,"16303":24961,"16304":24962,"16305":24963,"16306":24964,"16307":24268,"16308":24269,"16309":24270,"16310":24271,"16311":24272,"16312":24278,"16315":25011,"16317":24971,"16318":24972,"16319":24973,"16320":24974,"16321":24975,"16322":24976,"16323":24977,"16324":24978,"16325":24965,"16326":24966,"16327":24967,"16328":24968,"16329":24969,"16330":24970,"16332":24985,"16333":24986,"16334":24987,"16335":24988,"16336":24989,"16337":24990,"16338":24991,"16339":24992,"16340":24979,"16341":24980,"16342":24981,"16343":24982,"16344":24983,"16345":24984,"16347":24999,"16348":25000,"16349":25001,"16350":25002,"16351":25003,"16352":25004,"16353":25005,"16354":25006,"16355":24993,"16356":24994,"16357":24995,"16358":24996,"16359":24997,"16360":24998,"16363":25012,"16368":25009,"16369":25013,"16411":22967,"16417":24514,"16470":23493,"16535":24550,"17088":22264,"17089":24933,"17090":24279,"17118":24929,"17133":23664,"17134":25014,"17438":23935,"17439":23958,"17440":20933,"17441":20934,"17442":20935,"17443":23959,"17444":20937,"17445":20938,"17446":20939,"17447":23960,"17448":20941,"17449":20942,"17450":20943,"17451":23961,"17452":20945,"17453":20946,"17454":20947,"18141":24513,"18539":25402,"18601":25578,"18663":25754,"18666":24956,"18702":25226,"18759":24413,"18768":24484,"18781":24687,"18870":23934,"18883":25194,"18884":21316,"18885":20562,"18886":23956,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":24950,"18982":24568,"19020":24763,"19024":24574,"19028":23466,"19030":24931,"19045":23063,"19050":24760,"19120":22912,"19129":24244,"19172":24381,"19179":23211,"19182":24567,"19189":23492,"19191":25085,"19207":25007,"19208":23494,"19209":25008,"19220":25010,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":25015,"19757":25016,"19801":22779,"19804":22782,"19806":25018,"19915":24246,"19921":24247,"19930":24280,"20072":23764,"20074":22448,"20075":23936,"20077":23937,"20079":23939,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":24103,"20165":20970,"20169":24109,"20203":24203,"20206":22694,"20217":24205,"20226":24214,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":24575,"20273":24577,"20337":22373,"20377":22941,"20378":22735,"20412":25064,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":25017,"20460":22786,"20461":25019,"20462":25020,"20463":22790,"20464":25021,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":24576,"20486":22730,"20488":24768,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r190dRoot = id => (id in R190D_ROOT_RECEIPT ? R190D_ROOT_RECEIPT[id] : id);
export const C80_R190D_WORK_TEST_ID = 'c80-r190d-da4a65ce-astrakorjaus19-sc19038-sc19041-work-test';
const R190D_SERVICE_ONLY_ROOTS = Object.freeze([25085, 25064, 16373, 17365, 17366]); // R190d: network roots re-cloned (25040 -> 25085, 25019 -> 25064)
// R190d: R190c-pohja (samat solmut ja juuret) + Astra ASENNOT koesovitukset (varasto, sauna, terassi, parveke, paaoven tapit); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R190D_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R190D_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: 'da4a65cec65c2eaf9e710718e647bed26e70e63b2fa5cecc1c1683a1c40376a8',
  glbBytes: 86_701_544,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 25868, meshCount: 10026, materialCount: 1078, accessorCount: 18371, bufferViewCount: 18378,
  defaultScene: 1422,
  envelopeRoot: r190dRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r190dRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r190dRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r190dRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r190dRoot).filter(x => !R190D_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r190dRoot).filter(x => !R190D_SERVICE_ONLY_ROOTS.includes(x) && !R190D_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r190dRoot)),
  sw04: r190dRoot(C80_R188R_SOURCE.sw04), sw05: r190dRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R190D_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R190D_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: '9f031195',
    name: 'Ylisrinne_R190d_ASTRAKORJAUS19_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene19038' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R190D_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: 'a80a91cc',
    name: 'Ylisrinne_R190d_ASTRAKORJAUS19_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene19039' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R190D_2F_NORMAL', sceneIndex: 1544, rootCount: 234, rootFnv32: '2fde818c',
    name: 'Ylisrinne_R190d_ASTRAKORJAUS19_2F_NORMAL_WORK_TEST_HOST_HOLD__scene19040' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R190D_2F_SERVICE', sceneIndex: 1545, rootCount: 234, rootFnv32: '0bb19138',
    name: 'Ylisrinne_R190d_ASTRAKORJAUS19_2F_SERVICE_WORK_TEST_HOST_HOLD__scene19041' }),
});

// R190e: R190d-pohja (samat solmut ja juuret) + Astra AVOIMET 01 (C/B/A-kopioiden asuntotunnukset) ja 03 (terassin ylapuite, parvekkeen verhousreuna); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R190E_ROOT_RECEIPT = Object.freeze({"5835":24265,"5836":24266,"6517":24277,"6631":23938,"6848":23957,"6958":20560,"6959":20561,"7594":23962,"8758":23963,"9197":24382,"9198":24383,"9257":21194,"9761":24385,"9912":24384,"10772":24515,"11307":24215,"11339":24518,"11340":24519,"11341":24520,"11342":24521,"11343":24522,"11344":24523,"11345":24524,"11346":24525,"11347":24526,"11348":23601,"11535":24527,"11536":24528,"11604":21092,"11624":24529,"11662":24534,"11677":23626,"11907":23643,"12098":25789,"12134":25793,"12135":24932,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24572,"12421":23955,"12439":20931,"12505":24764,"12695":24926,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"13236":24220,"14438":24517,"14443":24516,"14507":21534,"15114":25755,"15133":25771,"15149":25781,"15163":25863,"15307":24267,"15308":24930,"15318":24761,"15328":22914,"15555":23791,"15701":25867,"16066":23495,"16067":23496,"16109":24762,"16134":24245,"16296":25814,"16297":25835,"16298":25856,"16299":24957,"16300":24958,"16301":24959,"16302":24960,"16303":24961,"16304":24962,"16305":24963,"16306":24964,"16307":24268,"16308":24269,"16309":24270,"16310":24271,"16311":24272,"16312":24278,"16315":25011,"16317":24971,"16318":24972,"16319":24973,"16320":24974,"16321":24975,"16322":24976,"16323":24977,"16324":24978,"16325":24965,"16326":24966,"16327":24967,"16328":24968,"16329":24969,"16330":24970,"16332":24985,"16333":24986,"16334":24987,"16335":24988,"16336":24989,"16337":24990,"16338":24991,"16339":24992,"16340":24979,"16341":24980,"16342":24981,"16343":24982,"16344":24983,"16345":24984,"16347":24999,"16348":25000,"16349":25001,"16350":25002,"16351":25003,"16352":25004,"16353":25005,"16354":25006,"16355":24993,"16356":24994,"16357":24995,"16358":24996,"16359":24997,"16360":24998,"16363":25012,"16368":25009,"16369":25013,"16411":22967,"16417":24514,"16470":23493,"16535":24550,"17088":22264,"17089":24933,"17090":24279,"17118":24929,"17133":23664,"17134":25014,"17438":23935,"17439":23958,"17440":20933,"17441":20934,"17442":20935,"17443":23959,"17444":20937,"17445":20938,"17446":20939,"17447":23960,"17448":20941,"17449":20942,"17450":20943,"17451":23961,"17452":20945,"17453":20946,"17454":20947,"18141":24513,"18539":25402,"18601":25578,"18663":25754,"18666":24956,"18702":25226,"18759":24413,"18768":24484,"18781":24687,"18870":23934,"18883":25194,"18884":21316,"18885":20562,"18886":23956,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":24950,"18982":24568,"19020":24763,"19024":24574,"19028":23466,"19030":24931,"19045":23063,"19050":24760,"19120":22912,"19129":24244,"19172":24381,"19179":23211,"19182":24567,"19189":23492,"19191":25085,"19207":25007,"19208":23494,"19209":25008,"19220":25010,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":25015,"19757":25016,"19801":22779,"19804":22782,"19806":25018,"19915":24246,"19921":24247,"19930":24280,"20072":23764,"20074":22448,"20075":23936,"20077":23937,"20079":23939,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":24103,"20165":20970,"20169":24109,"20203":24203,"20206":22694,"20217":24205,"20226":24214,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":24575,"20273":24577,"20337":22373,"20377":22941,"20378":22735,"20412":25064,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":25017,"20460":22786,"20461":25019,"20462":25020,"20463":22790,"20464":25021,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":24576,"20486":22730,"20488":24768,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r190eRoot = id => (id in R190E_ROOT_RECEIPT ? R190E_ROOT_RECEIPT[id] : id);
export const C80_R190E_WORK_TEST_ID = 'c80-r190e-67163649-astrakorjaus20-sc19042-sc19045-work-test';
const R190E_SERVICE_ONLY_ROOTS = Object.freeze([25085, 25064, 16373, 17365, 17366]); // R190e: network roots re-cloned (25040 -> 25085, 25019 -> 25064)
// R190e: R190d-pohja (samat solmut ja juuret) + Astra AVOIMET 01 (C/B/A-kopioiden asuntotunnukset) ja 03 (terassin ylapuite, parvekkeen verhousreuna); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const R190E_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R190E_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '67163649ad5f66e1998becb15e91a4490425c264b6bb82652a479632952f5238',
  glbBytes: 86_713_600,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 25868, meshCount: 10027, materialCount: 1078, accessorCount: 18372, bufferViewCount: 18379,
  defaultScene: 1422,
  envelopeRoot: r190eRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r190eRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r190eRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r190eRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r190eRoot).filter(x => !R190E_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r190eRoot).filter(x => !R190E_SERVICE_ONLY_ROOTS.includes(x) && !R190E_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r190eRoot)),
  sw04: r190eRoot(C80_R188R_SOURCE.sw04), sw05: r190eRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R190E_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R190E_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: '9f031195',
    name: 'Ylisrinne_R190e_ASTRAKORJAUS20_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene19042' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R190E_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: 'a80a91cc',
    name: 'Ylisrinne_R190e_ASTRAKORJAUS20_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene19043' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R190E_2F_NORMAL', sceneIndex: 1544, rootCount: 234, rootFnv32: '2fde818c',
    name: 'Ylisrinne_R190e_ASTRAKORJAUS20_2F_NORMAL_WORK_TEST_HOST_HOLD__scene19044' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R190E_2F_SERVICE', sceneIndex: 1545, rootCount: 234, rootFnv32: '0bb19138',
    name: 'Ylisrinne_R190e_ASTRAKORJAUS20_2F_SERVICE_WORK_TEST_HOST_HOLD__scene19045' }),
});

// R190f: R190e-pohja (samat solmut, LATE-kopiot 25868-25871 Savon uraukselle ja yla-WC:n kahvoille) + omistajan ovilehtimitat ja Astra D-Y-3112-R190F 03/04/08/09, tiskiallas; Claude 31.12.2026. WORK_TEST/HOST_HOLD.
const R190F_ROOT_RECEIPT = Object.freeze({"5835":24265,"5836":24266,"6517":24277,"6631":23938,"6848":23957,"6958":20560,"6959":20561,"7594":23962,"8758":23963,"9197":24382,"9198":24383,"9257":21194,"9761":24385,"9912":24384,"10772":24515,"11307":24215,"11339":24518,"11340":24519,"11341":24520,"11342":24521,"11343":24522,"11344":24523,"11345":24524,"11346":24525,"11347":24526,"11348":23601,"11535":24527,"11536":24528,"11604":21092,"11624":24529,"11662":24534,"11677":23626,"11907":23643,"12098":25789,"12134":25793,"12135":24932,"12136":25868,"12137":25871,"12165":23212,"12166":23213,"12167":23214,"12168":23215,"12264":23607,"12265":23608,"12266":23609,"12267":23610,"12268":23611,"12269":23612,"12270":23613,"12271":23614,"12419":24572,"12421":23955,"12439":20931,"12505":24764,"12695":24926,"13227":23602,"13228":23603,"13229":23604,"13230":23605,"13231":23606,"13236":24220,"14066":25869,"14067":25870,"14438":24517,"14443":24516,"14507":21534,"15114":25755,"15133":25771,"15149":25781,"15163":25863,"15307":24267,"15308":24930,"15318":24761,"15328":22914,"15555":23791,"15701":25867,"16066":23495,"16067":23496,"16109":24762,"16134":24245,"16296":25814,"16297":25835,"16298":25856,"16299":24957,"16300":24958,"16301":24959,"16302":24960,"16303":24961,"16304":24962,"16305":24963,"16306":24964,"16307":24268,"16308":24269,"16309":24270,"16310":24271,"16311":24272,"16312":24278,"16315":25011,"16317":24971,"16318":24972,"16319":24973,"16320":24974,"16321":24975,"16322":24976,"16323":24977,"16324":24978,"16325":24965,"16326":24966,"16327":24967,"16328":24968,"16329":24969,"16330":24970,"16332":24985,"16333":24986,"16334":24987,"16335":24988,"16336":24989,"16337":24990,"16338":24991,"16339":24992,"16340":24979,"16341":24980,"16342":24981,"16343":24982,"16344":24983,"16345":24984,"16347":24999,"16348":25000,"16349":25001,"16350":25002,"16351":25003,"16352":25004,"16353":25005,"16354":25006,"16355":24993,"16356":24994,"16357":24995,"16358":24996,"16359":24997,"16360":24998,"16363":25012,"16368":25009,"16369":25013,"16411":22967,"16417":24514,"16470":23493,"16535":24550,"17088":22264,"17089":24933,"17090":24279,"17118":24929,"17133":23664,"17134":25014,"17438":23935,"17439":23958,"17440":20933,"17441":20934,"17442":20935,"17443":23959,"17444":20937,"17445":20938,"17446":20939,"17447":23960,"17448":20941,"17449":20942,"17450":20943,"17451":23961,"17452":20945,"17453":20946,"17454":20947,"18141":24513,"18539":25402,"18601":25578,"18663":25754,"18666":24956,"18702":25226,"18759":24413,"18768":24484,"18781":24687,"18870":23934,"18883":25194,"18884":21316,"18885":20562,"18886":23956,"18929":23176,"18930":23177,"18931":23178,"18932":23179,"18933":23180,"18934":23181,"18953":24950,"18982":24568,"19020":24763,"19024":24574,"19028":23466,"19030":24931,"19045":23063,"19050":24760,"19120":22912,"19129":24244,"19172":24381,"19179":23211,"19182":24567,"19189":23492,"19191":25085,"19207":25007,"19208":23494,"19209":25008,"19220":25010,"19229":23361,"19232":22741,"19299":22804,"19300":22805,"19301":22806,"19302":22807,"19303":22808,"19304":22809,"19556":22789,"19558":22791,"19564":22797,"19607":22450,"19752":22942,"19753":22737,"19754":22738,"19756":25015,"19757":25016,"19801":22779,"19804":22782,"19806":25018,"19915":24246,"19921":24247,"19930":24280,"20072":23764,"20074":22448,"20075":23936,"20077":23937,"20079":23939,"20080":23538,"20081":21980,"20082":21981,"20083":21982,"20084":21983,"20143":24103,"20165":20970,"20169":24109,"20203":24203,"20206":22694,"20217":24205,"20226":24214,"20227":21085,"20228":22695,"20268":22263,"20269":22704,"20270":24575,"20273":24577,"20337":22373,"20377":22941,"20378":22735,"20412":25064,"20414":21859,"20415":22742,"20416":22743,"20417":22744,"20418":22745,"20419":22746,"20420":22747,"20421":22748,"20422":22749,"20423":22750,"20424":22751,"20425":22752,"20426":22753,"20427":22754,"20428":22755,"20429":22756,"20430":22757,"20431":22758,"20432":22759,"20433":22760,"20434":22761,"20435":22762,"20436":22763,"20437":22764,"20438":22765,"20439":22766,"20440":22767,"20441":22768,"20442":22769,"20443":22770,"20444":22771,"20445":22772,"20446":22773,"20447":22774,"20448":22775,"20449":22776,"20450":22777,"20451":21896,"20452":21897,"20453":21898,"20454":21899,"20456":22778,"20457":22780,"20458":22781,"20459":25017,"20460":22786,"20461":25019,"20462":25020,"20463":22790,"20464":25021,"20465":22793,"20469":22798,"20473":21903,"20475":22398,"20477":22950,"20478":24576,"20486":22730,"20488":24768,"20489":22943,"20490":22794,"20491":22795,"20492":22796});
const r190fRoot = id => (id in R190F_ROOT_RECEIPT ? R190F_ROOT_RECEIPT[id] : id);
export const C80_R190F_WORK_TEST_ID = 'c80-r190f-308819ed-astrakorjaus21-sc19046-sc19049-work-test';
const R190F_SERVICE_ONLY_ROOTS = Object.freeze([25085, 25064, 16373, 17365, 17366]); // R190f: network roots re-cloned (25040 -> 25085, 25019 -> 25064)
// R190f: R190e-pohja (samat solmut, LATE-kopiot 25868-25871 Savon uraukselle ja yla-WC:n kahvoille) + omistajan ovilehtimitat ja Astra D-Y-3112-R190F 03/04/08/09, tiskiallas; Claude 31.12.2026. WORK_TEST/HOST_HOLD.
const R190F_REMOVED_ROOTS = Object.freeze([20413]);
export const C80_R190F_SOURCE = Object.freeze({
  ...C80_R188R_SOURCE,
  glbSha256: '308819ed791aef3304a96a8c7054deab91ef77b3c7df7a4667637bc8cbdf1a2d',
  glbBytes: 86_834_892,
  baseGlbSha256: C80_R188R_SOURCE.glbSha256,
  chainGlbSha256: Object.freeze({ ...C80_R188R_SOURCE.chainGlbSha256, R188r: C80_R188R_SOURCE.glbSha256 }),
  sceneCount: 1546, nodeCount: 25872, meshCount: 10041, materialCount: 1078, accessorCount: 18398, bufferViewCount: 18405,
  defaultScene: 1422,
  envelopeRoot: r190fRoot(C80_R188R_SOURCE.envelopeRoot), p6Root: r190fRoot(C80_R188R_SOURCE.p6Root),
  p6GutterRoot: r190fRoot(C80_R188R_SOURCE.p6GutterRoot), plexi: r190fRoot(C80_R188R_SOURCE.plexi),
  // Normal views drop the concealed MEP roots (owner 22.12.2026); they stay in the service views. The exact root list
  // (rootCount + rootFnv32 per view) still pins every view, so they are not required roots here.
  extraRoots: Object.freeze(C80_R188R_SOURCE.extraRoots.map(r190fRoot).filter(x => !R190F_SERVICE_ONLY_ROOTS.includes(x))),
  extraRootsBoth: Object.freeze(C80_R188R_SOURCE.extraRootsBoth.map(r190fRoot).filter(x => !R190F_SERVICE_ONLY_ROOTS.includes(x) && !R190F_REMOVED_ROOTS.includes(x))),
  extraRootsUpper: Object.freeze((C80_R188R_SOURCE.extraRootsUpper ?? []).map(r190fRoot)),
  sw04: r190fRoot(C80_R188R_SOURCE.sw04), sw05: r190fRoot(C80_R188R_SOURCE.sw05),
});
export const C80_R190F_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R190F_D_NORMAL', sceneIndex: 1542, rootCount: 755, rootFnv32: 'c9ef5b23',
    name: 'Ylisrinne_R190f_ASTRAKORJAUS21_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene19046' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R190F_D_SERVICE', sceneIndex: 1543, rootCount: 770, rootFnv32: 'f9ef6136',
    name: 'Ylisrinne_R190f_ASTRAKORJAUS21_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene19047' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R190F_2F_NORMAL', sceneIndex: 1544, rootCount: 234, rootFnv32: 'df29e04e',
    name: 'Ylisrinne_R190f_ASTRAKORJAUS21_2F_NORMAL_WORK_TEST_HOST_HOLD__scene19048' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R190F_2F_SERVICE', sceneIndex: 1545, rootCount: 234, rootFnv32: '5efd72ba',
    name: 'Ylisrinne_R190f_ASTRAKORJAUS21_2F_SERVICE_WORK_TEST_HOST_HOLD__scene19049' }),
});

// R190g ASTRAKORJAUS22. The VH cut replaces 16160 only in BOTH.
// Keep the original in both upper views. Each ordered root list is pinned below.
export const C80_R190G_WORK_TEST_ID = 'c80-r190g-b7d591b6-astrakorjaus22-sc19050-sc19053-work-test';
export const C80_R190G_SOURCE = Object.freeze({
  ...C80_R190F_SOURCE,
  glbSha256: 'b7d591b69ff1b6f69bda8327417c422eab4ca398af3321eb6319dbe6e29d4614',
  glbBytes: 87_823_520,
  sceneCount: 1546, nodeCount: 25912, meshCount: 10090, materialCount: 1078, accessorCount: 18587, bufferViewCount: 18594,
  defaultScene: 1422,
  extraRoots: Object.freeze([...C80_R190F_SOURCE.extraRoots.filter(n => n !== 16160),
    25877, 25878, 25879, 25909, 25910, 25911]),
  extraRootsBoth: Object.freeze([...C80_R190F_SOURCE.extraRootsBoth.filter(n => n !== 16146),
    25872, 25873, 25876, 25880, 25881, 25895]),
  extraRootsUpper: Object.freeze([...C80_R190F_SOURCE.extraRootsUpper, 16160, 25874, 25875]),
});
export const C80_R190G_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R190G_D_NORMAL', sceneIndex: 1542, rootCount: 763, rootFnv32: 'f29e7edc',
    name: 'Ylisrinne_R190g_ASTRAKORJAUS22_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene19050' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R190G_D_SERVICE', sceneIndex: 1543, rootCount: 778, rootFnv32: '4fa62e4f',
    name: 'Ylisrinne_R190g_ASTRAKORJAUS22_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene19051' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R190G_2F_NORMAL', sceneIndex: 1544, rootCount: 241, rootFnv32: 'd0afb193',
    name: 'Ylisrinne_R190g_ASTRAKORJAUS22_2F_NORMAL_WORK_TEST_HOST_HOLD__scene19052' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R190G_2F_SERVICE', sceneIndex: 1545, rootCount: 241, rootFnv32: '7e114169',
    name: 'Ylisrinne_R190g_ASTRAKORJAUS22_2F_SERVICE_WORK_TEST_HOST_HOLD__scene19053' }),
});

// R190h keeps R190g's ordered roots and all node IDs. New resources are appended.
export const C80_R190H_WORK_TEST_ID = 'c80-r190h-719c1f92-astrakorjaus23-sc19054-sc19057-work-test';
export const C80_R190H_SOURCE = Object.freeze({
  ...C80_R190G_SOURCE,
  glbSha256: '719c1f92a3ebca3cbf9d6d1866976604b2961922da3746252fc331feebfc7086',
  glbBytes: 88_782_544,
  meshCount: 10106, accessorCount: 18647, bufferViewCount: 18654,
});
export const C80_R190H_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R190H_D_NORMAL', sceneIndex: 1542, rootCount: 763, rootFnv32: 'f29e7edc',
    name: 'Ylisrinne_R190h_ASTRAKORJAUS23_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene19054' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R190H_D_SERVICE', sceneIndex: 1543, rootCount: 778, rootFnv32: '4fa62e4f',
    name: 'Ylisrinne_R190h_ASTRAKORJAUS23_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene19055' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R190H_2F_NORMAL', sceneIndex: 1544, rootCount: 241, rootFnv32: 'd0afb193',
    name: 'Ylisrinne_R190h_ASTRAKORJAUS23_2F_NORMAL_WORK_TEST_HOST_HOLD__scene19056' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R190H_2F_SERVICE', sceneIndex: 1545, rootCount: 241, rootFnv32: '7e114169',
    name: 'Ylisrinne_R190h_ASTRAKORJAUS23_2F_SERVICE_WORK_TEST_HOST_HOLD__scene19057' }),
});

// R190i keeps all prior IDs. Only BOTH_SERVICE swaps the cover and latch roots.
export const C80_R190I_WORK_TEST_ID = 'c80-r190i-310b2442-astrakorjaus24-sc19058-sc19061-work-test';
export const C80_R190I_SOURCE = Object.freeze({
  ...C80_R190H_SOURCE,
  glbSha256: '310b2442f3d1e5d6da654cc09df111765116676c96a1d3f276d31426641d01b6',
  glbBytes: 89_653_756,
  nodeCount: 25914, meshCount: 10114, accessorCount: 18677, bufferViewCount: 18684,
});
export const C80_R190I_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R190I_D_NORMAL', sceneIndex: 1542, rootCount: 763, rootFnv32: 'f29e7edc',
    name: 'Ylisrinne_R190i_ASTRAKORJAUS24_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene19058' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R190I_D_SERVICE', sceneIndex: 1543, rootCount: 778, rootFnv32: 'da54e429',
    name: 'Ylisrinne_R190i_ASTRAKORJAUS24_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene19059' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R190I_2F_NORMAL', sceneIndex: 1544, rootCount: 241, rootFnv32: 'd0afb193',
    name: 'Ylisrinne_R190i_ASTRAKORJAUS24_2F_NORMAL_WORK_TEST_HOST_HOLD__scene19060' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R190I_2F_SERVICE', sceneIndex: 1545, rootCount: 241, rootFnv32: '7e114169',
    name: 'Ylisrinne_R190i_ASTRAKORJAUS24_2F_SERVICE_WORK_TEST_HOST_HOLD__scene19061' }),
});

// R190j keeps all prior IDs. All four active views replace only the D-side wall root.
export const C80_R190J_WORK_TEST_ID = 'c80-r190j-f98013f4-astrakorjaus25-sc19062-sc19065-work-test';
export const C80_R190J_SOURCE = Object.freeze({
  ...C80_R190I_SOURCE,
  glbSha256: 'f98013f423df72c566e21cd8c058fec8468d8cf70d79e38fb6d7668cf82bd714',
  glbBytes: 92_319_320,
  nodeCount: 25915, meshCount: 10119, accessorCount: 18695, bufferViewCount: 18702,
});
export const C80_R190J_VIEWS = Object.freeze({
  dNormal: Object.freeze({ ...C80_R188R_VIEWS.dNormal, role: 'R190J_D_NORMAL', sceneIndex: 1542, rootCount: 763, rootFnv32: '2839028e',
    name: 'Ylisrinne_R190j_ASTRAKORJAUS25_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene19062' }),
  dService: Object.freeze({ ...C80_R188R_VIEWS.dService, role: 'R190J_D_SERVICE', sceneIndex: 1543, rootCount: 778, rootFnv32: 'bf62f03f',
    name: 'Ylisrinne_R190j_ASTRAKORJAUS25_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene19063' }),
  upperNormal: Object.freeze({ ...C80_R188R_VIEWS.upperNormal, role: 'R190J_2F_NORMAL', sceneIndex: 1544, rootCount: 241, rootFnv32: '7199da4d',
    name: 'Ylisrinne_R190j_ASTRAKORJAUS25_2F_NORMAL_WORK_TEST_HOST_HOLD__scene19064' }),
  upperService: Object.freeze({ ...C80_R188R_VIEWS.upperService, role: 'R190J_2F_SERVICE', sceneIndex: 1545, rootCount: 241, rootFnv32: 'ff7abaff',
    name: 'Ylisrinne_R190j_ASTRAKORJAUS25_2F_SERVICE_WORK_TEST_HOST_HOLD__scene19065' }),
});


























/** R32H-family models (R32H and its append-only successors): exact source + views. */
export const C80_R32H_FAMILY=Object.freeze([
 Object.freeze({source:C80_R32H_SOURCE,views:C80_R32H_VIEWS}),
 Object.freeze({source:C80_R33_SOURCE,views:C80_R33_VIEWS}),
 Object.freeze({source:C80_R34_SOURCE,views:C80_R34_VIEWS}),
 Object.freeze({source:C80_R35_SOURCE,views:C80_R35_VIEWS}),
 Object.freeze({source:C80_R36_SOURCE,views:C80_R36_VIEWS}),
 Object.freeze({source:C80_R38_SOURCE,views:C80_R38_VIEWS}),
 Object.freeze({source:C80_R39_SOURCE,views:C80_R39_VIEWS}),
 Object.freeze({source:C80_R40_SOURCE,views:C80_R40_VIEWS}),
 Object.freeze({source:C80_R43_SOURCE,views:C80_R43_VIEWS}),
 Object.freeze({source:C80_R44_SOURCE,views:C80_R44_VIEWS}),
 Object.freeze({source:C80_R45_SOURCE,views:C80_R45_VIEWS}),
 Object.freeze({source:C80_R47_SOURCE,views:C80_R47_VIEWS}),
 Object.freeze({source:C80_R48_SOURCE,views:C80_R48_VIEWS}),
 Object.freeze({source:C80_R49_SOURCE,views:C80_R49_VIEWS}),
 Object.freeze({source:C80_R50_SOURCE,views:C80_R50_VIEWS}),
 Object.freeze({source:C80_R52_SOURCE,views:C80_R52_VIEWS}),
 Object.freeze({source:C80_R55_SOURCE,views:C80_R55_VIEWS}),
 Object.freeze({source:C80_R56_SOURCE,views:C80_R56_VIEWS}),
 Object.freeze({source:C80_R57_SOURCE,views:C80_R57_VIEWS}),
 Object.freeze({source:C80_R58_SOURCE,views:C80_R58_VIEWS}),
 Object.freeze({source:C80_R58_H17_H18_SOURCE,views:C80_R58_H17_H18_VIEWS}),
 Object.freeze({source:C80_R60_SOURCE,views:C80_R60_VIEWS}),
 Object.freeze({source:C80_R61_SOURCE,views:C80_R61_VIEWS}),
 Object.freeze({source:C80_R101_SOURCE,views:C80_R101_VIEWS}),
 Object.freeze({source:C80_R102_SOURCE,views:C80_R102_VIEWS}),
 Object.freeze({source:C80_R103_SOURCE,views:C80_R103_VIEWS}),
 Object.freeze({source:C80_R104_SOURCE,views:C80_R104_VIEWS}),
 Object.freeze({source:C80_R105_SOURCE,views:C80_R105_VIEWS}),
 Object.freeze({source:C80_R106_SOURCE,views:C80_R106_VIEWS}),
 Object.freeze({source:C80_R107_SOURCE,views:C80_R107_VIEWS}),
 Object.freeze({source:C80_R108_SOURCE,views:C80_R108_VIEWS}),
 Object.freeze({source:C80_R109_SOURCE,views:C80_R109_VIEWS}),
 Object.freeze({source:C80_R110_SOURCE,views:C80_R110_VIEWS}),
 Object.freeze({source:C80_R111_SOURCE,views:C80_R111_VIEWS}),
 Object.freeze({source:C80_R112_SOURCE,views:C80_R112_VIEWS}),
 Object.freeze({source:C80_R113_SOURCE,views:C80_R113_VIEWS}),
 Object.freeze({source:C80_R113L_SOURCE,views:C80_R113L_VIEWS}),
 Object.freeze({source:C80_R114_SOURCE,views:C80_R114_VIEWS}),
 Object.freeze({source:C80_R115_SOURCE,views:C80_R115_VIEWS}),
 Object.freeze({source:C80_R116_SOURCE,views:C80_R116_VIEWS}),
 Object.freeze({source:C80_R117_SOURCE,views:C80_R117_VIEWS}),
 Object.freeze({source:C80_R118_SOURCE,views:C80_R118_VIEWS}),
 Object.freeze({source:C80_R119_SOURCE,views:C80_R119_VIEWS}),
 Object.freeze({source:C80_R120_SOURCE,views:C80_R120_VIEWS}),
 Object.freeze({source:C80_R120L_SOURCE,views:C80_R120L_VIEWS}),
 Object.freeze({source:C80_R121_SOURCE,views:C80_R121_VIEWS}),
 Object.freeze({source:C80_R161_SOURCE,views:C80_R161_VIEWS}),
 Object.freeze({source:C80_R162_SOURCE,views:C80_R162_VIEWS}),
 Object.freeze({source:C80_R163_SOURCE,views:C80_R163_VIEWS}),
 Object.freeze({source:C80_R164_SOURCE,views:C80_R164_VIEWS}),
 Object.freeze({source:C80_R165_SOURCE,views:C80_R165_VIEWS}),
 Object.freeze({source:C80_R167_SOURCE,views:C80_R167_VIEWS}),
 Object.freeze({source:C80_R169_SOURCE,views:C80_R169_VIEWS}),
 Object.freeze({source:C80_R170_SOURCE,views:C80_R170_VIEWS}),
 Object.freeze({source:C80_R171_SOURCE,views:C80_R171_VIEWS}),
 Object.freeze({source:C80_R172_SOURCE,views:C80_R172_VIEWS}),
 Object.freeze({source:C80_R173_SOURCE,views:C80_R173_VIEWS}),
 Object.freeze({source:C80_R174_SOURCE,views:C80_R174_VIEWS}),
 Object.freeze({source:C80_R175_SOURCE,views:C80_R175_VIEWS}),
 Object.freeze({source:C80_R176_SOURCE,views:C80_R176_VIEWS}),
 Object.freeze({source:C80_R177_SOURCE,views:C80_R177_VIEWS}),
 Object.freeze({source:C80_R178_SOURCE,views:C80_R178_VIEWS}),
 Object.freeze({source:C80_R179_SOURCE,views:C80_R179_VIEWS}),
 Object.freeze({source:C80_R180_SOURCE,views:C80_R180_VIEWS}),
 Object.freeze({source:C80_R181_SOURCE,views:C80_R181_VIEWS}),
 Object.freeze({source:C80_R182_SOURCE,views:C80_R182_VIEWS}),
 Object.freeze({source:C80_R183_SOURCE,views:C80_R183_VIEWS}),
 Object.freeze({source:C80_R184_SOURCE,views:C80_R184_VIEWS}),
 Object.freeze({source:C80_R185_SOURCE,views:C80_R185_VIEWS}),
 Object.freeze({source:C80_R186_SOURCE,views:C80_R186_VIEWS}),
 Object.freeze({source:C80_R187_SOURCE,views:C80_R187_VIEWS}),
 Object.freeze({source:C80_R188D_SOURCE,views:C80_R188D_VIEWS}),
 Object.freeze({source:C80_R188E_SOURCE,views:C80_R188E_VIEWS}),
 Object.freeze({source:C80_R188F_SOURCE,views:C80_R188F_VIEWS}),
 Object.freeze({source:C80_R188G_SOURCE,views:C80_R188G_VIEWS}),
 Object.freeze({source:C80_R188H_SOURCE,views:C80_R188H_VIEWS}),
 Object.freeze({source:C80_R188I_SOURCE,views:C80_R188I_VIEWS}),
 Object.freeze({source:C80_R188P_SOURCE,views:C80_R188P_VIEWS}),
 Object.freeze({source:C80_R188R_SOURCE,views:C80_R188R_VIEWS}),
 Object.freeze({source:C80_R188T_SOURCE,views:C80_R188T_VIEWS}),
 Object.freeze({source:C80_R188U_SOURCE,views:C80_R188U_VIEWS}),
 Object.freeze({source:C80_R188V_SOURCE,views:C80_R188V_VIEWS}),
 Object.freeze({source:C80_R188W_SOURCE,views:C80_R188W_VIEWS}),
 Object.freeze({source:C80_R188X_SOURCE,views:C80_R188X_VIEWS}),
 Object.freeze({source:C80_R188Y_SOURCE,views:C80_R188Y_VIEWS}),
 Object.freeze({source:C80_R188Z_SOURCE,views:C80_R188Z_VIEWS}),
 Object.freeze({source:C80_R189A_SOURCE,views:C80_R189A_VIEWS}),
 Object.freeze({source:C80_R189B_SOURCE,views:C80_R189B_VIEWS}),
 Object.freeze({source:C80_R189C_SOURCE,views:C80_R189C_VIEWS}),
 Object.freeze({source:C80_R189D_SOURCE,views:C80_R189D_VIEWS}),
 Object.freeze({source:C80_R189E_SOURCE,views:C80_R189E_VIEWS}),
 Object.freeze({source:C80_R189F_SOURCE,views:C80_R189F_VIEWS}),
 Object.freeze({source:C80_R189G_SOURCE,views:C80_R189G_VIEWS}),
 Object.freeze({source:C80_R189H_SOURCE,views:C80_R189H_VIEWS}),
 Object.freeze({source:C80_R189I_SOURCE,views:C80_R189I_VIEWS}),
 Object.freeze({source:C80_R189J_SOURCE,views:C80_R189J_VIEWS}),
 Object.freeze({source:C80_R189K_SOURCE,views:C80_R189K_VIEWS}),
 Object.freeze({source:C80_R189L_SOURCE,views:C80_R189L_VIEWS}),
 Object.freeze({source:C80_R189M_SOURCE,views:C80_R189M_VIEWS}),
 Object.freeze({source:C80_R189N_SOURCE,views:C80_R189N_VIEWS}),
 Object.freeze({source:C80_R189O_SOURCE,views:C80_R189O_VIEWS}),
 Object.freeze({source:C80_R189P_SOURCE,views:C80_R189P_VIEWS}),
 Object.freeze({source:C80_R189Q_SOURCE,views:C80_R189Q_VIEWS}),
 Object.freeze({source:C80_R189R_SOURCE,views:C80_R189R_VIEWS}),
 Object.freeze({source:C80_R189S_SOURCE,views:C80_R189S_VIEWS}),
 Object.freeze({source:C80_R189T_SOURCE,views:C80_R189T_VIEWS}),
 Object.freeze({source:C80_R189U_SOURCE,views:C80_R189U_VIEWS}),
 Object.freeze({source:C80_R189V_SOURCE,views:C80_R189V_VIEWS}),
 Object.freeze({source:C80_R189W_SOURCE,views:C80_R189W_VIEWS}),
 Object.freeze({source:C80_R189X_SOURCE,views:C80_R189X_VIEWS}),
 Object.freeze({source:C80_R189Y_SOURCE,views:C80_R189Y_VIEWS}),
 Object.freeze({source:C80_R189Z_SOURCE,views:C80_R189Z_VIEWS}),
 Object.freeze({source:C80_R190A_SOURCE,views:C80_R190A_VIEWS}),
 Object.freeze({source:C80_R190B_SOURCE,views:C80_R190B_VIEWS}),
 Object.freeze({source:C80_R190C_SOURCE,views:C80_R190C_VIEWS}),
 Object.freeze({source:C80_R190D_SOURCE,views:C80_R190D_VIEWS}),
 Object.freeze({source:C80_R190E_SOURCE,views:C80_R190E_VIEWS}),
 Object.freeze({source:C80_R190F_SOURCE,views:C80_R190F_VIEWS}),
 Object.freeze({source:C80_R190G_SOURCE,views:C80_R190G_VIEWS}),
 Object.freeze({source:C80_R190H_SOURCE,views:C80_R190H_VIEWS}),
 Object.freeze({source:C80_R190I_SOURCE,views:C80_R190I_VIEWS}),
 Object.freeze({source:C80_R190J_SOURCE,views:C80_R190J_VIEWS}),
]);
export const r32hFamilyOf=sha=>C80_R32H_FAMILY.find(m=>m.source.glbSha256===sha)??null;
/** Accept only known source hashes. A version name or an unverified chain is insufficient. */
export function supportsBackgroundEdges(sha) {
  if (!sha) return false;
  const source = r32hFamilyOf(sha)?.source;
  return !!source && (source.glbSha256 === C80_R188D_SOURCE.glbSha256 ||
    source.chainGlbSha256?.R188d === C80_R188D_SOURCE.glbSha256);
}
export const isR32HFamilySha=sha=>!!r32hFamilyOf(sha);
/**
 * A plain owner review link: only `review` (plus the opt-in `viewerPerf`
 * diagnostic). Test and pixel-contract routes add other parameters and keep
 * their synchronous edges and continuous rendering.
 */
export function isPlainReviewQuery(search) {
  const params = new URLSearchParams(search ?? '');
  const keys = [...params.keys()];
  return !!params.get('review') && keys.length > 0 &&
    keys.every(key => key === 'review' || key === 'viewerPerf') &&
    params.getAll('review').length === 1;
}


/** Keep the authenticated review views and the legacy default/floor references. */
export function c80R32HViewerSceneIndices(json, sha) {
 const family = r32hFamilyOf(sha);
 const views = Object.values(family?.views ?? {});
 if (!family || !views.every(view => isC80R32HSceneSource(json, sha, view.sceneIndex, view.role, view.floor)))
  throw new Error('C80_R31_REVIEW_SOURCE_MISMATCH');
 // This receipt owns its four views. Inherited 350-352 are historical.
 const floorScenes = family.source === C80_R58_H17_H18_SOURCE || family.source === C80_R60_SOURCE || family.source === C80_R61_SOURCE || family.source === C80_R101_SOURCE || family.source === C80_R102_SOURCE || family.source === C80_R103_SOURCE || family.source === C80_R104_SOURCE || family.source === C80_R105_SOURCE || family.source === C80_R106_SOURCE || family.source === C80_R107_SOURCE || family.source === C80_R108_SOURCE || family.source === C80_R109_SOURCE || family.source === C80_R110_SOURCE || family.source === C80_R111_SOURCE || family.source === C80_R112_SOURCE || family.source === C80_R113_SOURCE || family.source === C80_R113L_SOURCE || family.source === C80_R114_SOURCE || family.source === C80_R115_SOURCE || family.source === C80_R116_SOURCE || family.source === C80_R117_SOURCE || family.source === C80_R118_SOURCE || family.source === C80_R119_SOURCE || family.source === C80_R120_SOURCE || family.source === C80_R120L_SOURCE || family.source === C80_R121_SOURCE || family.source === C80_R161_SOURCE || family.source === C80_R162_SOURCE || family.source === C80_R163_SOURCE || family.source === C80_R164_SOURCE || family.source === C80_R165_SOURCE || family.source === C80_R167_SOURCE || family.source === C80_R169_SOURCE || family.source === C80_R170_SOURCE || family.source === C80_R171_SOURCE || family.source === C80_R172_SOURCE || family.source === C80_R173_SOURCE || family.source === C80_R174_SOURCE || family.source === C80_R175_SOURCE || family.source === C80_R176_SOURCE || family.source === C80_R177_SOURCE || family.source === C80_R178_SOURCE || family.source === C80_R179_SOURCE || family.source === C80_R180_SOURCE || family.source === C80_R181_SOURCE || family.source === C80_R182_SOURCE || family.source === C80_R183_SOURCE || family.source === C80_R184_SOURCE || family.source === C80_R185_SOURCE || family.source === C80_R186_SOURCE || family.source === C80_R187_SOURCE ? null : resolveC80R2ChainFloorScenes(json);
 return new Set([family.source.defaultScene, ...views.map(view => view.sceneIndex),
  ...(floorScenes ? [floorScenes['1F'], floorScenes['2F'], floorScenes.BOTH] : [])]);
}

/** Exact R32H-family view gate: SHA, array counts, stage, scene name, root count/FNV and the required roots. */
export function isC80R32HSceneSource(json,sha,index,role,floor){
 const m=r32hFamilyOf(sha);
 const v=m&&Object.values(m.views).find(x=>x.role===role&&x.sceneIndex===index);
 const a=json?.asset?.extras,s=m?.source;
 if(!v||sha!==s.glbSha256||(floor!==undefined&&floor!==v.floor)||
  json?.scene!==s.defaultScene||json?.scenes?.length!==s.sceneCount||
  json?.nodes?.length!==s.nodeCount||json?.meshes?.length!==s.meshCount||
  json?.materials?.length!==s.materialCount||json?.accessors?.length!==s.accessorCount||
  json?.bufferViews?.length!==s.bufferViewCount||
  a?.ModelStage!=='WORK_TEST'||a?.current!==false||a?.asBuilt!==false||
  a?.HUMAN_REVIEW!=='NOT_RUN')return false;
 const scene=json.scenes[index],r=scene?.nodes;
 if(scene?.name!==v.name||!Array.isArray(r)||r.length!==v.rootCount||new Set(r).size!==r.length||
  c80R31Scene752RootsFnv32(r)!==v.rootFnv32)return false;
 const must=v.floor==='BOTH'?[s.envelopeRoot,s.p6Root,s.p6GutterRoot,s.sw04,s.sw05]:[s.sw04,s.sw05];
 if(!must.every(x=>r.includes(x))||s.replacedHallRoots.some(x=>r.includes(x))||
  r.includes(s.plexi)!==v.plexi||!(s.extraRoots??[]).every(x=>r.includes(x))||
  (v.floor==='BOTH'&&!(s.extraRootsBoth??[]).every(x=>r.includes(x)))||
  (v.floor==='2F'&&!(s.extraRootsUpper??[]).every(x=>r.includes(x))))return false;
 const e=scene.extras??{};
 return e.current!==true&&e.asBuilt!==true&&e.CURRENT!==true;
}
/** R31-family viewer models (same R31 node indices, D/2F view pairs, R31 viewer runtime). */
export const isR31FamilyViewerSha=sha=>sha===C80_R31_9E0B_SOURCE.glbSha256||isR32HFamilySha(sha);
const sameList=(a,b)=>Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>v===b[i]);
/** Exact whole-D pair gate: SHA, counts, stage, root counts/FNV and the plexi-only difference. */
export function isC80R31Scene769770Source(json,sha,index,role,floor){
 const v=Object.values(C80_R31_9E0B_VIEWS).find(x=>x.role===role&&x.floor==='BOTH');
 const a=json?.asset?.extras,s=C80_R31_9E0B_SOURCE;
 if(!v||index!==v.sceneIndex||sha!==s.glbSha256||(floor!==undefined&&floor!=='BOTH')||
  json?.scene!==s.defaultScene||json?.scenes?.length!==s.sceneCount||
  json?.nodes?.length!==s.nodeCount||json?.meshes?.length!==s.meshCount||
  json?.materials?.length!==s.materialCount||json?.accessors?.length!==s.accessorCount||
  json?.bufferViews?.length!==s.bufferViewCount||
  a?.ModelStage!=='WORK_TEST'||a?.current!==false||a?.asBuilt!==false||
  a?.HUMAN_REVIEW!=='NOT_RUN')return false;
 const n=json.scenes[S9.bothNormalScene]?.nodes,sv=json.scenes[S9.bothServiceScene]?.nodes;
 if(!Array.isArray(n)||!Array.isArray(sv)||new Set(n).size!==n.length||new Set(sv).size!==sv.length||
  n.length!==S9.bothNormalRootCount||sv.length!==S9.bothServiceRootCount||
  c80R31Scene752RootsFnv32(n)!==S9.bothNormalFnv32||
  c80R31Scene752RootsFnv32(sv)!==S9.bothServiceFnv32||
  !sameList(sv,n.filter(x=>x!==S9.plexi))||!n.includes(S9.plexi)||
  ![S9.r300,S9.newP02,S9.copper].every(x=>n.includes(x)&&sv.includes(x)))return false;
 const e=json.scenes[index]?.extras??{};
 return e.current!==true&&e.asBuilt!==true&&e.CURRENT!==true;
}
const r31View=view=>Object.freeze({
 spec:Object.freeze({...C80_R31_9E0B_SOURCE,...view}),
 verify:view.floor==='BOTH'
  ?(json,sha,i)=>isC80R31Scene769770Source(json,sha,i,view.role,'BOTH')
  :(json,sha,i)=>isC80R31Scene771772Source(json,sha,i,view.role,'2F'),
 exactRootCount:true,
});

const r32hView=(view,source=C80_R32H_SOURCE)=>Object.freeze({
 spec:Object.freeze({...source,...view}),
 verify:(json,sha,i)=>isC80R32HSceneSource(json,sha,i,view.role,view.floor),
 exactRootCount:true,
});

/**
 * Source-lock Layerit to original authenticated R31 review scene receipts.
 * Never infer current/as-built identity or layer classes from scene names.
 */
export function r31ViewerLayerSceneReceipt(json, loadedSha, sceneIndex) {
 const family = r32hFamilyOf(loadedSha);
 if (family) {
  const r32 = Object.values(family.views).find(v => v.sceneIndex === sceneIndex);
  return r32 && isC80R32HSceneSource(json, loadedSha, sceneIndex, r32.role, r32.floor)
   ? Object.freeze({sourceSha256: loadedSha, sceneIndex, role: r32.role, floor: r32.floor}) : null;
 }
 if (loadedSha !== C80_R31_9E0B_SOURCE.glbSha256) return null;
 const view = Object.values(C80_R31_9E0B_VIEWS).find(v => v.sceneIndex === sceneIndex);
 if (!view) return null;
 const proven = view.floor === 'BOTH'
  ? isC80R31Scene769770Source(json, loadedSha, sceneIndex, view.role, view.floor)
  : isC80R31Scene771772Source(json, loadedSha, sceneIndex, view.role, view.floor);
 return proven ? Object.freeze({sourceSha256: loadedSha, sceneIndex, role: view.role, floor: view.floor}) : null;
}

/** Layer binding scope derives exclusively from an authenticated R31 scene receipt.
 * R31 2F views must not inherit a WHOLE/BOTH fallback from the inactive D UI.
 */
export function r31ViewerLayerBindingScope(json, loadedSha, sceneIndex) {
  const proof = r31ViewerLayerSceneReceipt(json, loadedSha, sceneIndex);
  return proof ? Object.freeze({area: 'D', floor: proof.floor}) : null;
}

/** Candidate id -> exact source + named views. Unknown ids are not R31 reviews. */
export function r31WorkTestReview(candidate){
 const table={
  [C80_R31_R300_WORK_TEST_ID]:{source:C80_R31_R300_SOURCE,views:C80_R31_R300_VIEWS,
   labels:{normal:'Normaali',service:'Huolto'},title:'NIBE R300'},
  [C80_R31_9E0B_WORK_TEST_ID]:{source:C80_R31_9E0B_SOURCE,views:C80_R31_9E0B_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R31_9E0B_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R31 D'},
  [C80_R32H_WORK_TEST_ID]:{source:C80_R32H_SOURCE,views:C80_R32H_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R32H_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R32 D'},
  [C80_R33_WORK_TEST_ID]:{source:C80_R33_SOURCE,views:C80_R33_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R33_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R33 D'},
  [C80_R34_WORK_TEST_ID]:{source:C80_R34_SOURCE,views:C80_R34_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R34_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R34 D'},
  [C80_R35_WORK_TEST_ID]:{source:C80_R35_SOURCE,views:C80_R35_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R35_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R35 D'},
  [C80_R36_WORK_TEST_ID]:{source:C80_R36_SOURCE,views:C80_R36_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R36_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R36 D'},
  [C80_R38_WORK_TEST_ID]:{source:C80_R38_SOURCE,views:C80_R38_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R38_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R38 D'},
  [C80_R39_WORK_TEST_ID]:{source:C80_R39_SOURCE,views:C80_R39_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R39_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R39 D'},
  [C80_R40_WORK_TEST_ID]:{source:C80_R40_SOURCE,views:C80_R40_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R40_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R40 D'},
  [C80_R43_WORK_TEST_ID]:{source:C80_R43_SOURCE,views:C80_R43_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R43_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R43 D'},
  [C80_R44_WORK_TEST_ID]:{source:C80_R44_SOURCE,views:C80_R44_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R44_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R44 D'},
  [C80_R45_WORK_TEST_ID]:{source:C80_R45_SOURCE,views:C80_R45_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R45_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R45 D'},
  [C80_R47_WORK_TEST_ID]:{source:C80_R47_SOURCE,views:C80_R47_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R47_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R47 D'},
  [C80_R48_WORK_TEST_ID]:{source:C80_R48_SOURCE,views:C80_R48_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R48_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R48 D'},
  [C80_R49_WORK_TEST_ID]:{source:C80_R49_SOURCE,views:C80_R49_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R49_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R49 D'},
  [C80_R50_WORK_TEST_ID]:{source:C80_R50_SOURCE,views:C80_R50_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R50_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R50 D'},
  [C80_R52_WORK_TEST_ID]:{source:C80_R52_SOURCE,views:C80_R52_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R52_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R52 D'},
  [C80_R55_WORK_TEST_ID]:{source:C80_R55_SOURCE,views:C80_R55_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R55_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R55 D'},
  [C80_R56_WORK_TEST_ID]:{source:C80_R56_SOURCE,views:C80_R56_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R56_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R56 D'},
  [C80_R57_WORK_TEST_ID]:{source:C80_R57_SOURCE,views:C80_R57_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R57_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R57 D'},
  [C80_R58_WORK_TEST_ID]:{source:C80_R58_SOURCE,views:C80_R58_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R58_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R58 D'},
  [C80_R58_H17_H18_WORK_TEST_ID]:{source:C80_R58_H17_H18_SOURCE,views:C80_R58_H17_H18_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R58_H17_H18_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R58 H17/H18'},
  [C80_R60_WORK_TEST_ID]:{source:C80_R60_SOURCE,views:C80_R60_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R60_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R60 D'},
  [C80_R61_WORK_TEST_ID]:{source:C80_R61_SOURCE,views:C80_R61_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R61_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R61 D'},
  [C80_R101_WORK_TEST_ID]:{source:C80_R101_SOURCE,views:C80_R101_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R101_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R101 D'},
  [C80_R102_WORK_TEST_ID]:{source:C80_R102_SOURCE,views:C80_R102_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R102_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R102 D'},
  [C80_R103_WORK_TEST_ID]:{source:C80_R103_SOURCE,views:C80_R103_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R103_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R103 D'},
  [C80_R104_WORK_TEST_ID]:{source:C80_R104_SOURCE,views:C80_R104_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R104_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R104 D'},
  [C80_R105_WORK_TEST_ID]:{source:C80_R105_SOURCE,views:C80_R105_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R105_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R105 D'},
  [C80_R106_WORK_TEST_ID]:{source:C80_R106_SOURCE,views:C80_R106_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R106_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R106 D'},
  [C80_R107_WORK_TEST_ID]:{source:C80_R107_SOURCE,views:C80_R107_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R107_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R107 D'},
  [C80_R108_WORK_TEST_ID]:{source:C80_R108_SOURCE,views:C80_R108_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R108_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R108 D'},
  [C80_R109_WORK_TEST_ID]:{source:C80_R109_SOURCE,views:C80_R109_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R109_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R109 D'},
  [C80_R110_WORK_TEST_ID]:{source:C80_R110_SOURCE,views:C80_R110_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R110_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R110 D'},
  [C80_R111_WORK_TEST_ID]:{source:C80_R111_SOURCE,views:C80_R111_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R111_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R111 D'},
  [C80_R112_WORK_TEST_ID]:{source:C80_R112_SOURCE,views:C80_R112_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R112_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R112 D'},
  [C80_R113_WORK_TEST_ID]:{source:C80_R113_SOURCE,views:C80_R113_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R113_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R113 D'},
  [C80_R113L_WORK_TEST_ID]:{source:C80_R113L_SOURCE,views:C80_R113L_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R113L_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R113L D'},
  [C80_R114_WORK_TEST_ID]:{source:C80_R114_SOURCE,views:C80_R114_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R114_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R114 D'},
  [C80_R115_WORK_TEST_ID]:{source:C80_R115_SOURCE,views:C80_R115_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R115_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R115 D'},
  [C80_R116_WORK_TEST_ID]:{source:C80_R116_SOURCE,views:C80_R116_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R116_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R116 D'},
  [C80_R117_WORK_TEST_ID]:{source:C80_R117_SOURCE,views:C80_R117_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R117_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R117 D'},
  [C80_R118_WORK_TEST_ID]:{source:C80_R118_SOURCE,views:C80_R118_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R118_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R118 D'},
  [C80_R119_WORK_TEST_ID]:{source:C80_R119_SOURCE,views:C80_R119_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R119_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R119 D'},
  [C80_R120_WORK_TEST_ID]:{source:C80_R120_SOURCE,views:C80_R120_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R120_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R120 D'},
  [C80_R120L_WORK_TEST_ID]:{source:C80_R120L_SOURCE,views:C80_R120L_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R120L_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R120 D'},
  [C80_R121_WORK_TEST_ID]:{source:C80_R121_SOURCE,views:C80_R121_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R121_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R121 D'},
  [C80_R161_WORK_TEST_ID]:{source:C80_R161_SOURCE,views:C80_R161_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R161_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R161 A-D talotekniikka'},
  [C80_R162_WORK_TEST_ID]:{source:C80_R162_SOURCE,views:C80_R162_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R162_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R162 KIV005 + lattialämmitys B/C'},
  [C80_R163_WORK_TEST_ID]:{source:C80_R163_SOURCE,views:C80_R163_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R163_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R163 D2F valokuilut + kattoläpiviennit'},
  [C80_R164_WORK_TEST_ID]:{source:C80_R164_SOURCE,views:C80_R164_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R164_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R164 KPH kuvamateriaalit'},
  [C80_R165_WORK_TEST_ID]:{source:C80_R165_SOURCE,views:C80_R165_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R165_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R165 V11A materiaalit'},
  [C80_R167_WORK_TEST_ID]:{source:C80_R167_SOURCE,views:C80_R167_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R167_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R167 V12A R166 katto'},
  [C80_R169_WORK_TEST_ID]:{source:C80_R169_SOURCE,views:C80_R169_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R169_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R169 V12A D2F keittiö kuva'},
  [C80_R170_WORK_TEST_ID]:{source:C80_R170_SOURCE,views:C80_R170_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R170_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R170 V12A terassi-ikkuna kuva'},
  [C80_R171_WORK_TEST_ID]:{source:C80_R171_SOURCE,views:C80_R171_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R171_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R171 V12A D1F ulko-ovi piirustus+kuva'},
  [C80_R172_WORK_TEST_ID]:{source:C80_R172_SOURCE,views:C80_R172_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R172_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R172 V12A D1F eteisen ikkuna kuva'},
  [C80_R173_WORK_TEST_ID]:{source:C80_R173_SOURCE,views:C80_R173_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R173_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R173 V12A D2F SAVO600'},
  [C80_R174_WORK_TEST_ID]:{source:C80_R174_SOURCE,views:C80_R174_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R174_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R174 V12A D ullakko T110/IV160'},
  [C80_R175_WORK_TEST_ID]:{source:C80_R175_SOURCE,views:C80_R175_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R175_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R175 V12A maalaisjärkikorjaukset'},
  [C80_R176_WORK_TEST_ID]:{source:C80_R176_SOURCE,views:C80_R176_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R176_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R176 V12A D2F keittiörivi kuva'},
  [C80_R177_WORK_TEST_ID]:{source:C80_R177_SOURCE,views:C80_R177_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R177_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R177 V12A D1F KPH-lattia 80 / ovi 1935'},
  [C80_R178_WORK_TEST_ID]:{source:C80_R178_SOURCE,views:C80_R178_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R178_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R178 V12A D2F keittiön pistorasia kuva'},
  [C80_R179_WORK_TEST_ID]:{source:C80_R179_SOURCE,views:C80_R179_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R179_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R179 V12A D1F MJ79 vinot pistorasiat'},
  [C80_R180_WORK_TEST_ID]:{source:C80_R180_SOURCE,views:C80_R180_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R180_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R180 V12A D2F keittiön kuvasovitus'},
  [C80_R181_WORK_TEST_ID]:{source:C80_R181_SOURCE,views:C80_R181_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R181_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R181 V12A D2F olohuoneen kuvasovitus'},
  [C80_R182_WORK_TEST_ID]:{source:C80_R182_SOURCE,views:C80_R182_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R182_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R182 V12A D1F makuuhuoneen kuvasovitus'},
  [C80_R183_WORK_TEST_ID]:{source:C80_R183_SOURCE,views:C80_R183_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R183_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R183 V12A D1F sisävaraston venttiili'},
  [C80_R184_WORK_TEST_ID]:{source:C80_R184_SOURCE,views:C80_R184_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R184_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R184 V12A D1F sähkökeskuksen ryhmät'},
  [C80_R185_WORK_TEST_ID]:{source:C80_R185_SOURCE,views:C80_R185_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R185_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R185 V12A D1F makuuhuoneen pistorasiarivi'},
  [C80_R186_WORK_TEST_ID]:{source:C80_R186_SOURCE,views:C80_R186_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R186_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R186 V12A D2F itähuoneen KIV004'},
  [C80_R187_WORK_TEST_ID]:{source:C80_R187_SOURCE,views:C80_R187_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R187_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R187 V12A D sähkökalusteiden ulkoasu'},
  [C80_R188D_WORK_TEST_ID]:{source:C80_R188D_SOURCE,views:C80_R188D_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R188D_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R188d Y1 K-korjaukset (G-ketju + K1-K12)'},
  [C80_R188E_WORK_TEST_ID]:{source:C80_R188E_SOURCE,views:C80_R188E_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R188E_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R188e D:n pohjoinen sisäänkäynti'},
  [C80_R188F_WORK_TEST_ID]:{source:C80_R188F_SOURCE,views:C80_R188F_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R188F_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R188f D:n pohjoinen, omistajan katselmus'},
  [C80_R188G_WORK_TEST_ID]:{source:C80_R188G_SOURCE,views:C80_R188G_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R188G_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R188g D:n ILP ja laattataso (kuvatulkinta)'},
  [C80_R188H_WORK_TEST_ID]:{source:C80_R188H_SOURCE,views:C80_R188H_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R188H_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R188h D:n syvennys omistajan mittauksilla'},
  [C80_R188I_WORK_TEST_ID]:{source:C80_R188I_SOURCE,views:C80_R188I_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R188I_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R188i D:n syvennys, katselmus 2'},
  [C80_R188P_WORK_TEST_ID]:{source:C80_R188P_SOURCE,views:C80_R188P_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R188P_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R188p eteisen kokonaissovitus ja porras'},
  [C80_R188R_WORK_TEST_ID]:{source:C80_R188R_SOURCE,views:C80_R188R_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R188R_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R188r eteisen katselmuskorjaukset'},
  [C80_R188T_WORK_TEST_ID]:{source:C80_R188T_SOURCE,views:C80_R188T_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R188T_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R188t eteinen K1-K8 + reunaviivat + valokuvat'},
  [C80_R188U_WORK_TEST_ID]:{source:C80_R188U_SOURCE,views:C80_R188U_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R188U_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R188u portaikko + ILP + R188t-katselmus'},
  [C80_R188V_WORK_TEST_ID]:{source:C80_R188V_SOURCE,views:C80_R188V_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R188V_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R188v portaikko + ILP piirustuksesta + R188t-katselmus'},
  [C80_R188W_WORK_TEST_ID]:{source:C80_R188W_SOURCE,views:C80_R188W_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R188W_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R188w portaikko + ILP + R188v-katselmus'},
  [C80_R188X_WORK_TEST_ID]:{source:C80_R188X_SOURCE,views:C80_R188X_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R188X_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R188x eteinen + portaikko omistajan mitoista'},
  [C80_R188Y_WORK_TEST_ID]:{source:C80_R188Y_SOURCE,views:C80_R188Y_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R188Y_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R188y pohjoissyvennys ulkomitoista'},
  [C80_R188Z_WORK_TEST_ID]:{source:C80_R188Z_SOURCE,views:C80_R188Z_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R188Z_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R188z katselmus 11 kohtaa'},
  [C80_R189A_WORK_TEST_ID]:{source:C80_R189A_SOURCE,views:C80_R189A_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189A_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189a tuotantokatselmus'},
  [C80_R189B_WORK_TEST_ID]:{source:C80_R189B_SOURCE,views:C80_R189B_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189B_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189b nissin reunat'},
  [C80_R189C_WORK_TEST_ID]:{source:C80_R189C_SOURCE,views:C80_R189C_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189C_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189c uunin paneeli'},
  [C80_R189D_WORK_TEST_ID]:{source:C80_R189D_SOURCE,views:C80_R189D_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189D_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189d katselmus 1'},
  [C80_R189E_WORK_TEST_ID]:{source:C80_R189E_SOURCE,views:C80_R189E_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189E_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189e katselmus 2'},
  [C80_R189F_WORK_TEST_ID]:{source:C80_R189F_SOURCE,views:C80_R189F_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189F_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189f katselmus 3'},
  [C80_R189G_WORK_TEST_ID]:{source:C80_R189G_SOURCE,views:C80_R189G_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189G_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189g ikkunat'},
  [C80_R189H_WORK_TEST_ID]:{source:C80_R189H_SOURCE,views:C80_R189H_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189H_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189h ikkunaprofiili'},
  [C80_R189I_WORK_TEST_ID]:{source:C80_R189I_SOURCE,views:C80_R189I_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189I_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189i ikkunasovitus'},
  [C80_R189J_WORK_TEST_ID]:{source:C80_R189J_SOURCE,views:C80_R189J_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189J_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189j astrakorjaus'},
  [C80_R189K_WORK_TEST_ID]:{source:C80_R189K_SOURCE,views:C80_R189K_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189K_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189k astrakorjaus2'},
  [C80_R189L_WORK_TEST_ID]:{source:C80_R189L_SOURCE,views:C80_R189L_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189L_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189l katselmus'},
  [C80_R189M_WORK_TEST_ID]:{source:C80_R189M_SOURCE,views:C80_R189M_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189M_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189m katselmus 2'},
  [C80_R189N_WORK_TEST_ID]:{source:C80_R189N_SOURCE,views:C80_R189N_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189N_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189n astrakorjaus 3'},
  [C80_R189O_WORK_TEST_ID]:{source:C80_R189O_SOURCE,views:C80_R189O_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189O_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189o astrakorjaus 4'},
  [C80_R189P_WORK_TEST_ID]:{source:C80_R189P_SOURCE,views:C80_R189P_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189P_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189p astrakorjaus 5'},
  [C80_R189Q_WORK_TEST_ID]:{source:C80_R189Q_SOURCE,views:C80_R189Q_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189Q_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189q astrakorjaus 6'},
  [C80_R189R_WORK_TEST_ID]:{source:C80_R189R_SOURCE,views:C80_R189R_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189R_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189r astrakorjaus 7'},
  [C80_R189S_WORK_TEST_ID]:{source:C80_R189S_SOURCE,views:C80_R189S_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189S_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189s astrakorjaus 8'},
  [C80_R189T_WORK_TEST_ID]:{source:C80_R189T_SOURCE,views:C80_R189T_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189T_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189t astrakorjaus 9'},
  [C80_R189U_WORK_TEST_ID]:{source:C80_R189U_SOURCE,views:C80_R189U_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189U_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189u astrakorjaus 10'},
  [C80_R189V_WORK_TEST_ID]:{source:C80_R189V_SOURCE,views:C80_R189V_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189V_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189v astrakorjaus 11'},
  [C80_R189W_WORK_TEST_ID]:{source:C80_R189W_SOURCE,views:C80_R189W_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189W_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189w astrakorjaus 12'},
  [C80_R189X_WORK_TEST_ID]:{source:C80_R189X_SOURCE,views:C80_R189X_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189X_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189x astrakorjaus 13'},
  [C80_R189Y_WORK_TEST_ID]:{source:C80_R189Y_SOURCE,views:C80_R189Y_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189Y_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189y astrakorjaus 14'},
  [C80_R189Z_WORK_TEST_ID]:{source:C80_R189Z_SOURCE,views:C80_R189Z_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R189Z_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R189z astrakorjaus 15'},
  [C80_R190A_WORK_TEST_ID]:{source:C80_R190A_SOURCE,views:C80_R190A_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R190A_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R190a astrakorjaus 16'},
  [C80_R190B_WORK_TEST_ID]:{source:C80_R190B_SOURCE,views:C80_R190B_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R190B_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R190b astrakorjaus 17'},
  [C80_R190C_WORK_TEST_ID]:{source:C80_R190C_SOURCE,views:C80_R190C_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R190C_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R190c astrakorjaus 18'},
  [C80_R190D_WORK_TEST_ID]:{source:C80_R190D_SOURCE,views:C80_R190D_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R190D_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R190d astrakorjaus 19'},
  [C80_R190E_WORK_TEST_ID]:{source:C80_R190E_SOURCE,views:C80_R190E_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R190E_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R190e astrakorjaus 20'},
  [C80_R190F_WORK_TEST_ID]:{source:C80_R190F_SOURCE,views:C80_R190F_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R190F_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R190f astrakorjaus 21'},
  [C80_R190G_WORK_TEST_ID]:{source:C80_R190G_SOURCE,views:C80_R190G_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R190G_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R190g astrakorjaus 22'},
  [C80_R190H_WORK_TEST_ID]:{source:C80_R190H_SOURCE,views:C80_R190H_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R190H_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R190h astrakorjaus 23'},
  [C80_R190I_WORK_TEST_ID]:{source:C80_R190I_SOURCE,views:C80_R190I_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R190I_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R190i astrakorjaus 24'},
  [C80_R190J_WORK_TEST_ID]:{source:C80_R190J_SOURCE,views:C80_R190J_VIEWS,
   labels:Object.fromEntries(Object.entries(C80_R190J_VIEWS).map(([k,v])=>[k,v.label])),title:'C80 R190j astrakorjaus 25'},
 };
 const r=Object.hasOwn(table,candidate?.id)?table[candidate.id]:undefined;
 if(!r)return undefined;
 if(candidate.path!==`/private-model/work-test/${candidate.id}.glb`)
  throw new Error('C80_R31_CANDIDATE_PATH_MISMATCH');
 return Object.freeze({id:candidate.id,...r});
}

const r300Role=view=>Object.freeze({
 spec:Object.freeze({...C80_R31_R300_SOURCE,...view}),
 verify:(json,sha,i)=>isC80R31R300CopperSource(json,sha,i,view.role,'BOTH'),
 exactRootCount:true,
});

export const C80_R31_REVIEW_ROLES=Object.freeze({
 K5_PINK_OFF:Object.freeze({
  spec:C80_R31_SCENE752_SOURCES.k5,
  verify:(json,sha,i)=>isC80R31Scene752Source(json,sha,i,'k5','BOTH'),
 }),
 RAIN5:Object.freeze({
  spec:C80_R31_SCENE752_SOURCES.rain5,
  verify:(json,sha,i)=>isC80R31Scene752Source(json,sha,i,'rain5','BOTH'),
 }),
 RAIN5_K5_OFF:Object.freeze({
  spec:C80_R31_SCENE753_SOURCE,
  verify:(json,sha,i)=>isC80R31Scene753Source(
   json,sha,i,C80_R31_SCENE753_SOURCE.role,'BOTH'),
 }),
 RAIN5_K5_OFF_H18116_VISUAL:Object.freeze({
  spec:C80_R31_SCENE754_SOURCE,
  verify:(json,sha,i)=>isC80R31Scene754Source(
   json,sha,i,C80_R31_SCENE754_SOURCE.role,'BOTH'),
 }),
 L16_CURVE_KIV_CASE_COMBINED:Object.freeze({
  spec:C80_R31_SCENE756_SOURCE,
  verify:(json,sha,i)=>isC80R31Scene756Source(
   json,sha,i,C80_R31_SCENE756_SOURCE.role,'BOTH'),
 }),
 [C80_R31_R300_VIEWS.normal.role]:r300Role(C80_R31_R300_VIEWS.normal),
 [C80_R31_R300_VIEWS.service.role]:r300Role(C80_R31_R300_VIEWS.service),
 ...Object.fromEntries(Object.values(C80_R31_9E0B_VIEWS).map(v=>[v.role,r31View(v)])),
 ...Object.fromEntries(Object.values(C80_R32H_VIEWS).map(v=>[v.role,r32hView(v)])),
 ...Object.fromEntries(Object.values(C80_R33_VIEWS).map(v=>[v.role,r32hView(v,C80_R33_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R34_VIEWS).map(v=>[v.role,r32hView(v,C80_R34_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R35_VIEWS).map(v=>[v.role,r32hView(v,C80_R35_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R36_VIEWS).map(v=>[v.role,r32hView(v,C80_R36_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R38_VIEWS).map(v=>[v.role,r32hView(v,C80_R38_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R39_VIEWS).map(v=>[v.role,r32hView(v,C80_R39_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R40_VIEWS).map(v=>[v.role,r32hView(v,C80_R40_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R43_VIEWS).map(v=>[v.role,r32hView(v,C80_R43_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R44_VIEWS).map(v=>[v.role,r32hView(v,C80_R44_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R45_VIEWS).map(v=>[v.role,r32hView(v,C80_R45_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R47_VIEWS).map(v=>[v.role,r32hView(v,C80_R47_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R48_VIEWS).map(v=>[v.role,r32hView(v,C80_R48_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R49_VIEWS).map(v=>[v.role,r32hView(v,C80_R49_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R50_VIEWS).map(v=>[v.role,r32hView(v,C80_R50_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R52_VIEWS).map(v=>[v.role,r32hView(v,C80_R52_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R55_VIEWS).map(v=>[v.role,r32hView(v,C80_R55_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R56_VIEWS).map(v=>[v.role,r32hView(v,C80_R56_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R57_VIEWS).map(v=>[v.role,r32hView(v,C80_R57_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R58_VIEWS).map(v=>[v.role,r32hView(v,C80_R58_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R58_H17_H18_VIEWS).map(v=>[v.role,r32hView(v,C80_R58_H17_H18_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R60_VIEWS).map(v=>[v.role,r32hView(v,C80_R60_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R61_VIEWS).map(v=>[v.role,r32hView(v,C80_R61_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R101_VIEWS).map(v=>[v.role,r32hView(v,C80_R101_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R102_VIEWS).map(v=>[v.role,r32hView(v,C80_R102_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R103_VIEWS).map(v=>[v.role,r32hView(v,C80_R103_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R104_VIEWS).map(v=>[v.role,r32hView(v,C80_R104_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R105_VIEWS).map(v=>[v.role,r32hView(v,C80_R105_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R106_VIEWS).map(v=>[v.role,r32hView(v,C80_R106_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R107_VIEWS).map(v=>[v.role,r32hView(v,C80_R107_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R108_VIEWS).map(v=>[v.role,r32hView(v,C80_R108_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R109_VIEWS).map(v=>[v.role,r32hView(v,C80_R109_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R110_VIEWS).map(v=>[v.role,r32hView(v,C80_R110_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R111_VIEWS).map(v=>[v.role,r32hView(v,C80_R111_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R112_VIEWS).map(v=>[v.role,r32hView(v,C80_R112_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R113_VIEWS).map(v=>[v.role,r32hView(v,C80_R113_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R113L_VIEWS).map(v=>[v.role,r32hView(v,C80_R113L_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R114_VIEWS).map(v=>[v.role,r32hView(v,C80_R114_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R115_VIEWS).map(v=>[v.role,r32hView(v,C80_R115_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R116_VIEWS).map(v=>[v.role,r32hView(v,C80_R116_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R117_VIEWS).map(v=>[v.role,r32hView(v,C80_R117_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R118_VIEWS).map(v=>[v.role,r32hView(v,C80_R118_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R119_VIEWS).map(v=>[v.role,r32hView(v,C80_R119_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R120_VIEWS).map(v=>[v.role,r32hView(v,C80_R120_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R120L_VIEWS).map(v=>[v.role,r32hView(v,C80_R120L_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R121_VIEWS).map(v=>[v.role,r32hView(v,C80_R121_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R161_VIEWS).map(v=>[v.role,r32hView(v,C80_R161_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R162_VIEWS).map(v=>[v.role,r32hView(v,C80_R162_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R163_VIEWS).map(v=>[v.role,r32hView(v,C80_R163_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R164_VIEWS).map(v=>[v.role,r32hView(v,C80_R164_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R165_VIEWS).map(v=>[v.role,r32hView(v,C80_R165_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R167_VIEWS).map(v=>[v.role,r32hView(v,C80_R167_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R169_VIEWS).map(v=>[v.role,r32hView(v,C80_R169_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R170_VIEWS).map(v=>[v.role,r32hView(v,C80_R170_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R171_VIEWS).map(v=>[v.role,r32hView(v,C80_R171_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R172_VIEWS).map(v=>[v.role,r32hView(v,C80_R172_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R173_VIEWS).map(v=>[v.role,r32hView(v,C80_R173_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R174_VIEWS).map(v=>[v.role,r32hView(v,C80_R174_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R175_VIEWS).map(v=>[v.role,r32hView(v,C80_R175_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R176_VIEWS).map(v=>[v.role,r32hView(v,C80_R176_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R177_VIEWS).map(v=>[v.role,r32hView(v,C80_R177_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R178_VIEWS).map(v=>[v.role,r32hView(v,C80_R178_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R179_VIEWS).map(v=>[v.role,r32hView(v,C80_R179_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R180_VIEWS).map(v=>[v.role,r32hView(v,C80_R180_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R181_VIEWS).map(v=>[v.role,r32hView(v,C80_R181_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R182_VIEWS).map(v=>[v.role,r32hView(v,C80_R182_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R183_VIEWS).map(v=>[v.role,r32hView(v,C80_R183_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R184_VIEWS).map(v=>[v.role,r32hView(v,C80_R184_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R185_VIEWS).map(v=>[v.role,r32hView(v,C80_R185_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R186_VIEWS).map(v=>[v.role,r32hView(v,C80_R186_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R187_VIEWS).map(v=>[v.role,r32hView(v,C80_R187_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R188D_VIEWS).map(v=>[v.role,r32hView(v,C80_R188D_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R188E_VIEWS).map(v=>[v.role,r32hView(v,C80_R188E_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R188F_VIEWS).map(v=>[v.role,r32hView(v,C80_R188F_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R188G_VIEWS).map(v=>[v.role,r32hView(v,C80_R188G_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R188H_VIEWS).map(v=>[v.role,r32hView(v,C80_R188H_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R188I_VIEWS).map(v=>[v.role,r32hView(v,C80_R188I_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R188P_VIEWS).map(v=>[v.role,r32hView(v,C80_R188P_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R188R_VIEWS).map(v=>[v.role,r32hView(v,C80_R188R_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R188T_VIEWS).map(v=>[v.role,r32hView(v,C80_R188T_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R188U_VIEWS).map(v=>[v.role,r32hView(v,C80_R188U_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R188V_VIEWS).map(v=>[v.role,r32hView(v,C80_R188V_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R188W_VIEWS).map(v=>[v.role,r32hView(v,C80_R188W_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R188X_VIEWS).map(v=>[v.role,r32hView(v,C80_R188X_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R188Y_VIEWS).map(v=>[v.role,r32hView(v,C80_R188Y_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R188Z_VIEWS).map(v=>[v.role,r32hView(v,C80_R188Z_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189A_VIEWS).map(v=>[v.role,r32hView(v,C80_R189A_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189B_VIEWS).map(v=>[v.role,r32hView(v,C80_R189B_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189C_VIEWS).map(v=>[v.role,r32hView(v,C80_R189C_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189D_VIEWS).map(v=>[v.role,r32hView(v,C80_R189D_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189E_VIEWS).map(v=>[v.role,r32hView(v,C80_R189E_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189F_VIEWS).map(v=>[v.role,r32hView(v,C80_R189F_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189G_VIEWS).map(v=>[v.role,r32hView(v,C80_R189G_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189H_VIEWS).map(v=>[v.role,r32hView(v,C80_R189H_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189I_VIEWS).map(v=>[v.role,r32hView(v,C80_R189I_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189J_VIEWS).map(v=>[v.role,r32hView(v,C80_R189J_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189K_VIEWS).map(v=>[v.role,r32hView(v,C80_R189K_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189L_VIEWS).map(v=>[v.role,r32hView(v,C80_R189L_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189M_VIEWS).map(v=>[v.role,r32hView(v,C80_R189M_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189N_VIEWS).map(v=>[v.role,r32hView(v,C80_R189N_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189O_VIEWS).map(v=>[v.role,r32hView(v,C80_R189O_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189P_VIEWS).map(v=>[v.role,r32hView(v,C80_R189P_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189Q_VIEWS).map(v=>[v.role,r32hView(v,C80_R189Q_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189R_VIEWS).map(v=>[v.role,r32hView(v,C80_R189R_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189S_VIEWS).map(v=>[v.role,r32hView(v,C80_R189S_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189T_VIEWS).map(v=>[v.role,r32hView(v,C80_R189T_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189U_VIEWS).map(v=>[v.role,r32hView(v,C80_R189U_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189V_VIEWS).map(v=>[v.role,r32hView(v,C80_R189V_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189W_VIEWS).map(v=>[v.role,r32hView(v,C80_R189W_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189X_VIEWS).map(v=>[v.role,r32hView(v,C80_R189X_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189Y_VIEWS).map(v=>[v.role,r32hView(v,C80_R189Y_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R189Z_VIEWS).map(v=>[v.role,r32hView(v,C80_R189Z_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R190A_VIEWS).map(v=>[v.role,r32hView(v,C80_R190A_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R190B_VIEWS).map(v=>[v.role,r32hView(v,C80_R190B_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R190C_VIEWS).map(v=>[v.role,r32hView(v,C80_R190C_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R190D_VIEWS).map(v=>[v.role,r32hView(v,C80_R190D_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R190E_VIEWS).map(v=>[v.role,r32hView(v,C80_R190E_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R190F_VIEWS).map(v=>[v.role,r32hView(v,C80_R190F_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R190G_VIEWS).map(v=>[v.role,r32hView(v,C80_R190G_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R190H_VIEWS).map(v=>[v.role,r32hView(v,C80_R190H_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R190I_VIEWS).map(v=>[v.role,r32hView(v,C80_R190I_SOURCE)])),
 ...Object.fromEntries(Object.values(C80_R190J_VIEWS).map(v=>[v.role,r32hView(v,C80_R190J_SOURCE)])),
});

const matchesRenderedScene=(gltf,scene,i,cfg)=>{
 const json=gltf.parser?.json;
 return !!scene&&scene.name===json?.scenes?.[i]?.name&&
  (!cfg.exactRootCount||scene.children?.length===cfg.spec.rootCount)&&
  c80530RenderedRootPathMatches(json,scene,i,gltf.parser?.associations);
};

/** Restore any shared glTF children moved by the loader before mounting either R300 view. */
export async function prepareC80R31R300ReviewScenes(gltf,authenticatedSha){
 return prepareC80R31ReviewScenes(gltf,authenticatedSha,C80_R31_R300_VIEWS);
}
/** Same for any exact R31 view set (all views must pass their source gate first). */
export async function prepareC80R31ReviewScenes(gltf,authenticatedSha,viewSet){
 const views=Object.values(viewSet);
 const json=gltf?.parser?.json;
 const cfgs=views.map(v=>C80_R31_REVIEW_ROLES[v.role]);
 if(!Array.isArray(gltf?.scenes)||cfgs.some(c=>!c)||
  cfgs.some(c=>gltf.scenes.length!==c.spec.sceneCount)||
  !views.every((view,k)=>cfgs[k].verify(json,authenticatedSha,view.sceneIndex)))
  throw new Error('C80_R31_REVIEW_SOURCE_MISMATCH');
 for(const view of views){
  if(!resolveC80R31ReviewScene(gltf,authenticatedSha,view.role)){
   const rebuilt=await rehydrateIncompleteScene(gltf,view.sceneIndex,{force:true});
   if(!resolveC80R31ReviewScene(gltf,authenticatedSha,view.role))
    throw new Error('C80_R31_REVIEW_GRAPH_MISMATCH');
   // The initial loader association map predates these verified scene copies.
   // Keep the exact node indices on the mounted copies for Layers discovery.
   const associations=gltf.parser.associations;
   if(rebuilt&&associations instanceof Map)for(const [object,node] of rebuilt)
    associations.set(object,{...associations.get(object),nodes:node});
  }
 }
}

/** Exact source role and Object3D binding, not a viewer mount or publication. */
export function resolveC80R31ReviewScene(gltf,authenticatedSha,role){
 const cfg=Object.hasOwn(C80_R31_REVIEW_ROLES,role)?C80_R31_REVIEW_ROLES[role]:null;
 const json=gltf?.parser?.json;
 if(!cfg||typeof authenticatedSha!=='string'||!json||
  !Array.isArray(gltf?.scenes)||
  gltf.scenes.length!==cfg.spec.sceneCount||
  authenticatedSha!==cfg.spec.glbSha256)return null;
 const i=cfg.spec.sceneIndex,scene=gltf.scenes[i];
 if(!cfg.verify(json,authenticatedSha,i)||!matchesRenderedScene(gltf,scene,i,cfg))return null;
 return Object.freeze({scene,sceneIndex:i,role,authenticatedSha,
  sceneName:scene.name,rootCount:json.scenes[i].nodes.length});
}

/** A mount is accepted only when its target identity and optional proof hold.
 * All failures attempt to restore the exact previous mount. If rollback is
 * unverified, caller MUST permanently quarantine this staging handle.
 */
export function c80R31AtomicReviewMount({mount,mounted,previous,target,verifyTarget}){
 if(typeof mount!=='function'||typeof mounted!=='function')
  throw new Error('C80_R31_REVIEW_MOUNT_CONTRACT');
 let error;
 try{
  mount(target);
  if(mounted()!==target||
   (typeof verifyTarget==='function'&&!verifyTarget()))
   throw new Error('C80_R31_REVIEW_MOUNT_MISMATCH');
  return {ok:true};
 }catch(e){error=e;}
 try{
  mount(previous);
  if(mounted()!==previous)
   throw new Error('C80_R31_REVIEW_ROLLBACK_MISMATCH');
  return {ok:false,restored:true,error};
 }catch(rollbackError){
  return {ok:false,restored:false,error,rollbackError};
 }
}

/** Switch only between the prepared R300 pair in the existing viewer mount. */
export async function createC80R31R300ViewSwitch({gltf,authenticatedSha,mount,mounted}){
 return createC80R31ViewSwitch({gltf,authenticatedSha,mount,mounted,views:C80_R31_R300_VIEWS});
}
/** Switch only between the prepared views of ONE authenticated R31 GLB. The first view is the default. */
export async function createC80R31ViewSwitch({gltf,authenticatedSha,mount,mounted,views}){
 await prepareC80R31ReviewScenes(gltf,authenticatedSha,views);
 const first=Object.keys(views)[0];
 const byView=Object.fromEntries(Object.entries(views).map(([name,view])=>{
  const proof=resolveC80R31ReviewScene(gltf,authenticatedSha,view.role);
  return [name,{
   ...proof,snapshot:c80530SnapshotRenderedSourceTree(proof.scene,proof.rootCount),
  }];
 }));
 if(Object.values(byView).some(view=>!view.snapshot))
  throw new Error('C80_R31_REVIEW_GRAPH_MISMATCH');
 let quarantined=false;
 const activeView=()=>{
  if(quarantined)return null;
  return Object.keys(byView).find(name=>byView[name].scene===mounted())??null;
 };
 return Object.freeze({
  normalScene:byView[first].scene,
  defaultView:first,
  views:Object.freeze(Object.keys(byView)),
  activeView,
  select(name){
   const current=activeView();
   if(!current||!Object.hasOwn(byView,name))return false;
   if(current===name)return true;
   const target=byView[name];
   const valid=()=>c80530RenderedSourceTreeUnchanged(target.scene,target.snapshot)&&
    resolveC80R31ReviewScene(gltf,authenticatedSha,target.role)?.scene===target.scene;
   if(!valid())return false;
   const outcome=c80R31AtomicReviewMount({
    mount,mounted,previous:byView[current].scene,target:target.scene,verifyTarget:valid,
   });
   if(!outcome.ok&&!outcome.restored){
    quarantined=true;
    throw new Error('C80_R31_REVIEW_ROLLBACK_UNVERIFIED',{cause:outcome.rollbackError});
   }
   return outcome.ok;
  },
 });
}

export function createC80R31ReviewRuntime({
 gltf,authenticatedSha,role,mount,mounted,
}){
 if(typeof mount!=='function'||typeof mounted!=='function')
  throw new Error('C80_R31_REVIEW_MOUNT_CONTRACT');
 const proof=resolveC80R31ReviewScene(gltf,authenticatedSha,role);
 if(!proof)throw new Error('C80_R31_REVIEW_SOURCE_MISMATCH');
 const {scene,sceneIndex,rootCount}=proof,json=gltf.parser.json;
 const cfg=C80_R31_REVIEW_ROLES[role];
 const snapshot=c80530SnapshotRenderedSourceTree(scene,rootCount);
 if(!snapshot)throw new Error('C80_R31_REVIEW_GRAPH_MISMATCH');
 let previous=null,active=false,disposed=false,quarantined=false;
 const live=()=>!disposed&&!quarantined&&
  gltf.scenes?.[sceneIndex]===scene&&
  c80530RenderedSourceTreeUnchanged(scene,snapshot)&&
  matchesRenderedScene(gltf,scene,sceneIndex,cfg)&&
  cfg.verify(json,authenticatedSha,sceneIndex);
 const quarantine=()=>{
  quarantined=true;disposed=true;active=false;previous=null;
 };
 return Object.freeze({
  role,sceneIndex,sourceSha256:authenticatedSha,
  sceneName:proof.sceneName,rootCount,
  stage:'WORK_TEST_HOST_HOLD',
  get available(){return !disposed&&!quarantined;},
  get active(){return active;},
  get quarantined(){return quarantined;},
  get selectedScene(){return quarantined?null:scene;},
  get sourceLinksBound(){return false;},
  get publicationAllowed(){return false;},
  get physicalHostVerified(){return false;},
  get productionWebGLVerified(){return false;},
  get humanReview(){return 'NOT_RUN';},
  get current(){return false;},
  get asBuilt(){return false;},
  /** Preview only after external authentication. Never called automatically. */
  preview(){
   if(active||!live())return null;
   let before;
   try{before=mounted();}catch{return null;}
   if(before===scene)return null;
   const outcome=c80R31AtomicReviewMount({
    mount,mounted,previous:before,target:scene,verifyTarget:live,
   });
   if(!outcome.ok){
    if(!outcome.restored){
     quarantine();
     throw new Error('C80_R31_REVIEW_ROLLBACK_UNVERIFIED',
      {cause:outcome.rollbackError});
    }
    return null;
   }
   previous=before;active=true;
   return Object.freeze({sceneIndex,role,stage:'WORK_TEST_HOST_HOLD'});
  },
  /** Restore the exact earlier mount; do not promote or retain this model. */
  restore(){
   if(disposed||quarantined||!active)return false;
   let found;
   try{found=mounted();}catch{quarantine();return false;}
   if(found!==scene){quarantine();return false;}
   const outcome=c80R31AtomicReviewMount({
    mount,mounted,previous:scene,target:previous,
   });
   if(!outcome.ok){
    if(!outcome.restored){
     quarantine();
     throw new Error('C80_R31_REVIEW_ROLLBACK_UNVERIFIED',
      {cause:outcome.rollbackError});
    }
    return false;
   }
   previous=null;active=false;
   return true;
  },
  dispose(){
   if(active)throw new Error('C80_R31_REVIEW_RESTORE_FIRST');
   disposed=true;
  },
 });
}
