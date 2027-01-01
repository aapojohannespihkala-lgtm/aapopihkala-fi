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
import {C80_R31_9E0B_SOURCE,C80_R31_9E0B_VIEWS,C80_R32H_SOURCE,C80_R32H_VIEWS,C80_R33_SOURCE,C80_R33_VIEWS,C80_R34_SOURCE,C80_R34_VIEWS,C80_R35_SOURCE,C80_R35_VIEWS,C80_R36_SOURCE,C80_R36_VIEWS,C80_R38_SOURCE,C80_R38_VIEWS,C80_R39_SOURCE,C80_R39_VIEWS,C80_R40_SOURCE,C80_R40_VIEWS,C80_R43_SOURCE,C80_R43_VIEWS,C80_R44_SOURCE,C80_R44_VIEWS,C80_R45_SOURCE,C80_R45_VIEWS,C80_R47_SOURCE,C80_R47_VIEWS,C80_R48_SOURCE,C80_R48_VIEWS,C80_R49_SOURCE,C80_R49_VIEWS,C80_R50_SOURCE,C80_R50_VIEWS,C80_R52_SOURCE,C80_R52_VIEWS,C80_R55_SOURCE,C80_R55_VIEWS,C80_R56_SOURCE,C80_R56_VIEWS,C80_R57_SOURCE,C80_R57_VIEWS,C80_R58_SOURCE,C80_R58_VIEWS,C80_R58_H17_H18_SOURCE,C80_R58_H17_H18_VIEWS,C80_R60_SOURCE,C80_R60_VIEWS,C80_R61_SOURCE,C80_R61_VIEWS,C80_R101_SOURCE,C80_R101_VIEWS,C80_R102_SOURCE,C80_R102_VIEWS,C80_R103_SOURCE,C80_R103_VIEWS,C80_R104_SOURCE,C80_R104_VIEWS,C80_R105_SOURCE,C80_R105_VIEWS,C80_R106_SOURCE,C80_R106_VIEWS,C80_R107_SOURCE,C80_R107_VIEWS,C80_R108_SOURCE,C80_R108_VIEWS,C80_R109_SOURCE,C80_R109_VIEWS,C80_R110_SOURCE,C80_R110_VIEWS,C80_R111_SOURCE,C80_R111_VIEWS,C80_R112_SOURCE,C80_R112_VIEWS,C80_R113_SOURCE,C80_R113_VIEWS,C80_R113L_SOURCE,C80_R113L_VIEWS,C80_R114_SOURCE,C80_R114_VIEWS,C80_R115_SOURCE,C80_R115_VIEWS,C80_R116_SOURCE,C80_R116_VIEWS,C80_R117_SOURCE,C80_R117_VIEWS,C80_R118_SOURCE,C80_R118_VIEWS,C80_R119_SOURCE,C80_R119_VIEWS,C80_R120_SOURCE,C80_R120_VIEWS,C80_R120L_SOURCE,C80_R120L_VIEWS,C80_R121_SOURCE,C80_R121_VIEWS,C80_R161_SOURCE,C80_R161_VIEWS,C80_R162_SOURCE,C80_R162_VIEWS,C80_R163_SOURCE,C80_R163_VIEWS,C80_R164_SOURCE,C80_R164_VIEWS,C80_R165_SOURCE,C80_R165_VIEWS,C80_R167_SOURCE,C80_R167_VIEWS,C80_R169_SOURCE,C80_R169_VIEWS,C80_R170_SOURCE,C80_R170_VIEWS,C80_R171_SOURCE,C80_R171_VIEWS,C80_R172_SOURCE,C80_R172_VIEWS,C80_R173_SOURCE,C80_R173_VIEWS,C80_R174_SOURCE,C80_R174_VIEWS,C80_R175_SOURCE,C80_R175_VIEWS,C80_R176_SOURCE,C80_R176_VIEWS,C80_R177_SOURCE,C80_R177_VIEWS,C80_R178_SOURCE,C80_R178_VIEWS,C80_R179_SOURCE,C80_R179_VIEWS,C80_R180_SOURCE,C80_R180_VIEWS,C80_R181_SOURCE,C80_R181_VIEWS,C80_R182_SOURCE,C80_R182_VIEWS,C80_R183_SOURCE,C80_R183_VIEWS,C80_R184_SOURCE,C80_R184_VIEWS,C80_R185_SOURCE,C80_R185_VIEWS,C80_R186_SOURCE,C80_R186_VIEWS,C80_R187_SOURCE,C80_R187_VIEWS,C80_R188D_SOURCE,C80_R188D_VIEWS,C80_R188E_SOURCE,C80_R188E_VIEWS,C80_R188F_SOURCE,C80_R188F_VIEWS,C80_R188G_SOURCE,C80_R188G_VIEWS,C80_R188H_SOURCE,C80_R188H_VIEWS,C80_R188I_SOURCE,C80_R188I_VIEWS,C80_R188P_SOURCE,C80_R188P_VIEWS,C80_R188R_SOURCE,C80_R188R_VIEWS,C80_R188T_SOURCE,C80_R188T_VIEWS,C80_R188U_SOURCE,C80_R188U_VIEWS,C80_R188V_SOURCE,C80_R188V_VIEWS,C80_R188W_SOURCE,C80_R188W_VIEWS,C80_R188X_SOURCE,C80_R188X_VIEWS,C80_R188Y_SOURCE,C80_R188Y_VIEWS,C80_R188Z_SOURCE,C80_R188Z_VIEWS,C80_R189A_SOURCE,C80_R189A_VIEWS,C80_R189B_SOURCE,C80_R189B_VIEWS,C80_R189C_SOURCE,C80_R189C_VIEWS,C80_R189D_SOURCE,C80_R189D_VIEWS,C80_R189E_SOURCE,C80_R189E_VIEWS,C80_R189F_SOURCE,C80_R189F_VIEWS,C80_R189G_SOURCE,C80_R189G_VIEWS,C80_R189H_SOURCE,C80_R189H_VIEWS,C80_R189I_SOURCE,C80_R189I_VIEWS,C80_R189J_SOURCE,C80_R189J_VIEWS,C80_R189K_SOURCE,C80_R189K_VIEWS,C80_R189L_SOURCE,C80_R189L_VIEWS,C80_R189M_SOURCE,C80_R189M_VIEWS,C80_R189N_SOURCE,C80_R189N_VIEWS,C80_R189O_SOURCE,C80_R189O_VIEWS,C80_R189P_SOURCE,C80_R189P_VIEWS,C80_R189Q_SOURCE,C80_R189Q_VIEWS,C80_R189R_SOURCE,C80_R189R_VIEWS,C80_R189S_SOURCE,C80_R189S_VIEWS,C80_R189T_SOURCE,C80_R189T_VIEWS,C80_R189U_SOURCE,C80_R189U_VIEWS,C80_R189V_SOURCE,C80_R189V_VIEWS,C80_R189W_SOURCE,C80_R189W_VIEWS,C80_R189X_SOURCE,C80_R189X_VIEWS,C80_R189Y_SOURCE,C80_R189Y_VIEWS,C80_R189Z_SOURCE,C80_R189Z_VIEWS,C80_R190A_SOURCE,C80_R190A_VIEWS,C80_R190B_SOURCE,C80_R190B_VIEWS,C80_R190C_SOURCE,C80_R190C_VIEWS,C80_R190D_SOURCE,C80_R190D_VIEWS,C80_R190E_SOURCE,C80_R190E_VIEWS,C80_R190F_SOURCE,C80_R190F_VIEWS,C80_R190G_SOURCE,C80_R190G_VIEWS,C80_R190H_SOURCE,C80_R190H_VIEWS,C80_R190I_SOURCE,C80_R190I_VIEWS,C80_R190J_SOURCE,C80_R190J_VIEWS,r31ViewerLayerSceneReceipt} from './privateModelC80R31ReviewRuntime.mjs';
import R101_LAYER_RECEIPT from './privateModelR101LayerFingerprints.json' with {type:'json'};
import R102_LAYER_RECEIPT from './privateModelR102LayerFingerprints.json' with {type:'json'};
import R103_LAYER_RECEIPT from './privateModelR103LayerFingerprints.json' with {type:'json'};
import R104_LAYER_RECEIPT from './privateModelR104LayerFingerprints.json' with {type:'json'};
import R105_LAYER_RECEIPT from './privateModelR105LayerFingerprints.json' with {type:'json'};
import R106_LAYER_RECEIPT from './privateModelR106LayerFingerprints.json' with {type:'json'};
import R107_LAYER_RECEIPT from './privateModelR107LayerFingerprints.json' with {type:'json'};
import R108_LAYER_RECEIPT from './privateModelR108LayerFingerprints.json' with {type:'json'};
import R109_LAYER_RECEIPT from './privateModelR109LayerFingerprints.json' with {type:'json'};
import R110_LAYER_RECEIPT from './privateModelR110LayerFingerprints.json' with {type:'json'};
import R111_LAYER_RECEIPT from './privateModelR111LayerFingerprints.json' with {type:'json'};
import R112_LAYER_RECEIPT from './privateModelR112LayerFingerprints.json' with {type:'json'};
import R113_LAYER_RECEIPT from './privateModelR113LayerFingerprints.json' with {type:'json'};
import R113L_LAYER_RECEIPT from './privateModelR113LLayerFingerprints.json' with {type:'json'};
import R114_LAYER_RECEIPT from './privateModelR114LayerFingerprints.json' with {type:'json'};
import R115_LAYER_RECEIPT from './privateModelR115LayerFingerprints.json' with {type:'json'};
import R116_LAYER_RECEIPT from './privateModelR116LayerFingerprints.json' with {type:'json'};
import R117_LAYER_RECEIPT from './privateModelR117LayerFingerprints.json' with {type:'json'};
import R118_LAYER_RECEIPT from './privateModelR118LayerFingerprints.json' with {type:'json'};
import R119_LAYER_RECEIPT from './privateModelR119LayerFingerprints.json' with {type:'json'};
import R120_LAYER_RECEIPT from './privateModelR120LayerFingerprints.json' with {type:'json'};
import R120L_LAYER_RECEIPT from './privateModelR120LLayerFingerprints.json' with {type:'json'};
import R121_LAYER_RECEIPT from './privateModelR121LayerFingerprints.json' with {type:'json'};
import R161_LAYER_RECEIPT from './privateModelR161LayerFingerprints.json' with {type:'json'};
import R162_LAYER_RECEIPT from './privateModelR162LayerFingerprints.json' with {type:'json'};
import R163_LAYER_RECEIPT from './privateModelR163LayerFingerprints.json' with {type:'json'};
import R164_LAYER_RECEIPT from './privateModelR164LayerFingerprints.json' with {type:'json'};
import R165_LAYER_RECEIPT from './privateModelR165LayerFingerprints.json' with {type:'json'};
import R167_LAYER_RECEIPT from './privateModelR167LayerFingerprints.json' with {type:'json'};
import R169_LAYER_RECEIPT from './privateModelR169LayerFingerprints.json' with {type:'json'};
import R170_LAYER_RECEIPT from './privateModelR170LayerFingerprints.json' with {type:'json'};
import R171_LAYER_RECEIPT from './privateModelR171LayerFingerprints.json' with {type:'json'};
import R172_LAYER_RECEIPT from './privateModelR172LayerFingerprints.json' with {type:'json'};
import R173_LAYER_RECEIPT from './privateModelR173LayerFingerprints.json' with {type:'json'};
import R174_LAYER_RECEIPT from './privateModelR174LayerFingerprints.json' with {type:'json'};
import R175_LAYER_RECEIPT from './privateModelR175LayerFingerprints.json' with {type:'json'};
import R176_LAYER_RECEIPT from './privateModelR176LayerFingerprints.json' with {type:'json'};
import R177_LAYER_RECEIPT from './privateModelR177LayerFingerprints.json' with {type:'json'};
import R178_LAYER_RECEIPT from './privateModelR178LayerFingerprints.json' with {type:'json'};
import R179_LAYER_RECEIPT from './privateModelR179LayerFingerprints.json' with {type:'json'};
import R180_LAYER_RECEIPT from './privateModelR180LayerFingerprints.json' with {type:'json'};
import R181_LAYER_RECEIPT from './privateModelR181LayerFingerprints.json' with {type:'json'};
import R182_LAYER_RECEIPT from './privateModelR182LayerFingerprints.json' with {type:'json'};
import R183_LAYER_RECEIPT from './privateModelR183LayerFingerprints.json' with {type:'json'};
import R184_LAYER_RECEIPT from './privateModelR184LayerFingerprints.json' with {type:'json'};
import R185_LAYER_RECEIPT from './privateModelR185LayerFingerprints.json' with {type:'json'};
import R186_LAYER_RECEIPT from './privateModelR186LayerFingerprints.json' with {type:'json'};
import R187_LAYER_RECEIPT from './privateModelR187LayerFingerprints.json' with {type:'json'};
import R188D_LAYER_RECEIPT from './privateModelR188dLayerFingerprints.json' with {type:'json'};
import R188E_LAYER_RECEIPT from './privateModelR188eLayerFingerprints.json' with {type:'json'};
import R188F_LAYER_RECEIPT from './privateModelR188fLayerFingerprints.json' with {type:'json'};
import R188G_LAYER_RECEIPT from './privateModelR188gLayerFingerprints.json' with {type:'json'};
import R188H_LAYER_RECEIPT from './privateModelR188hLayerFingerprints.json' with {type:'json'};
import R188I_LAYER_RECEIPT from './privateModelR188iLayerFingerprints.json' with {type:'json'};
import R188P_LAYER_RECEIPT from './privateModelR188pLayerFingerprints.json' with {type:'json'};
import R188R_LAYER_RECEIPT from './privateModelR188rLayerFingerprints.json' with {type:'json'};
import R188T_LAYER_RECEIPT from './privateModelR188tLayerFingerprints.json' with {type:'json'};
import R188U_LAYER_RECEIPT from './privateModelR188uLayerFingerprints.json' with {type:'json'};
import R188V_LAYER_RECEIPT from './privateModelR188vLayerFingerprints.json' with {type:'json'};
import R188W_LAYER_RECEIPT from './privateModelR188wLayerFingerprints.json' with {type:'json'};
import R188X_LAYER_RECEIPT from './privateModelR188xLayerFingerprints.json' with {type:'json'};
import R188Y_LAYER_RECEIPT from './privateModelR188yLayerFingerprints.json' with {type:'json'};
import R188Z_LAYER_RECEIPT from './privateModelR188zLayerFingerprints.json' with {type:'json'};
import R189A_LAYER_RECEIPT from './privateModelR189aLayerFingerprints.json' with {type:'json'};
import R189B_LAYER_RECEIPT from './privateModelR189bLayerFingerprints.json' with {type:'json'};
import R189C_LAYER_RECEIPT from './privateModelR189cLayerFingerprints.json' with {type:'json'};
import R189D_LAYER_RECEIPT from './privateModelR189dLayerFingerprints.json' with {type:'json'};
import R189E_LAYER_RECEIPT from './privateModelR189eLayerFingerprints.json' with {type:'json'};
import R189F_LAYER_RECEIPT from './privateModelR189fLayerFingerprints.json' with {type:'json'};
import R189G_LAYER_RECEIPT from './privateModelR189gLayerFingerprints.json' with {type:'json'};
import R189H_LAYER_RECEIPT from './privateModelR189hLayerFingerprints.json' with {type:'json'};
import R189I_LAYER_RECEIPT from './privateModelR189iLayerFingerprints.json' with {type:'json'};
import R189J_LAYER_RECEIPT from './privateModelR189jLayerFingerprints.json' with {type:'json'};
import R189K_LAYER_RECEIPT from './privateModelR189kLayerFingerprints.json' with {type:'json'};
import R189L_LAYER_RECEIPT from './privateModelR189lLayerFingerprints.json' with {type:'json'};
import R189M_LAYER_RECEIPT from './privateModelR189mLayerFingerprints.json' with {type:'json'};
import R189N_LAYER_RECEIPT from './privateModelR189nLayerFingerprints.json' with {type:'json'};
import R189O_LAYER_RECEIPT from './privateModelR189oLayerFingerprints.json' with {type:'json'};
import R189P_LAYER_RECEIPT from './privateModelR189pLayerFingerprints.json' with {type:'json'};
import R189Q_LAYER_RECEIPT from './privateModelR189qLayerFingerprints.json' with {type:'json'};
import R189R_LAYER_RECEIPT from './privateModelR189rLayerFingerprints.json' with {type:'json'};
import R189S_LAYER_RECEIPT from './privateModelR189sLayerFingerprints.json' with {type:'json'};
import R189T_LAYER_RECEIPT from './privateModelR189tLayerFingerprints.json' with {type:'json'};
import R189U_LAYER_RECEIPT from './privateModelR189uLayerFingerprints.json' with {type:'json'};
import R189V_LAYER_RECEIPT from './privateModelR189vLayerFingerprints.json' with {type:'json'};
import R189W_LAYER_RECEIPT from './privateModelR189wLayerFingerprints.json' with {type:'json'};
import R189X_LAYER_RECEIPT from './privateModelR189xLayerFingerprints.json' with {type:'json'};
import R189Y_LAYER_RECEIPT from './privateModelR189yLayerFingerprints.json' with {type:'json'};
import R189Z_LAYER_RECEIPT from './privateModelR189zLayerFingerprints.json' with {type:'json'};
import R190A_LAYER_RECEIPT from './privateModelR190aLayerFingerprints.json' with {type:'json'};
import R190B_LAYER_RECEIPT from './privateModelR190bLayerFingerprints.json' with {type:'json'};
import R190C_LAYER_RECEIPT from './privateModelR190cLayerFingerprints.json' with {type:'json'};
import R190D_LAYER_RECEIPT from './privateModelR190dLayerFingerprints.json' with {type:'json'};
import R190E_LAYER_RECEIPT from './privateModelR190eLayerFingerprints.json' with {type:'json'};
import R190F_LAYER_RECEIPT from './privateModelR190fLayerFingerprints.json' with {type:'json'};
import R190G_LAYER_RECEIPT from './privateModelR190gLayerFingerprints.json' with {type:'json'};
import R190H_LAYER_RECEIPT from './privateModelR190hLayerFingerprints.json' with {type:'json'};
import R190I_LAYER_RECEIPT from './privateModelR190iLayerFingerprints.json' with {type:'json'};
import R190J_LAYER_RECEIPT from './privateModelR190jLayerFingerprints.json' with {type:'json'};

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
const R44_SHA = C80_R44_SOURCE.glbSha256;
const R44 = Object.freeze(Object.fromEntries(Object.values(C80_R44_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R45_SHA = C80_R45_SOURCE.glbSha256;
const R45 = Object.freeze(Object.fromEntries(Object.values(C80_R45_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R47_SHA = C80_R47_SOURCE.glbSha256;
const R47 = Object.freeze(Object.fromEntries(Object.values(C80_R47_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R48_SHA = C80_R48_SOURCE.glbSha256;
const R48 = Object.freeze(Object.fromEntries(Object.values(C80_R48_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R49_SHA = C80_R49_SOURCE.glbSha256;
const R49 = Object.freeze(Object.fromEntries(Object.values(C80_R49_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R50_SHA = C80_R50_SOURCE.glbSha256;
const R50 = Object.freeze(Object.fromEntries(Object.values(C80_R50_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R52_SHA = C80_R52_SOURCE.glbSha256;
const R52 = Object.freeze(Object.fromEntries(Object.values(C80_R52_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R55_SHA = C80_R55_SOURCE.glbSha256;
const R55 = Object.freeze(Object.fromEntries(Object.values(C80_R55_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R56_SHA = C80_R56_SOURCE.glbSha256;
const R56 = Object.freeze(Object.fromEntries(Object.values(C80_R56_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R57_SHA = C80_R57_SOURCE.glbSha256;
const R57 = Object.freeze(Object.fromEntries(Object.values(C80_R57_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R58_SHA = C80_R58_SOURCE.glbSha256;
const R58 = Object.freeze(Object.fromEntries(Object.values(C80_R58_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R58_H17_H18_SHA = C80_R58_H17_H18_SOURCE.glbSha256;
const R58_H17_H18 = Object.freeze(Object.fromEntries(Object.values(C80_R58_H17_H18_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R60_SHA = C80_R60_SOURCE.glbSha256;
const R60 = Object.freeze(Object.fromEntries(Object.values(C80_R60_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R61_SHA = C80_R61_SOURCE.glbSha256;
const R61 = Object.freeze(Object.fromEntries(Object.values(C80_R61_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R101_SHA = C80_R101_SOURCE.glbSha256;
const R101 = Object.freeze(Object.fromEntries(Object.values(C80_R101_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R102_SHA = C80_R102_SOURCE.glbSha256;
const R102 = Object.freeze(Object.fromEntries(Object.values(C80_R102_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R103_SHA = C80_R103_SOURCE.glbSha256;
const R103 = Object.freeze(Object.fromEntries(Object.values(C80_R103_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R104_SHA = C80_R104_SOURCE.glbSha256;
const R104 = Object.freeze(Object.fromEntries(Object.values(C80_R104_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R105_SHA = C80_R105_SOURCE.glbSha256;
const R105 = Object.freeze(Object.fromEntries(Object.values(C80_R105_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R106_SHA = C80_R106_SOURCE.glbSha256;
const R106 = Object.freeze(Object.fromEntries(Object.values(C80_R106_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R107_SHA = C80_R107_SOURCE.glbSha256;
const R107 = Object.freeze(Object.fromEntries(Object.values(C80_R107_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R108_SHA = C80_R108_SOURCE.glbSha256;
const R108 = Object.freeze(Object.fromEntries(Object.values(C80_R108_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R109_SHA = C80_R109_SOURCE.glbSha256;
const R109 = Object.freeze(Object.fromEntries(Object.values(C80_R109_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R110_SHA = C80_R110_SOURCE.glbSha256;
const R110 = Object.freeze(Object.fromEntries(Object.values(C80_R110_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R111_SHA = C80_R111_SOURCE.glbSha256;
const R111 = Object.freeze(Object.fromEntries(Object.values(C80_R111_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R112_SHA = C80_R112_SOURCE.glbSha256;
const R112 = Object.freeze(Object.fromEntries(Object.values(C80_R112_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R113_SHA = C80_R113_SOURCE.glbSha256;
const R113 = Object.freeze(Object.fromEntries(Object.values(C80_R113_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R113L_SHA = C80_R113L_SOURCE.glbSha256;
const R113L = Object.freeze(Object.fromEntries(Object.values(C80_R113L_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R114_SHA = C80_R114_SOURCE.glbSha256;
const R114 = Object.freeze(Object.fromEntries(Object.values(C80_R114_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R115_SHA = C80_R115_SOURCE.glbSha256;
const R115 = Object.freeze(Object.fromEntries(Object.values(C80_R115_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R116_SHA = C80_R116_SOURCE.glbSha256;
const R116 = Object.freeze(Object.fromEntries(Object.values(C80_R116_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R117_SHA = C80_R117_SOURCE.glbSha256;
const R117 = Object.freeze(Object.fromEntries(Object.values(C80_R117_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R118_SHA = C80_R118_SOURCE.glbSha256;
const R118 = Object.freeze(Object.fromEntries(Object.values(C80_R118_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R119_SHA = C80_R119_SOURCE.glbSha256;
const R119 = Object.freeze(Object.fromEntries(Object.values(C80_R119_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R120_SHA = C80_R120_SOURCE.glbSha256;
const R120 = Object.freeze(Object.fromEntries(Object.values(C80_R120_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R120L_SHA = C80_R120L_SOURCE.glbSha256;
const R120L = Object.freeze(Object.fromEntries(Object.values(C80_R120L_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R121_SHA = C80_R121_SOURCE.glbSha256;
const R121 = Object.freeze(Object.fromEntries(Object.values(C80_R121_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R161_SHA = C80_R161_SOURCE.glbSha256;
const R161 = Object.freeze(Object.fromEntries(Object.values(C80_R161_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R162_SHA = C80_R162_SOURCE.glbSha256;
const R162 = Object.freeze(Object.fromEntries(Object.values(C80_R162_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R163_SHA = C80_R163_SOURCE.glbSha256;
const R163 = Object.freeze(Object.fromEntries(Object.values(C80_R163_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R164_SHA = C80_R164_SOURCE.glbSha256;
const R164 = Object.freeze(Object.fromEntries(Object.values(C80_R164_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R165_SHA = C80_R165_SOURCE.glbSha256;
const R165 = Object.freeze(Object.fromEntries(Object.values(C80_R165_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R167_SHA = C80_R167_SOURCE.glbSha256;
const R167 = Object.freeze(Object.fromEntries(Object.values(C80_R167_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R169_SHA = C80_R169_SOURCE.glbSha256;
const R169 = Object.freeze(Object.fromEntries(Object.values(C80_R169_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R170_SHA = C80_R170_SOURCE.glbSha256;
const R170 = Object.freeze(Object.fromEntries(Object.values(C80_R170_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R171_SHA = C80_R171_SOURCE.glbSha256;
const R171 = Object.freeze(Object.fromEntries(Object.values(C80_R171_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R172_SHA = C80_R172_SOURCE.glbSha256;
const R172 = Object.freeze(Object.fromEntries(Object.values(C80_R172_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R173_SHA = C80_R173_SOURCE.glbSha256;
const R173 = Object.freeze(Object.fromEntries(Object.values(C80_R173_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R174_SHA = C80_R174_SOURCE.glbSha256;
const R174 = Object.freeze(Object.fromEntries(Object.values(C80_R174_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R175_SHA = C80_R175_SOURCE.glbSha256;
const R175 = Object.freeze(Object.fromEntries(Object.values(C80_R175_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R176_SHA = C80_R176_SOURCE.glbSha256;
const R176 = Object.freeze(Object.fromEntries(Object.values(C80_R176_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R177_SHA = C80_R177_SOURCE.glbSha256;
const R177 = Object.freeze(Object.fromEntries(Object.values(C80_R177_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R178_SHA = C80_R178_SOURCE.glbSha256;
const R178 = Object.freeze(Object.fromEntries(Object.values(C80_R178_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R179_SHA = C80_R179_SOURCE.glbSha256;
const R179 = Object.freeze(Object.fromEntries(Object.values(C80_R179_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R180_SHA = C80_R180_SOURCE.glbSha256;
const R180 = Object.freeze(Object.fromEntries(Object.values(C80_R180_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R181_SHA = C80_R181_SOURCE.glbSha256;
const R181 = Object.freeze(Object.fromEntries(Object.values(C80_R181_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R182_SHA = C80_R182_SOURCE.glbSha256;
const R182 = Object.freeze(Object.fromEntries(Object.values(C80_R182_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R183_SHA = C80_R183_SOURCE.glbSha256;
const R183 = Object.freeze(Object.fromEntries(Object.values(C80_R183_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R184_SHA = C80_R184_SOURCE.glbSha256;
const R184 = Object.freeze(Object.fromEntries(Object.values(C80_R184_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R185_SHA = C80_R185_SOURCE.glbSha256;
const R185 = Object.freeze(Object.fromEntries(Object.values(C80_R185_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R186_SHA = C80_R186_SOURCE.glbSha256;
const R186 = Object.freeze(Object.fromEntries(Object.values(C80_R186_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R187_SHA = C80_R187_SOURCE.glbSha256;
const R187 = Object.freeze(Object.fromEntries(Object.values(C80_R187_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R188D_SHA = C80_R188D_SOURCE.glbSha256;
const R188D = Object.freeze(Object.fromEntries(Object.values(C80_R188D_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R188E_SHA = C80_R188E_SOURCE.glbSha256;
const R188E = Object.freeze(Object.fromEntries(Object.values(C80_R188E_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R188F_SHA = C80_R188F_SOURCE.glbSha256;
const R188F = Object.freeze(Object.fromEntries(Object.values(C80_R188F_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R188G_SHA = C80_R188G_SOURCE.glbSha256;
const R188G = Object.freeze(Object.fromEntries(Object.values(C80_R188G_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R188H_SHA = C80_R188H_SOURCE.glbSha256;
const R188H = Object.freeze(Object.fromEntries(Object.values(C80_R188H_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R188I_SHA = C80_R188I_SOURCE.glbSha256;
const R188I = Object.freeze(Object.fromEntries(Object.values(C80_R188I_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R188P_SHA = C80_R188P_SOURCE.glbSha256;
const R188P = Object.freeze(Object.fromEntries(Object.values(C80_R188P_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R188R_SHA = C80_R188R_SOURCE.glbSha256;
const R188R = Object.freeze(Object.fromEntries(Object.values(C80_R188R_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R188T_SHA = C80_R188T_SOURCE.glbSha256;
const R188T = Object.freeze(Object.fromEntries(Object.values(C80_R188T_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R188U_SHA = C80_R188U_SOURCE.glbSha256;
const R188U = Object.freeze(Object.fromEntries(Object.values(C80_R188U_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R188V_SHA = C80_R188V_SOURCE.glbSha256;
const R188V = Object.freeze(Object.fromEntries(Object.values(C80_R188V_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R188W_SHA = C80_R188W_SOURCE.glbSha256;
const R188W = Object.freeze(Object.fromEntries(Object.values(C80_R188W_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R188X_SHA = C80_R188X_SOURCE.glbSha256;
const R188X = Object.freeze(Object.fromEntries(Object.values(C80_R188X_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R188Y_SHA = C80_R188Y_SOURCE.glbSha256;
const R188Y = Object.freeze(Object.fromEntries(Object.values(C80_R188Y_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R188Z_SHA = C80_R188Z_SOURCE.glbSha256;
const R188Z = Object.freeze(Object.fromEntries(Object.values(C80_R188Z_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189A_SHA = C80_R189A_SOURCE.glbSha256;
const R189A = Object.freeze(Object.fromEntries(Object.values(C80_R189A_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189B_SHA = C80_R189B_SOURCE.glbSha256;
const R189B = Object.freeze(Object.fromEntries(Object.values(C80_R189B_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189C_SHA = C80_R189C_SOURCE.glbSha256;
const R189C = Object.freeze(Object.fromEntries(Object.values(C80_R189C_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189D_SHA = C80_R189D_SOURCE.glbSha256;
const R189D = Object.freeze(Object.fromEntries(Object.values(C80_R189D_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189E_SHA = C80_R189E_SOURCE.glbSha256;
const R189E = Object.freeze(Object.fromEntries(Object.values(C80_R189E_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189F_SHA = C80_R189F_SOURCE.glbSha256;
const R189F = Object.freeze(Object.fromEntries(Object.values(C80_R189F_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189G_SHA = C80_R189G_SOURCE.glbSha256;
const R189G = Object.freeze(Object.fromEntries(Object.values(C80_R189G_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189H_SHA = C80_R189H_SOURCE.glbSha256;
const R189H = Object.freeze(Object.fromEntries(Object.values(C80_R189H_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189I_SHA = C80_R189I_SOURCE.glbSha256;
const R189I = Object.freeze(Object.fromEntries(Object.values(C80_R189I_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189J_SHA = C80_R189J_SOURCE.glbSha256;
const R189J = Object.freeze(Object.fromEntries(Object.values(C80_R189J_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189K_SHA = C80_R189K_SOURCE.glbSha256;
const R189K = Object.freeze(Object.fromEntries(Object.values(C80_R189K_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189L_SHA = C80_R189L_SOURCE.glbSha256;
const R189L = Object.freeze(Object.fromEntries(Object.values(C80_R189L_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189M_SHA = C80_R189M_SOURCE.glbSha256;
const R189M = Object.freeze(Object.fromEntries(Object.values(C80_R189M_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189N_SHA = C80_R189N_SOURCE.glbSha256;
const R189N = Object.freeze(Object.fromEntries(Object.values(C80_R189N_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189O_SHA = C80_R189O_SOURCE.glbSha256;
const R189O = Object.freeze(Object.fromEntries(Object.values(C80_R189O_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189P_SHA = C80_R189P_SOURCE.glbSha256;
const R189P = Object.freeze(Object.fromEntries(Object.values(C80_R189P_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189Q_SHA = C80_R189Q_SOURCE.glbSha256;
const R189Q = Object.freeze(Object.fromEntries(Object.values(C80_R189Q_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189R_SHA = C80_R189R_SOURCE.glbSha256;
const R189R = Object.freeze(Object.fromEntries(Object.values(C80_R189R_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189S_SHA = C80_R189S_SOURCE.glbSha256;
const R189S = Object.freeze(Object.fromEntries(Object.values(C80_R189S_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189T_SHA = C80_R189T_SOURCE.glbSha256;
const R189T = Object.freeze(Object.fromEntries(Object.values(C80_R189T_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189U_SHA = C80_R189U_SOURCE.glbSha256;
const R189U = Object.freeze(Object.fromEntries(Object.values(C80_R189U_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189V_SHA = C80_R189V_SOURCE.glbSha256;
const R189V = Object.freeze(Object.fromEntries(Object.values(C80_R189V_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189W_SHA = C80_R189W_SOURCE.glbSha256;
const R189W = Object.freeze(Object.fromEntries(Object.values(C80_R189W_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189X_SHA = C80_R189X_SOURCE.glbSha256;
const R189X = Object.freeze(Object.fromEntries(Object.values(C80_R189X_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189Y_SHA = C80_R189Y_SOURCE.glbSha256;
const R189Y = Object.freeze(Object.fromEntries(Object.values(C80_R189Y_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R189Z_SHA = C80_R189Z_SOURCE.glbSha256;
const R189Z = Object.freeze(Object.fromEntries(Object.values(C80_R189Z_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R190A_SHA = C80_R190A_SOURCE.glbSha256;
const R190A = Object.freeze(Object.fromEntries(Object.values(C80_R190A_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R190B_SHA = C80_R190B_SOURCE.glbSha256;
const R190B = Object.freeze(Object.fromEntries(Object.values(C80_R190B_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R190C_SHA = C80_R190C_SOURCE.glbSha256;
const R190C = Object.freeze(Object.fromEntries(Object.values(C80_R190C_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R190D_SHA = C80_R190D_SOURCE.glbSha256;
const R190D = Object.freeze(Object.fromEntries(Object.values(C80_R190D_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R190E_SHA = C80_R190E_SOURCE.glbSha256;
const R190E = Object.freeze(Object.fromEntries(Object.values(C80_R190E_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R190F_SHA = C80_R190F_SOURCE.glbSha256;
const R190F = Object.freeze(Object.fromEntries(Object.values(C80_R190F_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R190G_SHA = C80_R190G_SOURCE.glbSha256;
const R190G = Object.freeze(Object.fromEntries(Object.values(C80_R190G_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R190H_SHA = C80_R190H_SOURCE.glbSha256;
const R190H = Object.freeze(Object.fromEntries(Object.values(C80_R190H_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R190I_SHA = C80_R190I_SOURCE.glbSha256;
const R190I = Object.freeze(Object.fromEntries(Object.values(C80_R190I_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R190J_SHA = C80_R190J_SOURCE.glbSha256;
const R190J = Object.freeze(Object.fromEntries(Object.values(C80_R190J_VIEWS).map(view =>
  [view.sceneIndex, {floor:view.floor,glazing:'CLOSED',cutaway:false}])));
const R32H_FAMILY_SHA = sha => sha===R32H_SHA || sha===R33_SHA || sha===R34_SHA || sha===R35_SHA || sha===R36_SHA || sha===R38_SHA || sha===R39_SHA || sha===R40_SHA || sha===R43_SHA || sha===R44_SHA || sha===R45_SHA || sha===R47_SHA || sha===R48_SHA || sha===R49_SHA || sha===R50_SHA || sha===R52_SHA || sha===R55_SHA || sha===R56_SHA || sha===R57_SHA || sha===R58_SHA || sha===R58_H17_H18_SHA || sha===R60_SHA || sha===R61_SHA || sha===R101_SHA || sha===R102_SHA || sha===R103_SHA || sha===R104_SHA || sha===R105_SHA || sha===R106_SHA || sha===R107_SHA || sha===R108_SHA || sha===R109_SHA || sha===R110_SHA || sha===R111_SHA || sha===R112_SHA || sha===R113_SHA || sha===R113L_SHA || sha===R114_SHA || sha===R115_SHA || sha===R116_SHA || sha===R117_SHA || sha===R118_SHA || sha===R119_SHA || sha===R120_SHA || sha===R120L_SHA || sha===R121_SHA || sha===R161_SHA || sha===R162_SHA || sha===R163_SHA || sha===R164_SHA || sha===R165_SHA || sha===R167_SHA || sha===R169_SHA || sha===R170_SHA || sha===R171_SHA || sha===R172_SHA || sha===R173_SHA || sha===R174_SHA || sha===R175_SHA || sha===R176_SHA || sha===R177_SHA || sha===R178_SHA || sha===R179_SHA || sha===R180_SHA || sha===R181_SHA || sha===R182_SHA || sha===R183_SHA || sha===R184_SHA || sha===R185_SHA || sha===R186_SHA || sha===R187_SHA || sha===R188D_SHA || sha===R188E_SHA || sha===R188F_SHA || sha===R188G_SHA || sha===R188H_SHA || sha===R188I_SHA || sha===R188P_SHA || sha===R188R_SHA || sha===R188T_SHA || sha===R188U_SHA || sha===R188V_SHA || sha===R188W_SHA || sha===R188X_SHA || sha===R188Y_SHA || sha===R188Z_SHA || sha===R189A_SHA || sha===R189B_SHA || sha===R189C_SHA || sha===R189D_SHA || sha===R189E_SHA || sha===R189F_SHA || sha===R189G_SHA || sha===R189H_SHA || sha===R189I_SHA || sha===R189J_SHA || sha===R189K_SHA || sha===R189L_SHA || sha===R189M_SHA || sha===R189N_SHA || sha===R189O_SHA || sha===R189P_SHA || sha===R189Q_SHA || sha===R189R_SHA || sha===R189S_SHA || sha===R189T_SHA || sha===R189U_SHA || sha===R189V_SHA || sha===R189W_SHA || sha===R189X_SHA || sha===R189Y_SHA || sha===R189Z_SHA || sha===R190A_SHA || sha===R190B_SHA || sha===R190C_SHA || sha===R190D_SHA || sha===R190E_SHA || sha===R190F_SHA || sha===R190G_SHA || sha===R190H_SHA || sha===R190I_SHA || sha===R190J_SHA;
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
// R44: the roof step 13362 moved 1.3 mm off the roof plane (COW 14418) inside the COW roof group 14510.
const R44_ROOF = Object.freeze({root:14510,rootFnv:'de390be1',parts:Object.freeze(Object.fromEntries(
  [...Object.entries(R35_ROOF.parts).filter(([n])=>n!=='13362'),['14418','4cd39963']]))});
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
  // R44: coplanar layers moved 1.3 mm (model QA) and their COW ancestors keep the receipt identity of
  // the node they copy (exact own name/fingerprint; generated from the R44 GLB, R44_cowOfNode extras).
  [R44_SHA]: Object.freeze({...R35_COW_ALIASES,
    14382: Object.freeze({orig:8199,fnv:'508f0d5d',name:'C80R2_V20_D2F_PW26_PINK_WEST_WALL_CONTINUOUS_Y0P025_5P05__R43_OFFSET_NO_ZFIGHT'}),
  14421: Object.freeze({orig:9762,fnv:"92a706d2",name:"V62_K17_LONG_WALL_105_ROOM_FACE_FIXED_STAIRS_FLUSH_WITH_CAP__R44_OFFSET_NO_ZFIGHT"}),
  14422: Object.freeze({orig:6564,fnv:"b9681787",name:"C80R2_INTEGRATED_K11R2_D2F_DARK_GRAPHITE_PHOTO_CURRENT_FLOOR_EXACT_SOURCE_GEOMETRY__R44_OFFSET_NO_ZFIGHT"}),
  14423: Object.freeze({orig:6431,fnv:"f9e987bf",name:"HI07_C80R1_007_D2F_BEDROOM_NORTH_APERTURED_FACADE_FACE_WORK_TEST__SCENE_1__C80_043_WHITE_SC41__IN_44SCENE_2F__REBASED_IN_WP6WP8G3_46SCENE_6431__R44_OFFSET_NO_ZFIGHT"}),
  14424: Object.freeze({orig:10566,fnv:"82b53832",name:"C80_012_1F_V4_PHOTO_4NOV_WORLD_HOST_01_OPENING_REVEAL_TOP__V4_PHOTO_RATIO_WORK_ASSUMPTION__REB_V69P12R1__R44_OFFSET_NO_ZFIGHT"}),
  14425: Object.freeze({orig:9004,fnv:"6eb90fd6",name:"HJ3_GRAY_PAVERS_7x3_G1_DRAPED_V29_HJ3V2_WORK_TEST__R44_OFFSET_NO_ZFIGHT"}),
  14426: Object.freeze({orig:9277,fnv:"d557f2f2",name:"C80R2_V34_PLINTH_PALE_BLUE_RECESSED_25MM_BEHIND_CLADDING__R44_OFFSET_NO_ZFIGHT"}),
  14428: Object.freeze({orig:9272,fnv:"3c7854eb",name:"C80R2_V34_D1F_NORTH_ENTRY_EAST_SIDE_WALL_WHITE_VERTICAL_BOARDS_MIRROR_OF_HJ2__R44_OFFSET_NO_ZFIGHT"}),
  14430: Object.freeze({orig:5880,fnv:"b1c96e3c",name:"R22_K2_COW_HI20_WP3_C80-020_X0_WEST_ENDWALL_220MM_OPTIN_24__R44_OFFSET_NO_ZFIGHT",mesh:5084}),
  14434: Object.freeze({orig:10875,fnv:"55e40b73",name:"R9_RIGHT_RETURN_GREY_GROUT_BASE_PANEL_WORK_ASSUMED_V16_DARK__R44_OFFSET_NO_ZFIGHT"}),
  14435: Object.freeze({orig:10850,fnv:"6619692e",name:"HOB32_OWNER2026_ISLAND_LIGHT_COUNTER_COW_BOTH_V17_SOLID_V20_V51_WT_ONLY_COW__R44_OFFSET_NO_ZFIGHT"}),
  14436: Object.freeze({orig:9764,fnv:"42fab6ce",name:"V62_K17_SHORT_WALL_25_WITH_CAP_LIP45_PRESERVED__R44_OFFSET_NO_ZFIGHT"}),
  14437: Object.freeze({orig:9393,fnv:"48166a21",name:"V49_D1F_RIGHT_WHITE_CASING_52MM_SOURCE_ONLY_MOVED_TO_Z5112__R44_OFFSET_NO_ZFIGHT",mesh:4671}),
  14439: Object.freeze({orig:10968,fnv:"e85d1355",name:"V52_HIGH4_4_RUOKAKAAPPI_B_SOKKEL_100MM_EST__R44_OFFSET_NO_ZFIGHT"}),
  14440: Object.freeze({orig:10962,fnv:"a7f369e8",name:"V52_HIGH4_3_RUOKAKAAPPI_A_SOKKEL_100MM_EST__R44_OFFSET_NO_ZFIGHT"}),
  14441: Object.freeze({orig:10956,fnv:"0d8d8153",name:"V52_HIGH4_2_JAAKAAPPI_SOKKEL_100MM_EST__R44_OFFSET_NO_ZFIGHT"}),
  14442: Object.freeze({orig:10949,fnv:"608035b5",name:"V52_HIGH4_1_PAKASTIN_SOKKEL_100MM_EST__R44_OFFSET_NO_ZFIGHT"}),
  14443: Object.freeze({orig:10790,fnv:"d3d994c2",name:"H1911_4_SHRUNK_CENTER_DRAWER_10790__R44_OFFSET_NO_ZFIGHT",mesh:4781,building:true}),
  14444: Object.freeze({orig:10789,fnv:"85abcca0",name:"H1911_4_SHRUNK_CENTER_DRAWER_10789__R44_OFFSET_NO_ZFIGHT",mesh:4780,building:true}),
  14445: Object.freeze({orig:10788,fnv:"46e3a953",name:"H1911_4_SHRUNK_CENTER_DRAWER_10788__R44_OFFSET_NO_ZFIGHT",mesh:4779,building:true}),
  14446: Object.freeze({orig:10785,fnv:"fa618feb",name:"V84_D2F_ISLAND_LIVING_DOOR3_600_UPPER_140__R44_OFFSET_NO_ZFIGHT"}),
  14447: Object.freeze({orig:10784,fnv:"2c8a6998",name:"V84_D2F_ISLAND_LIVING_DOOR3_600_MIDDLE_300__R44_OFFSET_NO_ZFIGHT"}),
  14448: Object.freeze({orig:10783,fnv:"348ce1ce",name:"V84_D2F_ISLAND_LIVING_DOOR3_600_LOWER_300__R44_OFFSET_NO_ZFIGHT"}),
  14449: Object.freeze({orig:10780,fnv:"ee5fc424",name:"V84_D2F_ISLAND_LIVING_DOOR2_600_UPPER_140__R44_OFFSET_NO_ZFIGHT"}),
  14450: Object.freeze({orig:10779,fnv:"68e89bbe",name:"V84_D2F_ISLAND_LIVING_DOOR2_600_MIDDLE_300__R44_OFFSET_NO_ZFIGHT"}),
  14451: Object.freeze({orig:10778,fnv:"2ca4585a",name:"V84_D2F_ISLAND_LIVING_DOOR2_600_LOWER_300__R44_OFFSET_NO_ZFIGHT"}),
  14452: Object.freeze({orig:10775,fnv:"f30a5089",name:"V84_D2F_ISLAND_LIVING_DOOR1_600_UPPER_140__R44_OFFSET_NO_ZFIGHT"}),
  14453: Object.freeze({orig:10774,fnv:"74a7508a",name:"V84_D2F_ISLAND_LIVING_DOOR1_600_MIDDLE_300__R44_OFFSET_NO_ZFIGHT"}),
  14454: Object.freeze({orig:10773,fnv:"ababaa70",name:"V84_D2F_ISLAND_LIVING_DOOR1_600_LOWER_300__R44_OFFSET_NO_ZFIGHT"}),
  14455: Object.freeze({orig:11011,fnv:"d41b6600",name:"C80R2_V69_P12_OPTIN__V59P8_DARK_COUNTER_R12_FROM_NODE_9909__R44_OFFSET_NO_ZFIGHT"}),
  14456: Object.freeze({orig:10973,fnv:"dfdbc93b",name:"K9_RUOKAKAAPPI_B_PANEL_3_595W_TO_592P5W_2P5MM_JOINT_COW__R44_OFFSET_NO_ZFIGHT",mesh:3352,building:true}),
  14457: Object.freeze({orig:10972,fnv:"a1626ddd",name:"K9_RUOKAKAAPPI_B_PANEL_2_595W_TO_592P5W_2P5MM_JOINT_COW__R44_OFFSET_NO_ZFIGHT",mesh:3352,building:true}),
  14458: Object.freeze({orig:10971,fnv:"ae570bea",name:"K9_RUOKAKAAPPI_B_PANEL_1_595W_TO_592P5W_2P5MM_JOINT_COW__R44_OFFSET_NO_ZFIGHT",mesh:3352,building:true}),
  14459: Object.freeze({orig:10967,fnv:"ec8426cf",name:"K9_RUOKAKAAPPI_A_PANEL_3_595W_TO_592P5W_2P5MM_JOINT_COW__R44_OFFSET_NO_ZFIGHT",mesh:3352,building:true}),
  14460: Object.freeze({orig:10966,fnv:"0ed430b7",name:"K9_RUOKAKAAPPI_A_PANEL_2_595W_TO_592P5W_2P5MM_JOINT_COW__R44_OFFSET_NO_ZFIGHT",mesh:3352,building:true}),
  14461: Object.freeze({orig:10965,fnv:"9784671a",name:"K9_RUOKAKAAPPI_A_PANEL_1_595W_TO_592P5W_2P5MM_JOINT_COW__R44_OFFSET_NO_ZFIGHT",mesh:3352,building:true}),
  14462: Object.freeze({orig:10961,fnv:"01f47b1c",name:"K9_JAAKAAPPI_PANEL_3_595W_TO_592P5W_2P5MM_JOINT_COW__R44_OFFSET_NO_ZFIGHT",mesh:3352,building:true}),
  14463: Object.freeze({orig:10960,fnv:"c5349f6a",name:"K9_JAAKAAPPI_PANEL_2_595W_TO_592P5W_2P5MM_JOINT_COW__R44_OFFSET_NO_ZFIGHT",mesh:3352,building:true}),
  14464: Object.freeze({orig:10959,fnv:"0290cd12",name:"K9_JAAKAAPPI_PANEL_1_595W_TO_592P5W_2P5MM_JOINT_COW__R44_OFFSET_NO_ZFIGHT",mesh:3352,building:true}),
  14465: Object.freeze({orig:10955,fnv:"8e467ea8",name:"K9_PAKASTIN_PANEL_3_595W_TO_592P5W_2P5MM_JOINT_COW__R44_OFFSET_NO_ZFIGHT",mesh:3352,building:true}),
  14466: Object.freeze({orig:10954,fnv:"132e8934",name:"K9_PAKASTIN_PANEL_2_595W_TO_592P5W_2P5MM_JOINT_COW__R44_OFFSET_NO_ZFIGHT",mesh:3352,building:true}),
  14467: Object.freeze({orig:10953,fnv:"aafb2bdd",name:"K9_PAKASTIN_PANEL_1_595W_TO_592P5W_2P5MM_JOINT_COW__R44_OFFSET_NO_ZFIGHT",mesh:3352,building:true}),
  14468: Object.freeze({orig:9911,fnv:"7d0484a6",name:"HL1_V35_WC_FLOOR_FROM_NODE9331__KATTO5_IV125_FINISH_APERTURE_WORK_TEST_HOST_HOLD__R44_OFFSET_NO_ZFIGHT",mesh:5305,building:true}),
  14469: Object.freeze({orig:8729,fnv:"1699da1b",name:"D_TERRACE_WORK_DC_SCREEN_POST_1_V15_WORK_TEST_V7BROWN_V8_V27_SCREEN_UPPER_AND_BAYS_MINUS220_FIXED_FOOTINGS__R44_OFFSET_NO_ZFIGHT"}),
  14470: Object.freeze({orig:7350,fnv:"a02548bb",name:"K9_SC14_D2F_BALCONY_2015_WORK_PROXY_OUT_SIDE_R_V7BROWN_V8__R44_OFFSET_NO_ZFIGHT"}),
  14471: Object.freeze({orig:7349,fnv:"61f65378",name:"K9_SC14_D2F_BALCONY_2015_WORK_PROXY_OUT_SIDE_L_V7BROWN_V8__R44_OFFSET_NO_ZFIGHT"}),
  14472: Object.freeze({orig:7602,fnv:"38661fba",name:"K9_SC14_D1F_TERRACE_WORK_PROXY_OUT_TOP_V7BROWN_V8_V9_PHOTO_POS__R44_OFFSET_NO_ZFIGHT"}),
  14473: Object.freeze({orig:7601,fnv:"857e3164",name:"K9_SC14_D1F_TERRACE_WORK_PROXY_OUT_SIDE_R_V7BROWN_V8_V9_PHOTO_POS__R44_OFFSET_NO_ZFIGHT"}),
  14474: Object.freeze({orig:7600,fnv:"b6427be6",name:"K9_SC14_D1F_TERRACE_WORK_PROXY_OUT_SIDE_L_V7BROWN_V8_V9_PHOTO_POS__R44_OFFSET_NO_ZFIGHT"}),
  14475: Object.freeze({orig:2514,fnv:"da1e509b",name:"K9_SC14_D2F_BALCONY_2015_WORK_PROXY_IN_SIDE_R__R44_OFFSET_NO_ZFIGHT"}),
  14476: Object.freeze({orig:2513,fnv:"58287f7a",name:"K9_SC14_D2F_BALCONY_2015_WORK_PROXY_IN_SIDE_L__R44_OFFSET_NO_ZFIGHT"}),
  14477: Object.freeze({orig:7608,fnv:"31f53099",name:"K9_SC14_D1F_TERRACE_WORK_PROXY_IN_TOP_V9_PHOTO_POS__R44_OFFSET_NO_ZFIGHT"}),
  14478: Object.freeze({orig:7607,fnv:"229464cb",name:"K9_SC14_D1F_TERRACE_WORK_PROXY_IN_SIDE_R_V9_PHOTO_POS__R44_OFFSET_NO_ZFIGHT"}),
  14479: Object.freeze({orig:7606,fnv:"d531d3a8",name:"K9_SC14_D1F_TERRACE_WORK_PROXY_IN_SIDE_L_V9_PHOTO_POS__R44_OFFSET_NO_ZFIGHT"}),
  14480: Object.freeze({orig:10563,fnv:"9b7acf3c",name:"C80_012_1F_V4_PHOTO_4NOV_WORLD_HOST_01_OPENING_REVEAL_BOTTOM__V4_PHOTO_RATIO_WORK_ASSUMPTION__REB_V69P12R1__R44_OFFSET_NO_ZFIGHT"}),
  14481: Object.freeze({orig:8893,fnv:"e2db8b53",name:"HJ2_D1F_STORAGE_EAST_WHITE_VERTICAL_BOARDS_SOURCE_CLIPPED__R44_OFFSET_NO_ZFIGHT"}),
  14482: Object.freeze({orig:8698,fnv:"2b213e82",name:"K15_DECK_X022_K7B_WESTEDGE_D_TERRACE_WORK_DECK_BOARD_04_V13_FULL_LSTEP_BRIDGE_CLONE_V14_MEASURED_ALT_V16_DECK_28_WORK_ASSUMED_28BOARDS_V16D_WALL_JOIN_PROXY_V7BROWN_V8_V27_DECK_FASCIA_JOIST_MINUS220__R44_OFFSET_NO_ZFIGHT"}),
  14483: Object.freeze({orig:2201,fnv:"95223a4b",name:"K18_PHYSICAL_PREVIEW__R989_FLOOR_INTEGRATION_DERIVED_CLONE_2895_PRESENTATION_CLONE_2580_D1F_COUNTER_60MM_WEST_ANCHOR_725_895_740_WC_THEMO_20261015_SERVICE_WC3530_CENTERED_LID450_ODENSVIK00193937_WORK_TEST_WINDING_FIX104__ROOM139_SOURCE_REFITTED_NONCANONICAL__R44_OFFSET_NO_ZFIGHT"}),
  14484: Object.freeze({orig:7355,fnv:"c2b309dc",name:"K9_SC14_D_2F_SOUTH_PIHLA_LIKE_OWNER_COLOR_FRAME_WORK_TEST_V7COW_V8COW__R44_COW"}),
  14485: Object.freeze({orig:7356,fnv:"d6d558cb",name:"K9_SC14_SOUTH_DOORS_AND_SCOPED_APERTURED_WALL_BANDS_ZUP_TO_YUP_WORK_TEST_V7COW_V8COW__R44_COW"}),
  14488: Object.freeze({orig:8761,fnv:"00729bcb",name:"K15_COW_K7B_TERRACE_DECK_WESTEND_PATCH_GROUP_WORK_TEST_SC22_COPY_ON_WRITE_V7COW_V8COW_V27_TERRACE_PATH_COW__R44_COW"}),
  14489: Object.freeze({orig:8762,fnv:"c1f94eca",name:"K15_COW_K7B_TERRACE_DECK_WESTEDGE_YUP_TO_G1_ZUP_WORK_TEST_SC22_COPY_ON_WRITE_V7COW_V8COW_V27_TERRACE_PATH_COW__R44_COW"}),
  14490: Object.freeze({orig:9006,fnv:"50d8764a",name:"HJ3_V2_ENTRY_PAVING_ROOT_GLTF_WORLD_V29_REBASE__R44_COW"}),
  14491: Object.freeze({orig:9279,fnv:"8adb0054",name:"K9_SC14_D_1F_SOUTH_PIHLA_LIKE_OWNER_COLOR_FRAME_WORK_TEST_V7COW_V8COW_V9COW_V27_TERRACE_PATH_COW_V28_COW_PATH_V9COW__R44_COW"}),
  14492: Object.freeze({orig:9280,fnv:"6c4dbbb8",name:"K9_SC14_SOUTH_DOORS_AND_SCOPED_APERTURED_WALL_BANDS_ZUP_TO_YUP_WORK_TEST_V7COW_V8COW_V9COW_V27_TERRACE_PATH_COW_V28_COW_PATH_V9COW__R44_COW"}),
  14493: Object.freeze({orig:10874,fnv:"ac9bb115",name:"V55_ALL7_PHOTO_JOIN03_R9_RIGHT_RETURN_TILE_COW_2ROWS__R44_COW"}),
  14494: Object.freeze({orig:9250,fnv:"37e37f30",name:"K15_COW_K14_COW_K13_SC29_MAIN_COPY_ON_WRITE_UNIFIED_GABLES_K16BC_COW_SC33_WITHOUT_LIGHT_SLATS_SC71_P1_DEDUP_C72_JUNCTION_COW_C73_SHELL_COW__HI17_C80_0_V33M__R44_COW"}),
  14495: Object.freeze({orig:10851,fnv:"d6c977ed",name:"H1911_4_OPTIN_10851_R6_ISLAND_APPLIANCES_WITH_OVEN_LEFT_DOMETIC_RIGHT_SOURCE_WORK_TEST_K10_SAVO_SC17_HOOD_HIDDEN_AEG_WORK_TEST_SC0_HOB27_INTEGRATED_COW_HOB32_LIGHT_ISLAND_COW_PATH_V9COW_V9COW_AEG_OWNER_PRINT_COW_2F_20261102_V9COW_V51_WT_ONLY_COW_HOB_RELHEIGHT16_COW_V53_COHERENT_K17_ISLAND_HOB16__R44_COW"}),
  14496: Object.freeze({orig:10849,fnv:"ec4aad12",name:"H1911_4_OPTIN_10849_R6_D2F_ISLAND_FRONT_PHOTO_CORRECTION_2024_WORK_TEST_K10_SAVO_SC17_HOOD_HIDDEN_AEG_WORK_TEST_SC0_HOB27_INTEGRATED_COW_HOB32_LIGHT_ISLAND_COW_PATH_V9COW_V9COW_AEG_OWNER_PRINT_COW_2F_20261102_V9COW_V51_WT_ONLY_COW_HOB_RELHEIGHT16_COW_V53_COHERENT_K17_ISLAND_HOB16__R44_COW"}),
  14497: Object.freeze({orig:10951,fnv:"3847a58a",name:"K9_R21_20261119_HIGH4_4COL_X3_FACES_COW_ROOT_WORK_TEST_HOST_HOLD__R44_COW"}),
  14498: Object.freeze({orig:10950,fnv:"e27923d1",name:"K9_PAKASTIN_595MM_3_FACES_COW__R44_COW"}),
  14499: Object.freeze({orig:10957,fnv:"d13b9d50",name:"K9_JAAKAAPPI_595MM_3_FACES_COW__R44_COW"}),
  14500: Object.freeze({orig:10963,fnv:"a5736978",name:"K9_RUOKAKAAPPI_A_595MM_3_FACES_COW__R44_COW"}),
  14501: Object.freeze({orig:10969,fnv:"05ada24d",name:"K9_RUOKAKAAPPI_B_595MM_3_FACES_COW__R44_COW"}),
  }),
  // R45 has exactly R44's nodes (only root 13502 left out of its scenes).
  get [R45_SHA]() { return this[R44_SHA]; },
  // R46/R47 COW only massing nodes outside the receipt (14410/14411/14511) and add new copy roots.
  get [R47_SHA]() { return this[R44_SHA]; },
  // R48 COWs only massing/seam nodes outside the receipt (14518/14419/14412/14582) and adds a visual-only root.
  get [R48_SHA]() { return this[R44_SHA]; },
  // R49 COWs only the R48 massing nodes outside the receipt (15112/15113/15115).
  get [R49_SHA]() { return this[R44_SHA]; },
  // R50 only adds a visual-only seam fill root (15120).
  get [R50_SHA]() { return this[R44_SHA]; },
  // R51/R52 only add visual roots 15132 (balconies) and 15133 (door frames).
  get [R52_SHA]() { return this[R44_SHA]; },
  // R53-R55 only add visual roots 15149 (door trims), 15159 and 15163 (waterboards).
  get [R55_SHA]() { return this[R44_SHA]; },
  // R56 only adds a visual-only storage top root (15170).
  get [R56_SHA]() { return this[R44_SHA]; },
  // R57 only adds a visual-only snow guard root (15174).
  get [R57_SHA]() { return this[R44_SHA]; },
  // R58 only adds a visual-only balcony kit root (15188).
  get [R58_SHA]() { return this[R44_SHA]; },
  get [R58_H17_H18_SHA]() { return this[R58_SHA]; },
  // R60 (SOL, HIGH-QA-R59): COW electrical/ceiling/IV/WW74 roots; receipts as R59.
  get [R60_SHA]() { return this[R58_H17_H18_SHA]; },
  // The new indoor meshes are outside the inherited 437 layer receipt.
  get [R61_SHA]() { return this[R60_SHA]; },
  get [R101_SHA]() { return {...this[R61_SHA], ...R101_LAYER_RECEIPT.aliases}; },
  get [R102_SHA]() { return {...this[R61_SHA], ...R102_LAYER_RECEIPT.aliases}; },
  get [R103_SHA]() { return {...this[R61_SHA], ...R103_LAYER_RECEIPT.aliases}; },
  get [R104_SHA]() { return {...this[R61_SHA], ...R104_LAYER_RECEIPT.aliases}; },
  get [R105_SHA]() { return {...this[R61_SHA], ...R105_LAYER_RECEIPT.aliases}; },
  get [R106_SHA]() { return {...this[R61_SHA], ...R106_LAYER_RECEIPT.aliases}; },
  get [R107_SHA]() { return {...this[R61_SHA], ...R107_LAYER_RECEIPT.aliases}; },
  get [R108_SHA]() { return {...this[R61_SHA], ...R108_LAYER_RECEIPT.aliases}; },
  get [R109_SHA]() { return {...this[R61_SHA], ...R109_LAYER_RECEIPT.aliases}; },
  get [R110_SHA]() { return {...this[R61_SHA], ...R110_LAYER_RECEIPT.aliases}; },
  get [R111_SHA]() { return {...this[R61_SHA], ...R111_LAYER_RECEIPT.aliases}; },
  get [R112_SHA]() { return {...this[R61_SHA], ...R112_LAYER_RECEIPT.aliases}; },
  get [R113_SHA]() { return {...this[R61_SHA], ...R113_LAYER_RECEIPT.aliases}; },
  get [R113L_SHA]() { return {...this[R61_SHA], ...R113L_LAYER_RECEIPT.aliases}; },
  get [R114_SHA]() { return {...this[R61_SHA], ...R114_LAYER_RECEIPT.aliases}; },
  get [R115_SHA]() { return {...this[R61_SHA], ...R115_LAYER_RECEIPT.aliases}; },
  get [R116_SHA]() { return {...this[R61_SHA], ...R116_LAYER_RECEIPT.aliases}; },
  get [R117_SHA]() { return {...this[R61_SHA], ...R117_LAYER_RECEIPT.aliases}; },
  get [R118_SHA]() { return {...this[R61_SHA], ...R118_LAYER_RECEIPT.aliases}; },
  get [R119_SHA]() { return {...this[R61_SHA], ...R119_LAYER_RECEIPT.aliases}; },
  get [R120_SHA]() { return {...this[R61_SHA], ...R120_LAYER_RECEIPT.aliases}; },
  get [R120L_SHA]() { return {...this[R61_SHA], ...R120L_LAYER_RECEIPT.aliases}; },
  get [R121_SHA]() { return {...this[R61_SHA], ...R121_LAYER_RECEIPT.aliases}; },
  get [R161_SHA]() { return {...this[R61_SHA], ...R161_LAYER_RECEIPT.aliases}; },
  get [R162_SHA]() { return {...this[R61_SHA], ...R162_LAYER_RECEIPT.aliases}; },
  get [R163_SHA]() { return {...this[R61_SHA], ...R163_LAYER_RECEIPT.aliases}; },
  get [R164_SHA]() { return {...this[R61_SHA], ...R164_LAYER_RECEIPT.aliases}; },
  get [R165_SHA]() { return {...this[R61_SHA], ...R165_LAYER_RECEIPT.aliases}; },
  get [R167_SHA]() { return {...this[R61_SHA], ...R167_LAYER_RECEIPT.aliases}; },
  get [R169_SHA]() { return {...this[R61_SHA], ...R169_LAYER_RECEIPT.aliases}; },
  get [R170_SHA]() { return {...this[R61_SHA], ...R170_LAYER_RECEIPT.aliases}; },
  get [R171_SHA]() { return {...this[R61_SHA], ...R171_LAYER_RECEIPT.aliases}; },
  get [R172_SHA]() { return {...this[R61_SHA], ...R172_LAYER_RECEIPT.aliases}; },
  get [R173_SHA]() { return {...this[R61_SHA], ...R173_LAYER_RECEIPT.aliases}; },
  get [R174_SHA]() { return {...this[R61_SHA], ...R174_LAYER_RECEIPT.aliases}; },
  get [R175_SHA]() { return {...this[R61_SHA], ...R175_LAYER_RECEIPT.aliases}; },
  get [R176_SHA]() { return {...this[R61_SHA], ...R176_LAYER_RECEIPT.aliases}; },
  get [R177_SHA]() { return {...this[R61_SHA], ...R177_LAYER_RECEIPT.aliases}; },
  get [R178_SHA]() { return {...this[R61_SHA], ...R178_LAYER_RECEIPT.aliases}; },
  get [R179_SHA]() { return {...this[R61_SHA], ...R179_LAYER_RECEIPT.aliases}; },
  get [R180_SHA]() { return {...this[R61_SHA], ...R180_LAYER_RECEIPT.aliases}; },
  get [R181_SHA]() { return {...this[R61_SHA], ...R181_LAYER_RECEIPT.aliases}; },
  get [R182_SHA]() { return {...this[R61_SHA], ...R182_LAYER_RECEIPT.aliases}; },
  get [R183_SHA]() { return {...this[R61_SHA], ...R183_LAYER_RECEIPT.aliases}; },
  get [R184_SHA]() { return {...this[R61_SHA], ...R184_LAYER_RECEIPT.aliases}; },
  get [R185_SHA]() { return {...this[R61_SHA], ...R185_LAYER_RECEIPT.aliases}; },
  get [R186_SHA]() { return {...this[R61_SHA], ...R186_LAYER_RECEIPT.aliases}; },
  get [R187_SHA]() { return {...this[R61_SHA], ...R187_LAYER_RECEIPT.aliases}; },
  get [R188D_SHA]() { return {...this[R61_SHA], ...R188D_LAYER_RECEIPT.aliases}; },
  get [R188E_SHA]() { return {...this[R61_SHA], ...R188E_LAYER_RECEIPT.aliases}; },
  get [R188F_SHA]() { return {...this[R61_SHA], ...R188F_LAYER_RECEIPT.aliases}; },
  get [R188G_SHA]() { return {...this[R61_SHA], ...R188G_LAYER_RECEIPT.aliases}; },
  get [R188H_SHA]() { return {...this[R61_SHA], ...R188H_LAYER_RECEIPT.aliases}; },
  get [R188I_SHA]() { return {...this[R61_SHA], ...R188I_LAYER_RECEIPT.aliases}; },
  get [R188P_SHA]() { return {...this[R61_SHA], ...R188P_LAYER_RECEIPT.aliases}; },
  get [R188R_SHA]() { return {...this[R61_SHA], ...R188R_LAYER_RECEIPT.aliases}; },
  get [R188T_SHA]() { return {...this[R61_SHA], ...R188T_LAYER_RECEIPT.aliases}; },
  get [R188U_SHA]() { return {...this[R61_SHA], ...R188U_LAYER_RECEIPT.aliases}; },
  get [R188V_SHA]() { return {...this[R61_SHA], ...R188V_LAYER_RECEIPT.aliases}; },
  get [R188W_SHA]() { return {...this[R61_SHA], ...R188W_LAYER_RECEIPT.aliases}; },
  get [R188X_SHA]() { return {...this[R61_SHA], ...R188X_LAYER_RECEIPT.aliases}; },
  get [R188Y_SHA]() { return {...this[R61_SHA], ...R188Y_LAYER_RECEIPT.aliases}; },
  get [R188Z_SHA]() { return {...this[R61_SHA], ...R188Z_LAYER_RECEIPT.aliases}; },
  get [R189A_SHA]() { return {...this[R61_SHA], ...R189A_LAYER_RECEIPT.aliases}; },
  get [R189B_SHA]() { return {...this[R61_SHA], ...R189B_LAYER_RECEIPT.aliases}; },
  get [R189C_SHA]() { return {...this[R61_SHA], ...R189C_LAYER_RECEIPT.aliases}; },
  get [R189D_SHA]() { return {...this[R61_SHA], ...R189D_LAYER_RECEIPT.aliases}; },
  get [R189E_SHA]() { return {...this[R61_SHA], ...R189E_LAYER_RECEIPT.aliases}; },
  get [R189F_SHA]() { return {...this[R61_SHA], ...R189F_LAYER_RECEIPT.aliases}; },
  get [R189G_SHA]() { return {...this[R61_SHA], ...R189G_LAYER_RECEIPT.aliases}; },
  get [R189H_SHA]() { return {...this[R61_SHA], ...R189H_LAYER_RECEIPT.aliases}; },
  get [R189I_SHA]() { return {...this[R61_SHA], ...R189I_LAYER_RECEIPT.aliases}; },
  get [R189J_SHA]() { return {...this[R61_SHA], ...R189J_LAYER_RECEIPT.aliases}; },
  get [R189K_SHA]() { return {...this[R61_SHA], ...R189K_LAYER_RECEIPT.aliases}; },
  get [R189L_SHA]() { return {...this[R61_SHA], ...R189L_LAYER_RECEIPT.aliases}; },
  get [R189M_SHA]() { return {...this[R61_SHA], ...R189M_LAYER_RECEIPT.aliases}; },
  get [R189N_SHA]() { return {...this[R61_SHA], ...R189N_LAYER_RECEIPT.aliases}; },
  get [R189O_SHA]() { return {...this[R61_SHA], ...R189O_LAYER_RECEIPT.aliases}; },
  get [R189P_SHA]() { return {...this[R61_SHA], ...R189P_LAYER_RECEIPT.aliases}; },
  get [R189Q_SHA]() { return {...this[R61_SHA], ...R189Q_LAYER_RECEIPT.aliases}; },
  get [R189R_SHA]() { return {...this[R61_SHA], ...R189R_LAYER_RECEIPT.aliases}; },
  get [R189S_SHA]() { return {...this[R61_SHA], ...R189S_LAYER_RECEIPT.aliases}; },
  get [R189T_SHA]() { return {...this[R61_SHA], ...R189T_LAYER_RECEIPT.aliases}; },
  get [R189U_SHA]() { return {...this[R61_SHA], ...R189U_LAYER_RECEIPT.aliases}; },
  get [R189V_SHA]() { return {...this[R61_SHA], ...R189V_LAYER_RECEIPT.aliases}; },
  get [R189W_SHA]() { return {...this[R61_SHA], ...R189W_LAYER_RECEIPT.aliases}; },
  get [R189X_SHA]() { return {...this[R61_SHA], ...R189X_LAYER_RECEIPT.aliases}; },
  get [R189Y_SHA]() { return {...this[R61_SHA], ...R189Y_LAYER_RECEIPT.aliases}; },
  get [R189Z_SHA]() { return {...this[R61_SHA], ...R189Z_LAYER_RECEIPT.aliases}; },
  get [R190A_SHA]() { return {...this[R61_SHA], ...R190A_LAYER_RECEIPT.aliases}; },
  get [R190B_SHA]() { return {...this[R61_SHA], ...R190B_LAYER_RECEIPT.aliases}; },
  get [R190C_SHA]() { return {...this[R61_SHA], ...R190C_LAYER_RECEIPT.aliases}; },
  get [R190D_SHA]() { return {...this[R61_SHA], ...R190D_LAYER_RECEIPT.aliases}; },
  get [R190E_SHA]() { return {...this[R61_SHA], ...R190E_LAYER_RECEIPT.aliases}; },
  get [R190F_SHA]() { return {...this[R61_SHA], ...R190F_LAYER_RECEIPT.aliases}; },
  get [R190G_SHA]() { return {...this[R61_SHA], ...R190G_LAYER_RECEIPT.aliases}; },
  get [R190H_SHA]() { return {...this[R61_SHA], ...R190H_LAYER_RECEIPT.aliases}; },
  get [R190I_SHA]() { return {...this[R61_SHA], ...R190I_LAYER_RECEIPT.aliases}; },
  get [R190J_SHA]() { return {...this[R61_SHA], ...R190J_LAYER_RECEIPT.aliases}; },
});
// Owner 21.12.2026 (slow viewer): each COW_ALIASES getter rebuilds its whole
// inherited table (~1 ms). Layer binding asked it once per node, ~5.5 s on R188r.
// The tables are pure functions of frozen receipts, so resolve each SHA once.
const aliasTables = new Map();
const aliasTableOf = sha => {
  if (!aliasTables.has(sha)) aliasTables.set(sha, COW_ALIASES[sha]);
  return aliasTables.get(sha);
};
const aliasOf = (sha,node) => aliasTableOf(sha)?.[node] ?? null;
/** Read-only receipt alias of a COW node (used to derive successor alias tables in tests/tools). */
export const c80SuccessorCowAliasOf = (sha,node) => aliasOf(sha,node);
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
  R31_SHA, R32H_SHA, R33_SHA, R34_SHA, R35_SHA, R36_SHA, R38_SHA, R39_SHA, R40_SHA, R43_SHA, R44_SHA, R45_SHA, R47_SHA, R48_SHA, R49_SHA, R50_SHA, R52_SHA, R55_SHA, R56_SHA, R57_SHA, R58_SHA, R58_H17_H18_SHA, R60_SHA, R61_SHA, R101_SHA, R102_SHA, R103_SHA, R104_SHA, R105_SHA, R106_SHA, R107_SHA, R108_SHA, R109_SHA, R110_SHA, R111_SHA, R112_SHA, R113_SHA, R113L_SHA, R114_SHA, R115_SHA, R116_SHA, R117_SHA, R118_SHA, R119_SHA, R120_SHA, R120L_SHA, R121_SHA, R161_SHA, R162_SHA, R163_SHA, R164_SHA, R165_SHA, R167_SHA, R169_SHA, R170_SHA, R171_SHA, R172_SHA, R173_SHA, R174_SHA, R175_SHA, R176_SHA, R177_SHA, R178_SHA, R179_SHA, R180_SHA, R181_SHA, R182_SHA, R183_SHA, R184_SHA, R185_SHA, R186_SHA, R187_SHA, R188D_SHA, R188E_SHA, R188F_SHA, R188G_SHA, R188H_SHA, R188I_SHA, R188P_SHA, R188R_SHA, R188T_SHA, R188U_SHA, R188V_SHA, R188W_SHA, R188X_SHA, R188Y_SHA, R188Z_SHA, R189A_SHA, R189B_SHA, R189C_SHA, R189D_SHA, R189E_SHA, R189F_SHA, R189G_SHA, R189H_SHA, R189I_SHA, R189J_SHA, R189K_SHA, R189L_SHA, R189M_SHA, R189N_SHA, R189O_SHA, R189P_SHA, R189Q_SHA, R189R_SHA, R189S_SHA, R189T_SHA, R189U_SHA, R189V_SHA, R189W_SHA, R189X_SHA, R189Y_SHA, R189Z_SHA, R190A_SHA, R190B_SHA, R190C_SHA, R190D_SHA, R190E_SHA, R190F_SHA, R190G_SHA, R190H_SHA, R190I_SHA, R190J_SHA,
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
  if (sha===R44_SHA) return R44[index];
  if (sha===R45_SHA) return R45[index];
  if (sha===R47_SHA) return R47[index];
  if (sha===R48_SHA) return R48[index];
  if (sha===R49_SHA) return R49[index];
  if (sha===R50_SHA) return R50[index];
  if (sha===R52_SHA) return R52[index];
  if (sha===R55_SHA) return R55[index];
  if (sha===R56_SHA) return R56[index];
  if (sha===R57_SHA) return R57[index];
  if (sha===R58_SHA) return R58[index];
  if (sha===R58_H17_H18_SHA) return R58_H17_H18[index];
  if (sha===R60_SHA) return R60[index];
  if (sha===R61_SHA) return R61[index];
  if (sha===R101_SHA) return R101[index];
  if (sha===R102_SHA) return R102[index];
  if (sha===R103_SHA) return R103[index];
  if (sha===R104_SHA) return R104[index];
  if (sha===R105_SHA) return R105[index];
  if (sha===R106_SHA) return R106[index];
  if (sha===R107_SHA) return R107[index];
  if (sha===R108_SHA) return R108[index];
  if (sha===R109_SHA) return R109[index];
  if (sha===R110_SHA) return R110[index];
  if (sha===R111_SHA) return R111[index];
  if (sha===R112_SHA) return R112[index];
  if (sha===R113_SHA) return R113[index];
  if (sha===R113L_SHA) return R113L[index];
  if (sha===R114_SHA) return R114[index];
  if (sha===R115_SHA) return R115[index];
  if (sha===R116_SHA) return R116[index];
  if (sha===R117_SHA) return R117[index];
  if (sha===R118_SHA) return R118[index];
  if (sha===R119_SHA) return R119[index];
  if (sha===R120_SHA) return R120[index];
  if (sha===R120L_SHA) return R120L[index];
  if (sha===R121_SHA) return R121[index];
  if (sha===R161_SHA) return R161[index];
  if (sha===R162_SHA) return R162[index];
  if (sha===R163_SHA) return R163[index];
  if (sha===R164_SHA) return R164[index];
  if (sha===R165_SHA) return R165[index];
  if (sha===R167_SHA) return R167[index];
  if (sha===R169_SHA) return R169[index];
  if (sha===R170_SHA) return R170[index];
  if (sha===R171_SHA) return R171[index];
  if (sha===R172_SHA) return R172[index];
  if (sha===R173_SHA) return R173[index];
  if (sha===R174_SHA) return R174[index];
  if (sha===R175_SHA) return R175[index];
  if (sha===R176_SHA) return R176[index];
  if (sha===R177_SHA) return R177[index];
  if (sha===R178_SHA) return R178[index];
  if (sha===R179_SHA) return R179[index];
  if (sha===R180_SHA) return R180[index];
  if (sha===R181_SHA) return R181[index];
  if (sha===R182_SHA) return R182[index];
  if (sha===R183_SHA) return R183[index];
  if (sha===R184_SHA) return R184[index];
  if (sha===R185_SHA) return R185[index];
  if (sha===R186_SHA) return R186[index];
  if (sha===R187_SHA) return R187[index];
  if (sha===R188D_SHA) return R188D[index];
  if (sha===R188E_SHA) return R188E[index];
  if (sha===R188F_SHA) return R188F[index];
  if (sha===R188G_SHA) return R188G[index];
  if (sha===R188H_SHA) return R188H[index];
  if (sha===R188I_SHA) return R188I[index];
  if (sha===R188P_SHA) return R188P[index];
  if (sha===R188R_SHA) return R188R[index];
  if (sha===R188T_SHA) return R188T[index];
  if (sha===R188U_SHA) return R188U[index];
  if (sha===R188V_SHA) return R188V[index];
  if (sha===R188W_SHA) return R188W[index];
  if (sha===R188X_SHA) return R188X[index];
  if (sha===R188Y_SHA) return R188Y[index];
  if (sha===R188Z_SHA) return R188Z[index];
  if (sha===R189A_SHA) return R189A[index];
  if (sha===R189B_SHA) return R189B[index];
  if (sha===R189C_SHA) return R189C[index];
  if (sha===R189D_SHA) return R189D[index];
  if (sha===R189E_SHA) return R189E[index];
  if (sha===R189F_SHA) return R189F[index];
  if (sha===R189G_SHA) return R189G[index];
  if (sha===R189H_SHA) return R189H[index];
  if (sha===R189I_SHA) return R189I[index];
  if (sha===R189J_SHA) return R189J[index];
  if (sha===R189K_SHA) return R189K[index];
  if (sha===R189L_SHA) return R189L[index];
  if (sha===R189M_SHA) return R189M[index];
  if (sha===R189N_SHA) return R189N[index];
  if (sha===R189O_SHA) return R189O[index];
  if (sha===R189P_SHA) return R189P[index];
  if (sha===R189Q_SHA) return R189Q[index];
  if (sha===R189R_SHA) return R189R[index];
  if (sha===R189S_SHA) return R189S[index];
  if (sha===R189T_SHA) return R189T[index];
  if (sha===R189U_SHA) return R189U[index];
  if (sha===R189V_SHA) return R189V[index];
  if (sha===R189W_SHA) return R189W[index];
  if (sha===R189X_SHA) return R189X[index];
  if (sha===R189Y_SHA) return R189Y[index];
  if (sha===R189Z_SHA) return R189Z[index];
  if (sha===R190A_SHA) return R190A[index];
  if (sha===R190B_SHA) return R190B[index];
  if (sha===R190C_SHA) return R190C[index];
  if (sha===R190D_SHA) return R190D[index];
  if (sha===R190E_SHA) return R190E[index];
  if (sha===R190F_SHA) return R190F[index];
  if (sha===R190G_SHA) return R190G[index];
  if (sha===R190H_SHA) return R190H[index];
  if (sha===R190I_SHA) return R190I[index];
  if (sha===R190J_SHA) return R190J[index];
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
    // R101 reserializes the exact inherited nodes with a different key order.
    const expectedFingerprint = sha === R101_SHA
      ? R101_LAYER_RECEIPT.fingerprints[n]
      : sha === R102_SHA ? R102_LAYER_RECEIPT.fingerprints[n]
      : sha === R103_SHA ? R103_LAYER_RECEIPT.fingerprints[n]
      : sha === R104_SHA ? R104_LAYER_RECEIPT.fingerprints[n]
      : sha === R105_SHA ? R105_LAYER_RECEIPT.fingerprints[n]
      : sha === R106_SHA ? R106_LAYER_RECEIPT.fingerprints[n]
      : sha === R107_SHA ? R107_LAYER_RECEIPT.fingerprints[n]
      : sha === R108_SHA ? R108_LAYER_RECEIPT.fingerprints[n]
      : sha === R109_SHA ? R109_LAYER_RECEIPT.fingerprints[n]
      : sha === R110_SHA ? R110_LAYER_RECEIPT.fingerprints[n]
      : sha === R111_SHA ? R111_LAYER_RECEIPT.fingerprints[n]
      : sha === R112_SHA ? R112_LAYER_RECEIPT.fingerprints[n]
      : sha === R113_SHA ? R113_LAYER_RECEIPT.fingerprints[n]
      : sha === R113L_SHA ? R113L_LAYER_RECEIPT.fingerprints[n]
      : sha === R114_SHA ? R114_LAYER_RECEIPT.fingerprints[n]
      : sha === R115_SHA ? R115_LAYER_RECEIPT.fingerprints[n]
      : sha === R116_SHA ? R116_LAYER_RECEIPT.fingerprints[n]
      : sha === R117_SHA ? R117_LAYER_RECEIPT.fingerprints[n]
      : sha === R118_SHA ? R118_LAYER_RECEIPT.fingerprints[n]
      : sha === R119_SHA ? R119_LAYER_RECEIPT.fingerprints[n]
      : sha === R120_SHA ? R120_LAYER_RECEIPT.fingerprints[n]
      : sha === R120L_SHA ? R120L_LAYER_RECEIPT.fingerprints[n]
      : sha === R121_SHA ? R121_LAYER_RECEIPT.fingerprints[n]
      : sha === R161_SHA ? R161_LAYER_RECEIPT.fingerprints[n]
      : sha === R162_SHA ? R162_LAYER_RECEIPT.fingerprints[n]
      : sha === R163_SHA ? R163_LAYER_RECEIPT.fingerprints[n]
      : sha === R164_SHA ? R164_LAYER_RECEIPT.fingerprints[n]
      : sha === R165_SHA ? R165_LAYER_RECEIPT.fingerprints[n]
      : sha === R167_SHA ? R167_LAYER_RECEIPT.fingerprints[n]
      : sha === R169_SHA ? R169_LAYER_RECEIPT.fingerprints[n]
      : sha === R170_SHA ? R170_LAYER_RECEIPT.fingerprints[n]
      : sha === R171_SHA ? R171_LAYER_RECEIPT.fingerprints[n]
      : sha === R172_SHA ? R172_LAYER_RECEIPT.fingerprints[n]
      : sha === R173_SHA ? R173_LAYER_RECEIPT.fingerprints[n]
      : sha === R174_SHA ? R174_LAYER_RECEIPT.fingerprints[n]
      : sha === R175_SHA ? R175_LAYER_RECEIPT.fingerprints[n]
      : sha === R176_SHA ? R176_LAYER_RECEIPT.fingerprints[n]
      : sha === R177_SHA ? R177_LAYER_RECEIPT.fingerprints[n]
      : sha === R178_SHA ? R178_LAYER_RECEIPT.fingerprints[n]
      : sha === R179_SHA ? R179_LAYER_RECEIPT.fingerprints[n]
      : sha === R180_SHA ? R180_LAYER_RECEIPT.fingerprints[n]
      : sha === R181_SHA ? R181_LAYER_RECEIPT.fingerprints[n]
      : sha === R182_SHA ? R182_LAYER_RECEIPT.fingerprints[n]
      : sha === R183_SHA ? R183_LAYER_RECEIPT.fingerprints[n]
      : sha === R184_SHA ? R184_LAYER_RECEIPT.fingerprints[n]
      : sha === R185_SHA ? R185_LAYER_RECEIPT.fingerprints[n]
      : sha === R186_SHA ? R186_LAYER_RECEIPT.fingerprints[n]
      : sha === R187_SHA ? R187_LAYER_RECEIPT.fingerprints[n]
      : sha === R188D_SHA ? R188D_LAYER_RECEIPT.fingerprints[n]
      : sha === R188E_SHA ? R188E_LAYER_RECEIPT.fingerprints[n]
      : sha === R188F_SHA ? R188F_LAYER_RECEIPT.fingerprints[n]
      : sha === R188G_SHA ? R188G_LAYER_RECEIPT.fingerprints[n]
      : sha === R188H_SHA ? R188H_LAYER_RECEIPT.fingerprints[n]
      : sha === R188I_SHA ? R188I_LAYER_RECEIPT.fingerprints[n]
      : sha === R188P_SHA ? R188P_LAYER_RECEIPT.fingerprints[n]
      : sha === R188R_SHA ? R188R_LAYER_RECEIPT.fingerprints[n]
      : sha === R188T_SHA ? R188T_LAYER_RECEIPT.fingerprints[n]
      : sha === R188U_SHA ? R188U_LAYER_RECEIPT.fingerprints[n]
      : sha === R188V_SHA ? R188V_LAYER_RECEIPT.fingerprints[n]
      : sha === R188W_SHA ? R188W_LAYER_RECEIPT.fingerprints[n]
      : sha === R188X_SHA ? R188X_LAYER_RECEIPT.fingerprints[n]
      : sha === R188Y_SHA ? R188Y_LAYER_RECEIPT.fingerprints[n]
      : sha === R188Z_SHA ? R188Z_LAYER_RECEIPT.fingerprints[n]
      : sha === R189A_SHA ? R189A_LAYER_RECEIPT.fingerprints[n]
      : sha === R189B_SHA ? R189B_LAYER_RECEIPT.fingerprints[n]
      : sha === R189C_SHA ? R189C_LAYER_RECEIPT.fingerprints[n]
      : sha === R189D_SHA ? R189D_LAYER_RECEIPT.fingerprints[n]
      : sha === R189E_SHA ? R189E_LAYER_RECEIPT.fingerprints[n]
      : sha === R189F_SHA ? R189F_LAYER_RECEIPT.fingerprints[n]
      : sha === R189G_SHA ? R189G_LAYER_RECEIPT.fingerprints[n]
      : sha === R189H_SHA ? R189H_LAYER_RECEIPT.fingerprints[n]
      : sha === R189I_SHA ? R189I_LAYER_RECEIPT.fingerprints[n]
      : sha === R189J_SHA ? R189J_LAYER_RECEIPT.fingerprints[n]
      : sha === R189K_SHA ? R189K_LAYER_RECEIPT.fingerprints[n]
      : sha === R189L_SHA ? R189L_LAYER_RECEIPT.fingerprints[n]
      : sha === R189M_SHA ? R189M_LAYER_RECEIPT.fingerprints[n]
      : sha === R189N_SHA ? R189N_LAYER_RECEIPT.fingerprints[n]
      : sha === R189O_SHA ? R189O_LAYER_RECEIPT.fingerprints[n]
      : sha === R189P_SHA ? R189P_LAYER_RECEIPT.fingerprints[n]
      : sha === R189Q_SHA ? R189Q_LAYER_RECEIPT.fingerprints[n]
      : sha === R189R_SHA ? R189R_LAYER_RECEIPT.fingerprints[n]
      : sha === R189S_SHA ? R189S_LAYER_RECEIPT.fingerprints[n]
      : sha === R189T_SHA ? R189T_LAYER_RECEIPT.fingerprints[n]
      : sha === R189U_SHA ? R189U_LAYER_RECEIPT.fingerprints[n]
      : sha === R189V_SHA ? R189V_LAYER_RECEIPT.fingerprints[n]
      : sha === R189W_SHA ? R189W_LAYER_RECEIPT.fingerprints[n]
      : sha === R189X_SHA ? R189X_LAYER_RECEIPT.fingerprints[n]
      : sha === R189Y_SHA ? R189Y_LAYER_RECEIPT.fingerprints[n]
      : sha === R189Z_SHA ? R189Z_LAYER_RECEIPT.fingerprints[n]
      : sha === R190A_SHA ? R190A_LAYER_RECEIPT.fingerprints[n]
      : sha === R190B_SHA ? R190B_LAYER_RECEIPT.fingerprints[n]
      : sha === R190C_SHA ? R190C_LAYER_RECEIPT.fingerprints[n]
      : sha === R190D_SHA ? R190D_LAYER_RECEIPT.fingerprints[n]
      : sha === R190E_SHA ? R190E_LAYER_RECEIPT.fingerprints[n]
      : sha === R190F_SHA ? R190F_LAYER_RECEIPT.fingerprints[n]
      : sha === R190G_SHA ? R190G_LAYER_RECEIPT.fingerprints[n]
      : sha === R190H_SHA ? R190H_LAYER_RECEIPT.fingerprints[n]
      : sha === R190I_SHA ? R190I_LAYER_RECEIPT.fingerprints[n]
      : sha === R190J_SHA ? R190J_LAYER_RECEIPT.fingerprints[n]
      : (alias ? alias.fnv : expected?.fnv);
    if (!Number.isInteger(n)||!expected||!actual||
        // Receipt stores a group node's mesh as null; glTF omits the key.
        // A renamed COW root pins its own new name (alias.name) with its fingerprint.
        actual.name!==(alias?.name??expected.name) || (actual.mesh??null)!==(expected.mesh??null) ||
        nodeFingerprint(actual)!==expectedFingerprint) return false;
    if (i>0 && json.nodes[path[i-1]]?.children?.filter(n0=>n0===n).length!==1)
      return false;
  }
  return true;
}
export function resolveC80437SuccessorBuildingNode(json,sha,sceneIndex,node,path){
  const receiptScene=resolveC80437SuccessorReceiptScene(json,sha,sceneIndex);
  if (!receiptScene || !Number.isInteger(node)) return null;
  const roof=sha===R101_SHA ? R101_LAYER_RECEIPT.roof : sha===R102_SHA ? R102_LAYER_RECEIPT.roof : sha===R103_SHA ? R103_LAYER_RECEIPT.roof : sha===R104_SHA ? R104_LAYER_RECEIPT.roof : sha===R105_SHA ? R105_LAYER_RECEIPT.roof : sha===R106_SHA ? R106_LAYER_RECEIPT.roof : sha===R107_SHA ? R107_LAYER_RECEIPT.roof : sha===R108_SHA ? R108_LAYER_RECEIPT.roof : sha===R109_SHA ? R109_LAYER_RECEIPT.roof : sha===R110_SHA ? R110_LAYER_RECEIPT.roof : sha===R111_SHA ? R111_LAYER_RECEIPT.roof : sha===R112_SHA ? R112_LAYER_RECEIPT.roof : sha===R113_SHA ? R113_LAYER_RECEIPT.roof : sha===R113L_SHA ? R113L_LAYER_RECEIPT.roof : sha===R114_SHA ? R114_LAYER_RECEIPT.roof : sha===R115_SHA ? R115_LAYER_RECEIPT.roof : sha===R116_SHA ? R116_LAYER_RECEIPT.roof : sha===R117_SHA ? R117_LAYER_RECEIPT.roof : sha===R118_SHA ? R118_LAYER_RECEIPT.roof : sha===R119_SHA ? R119_LAYER_RECEIPT.roof : sha===R120_SHA ? R120_LAYER_RECEIPT.roof : sha===R120L_SHA ? R120L_LAYER_RECEIPT.roof : sha===R121_SHA ? R121_LAYER_RECEIPT.roof : sha===R161_SHA ? R161_LAYER_RECEIPT.roof : sha===R162_SHA ? R162_LAYER_RECEIPT.roof : sha===R163_SHA ? R163_LAYER_RECEIPT.roof : sha===R164_SHA ? R164_LAYER_RECEIPT.roof : sha===R165_SHA ? R165_LAYER_RECEIPT.roof : sha===R167_SHA ? R167_LAYER_RECEIPT.roof : sha===R169_SHA ? R169_LAYER_RECEIPT.roof : sha===R170_SHA ? R170_LAYER_RECEIPT.roof : sha===R171_SHA ? R171_LAYER_RECEIPT.roof : sha===R172_SHA ? R172_LAYER_RECEIPT.roof : sha===R173_SHA ? R173_LAYER_RECEIPT.roof : sha===R174_SHA ? R174_LAYER_RECEIPT.roof : sha===R175_SHA ? R175_LAYER_RECEIPT.roof : sha===R176_SHA ? R176_LAYER_RECEIPT.roof : sha===R177_SHA ? R177_LAYER_RECEIPT.roof : sha===R178_SHA ? R178_LAYER_RECEIPT.roof : sha===R179_SHA ? R179_LAYER_RECEIPT.roof : sha===R180_SHA ? R180_LAYER_RECEIPT.roof : sha===R181_SHA ? R181_LAYER_RECEIPT.roof : sha===R182_SHA ? R182_LAYER_RECEIPT.roof : sha===R183_SHA ? R183_LAYER_RECEIPT.roof : sha===R184_SHA ? R184_LAYER_RECEIPT.roof : sha===R185_SHA ? R185_LAYER_RECEIPT.roof : sha===R186_SHA ? R186_LAYER_RECEIPT.roof : sha===R187_SHA ? R187_LAYER_RECEIPT.roof : sha===R188D_SHA ? R188D_LAYER_RECEIPT.roof : sha===R188E_SHA ? R188E_LAYER_RECEIPT.roof : sha===R188F_SHA ? R188F_LAYER_RECEIPT.roof : sha===R188G_SHA ? R188G_LAYER_RECEIPT.roof : sha===R188H_SHA ? R188H_LAYER_RECEIPT.roof : sha===R188I_SHA ? R188I_LAYER_RECEIPT.roof : sha===R188P_SHA ? R188P_LAYER_RECEIPT.roof : sha===R188R_SHA ? R188R_LAYER_RECEIPT.roof : sha===R188T_SHA ? R188T_LAYER_RECEIPT.roof : sha===R188U_SHA ? R188U_LAYER_RECEIPT.roof : sha===R188V_SHA ? R188V_LAYER_RECEIPT.roof : sha===R188W_SHA ? R188W_LAYER_RECEIPT.roof : sha===R188X_SHA ? R188X_LAYER_RECEIPT.roof : sha===R188Y_SHA ? R188Y_LAYER_RECEIPT.roof : sha===R188Z_SHA ? R188Z_LAYER_RECEIPT.roof : sha===R189A_SHA ? R189A_LAYER_RECEIPT.roof : sha===R189B_SHA ? R189B_LAYER_RECEIPT.roof : sha===R189C_SHA ? R189C_LAYER_RECEIPT.roof : sha===R189D_SHA ? R189D_LAYER_RECEIPT.roof : sha===R189E_SHA ? R189E_LAYER_RECEIPT.roof : sha===R189F_SHA ? R189F_LAYER_RECEIPT.roof : sha===R189G_SHA ? R189G_LAYER_RECEIPT.roof : sha===R189H_SHA ? R189H_LAYER_RECEIPT.roof : sha===R189I_SHA ? R189I_LAYER_RECEIPT.roof : sha===R189J_SHA ? R189J_LAYER_RECEIPT.roof : sha===R189K_SHA ? R189K_LAYER_RECEIPT.roof : sha===R189L_SHA ? R189L_LAYER_RECEIPT.roof : sha===R189M_SHA ? R189M_LAYER_RECEIPT.roof : sha===R189N_SHA ? R189N_LAYER_RECEIPT.roof : sha===R189O_SHA ? R189O_LAYER_RECEIPT.roof : sha===R189P_SHA ? R189P_LAYER_RECEIPT.roof : sha===R189Q_SHA ? R189Q_LAYER_RECEIPT.roof : sha===R189R_SHA ? R189R_LAYER_RECEIPT.roof : sha===R189S_SHA ? R189S_LAYER_RECEIPT.roof : sha===R189T_SHA ? R189T_LAYER_RECEIPT.roof : sha===R189U_SHA ? R189U_LAYER_RECEIPT.roof : sha===R189V_SHA ? R189V_LAYER_RECEIPT.roof : sha===R189W_SHA ? R189W_LAYER_RECEIPT.roof : sha===R189X_SHA ? R189X_LAYER_RECEIPT.roof : sha===R189Y_SHA ? R189Y_LAYER_RECEIPT.roof : sha===R189Z_SHA ? R189Z_LAYER_RECEIPT.roof : sha===R190A_SHA ? R190A_LAYER_RECEIPT.roof : sha===R190B_SHA ? R190B_LAYER_RECEIPT.roof : sha===R190C_SHA ? R190C_LAYER_RECEIPT.roof : sha===R190D_SHA ? R190D_LAYER_RECEIPT.roof : sha===R190E_SHA ? R190E_LAYER_RECEIPT.roof : sha===R190F_SHA ? R190F_LAYER_RECEIPT.roof : sha===R190G_SHA ? R190G_LAYER_RECEIPT.roof : sha===R190H_SHA ? R190H_LAYER_RECEIPT.roof : sha===R190I_SHA ? R190I_LAYER_RECEIPT.roof : sha===R190J_SHA ? R190J_LAYER_RECEIPT.roof : (sha===R44_SHA||sha===R45_SHA||sha===R47_SHA||sha===R48_SHA||sha===R49_SHA||sha===R50_SHA||sha===R52_SHA||sha===R55_SHA||sha===R56_SHA||sha===R57_SHA||sha===R58_SHA||sha===R58_H17_H18_SHA||sha===R60_SHA||sha===R61_SHA)?R44_ROOF:(sha===R35_SHA||sha===R36_SHA||sha===R38_SHA||sha===R39_SHA||sha===R40_SHA||sha===R43_SHA)?R35_ROOF:(sha===R31_SHA || R32H_FAMILY_SHA(sha))?R31_ROOF:null;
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
  // R43/R44: the grey T110 roof vent is a COW root (12239->14381) and stays in the drainage layer.
  { root:14381, id:'technical-drainage',storey:'2F',min:631 },
  // R167: ChatGPT R166 moved the D T110 roof vent (14381 -> 17855, photo fit); R167 COW root 18142.
  { root:18142, id:'technical-drainage',storey:'2F',min:631 },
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
