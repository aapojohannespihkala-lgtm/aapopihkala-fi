import {
  applyPrivateGlbRevalidation,
  privateGlbEtag,
  privateGlbIfNoneMatchHits,
  privateGlbNotModified,
} from './privateGlbRevalidation';
// @ts-ignore - immutable source identity shared with the viewer.
import { D1F_SERVICE_ASSET, D1F_SERVICE_PREVIOUS, D1F_SERVICE_CENTERED, D1F_SERVICE_CLOSED_LID_450 } from '../src/scripts/privateModelD1FServiceContract.mjs';
// @ts-ignore - immutable 124-scene D1F shower WORK_TEST identity.
import { D1F_SHOWER_PHOTO_SOURCE } from '../src/scripts/privateModelD1FShowerPhotoSourceContract.mjs';
import {
  PRIVATE_MODEL_PREFIX,
  verifyPrivateModelAccess,
  verifyPrivateModelPublisherAccess,
  verifyPrivateModelReadbackAccess,
  type PrivateModelEnv,
} from './privateModel';

const PRIVATE_WORK_TEST_PREFIX = `${PRIVATE_MODEL_PREFIX}/work-test`;
export const PRIVATE_WORK_TEST_CATALOG_PATH = `${PRIVATE_WORK_TEST_PREFIX}/catalog.json`;
export const PRIVATE_WORK_TEST_IMPORT_PATH = `${PRIVATE_WORK_TEST_PREFIX}/import.json`;
export const PRIVATE_WORK_TEST_UPLOAD_PREFIX = `${PRIVATE_WORK_TEST_PREFIX}/upload/`;
export const PRIVATE_WORK_TEST_PUBLISH_PREFIX = `${PRIVATE_WORK_TEST_PREFIX}/publish/`;
export const PRIVATE_WORK_TEST_VERIFY_PREFIX = `${PRIVATE_WORK_TEST_PREFIX}/verify`;
export const PRIVATE_WORK_TEST_VERIFY_CATALOG_PATH = `${PRIVATE_WORK_TEST_VERIFY_PREFIX}/catalog.json`;
export const PRIVATE_WORK_TEST_VERIFY_GLB_PREFIX = `${PRIVATE_WORK_TEST_VERIFY_PREFIX}/`;

export type PrivateWorkTestCandidate = {
  id: string;
  label: string;
  path: string;
  objectKey: string;
  expectedSize: number;
  expectedSha256: string;
  // Hold a source-verified candidate out of viewer routes until its exact scene and sourceLinks contract is received.
  viewerReady?: boolean;
};

export const PRIVATE_WORK_TEST_CANDIDATES = [
  {
    id: 'p136b-d-current-wall-corrected',
    label: 'p136B - D current wall corrected',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p136b-d-current-wall-corrected.glb`,
    objectKey: 'work-test/p136b-d-current-wall-corrected.glb',
    expectedSize: 1_149_768,
    expectedSha256: '8a0f78f3f150f43fda65c93f9536594fe72d7713a6a6a946191e00b61cc4f4bf',
  },
  {
    id: 'p137j-d1f-user-current-doors',
    label: 'p138D architecture baseline - p137J geometry',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p137j-d1f-user-current-doors.glb`,
    objectKey: 'work-test/p137j-d1f-user-current-doors.glb',
    expectedSize: 1_154_364,
    expectedSha256: '9e8a7286b1fbeb9730cf1a8ed358fbd07391c5cc7bb084320b30a4506b3186a4',
  },
  {
    id: 'g3-locus-site-p06-axis-corrected',
    label: 'G3 Locus site p06 - axis corrected',
    path: `${PRIVATE_WORK_TEST_PREFIX}/g3-locus-site-p06-axis-corrected.glb`,
    objectKey: 'work-test/g3-locus-site-p06-axis-corrected.glb',
    expectedSize: 1_158_672,
    expectedSha256: '0b4549b160fadf9c6c15adc1fb04fc0c0b0f9b46e6e19b6844a55205356d7efb',
  },
  {
    id: 'p139n-federated-kvv-review',
    label: 'p139N federated KVV review - PLAN ONLY',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p139n-federated-kvv-review.glb`,
    objectKey: 'work-test/p139n-federated-kvv-review.glb',
    expectedSize: 1_193_724,
    expectedSha256: 'b713b9cc29b1e865dc7ca0b640589d9d1440cffe5e665297c6760745a149e515',
  },
  {
    id: 'p139ab-z-credible-wastewater-review',
    label: 'p139AB Z-uskottavuus - jätevesi',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p139ab-z-credible-wastewater-review.glb`,
    objectKey: 'work-test/p139ab-z-credible-wastewater-review.glb',
    expectedSize: 1_199_352,
    expectedSha256: '6470e7c529546231725856e94c11203d86b1e66f0e6645bb36ce01aec2275159',
  },
  {
    id: 'p143a-scalgo-terrain',
    label: 'p143A SCALGO terrain + architecture - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p143a-scalgo-terrain.glb`,
    objectKey: 'work-test/p143a-scalgo-terrain.glb',
    expectedSize: 1_352_620,
    expectedSha256: '383e26a1ebbae28afa3caf3bbf614368574a5eca93db422b451369edac95961e',
  },
  {
    id: 'p143f-scalgo-contours',
    label: 'p143F SCALGO terrain + contours - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p143f-scalgo-contours.glb`,
    objectKey: 'work-test/p143f-scalgo-contours.glb',
    expectedSize: 1_481_704,
    expectedSha256: '2f0be722f43a0e47ad59f2c65e1f1449a6e5af51b80811e71f8a5dc9a28fbfb0',
  },
  {
    id: 'p143g-scalgo-cartography',
    label: 'p143G SCALGO smoothed cartography - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p143g-scalgo-cartography.glb`,
    objectKey: 'work-test/p143g-scalgo-cartography.glb',
    expectedSize: 1_661_536,
    expectedSha256: 'fdde532b713249178111a9e830ebe6b52cf8a600b9f206fdc049abb072d55e02',
  },
  {
    id: 'p143h-scalgo-label-axis',
    label: 'p143H SCALGO technical labels + paired barbs - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p143h-scalgo-label-axis.glb`,
    objectKey: 'work-test/p143h-scalgo-label-axis.glb',
    expectedSize: 1_673_484,
    expectedSha256: '768972c522f63de0629020874f690b796b54f7c6d70125248d51f39b8d682c56',
  },
  {
    id: 'p143j-scalgo-label-flow',
    label: 'p143J SCALGO building-bypass label flow - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p143j-scalgo-label-flow.glb`,
    objectKey: 'work-test/p143j-scalgo-label-flow.glb',
    expectedSize: 1_684_500,
    expectedSha256: '4c2cea0eccff70754952750b12be7c24d150545feac0e17b3f86ebbb24c28578',
  },
  {
    id: 'p144c-g3-1974-iv-on-p143h',
    label: 'P144C G3 1974 IV anchors + p143H cartography - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p144c-g3-1974-iv-on-p143h.glb`,
    objectKey: 'work-test/p144c-g3-1974-iv-on-p143h.glb',
    expectedSize: 1_720_068,
    expectedSha256: '739e5cfed61edae7464af4edf77dfdf4c34354def6f88c993c2ca62f2c29ece1',
  },
  // P145C contract: presentation-only work targets; no physical Z, topology-link or penetration claim.
  {
    id: 'p145b-1974-iv-section-worktargets',
    label: 'P145B 1974 IV section work-targets - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p145b-1974-iv-section-worktargets.glb`,
    objectKey: 'work-test/p145b-1974-iv-section-worktargets.glb',
    expectedSize: 1_732_508,
    expectedSha256: '0d6754bde828bba9b7e78806c5ab8eac0a11a5077f43b8f3a5410f74e16c40e9',
  },
  // P155D viewer integration: exact P155C-B presentation-only storage-roof candidate.
  {
    id: 'p155cb-d-storage-roof',
    label: 'P155C-B D storage roof presentation - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p155cb-d-storage-roof.glb`,
    objectKey: 'work-test/p155cb-d-storage-roof.glb',
    expectedSize: 1_187_956,
    expectedSha256: '9adf08632a89b8a76540addd611e7d5b6a9be59b76b3e4e871621b6f624f7c82',
  },
  // P151D viewer integration: exact P151C whole-building minimum review carrier.
  {
    id: 'p151c-whole-building-carrier',
    label: 'P151C whole-building minimum review carrier - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p151c-whole-building-carrier.glb`,
    objectKey: 'work-test/p151c-whole-building-carrier.glb',
    expectedSize: 1_913_540,
    expectedSha256: '67581d3d4f4a444c182a89c56c09235a22e6055e7f9edd7d0d28a6960329b043',
  },
  // P150F-R viewer integration: metadata-corrected whole-building + substructure successor.
  {
    id: 'p150fr-whole-building-substructure',
    label: 'P150F-R whole-building + substructure successor - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p150fr-whole-building-substructure.glb`,
    objectKey: 'work-test/p150fr-whole-building-substructure.glb',
    expectedSize: 1_919_860,
    expectedSha256: '13ca8995e873982a91d7fe1bd82eff97a3a09f9688507b2fa488244cca1b0e03',
  },
  // P150G viewer integration: whole-building end-plinth human-review correction successor.
  {
    id: 'p150g-whole-building-end-plinth',
    label: 'P150G whole-building end-plinth correction - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p150g-whole-building-end-plinth.glb`,
    objectKey: 'work-test/p150g-whole-building-end-plinth.glb',
    expectedSize: 1_986_004,
    expectedSha256: 'a17fdc1cbc29c4ecfcab3e94554b5ea5860c9a19db33e21f24c324acf70d6d89',
  },
  // P156K viewer integration: exact P156I 2017 KVV presentation-only candidate.
  {
    id: 'p156i-2017-kvv-main-presentation',
    label: 'P156I 2017 KVV mainCandidate presentation - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p156i-2017-kvv-main-presentation.glb`,
    objectKey: 'work-test/p156i-2017-kvv-main-presentation.glb',
    expectedSize: 1_848_532,
    expectedSha256: '072890e75cd693c05dc705d6a5581e999b9124d37d99aa914336c0a1d9b3ef3f',
  },
  // P161 viewer integration: exact multisource systems review carrier.
  {
    id: 'p161-multisource-systems-carrier',
    label: 'P161 multisource systems review carrier - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p161-multisource-systems-carrier.glb`,
    objectKey: 'work-test/p161-multisource-systems-carrier.glb',
    expectedSize: 1_858_948,
    expectedSha256: '7413fa57b423260cfff9554fae96a8167fba48d03a7c570806a509e58e3ca65d',
  },
  // P170B viewer integration: exact P170A P161 review-visibility successor.
  {
    id: 'p170a-p161-review-visibility',
    label: 'P170A P161 review visibility presentation successor - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p170a-p161-review-visibility.glb`,
    objectKey: 'work-test/p170a-p161-review-visibility.glb',
    expectedSize: 1_877_872,
    expectedSha256: '447e587b9903ec36056df2fa414620086a601bbfb5f3fcdd89a9cb9928e86368',
  },
  // P170D-R2 viewer/release integration: corrected spatial review visibility successor.
  {
    id: 'p170d-p161-review-visibility-correction',
    label: 'P170D-R2 P161 review visibility placement correction - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p170d-p161-review-visibility-correction.glb`,
    objectKey: 'work-test/p170d-p161-review-visibility-correction.glb',
    expectedSize: 1_887_248,
    expectedSha256: '7f2bb6a65617e81f05c58b4d732e3c96c781f890ea5c3364e28cdaa996c6520e',
  },
  // P171E viewer/release integration: exact P171C D stair opening + guard/lowWall junction successor.
  {
    id: 'p171c-d-stair-opening-guard-lowwall-junction',
    label: 'P171C D stair opening + guard/lowWall junction - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p171c-d-stair-opening-guard-lowwall-junction.glb`,
    objectKey: 'work-test/p171c-d-stair-opening-guard-lowwall-junction.glb',
    expectedSize: 2_110_432,
    expectedSha256: 'ccacc928d7913886755dba7bb04d3dd3cc9f84e5a03dbd63170c29622b64e706',
  },
  // P173F viewer/review integration: exact P173D whole-building D wall HR-6/HR-7 semantic rebase successor.
  {
    id: 'p173d-whole-building-d-wall-hr67-rebase',
    label: 'P173D whole-building D wall HR-6/HR-7 rebase - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p173d-whole-building-d-wall-hr67-rebase.glb`,
    objectKey: 'work-test/p173d-whole-building-d-wall-hr67-rebase.glb',
    expectedSize: 2_119_784,
    expectedSha256: '3d7144b0ea1841be6b9ef790e02ad807287d22c1b2a1e45fafae0f193c61ed7f',
  },
  // P174C viewer/review integration: exact P174A-R2 HR-6 west-gable north-termination successor.
  {
    id: 'p174a-r2-west-gable-termination-correction',
    label: 'P174A-R2 HR-6 west-gable termination correction - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p174a-r2-west-gable-termination-correction.glb`,
    objectKey: 'work-test/p174a-r2-west-gable-termination-correction.glb',
    expectedSize: 2_130_116,
    expectedSha256: '7a44320e649ac0d6611a3124ba62fce5e4848c0266d4ad10da4220cd06ac7e20',
  },
  // P175D viewer/review integration: exact persisted P175B-R3 near-building terrain refinement successor.
  {
    id: 'p175b-r3-near-building-flatter-terrain',
    label: 'P175B-R3 near-building flatter terrain - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p175b-r3-near-building-flatter-terrain.glb`,
    objectKey: 'work-test/p175b-r3-near-building-flatter-terrain.glb',
    expectedSize: 2_307_636,
    expectedSha256: 'a70dfac3b0f21011f042d0112d9d5283c450e863bd2dbdb8776bfec902c92b60',
  },
  // P176C viewer/review integration: exact P176A full-visible west-gable carrier correction successor.
  {
    id: 'p176a-hr6-full-visible-west-gable-termination-correction',
    label: 'P176A HR-6 full visible west-gable termination correction - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p176a-hr6-full-visible-west-gable-termination-correction.glb`,
    objectKey: 'work-test/p176a-hr6-full-visible-west-gable-termination-correction.glb',
    expectedSize: 2_143_792,
    expectedSha256: 'bf8172b6661205906f588d7db3e1b1f416045ffef4d26208f12cef02df221dc5',
  },
  // P177D viewer/review integration: exact P177B direct D-storage north wall-line correction successor.
  {
    id: 'p177b-hr6-direct-d-storage-north-wall-line-corrected',
    label: 'P177B HR-6 direct D-storage north wall-line correction - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p177b-hr6-direct-d-storage-north-wall-line-corrected.glb`,
    objectKey: 'work-test/p177b-hr6-direct-d-storage-north-wall-line-corrected.glb',
    expectedSize: 2_155_224,
    expectedSha256: '37317206852db2adc95af4726e028a7297f6f42cd1552794e067093ba6fa2ca1',
  },
  // P178D viewer/review integration: exact P178B D stair guard/lowWall visible junction closure successor.
  {
    id: 'p178b-d-stair-guard-lowwall-junction-closure',
    label: 'P178B D stair guard/lowWall visible junction closure - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p178b-d-stair-guard-lowwall-junction-closure.glb`,
    objectKey: 'work-test/p178b-d-stair-guard-lowwall-junction-closure.glb',
    expectedSize: 2_165_344,
    expectedSha256: 'a60111c6f0bc25d56e00c446cf2088b96e96f4f87051233abd8c2f23a248ef9b',
  },
  // P181 V4 viewer/review integration: exact persisted P181B-R1 A-C storage ground-contact/substructure + terrain rebase successor.
  {
    id: 'p181b-r1-ac-storage-ground-contact-substructure-terrain-rebase',
    label: 'P181B-R1 A-C storage ground-contact/substructure + terrain rebase - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p181b-r1-ac-storage-ground-contact-substructure-terrain-rebase.glb`,
    objectKey: 'work-test/p181b-r1-ac-storage-ground-contact-substructure-terrain-rebase.glb',
    expectedSize: 2_861_664,
    expectedSha256: '3cddee192ae2af0d85bb650482aaa1596dfd883e5f0b3d25c42c4b451b3e6239',
  },
  // P184D latest-survivor registration: exact P184D whole-building island source-chain-X successor.
  {
    id: 'p184d-whole-building-survivor-island-x-source-chain',
    label: 'P184D whole-building survivor island source-chain-X correction - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p184d-whole-building-survivor-island-x-source-chain.glb`,
    objectKey: 'work-test/p184d-whole-building-survivor-island-x-source-chain.glb',
    expectedSize: 2_878_416,
    expectedSha256: '3544b069f1cc059af1e4fa219e8aefb909153515efd00cd9ce589178d4a07522',
  },
  // P184G release registration: exact axis-self-consistent whole-building survivor.
  {
    id: 'p184g-whole-building-survivor-island-x-axis-selfconsistency',
    label: 'P184G whole-building survivor island X axis self-consistency - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p184g-whole-building-survivor-island-x-axis-selfconsistency.glb`,
    objectKey: 'work-test/p184g-whole-building-survivor-island-x-axis-selfconsistency.glb',
    expectedSize: 2_896_392,
    expectedSha256: '94fe2edb781530b76c09286aa39b7ab0c22cc35a028627b32ac833df3e24e9e2',
  },
  // M5B release registration: exact persisted roof-stormwater current/planned WORK_TEST successor.
  {
    id: 'm5b-roof-stormwater-current-planned',
    label: 'M5B roof stormwater current/planned variants - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/m5b-roof-stormwater-current-planned.glb`,
    objectKey: 'work-test/m5b-roof-stormwater-current-planned.glb',
    expectedSize: 2_899_988,
    expectedSha256: '4286e8920c2f5539b909d090f4c0929b896afde61f2f1f070374cad00b581f58',
  },
  // M5B-Z2R: exact M5A-Z2-parented structural rebuild; planned variant is WORK_TEST, not CURRENT.
  {
    id: 'm5b-z2r-roof-stormwater-structural-rebuilt',
    label: 'M5B-Z2R roof stormwater structural rebuilt - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/m5b-z2r-roof-stormwater-structural-rebuilt.glb`,
    objectKey: 'work-test/m5b-z2r-roof-stormwater-structural-rebuilt.glb',
    expectedSize: 2_976_824,
    expectedSha256: '4f2fc0738907fb2a35722739ea8f1f108aeab78c1e63dc09777e55be6604a1d2',
  },
  // P185C viewer/release registration: exact persisted D2015 electrical source overlay.
  {
    id: 'p185c-d2015-electrical-source-overlay',
    label: 'P185C D2015 electrical source overlay - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p185c-d2015-electrical-source-overlay.glb`,
    objectKey: 'work-test/p185c-d2015-electrical-source-overlay.glb',
    expectedSize: 2_934_024,
    expectedSha256: '9599dec3db6a8cf1961f5db1a91d9722566dadd9a4176861e1e087722a3cea6c',
  },
  // P185C-X2 release registration: exact persisted p28-corrected D2015 D 1F electrical source overlay.
  {
    id: 'p185c-x2-d2015-electrical-source-overlay-p28-corrected',
    label: 'P185C-X2 D2015 electrical source overlay p28-corrected - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p185c-x2-d2015-electrical-source-overlay-p28-corrected.glb`,
    objectKey: 'work-test/p185c-x2-d2015-electrical-source-overlay-p28-corrected.glb',
    expectedSize: 2_935_172,
    expectedSha256: '6bcfc10f9b04323229e10b8b3d7f72d2d96458b9dd4170d19a1effd986564b32',
  },
  // P186B viewer/release registration: exact persisted D2015 D 2F wiring source overlay.
  {
    id: 'p186b-d2015-d2f-wiring-mainmass-source-overlay',
    label: 'P186B D 2F wiring main-mass source overlay - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p186b-d2015-d2f-wiring-mainmass-source-overlay.glb`,
    objectKey: 'work-test/p186b-d2015-d2f-wiring-mainmass-source-overlay.glb',
    expectedSize: 3_117_312,
    expectedSha256: '4b5de6b1f99cd3d85de71f826f4e7b7e481c17c1d5dd5e0d508dd8b500866236',
  },
  // P186D-X1 viewer/release registration: exact persisted p28-corrected D2015 lighting source markers.
  {
    id: 'p186d-x1-d2015-lighting-source-markers-p28-corrected',
    label: 'P186D-X1 D2015 lighting source markers p28-corrected - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p186d-x1-d2015-lighting-source-markers-p28-corrected.glb`,
    objectKey: 'work-test/p186d-x1-d2015-lighting-source-markers-p28-corrected.glb',
    expectedSize: 3_166_100,
    expectedSha256: '3283b5938b8aeeb3e627d8ae1b31d0912ce7c7b6239829161dcae6ce991ca868',
  },
  // P186C-X2R release registration: exact persisted p28-corrected D2015 D 1F floor-heating work-route successor.
  {
    id: 'p186c-x2r-d2015-floor-heating-work-routes-p28-corrected',
    label: 'P186C-X2R D2015 floor-heating work routes p28-corrected - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p186c-x2r-d2015-floor-heating-work-routes-p28-corrected.glb`,
    objectKey: 'work-test/p186c-x2r-d2015-floor-heating-work-routes-p28-corrected.glb',
    expectedSize: 3_190_212,
    expectedSha256: '47ab3668fe2b722570216b4b749611b2a6f5f8bd9b157fc91d88ae73bdf34272',
  },
  // P186E-X1 release registration: exact persisted p28-corrected D2015 electrical source-label anchors.
  {
    id: 'p186e-x1-d2015-electrical-source-label-anchors-p28-corrected',
    label: 'P186E-X1 D2015 electrical source label anchors p28-corrected - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p186e-x1-d2015-electrical-source-label-anchors-p28-corrected.glb`,
    objectKey: 'work-test/p186e-x1-d2015-electrical-source-label-anchors-p28-corrected.glb',
    expectedSize: 3_217_892,
    expectedSha256: 'a92cecbdb419048ca985bbc91663f7c511929924bf889cabc8cc3847602dacb5',
  },
  // P186F-X1 release registration: exact persisted D Themo room-level presentation anchors.
  {
    id: 'p186f-x1-d-themo-room-presentation',
    label: 'P186F-X1 D Themo room presentation - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p186f-x1-d-themo-room-presentation.glb`,
    objectKey: 'work-test/p186f-x1-d-themo-room-presentation.glb',
    expectedSize: 3_199_332,
    expectedSha256: '4459d528ddd821958f04b0f4d1be800bdc8aaef9290a792ba72bab95209d83db',
  },
  // P186F-X2 release registration: exact persisted D Themo room-adjacent WORK_TEST successor.
  {
    id: 'p186f-x2-d-themo-room-adjacent-work-assumption',
    label: 'P186F-X2 D Themo room-adjacent work assumption - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p186f-x2-d-themo-room-adjacent-work-assumption.glb`,
    objectKey: 'work-test/p186f-x2-d-themo-room-adjacent-work-assumption.glb',
    expectedSize: 3_201_932,
    expectedSha256: '59fad8cfab19ad6981f53c7969b2d9bd6f33161fe33de0fc23152e6ec38c029f',
  },
  // P186F-X4 exact persisted successor: scene66 carries the corrected three-Themo WORK_TEST presentation.
  // Physical Themo XY, wall host and current door clearance remain explicitly unverified.
  {
    id: 'p186f-x4-d-themo-door-plan-clear-work-assumption',
    label: 'P186F-X4 D Themo door-plan-clear work assumption - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p186f-x4-d-themo-door-plan-clear-work-assumption.glb`,
    objectKey: 'work-test/p186f-x4-d-themo-door-plan-clear-work-assumption.glb',
    expectedSize: 3_228_624,
    expectedSha256: '3089d0f58c23044aa5606d6e8a3306e8dcacaddbcc38961fa22a240e345fbb9f',
  },
  // M5A viewer/release registration: exact persisted drainage topology presentation WORK_TEST.
  {
    id: 'm5a-drain-topology',
    label: 'M5A drainage topology presentation - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/m5a-drain-topology.glb`,
    objectKey: 'work-test/m5a-drain-topology.glb',
    expectedSize: 2_903_856,
    expectedSha256: 'e9455f8be8062ce7ebeca3046711896f12d990aad53e03226d87afc416bbb69e',
  },
  // M5A-R2 whole-building CURRENT candidate: exact metadata-only successor of reviewed drainage topology.
  {
    id: 'm5a-r2-whole-building-current-candidate-r730',
    label: 'M5A-R2 whole-building CURRENT candidate R730 - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/m5a-r2-whole-building-current-candidate-r730.glb`,
    objectKey: 'work-test/m5a-r2-whole-building-current-candidate-r730.glb',
    expectedSize: 2_907_116,
    expectedSha256: 'bc531cecf7f5131ea18ad0d5f16c60526e08c982b9af3c9153a7c7ae5e3d9334',
  },
  // M5A-R3 Z1C release registration: exact persisted relative-Z functional NW-continuity successor.
  {
    id: 'm5a-r3-z1c-relative-z-functional-nw-continuity',
    label: 'M5A-R3 Z1C relative-Z functional NW continuity - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/m5a-r3-z1c-relative-z-functional-nw-continuity.glb`,
    objectKey: 'work-test/m5a-r3-z1c-relative-z-functional-nw-continuity.glb',
    expectedSize: 2_930_908,
    expectedSha256: '26b459e66f0bd1749d273de54f120836a76f6a4ada9f66f185651452010505b6',
  },
  // M5A-Z2 release registration: exact persisted host-floor-datum absolute-Z WORK_TEST successor.
  {
    id: 'm5a-z2-absolute-z-host-floor-datum',
    label: 'M5A-Z2 drainage absolute-Z host-floor datum - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/m5a-z2-absolute-z-host-floor-datum.glb`,
    objectKey: 'work-test/m5a-z2-absolute-z-host-floor-datum.glb',
    expectedSize: 2_958_672,
    expectedSha256: 'e15e265ee4267bb26214eaaab338b786388afb2d3a5b9dc37ecdb92e0815d4cb',
  },
  // P164D-V viewer integration: exact P164B corrected-stair successor.
  {
    id: 'p164b-d-corrected-stair',
    label: 'P164B D corrected stair topology - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p164b-d-corrected-stair.glb`,
    objectKey: 'work-test/p164b-d-corrected-stair.glb',
    expectedSize: 1_583_912,
    expectedSha256: 'db35b42575f1e287905d97d89483982b9354e60b1a8fe806ab29fb26d6103ca9',
  },
  // P167H viewer integration: exact P167F whole-building precise-stair successor.
  {
    id: 'p167f-whole-building-precise-stair',
    label: 'P167F whole-building precise stair successor - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p167f-whole-building-precise-stair.glb`,
    objectKey: 'work-test/p167f-whole-building-precise-stair.glb',
    expectedSize: 2_070_576,
    expectedSha256: '66e8589ec8b904cde6fee3b80ba7c0e01db0f1d66ed88455a6d5ddf9f9442bd8',
  },
  // P168C viewer integration: exact P168A whole-building roof/eave correction successor.
  {
    id: 'p168a-whole-building-roof-eave-correction',
    label: 'P168A whole-building roof/eave correction - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p168a-whole-building-roof-eave-correction.glb`,
    objectKey: 'work-test/p168a-whole-building-roof-eave-correction.glb',
    expectedSize: 2_076_876,
    expectedSha256: 'a9d0672283f15f2ab8cbd527242cb8982b1dab81e86e86b7dad1bfe42dbd1590',
  },
  // P169C viewer integration: exact P169A whole-building A-C storage visible envelope.
  {
    id: 'p169a-whole-building-ac-storage-visible',
    label: 'P169A whole-building A-C storage visible envelope - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p169a-whole-building-ac-storage-visible.glb`,
    objectKey: 'work-test/p169a-whole-building-ac-storage-visible.glb',
    expectedSize: 2_093_060,
    expectedSha256: '12036d1c70e8568a37246d3fe4fe76917095c37ad3f0155e488a8b039c8cfe7b',
  },
  // P169G viewer integration: exact P169F A-C storage-door presentation successor.
  {
    id: 'p169f-whole-building-ac-storage-doors',
    label: 'P169F A-C storage doors - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p169f-whole-building-ac-storage-doors.glb`,
    objectKey: 'work-test/p169f-whole-building-ac-storage-doors.glb',
    expectedSize: 2_104_452,
    expectedSha256: '36d4e73eb32ea5d629d4a755cbcdbdc65fbd9f7dd38a8e871f7e40d8ef687e15',
  },
  // P159 viewer integration: exact whole-building storage context successor.
  {
    id: 'p159-whole-building-storage-context',
    label: 'P159 whole-building storage context successor - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p159-whole-building-storage-context.glb`,
    objectKey: 'work-test/p159-whole-building-storage-context.glb',
    expectedSize: 1_992_656,
    expectedSha256: '085877147e8ee50b69d8fa932bdb6d25bece04be187ec5453e9f73de50d1a5d0',
  },
  // P160 viewer integration: exact D composite architecture carrier.
  {
    id: 'p160-d-composite-architecture',
    label: 'P160 D composite architecture carrier - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p160-d-composite-architecture.glb`,
    objectKey: 'work-test/p160-d-composite-architecture.glb',
    expectedSize: 1_559_168,
    expectedSha256: '773b64f6413237111c9abf6420ccdf52ee5f61f90717618a1fe855f85000f3d7',
  },
  // P154E-B viewer integration: exact P154C D wall-solid + cutout candidate.
  {
    id: 'p154c-d-wall-cutouts',
    label: 'P154C D wall solids + door/window cutouts - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p154c-d-wall-cutouts.glb`,
    objectKey: 'work-test/p154c-d-wall-cutouts.glb',
    expectedSize: 1_535_172,
    expectedSha256: '0653be4435879acb479ca272dc8fd4a3c7299c863c0082797236d4c5c20167c0',
  },
  // P153E-B viewer integration: exact P153C D stair + guard/lowWall candidate.
  {
    id: 'p153c-d-stair-guard-lowwall',
    label: 'P153C D stair + guard/lowWall - WORK_TEST',
    path: `${PRIVATE_WORK_TEST_PREFIX}/p153c-d-stair-guard-lowwall.glb`,
    objectKey: 'work-test/p153c-d-stair-guard-lowwall.glb',
    expectedSize: 1_743_512,
    expectedSha256: '03525ed32e75f721c90dee0a566abea2d00c742a5f4d29ec43c2b13fafe7ed94',
  },
] as const satisfies readonly PrivateWorkTestCandidate[];

const M5A_Z2D_D100_D300_DIAMETER_CANDIDATE = {
  id: 'm5a-z2d-d100-d300-diameter',
  label: 'M5A-Z2D D100 pipes + D300/D315 wells - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/m5a-z2d-d100-d300-diameter.glb`,
  objectKey: 'work-test/m5a-z2d-d100-d300-diameter.glb',
  expectedSize: 3_085_140,
  expectedSha256: '15047af6e2f7db2080f554d241d66625a6797f5e24ae737b19627ae1f4aa87fd',
} as const satisfies PrivateWorkTestCandidate;

// R1125 is the exact, immutable source-metadata successor of the G2b drainage WORK_TEST.
// Five route diameters have a general salaoja nominal Ø100 class; PVK discharge
// and parking physical diameters remain UNKNOWN. Never publish to CURRENT.
const M5A_R1125_PVK_DIAMETER_SOURCE_SPLIT_CANDIDATE = {
  id: 'm5a-r1125-pvk-diameter-source-split',
  label: 'M5A R1125 5 salaoja nominal D100 + 2 PVK diameter UNKNOWN - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/m5a-r1125-pvk-diameter-source-split.glb`,
  objectKey: 'work-test/m5a-r1125-pvk-diameter-source-split.glb',
  expectedSize: 3_112_432,
  expectedSha256: 'c465417fc101e7de495d0a04bb4feb2bee61b80cd5efccf876f6eb76326f9a48',
} as const satisfies PrivateWorkTestCandidate;

// R1125's original source scene63 remains immutable and independently available.
// The exact, G2b-persisted ZIP holds ONE inner scene64 GLB with seven visual
// source-route numbers. Five carry only system-general nominal D100 metadata;
// the two PVK physical diameters, installed coordinates and as-built status
// remain UNKNOWN. One local 4-camera QA had a 1-pixel parity warning.
// Publisher allowlisting is NOT viewer autoload, WebGL pixel QA or human review.
const M5A_R1125_SCENE64_NUMBERED_ROUTES_CANDIDATE = {
  id: 'm5a-r1125-scene64-seven-numbered-route-labels-20261018',
  label: 'M5A R1125 seven source-ID route numbers - noncanonical WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/m5a-r1125-scene64-seven-numbered-route-labels-20261018.glb`,
  objectKey: 'work-test/m5a-r1125-scene64-seven-numbered-route-labels-20261018.glb',
  expectedSize: 3_179_132,
  expectedSha256: 'f5e504df44a3b8d58d61bcc3c7af45639a4d53fd17e8c07ef39346e969d0536d',
} as const satisfies PrivateWorkTestCandidate;

const M5A_Z2D_R1090_WELL_TOP_GROUND_SURFACE_CANDIDATE = {
  id: 'm5a-z2d-r1090-well-top-ground-surface',
  label: 'M5A-Z2D R1090 well-top ground-surface correction - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/m5a-z2d-r1090-well-top-ground-surface.glb`,
  objectKey: 'work-test/m5a-z2d-r1090-well-top-ground-surface.glb',
  expectedSize: 3_103_036,
  expectedSha256: '3adf908ae64ff75a235823223f32b1cf36de16fb03321e75c8816dd16212739a',
} as const satisfies PrivateWorkTestCandidate;

// Presentation-only planned SOK2/SOK3 raise markers; the source quote names neither
// well nor raise heights, and this candidate never represents an as-built extension.
const M5A_R1115_SOK23_PLANNED_RAISE_PRESENCE_CANDIDATE = {
  id: 'm5a-r1115-sok23-planned-raise-presence',
  label: 'M5A R1115 planned SOK2/SOK3 well raise presence - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/m5a-r1115-sok23-planned-raise-presence.glb`,
  objectKey: 'work-test/m5a-r1115-sok23-planned-raise-presence.glb',
  expectedSize: 3_108_436,
  expectedSha256: '5dd97f9d6b1bd7c2c4c6e39920b5d8899178f01f6857effb05b7b38686cb534b',
} as const satisfies PrivateWorkTestCandidate;

const M5B_R1109_FIVE_DOWNSPOUT_PRESENCE_ZONES_CANDIDATE = {
  id: 'm5b-r1109-five-downspout-presence-zones',
  label: 'M5B R1109 five downspout presence zones - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/m5b-r1109-five-downspout-presence-zones.glb`,
  objectKey: 'work-test/m5b-r1109-five-downspout-presence-zones.glb',
  expectedSize: 3_102_172,
  expectedSha256: '92275bb2ecf61054c0bb015d69800b85a899d11f9170a485ccbf62238373fc10',
} as const satisfies PrivateWorkTestCandidate;

// P137E source-bound D1F scene67: original P123C wall + three wall-mounted Themos.
// Exact raw Drive file 17FqR79AIjJhScxdydK0HG1RX0P53e0wf was authenticated
// by the machine publisher; this is WORK_TEST, not CURRENT or as-built.
const P137E_D1F_THREE_WALL_MOUNTED_THEMOS_CANDIDATE = {
  id: 'p137e-d1f-three-wall-mounted-themos',
  label: 'P137E D1F P123C original wall + three Themos - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/p137e-d1f-three-wall-mounted-themos.glb`,
  objectKey: 'work-test/p137e-d1f-three-wall-mounted-themos.glb',
  expectedSize: 3_258_268,
  expectedSha256: '07331f15ca223a5db8e0e8ea8955d7707f880cef23ca80b09dc6611730ae0b7d',
} as const satisfies PrivateWorkTestCandidate;

// Source-preserving D1F four-variant wall hypothesis, retained as WORK_TEST.
// Exact identity is independently derived from complete raw Drive bytes.
const D1F_COMBINED_WALL_115_100_CANDIDATE = {
  id: 'd1f-combined-wall-115-100-20261013',
  label: 'D1F combined 115/100 wall hypothesis - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/d1f-combined-wall-115-100-20261013.glb`,
  objectKey: 'work-test/d1f-combined-wall-115-100-20261013.glb',
  expectedSize: 3_544_904,
  expectedSha256: '1cb9a785e51a00b8abe9bbd81801c25326f5219740bdc18176649ee39b35b0a2',
} as const satisfies PrivateWorkTestCandidate;

const D1F_MEASURED_WALL_BASIN_CANDIDATE = {
  id: 'd1f-measured-wall-140-100-2350-b710-basin-20261014',
  label: 'D1F - seinät ja allastaso - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/d1f-measured-wall-140-100-2350-b710-basin-20261014.glb`,
  objectKey: 'work-test/d1f-measured-wall-140-100-2350-b710-basin-20261014.glb',
  expectedSize: 3602032,
  expectedSha256: '7da6b1e6ada391556ca3600346f1586ed2507ac86b4e489cb689e6e6cd11de71',
} as const satisfies PrivateWorkTestCandidate;

const D1F_FINISHED_FACE_2360_CANDIDATE = {
  id: 'd1f-finished-face-2360-wall-basin-20261014',
  label: 'D1F - 2360 mm valmispinnat ja allastaso - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/d1f-finished-face-2360-wall-basin-20261014.glb`,
  objectKey: 'work-test/d1f-finished-face-2360-wall-basin-20261014.glb',
  expectedSize: 3654796,
  expectedSha256: '826633aba10b590935dc029358b1233957ab37ee7e167a5adfdab713617d8523',
} as const satisfies PrivateWorkTestCandidate;

const D1F_FOUR_REVIEW_CORRECTIONS_CANDIDATE = {
  id: 'd1f-four-review-corrections-20261014',
  label: 'D1F - katselmuksen neljä korjausta - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/d1f-four-review-corrections-20261014.glb`,
  objectKey: 'work-test/d1f-four-review-corrections-20261014.glb',
  expectedSize: 3725836,
  expectedSha256: '9184920f910dca957f70aaba70774e47880c794a14c6156c451f7fa45a917824',
} as const satisfies PrivateWorkTestCandidate;

const D1F_BATHROOM_SURFACES_CANDIDATE = {
  id: 'd1f-bathroom-surfaces-cabinet-20261015',
  label: 'D1F - kylpyhuoneen pinnat ja laatikosto - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/d1f-bathroom-surfaces-cabinet-20261015.glb`,
  objectKey: 'work-test/d1f-bathroom-surfaces-cabinet-20261015.glb',
  expectedSize: 5568028,
  expectedSha256: '330dd1fdd0476f2fc323b69fe8a09a15359d0f50381a91f32aa0b1a04d10b256',
} as const satisfies PrivateWorkTestCandidate;

const D1F_WC_THEMO_CANDIDATE = {
  id: 'd1f-wc-enclosure-themos-20261015',
  label: 'D1F - wc:n koteloseinä ja Themot - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/d1f-wc-enclosure-themos-20261015.glb`,
  objectKey: 'work-test/d1f-wc-enclosure-themos-20261015.glb',
  expectedSize: 6823992,
  expectedSha256: '58996e56efbcfa6900e668ebb31d76d05fa7c7e4b95a285f629b49189d3bc4e3',
} as const satisfies PrivateWorkTestCandidate;

const D1F_SERVICE_CANDIDATE = {
  id: 'd1f-bathroom-service-heating-20261015',
  label: 'D1F - kylpyhuone, huolto ja lattialämmitys - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/d1f-bathroom-service-heating-20261015.glb`,
  objectKey: 'work-test/d1f-bathroom-service-heating-20261015.glb',
  expectedSize: D1F_SERVICE_PREVIOUS.asset.bytes,
  expectedSha256: D1F_SERVICE_PREVIOUS.asset.sha256,
} as const satisfies PrivateWorkTestCandidate;

const D1F_WC3530_CENTERED_CANDIDATE = {
  id: 'd1f-wc-nordic3530-centered-20261016',
  label: 'D1F - WC Nordic³ 3530 keskitetty - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/d1f-wc-nordic3530-centered-20261016.glb`,
  objectKey: 'work-test/d1f-wc-nordic3530-centered-20261016.glb',
  expectedSize: D1F_SERVICE_CENTERED.asset.bytes,
  expectedSha256: D1F_SERVICE_CENTERED.asset.sha256,
} as const satisfies PrivateWorkTestCandidate;

const D1F_WC450_CLOSED_CANDIDATE = {
  id: 'd1f-wc-closed-lid-450-20261016',
  label: 'D1F - WC Nordic³ 3530, kansi 450 mm - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/d1f-wc-closed-lid-450-20261016.glb`,
  objectKey: 'work-test/d1f-wc-closed-lid-450-20261016.glb',
  expectedSize: D1F_SERVICE_CLOSED_LID_450.asset.bytes,
  expectedSha256: D1F_SERVICE_CLOSED_LID_450.asset.sha256,
} as const satisfies PrivateWorkTestCandidate;

const D1F_WC450_SURFACE_FIX_CANDIDATE = {
  id: 'd1f-wc-closed-lid-450-surface-fix-20261017',
  label: 'D1F - WC Nordic³ 3530, korjattu kansi 450 mm - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/d1f-wc-closed-lid-450-surface-fix-20261017.glb`,
  objectKey: 'work-test/d1f-wc-closed-lid-450-surface-fix-20261017.glb',
  expectedSize: D1F_SERVICE_ASSET.bytes,
  expectedSha256: D1F_SERVICE_ASSET.sha256,
} as const satisfies PrivateWorkTestCandidate;

// Source-bound, noncanonical 124-scene photo + curved shower glass; no human review or CURRENT promotion.
// Exact read-only ODENSVIK 001.939.37 bowl + integrated countertop successor.
// Product-shape WORK_TEST only; the measured counter outline and accepted WC remain unchanged.
const D1F_ODENSVIK_BASIN_CORRECTION_CANDIDATE = {
  id: 'd1f-odensvik-00193937-basin-correction-20261017',
  label: 'D1F - IKEA ODENSVIK 001.939.37 allas ja taso - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/d1f-odensvik-00193937-basin-correction-20261017.glb`,
  objectKey: 'work-test/d1f-odensvik-00193937-basin-correction-20261017.glb',
  expectedSize: 8876156,
  expectedSha256: '362f5dce1041e8f529ed8f69a10d06dad58b59d8bfad0fe9db31c62d870f2e25',
} as const satisfies PrivateWorkTestCandidate;

// Exact G2b source-corrected ODENSVIK successor: 104 counter side-face
// winding repairs. The ZIP has exactly one glTF2 GLB; enforce the inner GLB
// bytes/hash, never the ZIP hash. It preserves the original 40 source semantic
// pointers in scenes 108..111 and previews NEW corrected scene112 by default.
// This is a distinct noncanonical WORK_TEST candidate, NOT a replacement for
// the formal old-source 40-pointer viewer review or any human approval.
const D1F_ODENSVIK_WINDING_CORRECTED_ZIP_CANDIDATE = {
  id: 'd1f-odensvik-00193937-counter-winding-fixed-20261018',
  label: 'D1F - IKEA ODENSVIK 001.939.37 tasopinnat korjattu - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/d1f-odensvik-00193937-counter-winding-fixed-20261018.glb`,
  objectKey: 'work-test/d1f-odensvik-00193937-counter-winding-fixed-20261018.glb',
  expectedSize: 8899324,
  expectedSha256: 'e9cbdd7dbebeab78d57939f8758c5cb467f481d79f6bb1550f5e35f09344a1bb',
} as const satisfies PrivateWorkTestCandidate;

// Source-verified merged D1F KPH 01+02+04 WORK_TEST only: square drains,
// shower chrome details, 65 mm riser continuity and basin faucet. The source
// is a Drive ZIP with ONE raw GLB; expected bytes/hash refer to that GLB,
// never to the ZIP. This candidate is NOT current/as-built or human approved.
const D1F_KPH_010204_ZIP_CANDIDATE = {
  id: 'd1f-kph-010204-square-drains-shower-faucet-20261018',
  label: 'D1F KPH - neliökaivot, suihkut ja hanat - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/d1f-kph-010204-square-drains-shower-faucet-20261018.glb`,
  objectKey: 'work-test/d1f-kph-010204-square-drains-shower-faucet-20261018.glb',
  expectedSize: 9042688,
  expectedSha256: '01ff6b883e3aeeb291261f7dfb6e17a89e61e3b913e6b30766a157cb07bb2f7c',
} as const satisfies PrivateWorkTestCandidate;

const D1F_SHOWER_PHOTO_CANDIDATE = {
  id: 'd1f-shower-glass-photo-20261016',
  label: 'D1F - kaareva suihkulasi 900x900 ja laattapinnat - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/d1f-shower-glass-photo-20261016.glb`,
  objectKey: 'work-test/d1f-shower-glass-photo-20261016.glb',
  expectedSize: D1F_SHOWER_PHOTO_SOURCE.bytes,
  expectedSha256: D1F_SHOWER_PHOTO_SOURCE.sha256,
} as const satisfies PrivateWorkTestCandidate;

// Noncanonical source156 D1F room with user-correct Bosch-left, U-sauna,
// two photo-derived shower pulls, white shelf and user-measured 305 mm mirror
// separation CONDITIONALLY modeled from an unverified sauna-wall reference.
// Optional scene157 retains historical HELMI six lights and photo tile marks,
// never asserts installed count/geometry. Exact source-bound WORK_TEST only;
// current physical XY, tiles, shelf fit and heater clearance remain UNKNOWN.
// No CURRENT/canonical/asBuilt/HUMAN_REVIEW promotion.
const D1F_SCENE156_SOURCE_ROOM_WORK_TEST_CANDIDATE = {
  id: 'd1f-source156-mirror305-k2-oak-u-two-pulls-20261018',
  label: 'D1F source156 - K2, U-sauna, 2 vedintä, hylly, ehdollinen peili305 - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/d1f-source156-mirror305-k2-oak-u-two-pulls-20261018.glb`,
  objectKey: 'work-test/d1f-source156-mirror305-k2-oak-u-two-pulls-20261018.glb',
  expectedSize: 9792656,
  expectedSha256: '14eed1eff91785682ac7d5c7cd0e9dec6b2ba053f41f539242e2ab120a29af51',
} as const satisfies PrivateWorkTestCandidate;

// Presentation-only SOURCE156 source-preserving seven per-target perspective camera
// scenes158..164, each with reversible wall2448 cutaway. Default scene156
// and all original nodes/meshes/BIN remain unchanged. Existing ZIP on G2b
// is immutable source; expectedSize/hash bind to its ONLY contained real GLB.
// No source geometry, CURRENT, canonical, as-built or HUMAN_REVIEW promotion.
const D1F_SOURCE156_SEVEN_CAMERA_CUTAWAY_CANDIDATE = {
  id: 'd1f-source156-seven-camera-cutaway-20261019',
  label: 'D1F source156 - seitsemän kohdenäkymää ja esityksellinen seinän piilotus - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/d1f-source156-seven-camera-cutaway-20261019.glb`,
  objectKey: 'work-test/d1f-source156-seven-camera-cutaway-20261019.glb',
  expectedSize: 9919356,
  expectedSha256: '68318b8d41b7919f0afde842ca9d311d8612e2173ded5374c6cb76f118491782',
} as const satisfies PrivateWorkTestCandidate;

// Noncanonical combined source156 successor from exact G2b, default source156 intact.
// Optional scenes165..174: seven original cameras, visual floor v02 (pitch
// assumed 100mm / 104mm unresolved), and three unmeasured KPH07 B face
// offset alternatives (+/-25mm). Presentation-only WORK_TEST, never as-built.
const D1F_SOURCE156_FLOOR_V02_B_SEVEN_CAMERA_CANDIDATE = {
  id: 'd1f-source156-floor-v02-b-seven-cameras-20261019',
  label: 'D1F source156 - 7 kameraa, lattia v02 ja 3 B-oviaukkovaihtoehtoa - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/d1f-source156-floor-v02-b-seven-cameras-20261019.glb`,
  objectKey: 'work-test/d1f-source156-floor-v02-b-seven-cameras-20261019.glb',
  expectedSize: 10112304,
  expectedSha256: 'a3ab1928ec415678b026513e95e88278b8983ff56b547a071186a63dbf1f6757',
} as const satisfies PrivateWorkTestCandidate;

// PoC 19.10.2026: SHARED300 scene299 (sauna U + PC90, two sauna windows, 2 IV,
// 2 drains, M5A/M5B) extracted verbatim as the GLB's ONLY/default scene, so the
// generic viewer path (gltf.scene) shows it with no scene selector. Geometry
// bytes identical to source scene299 (737 primitives, verified digest).
// Source: Drive 1M7UGzi5hE1Ng5RZRMftXUdmcmsgr-AvK; publish-work-test extracts
// scene 299 itself (registry extractScene). WORK_TEST, never as-built.
const SHARED300_SCENE299_DEFAULT_CANDIDATE = {
  id: 'shared300-sauna-windows-scene299-default-20261019',
  label: 'Yhteismalli 300 - sauna, 2 ikkunaa, IV, kaivot (scene299 oletuksena) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/shared300-sauna-windows-scene299-default-20261019.glb`,
  objectKey: 'work-test/shared300-sauna-windows-scene299-default-20261019.glb',
  expectedSize: 1754724,
  expectedSha256: '9da91ef4a972e0c16c919d092e2768f338ae4861a161afc05d991adc3286c60a',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-19 from Drive queue file 1ONonk83k_sVz5G42Ggq10ZJdgn_lnf5d
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_LINJASTOTESTI_SHARED300_SAUNA_1ONONK83_CANDIDATE = {
  id: 'auto-linjastotesti-shared300-sauna-1ononk83',
  label: 'Auto: LINJASTOTESTI SHARED300 sauna (scene299) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-linjastotesti-shared300-sauna-1ononk83.glb`,
  objectKey: 'work-test/auto-linjastotesti-shared300-sauna-1ononk83.glb',
  expectedSize: 1754724,
  expectedSha256: '9da91ef4a972e0c16c919d092e2768f338ae4861a161afc05d991adc3286c60a',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-19 from Drive queue file 1qLW0IOGP50y-WMHco9dIjsJoQDKtH4Sl
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_KOKO_RAKENNUS_T12_TONTTIRAJA_KATTOLUUKKU1985_WORK_TEST_20261019_1QLW0IOG_CANDIDATE = {
  id: 'auto-ylisrinne-koko-rakennus-t12-tonttiraja-kattoluukku1985-work-test-20261019-1qlw0iog',
  label: 'Auto: Ylisrinne KOKO RAKENNUS T12 tonttiraja kattoluukku1985 WORK TEST 20261019 (scene63) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-koko-rakennus-t12-tonttiraja-kattoluukku1985-work-test-20261019-1qlw0iog.glb`,
  objectKey: 'work-test/auto-ylisrinne-koko-rakennus-t12-tonttiraja-kattoluukku1985-work-test-20261019-1qlw0iog.glb',
  expectedSize: 1449896,
  expectedSha256: '9ac546d1eb7842f9afc66486d4aff406317e0c4675b8cae1f00c12507355c8f6',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-19 from Drive queue file 1wVoUCZRUZFtv34yL0XdP0GOV3oCwRyAu
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SALAOJAT_KOKO_JARJESTELMA_LOPPUKATSELMUS_WORK_TEST_20261020_1WVOUCZR_CANDIDATE = {
  id: 'auto-ylisrinne-salaojat-koko-jarjestelma-loppukatselmus-work-test-20261020-1wvouczr',
  label: 'Auto: Ylisrinne SALAOJAT KOKO JARJESTELMA LOPPUKATSELMUS WORK TEST 20261020 - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-salaojat-koko-jarjestelma-loppukatselmus-work-test-20261020-1wvouczr.glb`,
  objectKey: 'work-test/auto-ylisrinne-salaojat-koko-jarjestelma-loppukatselmus-work-test-20261020-1wvouczr.glb',
  expectedSize: 911532,
  expectedSha256: '4023df3c712245484635acac64dd020691ebd27756f928c5a88936f269b45c99',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-19 from Drive queue file 1i7yH3uNvKfLpJmKqsRukpHreUDHifgsb
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D1F_KPH09_THEMO_KYTKINLINJA_WORK_TEST_SOURCE68_20261019_1I7YH3UN_CANDIDATE = {
  id: 'auto-ylisrinne-d1f-kph09-themo-kytkinlinja-work-test-source68-20261019-1i7yh3un',
  label: 'Auto: Ylisrinne D1F KPH09 THEMO KYTKINLINJA WORK TEST SOURCE68 20261019 (scene68) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d1f-kph09-themo-kytkinlinja-work-test-source68-20261019-1i7yh3un.glb`,
  objectKey: 'work-test/auto-ylisrinne-d1f-kph09-themo-kytkinlinja-work-test-source68-20261019-1i7yh3un.glb',
  expectedSize: 45028,
  expectedSha256: 'ae65fab043f4662926dc3b72fdb85d9e315a824b2074e5a3e339dd06c768ab40',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-20 from Drive queue file 1ECb-CHk91Hrqlm_y9vQLbyvQscxaJXqk
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D1F_KPH09_KEINU_JA_KIERTO_WORK_TEST_20261020_1ECBCHK9_CANDIDATE = {
  id: 'auto-ylisrinne-d1f-kph09-keinu-ja-kierto-work-test-20261020-1ecbchk9',
  label: 'Auto: Ylisrinne D1F KPH09 KEINU JA KIERTO WORK TEST 20261020 (scene69) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d1f-kph09-keinu-ja-kierto-work-test-20261020-1ecbchk9.glb`,
  objectKey: 'work-test/auto-ylisrinne-d1f-kph09-keinu-ja-kierto-work-test-20261020-1ecbchk9.glb',
  expectedSize: 122452,
  expectedSha256: '0f8388e98717baeef3bad9f2e2f9a8c32b8e312bf3488250e4c17382cacf3b02',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-20 from Drive queue file 1dyf7YBK0_cn0FQ6k001MjlZXG-zuYlDv
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED301_KPH09_ROCKER_ROTARY_USER_TOP1020_WORK_TEST_20261020_1DYF7YBK_CANDIDATE = {
  id: 'auto-ylisrinne-shared301-kph09-rocker-rotary-user-top1020-work-test-20261020-1dyf7ybk',
  label: 'Auto: Ylisrinne SHARED301 KPH09 rocker rotary user top1020 WORK TEST 20261020 (scene300) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared301-kph09-rocker-rotary-user-top1020-work-test-20261020-1dyf7ybk.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared301-kph09-rocker-rotary-user-top1020-work-test-20261020-1dyf7ybk.glb',
  expectedSize: 1763244,
  expectedSha256: 'f6fe60721af16b478b40452ac89207c71ac980023990aace8d5bda2d204d25d7',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-20 from Drive queue file 1hiDRKmiwITXCUQHVnyRODgjC6mjHRXdh
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_KPH09_PHOTO_PROPORTIONS_WORK_TEST_20261020_1HIDRKMI_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-kph09-photo-proportions-work-test-20261020-1hidrkmi',
  label: 'Auto: Ylisrinne SHARED302 KPH09 photo proportions WORK TEST 20261020 (scene301) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-kph09-photo-proportions-work-test-20261020-1hidrkmi.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-kph09-photo-proportions-work-test-20261020-1hidrkmi.glb',
  expectedSize: 1792816,
  expectedSha256: '94ce14fe308a1591db31a72a0db01f5fdcb125865c95d117377fd9f7d1f4d6dd',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-20 from Drive queue file 1UPlDDRwI3-s4TWOJoVvBtt90DgbJ6MX4
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_SAHKO_RYHMAT_JA_ERIKOISMERKINNAT_P186E_X1_WORK_TEST_20261020_1UPLDDRW_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-sahko-ryhmat-ja-erikoismerkinnat-p186e-x1-work-test-20261020-1uplddrw',
  label: 'Auto: Ylisrinne D2015 SAHKO RYHMAT JA ERIKOISMERKINNAT P186E X1 WORK TEST 20261020 (scene64) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-sahko-ryhmat-ja-erikoismerkinnat-p186e-x1-work-test-20261020-1uplddrw.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-sahko-ryhmat-ja-erikoismerkinnat-p186e-x1-work-test-20261020-1uplddrw.glb',
  expectedSize: 1699408,
  expectedSha256: 'd73ba921b05bad28bc482be61bbe5be71e03d3abe6de77c95014de88c5e44cd4',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-20 from Drive queue file 1yEtnbQuRY1ezbKRCy-gld0n9UXxcc4g-
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SALAOJAT_RING_R2_KAIVOT_KULMISSA_PVK_D500_WORK_TEST_20261020_1YETNBQU_CANDIDATE = {
  id: 'auto-ylisrinne-salaojat-ring-r2-kaivot-kulmissa-pvk-d500-work-test-20261020-1yetnbqu',
  label: 'Auto: Ylisrinne SALAOJAT RING R2 KAIVOT KULMISSA PVK D500 WORK TEST 20261020 (scene1) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-salaojat-ring-r2-kaivot-kulmissa-pvk-d500-work-test-20261020-1yetnbqu.glb`,
  objectKey: 'work-test/auto-ylisrinne-salaojat-ring-r2-kaivot-kulmissa-pvk-d500-work-test-20261020-1yetnbqu.glb',
  expectedSize: 843296,
  expectedSha256: '2c089c20ff548e82e3202a358fab6e497f6c0f0e7e9fbfc237ba5f86955fd08b',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-20 from Drive queue file 1TVd8-o38QYyOWTQEveXNIps6MaD9uVPX
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_LATTIALAMMITYS_KAAPELIT_ABC_P186C_X2R_WORK_TEST_20261020_1TVD8O38_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-lattialammitys-kaapelit-abc-p186c-x2r-work-test-20261020-1tvd8o38',
  label: 'Auto: Ylisrinne D2015 LATTIALAMMITYS KAAPELIT ABC P186C X2R WORK TEST 20261020 - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-lattialammitys-kaapelit-abc-p186c-x2r-work-test-20261020-1tvd8o38.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-lattialammitys-kaapelit-abc-p186c-x2r-work-test-20261020-1tvd8o38.glb',
  expectedSize: 3190212,
  expectedSha256: '47ab3668fe2b722570216b4b749611b2a6f5f8bd9b157fc91d88ae73bdf34272',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-20 from Drive queue file 1YOvlX2V1BTyTQjMXG01yyW3mjYoJ1-9R
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_TERASSI_WORK_TEST_20261020_1YOVLX2V_CANDIDATE = {
  id: 'auto-ylisrinne-d-terassi-work-test-20261020-1yovlx2v',
  label: 'Auto: Ylisrinne D TERASSI WORK TEST 20261020 (scene300) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-terassi-work-test-20261020-1yovlx2v.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-terassi-work-test-20261020-1yovlx2v.glb',
  expectedSize: 1629380,
  expectedSha256: '3973db8ac654a33581ba57453dff366278dc0bbdb58c7162c11785b33cc43d80',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 1L_TfR1LYWzC4o4uZUwJF_qS7icwyO1_A
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_P186E_X1_ERILLISVIENTI_WORK_TEST_20261021_1LTFR1LY_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-p186e-x1-erillisvienti-work-test-20261021-1ltfr1ly',
  label: 'Auto: Ylisrinne D2015 P186E X1 ERILLISVIENTI WORK TEST 20261021 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-p186e-x1-erillisvienti-work-test-20261021-1ltfr1ly.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-p186e-x1-erillisvienti-work-test-20261021-1ltfr1ly.glb',
  expectedSize: 1700608,
  expectedSha256: 'd09cb8dbd253a23adada353490379e8fdd83be4babb53f6f72741b3da7165346',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 1sNJ66tNEmKtV2pIJQVdYywD_ZWtq32bm
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_GLTF_RAKENNEKORJAUS_WORK_TEST_20261021_1SNJ66TN_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-gltf-rakennekorjaus-work-test-20261021-1snj66tn',
  label: 'Auto: Ylisrinne SHARED302 GLTF RAKENNEKORJAUS WORK TEST 20261021 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-gltf-rakennekorjaus-work-test-20261021-1snj66tn.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-gltf-rakennekorjaus-work-test-20261021-1snj66tn.glb',
  expectedSize: 1802568,
  expectedSha256: '04da121a089dba6df8ea9229edb92ed3e10d72bc9b53a427f29b06a232b0c6b1',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 1JzKNHgqHBtQGfG4-0-rJKh04rTjj3EmG
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_D2F_SOURCELINKS_WORK_TEST_20261021_1JZKNHGQ_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-d2f-sourcelinks-work-test-20261021-1jzknhgq',
  label: 'Auto: Ylisrinne D2015 D2F sourceLinks WORK TEST 20261021 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-d2f-sourcelinks-work-test-20261021-1jzknhgq.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-d2f-sourcelinks-work-test-20261021-1jzknhgq.glb',
  expectedSize: 1709536,
  expectedSha256: 'cf0f55c1a9b4d9b5747a5981b317634096d15dc1b3485ee7bb07f195d7ef943f',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 15zEaBSUD86glDS4Ik0mHA-Oq2jF7ySMS
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_KPH09_LASIKAARI_RITILAT_KYTKINKEHYS_WORK_TEST_20261021_15ZEABSU_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-kph09-lasikaari-ritilat-kytkinkehys-work-test-20261021-15zeabsu',
  label: 'Auto: Ylisrinne SHARED302 KPH09 lasikaari ritilat kytkinkehys WORK TEST 20261021 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-kph09-lasikaari-ritilat-kytkinkehys-work-test-20261021-15zeabsu.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-kph09-lasikaari-ritilat-kytkinkehys-work-test-20261021-15zeabsu.glb',
  expectedSize: 1834120,
  expectedSha256: 'd533ca18e16d16e0e1f7bb5b7dc37119f92f082511461160de2552f81157eec3',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 10yZxIpu_YSxJYUSCbjsDY1reb4i1civq
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SALAOJAT_RING_R2_SOURCELINKS_WORK_TEST_20261021_10YZXIPU_CANDIDATE = {
  id: 'auto-ylisrinne-salaojat-ring-r2-sourcelinks-work-test-20261021-10yzxipu',
  label: 'Auto: Ylisrinne SALAOJAT RING R2 SOURCELINKS WORK TEST 20261021 (scene1) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-salaojat-ring-r2-sourcelinks-work-test-20261021-10yzxipu.glb`,
  objectKey: 'work-test/auto-ylisrinne-salaojat-ring-r2-sourcelinks-work-test-20261021-10yzxipu.glb',
  expectedSize: 847988,
  expectedSha256: '6ecb6c9be1c128af90bf7ea3a2ddf33b2179a6811b28333057094e40d490e9e2',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 1vCG9VUEtoI3uwShlzMIulvsYdN0jcESj
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_TERASSI_SOURCELINKS_WORK_TEST_20261021_1VCG9VUE_CANDIDATE = {
  id: 'auto-ylisrinne-d-terassi-sourcelinks-work-test-20261021-1vcg9vue',
  label: 'Auto: Ylisrinne D TERASSI sourceLinks WORK TEST 20261021 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-terassi-sourcelinks-work-test-20261021-1vcg9vue.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-terassi-sourcelinks-work-test-20261021-1vcg9vue.glb',
  expectedSize: 1678324,
  expectedSha256: '16f14507b32474d2739b86117c2675e348492b4e2b43137ccfa9a15df173ab94',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 1AaD4L-4SGxAe4Dss2cHKwRurtED-6rVV
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_VALOAUKOT_SOURCELINKS8_WORK_TEST_20261021_1AAD4L4S_CANDIDATE = {
  id: 'auto-ylisrinne-t12-valoaukot-sourcelinks8-work-test-20261021-1aad4l4s',
  label: 'Auto: Ylisrinne T12 valoaukot sourceLinks8 WORK TEST 20261021 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-valoaukot-sourcelinks8-work-test-20261021-1aad4l4s.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-valoaukot-sourcelinks8-work-test-20261021-1aad4l4s.glb',
  expectedSize: 1460584,
  expectedSha256: '637195039b01cd6d6342c8b518aa39ae104015fb919ff9abdfbbee853ea6c70d',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 1KDUbcHtiMH82SQf118bGWldo_wQccRAW
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_AC_TILATOPOLOGIA36_WORK_TEST_20261021_1KDUBCHT_CANDIDATE = {
  id: 'auto-ylisrinne-t12-ac-tilatopologia36-work-test-20261021-1kdubcht',
  label: 'Auto: Ylisrinne T12 AC tilatopologia36 WORK TEST 20261021 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-ac-tilatopologia36-work-test-20261021-1kdubcht.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-ac-tilatopologia36-work-test-20261021-1kdubcht.glb',
  expectedSize: 1500224,
  expectedSha256: 'c69a3042cee586dfc4fe83ead104d366c653b7f44ba78016e90ba853a4ca2cf2',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 1L9NlrvNzOYYbVehItgq5VFifB5hx00aB
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_KPH09_M5B_SOK_KULMAT_SOURCELINKS_WORK_TEST_20261021_1L9NLRVN_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-kph09-m5b-sok-kulmat-sourcelinks-work-test-20261021-1l9nlrvn',
  label: 'Auto: Ylisrinne SHARED302 KPH09 M5B SOK kulmat sourceLinks WORK TEST 20261021 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-kph09-m5b-sok-kulmat-sourcelinks-work-test-20261021-1l9nlrvn.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-kph09-m5b-sok-kulmat-sourcelinks-work-test-20261021-1l9nlrvn.glb',
  expectedSize: 1834724,
  expectedSha256: '671a7007b0a83150da91fb8eb83efea7a9474874349b0088492ce7e9826b909c',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 1nEXuOHVREQcWULGST8SsXgOOkoVMT_m2
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SALAOJAT_RING_R2_BOUNDARY_MARKERS_SOURCELINKS_WORK_TEST_20261021_1NEXUOHV_CANDIDATE = {
  id: 'auto-ylisrinne-salaojat-ring-r2-boundary-markers-sourcelinks-work-test-20261021-1nexuohv',
  label: 'Auto: Ylisrinne SALAOJAT RING R2 BOUNDARY MARKERS SOURCELINKS WORK TEST 20261021 (scene1) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-salaojat-ring-r2-boundary-markers-sourcelinks-work-test-20261021-1nexuohv.glb`,
  objectKey: 'work-test/auto-ylisrinne-salaojat-ring-r2-boundary-markers-sourcelinks-work-test-20261021-1nexuohv.glb',
  expectedSize: 849768,
  expectedSha256: 'a404cd21ea229f49b196213bc43cd77478a33eb656b38508a759a315eff124cb',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 1whVaUwZduxVDg42EMy2XnUDSswgR82s3
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_PEILIKAAPPI_SOURCELINKS15_WORK_TEST_20261021_1WHVAUWZ_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-peilikaappi-sourcelinks15-work-test-20261021-1whvauwz',
  label: 'Auto: Ylisrinne SHARED302 peilikaappi sourceLinks15 WORK TEST 20261021 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-peilikaappi-sourcelinks15-work-test-20261021-1whvauwz.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-peilikaappi-sourcelinks15-work-test-20261021-1whvauwz.glb',
  expectedSize: 1802244,
  expectedSha256: 'ab4b32355291b6dcb52353d8ba1523d8197ae8ee5959873efaa85a673a9c041e',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 1z6J7hrV-xt4dburgqWume2f2i8rhunp3
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_PEILIKAAPPI_SEINALAHDE_WORK_TEST_20261021_1Z6J7HRV_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-peilikaappi-seinalahde-work-test-20261021-1z6j7hrv',
  label: 'Auto: Ylisrinne SHARED302 peilikaappi seinalahde WORK TEST 20261021 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-peilikaappi-seinalahde-work-test-20261021-1z6j7hrv.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-peilikaappi-seinalahde-work-test-20261021-1z6j7hrv.glb',
  expectedSize: 1804964,
  expectedSha256: '31ea3d5376cd7fd9b753392bcb9ef7078ad7daeec19e09083722cf35bba1d122',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 184mV2hzawCkaZOYYxrvNJAChjKUM02G5
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_IV_P145A_SOURCELINKS_WORK_TEST_20261021_184MV2HZ_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-iv-p145a-sourcelinks-work-test-20261021-184mv2hz',
  label: 'Auto: Ylisrinne D2015 IV P145A sourceLinks WORK TEST 20261021 (scene35) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-iv-p145a-sourcelinks-work-test-20261021-184mv2hz.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-iv-p145a-sourcelinks-work-test-20261021-184mv2hz.glb',
  expectedSize: 776376,
  expectedSha256: 'd54c86126650dd2b9a62b8079704d15e4eefd32d7551e2f1665764cee3dedcf8',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 1BV68sDQUI-0KAVkfxvOvjWICi6Phk7yX
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_PEILIKAAPPI_SISAINEN_SEINAVIITE_WORK_TEST_20261021_1BV68SDQ_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-peilikaappi-sisainen-seinaviite-work-test-20261021-1bv68sdq',
  label: 'Auto: Ylisrinne SHARED302 peilikaappi sisainen seinaviite WORK TEST 20261021 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-peilikaappi-sisainen-seinaviite-work-test-20261021-1bv68sdq.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-peilikaappi-sisainen-seinaviite-work-test-20261021-1bv68sdq.glb',
  expectedSize: 56028,
  expectedSha256: '12ee5949f854a6021ca27b8ce38b74fb8e7ace54efc0a3e2c30884d60acfe8e4',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 11O4zcXXoRx4S-oceCQuuwDupUwUYyBLj
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_KPH09_NORDIC3_3530_WC_KOMPONENTTI_WORK_TEST_20261022_11O4ZCXX_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-kph09-nordic3-3530-wc-komponentti-work-test-20261022-11o4zcxx',
  label: 'Auto: Ylisrinne SHARED302 KPH09 Nordic3 3530 WC komponentti WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-kph09-nordic3-3530-wc-komponentti-work-test-20261022-11o4zcxx.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-kph09-nordic3-3530-wc-komponentti-work-test-20261022-11o4zcxx.glb',
  expectedSize: 1861780,
  expectedSha256: 'cd7faacfb666e4f3c2c384722af9832f5225fb126070ec46f3389401146d0bff',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 1bOvc16koTpbPwHImNiTgAbnPZ2h8tS-d
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_KPH09_NORDIC3_3530_WC_V2_WORK_TEST_20261022_1BOVC16K_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-kph09-nordic3-3530-wc-v2-work-test-20261022-1bovc16k',
  label: 'Auto: Ylisrinne SHARED302 KPH09 Nordic3 3530 WC v2 WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-kph09-nordic3-3530-wc-v2-work-test-20261022-1bovc16k.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-kph09-nordic3-3530-wc-v2-work-test-20261022-1bovc16k.glb',
  expectedSize: 1892624,
  expectedSha256: '5ac167ba3278a23eb76f32ea73c5d7ec33c24c6a0027234f0182b667b072d7aa',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 1MOWkPIT_bGw7K9Lm_2p4kzsF2zGEmb4K
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_KPH09_IV_KATTOLIITOS_WORK_TEST_20261022_1MOWKPIT_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-kph09-iv-kattoliitos-work-test-20261022-1mowkpit',
  label: 'Auto: Ylisrinne SHARED302 KPH09 IV kattoliitos WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-kph09-iv-kattoliitos-work-test-20261022-1mowkpit.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-kph09-iv-kattoliitos-work-test-20261022-1mowkpit.glb',
  expectedSize: 1910768,
  expectedSha256: '267c4b79d01d812d85ca8039580631d306a4d56fe08143dc842eb6e818ef6f75',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 1X3wVdJSzLa9lU4i_65K9JtjiegDj7lts
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_KPH09_LASIKAARI_SUUNTA_WORK_TEST_20261021_1X3WVDJS_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-kph09-lasikaari-suunta-work-test-20261021-1x3wvdjs',
  label: 'Auto: Ylisrinne SHARED302 KPH09 lasikaari suunta WORK TEST 20261021 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-kph09-lasikaari-suunta-work-test-20261021-1x3wvdjs.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-kph09-lasikaari-suunta-work-test-20261021-1x3wvdjs.glb',
  expectedSize: 1834896,
  expectedSha256: '5103c176f7072749ed2a2e74c457bd3103ff659419997f57784e21589eefba32',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 1Eo3afqzaJlccnJnUDpearNPApO3IE-1C
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G3_2017_KVV_XY_SOURCE_LINES_WORK_TEST_20261022_1EO3AFQZ_CANDIDATE = {
  id: 'auto-ylisrinne-g3-2017-kvv-xy-source-lines-work-test-20261022-1eo3afqz',
  label: 'Auto: Ylisrinne G3 2017 KVV XY SOURCE LINES WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g3-2017-kvv-xy-source-lines-work-test-20261022-1eo3afqz.glb`,
  objectKey: 'work-test/auto-ylisrinne-g3-2017-kvv-xy-source-lines-work-test-20261022-1eo3afqz.glb',
  expectedSize: 27144,
  expectedSha256: 'ea1794ccb4586dfcb0147482a63a77012fe148e73fd154450bb1dec5fbb35ec7',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 19OzaJrdgQOr8sKI1CL_4uFM9qH3FT63T
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_SOURCELINKS6_METADATA_ONLY_OLD_KPH_GEOMETRY_WORK_TEST_20261022_19OZAJRD_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-sourcelinks6-metadata-only-old-kph-geometry-work-test-20261022-19ozajrd',
  label: 'Auto: Ylisrinne SHARED302 sourceLinks6 METADATA ONLY OLD KPH GEOMETRY WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-sourcelinks6-metadata-only-old-kph-geometry-work-test-20261022-19ozajrd.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-sourcelinks6-metadata-only-old-kph-geometry-work-test-20261022-19ozajrd.glb',
  expectedSize: 1831296,
  expectedSha256: 'c968bdc0b80bb3610f087beb4f3e5b401181b70a8dc07ff17c3fab5cf93d60a0',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-21 from Drive queue file 10LodCsNJebQ7tTwXwRY9c3YY_LOc3hpV
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_KPH09_HAVAINTOTILA8_9_SOURCELINKS_WORK_TEST_20261022_10LODCSN_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-kph09-havaintotila8-9-sourcelinks-work-test-20261022-10lodcsn',
  label: 'Auto: Ylisrinne SHARED302 KPH09 havaintotila8 9 sourceLinks WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-kph09-havaintotila8-9-sourcelinks-work-test-20261022-10lodcsn.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-kph09-havaintotila8-9-sourcelinks-work-test-20261022-10lodcsn.glb',
  expectedSize: 1916104,
  expectedSha256: 'e036b01009e93afce159cf8271d3dbc603ca2230fb072172342ec3dfe858e8e5',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1LDxjEYAhwy34D9pEWiQux4j-qW-3LjHA
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_P186E_X1_HIERARCHY_ORIG_SCENE64_WORK_TEST_20261021_1LDXJEYA_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-p186e-x1-hierarchy-orig-scene64-work-test-20261021-1ldxjeya',
  label: 'Auto: Ylisrinne D2015 P186E X1 HIERARCHY ORIG SCENE64 WORK TEST 20261021 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-p186e-x1-hierarchy-orig-scene64-work-test-20261021-1ldxjeya.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-p186e-x1-hierarchy-orig-scene64-work-test-20261021-1ldxjeya.glb',
  expectedSize: 1699404,
  expectedSha256: 'ab9630b88a6ceb46083d87d2a5bb4ee539fb70a727c9d5c4e9033ab6404c4d84',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1tNJfn6mzQBYtp--4F8E29DFoyJI7zfDo
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_P186E_X1_SOURCE_LINKS34_ORIG_SCENE64_WORK_TEST_20261022_1TNJFN6M_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-p186e-x1-source-links34-orig-scene64-work-test-20261022-1tnjfn6m',
  label: 'Auto: Ylisrinne D2015 P186E X1 SOURCE LINKS34 ORIG SCENE64 WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-p186e-x1-source-links34-orig-scene64-work-test-20261022-1tnjfn6m.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-p186e-x1-source-links34-orig-scene64-work-test-20261022-1tnjfn6m.glb',
  expectedSize: 1719116,
  expectedSha256: '1deab150ddce572617c0a5de2f0c9181216560629d301ec2656376a0dfdd3d7d',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1IRVBu_X7luDiEBGl-uN_1_lcaauKKA7g
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_KPH09_KYTKINKEHYS_B_MITTAMETADATA_WORK_TEST_20261022_1IRVBUX7_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-kph09-kytkinkehys-b-mittametadata-work-test-20261022-1irvbux7',
  label: 'Auto: Ylisrinne SHARED302 KPH09 kytkinkehys B mittametadata WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-kph09-kytkinkehys-b-mittametadata-work-test-20261022-1irvbux7.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-kph09-kytkinkehys-b-mittametadata-work-test-20261022-1irvbux7.glb',
  expectedSize: 1917064,
  expectedSha256: '8d32e6f2d251adb3f22f784e4f8cf19ac48bdfe7f3babb6febdfc723bbfde054',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1Ppcuqb9nBH5wu815ezftJtN9i8gAvbVf
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_KPH09_ALANUPPI_VALOHIMMENNIN_WORK_TEST_20261022_1PPCUQB9_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-kph09-alanuppi-valohimmennin-work-test-20261022-1ppcuqb9',
  label: 'Auto: Ylisrinne SHARED302 KPH09 alanuppi valohimmennin WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-kph09-alanuppi-valohimmennin-work-test-20261022-1ppcuqb9.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-kph09-alanuppi-valohimmennin-work-test-20261022-1ppcuqb9.glb',
  expectedSize: 1918396,
  expectedSha256: 'f188b8ca224e728943703a25edd640ed45dc0f440e3a8ad600d577ac98ac646a',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1saP5z_nngUfg73e3XuivUyc6ccASs5TT
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_KPH09_IV1_SISAKATON_AUKOTUS_WORK_TEST_20261022_1SAP5ZNN_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-kph09-iv1-sisakaton-aukotus-work-test-20261022-1sap5znn',
  label: 'Auto: Ylisrinne SHARED302 KPH09 IV1 sisakaton aukotus WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-kph09-iv1-sisakaton-aukotus-work-test-20261022-1sap5znn.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-kph09-iv1-sisakaton-aukotus-work-test-20261022-1sap5znn.glb',
  expectedSize: 1946300,
  expectedSha256: 'a86b1477059b62278f8fb10a48781f152d1cb5f31401abf64975fead6a8f5934',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1Bi7z2nVQM-NMHE7k1Frmdcm7eYv-jsNf
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2F_VK1_PAX_A_WORK_TEST_20261022_1BI7Z2NV_CANDIDATE = {
  id: 'auto-ylisrinne-d2f-vk1-pax-a-work-test-20261022-1bi7z2nv',
  label: 'Auto: Ylisrinne D2F VK1 PAX A WORK TEST 20261022 (scene60) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2f-vk1-pax-a-work-test-20261022-1bi7z2nv.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2f-vk1-pax-a-work-test-20261022-1bi7z2nv.glb',
  expectedSize: 1423464,
  expectedSha256: '32224709f8c56a8af7a34a040352d853a5a6f7b06e13c2fa506af6f42a604569',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 11G28b0JLqK51glj_8uGOFkPujjNg_fY-
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2F_VK1_PAX_B_WORK_TEST_20261022_11G28B0J_CANDIDATE = {
  id: 'auto-ylisrinne-d2f-vk1-pax-b-work-test-20261022-11g28b0j',
  label: 'Auto: Ylisrinne D2F VK1 PAX B WORK TEST 20261022 (scene61) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2f-vk1-pax-b-work-test-20261022-11g28b0j.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2f-vk1-pax-b-work-test-20261022-11g28b0j.glb',
  expectedSize: 1420600,
  expectedSha256: '1a081853db5ea2fbd2c24b1d3c3637c0b223361c9d1189e812c673113bff74f7',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1IxVViTLWDF-FBHlL3whmHXYWq5JRkkUB
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_KATTOLUUKKU_1985_SOURCELINKS_V2_WORK_TEST_20261022_1IXVVITL_CANDIDATE = {
  id: 'auto-ylisrinne-t12-kattoluukku-1985-sourcelinks-v2-work-test-20261022-1ixvvitl',
  label: 'Auto: Ylisrinne T12 KATTOLUUKKU 1985 sourceLinks v2 WORK TEST 20261022 (scene63) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-kattoluukku-1985-sourcelinks-v2-work-test-20261022-1ixvvitl.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-kattoluukku-1985-sourcelinks-v2-work-test-20261022-1ixvvitl.glb',
  expectedSize: 1450388,
  expectedSha256: '34cfe9659e9df97feaee0a5a248271e29f8cf13857ebac3988f824270de468c6',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1sz2jKx7OMUefIjmnCyIE-gMP_Lvspfqf
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SALAOJAT_RING_R2_NW_SUUNNITELMAVIITE_WORK_TEST_20261022_1SZ2JKX7_CANDIDATE = {
  id: 'auto-ylisrinne-salaojat-ring-r2-nw-suunnitelmaviite-work-test-20261022-1sz2jkx7',
  label: 'Auto: Ylisrinne SALAOJAT RING R2 NW suunnitelmaviite WORK TEST 20261022 (scene1) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-salaojat-ring-r2-nw-suunnitelmaviite-work-test-20261022-1sz2jkx7.glb`,
  objectKey: 'work-test/auto-ylisrinne-salaojat-ring-r2-nw-suunnitelmaviite-work-test-20261022-1sz2jkx7.glb',
  expectedSize: 896836,
  expectedSha256: 'a892cc96c33dafd8070e881fa836b56f9530d7cbcb0dc0c066112c224e9fe7ba',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1LW1JpF-MtAcZ4M38SwoNLVuLnYcijCL0
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2F_VK1_PAX15_SOURCELINKS_V2_20261022_1LW1JPFM_CANDIDATE = {
  id: 'auto-ylisrinne-d2f-vk1-pax15-sourcelinks-v2-20261022-1lw1jpfm',
  label: 'Auto: Ylisrinne D2F VK1 PAX15 SourceLinks v2 20261022 (scene60) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2f-vk1-pax15-sourcelinks-v2-20261022-1lw1jpfm.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2f-vk1-pax15-sourcelinks-v2-20261022-1lw1jpfm.glb',
  expectedSize: 1429348,
  expectedSha256: 'e9c68cafa09f7457919c0fa0ac1f98e8ff86450f003c82262a7fd7eaa180bef7',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1IWKei29dZbcbZHj34yEBf9KhRaEO7S8Z
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2F_VK1_PAX15_SOURCELINKS_V2_20261022_1IWKEI29_CANDIDATE = {
  id: 'auto-ylisrinne-d2f-vk1-pax15-sourcelinks-v2-20261022-1iwkei29',
  label: 'Auto: Ylisrinne D2F VK1 PAX15 SourceLinks v2 20261022 (scene61) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2f-vk1-pax15-sourcelinks-v2-20261022-1iwkei29.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2f-vk1-pax15-sourcelinks-v2-20261022-1iwkei29.glb',
  expectedSize: 1425524,
  expectedSha256: '38905f7ef51240071c696af8fdcee0a085199789d2c5715bf211adb90c929863',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1ob3o-Qh5cYki8g-IRQqrIKegPo0h2C8W
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SALAOJAT_RING_R2_PVK_CLEARANCE_WORK_TEST_20261022_1OB3OQH5_CANDIDATE = {
  id: 'auto-ylisrinne-salaojat-ring-r2-pvk-clearance-work-test-20261022-1ob3oqh5',
  label: 'Auto: Ylisrinne SALAOJAT RING R2 PVK clearance WORK TEST 20261022 (scene1) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-salaojat-ring-r2-pvk-clearance-work-test-20261022-1ob3oqh5.glb`,
  objectKey: 'work-test/auto-ylisrinne-salaojat-ring-r2-pvk-clearance-work-test-20261022-1ob3oqh5.glb',
  expectedSize: 897924,
  expectedSha256: 'bffc2e61a1d73c8fe0ff317c907796bfcb97a31ce33a6d33ad0bf2b5841748ba',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1bZB45b9sWCXw2Kji6Ps6lX80oa5F6Q1_
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SALAOJAT_RING_R2_PVK_CLEARANCE_SOK12_NAKYVYYS_WORK_TEST_20261022_1BZB45B9_CANDIDATE = {
  id: 'auto-ylisrinne-salaojat-ring-r2-pvk-clearance-sok12-nakyvyys-work-test-20261022-1bzb45b9',
  label: 'Auto: Ylisrinne SALAOJAT RING R2 PVK clearance SOK12 NAKYVYYS WORK TEST 20261022 (scene2) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-salaojat-ring-r2-pvk-clearance-sok12-nakyvyys-work-test-20261022-1bzb45b9.glb`,
  objectKey: 'work-test/auto-ylisrinne-salaojat-ring-r2-pvk-clearance-sok12-nakyvyys-work-test-20261022-1bzb45b9.glb',
  expectedSize: 899872,
  expectedSha256: 'fe9e0b0c6affa84565c18b668780730b89d944bfd4a1a9bc3b39d1176152b3f7',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1WdqV2K5BSyrmVdzKNV6GXfj-JqG_vYht
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_D2F_KESKUSKAAVIO2014_SOURCELINKS_WORK_TEST_20261022_1WDQV2K5_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-d2f-keskuskaavio2014-sourcelinks-work-test-20261022-1wdqv2k5',
  label: 'Auto: Ylisrinne D2015 D2F keskuskaavio2014 sourceLinks WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-d2f-keskuskaavio2014-sourcelinks-work-test-20261022-1wdqv2k5.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-d2f-keskuskaavio2014-sourcelinks-work-test-20261022-1wdqv2k5.glb',
  expectedSize: 1718700,
  expectedSha256: 'd16d6c3e14eafaa8da09d0cef17dcabe3c36aab5a5cae05c97eea5e2e50f6403',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1DjaesisGH_brRucGyoDxTrV9pEmbnnK5
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_KPH09_IV1_SOURCEDOCID_V2_WORK_TEST_20261022_1DJAESIS_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-kph09-iv1-sourcedocid-v2-work-test-20261022-1djaesis',
  label: 'Auto: Ylisrinne SHARED302 KPH09 IV1 SourceDocId v2 WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-kph09-iv1-sourcedocid-v2-work-test-20261022-1djaesis.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-kph09-iv1-sourcedocid-v2-work-test-20261022-1djaesis.glb',
  expectedSize: 1946584,
  expectedSha256: '4f8fb2ecf3fde8470c1d1260773fda47109b34d17bc8847b783975220153a20a',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 18JRz20WWuAm5MRzsA8HgbGSEfRbyKOPw
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1C_AUTOKATOS_P6_NELJA_KATETTUA_WORK_TEST_20261022_18JRZ20W_CANDIDATE = {
  id: 'auto-ylisrinne-g1c-autokatos-p6-nelja-katettua-work-test-20261022-18jrz20w',
  label: 'Auto: Ylisrinne G1c autokatos P6 nelja katettua WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1c-autokatos-p6-nelja-katettua-work-test-20261022-18jrz20w.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1c-autokatos-p6-nelja-katettua-work-test-20261022-18jrz20w.glb',
  expectedSize: 25796,
  expectedSha256: 'dcc6635a02daf9eab237d3b3024468cf3c8e1266986b6cb317f74ce8dce40576',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1tDrlK2zGyclyaj6MpB9NJbhjEBC2XyRK
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_VALOAUKOT_KATTOPINNAN_NAKYVYYS_WORK_TEST_20261022_1TDRLK2Z_CANDIDATE = {
  id: 'auto-ylisrinne-t12-valoaukot-kattopinnan-nakyvyys-work-test-20261022-1tdrlk2z',
  label: 'Auto: Ylisrinne T12 valoaukot kattopinnan nakyvyys WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-valoaukot-kattopinnan-nakyvyys-work-test-20261022-1tdrlk2z.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-valoaukot-kattopinnan-nakyvyys-work-test-20261022-1tdrlk2z.glb',
  expectedSize: 1462688,
  expectedSha256: '36acafdae87f6906bdba30bf010787c85fe2b12d420565ef84c91709a6e0d9a5',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1eIBP5HcxRoGiRAG3CDYl5aQMcuD_qkXZ
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SALAOJAT_RING_R2_SOK12_OPASTEIDEN_LAHDELINKIT_WORK_TEST_20261022_1EIBP5HC_CANDIDATE = {
  id: 'auto-ylisrinne-salaojat-ring-r2-sok12-opasteiden-lahdelinkit-work-test-20261022-1eibp5hc',
  label: 'Auto: Ylisrinne SALAOJAT RING R2 SOK12 OPASTEIDEN LAHDELINKIT WORK TEST 20261022 (scene3) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-salaojat-ring-r2-sok12-opasteiden-lahdelinkit-work-test-20261022-1eibp5hc.glb`,
  objectKey: 'work-test/auto-ylisrinne-salaojat-ring-r2-sok12-opasteiden-lahdelinkit-work-test-20261022-1eibp5hc.glb',
  expectedSize: 934668,
  expectedSha256: '31734bfc3f118e7a8eab64abd86d05fb63ba20b1ad51b524ac4f31266fe9a2a1',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 10jd6Xh1MW0XzL7z-78xAE1xJmQ7auxJR
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_KPH09_IV1_DOCID_V2_SAUNA_2IKKUNAA_V074_SOURCELINKS_WORK_TEST_20261022_10JD6XH1_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-kph09-iv1-docid-v2-sauna-2ikkunaa-v074-sourcelinks-work-test-20261022-10jd6xh1',
  label: 'Auto: Ylisrinne SHARED302 KPH09 IV1 DocId v2 sauna 2ikkunaa V074 sourceLinks WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-kph09-iv1-docid-v2-sauna-2ikkunaa-v074-sourcelinks-work-test-20261022-10jd6xh1.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-kph09-iv1-docid-v2-sauna-2ikkunaa-v074-sourcelinks-work-test-20261022-10jd6xh1.glb',
  expectedSize: 1955744,
  expectedSha256: '01fcbc97d42ade4760c376278b0dfee3259093a26cfa66762a7ee8479227527c',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 17x6TTnsQu9GPVKbFRUt2Ycfj76juAY-E
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_KPH09_VIESER_DESIGN_51290_WORK_TEST_20261022_17X6TTNS_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-kph09-vieser-design-51290-work-test-20261022-17x6ttns',
  label: 'Auto: Ylisrinne SHARED302 KPH09 Vieser Design 51290 WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-kph09-vieser-design-51290-work-test-20261022-17x6ttns.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-kph09-vieser-design-51290-work-test-20261022-17x6ttns.glb',
  expectedSize: 1977192,
  expectedSha256: '6ebb5e34b2ad4b3bb8bcc7e1f439f58343041f2fdef8dfada6ca380657eb5768',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1oEd6mbdQiOZyHB07ll5rEUlcbNEXmult
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_KPH09_KAIVONKANNET_VALOKUVA_20VIILTOA_WORK_TEST_20261022_1OED6MBD_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-kph09-kaivonkannet-valokuva-20viiltoa-work-test-20261022-1oed6mbd',
  label: 'Auto: Ylisrinne SHARED302 KPH09 kaivonkannet VALOKUVA 20viiltoa WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-kph09-kaivonkannet-valokuva-20viiltoa-work-test-20261022-1oed6mbd.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-kph09-kaivonkannet-valokuva-20viiltoa-work-test-20261022-1oed6mbd.glb',
  expectedSize: 1958344,
  expectedSha256: 'a17bfa21c4c5e32e2c97f5e894281e3882639b0959a1df7002f15c854f47b201',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1yu3vUTaY5fxWwJSaNxuv7dU_h8BLyicx
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SHARED302_KPH09_KAIVONKANNET_VALOKUVA_VIILLOT_REUNA_TUMMA_WORK_TEST_20261022_1YU3VUTA_CANDIDATE = {
  id: 'auto-ylisrinne-shared302-kph09-kaivonkannet-valokuva-viillot-reuna-tumma-work-test-20261022-1yu3vuta',
  label: 'Auto: Ylisrinne SHARED302 KPH09 kaivonkannet valokuva viillot reuna tumma WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-shared302-kph09-kaivonkannet-valokuva-viillot-reuna-tumma-work-test-20261022-1yu3vuta.glb`,
  objectKey: 'work-test/auto-ylisrinne-shared302-kph09-kaivonkannet-valokuva-viillot-reuna-tumma-work-test-20261022-1yu3vuta.glb',
  expectedSize: 1964100,
  expectedSha256: '4c137c91094a77de585df9a07f785aa43fd4f2223c9ac22a18959248304de6e9',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1mP4FcTeUy9ATJ9vsY6Jb8nxkquhRl165
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_TERASSI_L_ASKELMA_V2_WORK_TEST_20261022_1MP4FCTE_CANDIDATE = {
  id: 'auto-ylisrinne-d-terassi-l-askelma-v2-work-test-20261022-1mp4fcte',
  label: 'Auto: Ylisrinne D TERASSI L ASKELMA v2 WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-terassi-l-askelma-v2-work-test-20261022-1mp4fcte.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-terassi-l-askelma-v2-work-test-20261022-1mp4fcte.glb',
  expectedSize: 1697304,
  expectedSha256: '946287bc423bdc55d7c508a5b0c33780e31331586a5e1716bc398a5b4876fa11',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1ieXmv8DEJwekT8yubAK3MD4g2NOdrCJF
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1C_P6_4KATETTUA_DOCID_WORK_TEST_20261022_1IEXMV8D_CANDIDATE = {
  id: 'auto-ylisrinne-g1c-p6-4katettua-docid-work-test-20261022-1iexmv8d',
  label: 'Auto: Ylisrinne G1c P6 4katettua DocId work test 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1c-p6-4katettua-docid-work-test-20261022-1iexmv8d.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1c-p6-4katettua-docid-work-test-20261022-1iexmv8d.glb',
  expectedSize: 183736,
  expectedSha256: 'd36c8e7cbc845957bf835ac284f436f4eaeb934cf313c4e3dc223491192ce002',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1CtoPnCOwQn5Lt-8HgSky0beCgQ39iYKD
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_8_VALOAUKON_ROOLIMERKIT_WORK_TEST_20261022_1CTOPNCO_CANDIDATE = {
  id: 'auto-ylisrinne-t12-8-valoaukon-roolimerkit-work-test-20261022-1ctopnco',
  label: 'Auto: Ylisrinne T12 8 valoaukon roolimerkit WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-8-valoaukon-roolimerkit-work-test-20261022-1ctopnco.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-8-valoaukon-roolimerkit-work-test-20261022-1ctopnco.glb',
  expectedSize: 1509196,
  expectedSha256: '69ba949f118026a45e478e3c6fe7b7406734520627466459252cbe0d70837910',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1YRn2dLK0ZMxdVmCf2Qpxuct6F-GXwNPs
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_KPH09_20_VIILTOA_VALOKUVASTA_TARKISTETTU_WORK_TEST_20261022_1YRN2DLK_CANDIDATE = {
  id: 'auto-ylisrinne-kph09-20-viiltoa-valokuvasta-tarkistettu-work-test-20261022-1yrn2dlk',
  label: 'Auto: Ylisrinne KPH09 20 viiltoa valokuvasta TARKISTETTU WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-kph09-20-viiltoa-valokuvasta-tarkistettu-work-test-20261022-1yrn2dlk.glb`,
  objectKey: 'work-test/auto-ylisrinne-kph09-20-viiltoa-valokuvasta-tarkistettu-work-test-20261022-1yrn2dlk.glb',
  expectedSize: 2002112,
  expectedSha256: 'db67604823671b701fb4822688d66da98362eb19068301496cac1eef53c0e73e',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1wJqJBT9LQc7snBMON2v0Lfe859-5beAc
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_TERASSI_L_ASKELMA_V3_WORK_TEST_20261022_1WJQJBT9_CANDIDATE = {
  id: 'auto-ylisrinne-d-terassi-l-askelma-v3-work-test-20261022-1wjqjbt9',
  label: 'Auto: Ylisrinne D TERASSI L ASKELMA v3 WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-terassi-l-askelma-v3-work-test-20261022-1wjqjbt9.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-terassi-l-askelma-v3-work-test-20261022-1wjqjbt9.glb',
  expectedSize: 1703200,
  expectedSha256: '6f1c480cce3584d3496624c72830c29be42fbdc654cac6c8f415a3da6e2dbc26',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1Uqgn-UTCo6xUgmDSLya-sEHHEzielxy9
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_TERASSI_L_ASKELMA_V4_LOCAL_TERRAIN_CLIP_WORK_TEST_20261022_1UQGNUTC_CANDIDATE = {
  id: 'auto-ylisrinne-d-terassi-l-askelma-v4-local-terrain-clip-work-test-20261022-1uqgnutc',
  label: 'Auto: Ylisrinne D TERASSI L ASKELMA v4 LOCAL TERRAIN CLIP WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-terassi-l-askelma-v4-local-terrain-clip-work-test-20261022-1uqgnutc.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-terassi-l-askelma-v4-local-terrain-clip-work-test-20261022-1uqgnutc.glb',
  expectedSize: 1758672,
  expectedSha256: '54815d68cdb384ba3721201288da08754ae38b25c6d7bc07219e19019e7909d8',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1O_R2PXpg86kpav-hQ6U_GYwG6cfnjVm-
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_8_VALOAUKON_3D_FOOTPRINTIT_WORK_TEST_20261022_1OR2PXPG_CANDIDATE = {
  id: 'auto-ylisrinne-t12-8-valoaukon-3d-footprintit-work-test-20261022-1or2pxpg',
  label: 'Auto: Ylisrinne T12 8 valoaukon 3D footprintit WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-8-valoaukon-3d-footprintit-work-test-20261022-1or2pxpg.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-8-valoaukon-3d-footprintit-work-test-20261022-1or2pxpg.glb',
  expectedSize: 1515192,
  expectedSha256: 'f7d46806f68473f0325bca3013f9ca518d8d8421a93ff5b5d5baa2524a0a3e52',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1iMCi825D-Pk4jzGQ3mUyXcUuI0tvXfPQ
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D1F_ETEISEN_KAAPIT_2015_5_MODULES_WORK_TEST_20261022_1IMCI825_CANDIDATE = {
  id: 'auto-ylisrinne-d1f-eteisen-kaapit-2015-5-modules-work-test-20261022-1imci825',
  label: 'Auto: Ylisrinne D1F ETEISEN KAAPIT 2015 5 MODULES WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d1f-eteisen-kaapit-2015-5-modules-work-test-20261022-1imci825.glb`,
  objectKey: 'work-test/auto-ylisrinne-d1f-eteisen-kaapit-2015-5-modules-work-test-20261022-1imci825.glb',
  expectedSize: 45240,
  expectedSha256: '90135df65caf09dbf996288a7b5cb272224c45de742ccd54692050cbe04669a5',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1bc9Ji7W6DvJmKsKQJVKpDfLrccT2c3JG
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_KPH09_20_VIILTOA_OMISTAJAN_AUKOTUSHYVAKSYNTA_METADATA_WORK_TEST_20261022_1BC9JI7W_CANDIDATE = {
  id: 'auto-ylisrinne-kph09-20-viiltoa-omistajan-aukotushyvaksynta-metadata-work-test-20261022-1bc9ji7w',
  label: 'Auto: Ylisrinne KPH09 20 viiltoa OMISTAJAN AUKOTUSHYVAKSYNTA METADATA WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-kph09-20-viiltoa-omistajan-aukotushyvaksynta-metadata-work-test-20261022-1bc9ji7w.glb`,
  objectKey: 'work-test/auto-ylisrinne-kph09-20-viiltoa-omistajan-aukotushyvaksynta-metadata-work-test-20261022-1bc9ji7w.glb',
  expectedSize: 2005324,
  expectedSha256: '6cab3b21177446fe377b703231feddf6837e3b47e0b141627fd866bfad393a2c',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1wVgYfGtl5EhCV5lFVwkB_x8WHhSMXAMT
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2F_2015_3_OVILEHTEA_AVATTU_SULJETTU_WORK_TEST_20261022_1WVGYFGT_CANDIDATE = {
  id: 'auto-ylisrinne-d2f-2015-3-ovilehtea-avattu-suljettu-work-test-20261022-1wvgyfgt',
  label: 'Auto: Ylisrinne D2F 2015 3 OVILEHTEA AVATTU SULJETTU WORK TEST 20261022 (scene60) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2f-2015-3-ovilehtea-avattu-suljettu-work-test-20261022-1wvgyfgt.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2f-2015-3-ovilehtea-avattu-suljettu-work-test-20261022-1wvgyfgt.glb',
  expectedSize: 1425124,
  expectedSha256: '5781e76c91141e6d4d2aa5f254bed16c1986e5767fe86c49074745aea59a89b1',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1um19Vwz2-1wxqpApw8IX48sX9tGE34JX
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2F_2015_KEITTION_SEINAKAAPIT_WORK_TEST_20261022_1UM19VWZ_CANDIDATE = {
  id: 'auto-ylisrinne-d2f-2015-keittion-seinakaapit-work-test-20261022-1um19vwz',
  label: 'Auto: Ylisrinne D2F 2015 KEITTION SEINAKAAPIT WORK TEST 20261022 (scene62) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2f-2015-keittion-seinakaapit-work-test-20261022-1um19vwz.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2f-2015-keittion-seinakaapit-work-test-20261022-1um19vwz.glb',
  expectedSize: 1471436,
  expectedSha256: 'e0a99b96886db16b22a744a54de8b585dcfe42704fd7f87f8917093a3ecfea46',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1NZfANJfWBhfImQ5-IbLhVeBJmih6XkDQ
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D1F_ETEISEN_KAAPIT_2015_GAP_APPROX300_WORK_TEST_20261022_1NZFANJF_CANDIDATE = {
  id: 'auto-ylisrinne-d1f-eteisen-kaapit-2015-gap-approx300-work-test-20261022-1nzfanjf',
  label: 'Auto: Ylisrinne D1F ETEISEN KAAPIT 2015 GAP APPROX300 WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d1f-eteisen-kaapit-2015-gap-approx300-work-test-20261022-1nzfanjf.glb`,
  objectKey: 'work-test/auto-ylisrinne-d1f-eteisen-kaapit-2015-gap-approx300-work-test-20261022-1nzfanjf.glb',
  expectedSize: 51076,
  expectedSha256: 'c7278007d2c020d0d77a42a52abf3c29ce726aa04a4867e93b064ad082ac636a',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1PPWekwQm27xYHKgY4lBexZKh3Rq5fw0f
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_TERASSI_L_ASKELMA_V5_TERRAIN_EDGE_CONTINUITY_WORK_TEST_20261022_1PPWEKWQ_CANDIDATE = {
  id: 'auto-ylisrinne-d-terassi-l-askelma-v5-terrain-edge-continuity-work-test-20261022-1ppwekwq',
  label: 'Auto: Ylisrinne D TERASSI L ASKELMA v5 TERRAIN EDGE CONTINUITY WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-terassi-l-askelma-v5-terrain-edge-continuity-work-test-20261022-1ppwekwq.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-terassi-l-askelma-v5-terrain-edge-continuity-work-test-20261022-1ppwekwq.glb',
  expectedSize: 1761500,
  expectedSha256: 'ed919e5a8dbd472035a25661800af08d6ad3e2068f86b352ccf6a1ca42139789',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1KjeK3btHfuKeDwsrl4MoqhgPpca7xwSh
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2F_2015_KEITTION_SEINAKAAPIT_SOURCELINKS_WORK_TEST_20261022_1KJEK3BT_CANDIDATE = {
  id: 'auto-ylisrinne-d2f-2015-keittion-seinakaapit-sourcelinks-work-test-20261022-1kjek3bt',
  label: 'Auto: Ylisrinne D2F 2015 KEITTION SEINAKAAPIT SOURCELINKS WORK TEST 20261022 (scene62) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2f-2015-keittion-seinakaapit-sourcelinks-work-test-20261022-1kjek3bt.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2f-2015-keittion-seinakaapit-sourcelinks-work-test-20261022-1kjek3bt.glb',
  expectedSize: 1478140,
  expectedSha256: '1259e9efe065ec9cb5889de0e34763999d65b2245c340a7c49296f36e8534e13',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1IuH5kd_RemsMygvCe8uTlN4QVvMnxX7u
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_A_D_PAASISAANKAYNTIEN_OVILEHDET_WORK_TEST_20261022_1IUH5KDR_CANDIDATE = {
  id: 'auto-ylisrinne-t12-a-d-paasisaankayntien-ovilehdet-work-test-20261022-1iuh5kdr',
  label: 'Auto: Ylisrinne T12 A-D PAASISAANKAYNTIEN OVILEHDET WORK TEST 20261022 (scene1) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-a-d-paasisaankayntien-ovilehdet-work-test-20261022-1iuh5kdr.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-a-d-paasisaankayntien-ovilehdet-work-test-20261022-1iuh5kdr.glb',
  expectedSize: 1528548,
  expectedSha256: 'faec257ac15fb42337fe7ab3400ae0c3d1186d2cf32ab95723dd7431a8bd3491',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1TgcZxno3Xqd77hZXpPDokHUjcPtXDMBt
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_2015_LASTENHUONE_NORDLI3_ME3104_SOURCE_ONLY_WORK_TEST_20261022_1TGCZXNO_CANDIDATE = {
  id: 'auto-ylisrinne-2015-lastenhuone-nordli3-me3104-source-only-work-test-20261022-1tgczxno',
  label: 'Auto: Ylisrinne 2015 LASTENHUONE NORDLI3 ME3104 SOURCE ONLY WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-2015-lastenhuone-nordli3-me3104-source-only-work-test-20261022-1tgczxno.glb`,
  objectKey: 'work-test/auto-ylisrinne-2015-lastenhuone-nordli3-me3104-source-only-work-test-20261022-1tgczxno.glb',
  expectedSize: 56384,
  expectedSha256: 'd93bcb28388352b7a9bd325e68219b2ae912d0bd46da55aafe981f4b05f85893',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1NflAqxgnbWk44ABL2f-jsSb7ljmxaPdd
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_1974_AC_1F_MARKATILASEINAT_WORK_TEST_20261022_1NFLAQXG_CANDIDATE = {
  id: 'auto-ylisrinne-t12-1974-ac-1f-markatilaseinat-work-test-20261022-1nflaqxg',
  label: 'Auto: Ylisrinne T12 1974 AC 1F MARKATILASEINAT WORK TEST 20261022 (scene2) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-1974-ac-1f-markatilaseinat-work-test-20261022-1nflaqxg.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-1974-ac-1f-markatilaseinat-work-test-20261022-1nflaqxg.glb',
  expectedSize: 1575040,
  expectedSha256: '5b2c34e80fd0b4022e5e08c63ef67d7f41aaf6bf2a29021649fe0f92ee928942',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1a6EvZLMDAecyqNEuS7Yqr6uw1KPCmmKJ
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2F_2015_KEITTION_KAAPIT_SISAOVET_KIINNI_SOURCELINKS_WORK_TEST_20261022_1A6EVZLM_CANDIDATE = {
  id: 'auto-ylisrinne-d2f-2015-keittion-kaapit-sisaovet-kiinni-sourcelinks-work-test-20261022-1a6evzlm',
  label: 'Auto: Ylisrinne D2F 2015 KEITTION KAAPIT SISAOVET KIINNI SOURCELINKS WORK TEST 20261022 (scene63) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2f-2015-keittion-kaapit-sisaovet-kiinni-sourcelinks-work-test-20261022-1a6evzlm.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2f-2015-keittion-kaapit-sisaovet-kiinni-sourcelinks-work-test-20261022-1a6evzlm.glb',
  expectedSize: 1468884,
  expectedSha256: 'adf533122bdb204dc0e6eba8cf6e2b61e2916bb4d3eb24bb9acdf37e7fe22c07',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1dxw1YUzH7YQDjhcNWB-4wBxF2uNUHa4z
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_1974_ABC_2F_HUONEJAKOSEINAT_WORK_TEST_20261022_1DXW1YUZ_CANDIDATE = {
  id: 'auto-ylisrinne-t12-1974-abc-2f-huonejakoseinat-work-test-20261022-1dxw1yuz',
  label: 'Auto: Ylisrinne T12 1974 ABC 2F HUONEJAKOSEINAT WORK TEST 20261022 (scene4) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-1974-abc-2f-huonejakoseinat-work-test-20261022-1dxw1yuz.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-1974-abc-2f-huonejakoseinat-work-test-20261022-1dxw1yuz.glb',
  expectedSize: 1599716,
  expectedSha256: 'fe8f82c9c0794afdac8315b1168fae07b465e24da68b4fae23288504677762fa',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1I5zenUuuA3qI93WAlZvHIKs99V6kyMnE
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_2015_LASTENHUONE_9KALUSTETTA_SKALAND_SIGURD_WORK_TEST_20261022_1I5ZENUU_CANDIDATE = {
  id: 'auto-ylisrinne-2015-lastenhuone-9kalustetta-skaland-sigurd-work-test-20261022-1i5zenuu',
  label: 'Auto: Ylisrinne 2015 LASTENHUONE 9KALUSTETTA SKALAND SIGURD WORK TEST 20261022 (scene2) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-2015-lastenhuone-9kalustetta-skaland-sigurd-work-test-20261022-1i5zenuu.glb`,
  objectKey: 'work-test/auto-ylisrinne-2015-lastenhuone-9kalustetta-skaland-sigurd-work-test-20261022-1i5zenuu.glb',
  expectedSize: 72060,
  expectedSha256: '0cc2ab054e4575737ee5250778deb6b13c0406a8b3f3a9363f0a8e118b936d48',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1Vv-kqrn5uJOQOpqIf6jplnZ0-8bfIcst
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_1974_ABC_1F_ETELA_TK_VH_SOURCE_PLAN_WORK_TEST_20261022_1VVKQRN5_CANDIDATE = {
  id: 'auto-ylisrinne-t12-1974-abc-1f-etela-tk-vh-source-plan-work-test-20261022-1vvkqrn5',
  label: 'Auto: Ylisrinne T12 1974 ABC 1F ETELA TK VH SOURCE PLAN WORK TEST 20261022 (scene6) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-1974-abc-1f-etela-tk-vh-source-plan-work-test-20261022-1vvkqrn5.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-1974-abc-1f-etela-tk-vh-source-plan-work-test-20261022-1vvkqrn5.glb',
  expectedSize: 1611584,
  expectedSha256: '574ecf2073d5154ccfec6458258bdac992012f105f1a39b871be3da7a91e6418',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1Ye5pz6ItsEY3j4EwsmIc73jwqD9_J-aa
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_1974_ABC_1F_ETEINEN_KAYTAVA_JAKOSEINAT_WORK_TEST_20261022_1YE5PZ6I_CANDIDATE = {
  id: 'auto-ylisrinne-t12-1974-abc-1f-eteinen-kaytava-jakoseinat-work-test-20261022-1ye5pz6i',
  label: 'Auto: Ylisrinne T12 1974 ABC 1F ETEINEN KAYTAVA JAKOSEINAT WORK TEST 20261022 (scene6) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-1974-abc-1f-eteinen-kaytava-jakoseinat-work-test-20261022-1ye5pz6i.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-1974-abc-1f-eteinen-kaytava-jakoseinat-work-test-20261022-1ye5pz6i.glb',
  expectedSize: 1635624,
  expectedSha256: '853cfa5b47d572fedfffd956201f168a8ff551e5c4808fd12096668830b9cad6',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1-rqzyqWyuUa_pXaTkylfsgi44lK9HHBH
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_1974_ABC_1F_H_SEINAT_TK_VH_YHDISTE_WORK_TEST_20261022_1RQZYQWY_CANDIDATE = {
  id: 'auto-ylisrinne-t12-1974-abc-1f-h-seinat-tk-vh-yhdiste-work-test-20261022-1rqzyqwy',
  label: 'Auto: Ylisrinne T12 1974 ABC 1F H SEINAT TK VH YHDISTE WORK TEST 20261022 (scene8) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-1974-abc-1f-h-seinat-tk-vh-yhdiste-work-test-20261022-1rqzyqwy.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-1974-abc-1f-h-seinat-tk-vh-yhdiste-work-test-20261022-1rqzyqwy.glb',
  expectedSize: 1647796,
  expectedSha256: 'fc131968d200bf569e5e3bffeceab6744e7adefab2bafb6ff970dd607986930b',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1OmRGZYs5YJj8QZhjojr3rxtiUj0uMkv1
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_1974_ABC_2F_WC_SEINAT_YHDISTE_WORK_TEST_20261022_1OMRGZYS_CANDIDATE = {
  id: 'auto-ylisrinne-t12-1974-abc-2f-wc-seinat-yhdiste-work-test-20261022-1omrgzys',
  label: 'Auto: Ylisrinne T12 1974 ABC 2F WC SEINAT YHDISTE WORK TEST 20261022 (scene10) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-1974-abc-2f-wc-seinat-yhdiste-work-test-20261022-1omrgzys.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-1974-abc-2f-wc-seinat-yhdiste-work-test-20261022-1omrgzys.glb',
  expectedSize: 1673348,
  expectedSha256: '2a211e3bb50af2ea287fa55cf9d2091b2547be7431167dc713aeb572db7b6a6b',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1-jIoo3I3DuYfDLoFKudA8pvI9jdUY_MH
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_1974_ABC_1F_H_TKVH_2F_WC_YHDISTE_WORK_TEST_20261022_1JIOO3I3_CANDIDATE = {
  id: 'auto-ylisrinne-t12-1974-abc-1f-h-tkvh-2f-wc-yhdiste-work-test-20261022-1jioo3i3',
  label: 'Auto: Ylisrinne T12 1974 ABC 1F H TKVH 2F WC YHDISTE WORK TEST 20261022 (scene10) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-1974-abc-1f-h-tkvh-2f-wc-yhdiste-work-test-20261022-1jioo3i3.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-1974-abc-1f-h-tkvh-2f-wc-yhdiste-work-test-20261022-1jioo3i3.glb',
  expectedSize: 1673288,
  expectedSha256: 'dcece085d6acad0fa4b9221949b1bec2892595961d8efa538df668948a1e245b',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1BFmYFmWH0HseZRpJXJNsHDDXpAkcO4Zi
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_1974_ABC_3_PORRASTA_WORK_TEST_20261022_1BFMYFMW_CANDIDATE = {
  id: 'auto-ylisrinne-t12-1974-abc-3-porrasta-work-test-20261022-1bfmyfmw',
  label: 'Auto: Ylisrinne T12 1974 ABC 3 PORRASTA WORK TEST 20261022 (scene12) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-1974-abc-3-porrasta-work-test-20261022-1bfmyfmw.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-1974-abc-3-porrasta-work-test-20261022-1bfmyfmw.glb',
  expectedSize: 1727804,
  expectedSha256: '8ec680e55a916d7a13569603ff7a98bbcd591a9ef129673752655af190d1363c',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1dsE7LF0Lfi3WosXaI5zPMSB0Z2JGxCIz
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_KPH09_SAUNA_U_IKKUNAT_MITAT_WORK_TEST_20261022_1DSE7LF0_CANDIDATE = {
  id: 'auto-ylisrinne-kph09-sauna-u-ikkunat-mitat-work-test-20261022-1dse7lf0',
  label: 'Auto: Ylisrinne KPH09 SAUNA U ikkunat mitat WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-kph09-sauna-u-ikkunat-mitat-work-test-20261022-1dse7lf0.glb`,
  objectKey: 'work-test/auto-ylisrinne-kph09-sauna-u-ikkunat-mitat-work-test-20261022-1dse7lf0.glb',
  expectedSize: 2004700,
  expectedSha256: 'aa472c409a92c07ed3f0ada8c7d5fc16395311179aeb609f60493937b6b622cb',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1-VcJuDcj8va5GjIY8vk04qU1oV9rLsmw
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_KPH09_SAUNA_IKKUNAT_SYMMETRIA_USER_CONFIRMED_WORK_TEST_20261022_1VCJUDCJ_CANDIDATE = {
  id: 'auto-ylisrinne-kph09-sauna-ikkunat-symmetria-user-confirmed-work-test-20261022-1vcjudcj',
  label: 'Auto: Ylisrinne KPH09 SAUNA ikkunat symmetria USER CONFIRMED WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-kph09-sauna-ikkunat-symmetria-user-confirmed-work-test-20261022-1vcjudcj.glb`,
  objectKey: 'work-test/auto-ylisrinne-kph09-sauna-ikkunat-symmetria-user-confirmed-work-test-20261022-1vcjudcj.glb',
  expectedSize: 2007012,
  expectedSha256: '36748312830d67553af044de433a36dc12bc8756ac688b6dadd07582fd820eb1',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1jvCReIWl7ulcB-1nBJge03QpiSBbgZ7T
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_KPH09_LASIKAARI_WCKANSI_OWNER_REVIEW_META_WORK_TEST_20261022_1JVCREIW_CANDIDATE = {
  id: 'auto-ylisrinne-kph09-lasikaari-wckansi-owner-review-meta-work-test-20261022-1jvcreiw',
  label: 'Auto: Ylisrinne KPH09 LASIKAARI WCKANSI OWNER REVIEW META WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-kph09-lasikaari-wckansi-owner-review-meta-work-test-20261022-1jvcreiw.glb`,
  objectKey: 'work-test/auto-ylisrinne-kph09-lasikaari-wckansi-owner-review-meta-work-test-20261022-1jvcreiw.glb',
  expectedSize: 2007012,
  expectedSha256: '6816daf86a9ffb769a6cff760f8fc72eb19639aee28ee8215adf3bcbf0bbc72a',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1UmyoVPoqjYs4arhrTcM4PrWqSiWJY5hJ
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2F_2024_KITCHEN_PHOTO_CORRECTED_R1_WITH_DOORS_WORK_TEST_20261022_1UMYOVPO_CANDIDATE = {
  id: 'auto-ylisrinne-d2f-2024-kitchen-photo-corrected-r1-with-doors-work-test-20261022-1umyovpo',
  label: 'Auto: Ylisrinne D2F 2024 KITCHEN PHOTO CORRECTED R1 WITH DOORS WORK TEST 20261022 (scene65) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2f-2024-kitchen-photo-corrected-r1-with-doors-work-test-20261022-1umyovpo.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2f-2024-kitchen-photo-corrected-r1-with-doors-work-test-20261022-1umyovpo.glb',
  expectedSize: 1550632,
  expectedSha256: 'd6ca3c593a414e9b1d051d29ee5d4d5bd138b8316b317046a5068dad9c83b0c5',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1VMOOmQLyDkwHWSfbhLhQO8xLhdyr60BM
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D1F_KAAPIT_ULKOSEINAPUOLI_PROVENANSSI_WORK_TEST_20261022_1VMOOMQL_CANDIDATE = {
  id: 'auto-ylisrinne-d1f-kaapit-ulkoseinapuoli-provenanssi-work-test-20261022-1vmoomql',
  label: 'Auto: Ylisrinne D1F KAAPIT ULKOSEINAPUOLI PROVENANSSI WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d1f-kaapit-ulkoseinapuoli-provenanssi-work-test-20261022-1vmoomql.glb`,
  objectKey: 'work-test/auto-ylisrinne-d1f-kaapit-ulkoseinapuoli-provenanssi-work-test-20261022-1vmoomql.glb',
  expectedSize: 52380,
  expectedSha256: 'b3c0efcfa3b3d05033be529f106e25dff71a277c01b4bafdb010d82dffed2d0f',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1KHYpx9FjR0MvbV3u47RZj80l7uB8zniA
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2F_2024_KITCHEN_R2_3X600_TALL_QA_VERIFIED_WORK_TEST_20261022_1KHYPX9F_CANDIDATE = {
  id: 'auto-ylisrinne-d2f-2024-kitchen-r2-3x600-tall-qa-verified-work-test-20261022-1khypx9f',
  label: 'Auto: Ylisrinne D2F 2024 KITCHEN R2 3X600 TALL QA VERIFIED WORK TEST 20261022 (scene67) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2f-2024-kitchen-r2-3x600-tall-qa-verified-work-test-20261022-1khypx9f.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2f-2024-kitchen-r2-3x600-tall-qa-verified-work-test-20261022-1khypx9f.glb',
  expectedSize: 1559200,
  expectedSha256: '04ca0d2f5b720aefcaec104ebf1e9f3e85cd0018cb2e7c6692d9c6d394317d93',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 13p6mzdMTHAKRsxRmp_ZWZXcg4MBHCXzQ
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D1F_KAAPIT_PAATYJEN_KUVATARKISTUS_WORK_TEST_20261022_13P6MZDM_CANDIDATE = {
  id: 'auto-ylisrinne-d1f-kaapit-paatyjen-kuvatarkistus-work-test-20261022-13p6mzdm',
  label: 'Auto: Ylisrinne D1F KAAPIT PAATYJEN KUVATARKISTUS WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d1f-kaapit-paatyjen-kuvatarkistus-work-test-20261022-13p6mzdm.glb`,
  objectKey: 'work-test/auto-ylisrinne-d1f-kaapit-paatyjen-kuvatarkistus-work-test-20261022-13p6mzdm.glb',
  expectedSize: 54596,
  expectedSha256: '0cff0db1fe997817b10d292f0aa258fe4b6b0f4e44fab740840a06c7a382daa2',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1mocYC5Pnd7K3IXasXAH9n79R33QbA00l
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2F_2024_KITCHEN_R3_AISLE1200_PHOTO_WORK_TEST_20261022_1MOCYC5P_CANDIDATE = {
  id: 'auto-ylisrinne-d2f-2024-kitchen-r3-aisle1200-photo-work-test-20261022-1mocyc5p',
  label: 'Auto: Ylisrinne D2F 2024 KITCHEN R3 AISLE1200 PHOTO WORK TEST 20261022 (scene69) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2f-2024-kitchen-r3-aisle1200-photo-work-test-20261022-1mocyc5p.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2f-2024-kitchen-r3-aisle1200-photo-work-test-20261022-1mocyc5p.glb',
  expectedSize: 1560516,
  expectedSha256: '4f58e953a26d25db9143057760d6ddf137cf7eba476ac6246de317375ae165ee',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1Jj1KLIBBD7Rn8UVVugu5bYUL_dPOVqHg
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_TERASSI_L_ASKELMA_V6_WEST_LEG_TERRAIN_BLEND_WORK_TEST_20261022_1JJ1KLIB_CANDIDATE = {
  id: 'auto-ylisrinne-d-terassi-l-askelma-v6-west-leg-terrain-blend-work-test-20261022-1jj1klib',
  label: 'Auto: Ylisrinne D TERASSI L ASKELMA v6 WEST LEG TERRAIN BLEND WORK TEST 20261022 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-terassi-l-askelma-v6-west-leg-terrain-blend-work-test-20261022-1jj1klib.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-terassi-l-askelma-v6-west-leg-terrain-blend-work-test-20261022-1jj1klib.glb',
  expectedSize: 1807136,
  expectedSha256: '6738c0660ac2bc7191e05d701cf12208d062b70c82e0bee932d5be7145ac6d6f',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1T-TtkQO510WhmZwzv2xot9RkGAm8yVNY
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D1F_KAAPIT_G1_AKSELISUUNTA_TYOKOHDISTUS_WORK_TEST_20261022_1TTTKQO5_CANDIDATE = {
  id: 'auto-ylisrinne-d1f-kaapit-g1-akselisuunta-tyokohdistus-work-test-20261022-1tttkqo5',
  label: 'Auto: Ylisrinne D1F KAAPIT G1 AKSELISUUNTA TYOKOHDISTUS WORK TEST 20261022 (scene2) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d1f-kaapit-g1-akselisuunta-tyokohdistus-work-test-20261022-1tttkqo5.glb`,
  objectKey: 'work-test/auto-ylisrinne-d1f-kaapit-g1-akselisuunta-tyokohdistus-work-test-20261022-1tttkqo5.glb',
  expectedSize: 58464,
  expectedSha256: '9497856206a0bffafeb30dd1d8533e2c9a01871ea40bd7a5e945cbbcb50cf68f',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-22 from Drive queue file 1uPg3bXeQjcWc44LnlBXbHhAT6yBJcRv1
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D1F_KAAPIT_POHJAPIIRUSTUS_XY_VYOHYKE_WORK_TEST_20261022_1UPG3BXE_CANDIDATE = {
  id: 'auto-ylisrinne-d1f-kaapit-pohjapiirustus-xy-vyohyke-work-test-20261022-1upg3bxe',
  label: 'Auto: Ylisrinne D1F KAAPIT POHJAPIIRUSTUS XY VYOHYKE WORK TEST 20261022 (scene3) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d1f-kaapit-pohjapiirustus-xy-vyohyke-work-test-20261022-1upg3bxe.glb`,
  objectKey: 'work-test/auto-ylisrinne-d1f-kaapit-pohjapiirustus-xy-vyohyke-work-test-20261022-1upg3bxe.glb',
  expectedSize: 61816,
  expectedSha256: 'e5a9279fe8bfee4fcdc2d8ea7ec59e2b7056e5694d6c307ef9f86c3fce2d5fc5',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-23 from Drive queue file 1XOld_YLurqS-NHzXWotzywD0YiP4nFOK
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_TERASSI_LASKELMA_V7_45JIIRI_MAASTO_WORK_TEST_20261023_1XOLDYLU_CANDIDATE = {
  id: 'auto-ylisrinne-d-terassi-laskelma-v7-45jiiri-maasto-work-test-20261023-1xoldylu',
  label: 'Auto: Ylisrinne D TERASSI LASKELMA v7 45JIIRI MAASTO WORK TEST 20261023 (scene2) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-terassi-laskelma-v7-45jiiri-maasto-work-test-20261023-1xoldylu.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-terassi-laskelma-v7-45jiiri-maasto-work-test-20261023-1xoldylu.glb',
  expectedSize: 1974448,
  expectedSha256: '375743bb163055d7f04c2d7e0465f651c13be16875b4093ffa88434aa6352f33',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-23 from Drive queue file 1oj3Rqau_EmybkFyYPaIKH1Kd8RnBLUup
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D1F_KAAPIT_RAKO_LEVEYS_AVOIN_WORK_TEST_20261023_1OJ3RQAU_CANDIDATE = {
  id: 'auto-ylisrinne-d1f-kaapit-rako-leveys-avoin-work-test-20261023-1oj3rqau',
  label: 'Auto: Ylisrinne D1F KAAPIT RAKO LEVEYS AVOIN WORK TEST 20261023 (scene4) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d1f-kaapit-rako-leveys-avoin-work-test-20261023-1oj3rqau.glb`,
  objectKey: 'work-test/auto-ylisrinne-d1f-kaapit-rako-leveys-avoin-work-test-20261023-1oj3rqau.glb',
  expectedSize: 56088,
  expectedSha256: 'e3b1721b0613e10845de06096a9c0b6bc6482974bd86b510e255b4c40fcae973',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-23 from Drive queue file 1k19ILGoXs93ChiOF6NLBctWzt_cFvsU9
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2F_2024_KITCHEN_R4_4TALL_OWNER_REVIEW_WORK_TEST_20261023_1K19ILGO_CANDIDATE = {
  id: 'auto-ylisrinne-d2f-2024-kitchen-r4-4tall-owner-review-work-test-20261023-1k19ilgo',
  label: 'Auto: Ylisrinne D2F 2024 KITCHEN R4 4TALL OWNER REVIEW WORK TEST 20261023 (scene70) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2f-2024-kitchen-r4-4tall-owner-review-work-test-20261023-1k19ilgo.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2f-2024-kitchen-r4-4tall-owner-review-work-test-20261023-1k19ilgo.glb',
  expectedSize: 1542784,
  expectedSha256: '15acb14c7d10b6e3a980251032812136f82ef7d032ff879a99476aac0c84743a',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-23 from Drive queue file 1k6osskJK6yQ76KO5iEgvHzhu-qlMikpt
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2F_KEITTIO_R4_4_KORKEAA_OWNER_WORK_TEST_20261023_1K6OSSKJ_CANDIDATE = {
  id: 'auto-ylisrinne-d2f-keittio-r4-4-korkeaa-owner-work-test-20261023-1k6osskj',
  label: 'Auto: Ylisrinne D2F KEITTIO R4 4 KORKEAA OWNER WORK TEST 20261023 (scene71) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2f-keittio-r4-4-korkeaa-owner-work-test-20261023-1k6osskj.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2f-keittio-r4-4-korkeaa-owner-work-test-20261023-1k6osskj.glb',
  expectedSize: 1543748,
  expectedSha256: 'f9904a46efa93b513a8e420983c6f9c669e87afeec59b1fa83944a0686453bba',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-23 from Drive queue file 1im1g_ftN0Nx_VdrUGoLhHhMDdcEspIm8
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2F_KEITTIO_R6_SAAREKE_VIINIKAAPPI_ETUJAKO_WORK_TEST_20261023_1IM1GFTN_CANDIDATE = {
  id: 'auto-ylisrinne-d2f-keittio-r6-saareke-viinikaappi-etujako-work-test-20261023-1im1gftn',
  label: 'Auto: Ylisrinne D2F KEITTIO R6 SAAREKE VIINIKAAPPI ETUJAKO WORK TEST 20261023 (scene75) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2f-keittio-r6-saareke-viinikaappi-etujako-work-test-20261023-1im1gftn.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2f-keittio-r6-saareke-viinikaappi-etujako-work-test-20261023-1im1gftn.glb',
  expectedSize: 1613008,
  expectedSha256: 'c32db95b5e09254a285b7482620f2902b6a4c3bc14e0ea04bc3fb92649084089',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-23 from Drive queue file 1kRpYPKwdndQ66-RQyKymSAohoadbID9J
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_TERASSI_NAKOSUOJA_V8_KUVARISTIKKO_WORK_TEST_20261023_1KRPYPKW_CANDIDATE = {
  id: 'auto-ylisrinne-d-terassi-nakosuoja-v8-kuvaristikko-work-test-20261023-1krpypkw',
  label: 'Auto: Ylisrinne D TERASSI NAKOSUOJA V8 KUVARISTIKKO WORK TEST 20261023 (scene3) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-terassi-nakosuoja-v8-kuvaristikko-work-test-20261023-1krpypkw.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-terassi-nakosuoja-v8-kuvaristikko-work-test-20261023-1krpypkw.glb',
  expectedSize: 1957836,
  expectedSha256: 'cbe3909b39d1fab8826a6010c607eee81db016de71f6cc23779cc36913a7dc89',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-23 from Drive queue file 1h4iL6ylqt0xWB-vbD_Iqmhb8Mj6NrhRW
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2F_2015_3_OVILEHTEA_R2_KAYNTIVALYS_TYO_OLETUS_WORK_TEST_20261023_1H4IL6YL_CANDIDATE = {
  id: 'auto-ylisrinne-d2f-2015-3-ovilehtea-r2-kayntivalys-tyo-oletus-work-test-20261023-1h4il6yl',
  label: 'Auto: Ylisrinne D2F 2015 3 OVILEHTEA R2 KAYNTIVALYS TYO OLETUS WORK TEST 20261023 (scene63) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2f-2015-3-ovilehtea-r2-kayntivalys-tyo-oletus-work-test-20261023-1h4il6yl.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2f-2015-3-ovilehtea-r2-kayntivalys-tyo-oletus-work-test-20261023-1h4il6yl.glb',
  expectedSize: 1416900,
  expectedSha256: 'a3f5a4f085d28afc915f4493e447d34a482470d050d586a006bf523de3afb802',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-23 from Drive queue file 16Pqh2JB1qcbn1VJpnaWdsU7F9VtZpGYp
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2F_KEITTIO_R13_KULMA_LAATAT_2X2_VAAKAKEHYS_SAUMAVIITE_WORK_TEST_20261023_16PQH2JB_CANDIDATE = {
  id: 'auto-ylisrinne-d2f-keittio-r13-kulma-laatat-2x2-vaakakehys-saumaviite-work-test-20261023-16pqh2jb',
  label: 'Auto: Ylisrinne D2F KEITTIO R13 KULMA LAATAT 2X2 VAAKAKEHYS SAUMAVIITE WORK TEST 20261023 (scene85) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2f-keittio-r13-kulma-laatat-2x2-vaakakehys-saumaviite-work-test-20261023-16pqh2jb.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2f-keittio-r13-kulma-laatat-2x2-vaakakehys-saumaviite-work-test-20261023-16pqh2jb.glb',
  expectedSize: 1722292,
  expectedSha256: '24fb142b52c56376eb506a39d2d3403c71399f6905b104f213f54033560ce4b3',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-23 from Drive queue file 1rThFo9ZvvAZpwlYPxWcVhRNetzPrUtvI
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_TERASSI_NAKOSUOJA_V12_KAKSI_PANEELIA_PORRASTUS_MAASTO_WORK_TEST_20261023_1RTHFO9Z_CANDIDATE = {
  id: 'auto-ylisrinne-d-terassi-nakosuoja-v12-kaksi-paneelia-porrastus-maasto-work-test-20261023-1rthfo9z',
  label: 'Auto: Ylisrinne D TERASSI NAKOSUOJA V12 KAKSI PANEELIA PORRASTUS MAASTO WORK TEST 20261023 (scene7) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-terassi-nakosuoja-v12-kaksi-paneelia-porrastus-maasto-work-test-20261023-1rthfo9z.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-terassi-nakosuoja-v12-kaksi-paneelia-porrastus-maasto-work-test-20261023-1rthfo9z.glb',
  expectedSize: 1945964,
  expectedSha256: '39b9396ca8358510e3412e903b478f7974854ef50e92a132cbe1213337a46309',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-23 from Drive queue file 1Iqk4jDjP_cB_3wUpNDsC7gsyxcoQHwLK
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_TERASSI_NAKOSUOJA_V11_KOLME_PORRASTETTUA_ELEMENTTIA_KATSELMUS01_WORK_TEST_20261023_1IQK4JDJ_CANDIDATE = {
  id: 'auto-ylisrinne-d-terassi-nakosuoja-v11-kolme-porrastettua-elementtia-katselmus01-work-test-20261023-1iqk4jdj',
  label: 'Auto: Ylisrinne D TERASSI NAKOSUOJA V11 KOLME PORRASTETTUA ELEMENTTIA KATSELMUS01 WORK TEST 20261023 (scene6) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-terassi-nakosuoja-v11-kolme-porrastettua-elementtia-katselmus01-work-test-20261023-1iqk4jdj.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-terassi-nakosuoja-v11-kolme-porrastettua-elementtia-katselmus01-work-test-20261023-1iqk4jdj.glb',
  expectedSize: 1960184,
  expectedSha256: '1ba5285405aee34f7d39b5c04fec088b48c53e250e780cb8f710c3657fe31ae0',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1BuwWESQoJ0DUrZj1Tlju4GBQQ-xtX6cY
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2F_KEITTIO_R19_VINOT_REIAT_MAADOITUS_WORK_TEST_20261023_1BUWWESQ_CANDIDATE = {
  id: 'auto-ylisrinne-d2f-keittio-r19-vinot-reiat-maadoitus-work-test-20261023-1buwwesq',
  label: 'Auto: Ylisrinne D2F KEITTIO R19 VINOT REIAT MAADOITUS WORK TEST 20261023 (scene97) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2f-keittio-r19-vinot-reiat-maadoitus-work-test-20261023-1buwwesq.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2f-keittio-r19-vinot-reiat-maadoitus-work-test-20261023-1buwwesq.glb',
  expectedSize: 1866736,
  expectedSha256: '40bbd1e79344aa4852cecff330c85bfe063384913d621e8ffe30eeddaa8e2f5f',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1GmgdD8I0irwiuDLDSUkSZkU3eJZVW_qR
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_1974_ABCD_2F_HUONEJAKOSEINAT_WORK_TEST_20261023_1GMGDD8I_CANDIDATE = {
  id: 'auto-ylisrinne-t12-1974-abcd-2f-huonejakoseinat-work-test-20261023-1gmgdd8i',
  label: 'Auto: Ylisrinne T12 1974 ABCD 2F HUONEJAKOSEINAT WORK TEST 20261023 (scene6) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-1974-abcd-2f-huonejakoseinat-work-test-20261023-1gmgdd8i.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-1974-abcd-2f-huonejakoseinat-work-test-20261023-1gmgdd8i.glb',
  expectedSize: 1607200,
  expectedSha256: '857d29313d7e8ebc8827e70cf2ef01be5664aa0d44b1638cdce70600e9747fff',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1e82YZUOIbUzjmd0sLfl1r99FznpCXNvH
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_KATON_HARJAPELLIT_VISUAL_PROXY_WORK_TEST_20261023_1E82YZUO_CANDIDATE = {
  id: 'auto-ylisrinne-t12-katon-harjapellit-visual-proxy-work-test-20261023-1e82yzuo',
  label: 'Auto: Ylisrinne T12 KATON HARJAPELLIT VISUAL PROXY WORK TEST 20261023 (scene64) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-katon-harjapellit-visual-proxy-work-test-20261023-1e82yzuo.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-katon-harjapellit-visual-proxy-work-test-20261023-1e82yzuo.glb',
  expectedSize: 1454800,
  expectedSha256: '8df8c24e05f0774ff953737d86c9e2fc9eebcc09b05f41e317a80a1fadc12696',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 16DuH4cpl5-RKJGF9EC8hwx3RmvqWZyMg
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_ABC_1974_2F_WALLS_D2F_R19_2026_COMBINED_WORK_TEST_20261023_16DUH4CP_CANDIDATE = {
  id: 'auto-ylisrinne-t12-abc-1974-2f-walls-d2f-r19-2026-combined-work-test-20261023-16duh4cp',
  label: 'Auto: Ylisrinne T12 ABC 1974 2F WALLS D2F R19 2026 COMBINED WORK TEST 20261023 (scene98) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-abc-1974-2f-walls-d2f-r19-2026-combined-work-test-20261023-16duh4cp.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-abc-1974-2f-walls-d2f-r19-2026-combined-work-test-20261023-16duh4cp.glb',
  expectedSize: 1891916,
  expectedSha256: 'e1764063a76395cde3c698c876271323c4d29fdbf44d19f5ca9794907affddb0',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1aWoCYNd0oWXwMr0chey38tGvZR-5ExIp
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_R476_KAHDEKSAN_LAHDEMERKKIA_WORK_TEST_20261023_1AWOCYND_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-r476-kahdeksan-lahdemerkkia-work-test-20261023-1awocynd',
  label: 'Auto: Ylisrinne D2015 R476 KAHDEKSAN LAHDEMERKKIA WORK TEST 20261023 (scene65) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-r476-kahdeksan-lahdemerkkia-work-test-20261023-1awocynd.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-r476-kahdeksan-lahdemerkkia-work-test-20261023-1awocynd.glb',
  expectedSize: 1718336,
  expectedSha256: '5e63fa24872407e57bfc86a2ec7d041949617eeb98083fcc2f3b730bc877c55d',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1QIve3F4qaBs4UsErZ7aLF8rEWmTpGHm9
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_2F_3D_SEINAT_WORK_TEST_20261023_1QIVE3F4_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-2f-3d-seinat-work-test-20261023-1qive3f4',
  label: 'Auto: Ylisrinne D2015 2F 3D SEINAT WORK TEST 20261023 (scene6) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-2f-3d-seinat-work-test-20261023-1qive3f4.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-2f-3d-seinat-work-test-20261023-1qive3f4.glb',
  expectedSize: 119264,
  expectedSha256: '35a7940f98cc43adad6e2a1196944410b55d6643f99af3529385d24c01f36fc5',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1KkJEDPVf3lmzFrNmlwDYXa3S_qLE-BNx
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_TERASSI_V13_LSTEP_CONTINUOUS_VERTICAL_BRIDGE_WORK_TEST_20261023_1KKJEDPV_CANDIDATE = {
  id: 'auto-ylisrinne-d-terassi-v13-lstep-continuous-vertical-bridge-work-test-20261023-1kkjedpv',
  label: 'Auto: Ylisrinne D TERASSI V13 LSTEP CONTINUOUS VERTICAL BRIDGE WORK TEST 20261023 (scene6) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-terassi-v13-lstep-continuous-vertical-bridge-work-test-20261023-1kkjedpv.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-terassi-v13-lstep-continuous-vertical-bridge-work-test-20261023-1kkjedpv.glb',
  expectedSize: 1360888,
  expectedSha256: '7afe91abffc30b2998253075677f6788ee12b525b7f391cf710cc541acf39c34',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1nSZI_7liguiqjLSrOvBDPosJ-Lp2xbuf
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_D2015_2F_HUONE3_4_SEINAPROXY_WORK_TEST_20261023_1NSZI7LI_CANDIDATE = {
  id: 'auto-ylisrinne-t12-d2015-2f-huone3-4-seinaproxy-work-test-20261023-1nszi7li',
  label: 'Auto: Ylisrinne T12 D2015 2F HUONE3 4 SEINAPROXY WORK TEST 20261023 (scene9) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-d2015-2f-huone3-4-seinaproxy-work-test-20261023-1nszi7li.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-d2015-2f-huone3-4-seinaproxy-work-test-20261023-1nszi7li.glb',
  expectedSize: 1621600,
  expectedSha256: '2afa22732311c335fa5fd8dc42cfb353fa5e54e34997539ed8b310eae3fa3a8d',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1xw8H1lCp-VE4vaRWOJc1RmaPLTfOWADm
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_AC_1F_WETWALLS_ABC_2F_WALLS_D2F_R19_COMBINED_WORK_TEST_20261023_1XW8H1LC_CANDIDATE = {
  id: 'auto-ylisrinne-t12-ac-1f-wetwalls-abc-2f-walls-d2f-r19-combined-work-test-20261023-1xw8h1lc',
  label: 'Auto: Ylisrinne T12 AC 1F WETWALLS ABC 2F WALLS D2F R19 COMBINED WORK TEST 20261023 (scene99) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-ac-1f-wetwalls-abc-2f-walls-d2f-r19-combined-work-test-20261023-1xw8h1lc.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-ac-1f-wetwalls-abc-2f-walls-d2f-r19-combined-work-test-20261023-1xw8h1lc.glb',
  expectedSize: 1942012,
  expectedSha256: 'e54d9fbe27e00be8ceb78b62e634e67e5821c4fdcb8260d0df06137b11fb255d',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1l6_FNEhBJ1LFfh3BFA1DV7AVEPBYwstI
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_P6_1974_AVOIN_AUTOKATOS_PILARIT_VARASTO_WORK_TEST_20261023_1L6FNEHB_CANDIDATE = {
  id: 'auto-ylisrinne-p6-1974-avoin-autokatos-pilarit-varasto-work-test-20261023-1l6fnehb',
  label: 'Auto: Ylisrinne P6 1974 AVOIN AUTOKATOS PILARIT VARASTO WORK TEST 20261023 (scene1) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-p6-1974-avoin-autokatos-pilarit-varasto-work-test-20261023-1l6fnehb.glb`,
  objectKey: 'work-test/auto-ylisrinne-p6-1974-avoin-autokatos-pilarit-varasto-work-test-20261023-1l6fnehb.glb',
  expectedSize: 322596,
  expectedSha256: 'ae7cdedf0e1df10bf9411bf81505051d604d808612f789680419068c47c31d5f',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1slfLgLn9lnt4i5KySsxJB-ydNiLGYvaV
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_1974_ABC_1F_SAUNATUPA_PORRAS_ETEINEN_WALLS_WORK_TEST_20261023_1SLFLGLN_CANDIDATE = {
  id: 'auto-ylisrinne-t12-1974-abc-1f-saunatupa-porras-eteinen-walls-work-test-20261023-1slflgln',
  label: 'Auto: Ylisrinne T12 1974 ABC 1F SAUNATUPA PORRAS ETEINEN WALLS WORK TEST 20261023 (scene4) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-1974-abc-1f-saunatupa-porras-eteinen-walls-work-test-20261023-1slflgln.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-1974-abc-1f-saunatupa-porras-eteinen-walls-work-test-20261023-1slflgln.glb',
  expectedSize: 1620384,
  expectedSha256: '1a6cafa3f2766e2d927565853c2227d0912b833d1722df544cc2bc9a964d0595',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1JaIyOAZChGer19f4v7ijWUOSkSac9xf9
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_EI141_PALOVAROITIN_MODEL_LEVEL_WORK_TEST_20261023_1JAIYOAZ_CANDIDATE = {
  id: 'auto-ylisrinne-ei141-palovaroitin-model-level-work-test-20261023-1jaiyoaz',
  label: 'Auto: Ylisrinne Ei141 palovaroitin MODEL LEVEL WORK TEST 20261023 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-ei141-palovaroitin-model-level-work-test-20261023-1jaiyoaz.glb`,
  objectKey: 'work-test/auto-ylisrinne-ei141-palovaroitin-model-level-work-test-20261023-1jaiyoaz.glb',
  expectedSize: 144188,
  expectedSha256: '1e14fe5a03b5f34a34c48df27183d268a7cf883a05754edf6fc3680d58efb238',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1PMs2p76JK11CNsfBqGgBaqimu1IlCK9n
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_1F_UUDET_3D_SEINAT_JA_1F2F_YHD_WORK_TEST_20261023_1PMS2P76_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-1f-uudet-3d-seinat-ja-1f2f-yhd-work-test-20261023-1pms2p76',
  label: 'Auto: Ylisrinne D2015 1F UUDET 3D SEINAT JA 1F2F YHD WORK TEST 20261023 (scene8) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-1f-uudet-3d-seinat-ja-1f2f-yhd-work-test-20261023-1pms2p76.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-1f-uudet-3d-seinat-ja-1f2f-yhd-work-test-20261023-1pms2p76.glb',
  expectedSize: 147656,
  expectedSha256: 'bc9647d55df6f8f124d914b1b8c3b1f3abbaa0ff73751985e87a57644d90b1f3',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 17lw0rdnjzPwr5-4x0Dq2zrKIIvte0p4o
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_10_KIV100_TUOTEMALLIT_R2_WORK_TEST_20261023_17LW0RDN_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-10-kiv100-tuotemallit-r2-work-test-20261023-17lw0rdn',
  label: 'Auto: Ylisrinne D2015 10 KIV100 TUOTEMALLIT R2 WORK TEST 20261023 (scene6) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-10-kiv100-tuotemallit-r2-work-test-20261023-17lw0rdn.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-10-kiv100-tuotemallit-r2-work-test-20261023-17lw0rdn.glb',
  expectedSize: 1837424,
  expectedSha256: '7e5cc57f8b96a6f1c0e6f509af839fe81cbbd57ea03f6f0440291dd15f8b2a07',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 19vMxH1hEggSPPfBXr-DjOR2x8bCABMh-
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_ABC_1974_1F_18_SISAOVEA_WORK_TEST_20261023_19VMXH1H_CANDIDATE = {
  id: 'auto-ylisrinne-t12-abc-1974-1f-18-sisaovea-work-test-20261023-19vmxh1h',
  label: 'Auto: Ylisrinne T12 ABC 1974 1F 18 SISAOVEA WORK TEST 20261023 (scene100) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-abc-1974-1f-18-sisaovea-work-test-20261023-19vmxh1h.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-abc-1974-1f-18-sisaovea-work-test-20261023-19vmxh1h.glb',
  expectedSize: 1967288,
  expectedSha256: 'a814fe4a43a2ea5f1759de6efa980b3d65b984a3a07cb5a127524dad1dad1c0b',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1oIIzXs0e3-gdINaphw8Pgd_RDfgU99Dj
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_D2015_2F_WC_ALTAAN_JA_ISTUIMEN_GEOMETRIA_WORK_TEST_20261023_1OIIZXS0_CANDIDATE = {
  id: 'auto-ylisrinne-t12-d2015-2f-wc-altaan-ja-istuimen-geometria-work-test-20261023-1oiizxs0',
  label: 'Auto: Ylisrinne T12 D2015 2F WC ALTAAN JA ISTUIMEN GEOMETRIA WORK TEST 20261023 (scene11) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-d2015-2f-wc-altaan-ja-istuimen-geometria-work-test-20261023-1oiizxs0.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-d2015-2f-wc-altaan-ja-istuimen-geometria-work-test-20261023-1oiizxs0.glb',
  expectedSize: 1682004,
  expectedSha256: 'e59bf79d972f0328fe3d3c2fc746e3fc559e456a3a25cd6397ba2334b489e479',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1EkoIlDAJNIsOrKRCKY4K39ZXFtAtxsXC
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_1974_KVV_73_PIIRUSTUSLINJAN_3D_SOURCE_LOCAL_WORK_TEST_20261023_1EKOILDA_CANDIDATE = {
  id: 'auto-ylisrinne-1974-kvv-73-piirustuslinjan-3d-source-local-work-test-20261023-1ekoilda',
  label: 'Auto: Ylisrinne 1974 KVV 73 piirustuslinjan 3D SOURCE LOCAL WORK TEST 20261023 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-1974-kvv-73-piirustuslinjan-3d-source-local-work-test-20261023-1ekoilda.glb`,
  objectKey: 'work-test/auto-ylisrinne-1974-kvv-73-piirustuslinjan-3d-source-local-work-test-20261023-1ekoilda.glb',
  expectedSize: 93504,
  expectedSha256: '4abb1016a5505b3e098a1a314a6e1c88af2a3ceaa05b4c707ac08996bc14e61d',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1MtAvmVlncP0my377tJDlf-g8X-kDMgVU
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_ARK2_1985_KATTOIKKUNA_AB_SOUTH_WORK_TEST_20261023_1MTAVMVL_CANDIDATE = {
  id: 'auto-ylisrinne-t12-ark2-1985-kattoikkuna-ab-south-work-test-20261023-1mtavmvl',
  label: 'Auto: Ylisrinne T12 ARK2 1985 KATTOIKKUNA AB SOUTH WORK TEST 20261023 (scene64) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-ark2-1985-kattoikkuna-ab-south-work-test-20261023-1mtavmvl.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-ark2-1985-kattoikkuna-ab-south-work-test-20261023-1mtavmvl.glb',
  expectedSize: 1460052,
  expectedSha256: 'f8a62b78ad5929ca47949aedc7c4d285e0bc30e1ed8cde74c7751d22e7b5d12e',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1n2JLT-COYTOS6oQRcRCq1XWRKYX2w2pO
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_1985_POHJOISJULKISIVUN_PUUSALEIKKO_WORK_TEST_20261023_1N2JLTCO_CANDIDATE = {
  id: 'auto-ylisrinne-t12-1985-pohjoisjulkisivun-puusaleikko-work-test-20261023-1n2jltco',
  label: 'Auto: Ylisrinne T12 1985 POHJOISJULKISIVUN PUUSALEIKKO WORK TEST 20261023 (scene65) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-1985-pohjoisjulkisivun-puusaleikko-work-test-20261023-1n2jltco.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-1985-pohjoisjulkisivun-puusaleikko-work-test-20261023-1n2jltco.glb',
  expectedSize: 1544000,
  expectedSha256: '049b68d12452a52377bf3ffdda5c59001f96482e77ea531cbf9ea2e059ed5d8b',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1JNzv5CNanvrnM6Hcvcmw95iT7nzJEQym
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_AIRAM_COMPACT_TILT_IP44_4107625_PRODUCT_WORK_TEST_20261024_1JNZV5CN_CANDIDATE = {
  id: 'auto-ylisrinne-airam-compact-tilt-ip44-4107625-product-work-test-20261024-1jnzv5cn',
  label: 'Auto: Ylisrinne Airam Compact Tilt IP44 4107625 PRODUCT WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-airam-compact-tilt-ip44-4107625-product-work-test-20261024-1jnzv5cn.glb`,
  objectKey: 'work-test/auto-ylisrinne-airam-compact-tilt-ip44-4107625-product-work-test-20261024-1jnzv5cn.glb',
  expectedSize: 87552,
  expectedSha256: '678037ea7b29171d98fe845f0f514c27bddbc4b9eb37a5c17b8f56be0108ab0b',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 13_1FwW1QW3eGpPKOXIq6Lcv-2i6U8JjE
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_1974_ABC_2F_KOLME_HISTORIALLISTA_KEITTIOKALUSTERYHMAA_WORK_TEST_20261023_131FWW1Q_CANDIDATE = {
  id: 'auto-ylisrinne-t12-1974-abc-2f-kolme-historiallista-keittiokalusteryhmaa-work-test-20261023-131fww1q',
  label: 'Auto: Ylisrinne T12 1974 ABC 2F KOLME HISTORIALLISTA KEITTIOKALUSTERYHMAA WORK TEST 20261023 (scene6) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-1974-abc-2f-kolme-historiallista-keittiokalusteryhmaa-work-test-20261023-131fww1q.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-1974-abc-2f-kolme-historiallista-keittiokalusteryhmaa-work-test-20261023-131fww1q.glb',
  expectedSize: 1656480,
  expectedSha256: 'd1adf0d41fc9ae0f27bb73e6d20084aa2e0c4a4982a98068486b6828c0d21847',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1jV_BkLobFcBx_u02l2wNArp1_Blr_mdd
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_VILPE_E220S_ROOF_FAN_WORK_TEST_20261024_1JVBKLOB_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-vilpe-e220s-roof-fan-work-test-20261024-1jvbklob',
  label: 'Auto: Ylisrinne D2015 VILPE E220S ROOF FAN WORK TEST 20261024 (scene8) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-vilpe-e220s-roof-fan-work-test-20261024-1jvbklob.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-vilpe-e220s-roof-fan-work-test-20261024-1jvbklob.glb',
  expectedSize: 1944612,
  expectedSha256: '99440eb91633020d2e7197045c125631aeb7198beb64af34ab33a973cce70a83',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 11qbl7jyLZQYNTmfe3xN16GQdmS2NA12k
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_RAYSTASKOURUT_4_JAKSOA_WORK_TEST_20261024_11QBL7JY_CANDIDATE = {
  id: 'auto-ylisrinne-t12-raystaskourut-4-jaksoa-work-test-20261024-11qbl7jy',
  label: 'Auto: Ylisrinne T12 RAYSTASKOURUT 4 JAKSOA WORK TEST 20261024 (scene65) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-raystaskourut-4-jaksoa-work-test-20261024-11qbl7jy.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-raystaskourut-4-jaksoa-work-test-20261024-11qbl7jy.glb',
  expectedSize: 1474908,
  expectedSha256: '3c0679e92b7fd4952c7defc603eb3f4fa77391078ca2d13fce61498d72209b24',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1XII3Lb7j21bSLSk2Y0mPxTd8Xjv9dJtT
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_VILPE_E220S_KATTOIMURI_PRODUCT_WORK_TEST_20261024_1XII3LB7_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-vilpe-e220s-kattoimuri-product-work-test-20261024-1xii3lb7',
  label: 'Auto: Ylisrinne D2015 VILPE E220S KATTOIMURI PRODUCT WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-vilpe-e220s-kattoimuri-product-work-test-20261024-1xii3lb7.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-vilpe-e220s-kattoimuri-product-work-test-20261024-1xii3lb7.glb',
  expectedSize: 114076,
  expectedSha256: '2825d4ec2bcc68434bcdcf6896b6a5a617d14482eaf49895761c1d83447414e2',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1tH7DgpswKSbk4mbhY1rWTuEeT0At9-xt
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_1985_ITAPAATY_PYSTYLAUDAT_WORK_TEST_20261024_1TH7DGPS_CANDIDATE = {
  id: 'auto-ylisrinne-t12-1985-itapaaty-pystylaudat-work-test-20261024-1th7dgps',
  label: 'Auto: Ylisrinne T12 1985 ITAPAATY PYSTYLAUDAT WORK TEST 20261024 (scene13) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-1985-itapaaty-pystylaudat-work-test-20261024-1th7dgps.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-1985-itapaaty-pystylaudat-work-test-20261024-1th7dgps.glb',
  expectedSize: 1885380,
  expectedSha256: '9c2769dcf0fc3003383e023805901e706a7c25079754cd6a52b9de90dccafdb4',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1SNWVMU8Zhgt_5dxAkmWWKEr2VjNAz3vX
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_1F_V10_VIISI_SISAOVILEHTEA_2015_WORK_TEST_20261024_1SNWVMU8_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-1f-v10-viisi-sisaovilehtea-2015-work-test-20261024-1snwvmu8',
  label: 'Auto: Ylisrinne D2015 1F V10 VIISI SISAOVILEHTEA 2015 WORK TEST 20261024 (scene10) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-1f-v10-viisi-sisaovilehtea-2015-work-test-20261024-1snwvmu8.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-1f-v10-viisi-sisaovilehtea-2015-work-test-20261024-1snwvmu8.glb',
  expectedSize: 179440,
  expectedSha256: 'eed9dec625d623088792f1f69ebb9e99d0546c59525452c3a4c754f0cfc01579',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1E_2uxVBM0GOsd8lVXEA6ky-m5XEKvW_o
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_1974_ABC_2F_6_DOOR_LEAVES_INTEGRATED_WORK_TEST_20261024_1E2UXVBM_CANDIDATE = {
  id: 'auto-ylisrinne-t12-1974-abc-2f-6-door-leaves-integrated-work-test-20261024-1e2uxvbm',
  label: 'Auto: Ylisrinne T12 1974 ABC 2F 6 DOOR LEAVES INTEGRATED WORK TEST 20261024 (scene100) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-1974-abc-2f-6-door-leaves-integrated-work-test-20261024-1e2uxvbm.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-1974-abc-2f-6-door-leaves-integrated-work-test-20261024-1e2uxvbm.glb',
  expectedSize: 2143272,
  expectedSha256: '81537e35f173ce6f11528e120732faf9a6333bca33f92a8f08bc842d0661d3e4',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1ZlGZ04vNeWcjP7Ssd0tGFJSDUVm7EHLi
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D1F_THEMO_3_ASENNETTUA_TUOTEESITYS_WORK_TEST_20261024_1ZLGZ04V_CANDIDATE = {
  id: 'auto-ylisrinne-d1f-themo-3-asennettua-tuoteesitys-work-test-20261024-1zlgz04v',
  label: 'Auto: Ylisrinne D1F THEMO 3 ASENNETTUA TUOTEESITYS WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d1f-themo-3-asennettua-tuoteesitys-work-test-20261024-1zlgz04v.glb`,
  objectKey: 'work-test/auto-ylisrinne-d1f-themo-3-asennettua-tuoteesitys-work-test-20261024-1zlgz04v.glb',
  expectedSize: 89788,
  expectedSha256: '9355320d57167568091b38d7195e46aefa5ec2bbceebdf79af67849799cff204',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1ugovvPhrhbD_-kcSfgRhiCcpVcd-wLBc
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_P3_1974_A_C_KEITTIOALAKAAPIT_WORK_TEST_20261024_1UGOVVPH_CANDIDATE = {
  id: 'auto-ylisrinne-p3-1974-a-c-keittioalakaapit-work-test-20261024-1ugovvph',
  label: 'Auto: Ylisrinne P3 1974 A-C KEITTIOALAKAAPIT WORK TEST 20261024 (scene10) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-p3-1974-a-c-keittioalakaapit-work-test-20261024-1ugovvph.glb`,
  objectKey: 'work-test/auto-ylisrinne-p3-1974-a-c-keittioalakaapit-work-test-20261024-1ugovvph.glb',
  expectedSize: 39288,
  expectedSha256: '1ee2df5387e6fea1185e4201502ab982f9b7eeb1c1a484463d6600d476e13d0c',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1U8aK58WfrfdTtZFSgDnUdPnWxDazXM9J
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_WINLED_HELMI_LASIKUUTIO_4141926_PRODUCT_WORK_TEST_20261024_1U8AK58W_CANDIDATE = {
  id: 'auto-ylisrinne-winled-helmi-lasikuutio-4141926-product-work-test-20261024-1u8ak58w',
  label: 'Auto: Ylisrinne Winled HELMI LASIKUUTIO 4141926 PRODUCT WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-winled-helmi-lasikuutio-4141926-product-work-test-20261024-1u8ak58w.glb`,
  objectKey: 'work-test/auto-ylisrinne-winled-helmi-lasikuutio-4141926-product-work-test-20261024-1u8ak58w.glb',
  expectedSize: 71148,
  expectedSha256: 'bc7c184a47334276604c35641a264aceb25847f5d0e68b19bacdcc6dbe745191',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 19CHPRuqovKkqeSK1anX45S2LVvTgSIJX
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_1974_ABC_1F_KOLME_SAUNAA_LAUTEET_KIUAS_WORK_TEST_20261024_19CHPRUQ_CANDIDATE = {
  id: 'auto-ylisrinne-t12-1974-abc-1f-kolme-saunaa-lauteet-kiuas-work-test-20261024-19chpruq',
  label: 'Auto: Ylisrinne T12 1974 ABC 1F KOLME SAUNAA LAUTEET KIUAS WORK TEST 20261024 (scene6) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-1974-abc-1f-kolme-saunaa-lauteet-kiuas-work-test-20261024-19chpruq.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-1974-abc-1f-kolme-saunaa-lauteet-kiuas-work-test-20261024-19chpruq.glb',
  expectedSize: 1861496,
  expectedSha256: 'f4e2d3b1d228217ee38de50ecd65fee2a16d9fb4c411fd3c1a657b46fc4846af',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 10bifxdF4ZM2LxZQ68xm48daRSNuQHEDj
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_SK1_400X150_2KPL_WORK_TEST_20261024_10BIFXDF_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-sk1-400x150-2kpl-work-test-20261024-10bifxdf',
  label: 'Auto: Ylisrinne D2015 SK1 400x150 2kpl WORK TEST 20261024 (scene10) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-sk1-400x150-2kpl-work-test-20261024-10bifxdf.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-sk1-400x150-2kpl-work-test-20261024-10bifxdf.glb',
  expectedSize: 2029900,
  expectedSha256: '4082c8f49385c957338d405119f70b47b5f983efa362fce1b686094734ee0a75',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1o1p2V82co-F6TX3BSgePKGxTUXrgjb6Y
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_SYOKSYTORVET_5_VYOHYKETTA_WORK_TEST_20261024_1O1P2V82_CANDIDATE = {
  id: 'auto-ylisrinne-t12-syoksytorvet-5-vyohyketta-work-test-20261024-1o1p2v82',
  label: 'Auto: Ylisrinne T12 SYOKSYTORVET 5 VYOHYKETTA WORK TEST 20261024 (scene66) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-syoksytorvet-5-vyohyketta-work-test-20261024-1o1p2v82.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-syoksytorvet-5-vyohyketta-work-test-20261024-1o1p2v82.glb',
  expectedSize: 1568260,
  expectedSha256: '23b59732f90414c3baf987fc10c4d29e95b3ce90094970f7c9399f589e9d39a8',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1dP6V4d-DFkqCupK1EyzSed90KBG8zwZY
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_TOSHIBA_DAISEIKAI8_25_35_SISAYKSIKKO_ULKOYKSIKKO_PRODUCT_WORK_TEST_20261024_1DP6V4DD_CANDIDATE = {
  id: 'auto-ylisrinne-d-toshiba-daiseikai8-25-35-sisayksikko-ulkoyksikko-product-work-test-20261024-1dp6v4dd',
  label: 'Auto: Ylisrinne D TOSHIBA DAISEIKAI8 25 35 SISAYKSIKKO ULKOYKSIKKO PRODUCT WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-toshiba-daiseikai8-25-35-sisayksikko-ulkoyksikko-product-work-test-20261024-1dp6v4dd.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-toshiba-daiseikai8-25-35-sisayksikko-ulkoyksikko-product-work-test-20261024-1dp6v4dd.glb',
  expectedSize: 90548,
  expectedSha256: 'f22e547a10af6ce812cd3ed34104093928a46476e9ada42ba6b9f033283f3932',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1A3wnJ8IQ3dLHf-mzIOdbJcHD_ts-Kj7x
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_1974_ABC_1F_WC_ISTUIMET_PESUALTAAT_WORK_TEST_20261024_1A3WNJ8I_CANDIDATE = {
  id: 'auto-ylisrinne-t12-1974-abc-1f-wc-istuimet-pesualtaat-work-test-20261024-1a3wnj8i',
  label: 'Auto: Ylisrinne T12 1974 ABC 1F WC ISTUIMET PESUALTAAT WORK TEST 20261024 (scene100) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-1974-abc-1f-wc-istuimet-pesualtaat-work-test-20261024-1a3wnj8i.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-1974-abc-1f-wc-istuimet-pesualtaat-work-test-20261024-1a3wnj8i.glb',
  expectedSize: 2111848,
  expectedSha256: 'a957c52963b04b4565e96a0f501a780c6f9a83754ced1cf1238cfbb16189d71a',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1A00vqcxNggKzTIJrZBARwKhPVHxFjn_n
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_1974_ABC_2F_WC_3_TOILETS_3_BASINS_WORK_TEST_20261024_1A00VQCX_CANDIDATE = {
  id: 'auto-ylisrinne-t12-1974-abc-2f-wc-3-toilets-3-basins-work-test-20261024-1a00vqcx',
  label: 'Auto: Ylisrinne T12 1974 ABC 2F WC 3 TOILETS 3 BASINS WORK TEST 20261024 (scene101) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-1974-abc-2f-wc-3-toilets-3-basins-work-test-20261024-1a00vqcx.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-1974-abc-2f-wc-3-toilets-3-basins-work-test-20261024-1a00vqcx.glb',
  expectedSize: 2608752,
  expectedSha256: 'ebb183d217c282e62837922b4b75abfb5754364ea05a6542a2ebfb94d462caf9',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1sBghiTPPAzWKfVqdzrbYfY81UFmDtg8U
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_WINLED_LILJA_6W_4142068_PRODUCT_WORK_TEST_20261024_1SBGHITP_CANDIDATE = {
  id: 'auto-ylisrinne-winled-lilja-6w-4142068-product-work-test-20261024-1sbghitp',
  label: 'Auto: Ylisrinne Winled LILJA 6W 4142068 PRODUCT WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-winled-lilja-6w-4142068-product-work-test-20261024-1sbghitp.glb`,
  objectKey: 'work-test/auto-ylisrinne-winled-lilja-6w-4142068-product-work-test-20261024-1sbghitp.glb',
  expectedSize: 91044,
  expectedSha256: '4215e95b58eb136b68541eb8b67b2cf406f60412d2a20587ba7255bee2328ca5',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1zrZK-BZd2WDQBGGpORjFyidH5zOQz5iu
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_TOSHIBA_G2KVP_G2AVP_SISA_ULKO_TUOTEMALLI_WORK_TEST_20261024_1ZRZKBZD_CANDIDATE = {
  id: 'auto-ylisrinne-d-toshiba-g2kvp-g2avp-sisa-ulko-tuotemalli-work-test-20261024-1zrzkbzd',
  label: 'Auto: Ylisrinne D TOSHIBA G2KVP G2AVP SISA ULKO TUOTEMALLI WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-toshiba-g2kvp-g2avp-sisa-ulko-tuotemalli-work-test-20261024-1zrzkbzd.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-toshiba-g2kvp-g2avp-sisa-ulko-tuotemalli-work-test-20261024-1zrzkbzd.glb',
  expectedSize: 106836,
  expectedSha256: '8cfe05e06328ef962a0afa86970836445e4cc9aea3fbdf2e27e23a2a2a01a9bc',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1ELDCxXsrM2Xg1QT-HSjDXHjvKo3VMuuF
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_KSO100_TUOTEMALLI_2014_WORK_TEST_20261024_1ELDCXXS_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-kso100-tuotemalli-2014-work-test-20261024-1eldcxxs',
  label: 'Auto: Ylisrinne D2015 KSO100 TUOTEMALLI 2014 WORK TEST 20261024 (scene12) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-kso100-tuotemalli-2014-work-test-20261024-1eldcxxs.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-kso100-tuotemalli-2014-work-test-20261024-1eldcxxs.glb',
  expectedSize: 88616,
  expectedSha256: 'b8801670f7f61340cff9bb669910181dcc21447af0e0ed0b4e14eb3f3d63a4a2',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1zM70kz4yO7JWotvGGE-qqraCeI98GTcU
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_2014_VIEMARIN_TUULETUSPUTKI_2_ALTERNATIIVIA_WORK_TEST_20261024_1ZM70KZ4_CANDIDATE = {
  id: 'auto-ylisrinne-t12-2014-viemarin-tuuletusputki-2-alternatiivia-work-test-20261024-1zm70kz4',
  label: 'Auto: Ylisrinne T12 2014 VIEMARIN TUULETUSPUTKI 2 ALTERNATIIVIA WORK TEST 20261024 (scene67) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-2014-viemarin-tuuletusputki-2-alternatiivia-work-test-20261024-1zm70kz4.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-2014-viemarin-tuuletusputki-2-alternatiivia-work-test-20261024-1zm70kz4.glb',
  expectedSize: 1583960,
  expectedSha256: '2c531f36cfa20cab07a7690138d393474f2849fe96068ced6c37d04207121833',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1RRtKTnmFRMOgwgOx4-9uQR6DALyNzBGe
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_P3_1974_ABC_2F_WC_KALUSTEET_WORK_TEST_20261024_1RRTKTNM_CANDIDATE = {
  id: 'auto-ylisrinne-p3-1974-abc-2f-wc-kalusteet-work-test-20261024-1rrtktnm',
  label: 'Auto: Ylisrinne P3 1974 ABC 2F WC KALUSTEET WORK TEST 20261024 (scene12) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-p3-1974-abc-2f-wc-kalusteet-work-test-20261024-1rrtktnm.glb`,
  objectKey: 'work-test/auto-ylisrinne-p3-1974-abc-2f-wc-kalusteet-work-test-20261024-1rrtktnm.glb',
  expectedSize: 212272,
  expectedSha256: 'affd91a39f8ca33d5b4f2e894091cc571cd1dc85bf3527037bd289a4e33c019a',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 16wxe_g2AxcbxAb6clqWCySR2QuVTmllM
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_MERIKA_1790RS_ELEGANCE_110_TUOTEMALLI_WORK_TEST_20261024_16WXEG2A_CANDIDATE = {
  id: 'auto-merika-1790rs-elegance-110-tuotemalli-work-test-20261024-16wxeg2a',
  label: 'Auto: Merika 1790RS ELEGANCE 110 TUOTEMALLI WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-merika-1790rs-elegance-110-tuotemalli-work-test-20261024-16wxeg2a.glb`,
  objectKey: 'work-test/auto-merika-1790rs-elegance-110-tuotemalli-work-test-20261024-16wxeg2a.glb',
  expectedSize: 291908,
  expectedSha256: '51bd6af9485b3ac7f07559ec84d9c9759c6b074c4c8177bdb7d159520081c450',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1MNOzYtQdTfeB7kTH_X5KTEJggRqSwp6g
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_BOSCH_WNG254ABSN_PRODUCT_WORK_TEST_20261024_1MNOZYTQ_CANDIDATE = {
  id: 'auto-ylisrinne-bosch-wng254absn-product-work-test-20261024-1mnozytq',
  label: 'Auto: Ylisrinne Bosch WNG254ABSN PRODUCT WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-bosch-wng254absn-product-work-test-20261024-1mnozytq.glb`,
  objectKey: 'work-test/auto-ylisrinne-bosch-wng254absn-product-work-test-20261024-1mnozytq.glb',
  expectedSize: 124104,
  expectedSha256: '4dd29f13e9d1749fd4bea3504132b8d88873d9784b2a4dc100d8b5066cd96df0',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1nWfZLEwQil9fRETUj0S--REEZlUN7f_H
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_A_C_1974_2F_3_BALCONY_DOOR_LEAVES_3D_WORK_TEST_20261024_1NWFZLEW_CANDIDATE = {
  id: 'auto-ylisrinne-a-c-1974-2f-3-balcony-door-leaves-3d-work-test-20261024-1nwfzlew',
  label: 'Auto: Ylisrinne A C 1974 2F 3 BALCONY DOOR LEAVES 3D WORK TEST 20261024 (scene102) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-a-c-1974-2f-3-balcony-door-leaves-3d-work-test-20261024-1nwfzlew.glb`,
  objectKey: 'work-test/auto-ylisrinne-a-c-1974-2f-3-balcony-door-leaves-3d-work-test-20261024-1nwfzlew.glb',
  expectedSize: 2697516,
  expectedSha256: 'c283dda450be2797a46d27ee668d686d73cf36d76b77c3f1847ff56205209591',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 149xflbjdJMQ1hxyHReTsUVHGxM7F4kRE
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_BOSCH_WNG254ABSN_KUIVAAVA_PESUKONE_WORK_TEST_20261024_149XFLBJ_CANDIDATE = {
  id: 'auto-ylisrinne-d-bosch-wng254absn-kuivaava-pesukone-work-test-20261024-149xflbj',
  label: 'Auto: Ylisrinne D BOSCH WNG254ABSN KUIVAAVA PESUKONE WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-bosch-wng254absn-kuivaava-pesukone-work-test-20261024-149xflbj.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-bosch-wng254absn-kuivaava-pesukone-work-test-20261024-149xflbj.glb',
  expectedSize: 163188,
  expectedSha256: '87660e0a4c54dadfbcfb947e0efd6377cafcdeb5b703ce289100360b5f5a9fd3',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1s9XIkoEzogCgprscTM7TFFs_ANzrbgtG
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_KSO125_2014_TUOTEMALLI_WORK_TEST_20261024_1S9XIKOE_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-kso125-2014-tuotemalli-work-test-20261024-1s9xikoe',
  label: 'Auto: Ylisrinne D2015 KSO125 2014 TUOTEMALLI WORK TEST 20261024 (scene14) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-kso125-2014-tuotemalli-work-test-20261024-1s9xikoe.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-kso125-2014-tuotemalli-work-test-20261024-1s9xikoe.glb',
  expectedSize: 90208,
  expectedSha256: '487aa969dcee7db927e7e2a125de815606398367d492aed72a66a914dacd8b83',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1vV30dzuJT88vHod4v0DDAOHs8ul_dDF9
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_1974_ABC_1F_PK_PESUKONEVARAUKSET_WORK_TEST_20261024_1VV30DZU_CANDIDATE = {
  id: 'auto-ylisrinne-t12-1974-abc-1f-pk-pesukonevaraukset-work-test-20261024-1vv30dzu',
  label: 'Auto: Ylisrinne T12 1974 ABC 1F PK PESUKONEVARAUKSET WORK TEST 20261024 (scene102) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-1974-abc-1f-pk-pesukonevaraukset-work-test-20261024-1vv30dzu.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-1974-abc-1f-pk-pesukonevaraukset-work-test-20261024-1vv30dzu.glb',
  expectedSize: 2237668,
  expectedSha256: '6355e23ff828b571669044234df794e670a16824ac3c2418dbe9386273af4614',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1oPRA6lzo6dQ0ceVcSS_vJxR2jPZ2bPyg
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_FLAKTWOODS_KSO125_KKT125_TUOTEMALLI_WORK_TEST_20261024_1OPRA6LZ_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-flaktwoods-kso125-kkt125-tuotemalli-work-test-20261024-1opra6lz',
  label: 'Auto: Ylisrinne D2015 FLAKTWOODS KSO125 KKT125 TUOTEMALLI WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-flaktwoods-kso125-kkt125-tuotemalli-work-test-20261024-1opra6lz.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-flaktwoods-kso125-kkt125-tuotemalli-work-test-20261024-1opra6lz.glb',
  expectedSize: 212664,
  expectedSha256: '7e43d4f4d45da6a7eca7d2ddb9d53de19d8b94e93b75c30d1d01b4a60ee0b43d',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 13Ktfkc9XjgWcHyTLCt9Wa7zV6QsmrRBe
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_T12_1974_ABC_1F_2F_WC_KALUSTEET_WORK_TEST_20261024_13KTFKC9_CANDIDATE = {
  id: 'auto-ylisrinne-t12-1974-abc-1f-2f-wc-kalusteet-work-test-20261024-13ktfkc9',
  label: 'Auto: Ylisrinne T12 1974 ABC 1F 2F WC KALUSTEET WORK TEST 20261024 (scene8) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-t12-1974-abc-1f-2f-wc-kalusteet-work-test-20261024-13ktfkc9.glb`,
  objectKey: 'work-test/auto-ylisrinne-t12-1974-abc-1f-2f-wc-kalusteet-work-test-20261024-13ktfkc9.glb',
  expectedSize: 2138348,
  expectedSha256: '06396b5a0fdf1f385916c5d73046f74d9286cd5b2d0fd4b9f1b92c6cf6a86698',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 17yU9P05RsKZZZlZHhIc7-0aENZlxFoci
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_BOSCH_WNG254ABSN_2026_PRODUCT_WORK_TEST_20261024_17YU9P05_CANDIDATE = {
  id: 'auto-ylisrinne-d-bosch-wng254absn-2026-product-work-test-20261024-17yu9p05',
  label: 'Auto: Ylisrinne D BOSCH WNG254ABSN 2026 PRODUCT WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-bosch-wng254absn-2026-product-work-test-20261024-17yu9p05.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-bosch-wng254absn-2026-product-work-test-20261024-17yu9p05.glb',
  expectedSize: 170344,
  expectedSha256: '95e48a5e928802be1b49718bb9f9dc54672da8a7e0807b06a187d99472443135',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1RiUn1Ew6H8th5TyquzrSkXxpnPAHNldd
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_A_C_1974_ETELAPARVEKKEET_KAIDE_G2_WORK_TEST_20261024_1RIUN1EW_CANDIDATE = {
  id: 'auto-ylisrinne-a-c-1974-etelaparvekkeet-kaide-g2-work-test-20261024-1riun1ew',
  label: 'Auto: Ylisrinne A-C 1974 ETELAPARVEKKEET KAIDE G2 WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-a-c-1974-etelaparvekkeet-kaide-g2-work-test-20261024-1riun1ew.glb`,
  objectKey: 'work-test/auto-ylisrinne-a-c-1974-etelaparvekkeet-kaide-g2-work-test-20261024-1riun1ew.glb',
  expectedSize: 214336,
  expectedSha256: '37e4c9506d466600708f4dcc1f6ae7e9e4a0e3910cdf609dd5fd4b96acde96e9',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1R-2eSIndyHyZPcjncd9215y6YwDbnrb1
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1C_P1_VIISI_AVOPAIKKAA_1974_WORK_TEST_20261024_1R2ESIND_CANDIDATE = {
  id: 'auto-ylisrinne-g1c-p1-viisi-avopaikkaa-1974-work-test-20261024-1r2esind',
  label: 'Auto: Ylisrinne G1c P1 VIISI AVOPAIKKAA 1974 WORK TEST 20261024 (scene1) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1c-p1-viisi-avopaikkaa-1974-work-test-20261024-1r2esind.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1c-p1-viisi-avopaikkaa-1974-work-test-20261024-1r2esind.glb',
  expectedSize: 220928,
  expectedSha256: '3bfcda7e6d9946ba1edb8d2110941b8287f7ccc03fa7957b6444167a6f5c1c85',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1pHQwtHO6XqXsbOkQfuZMOaVSmvKyYTPh
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_ULKO_ORAS_431515_VP1_PRODUCT_WORK_TEST_20261024_1PHQWTHO_CANDIDATE = {
  id: 'auto-ylisrinne-d-ulko-oras-431515-vp1-product-work-test-20261024-1phqwtho',
  label: 'Auto: Ylisrinne D ULKO ORAS 431515 VP1 PRODUCT WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-ulko-oras-431515-vp1-product-work-test-20261024-1phqwtho.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-ulko-oras-431515-vp1-product-work-test-20261024-1phqwtho.glb',
  expectedSize: 92036,
  expectedSha256: 'f500658e085fc58e15a783e00b416f3ff353cd464ddb3ccc213d38e8ba057597',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1hLtFo5nudcbRioUmpNRv3mSeUA23hqBL
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_P143A_RSTIT_PATOLEVYN_REUNALISTAT_PAATYIHIN_SUUNNITELMA_WORK_TEST_20261024_1HLTFO5N_CANDIDATE = {
  id: 'auto-ylisrinne-p143a-rstit-patolevyn-reunalistat-paatyihin-suunnitelma-work-test-20261024-1hltfo5n',
  label: 'Auto: Ylisrinne P143A RSTIT PATOLEVYN REUNALISTAT PAATYIHIN SUUNNITELMA WORK TEST 20261024 (scene31) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-p143a-rstit-patolevyn-reunalistat-paatyihin-suunnitelma-work-test-20261024-1hltfo5n.glb`,
  objectKey: 'work-test/auto-ylisrinne-p143a-rstit-patolevyn-reunalistat-paatyihin-suunnitelma-work-test-20261024-1hltfo5n.glb',
  expectedSize: 541928,
  expectedSha256: 'd3d804d1b769c646d4a1069bf4acb32f61fd4d873973c292528e2e830cf7bdb2',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1hE4rT9l7g7-rU-JWkUfjEjvjAUNBfXFS
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_P1_1974_5_AVOPAIKKAA_JA_P6_4_KATETTUA_WORK_TEST_20261024_1HE4RT9L_CANDIDATE = {
  id: 'auto-ylisrinne-p1-1974-5-avopaikkaa-ja-p6-4-katettua-work-test-20261024-1he4rt9l',
  label: 'Auto: Ylisrinne P1 1974 5 AVOPAIKKAA JA P6 4 KATETTUA WORK TEST 20261024 (scene1) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-p1-1974-5-avopaikkaa-ja-p6-4-katettua-work-test-20261024-1he4rt9l.glb`,
  objectKey: 'work-test/auto-ylisrinne-p1-1974-5-avopaikkaa-ja-p6-4-katettua-work-test-20261024-1he4rt9l.glb',
  expectedSize: 198868,
  expectedSha256: '6b00287447d0b40f96f0dc5136134d41e8618df3c3d2e46afa568aad4f4a63ec',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1FqroHPqEomEkiUPLtr1VAdvloPrZrrV6
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_ARK4_1985_KATUAITA_PORTTI_WORK_TEST_20261024_1FQROHPQ_CANDIDATE = {
  id: 'auto-ylisrinne-ark4-1985-katuaita-portti-work-test-20261024-1fqrohpq',
  label: 'Auto: Ylisrinne ARK4 1985 KATUAITA PORTTI WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-ark4-1985-katuaita-portti-work-test-20261024-1fqrohpq.glb`,
  objectKey: 'work-test/auto-ylisrinne-ark4-1985-katuaita-portti-work-test-20261024-1fqrohpq.glb',
  expectedSize: 147148,
  expectedSha256: 'e7455991ea490971869359b61fe5b5229c973202d92ff71eaa63c0d744fceca7',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1EUmHyMUm7DOG0bU9Awe5V9XaZ_mjPVAg
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1C_P1_1974_5_AVOPAIKKAA_RASTER_WORK_TEST_20261024_1EUMHYMU_CANDIDATE = {
  id: 'auto-ylisrinne-g1c-p1-1974-5-avopaikkaa-raster-work-test-20261024-1eumhymu',
  label: 'Auto: Ylisrinne G1c P1 1974 5 AVOPAIKKAA RASTER WORK TEST 20261024 (scene1) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1c-p1-1974-5-avopaikkaa-raster-work-test-20261024-1eumhymu.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1c-p1-1974-5-avopaikkaa-raster-work-test-20261024-1eumhymu.glb',
  expectedSize: 204596,
  expectedSha256: '424bac284eb7ed915ecb7c5ee5000037a4900fb68d2b6f5e5370c3983c07ec5d',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1JLb7Fn9oUFBIsS1eaiyxdKnig8VTIKu6
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_P1_1974_5_AVOPAIKKAA_P6_HISTORICAL_PARKING_WORK_TEST_20261024_1JLB7FN9_CANDIDATE = {
  id: 'auto-ylisrinne-p1-1974-5-avopaikkaa-p6-historical-parking-work-test-20261024-1jlb7fn9',
  label: 'Auto: Ylisrinne P1 1974 5 AVOPAIKKAA P6 HISTORICAL PARKING WORK TEST 20261024 (scene2) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-p1-1974-5-avopaikkaa-p6-historical-parking-work-test-20261024-1jlb7fn9.glb`,
  objectKey: 'work-test/auto-ylisrinne-p1-1974-5-avopaikkaa-p6-historical-parking-work-test-20261024-1jlb7fn9.glb',
  expectedSize: 348656,
  expectedSha256: '7793915f5109ee8d2606a7fc54cb87f8babb6139a7f60c18aa103c5dfc0f18e3',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1ZPD94P_3yOElUtWbY2LH-Gp9bMd-kNnq
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_P1_1974_PIHAN_HIEKKALAATIKKO_WORK_TEST_20261024_1ZPD94P3_CANDIDATE = {
  id: 'auto-ylisrinne-p1-1974-pihan-hiekkalaatikko-work-test-20261024-1zpd94p3',
  label: 'Auto: Ylisrinne P1 1974 PIHAN HIEKKALAATIKKO WORK TEST 20261024 (scene104) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-p1-1974-pihan-hiekkalaatikko-work-test-20261024-1zpd94p3.glb`,
  objectKey: 'work-test/auto-ylisrinne-p1-1974-pihan-hiekkalaatikko-work-test-20261024-1zpd94p3.glb',
  expectedSize: 1956148,
  expectedSha256: '983390d6b56f6e36c0ff838a27def9a89bea1ffa767dd6e202b300c13f5ad8e0',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1mBGThoWV-HcNr3bumbQLdziw5G6FMUFJ
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_P1_1974_PIHAPUUT_KOIVU_KUUSI_MANTY_WORK_TEST_20261024_1MBGTHOW_CANDIDATE = {
  id: 'auto-ylisrinne-p1-1974-pihapuut-koivu-kuusi-manty-work-test-20261024-1mbgthow',
  label: 'Auto: Ylisrinne P1 1974 PIHAPUUT KOIVU KUUSI MANTY WORK TEST 20261024 (scene1) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-p1-1974-pihapuut-koivu-kuusi-manty-work-test-20261024-1mbgthow.glb`,
  objectKey: 'work-test/auto-ylisrinne-p1-1974-pihapuut-koivu-kuusi-manty-work-test-20261024-1mbgthow.glb',
  expectedSize: 279696,
  expectedSha256: '55a28200f382618bdb7a60b6d8d8e29946a5ae96b31096568939e5182cc91f3d',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1h3z9QOPwWMLEQX6tYS9yxRVHXtZCYVBA
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_ARK4_1985_KATUAIDAN_2M_RAKENNEDETALJI_WORK_TEST_20261024_1H3Z9QOP_CANDIDATE = {
  id: 'auto-ylisrinne-ark4-1985-katuaidan-2m-rakennedetalji-work-test-20261024-1h3z9qop',
  label: 'Auto: Ylisrinne ARK4 1985 KATUAIDAN 2M RAKENNEDETALJI WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-ark4-1985-katuaidan-2m-rakennedetalji-work-test-20261024-1h3z9qop.glb`,
  objectKey: 'work-test/auto-ylisrinne-ark4-1985-katuaidan-2m-rakennedetalji-work-test-20261024-1h3z9qop.glb',
  expectedSize: 25996,
  expectedSha256: 'a4b806ed6a279d030fb348b19234cb1f61447ede3ecce1b5671aef9345072990',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 18Cb0L31jCT9fGIbZvN5Qjo9QfDEskGlE
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1C_P6_AC_PARVEKKEET_YHDISTELMA_WORK_TEST_20261024_18CB0L31_CANDIDATE = {
  id: 'auto-ylisrinne-g1c-p6-ac-parvekkeet-yhdistelma-work-test-20261024-18cb0l31',
  label: 'Auto: Ylisrinne G1c P6 AC PARVEKKEET YHDISTELMA WORK TEST 20261024 (scene1) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1c-p6-ac-parvekkeet-yhdistelma-work-test-20261024-18cb0l31.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1c-p6-ac-parvekkeet-yhdistelma-work-test-20261024-18cb0l31.glb',
  expectedSize: 397492,
  expectedSha256: 'a5e5bc3232f1cf6577797fff68f5be45e86ea716422edb0b213c91a2c0a4f7e5',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1Z_Wt5l8Af9WZ6SBdVb_nVFYHrLOsGyTM
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_2025_POSTILAATIKOT_AITAELEMENTTI_WORK_TEST_20261024_1ZWT5L8A_CANDIDATE = {
  id: 'auto-ylisrinne-2025-postilaatikot-aitaelementti-work-test-20261024-1zwt5l8a',
  label: 'Auto: Ylisrinne 2025 POSTILAATIKOT AITAELEMENTTI WORK TEST 20261024 (scene3) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-2025-postilaatikot-aitaelementti-work-test-20261024-1zwt5l8a.glb`,
  objectKey: 'work-test/auto-ylisrinne-2025-postilaatikot-aitaelementti-work-test-20261024-1zwt5l8a.glb',
  expectedSize: 75264,
  expectedSha256: '96b941ac6cd5f1adcac39447686b8d5aa6b83db8f5a05cd724bd63fe74988710',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1dYgVk6l6SDbdoISX2unFuWdTyCBJzJ2Z
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_ARK4_1985_KATUAITA_META_R2_WORK_TEST_20261024_1DYGVK6L_CANDIDATE = {
  id: 'auto-ylisrinne-ark4-1985-katuaita-meta-r2-work-test-20261024-1dygvk6l',
  label: 'Auto: Ylisrinne ARK4 1985 KATUAITA META R2 WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-ark4-1985-katuaita-meta-r2-work-test-20261024-1dygvk6l.glb`,
  objectKey: 'work-test/auto-ylisrinne-ark4-1985-katuaita-meta-r2-work-test-20261024-1dygvk6l.glb',
  expectedSize: 29104,
  expectedSha256: '079b5238e8f0b3cf63f7e441ef23d0ef304f0ea9b4f409ae39f3fffe72c8cd2f',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1xWMUDLTEdzGZ5-p6P9do98nCmRTyoZpl
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_ULKOMALLI_PARVEKKEET_PIHAPUUT_LEIKKIALUE_WORK_TEST_20261024_1XWMUDLT_CANDIDATE = {
  id: 'auto-ylisrinne-ulkomalli-parvekkeet-pihapuut-leikkialue-work-test-20261024-1xwmudlt',
  label: 'Auto: Ylisrinne ULKOMALLI PARVEKKEET PIHAPUUT LEIKKIALUE WORK TEST 20261024 (scene3) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-ulkomalli-parvekkeet-pihapuut-leikkialue-work-test-20261024-1xwmudlt.glb`,
  objectKey: 'work-test/auto-ylisrinne-ulkomalli-parvekkeet-pihapuut-leikkialue-work-test-20261024-1xwmudlt.glb',
  expectedSize: 543808,
  expectedSha256: '8255de56eef724027a6cf6071d9db8c8595ff966635f4109c7d297f907d12cda',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1C_nW3OdEkuVCTWLmSHm3LKRznGp4V9ze
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_P1_1974_POLYTYS_MATTOTELINE_R2_REBASED_WORK_TEST_20261024_1CNW3ODE_CANDIDATE = {
  id: 'auto-ylisrinne-p1-1974-polytys-mattoteline-r2-rebased-work-test-20261024-1cnw3ode',
  label: 'Auto: Ylisrinne P1 1974 POLYTYS MATTOTELINE R2 REBASED WORK TEST 20261024 (scene4) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-p1-1974-polytys-mattoteline-r2-rebased-work-test-20261024-1cnw3ode.glb`,
  objectKey: 'work-test/auto-ylisrinne-p1-1974-polytys-mattoteline-r2-rebased-work-test-20261024-1cnw3ode.glb',
  expectedSize: 574080,
  expectedSha256: '927a7536116f50bcfeedfcb76f710d34428c8bc014a7608e83a9aab0dbbbed01',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1yGAWyecD0Gl0b11P7K3twmREWN6AXVc3
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_P1_P6_1974_PIHA_YHDISTELMA_AKSELIKORJATTU_WORK_TEST_20261024_1YGAWYEC_CANDIDATE = {
  id: 'auto-ylisrinne-p1-p6-1974-piha-yhdistelma-akselikorjattu-work-test-20261024-1ygawyec',
  label: 'Auto: Ylisrinne P1 P6 1974 PIHA YHDISTELMA AKSELIKORJATTU WORK TEST 20261024 (scene5) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-p1-p6-1974-piha-yhdistelma-akselikorjattu-work-test-20261024-1ygawyec.glb`,
  objectKey: 'work-test/auto-ylisrinne-p1-p6-1974-piha-yhdistelma-akselikorjattu-work-test-20261024-1ygawyec.glb',
  expectedSize: 497920,
  expectedSha256: '69111381ca52df807f01762e08b9e482953250b540d312e181ab1a25923e2d78',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1v75dVGusOvG8R22cYMY7CfsKYo3SpKLO
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2F_R20_TUOTEMITAT_LAHDE_QA_META_WORK_TEST_20261024_1V75DVGU_CANDIDATE = {
  id: 'auto-ylisrinne-d2f-r20-tuotemitat-lahde-qa-meta-work-test-20261024-1v75dvgu',
  label: 'Auto: Ylisrinne D2F R20 TUOTEMITAT LAHDE QA META WORK TEST 20261024 (scene97) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2f-r20-tuotemitat-lahde-qa-meta-work-test-20261024-1v75dvgu.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2f-r20-tuotemitat-lahde-qa-meta-work-test-20261024-1v75dvgu.glb',
  expectedSize: 1936096,
  expectedSha256: 'e27708f2e73d6a4612c0cb79a3c6b3098769fb1c910f220d7359ed0ee3cc1cf2',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1ZYskZQkdEC5FLYDrlH3WMX3rTig1cS30
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_P1_P6_1974_PIHA_YHDISTELMA_POLYTYS_WORK_TEST_20261024_1ZYSKZQK_CANDIDATE = {
  id: 'auto-ylisrinne-p1-p6-1974-piha-yhdistelma-polytys-work-test-20261024-1zyskzqk',
  label: 'Auto: Ylisrinne P1 P6 1974 PIHA YHDISTELMA POLYTYS WORK TEST 20261024 (scene6) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-p1-p6-1974-piha-yhdistelma-polytys-work-test-20261024-1zyskzqk.glb`,
  objectKey: 'work-test/auto-ylisrinne-p1-p6-1974-piha-yhdistelma-polytys-work-test-20261024-1zyskzqk.glb',
  expectedSize: 531484,
  expectedSha256: '8dd3451d9309c3734d7e0b8e06d6b78cafa50415d6d9437a6e8d251f20e38655',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1QCZrgvDmsx4EJjPHk2MORvZkeoadA46q
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_IV_P02_XY_SUUNNITELMAVIITE_WORK_TEST_20261024_1QCZRGVD_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-iv-p02-xy-suunnitelmaviite-work-test-20261024-1qczrgvd',
  label: 'Auto: Ylisrinne D2015 IV P02 XY SUUNNITELMAVIITE WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-iv-p02-xy-suunnitelmaviite-work-test-20261024-1qczrgvd.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-iv-p02-xy-suunnitelmaviite-work-test-20261024-1qczrgvd.glb',
  expectedSize: 34136,
  expectedSha256: 'd118966b8a1fc3de66dd0192e72ff1a2440441532223a4e3ff28f5480329e0e4',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 18R1scpzaCcwHO8u0a6jpxbDm6geKs2r0
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_P2_1974_ABCD_ETELASISAANKAYNTIEN_TASANTEET_YHD_POLYTYS_WORK_TEST_20261024_18R1SCPZ_CANDIDATE = {
  id: 'auto-ylisrinne-p2-1974-abcd-etelasisaankayntien-tasanteet-yhd-polytys-work-test-20261024-18r1scpz',
  label: 'Auto: Ylisrinne P2 1974 ABCD ETELASISAANKAYNTIEN TASANTEET YHD POLYTYS WORK TEST 20261024 (scene7) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-p2-1974-abcd-etelasisaankayntien-tasanteet-yhd-polytys-work-test-20261024-18r1scpz.glb`,
  objectKey: 'work-test/auto-ylisrinne-p2-1974-abcd-etelasisaankayntien-tasanteet-yhd-polytys-work-test-20261024-18r1scpz.glb',
  expectedSize: 564736,
  expectedSha256: 'caacee649ca80af854b5f8dde7b93ea633c92b5911841d1f6b6b8c29aedc17da',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1w2uMFuhIaPANz6UXtEU694wMuOAkk_E4
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2F_KEITTIO_R21_PESAKUPIT_VISUAL_WORK_ASSUMPTION_20261024_1W2UMFUH_CANDIDATE = {
  id: 'auto-ylisrinne-d2f-keittio-r21-pesakupit-visual-work-assumption-20261024-1w2umfuh',
  label: 'Auto: Ylisrinne D2F KEITTIO R21 PESAKUPIT VISUAL WORK ASSUMPTION 20261024 (scene98) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2f-keittio-r21-pesakupit-visual-work-assumption-20261024-1w2umfuh.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2f-keittio-r21-pesakupit-visual-work-assumption-20261024-1w2umfuh.glb',
  expectedSize: 1876020,
  expectedSha256: '708ef95d289513b51188f1ea38e7b79bd5065a42761f4407d73ccb21e17dc3bf',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 11jTOivC2G-9z3rUq6-IgYNeqQ8p7CpaW
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1_PIHA_PARVEKKEET_P6_PARKKI_POLYTYS_YHD_WORK_TEST_20261024_11JTOIVC_CANDIDATE = {
  id: 'auto-ylisrinne-g1-piha-parvekkeet-p6-parkki-polytys-yhd-work-test-20261024-11jtoivc',
  label: 'Auto: Ylisrinne G1 PIHA PARVEKKEET P6 PARKKI POLYTYS YHD WORK TEST 20261024 (scene4) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1-piha-parvekkeet-p6-parkki-polytys-yhd-work-test-20261024-11jtoivc.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1-piha-parvekkeet-p6-parkki-polytys-yhd-work-test-20261024-11jtoivc.glb',
  expectedSize: 741912,
  expectedSha256: 'ea1ab6de29dcf312191b69bde95922a0c89fd69c9c3e975ff3992a1d39b24607',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1irUCixuTYjXwyzwvZlXUXQqufVlPR-cD
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_A_C_1974_ETELAPARVEKKEET_MODUULI_G2_ALT_WORK_TEST_20261024_1IRUCIXU_CANDIDATE = {
  id: 'auto-ylisrinne-a-c-1974-etelaparvekkeet-moduuli-g2-alt-work-test-20261024-1irucixu',
  label: 'Auto: Ylisrinne A-C 1974 ETELAPARVEKKEET MODUULI G2 ALT WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-a-c-1974-etelaparvekkeet-moduuli-g2-alt-work-test-20261024-1irucixu.glb`,
  objectKey: 'work-test/auto-ylisrinne-a-c-1974-etelaparvekkeet-moduuli-g2-alt-work-test-20261024-1irucixu.glb',
  expectedSize: 395964,
  expectedSha256: 'ad732ca0678c1178b5a4aed3ecac5d9553911667ac4f9138a20ca47daedf0de9',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1XLvnA5PCX_SFVfaboFw4B7sOlCftIhtU
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_P1_1974_ITAPAADYN_PISTEPIHA_L_KULKUALUE_WORK_TEST_20261024_1XLVNA5P_CANDIDATE = {
  id: 'auto-ylisrinne-p1-1974-itapaadyn-pistepiha-l-kulkualue-work-test-20261024-1xlvna5p',
  label: 'Auto: Ylisrinne P1 1974 ITAPAADYN PISTEPIHA L KULKUALUE WORK TEST 20261024 (scene9) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-p1-1974-itapaadyn-pistepiha-l-kulkualue-work-test-20261024-1xlvna5p.glb`,
  objectKey: 'work-test/auto-ylisrinne-p1-1974-itapaadyn-pistepiha-l-kulkualue-work-test-20261024-1xlvna5p.glb',
  expectedSize: 600860,
  expectedSha256: '77d20d1a28b582958a40106e77963ab3560873392b2527131ffe5e7f8b3e07f1',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1d1SB6GgDzRBMCczOFz3y897bv7irPBfX
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1_PIHA_PARVEKKEET_PARKKI_P2_TASANTEET_WORK_TEST_20261024_1D1SB6GG_CANDIDATE = {
  id: 'auto-ylisrinne-g1-piha-parvekkeet-parkki-p2-tasanteet-work-test-20261024-1d1sb6gg',
  label: 'Auto: Ylisrinne G1 PIHA PARVEKKEET PARKKI P2 TASANTEET WORK TEST 20261024 (scene5) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1-piha-parvekkeet-parkki-p2-tasanteet-work-test-20261024-1d1sb6gg.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1-piha-parvekkeet-parkki-p2-tasanteet-work-test-20261024-1d1sb6gg.glb',
  expectedSize: 780924,
  expectedSha256: '28da6803175b96ee15980d8e764adba04450e4b1b52e730f5afeec3061d074fc',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1ENSB495nf5181CYPrMSIYWSA7El1P0cm
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_P2_1974_ABCD_TASANTEET_METADATA_PARITEETTI_WORK_TEST_20261024_1ENSB495_CANDIDATE = {
  id: 'auto-ylisrinne-p2-1974-abcd-tasanteet-metadata-pariteetti-work-test-20261024-1ensb495',
  label: 'Auto: Ylisrinne P2 1974 ABCD TASANTEET METADATA PARITEETTI WORK TEST 20261024 (scene9) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-p2-1974-abcd-tasanteet-metadata-pariteetti-work-test-20261024-1ensb495.glb`,
  objectKey: 'work-test/auto-ylisrinne-p2-1974-abcd-tasanteet-metadata-pariteetti-work-test-20261024-1ensb495.glb',
  expectedSize: 573020,
  expectedSha256: '2204f45d9664d472e111e7373c3b80f624dec2709009e556b66c22681630f10b',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1y36LmCNtTrQH8c3XzcAiiPe1tJ464rIX
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1_PIHA_P2_ITAPAADYN_L_PIHA_WORK_TEST_20261024_1Y36LMCN_CANDIDATE = {
  id: 'auto-ylisrinne-g1-piha-p2-itapaadyn-l-piha-work-test-20261024-1y36lmcn',
  label: 'Auto: Ylisrinne G1 PIHA P2 ITAPAADYN L PIHA WORK TEST 20261024 (scene6) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1-piha-p2-itapaadyn-l-piha-work-test-20261024-1y36lmcn.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1-piha-p2-itapaadyn-l-piha-work-test-20261024-1y36lmcn.glb',
  expectedSize: 819904,
  expectedSha256: '7f2fffc36908eb5ade4263976bb812c565d7f6d2058de97533399564d0b3cb6b',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1lgKNwGlXyK3tdmx-Ul_zBSNPnL1hSyrc
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_KATUPUOLI_2026_POSTILAATIKOT_AITA_PUUSTO_WORK_TEST_20261024_1LGKNWGL_CANDIDATE = {
  id: 'auto-ylisrinne-katupuoli-2026-postilaatikot-aita-puusto-work-test-20261024-1lgknwgl',
  label: 'Auto: Ylisrinne KATUPUOLI 2026 POSTILAATIKOT AITA PUUSTO WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-katupuoli-2026-postilaatikot-aita-puusto-work-test-20261024-1lgknwgl.glb`,
  objectKey: 'work-test/auto-ylisrinne-katupuoli-2026-postilaatikot-aita-puusto-work-test-20261024-1lgknwgl.glb',
  expectedSize: 171680,
  expectedSha256: '4b4fcda9a5d469a4c18f2a4c0fc4c87e6deded109f32e3c00eecdb95c040060f',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1cbf7M1h9x_mju8TSv8JM31oPk7-9q32l
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_ARK2_1985_ETELALAPPEEN_KATTOIKKUNA_AUKKOMERKINNAT_WORK_TEST_20261024_1CBF7M1H_CANDIDATE = {
  id: 'auto-ylisrinne-ark2-1985-etelalappeen-kattoikkuna-aukkomerkinnat-work-test-20261024-1cbf7m1h',
  label: 'Auto: Ylisrinne ARK2 1985 ETELALAPPEEN KATTOIKKUNA AUKKOMERKINNAT WORK TEST 20261024 (scene4) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-ark2-1985-etelalappeen-kattoikkuna-aukkomerkinnat-work-test-20261024-1cbf7m1h.glb`,
  objectKey: 'work-test/auto-ylisrinne-ark2-1985-etelalappeen-kattoikkuna-aukkomerkinnat-work-test-20261024-1cbf7m1h.glb',
  expectedSize: 561560,
  expectedSha256: 'ddea3e9e9e8ff95259deaca86ace05f4d4597a195377952f406fb0e5deb1e1ab',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1KwNaGAl4g2Kz4MPCBYgmETODZQmkqePL
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_KATUPUOLI_2026_POSTILAATIKOT_AITA_PUUSTO_R2_PHOTO_QA_WORK_TEST_20261024_1KWNAGAL_CANDIDATE = {
  id: 'auto-ylisrinne-katupuoli-2026-postilaatikot-aita-puusto-r2-photo-qa-work-test-20261024-1kwnagal',
  label: 'Auto: Ylisrinne KATUPUOLI 2026 POSTILAATIKOT AITA PUUSTO R2 PHOTO QA WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-katupuoli-2026-postilaatikot-aita-puusto-r2-photo-qa-work-test-20261024-1kwnagal.glb`,
  objectKey: 'work-test/auto-ylisrinne-katupuoli-2026-postilaatikot-aita-puusto-r2-photo-qa-work-test-20261024-1kwnagal.glb',
  expectedSize: 198272,
  expectedSha256: '9b65ff35052da4ffed0422c5f0ca06f949f8246e0eb3702aae01905f210eff7b',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1Ud72u3umHm5_5EkAJ1rJZ4sRAm2XuEjM
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1_PIHA_D_PARVEKELASIT_8KPL_KENTTAMITTA_WORK_TEST_20261024_1UD72U3U_CANDIDATE = {
  id: 'auto-ylisrinne-g1-piha-d-parvekelasit-8kpl-kenttamitta-work-test-20261024-1ud72u3u',
  label: 'Auto: Ylisrinne G1 PIHA D PARVEKELASIT 8KPL KENTTAMITTA WORK TEST 20261024 (scene7) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1-piha-d-parvekelasit-8kpl-kenttamitta-work-test-20261024-1ud72u3u.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1-piha-d-parvekelasit-8kpl-kenttamitta-work-test-20261024-1ud72u3u.glb',
  expectedSize: 825348,
  expectedSha256: '71258687cdc1b968b776ab04984d1e5098dfa94b21d7f077e4156dd2968f3141',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1K6fvLL7flW5mVe95ibAvqR-8KrW_MZnF
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_P6_2022_AUTOKATOKSEN_RANNIT_2_LINJAA_WORK_TEST_20261024_1K6FVLL7_CANDIDATE = {
  id: 'auto-ylisrinne-p6-2022-autokatoksen-rannit-2-linjaa-work-test-20261024-1k6fvll7',
  label: 'Auto: Ylisrinne P6 2022 AUTOKATOKSEN RANNIT 2 LINJAA WORK TEST 20261024 (scene7) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-p6-2022-autokatoksen-rannit-2-linjaa-work-test-20261024-1k6fvll7.glb`,
  objectKey: 'work-test/auto-ylisrinne-p6-2022-autokatoksen-rannit-2-linjaa-work-test-20261024-1k6fvll7.glb',
  expectedSize: 843684,
  expectedSha256: 'd2c3d37aaa98e6183c3bc5f8d821184473f1b716a2e5e8dfffabcceeb566d8e0',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1Ne62_ZvGScfZcuLhTKnqN56o6pjQG2N4
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_P1_1974_POLYTYS_YKSI_KEHIKKO_VAALEANVIHREA_R3_WORK_TEST_20261024_1NE62ZVG_CANDIDATE = {
  id: 'auto-ylisrinne-p1-1974-polytys-yksi-kehikko-vaaleanvihrea-r3-work-test-20261024-1ne62zvg',
  label: 'Auto: Ylisrinne P1 1974 POLYTYS YKSI KEHIKKO VAALEANVIHREA R3 WORK TEST 20261024 (scene6) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-p1-1974-polytys-yksi-kehikko-vaaleanvihrea-r3-work-test-20261024-1ne62zvg.glb`,
  objectKey: 'work-test/auto-ylisrinne-p1-1974-polytys-yksi-kehikko-vaaleanvihrea-r3-work-test-20261024-1ne62zvg.glb',
  expectedSize: 616188,
  expectedSha256: 'fa020e62e70351c5c6f41ced84743449959ec502c13049ca3267fe5f6fbce03f',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1c0u3E5OdhokDf2jsrt9lkN4b_b55QYHE
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1_PIHA_D_PARVEKE_ALAKAIDE_5JAKSOA_KUVA_WORK_TEST_20261024_1C0U3E5O_CANDIDATE = {
  id: 'auto-ylisrinne-g1-piha-d-parveke-alakaide-5jaksoa-kuva-work-test-20261024-1c0u3e5o',
  label: 'Auto: Ylisrinne G1 PIHA D PARVEKE ALAKAIDE 5JAKSOA KUVA WORK TEST 20261024 (scene8) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1-piha-d-parveke-alakaide-5jaksoa-kuva-work-test-20261024-1c0u3e5o.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1-piha-d-parveke-alakaide-5jaksoa-kuva-work-test-20261024-1c0u3e5o.glb',
  expectedSize: 854512,
  expectedSha256: 'f07c3a38907c0514dd2260620f241e0a1f7e43bcdef25c3a98a43958850bae64',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1l4IFvw6-0-pstIdakM_t7esCLUmFqAJx
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1_PIHA_P6_RANNIT_POLYTYS_R3_YKSI_VIHREA_20261024_1L4IFVW6_CANDIDATE = {
  id: 'auto-ylisrinne-g1-piha-p6-rannit-polytys-r3-yksi-vihrea-20261024-1l4ifvw6',
  label: 'Auto: Ylisrinne G1 PIHA P6 RANNIT POLYTYS R3 YKSI VIHREA 20261024 (scene9) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1-piha-p6-rannit-polytys-r3-yksi-vihrea-20261024-1l4ifvw6.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1-piha-p6-rannit-polytys-r3-yksi-vihrea-20261024-1l4ifvw6.glb',
  expectedSize: 884932,
  expectedSha256: '29443a42d395a0b720405b8c31f886b43e8e79e35efa3c768d525a642886977d',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1IJX0ep1Lv9VwCjgrHjn1XtjLXeJnyZ_P
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1_PIHA_D_PARVEKE_KATON_ALAPINTA_LAUDOITUS_TYOOLETUS_WORK_TEST_20261024_1IJX0EP1_CANDIDATE = {
  id: 'auto-ylisrinne-g1-piha-d-parveke-katon-alapinta-laudoitus-tyooletus-work-test-20261024-1ijx0ep1',
  label: 'Auto: Ylisrinne G1 PIHA D PARVEKE KATON ALAPINTA LAUDOITUS TYOOLETUS WORK TEST 20261024 (scene9) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1-piha-d-parveke-katon-alapinta-laudoitus-tyooletus-work-test-20261024-1ijx0ep1.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1-piha-d-parveke-katon-alapinta-laudoitus-tyooletus-work-test-20261024-1ijx0ep1.glb',
  expectedSize: 874544,
  expectedSha256: '1e3adb50c5be52c455b11421efb93c2025cbe42907f552165dcd354d27cb970e',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1Qa6UwFfVHrsFy2YpCeWvgp0zwTNBB3-3
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1_PIHA_D_PARVEKELASIT_ALAKAIDE_R3_P6_RANNIT_WORK_TEST_20261024_1QA6UWFF_CANDIDATE = {
  id: 'auto-ylisrinne-g1-piha-d-parvekelasit-alakaide-r3-p6-rannit-work-test-20261024-1qa6uwff',
  label: 'Auto: Ylisrinne G1 PIHA D PARVEKELASIT ALAKAIDE R3 P6 RANNIT WORK TEST 20261024 (scene11) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1-piha-d-parvekelasit-alakaide-r3-p6-rannit-work-test-20261024-1qa6uwff.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1-piha-d-parvekelasit-alakaide-r3-p6-rannit-work-test-20261024-1qa6uwff.glb',
  expectedSize: 926740,
  expectedSha256: 'd1c34375c77b73ef8da46461e56a759c7de4ed905fc89fcb0fd02a84d3f306ac',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1LjFXXF_PUcUKEpFeBLhePZhDY1dhT8wf
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1_PIHA_R3_P6_D_PARVEKE_LASIT_KAIDE_KATON_ALAPINTA_WORK_TEST_20261024_1LJFXXFP_CANDIDATE = {
  id: 'auto-ylisrinne-g1-piha-r3-p6-d-parveke-lasit-kaide-katon-alapinta-work-test-20261024-1ljfxxfp',
  label: 'Auto: Ylisrinne G1 PIHA R3 P6 D PARVEKE LASIT KAIDE KATON ALAPINTA WORK TEST 20261024 (scene13) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1-piha-r3-p6-d-parveke-lasit-kaide-katon-alapinta-work-test-20261024-1ljfxxfp.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1-piha-r3-p6-d-parveke-lasit-kaide-katon-alapinta-work-test-20261024-1ljfxxfp.glb',
  expectedSize: 959516,
  expectedSha256: 'ad8fb72729acf72170232989c3e84da33be45c333beef300745861ded1c666f2',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1Iw10TAMJhznPsaVWpTAb1vxggoRvsSs2
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1_PIHA_R3_P6_D_PARVEKE_AC_MODUULI_ALT_WORK_TEST_20261024_1IW10TAM_CANDIDATE = {
  id: 'auto-ylisrinne-g1-piha-r3-p6-d-parveke-ac-moduuli-alt-work-test-20261024-1iw10tam',
  label: 'Auto: Ylisrinne G1 PIHA R3 P6 D PARVEKE AC MODUULI ALT WORK TEST 20261024 (scene15) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1-piha-r3-p6-d-parveke-ac-moduuli-alt-work-test-20261024-1iw10tam.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1-piha-r3-p6-d-parveke-ac-moduuli-alt-work-test-20261024-1iw10tam.glb',
  expectedSize: 1140496,
  expectedSha256: 'f4aae5f1d72c51dc6b91cf30b64d59e47ae1f43a3c7454c2ff4e57071d8757c4',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1GuDC5ZiK95r_YKD2xQPDAL9dz4hN8Q5H
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_ARK2_1985_AB_POHJOISLAPPEEN_KATTOLUUKKU_WORK_TEST_20261024_1GUDC5ZI_CANDIDATE = {
  id: 'auto-ylisrinne-ark2-1985-ab-pohjoislappeen-kattoluukku-work-test-20261024-1gudc5zi',
  label: 'Auto: Ylisrinne ARK2 1985 AB POHJOISLAPPEEN KATTOLUUKKU WORK TEST 20261024 (scene6) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-ark2-1985-ab-pohjoislappeen-kattoluukku-work-test-20261024-1gudc5zi.glb`,
  objectKey: 'work-test/auto-ylisrinne-ark2-1985-ab-pohjoislappeen-kattoluukku-work-test-20261024-1gudc5zi.glb',
  expectedSize: 573972,
  expectedSha256: 'ddf76753649c03bb094332c5cebdd45d6c2393e0b98e0d4b26464373642443f2',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1IUxnddynKM4uQ7bBBhD9uCIFqH0A8M5p
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1_PIHA_AC_D_KATUPUOLI2026_ERILLINEN_WORK_TEST_20261024_1IUXNDDY_CANDIDATE = {
  id: 'auto-ylisrinne-g1-piha-ac-d-katupuoli2026-erillinen-work-test-20261024-1iuxnddy',
  label: 'Auto: Ylisrinne G1 PIHA AC D KATUPUOLI2026 ERILLINEN WORK TEST 20261024 (scene17) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1-piha-ac-d-katupuoli2026-erillinen-work-test-20261024-1iuxnddy.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1-piha-ac-d-katupuoli2026-erillinen-work-test-20261024-1iuxnddy.glb',
  expectedSize: 199392,
  expectedSha256: '5070305cbb1c539a932a51ac5c31576a94c6e33cb46b4da82188c5c4ef09dd3b',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 118XjpSm_-BcEmNFtfL3jNuD8kuxxgMiz
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1_PIHA_AC_D_KATUPUOLI2026_TERASSI_V15_ERILLINEN_WORK_TEST_20261024_118XJPSM_CANDIDATE = {
  id: 'auto-ylisrinne-g1-piha-ac-d-katupuoli2026-terassi-v15-erillinen-work-test-20261024-118xjpsm',
  label: 'Auto: Ylisrinne G1 PIHA AC D KATUPUOLI2026 TERASSI V15 ERILLINEN WORK TEST 20261024 (scene18) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1-piha-ac-d-katupuoli2026-terassi-v15-erillinen-work-test-20261024-118xjpsm.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1-piha-ac-d-katupuoli2026-terassi-v15-erillinen-work-test-20261024-118xjpsm.glb',
  expectedSize: 367524,
  expectedSha256: '5e1af64c43e1adb08743f6ab325b4e6091d93548a5b25dab28540a37e450fdb4',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1TyTMPriD8vu40FXEg5y_acLKQCB2LTsO
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1_PIHA_AC_D_KATUPUOLI_TERASSI_D1F2015_SEINAT_WORK_TEST_20261024_1TYTMPRI_CANDIDATE = {
  id: 'auto-ylisrinne-g1-piha-ac-d-katupuoli-terassi-d1f2015-seinat-work-test-20261024-1tytmpri',
  label: 'Auto: Ylisrinne G1 PIHA AC D KATUPUOLI TERASSI D1F2015 SEINAT WORK TEST 20261024 (scene19) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1-piha-ac-d-katupuoli-terassi-d1f2015-seinat-work-test-20261024-1tytmpri.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1-piha-ac-d-katupuoli-terassi-d1f2015-seinat-work-test-20261024-1tytmpri.glb',
  expectedSize: 30980,
  expectedSha256: 'a82be09d575238530e5ca919218a10c4751667fed87a9ec578c4e945531989da',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1E_gAEEAd_ycleGsncMTubl0jMv7h1Vs0
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1_PIHA_AC_D_KATUPUOLI_TERASSI_D1F2015_SEINAT_KAAPIT_WORK_TEST_20261024_1EGAEEAD_CANDIDATE = {
  id: 'auto-ylisrinne-g1-piha-ac-d-katupuoli-terassi-d1f2015-seinat-kaapit-work-test-20261024-1egaeead',
  label: 'Auto: Ylisrinne G1 PIHA AC D KATUPUOLI TERASSI D1F2015 SEINAT KAAPIT WORK TEST 20261024 (scene20) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1-piha-ac-d-katupuoli-terassi-d1f2015-seinat-kaapit-work-test-20261024-1egaeead.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1-piha-ac-d-katupuoli-terassi-d1f2015-seinat-kaapit-work-test-20261024-1egaeead.glb',
  expectedSize: 53432,
  expectedSha256: '70f7b3134c7491fde96dd364aacb58d7be071269ba8a7d8863eeb98695baf673',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 18nCyPxvYbsMQ0m4hlh4PpzcEBYMqwlyx
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D1F_KAAPIT_OLETUSSCENE20_WORK_TEST_20261024_18NCYPXV_CANDIDATE = {
  id: 'auto-ylisrinne-d1f-kaapit-oletusscene20-work-test-20261024-18ncypxv',
  label: 'Auto: Ylisrinne D1F KAAPIT OLETUSSCENE20 WORK TEST 20261024 (scene20) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d1f-kaapit-oletusscene20-work-test-20261024-18ncypxv.glb`,
  objectKey: 'work-test/auto-ylisrinne-d1f-kaapit-oletusscene20-work-test-20261024-18ncypxv.glb',
  expectedSize: 53432,
  expectedSha256: '70f7b3134c7491fde96dd364aacb58d7be071269ba8a7d8863eeb98695baf673',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1-O8HIFJatIxIVIYegjBzF995k9IAqYCv
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D1F2015_SEINAT_KAAPIT_RINNAKKAIN_ERI_KOORDINAATIT_WORK_TEST_20261024_1O8HIFJA_CANDIDATE = {
  id: 'auto-ylisrinne-d1f2015-seinat-kaapit-rinnakkain-eri-koordinaatit-work-test-20261024-1o8hifja',
  label: 'Auto: Ylisrinne D1F2015 SEINAT KAAPIT RINNAKKAIN ERI KOORDINAATIT WORK TEST 20261024 (scene21) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d1f2015-seinat-kaapit-rinnakkain-eri-koordinaatit-work-test-20261024-1o8hifja.glb`,
  objectKey: 'work-test/auto-ylisrinne-d1f2015-seinat-kaapit-rinnakkain-eri-koordinaatit-work-test-20261024-1o8hifja.glb',
  expectedSize: 92236,
  expectedSha256: '1fe007af005f12a7ba9fc2688660705903160db9402eaddcaab25c2cbb9a6f54',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 17rSybJl2btbzr8ql8nOaF0vR-AXAm8Xl
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_A_C_1974_ETELAPARVEKKEET_MODUULI_META_R2_WORK_TEST_20261024_17RSYBJL_CANDIDATE = {
  id: 'auto-ylisrinne-a-c-1974-etelaparvekkeet-moduuli-meta-r2-work-test-20261024-17rsybjl',
  label: 'Auto: Ylisrinne A-C 1974 ETELAPARVEKKEET MODUULI META R2 WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-a-c-1974-etelaparvekkeet-moduuli-meta-r2-work-test-20261024-17rsybjl.glb`,
  objectKey: 'work-test/auto-ylisrinne-a-c-1974-etelaparvekkeet-moduuli-meta-r2-work-test-20261024-17rsybjl.glb',
  expectedSize: 397080,
  expectedSha256: 'f09dc448e702f8b4e9c9c9556776b9d6cf60af94d7f5984dbcba284e9a2726a9',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 18_8kNb0VVdEM-4J1SDIP5DhsBPEKVNzE
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_SAUNA_IKKUNAT_U680_WORK_TEST_20261024_188KNB0V_CANDIDATE = {
  id: 'auto-ylisrinne-sauna-ikkunat-u680-work-test-20261024-188knb0v',
  label: 'Auto: Ylisrinne SAUNA IKKUNAT U680 WORK TEST 20261024 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-sauna-ikkunat-u680-work-test-20261024-188knb0v.glb`,
  objectKey: 'work-test/auto-ylisrinne-sauna-ikkunat-u680-work-test-20261024-188knb0v.glb',
  expectedSize: 2012360,
  expectedSha256: '5a4587f9512f0868129aa5451da486d69ab77de3e8cf2f45da0600fd733d71dd',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1gPJD6we-dB4JxGPxvQTGd1JJ1qTkX8B6
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1_PIHA_AC_D_KATUPUOLI_TERASSI_D1F2015_SEINAT_KAAPIT_DEFAULT20_PATCH_WORK_TEST_20261024_1GPJD6WE_CANDIDATE = {
  id: 'auto-ylisrinne-g1-piha-ac-d-katupuoli-terassi-d1f2015-seinat-kaapit-default20-patch-work-test-20261024-1gpjd6we',
  label: 'Auto: Ylisrinne G1 PIHA AC D KATUPUOLI TERASSI D1F2015 SEINAT KAAPIT DEFAULT20 PATCH WORK TEST 20261024 (scene20) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1-piha-ac-d-katupuoli-terassi-d1f2015-seinat-kaapit-default20-patch-work-test-20261024-1gpjd6we.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1-piha-ac-d-katupuoli-terassi-d1f2015-seinat-kaapit-default20-patch-work-test-20261024-1gpjd6we.glb',
  expectedSize: 53432,
  expectedSha256: '70f7b3134c7491fde96dd364aacb58d7be071269ba8a7d8863eeb98695baf673',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1qyyi7tP92rmgo5FhpPUk1n6sb7jBlVCZ
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_EI141_PALOVAROITIN_MODEL_LEVEL_WORK_TEST_20261024_MANIFEST_R2_1QYYI7TP_CANDIDATE = {
  id: 'auto-ylisrinne-ei141-palovaroitin-model-level-work-test-20261024-manifest-r2-1qyyi7tp',
  label: 'Auto: Ylisrinne Ei141 palovaroitin MODEL LEVEL WORK TEST 20261024 MANIFEST R2 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-ei141-palovaroitin-model-level-work-test-20261024-manifest-r2-1qyyi7tp.glb`,
  objectKey: 'work-test/auto-ylisrinne-ei141-palovaroitin-model-level-work-test-20261024-manifest-r2-1qyyi7tp.glb',
  expectedSize: 144188,
  expectedSha256: '1e14fe5a03b5f34a34c48df27183d268a7cf883a05754edf6fc3680d58efb238',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1VWnYa9KXuxWLKxZ9tq-eQVnEGNItURm9
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1_PIHA_D1F_THEMO3_DEFAULT21_WORK_TEST_20261024_1VWNYA9K_CANDIDATE = {
  id: 'auto-ylisrinne-g1-piha-d1f-themo3-default21-work-test-20261024-1vwnya9k',
  label: 'Auto: Ylisrinne G1 PIHA D1F THEMO3 DEFAULT21 WORK TEST 20261024 (scene21) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1-piha-d1f-themo3-default21-work-test-20261024-1vwnya9k.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1-piha-d1f-themo3-default21-work-test-20261024-1vwnya9k.glb',
  expectedSize: 91720,
  expectedSha256: 'ee6cc979e53820723d30227313a165e37991a20acd441e3a50a24c816673e512',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1MnNgP3522_g-E4TI5kEZByA9h_SGgBfb
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_G1_PIHA_D1F_BOSCH_DEFAULT22_WORK_TEST_20261024_1MNNGP35_CANDIDATE = {
  id: 'auto-ylisrinne-g1-piha-d1f-bosch-default22-work-test-20261024-1mnngp35',
  label: 'Auto: Ylisrinne G1 PIHA D1F BOSCH DEFAULT22 WORK TEST 20261024 (scene22) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-g1-piha-d1f-bosch-default22-work-test-20261024-1mnngp35.glb`,
  objectKey: 'work-test/auto-ylisrinne-g1-piha-d1f-bosch-default22-work-test-20261024-1mnngp35.glb',
  expectedSize: 164400,
  expectedSha256: '1c9ae0afa45dfa1fb23fba47a4b2406f621c9a92ff36c32ee9b87fc7e1604d86',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1WB9l8q7A0tQFlzu2ZVB403PVI8v93_YU
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_G1_D1F2015_SEINAT_KAAPIT_TERASSI_V16E_WORK_TEST_20261025_1WB9L8Q7_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-g1-d1f2015-seinat-kaapit-terassi-v16e-work-test-20261025-1wb9l8q7',
  label: 'Auto: Ylisrinne D KOKOAVA G1 D1F2015 SEINAT KAAPIT TERASSI V16E WORK TEST 20261025 (scene23) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-g1-d1f2015-seinat-kaapit-terassi-v16e-work-test-20261025-1wb9l8q7.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-g1-d1f2015-seinat-kaapit-terassi-v16e-work-test-20261025-1wb9l8q7.glb',
  expectedSize: 1609108,
  expectedSha256: '8127b19206cb39ac1536c5afcd899e658ce16d672dd6a88000300034472ea522',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1Y__r7o4b7WfW4TrQ4K5N0pz-3HRQZhkL
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_SC23_PLUS_D2F_KEITTIO_R19_OVET2015_WORK_TEST_20261025_1YR7O4B7_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-sc23-plus-d2f-keittio-r19-ovet2015-work-test-20261025-1yr7o4b7',
  label: 'Auto: Ylisrinne D KOKOAVA SC23 PLUS D2F KEITTIO R19 OVET2015 WORK TEST 20261025 (scene24) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-sc23-plus-d2f-keittio-r19-ovet2015-work-test-20261025-1yr7o4b7.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-sc23-plus-d2f-keittio-r19-ovet2015-work-test-20261025-1yr7o4b7.glb',
  expectedSize: 2075440,
  expectedSha256: 'bb8a3dc9b3b3fa47c17cfeaebfb7a4fba5093071016c3ff7c2951e9be73e8367',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1FzeYpS_G9KC0tspLiF25-Ze1rrFZfnws
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_1F_V11_OVIAUKKOJEN_YLAOSAT_WORK_TEST_20261025_1FZEYPSG_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-1f-v11-oviaukkojen-ylaosat-work-test-20261025-1fzeypsg',
  label: 'Auto: Ylisrinne D2015 1F V11 OVIAUKKOJEN YLAOSAT WORK TEST 20261025 (scene11) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-1f-v11-oviaukkojen-ylaosat-work-test-20261025-1fzeypsg.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-1f-v11-oviaukkojen-ylaosat-work-test-20261025-1fzeypsg.glb',
  expectedSize: 186108,
  expectedSha256: '15f28959dd6a569b6dac23db533bc61066d2da8bb8b1aa72823714d652f8adf9',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1QFTsKkdG7w2nwGyvtnjjCxpMlp4XZSHp
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_1F_V12_WC_OVEN_SEINAYHTEYS_WORK_TEST_20261025_1QFTSKKD_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-1f-v12-wc-oven-seinayhteys-work-test-20261025-1qftskkd',
  label: 'Auto: Ylisrinne D2015 1F V12 WC OVEN SEINAYHTEYS WORK TEST 20261025 (scene12) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-1f-v12-wc-oven-seinayhteys-work-test-20261025-1qftskkd.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-1f-v12-wc-oven-seinayhteys-work-test-20261025-1qftskkd.glb',
  expectedSize: 191728,
  expectedSha256: '57832c78abbbf2c14ef06883574d9de03dcb495f949837d3e6a5b3d0bb63283c',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1KgWKzCAjIVfT-Br9KnX826CnYoOCe9uT
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_SC24_PLUS_VK1_PAX15_AB_WORK_TEST_20261025_1KGWKZCA_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-sc24-plus-vk1-pax15-ab-work-test-20261025-1kgwkzca',
  label: 'Auto: Ylisrinne D KOKOAVA SC24 PLUS VK1 PAX15 AB WORK TEST 20261025 (scene26) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-sc24-plus-vk1-pax15-ab-work-test-20261025-1kgwkzca.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-sc24-plus-vk1-pax15-ab-work-test-20261025-1kgwkzca.glb',
  expectedSize: 2091996,
  expectedSha256: 'cf98c62e0085bc21206b07f7f55e953460ab2717e9f56de8b1fa1d037a9c22d1',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-24 from Drive queue file 1vHfYIG_62JEk7jKyOMWpkKsWx12MjnCQ
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_SC24_PLUS_VK1_PAX15_AB_WORK_TEST_20261025_1VHFYIG6_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-sc24-plus-vk1-pax15-ab-work-test-20261025-1vhfyig6',
  label: 'Auto: Ylisrinne D KOKOAVA SC24 PLUS VK1 PAX15 AB WORK TEST 20261025 (scene25) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-sc24-plus-vk1-pax15-ab-work-test-20261025-1vhfyig6.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-sc24-plus-vk1-pax15-ab-work-test-20261025-1vhfyig6.glb',
  expectedSize: 2095828,
  expectedSha256: '6fca45e06e9f5ab614323d0b5190d7c8b6620663fa073f667dbd79ba053d74f9',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1osL62SIYR9GuSWfUQts6t76h-SMUvrN2
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_D1F_V12_OVET_WC_PAX_AB_WORK_TEST_20261025_1OSL62SI_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-d1f-v12-ovet-wc-pax-ab-work-test-20261025-1osl62si',
  label: 'Auto: Ylisrinne D KOKOAVA D1F V12 OVET WC PAX AB WORK TEST 20261025 (scene27) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-d1f-v12-ovet-wc-pax-ab-work-test-20261025-1osl62si.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-d1f-v12-ovet-wc-pax-ab-work-test-20261025-1osl62si.glb',
  expectedSize: 2149920,
  expectedSha256: 'cd6b31e1d0a272b1e93200e234029902e4984f24df1fc897848d72052f8747d4',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1b_klctwKwxeAj7KQOVfQhCJyLG8MC2BJ
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_D1F_V12_OVET_WC_PAX_AB_WORK_TEST_20261025_1BKLCTWK_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-d1f-v12-ovet-wc-pax-ab-work-test-20261025-1bklctwk',
  label: 'Auto: Ylisrinne D KOKOAVA D1F V12 OVET WC PAX AB WORK TEST 20261025 (scene28) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-d1f-v12-ovet-wc-pax-ab-work-test-20261025-1bklctwk.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-d1f-v12-ovet-wc-pax-ab-work-test-20261025-1bklctwk.glb',
  expectedSize: 2146088,
  expectedSha256: '979f3ac989b5d2f6f5cea8b6c9f5a492cff8c29ec0b3d0dcca5303a84a6a994f',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1dGQv9mHUzzu1DM3_KEtjwXv3_1nzW5BK
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_D2F_2015_9_SEINAA_PAX_AB_WORK_TEST_20261025_1DGQV9MH_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-d2f-2015-9-seinaa-pax-ab-work-test-20261025-1dgqv9mh',
  label: 'Auto: Ylisrinne D KOKOAVA D2F 2015 9 SEINAA PAX AB WORK TEST 20261025 (scene29) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-d2f-2015-9-seinaa-pax-ab-work-test-20261025-1dgqv9mh.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-d2f-2015-9-seinaa-pax-ab-work-test-20261025-1dgqv9mh.glb',
  expectedSize: 2172048,
  expectedSha256: '5bdf3a985205ff74d39609e486a55aff58c5a4599ccec4f615084fcf409a385d',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 19-B4cvsrxLx_8UY-aepjY4Q28zeV2-1V
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_D2F_2015_9_SEINAA_PAX_AB_WORK_TEST_20261025_19B4CVSR_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-d2f-2015-9-seinaa-pax-ab-work-test-20261025-19b4cvsr',
  label: 'Auto: Ylisrinne D KOKOAVA D2F 2015 9 SEINAA PAX AB WORK TEST 20261025 (scene30) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-d2f-2015-9-seinaa-pax-ab-work-test-20261025-19b4cvsr.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-d2f-2015-9-seinaa-pax-ab-work-test-20261025-19b4cvsr.glb',
  expectedSize: 2168216,
  expectedSha256: 'db0b2d5decc96dd34ce2461b1a47914cdccea9cc2b2f07fdc8e6431cc75be343',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1fBbTYjZA_wpOOPrjH434Ik89G4tbtZwS
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_D2F_OVET_R2_PAX_AB_WORK_TEST_20261025_1FBBTYJZ_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-d2f-ovet-r2-pax-ab-work-test-20261025-1fbbtyjz',
  label: 'Auto: Ylisrinne D KOKOAVA D2F OVET R2 PAX AB WORK TEST 20261025 (scene31) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-d2f-ovet-r2-pax-ab-work-test-20261025-1fbbtyjz.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-d2f-ovet-r2-pax-ab-work-test-20261025-1fbbtyjz.glb',
  expectedSize: 2175480,
  expectedSha256: 'bb5251c2986968db274defb50ac7cfac76dcfe98e14024c9787e40401e777814',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1lar1fGS6tWfT4ZIZd4G4LfjM1X9fjRYj
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_D2F_OVET_R2_PAX_AB_WORK_TEST_20261025_1LAR1FGS_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-d2f-ovet-r2-pax-ab-work-test-20261025-1lar1fgs',
  label: 'Auto: Ylisrinne D KOKOAVA D2F OVET R2 PAX AB WORK TEST 20261025 (scene32) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-d2f-ovet-r2-pax-ab-work-test-20261025-1lar1fgs.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-d2f-ovet-r2-pax-ab-work-test-20261025-1lar1fgs.glb',
  expectedSize: 2171648,
  expectedSha256: '2b1a55090acbb36cf61ef47e6a3ff97382ec2e9c797ae99991660730047c2e85',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1ctwrIEUMhda8El8e1b8G6VBH_DA88LKe
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_D2F_OVIYLAOSAT_WORK_TEST_20261025_1CTWRIEU_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-d2f-oviylaosat-work-test-20261025-1ctwrieu',
  label: 'Auto: Ylisrinne D KOKOAVA D2F OVIYLAOSAT WORK TEST 20261025 (scene33) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-d2f-oviylaosat-work-test-20261025-1ctwrieu.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-d2f-oviylaosat-work-test-20261025-1ctwrieu.glb',
  expectedSize: 2179304,
  expectedSha256: 'b864698a05a71ef055d9e738d87abd34664c1d2fd6abfb145b346b190d139e46',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1Ln2a8zK7vsNw_IBrxr1hBbexIoCzZ0Ss
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_D2F_OVIYLAOSAT_WORK_TEST_20261025_1LN2A8ZK_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-d2f-oviylaosat-work-test-20261025-1ln2a8zk',
  label: 'Auto: Ylisrinne D KOKOAVA D2F OVIYLAOSAT WORK TEST 20261025 (scene34) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-d2f-oviylaosat-work-test-20261025-1ln2a8zk.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-d2f-oviylaosat-work-test-20261025-1ln2a8zk.glb',
  expectedSize: 2175472,
  expectedSha256: '260224efa2a5d5c14558315ee8c83729546fd1b34df9756b3c961768867f5220',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1QAFyLnKtWuHGNuN6hPWugDSEucHb_Fog
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_KV2017_VYOHYKKEET_VIEW_WORK_TEST_20261025_1QAFYLNK_CANDIDATE = {
  id: 'auto-ylisrinne-kv2017-vyohykkeet-view-work-test-20261025-1qafylnk',
  label: 'Auto: Ylisrinne KV2017 VYOHYKKEET VIEW WORK TEST 20261025 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-kv2017-vyohykkeet-view-work-test-20261025-1qafylnk.glb`,
  objectKey: 'work-test/auto-ylisrinne-kv2017-vyohykkeet-view-work-test-20261025-1qafylnk.glb',
  expectedSize: 334720,
  expectedSha256: 'd8bc342f13540244cb40156732a7cf3c6266f0085d94c5f40faca53fd2d7ccfe',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1wpARdOr-TtkkdekQXrCmAXyh9Ino1nQr
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_IV_KANAVAT_LAITTEET_WORK_TEST_20261025_1WPARDOR_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-iv-kanavat-laitteet-work-test-20261025-1wpardor',
  label: 'Auto: Ylisrinne D2015 IV KANAVAT LAITTEET WORK TEST 20261025 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-iv-kanavat-laitteet-work-test-20261025-1wpardor.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-iv-kanavat-laitteet-work-test-20261025-1wpardor.glb',
  expectedSize: 420212,
  expectedSha256: '5e9421a0e026fa568209621caa2ecabca4af273c65e90ba6a70279e9a651220c',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1XIqwzM-SVN0e_GnkAbEfMKpLZKhxIKR5
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D2015_IV_R2_GLTF_FIX_WORK_TEST_20261025_1XIQWZMS_CANDIDATE = {
  id: 'auto-ylisrinne-d2015-iv-r2-gltf-fix-work-test-20261025-1xiqwzms',
  label: 'Auto: Ylisrinne D2015 IV R2 GLTF FIX WORK TEST 20261025 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d2015-iv-r2-gltf-fix-work-test-20261025-1xiqwzms.glb`,
  objectKey: 'work-test/auto-ylisrinne-d2015-iv-r2-gltf-fix-work-test-20261025-1xiqwzms.glb',
  expectedSize: 420212,
  expectedSha256: '5e9421a0e026fa568209621caa2ecabca4af273c65e90ba6a70279e9a651220c',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1w01x7d_JNuvmEuCnJC5xgEeM5FfoQlzr
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_IV1974_32_LAHDEANKKURIA_VIEW_WORK_TEST_20261025_1W01X7DJ_CANDIDATE = {
  id: 'auto-ylisrinne-iv1974-32-lahdeankkuria-view-work-test-20261025-1w01x7dj',
  label: 'Auto: Ylisrinne IV1974 32 LAHDEANKKURIA VIEW WORK TEST 20261025 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-iv1974-32-lahdeankkuria-view-work-test-20261025-1w01x7dj.glb`,
  objectKey: 'work-test/auto-ylisrinne-iv1974-32-lahdeankkuria-view-work-test-20261025-1w01x7dj.glb',
  expectedSize: 64528,
  expectedSha256: 'bf0b1bf6380b2985b0acab7f8006f238b620501631f91289c37d1d696e72c5aa',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1_bWo-sJwzXIMWKZ21JLM-q8mrVTruU0y
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_KV2017_VIEW_R2_GLTF_FIX_WORK_TEST_20261025_1BWOSJWZ_CANDIDATE = {
  id: 'auto-ylisrinne-kv2017-view-r2-gltf-fix-work-test-20261025-1bwosjwz',
  label: 'Auto: Ylisrinne KV2017 VIEW R2 GLTF FIX WORK TEST 20261025 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-kv2017-view-r2-gltf-fix-work-test-20261025-1bwosjwz.glb`,
  objectKey: 'work-test/auto-ylisrinne-kv2017-view-r2-gltf-fix-work-test-20261025-1bwosjwz.glb',
  expectedSize: 334720,
  expectedSha256: 'd8bc342f13540244cb40156732a7cf3c6266f0085d94c5f40faca53fd2d7ccfe',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1PXJBDIJzv2xImZOERN3FUCBCs5s-FL9L
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_PAX_A_IV15_R2_STATIC_VIEW_WORK_TEST_20261025_1PXJBDIJ_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-pax-a-iv15-r2-static-view-work-test-20261025-1pxjbdij',
  label: 'Auto: Ylisrinne D KOKOAVA PAX A IV15 R2 STATIC VIEW WORK TEST 20261025 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-pax-a-iv15-r2-static-view-work-test-20261025-1pxjbdij.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-pax-a-iv15-r2-static-view-work-test-20261025-1pxjbdij.glb',
  expectedSize: 2602564,
  expectedSha256: 'a0331011972303456b6969ed1f932d47f735523469b792c20d9a740f62e58993',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1Hu-hHP_xrDi8hEXCikK4207p0P6PyPIm
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_PAX_A_IV15_KV17_RUNKO_STATIC_P02_WORK_TEST_20261025_1HUHHPXR_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-pax-a-iv15-kv17-runko-static-p02-work-test-20261025-1huhhpxr',
  label: 'Auto: Ylisrinne D KOKOAVA PAX A IV15 KV17 RUNKO STATIC P02 WORK TEST 20261025 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-pax-a-iv15-kv17-runko-static-p02-work-test-20261025-1huhhpxr.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-pax-a-iv15-kv17-runko-static-p02-work-test-20261025-1huhhpxr.glb',
  expectedSize: 2645268,
  expectedSha256: '3cb3c95fd2063f5ab36ac1d8c0875bc9a5edcbffcbbf5987f43ae037deea5a1f',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1pSxwnAnwAu9F7tOxEtv8QgnOzYfQpTSY
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_IV15_KV17_LL3_P03_WORK_TEST_20261025_1PSXWNAN_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-iv15-kv17-ll3-p03-work-test-20261025-1psxwnan',
  label: 'Auto: Ylisrinne D KOKOAVA IV15 KV17 LL3 P03 WORK TEST 20261025 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-iv15-kv17-ll3-p03-work-test-20261025-1psxwnan.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-iv15-kv17-ll3-p03-work-test-20261025-1psxwnan.glb',
  expectedSize: 2719508,
  expectedSha256: 'e86507b9cb14bce929b51bc484d08c7515c97ba135566cbe3b53589694e51402',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1MisJsWpH5UNf8Z-x7Q246KgeJiJ_1krd
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_P6_AUTOKATOS_OMISTAJA_180_WORK_TEST_R2_20261025_1MISJSWP_CANDIDATE = {
  id: 'auto-ylisrinne-p6-autokatos-omistaja-180-work-test-r2-20261025-1misjswp',
  label: 'Auto: Ylisrinne P6 AUTOKATOS OMISTAJA 180 WORK TEST R2 20261025 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-p6-autokatos-omistaja-180-work-test-r2-20261025-1misjswp.glb`,
  objectKey: 'work-test/auto-ylisrinne-p6-autokatos-omistaja-180-work-test-r2-20261025-1misjswp.glb',
  expectedSize: 167564,
  expectedSha256: '622fe2fd272f850b3e522e20b078a6fc4bbab5f4c246698457a5e093b85e2777',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1luY_fM5GlLEWIoKUdXEsUV4AVlJmEnDq
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_P03_OMISTAJA_P6_KAAPIT_PUUT_OFF_WORK_TEST_20261025_1LUYFM5G_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-p03-omistaja-p6-kaapit-puut-off-work-test-20261025-1luyfm5g',
  label: 'Auto: Ylisrinne D KOKOAVA P03 OMISTAJA P6 KAAPIT PUUT OFF WORK TEST 20261025 (scene0) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-p03-omistaja-p6-kaapit-puut-off-work-test-20261025-1luyfm5g.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-p03-omistaja-p6-kaapit-puut-off-work-test-20261025-1luyfm5g.glb',
  expectedSize: 2590660,
  expectedSha256: '70bb7a3ba5210c93435a8da11802db86ef7b00c3a757481f7772c5a120b814e3',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1ExZPIxtOPTXA4YzIo6WWBn40L65UlJko
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_OMISTAJA_K1_OVET_KAAPIT_WORK_TEST_20261025_1EXZPIXT_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-omistaja-k1-ovet-kaapit-work-test-20261025-1exzpixt',
  label: 'Auto: Ylisrinne D KOKOAVA OMISTAJA K1 OVET KAAPIT WORK TEST 20261025 (scene3) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-omistaja-k1-ovet-kaapit-work-test-20261025-1exzpixt.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-omistaja-k1-ovet-kaapit-work-test-20261025-1exzpixt.glb',
  expectedSize: 2611588,
  expectedSha256: 'd0e3f293728096bf42b0c3c8b626255767270006c2ebbbb1369349b6e390ee82',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1h5SMmYcYrkgWmxpm2qZuefivm1a5w2zj
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_OMISTAJA_K2_KATTO_PARVEKKEEN_YLI_WORK_TEST_20261025_1H5SMMYC_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-omistaja-k2-katto-parvekkeen-yli-work-test-20261025-1h5smmyc',
  label: 'Auto: Ylisrinne D KOKOAVA OMISTAJA K2 KATTO PARVEKKEEN YLI WORK TEST 20261025 (scene4) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-omistaja-k2-katto-parvekkeen-yli-work-test-20261025-1h5smmyc.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-omistaja-k2-katto-parvekkeen-yli-work-test-20261025-1h5smmyc.glb',
  expectedSize: 2613052,
  expectedSha256: 'b91968f87213e0d79648551b82dc3028b2909b29f141eb62139ae0e40f62ba8b',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1KlppPMrd_LiMFvPZx5QwPqqvzQOZF0kf
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_OMISTAJA_K3_VAIPAT_VARASTOT_VALISEINAT_WORK_TEST_20261025_1KLPPPMR_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-omistaja-k3-vaipat-varastot-valiseinat-work-test-20261025-1klpppmr',
  label: 'Auto: Ylisrinne D KOKOAVA OMISTAJA K3 VAIPAT VARASTOT VALISEINAT WORK TEST 20261025 (scene5) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-omistaja-k3-vaipat-varastot-valiseinat-work-test-20261025-1klpppmr.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-omistaja-k3-vaipat-varastot-valiseinat-work-test-20261025-1klpppmr.glb',
  expectedSize: 2633104,
  expectedSha256: 'd8447bd8bf8767f90d494e4286a80285269ddb1f18af4d68c5b7001f148213f6',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1mi8cC7KGUCxxWhh9OF_adVvLL2BhSxd-
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_OMISTAJA_3B_ETEISKAAPIT_LANSISIIRTO_WORK_TEST_20261025_1MI8CC7K_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-omistaja-3b-eteiskaapit-lansisiirto-work-test-20261025-1mi8cc7k',
  label: 'Auto: Ylisrinne D KOKOAVA OMISTAJA 3B ETEISKAAPIT LANSISIIRTO WORK TEST 20261025 (scene6) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-omistaja-3b-eteiskaapit-lansisiirto-work-test-20261025-1mi8cc7k.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-omistaja-3b-eteiskaapit-lansisiirto-work-test-20261025-1mi8cc7k.glb',
  expectedSize: 2632468,
  expectedSha256: '0e04d923be5a46b94d03f98ca86da462fc8a33e87b9217218dddb83c421e99a1',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1rhoFkhS5OJVepttC2CnH02lelGtmjy0D
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_OMISTAJA_K5_8_KATTOAUKKOA_WORK_TEST_20261025_1RHOFKHS_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-omistaja-k5-8-kattoaukkoa-work-test-20261025-1rhofkhs',
  label: 'Auto: Ylisrinne D KOKOAVA OMISTAJA K5 8 KATTOAUKKOA WORK TEST 20261025 (scene7) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-omistaja-k5-8-kattoaukkoa-work-test-20261025-1rhofkhs.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-omistaja-k5-8-kattoaukkoa-work-test-20261025-1rhofkhs.glb',
  expectedSize: 2659688,
  expectedSha256: '629d5a9e1da52fb13262cca250e433e6c86564d14da3d31d6acd940302d0dcd6',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1gmnggJ_Txk0SCthOCuUBKZ9RPP7mKt3u
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_K4_AC49_K5_8AUKKOA_WORK_TEST_20261025_1GMNGGJT_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-k4-ac49-k5-8aukkoa-work-test-20261025-1gmnggjt',
  label: 'Auto: Ylisrinne D KOKOAVA K4 AC49 K5 8AUKKOA WORK TEST 20261025 (scene8) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-k4-ac49-k5-8aukkoa-work-test-20261025-1gmnggjt.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-k4-ac49-k5-8aukkoa-work-test-20261025-1gmnggjt.glb',
  expectedSize: 2704944,
  expectedSha256: 'ec89d46f1902d5b17e974a7b874b1047201a6ec7682030703d3ff93ff2d651f3',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1yQgCIVYKo2LhfPJlXd6Tx7nGkd3V6A8J
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_K4_K5_K85_AUKOT_WORK_TEST_20261025_1YQGCIVY_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-k4-k5-k85-aukot-work-test-20261025-1yqgcivy',
  label: 'Auto: Ylisrinne D KOKOAVA K4 K5 K85 AUKOT WORK TEST 20261025 (scene9) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-k4-k5-k85-aukot-work-test-20261025-1yqgcivy.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-k4-k5-k85-aukot-work-test-20261025-1yqgcivy.glb',
  expectedSize: 2722836,
  expectedSha256: '2df0281e0b384a7fe767b978b151320da1de5be95ad075f9c37c647507aaff6e',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1YkAyhV_iHI0kNbuAmSkaSxlHQh7uTUhb
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_OMISTAJA_K6_PUUT5_WORK_TEST_20261025_1YKAYHVI_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-omistaja-k6-puut5-work-test-20261025-1ykayhvi',
  label: 'Auto: Ylisrinne D KOKOAVA OMISTAJA K6 PUUT5 WORK TEST 20261025 (scene10) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-omistaja-k6-puut5-work-test-20261025-1ykayhvi.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-omistaja-k6-puut5-work-test-20261025-1ykayhvi.glb',
  expectedSize: 2779920,
  expectedSha256: 'db6906161912809c79dfe8fab55421d844fec7eacc481457021165441daa669a',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-10-25 from Drive queue file 1TUQsJlPRLVORes7MfT3BYJCbo56xYQRT
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_KOKOAVA_OMISTAJA_K6_K12_VALMIS_WORK_TEST_20261026_1TUQSJLP_CANDIDATE = {
  id: 'auto-ylisrinne-d-kokoava-omistaja-k6-k12-valmis-work-test-20261026-1tuqsjlp',
  label: 'Auto: Ylisrinne D KOKOAVA OMISTAJA K6 K12 VALMIS WORK TEST 20261026 (scene28) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-kokoava-omistaja-k6-k12-valmis-work-test-20261026-1tuqsjlp.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-kokoava-omistaja-k6-k12-valmis-work-test-20261026-1tuqsjlp.glb',
  expectedSize: 3593104,
  expectedSha256: 'e801298d0c8cbec095d0a208b709c1783cc3b7c8460bc2a699a09c517bad50d4',
} as const satisfies PrivateWorkTestCandidate;

const D_C70_SOURCE_ONLY_PREVIEW_CANDIDATE = {
  id: 'ylisrinne-d-c70-source-only-20261027',
  label: 'D C70 70scene WORK_TEST / SOURCE_ONLY - ei nykytila',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-d-c70-source-only-20261027.glb`,
  objectKey: 'work-test/ylisrinne-d-c70-source-only-20261027.glb',
  expectedSize: 9818932,
  expectedSha256: '75b586aaf774bce34cf1dceba5d19e6ae41c112b8717f4cce5ce64458fddc491',
} as const satisfies PrivateWorkTestCandidate;

// Original four-scene C80, protected WORK_TEST transport only.
// Scene mounting, production rendering and HUMAN_REVIEW remain separate gates.
const D_C80_SOURCE_ONLY_PREVIEW_CANDIDATE = {
  id: 'ylisrinne-d-c80-source-only-20261028',
  label: 'D C80 1F/2F/BOTH WORK_TEST / SOURCE_ONLY / HOST_HOLD - ei nykytila',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-d-c80-source-only-20261028.glb`,
  objectKey: 'work-test/ylisrinne-d-c80-source-only-20261028.glb',
  expectedSize: 10044500,
  expectedSha256: 'c8230e1877a2fc2cd0c633c5247a92975b4669ae685f491fad9f45092fc11b8d',
} as const satisfies PrivateWorkTestCandidate;

// Exact successor, independent of the original C80 and C70 bindings.
const D_C80_HI12_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-d-c80-hi12-work-test-20261029',
  label: 'D C80R2 HI12 WORK_TEST / SOURCE_ONLY / HOST_HOLD - ei nykytila',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-d-c80-hi12-work-test-20261029.glb`,
  objectKey: 'work-test/ylisrinne-d-c80-hi12-work-test-20261029.glb',
  expectedSize: 11800768,
  expectedSha256: '4e5ed14c710c7e04484a8b0a1975afb9933115ca6734b0de772ef096e51fb0f7',
} as const satisfies PrivateWorkTestCandidate;

const D_C80_HI13_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-d-c80-hi13-work-test-20261029',
  label: 'D C80R2 HI13 WORK_TEST / SOURCE_ONLY / HOST_HOLD - ei nykytila',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-d-c80-hi13-work-test-20261029.glb`,
  objectKey: 'work-test/ylisrinne-d-c80-hi13-work-test-20261029.glb',
  expectedSize: 12060676,
  expectedSha256: '145398c5fee2fccbedb820c4049117795fa1035265696511c854ba617ffe7b71',
} as const satisfies PrivateWorkTestCandidate;

// HI14 stays an explicit, SHA-locked WORK_TEST candidate. No CURRENT promotion.
const D_C80_HI14_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-d-c80-hi14-work-test-20261030',
  label: 'D C80R2 HI14 WORK_TEST / SOURCE_ONLY / HOST_HOLD - ei nykytila',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-d-c80-hi14-work-test-20261030.glb`,
  objectKey: 'work-test/ylisrinne-d-c80-hi14-work-test-20261030.glb',
  expectedSize: 12116996,
  expectedSha256: '73a13e653b3f28679c3e6aae42a60432a84b30204e1a94844a0cbb59114a959c',
} as const satisfies PrivateWorkTestCandidate;

// HI18 is a separate exact-source 20-scene opt-in, never a CURRENT replacement.
const D_C80_HI18_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-d-c80-hi18-work-test-20261030',
  label: 'D C80R2 HI18 WC5 WORK_TEST / SOURCE_ONLY / HOST_HOLD - ei nykytila',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-d-c80-hi18-work-test-20261030.glb`,
  objectKey: 'work-test/ylisrinne-d-c80-hi18-work-test-20261030.glb',
  expectedSize: 13969984,
  expectedSha256: 'b4f409bbd9094f86bc7b1ef766ca230f092ed36bcd31902272edb0e3117f4b19',
} as const satisfies PrivateWorkTestCandidate;

// HI19 exact Drive source with 24 scenes. Never CURRENT; always protected WORK_TEST.
const D_C80_HI19_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-d-c80-hi19-work-test-20261030',
  label: 'D C80R2 HI19 C34 / ROOF GHOST / P6 WORK_TEST HOST_HOLD - ei nykytila',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-d-c80-hi19-work-test-20261030.glb`,
  objectKey: 'work-test/ylisrinne-d-c80-hi19-work-test-20261030.glb',
  expectedSize: 14036016,
  expectedSha256: 'b4b31503e64f1228d723f27fe8fe5f68beb0d9d8e6af8c7e64ec06647202882d',
} as const satisfies PrivateWorkTestCandidate;

// Exact HI20 source, independent protected 26-scene opt-in. Never CURRENT.
const D_C80_HI20_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-d-c80-hi20-work-test-20261030',
  label: 'D C80R2 HI20 C17/C21/C23 WORK_TEST HOST_HOLD - ei nykytila',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-d-c80-hi20-work-test-20261030.glb`,
  objectKey: 'work-test/ylisrinne-d-c80-hi20-work-test-20261030.glb',
  expectedSize: 14057136,
  expectedSha256: '8ddb398d9eb981d92ed444afcfad93ceb2224b1ce9898599553ede9b4136b87d',
} as const satisfies PrivateWorkTestCandidate;

// Source: G2b Drive1CYZhDPUy_JqXeoxL_oiIXPLpmit7ZF6R, exact 46-scene HI20 B72 ZIP.
// The existing trusted publish-work-test extractor selects scene45 as the only/default
// scene, preserving geometries and sourceLinks. Immutable WORK_TEST, never CURRENT.
// Exact 50-scene HI20 K17 + WP6/WP8/G3 + C043 WHITE G2b source.
// The trusted main-only publisher extracts scene49 and verifies geometry equality.
// WORK_TEST/HOST_HOLD/NONCURRENT only, never CURRENT/as-built/HUMAN_REVIEW.
// Exact full 52-scene G2b source with original 1F scene50 / 2F scene48 / BOTH scene51.
// Publish-work-test main-only extractor preserves geometry bytes and sourceLinks; no CURRENT/as-built claim.
// Exact G2b full 64-scene source, not a scene63 extraction.
// Existing protected viewer presents original 1F60/2F62/BOTH63 only after
// SHA, stage and node-root verification. SOURCE_ONLY/HOST_HOLD/NONCURRENT.
const D_C80R2_UNIFIED64_C018_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-d-c80r2-unified64-c018-c050-1f2fboth-work-test-20261031',
  label: 'D C80R2 64scene C018+C050+C030+C045 C020 - 1F/2F/BOTH WORK_TEST HOST_HOLD, ei nykytila',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-d-c80r2-unified64-c018-c050-1f2fboth-work-test-20261031.glb`,
  objectKey: 'work-test/ylisrinne-d-c80r2-unified64-c018-c050-1f2fboth-work-test-20261031.glb',
  expectedSize: 15545612,
  expectedSha256: '22ddaac08a290bcaa38d2b9985e9e851c25d92d3da111134062dae13a96685e8',
} as const satisfies PrivateWorkTestCandidate;

const D_C80_HI20_UNIFIED52_BOTH_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-d-c80-hi20-unified52-both-sc51-work-test-20261030',
  label: 'D HI20 52scene BOTH scene51 P6 + K17 1125 + WP6/WP8 + C043 + C027/C045/K14 WORK_TEST HOST_HOLD - ei nykytila',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-d-c80-hi20-unified52-both-sc51-work-test-20261030.glb`,
  objectKey: 'work-test/ylisrinne-d-c80-hi20-unified52-both-sc51-work-test-20261030.glb',
  expectedSize: 15338932,
  expectedSha256: '15a13623be601b1cbc70aaced46e497146d50894da9a3a54b4c47b438b4acee9',
} as const satisfies PrivateWorkTestCandidate;

// Newest C80R2 successor chain GLB (G2b 1.11.2026 MAT01, 108 scenes, unchanged
// bytes). The viewer mounts its latest C80R2 1F/2F/BOTH scenes; WORK_TEST/HOST_HOLD.
const D_C80R2_108SCENE_K17_MAT01_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-d-c80r2-108scene-k17-mat01-work-test-20261101',
  label: 'D C80R2 108scene uusin päämalli (K17 puuaskelmat, parveke BZ01) - 1F/2F/BOTH WORK_TEST HOST_HOLD, ei nykytila',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-d-c80r2-108scene-k17-mat01-work-test-20261101.glb`,
  objectKey: 'work-test/ylisrinne-d-c80r2-108scene-k17-mat01-work-test-20261101.glb',
  expectedSize: 15937344,
  expectedSha256: 'd4d16b8f371b7426043eb33f97a3f590bcf1507b6ed33709057099ee39e9fe3d',
} as const satisfies PrivateWorkTestCandidate;

const D_C80_HI20_K17_SC49_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-d-c80-hi20-wp6-c043-k17-sc49-both-work-test-20261030',
  label: 'D HI20 WP6/WP8/G3 + C043 WHITE + K17 1125mm BOTH scene49 WORK_TEST HOST_HOLD - ei nykytila',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-d-c80-hi20-wp6-c043-k17-sc49-both-work-test-20261030.glb`,
  objectKey: 'work-test/ylisrinne-d-c80-hi20-wp6-c043-k17-sc49-both-work-test-20261030.glb',
  expectedSize: 7250936,
  expectedSha256: '6ce0031ad0baf21f82a3aa599603f0515a22f398bc6336ac1492e31d59e9b8c6',
} as const satisfies PrivateWorkTestCandidate;

const D_C80_HI20_B72_SC45_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-d-c80-hi20-b72-sc45-both-work-test-20261030',
  label: 'D HI20 B72 1F+2F BOTH scene45 P6/C012/WP6/WP8/G3 WORK_TEST HOST_HOLD - ei nykytila',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-d-c80-hi20-b72-sc45-both-work-test-20261030.glb`,
  objectKey: 'work-test/ylisrinne-d-c80-hi20-b72-sc45-both-work-test-20261030.glb',
  expectedSize: 7244028,
  expectedSha256: '973b536d157c2a7bd7ed66dd01fa5939b0f70951ced53c3662979631a75110ad',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 14ZSgZu__l_ihEYMoe4DWd9jimP4iAQo-
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_K11_EAST_RESTORED_CL01_TRIM_WORK_TEST_HOST_HOLD_20261101_14ZSGZUL_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-k11-east-restored-cl01-trim-work-test-host-hold-20261101-14zsgzul',
  label: 'Auto: Ylisrinne D C80R2 K11 EAST RESTORED CL01 TRIM WORK TEST HOST HOLD 20261101 (scene113) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-k11-east-restored-cl01-trim-work-test-host-hold-20261101-14zsgzul.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-k11-east-restored-cl01-trim-work-test-host-hold-20261101-14zsgzul.glb',
  // Whole 114-scene GLB (the auto run hashed a scene113-only extraction).
  expectedSize: 15983176,
  expectedSha256: '4a75f5aeaef638fa9943329f71f1db60bebfa9b7a9113d3406e5aadb682e8c00',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1e46NBp_c4_4Eh2UFBATf_2QJ07iDbhJA
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_FACADE_ARK3_GABLE_ROOF_WEST_BRICK_WORK_TEST_HOST_HOLD_20261101_1E46NBPC_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-facade-ark3-gable-roof-west-brick-work-test-host-hold-20261101-1e46nbpc',
  label: 'Auto: Ylisrinne D C80R2 FACADE ARK3 GABLE ROOF WEST BRICK WORK TEST HOST HOLD 20261101 (scene117) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-facade-ark3-gable-roof-west-brick-work-test-host-hold-20261101-1e46nbpc.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-facade-ark3-gable-roof-west-brick-work-test-host-hold-20261101-1e46nbpc.glb',
  expectedSize: 16471272,
  expectedSha256: '28bc54782bf86debf9b33effbc802d677489ea3d35bbabf4b14910d653b75a5c',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1gyigm6lqKO1v9jc1WMbnG54dbcKjepEp
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_WEST_BRICK_UNIFIED_PIER_ROOF_WORK_TEST_HOST_HOLD_20261101_1GYIGM6L_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-west-brick-unified-pier-roof-work-test-host-hold-20261101-1gyigm6l',
  label: 'Auto: Ylisrinne D C80R2 WEST BRICK UNIFIED PIER ROOF WORK TEST HOST HOLD 20261101 (scene119) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-west-brick-unified-pier-roof-work-test-host-hold-20261101-1gyigm6l.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-west-brick-unified-pier-roof-work-test-host-hold-20261101-1gyigm6l.glb',
  expectedSize: 16820840,
  expectedSha256: 'a9612ce87c3ea5d86d75aa10317b05afaccddaa015cc5d741bce585621f7cdeb',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1Dgzi9KXr3zepWH4KcMmz1ymHGisj3ewD
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_REVIEW120_EAST_UNIFIED_REF_CEILINGS_WORK_TEST_HOST_HOLD_20261101_1DGZI9KX_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-review120-east-unified-ref-ceilings-work-test-host-hold-20261101-1dgzi9kx',
  label: 'Auto: Ylisrinne D C80R2 REVIEW120 EAST UNIFIED REF CEILINGS WORK TEST HOST HOLD 20261101 (scene122) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-review120-east-unified-ref-ceilings-work-test-host-hold-20261101-1dgzi9kx.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-review120-east-unified-ref-ceilings-work-test-host-hold-20261101-1dgzi9kx.glb',
  expectedSize: 17825608,
  expectedSha256: 'bd36865bbe4e4a917edf9fe49731f64d7f9584675d542d75b5432d4819fc8af7',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1hpzcM_sYGR2WcfzS5NmPGKOsZ371m-SW
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_SAVO_WHITE_FULL_LENGTH_HIST2024_WORK_TEST_20261101_1HPZCMSY_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-savo-white-full-length-hist2024-work-test-20261101-1hpzcmsy',
  label: 'Auto: Ylisrinne C80R2 SAVO WHITE FULL LENGTH HIST2024 WORK TEST 20261101 (scene127) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-savo-white-full-length-hist2024-work-test-20261101-1hpzcmsy.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-savo-white-full-length-hist2024-work-test-20261101-1hpzcmsy.glb',
  expectedSize: 16103580,
  expectedSha256: '17779cccdf8214efebad0fc620980b5032f97704d50e02b2df5ee13349726fff',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1OIGbvgyRX3C_b6oXCMXkYEEhOQM8rAfA
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_REVIEW123_BALCONY_FRAME_TERRAIN_REF_CEILINGS_WORK_TEST_HOST_HOLD_20261101_1OIGBVGY_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-review123-balcony-frame-terrain-ref-ceilings-work-test-host-hold-20261101-1oigbvgy',
  label: 'Auto: Ylisrinne D C80R2 REVIEW123 BALCONY FRAME TERRAIN REF CEILINGS WORK TEST HOST HOLD 20261101 (scene125) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-review123-balcony-frame-terrain-ref-ceilings-work-test-host-hold-20261101-1oigbvgy.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-review123-balcony-frame-terrain-ref-ceilings-work-test-host-hold-20261101-1oigbvgy.glb',
  expectedSize: 18174184,
  expectedSha256: '7fdc3177aa6d5cee0d3b284f32600337acc35ee0788c36c2bb2faae5ddd9f9bf',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1inoz4XMBnjB9OWCXV7XgGvxfIZydWauP
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_DP01_WEST_ROOF_S_GUTTER_PW26_PINK_INTEGRATED_WORK_TEST_HOST_HOLD_20261101_1INOZ4XM_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-dp01-west-roof-s-gutter-pw26-pink-integrated-work-test-host-hold-20261101-1inoz4xm',
  label: 'Auto: Ylisrinne D C80R2 DP01 WEST ROOF S GUTTER PW26 PINK INTEGRATED WORK TEST HOST HOLD 20261101 (scene123) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-dp01-west-roof-s-gutter-pw26-pink-integrated-work-test-host-hold-20261101-1inoz4xm.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-dp01-west-roof-s-gutter-pw26-pink-integrated-work-test-host-hold-20261101-1inoz4xm.glb',
  expectedSize: 16875932,
  expectedSha256: '09e84acc22253f69f31fd124ede0dfaec5ab4750859fcc8a93eaa8f04828741a',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1ah9IZB4AoQ__dYhxqVPB0_YjfSYeeVxB
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_WEST_ROOF_S_GUTTER_PW26_KVIK_JOINT3_WORK_TEST_HOST_HOLD_20261101_1AH9IZB4_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-west-roof-s-gutter-pw26-kvik-joint3-work-test-host-hold-20261101-1ah9izb4',
  label: 'Auto: Ylisrinne D C80R2 WEST ROOF S GUTTER PW26 KVIK JOINT3 WORK TEST HOST HOLD 20261101 (scene125) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-west-roof-s-gutter-pw26-kvik-joint3-work-test-host-hold-20261101-1ah9izb4.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-west-roof-s-gutter-pw26-kvik-joint3-work-test-host-hold-20261101-1ah9izb4.glb',
  expectedSize: 17036852,
  expectedSha256: 'db6cb1b824e1d1664b27498620687f7667c5ee9c82f74544840f4f804aae2ef5',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1pykdLowXVkmIxiS_3vTkK1gv59qCA3fe
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_D1F_TERRASSI_SOKKELI_KAIKKI_SEINAT_WORK_TEST_20261101_1PYKDLOW_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-d1f-terrassi-sokkeli-kaikki-seinat-work-test-20261101-1pykdlow',
  label: 'Auto: Ylisrinne D C80R2 D1F TERRASSI SOKKELI KAIKKI SEINAT WORK TEST 20261101 (scene127) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-d1f-terrassi-sokkeli-kaikki-seinat-work-test-20261101-1pykdlow.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-d1f-terrassi-sokkeli-kaikki-seinat-work-test-20261101-1pykdlow.glb',
  expectedSize: 18181268,
  expectedSha256: 'c5e28d1c036f5f9dda60a3e824f3c1bcb744a4c7cf976b168b1200b7e3a126cb',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1R3FOUsPqkwxn1uRew-ErnxbFGc6tkTyu
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_K17_FREEPOST_WHITELOWWALL_NINE_RISERS_COMBINED_WORK_TEST_HOST_HOLD_20261101_1R3FOUSP_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-k17-freepost-whitelowwall-nine-risers-combined-work-test-host-hold-20261101-1r3fousp',
  label: 'Auto: Ylisrinne C80R2 K17 FREEPOST WHITELOWWALL NINE RISERS COMBINED WORK TEST HOST HOLD 20261101 (scene132) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-k17-freepost-whitelowwall-nine-risers-combined-work-test-host-hold-20261101-1r3fousp.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-k17-freepost-whitelowwall-nine-risers-combined-work-test-host-hold-20261101-1r3fousp.glb',
  expectedSize: 16173232,
  expectedSha256: '0b6c88f7190e1c59e9397b41080b53f4ced6a8b42007e697c5379e2ad97b5854',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1MCcebnYplibqB376mx2RchmqCj4umAb8
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_KVIK_JOINT6_PANEL_Z_ALIGNED_REAL_3FACES_WORK_TEST_HOST_HOLD_20261101_1MCCEBNY_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-kvik-joint6-panel-z-aligned-real-3faces-work-test-host-hold-20261101-1mccebny',
  label: 'Auto: Ylisrinne D C80R2 KVIK JOINT6 PANEL Z ALIGNED REAL 3FACES WORK TEST HOST HOLD 20261101 (scene135) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-kvik-joint6-panel-z-aligned-real-3faces-work-test-host-hold-20261101-1mccebny.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-kvik-joint6-panel-z-aligned-real-3faces-work-test-host-hold-20261101-1mccebny.glb',
  expectedSize: 16366184,
  expectedSha256: '179a722d0d6a84945dd3b9405b5c14113b1771cdcb902faf71c4df50f0ac4e72',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1cE3jptZL2kBuB7obRZVfk4JKA6Uomfj3
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_REVIEW126_DOOR_WALLS_TERRAIN_BROWN_WORK_TEST_HOST_HOLD_20261101_1CE3JPTZ_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-review126-door-walls-terrain-brown-work-test-host-hold-20261101-1ce3jptz',
  label: 'Auto: Ylisrinne D C80R2 REVIEW126 DOOR WALLS TERRAIN BROWN WORK TEST HOST HOLD 20261101 (scene128) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-review126-door-walls-terrain-brown-work-test-host-hold-20261101-1ce3jptz.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-review126-door-walls-terrain-brown-work-test-host-hold-20261101-1ce3jptz.glb',
  expectedSize: 19534960,
  expectedSha256: 'ee8c00bf850e1d1c547540b60e00bc31e629041cdc0fa314407a72a6a2910103',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 19MGA3RffxAOT7u1RlEfJiqwtZfEbGSpy
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_K17_PS1_RS9_WHITE_LOWWALL_FREEPOST_ALL4_INTEGRATED_WORK_TEST_HOST_HOLD_20261101_19MGA3RF_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-k17-ps1-rs9-white-lowwall-freepost-all4-integrated-work-test-host-hold-20261101-19mga3rf',
  label: 'Auto: Ylisrinne C80R2 K17 PS1 RS9 WHITE LOWWALL FREEPOST ALL4 INTEGRATED WORK TEST HOST HOLD 20261101 (scene134) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-k17-ps1-rs9-white-lowwall-freepost-all4-integrated-work-test-host-hold-20261101-19mga3rf.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-k17-ps1-rs9-white-lowwall-freepost-all4-integrated-work-test-host-hold-20261101-19mga3rf.glb',
  expectedSize: 16174288,
  expectedSha256: '465b6fbebffbb96e1ac54b0a34d0f62777503efe8f8586d2ce30afa7d04e2be5',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1SUHaFEQjse14HveAzZ_dSzuJ6VxuSsQO
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_D1F_ENTRY_20261101_TWO_WHITE_WALL_UTILITY_BOXES_WORK_TEST_HOST_HOLD_1SUHAFEQ_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-d1f-entry-20261101-two-white-wall-utility-boxes-work-test-host-hold-1suhafeq',
  label: 'Auto: Ylisrinne D C80R2 D1F ENTRY 20261101 TWO WHITE WALL UTILITY BOXES WORK TEST HOST HOLD (scene133) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-d1f-entry-20261101-two-white-wall-utility-boxes-work-test-host-hold-1suhafeq.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-d1f-entry-20261101-two-white-wall-utility-boxes-work-test-host-hold-1suhafeq.glb',
  expectedSize: 16184888,
  expectedSha256: 'fa2cdb8c46d9ec02346c6ae5c6f7241d030adbc6318bf04f2190094ab5ae6b7b',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1tZusaEQa52KaZhqbHQ66DBG5F5S6nvNR
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_HOB30_BD01_POIS_WORK_TEST_HOST_HOLD_20261101_1TZUSAEQ_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-hob30-bd01-pois-work-test-host-hold-20261101-1tzusaeq',
  label: 'Auto: Ylisrinne D C80R2 HOB30 BD01 POIS WORK TEST HOST HOLD 20261101 (scene133) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-hob30-bd01-pois-work-test-host-hold-20261101-1tzusaeq.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-hob30-bd01-pois-work-test-host-hold-20261101-1tzusaeq.glb',
  expectedSize: 17227088,
  expectedSha256: '4cb3b2f1f4b2dc351acaff318958977274bda94a1ba48bd74157de285e5ded59',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1H1YwXvoZCl8iSS8EI9C8XlrSAWAAcCso
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_HOB31_HOB30_BD01_POIS_SINK_OWNER2026_3X3_HOB25_LIESI_WORK_TEST_HOST_HOLD_20261101_1H1YWXVO_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-hob31-hob30-bd01-pois-sink-owner2026-3x3-hob25-liesi-work-test-host-hold-20261101-1h1ywxvo',
  label: 'Auto: Ylisrinne D C80R2 HOB31 HOB30 BD01 POIS SINK OWNER2026 3X3 HOB25 LIESI WORK TEST HOST HOLD 20261101 (scene135) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-hob31-hob30-bd01-pois-sink-owner2026-3x3-hob25-liesi-work-test-host-hold-20261101-1h1ywxvo.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-hob31-hob30-bd01-pois-sink-owner2026-3x3-hob25-liesi-work-test-host-hold-20261101-1h1ywxvo.glb',
  expectedSize: 17273176,
  expectedSha256: 'c663d8388ab1dccba4167c65e7d700f494f7193b43563c2ba76bb61b5591a53d',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1Poj6SWpbJ3Z6pMF2SWLZQBG2abb4fuK_
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_REVIEW132_TERRACE_WINDOWS_BROWN_CONTOURS_WALLS_WORK_TEST_HOST_HOLD_20261101_1POJ6SWP_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-review132-terrace-windows-brown-contours-walls-work-test-host-hold-20261101-1poj6swp',
  label: 'Auto: Ylisrinne D C80R2 REVIEW132 TERRACE WINDOWS BROWN CONTOURS WALLS WORK TEST HOST HOLD 20261101 (scene133) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-review132-terrace-windows-brown-contours-walls-work-test-host-hold-20261101-1poj6swp.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-review132-terrace-windows-brown-contours-walls-work-test-host-hold-20261101-1poj6swp.glb',
  expectedSize: 21568184,
  expectedSha256: '53b1d1fddec5210247e7c2d7b69354d843ac0d88f016ad8f8a1f2f6eb590b5a7',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1IsHTtzpOa0wGfrWt5ytyA1x_SNdDbKTm
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_HOB31_OWNER2026_SINK3X3_BD01_POIS_S_GUTTER_BLUE_PLINTH_WORK_TEST_HOST_HOLD_2026110_1ISHTTZP_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-hob31-owner2026-sink3x3-bd01-pois-s-gutter-blue-plinth-work-test-host-hold-2026110-1ishttzp',
  label: 'Auto: Ylisrinne D C80R2 HOB31 OWNER2026 SINK3X3 BD01 POIS S GUTTER BLUE PLINTH WORK TEST HOST HOLD 20261101 (scene136) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-hob31-owner2026-sink3x3-bd01-pois-s-gutter-blue-plinth-work-test-host-hold-2026110-1ishttzp.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-hob31-owner2026-sink3x3-bd01-pois-s-gutter-blue-plinth-work-test-host-hold-2026110-1ishttzp.glb',
  expectedSize: 17283284,
  expectedSha256: 'fe21b97596fce5b4b74aa7874640f16288e4203a53bbe35efe1e8f4e85813853',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1UM8d50A_fKlduFRg7jq1DkWu-k9u--fp
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_JOINT12_2026_KVIK3X3_K17_ALL4_WHITE_ISLAND_BELL2_SPOT3_BD01_OFF_WORK_TEST_HOST_HOL_1UM8D50A_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-joint12-2026-kvik3x3-k17-all4-white-island-bell2-spot3-bd01-off-work-test-host-hol-1um8d50a',
  label: 'Auto: Ylisrinne D C80R2 JOINT12 2026 KVIK3X3 K17 ALL4 WHITE ISLAND BELL2 SPOT3 BD01 OFF WORK TEST HOST HOLD 20261101 (scene142) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-joint12-2026-kvik3x3-k17-all4-white-island-bell2-spot3-bd01-off-work-test-host-hol-1um8d50a.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-joint12-2026-kvik3x3-k17-all4-white-island-bell2-spot3-bd01-off-work-test-host-hol-1um8d50a.glb',
  expectedSize: 16500340,
  expectedSha256: 'f89709a0edf3af4bef3aa26b49a9006acba857c5ac3645d073d6b90e5d40a0c2',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1q51Jx1fVaJQ1inNusTND12DXL5RWEKrh
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_REVIEW132_TERRACE_WINDOWS_V11_BROWN_CONTOURS_WALLS_WORK_TEST_HOST_HOLD_20261101_1Q51JX1F_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-review132-terrace-windows-v11-brown-contours-walls-work-test-host-hold-20261101-1q51jx1f',
  label: 'Auto: Ylisrinne D C80R2 REVIEW132 TERRACE WINDOWS V11 BROWN CONTOURS WALLS WORK TEST HOST HOLD 20261101 (scene133) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-review132-terrace-windows-v11-brown-contours-walls-work-test-host-hold-20261101-1q51jx1f.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-review132-terrace-windows-v11-brown-contours-walls-work-test-host-hold-20261101-1q51jx1f.glb',
  expectedSize: 21756040,
  expectedSha256: '70777e634b501376d28fd10f7246dcc56c0d68e7922605ca8b2a85f4f171fb82',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1hikxREeY0CLkJqWc0MlSR9FbSHT7mZm9
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_JOINT16_R9GREY_RAD26_SAVO26_3SPOT_2BELL_SOK26BLUE_KVIK3X3_K17_BD01OFF_WORK_TEST_HO_1HIKXREE_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-joint16-r9grey-rad26-savo26-3spot-2bell-sok26blue-kvik3x3-k17-bd01off-work-test-ho-1hikxree',
  label: 'Auto: Ylisrinne D C80R2 JOINT16 R9GREY RAD26 SAVO26 3SPOT 2BELL SOK26BLUE KVIK3X3 K17 BD01OFF WORK TEST HOST HOLD 20 (scene146) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-joint16-r9grey-rad26-savo26-3spot-2bell-sok26blue-kvik3x3-k17-bd01off-work-test-ho-1hikxree.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-joint16-r9grey-rad26-savo26-3spot-2bell-sok26blue-kvik3x3-k17-bd01off-work-test-ho-1hikxree.glb',
  expectedSize: 16670944,
  expectedSha256: '6c5fbb1f04a414ac96b7b3e9f6f7c51ff7049190fa0f43919658fe257861a6d1',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1J_URAcOCr3vZqTCRRwcTgrwfCoViQc_u
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_MERGE1_V11_KITCHEN2026_HOB40_CUR26_PF26_WORK_TEST_HOST_HOLD_20261101_1JURACOC_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-merge1-v11-kitchen2026-hob40-cur26-pf26-work-test-host-hold-20261101-1juracoc',
  label: 'Auto: Ylisrinne D C80R2 MERGE1 V11 KITCHEN2026 HOB40 CUR26 PF26 WORK TEST HOST HOLD 20261101 (scene136) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-merge1-v11-kitchen2026-hob40-cur26-pf26-work-test-host-hold-20261101-1juracoc.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-merge1-v11-kitchen2026-hob40-cur26-pf26-work-test-host-hold-20261101-1juracoc.glb',
  expectedSize: 22411356,
  expectedSha256: 'f5f7c34a67cabdaafcfc57f180aee7df505ca6321c150c965a95c23d4e9ecd29',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1yR2b3VDezdNU3z_4C-QEtWv8anguwJ0h
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V12_MERGE1_SIDING150_WORK_TEST_HOST_HOLD_20261101_1YR2B3VD_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v12-merge1-siding150-work-test-host-hold-20261101-1yr2b3vd',
  label: 'Auto: Ylisrinne D C80R2 V12 MERGE1 SIDING150 WORK TEST HOST HOLD 20261101 (scene139) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v12-merge1-siding150-work-test-host-hold-20261101-1yr2b3vd.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v12-merge1-siding150-work-test-host-hold-20261101-1yr2b3vd.glb',
  expectedSize: 22477220,
  expectedSha256: 'cb7e016423b8d0168867ed1669e0bbe0b84839ef62465641a2d941efecb99766',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1MukkRJSz1PtId9pT6DinbwZMYs0FIeMO
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V13_K17ALL4_BALCONY_DEDUP_WORK_TEST_HOST_HOLD_20261101_1MUKKRJS_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v13-k17all4-balcony-dedup-work-test-host-hold-20261101-1mukkrjs',
  label: 'Auto: Ylisrinne D C80R2 V13 K17ALL4 BALCONY DEDUP WORK TEST HOST HOLD 20261101 (scene142) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v13-k17all4-balcony-dedup-work-test-host-hold-20261101-1mukkrjs.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v13-k17all4-balcony-dedup-work-test-host-hold-20261101-1mukkrjs.glb',
  expectedSize: 22492376,
  expectedSha256: '22d2a76b3a54fc5efb22a58b28cd3dc65894a53f5a3e5de9691e30e846591a32',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1tNnUXr2NH3buzkchOgLz_ix_eIS8xFsT
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V14B_K17_UNDERSTAIR_RECESS_PHOTO_FIT_WORK_TEST_HOST_HOLD_20261101_1TNNUXR2_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v14b-k17-understair-recess-photo-fit-work-test-host-hold-20261101-1tnnuxr2',
  label: 'Auto: Ylisrinne D C80R2 V14B K17 UNDERSTAIR RECESS PHOTO FIT WORK TEST HOST HOLD 20261101 (scene145) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v14b-k17-understair-recess-photo-fit-work-test-host-hold-20261101-1tnnuxr2.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v14b-k17-understair-recess-photo-fit-work-test-host-hold-20261101-1tnnuxr2.glb',
  expectedSize: 22510676,
  expectedSha256: 'dfbda28c48459a41d50633fd70568815e9f215063a04721e5b505b861acbf171',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1I8Q28fuDf_3CBmn9dZccsKkDg49ij3JW
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V15_ENTRY_TECH_BOXOUT_DOOR_SHIFT_WORK_TEST_HOST_HOLD_20261101_1I8Q28FU_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v15-entry-tech-boxout-door-shift-work-test-host-hold-20261101-1i8q28fu',
  label: 'Auto: Ylisrinne D C80R2 V15 ENTRY TECH BOXOUT DOOR SHIFT WORK TEST HOST HOLD 20261101 (scene148) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v15-entry-tech-boxout-door-shift-work-test-host-hold-20261101-1i8q28fu.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v15-entry-tech-boxout-door-shift-work-test-host-hold-20261101-1i8q28fu.glb',
  expectedSize: 22559132,
  expectedSha256: '826aa2608052c3e415a4d43d9a4188c716cd1cde3250cc342899968f2da7c334',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1H5Sk02J6cnmDc6NNi5VH89D_0E_dxvqf
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V16_ROUND2_KITCHEN_GUTTER_SAUNA_TILES_WORK_TEST_HOST_HOLD_20261101_1H5SK02J_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v16-round2-kitchen-gutter-sauna-tiles-work-test-host-hold-20261101-1h5sk02j',
  label: 'Auto: Ylisrinne D C80R2 V16 ROUND2 KITCHEN GUTTER SAUNA TILES WORK TEST HOST HOLD 20261101 (scene151) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v16-round2-kitchen-gutter-sauna-tiles-work-test-host-hold-20261101-1h5sk02j.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v16-round2-kitchen-gutter-sauna-tiles-work-test-host-hold-20261101-1h5sk02j.glb',
  expectedSize: 22662756,
  expectedSha256: '89ab9f59ab4640daae8f4c8dfbfc1167904c260a7496fcb27294dcb2da206f2c',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1xGQ3ngT4zdUZvs-3FBaxuPjrVccSENUy
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V17_UPSTAIRS_FLOOR_DOORS_FRAME_RADIATORS_KITCHEN_WORK_TEST_HOST_HOLD_20261101_1XGQ3NGT_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v17-upstairs-floor-doors-frame-radiators-kitchen-work-test-host-hold-20261101-1xgq3ngt',
  label: 'Auto: Ylisrinne D C80R2 V17 UPSTAIRS FLOOR DOORS FRAME RADIATORS KITCHEN WORK TEST HOST HOLD 20261101 (scene154) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v17-upstairs-floor-doors-frame-radiators-kitchen-work-test-host-hold-20261101-1xgq3ngt.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v17-upstairs-floor-doors-frame-radiators-kitchen-work-test-host-hold-20261101-1xgq3ngt.glb',
  expectedSize: 22885656,
  expectedSha256: '716c111f5ef651d586a33f717288e6bb435d3c4aca6e47f1a95da62e03849860',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1MQwo99RTBJyWiPWuCI2ajRwZJhUTr6EF
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V18C_UNDERSTAIR_RECESS_OPEN_SIDE_WORK_TEST_HOST_HOLD_20261101_1MQWO99R_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v18c-understair-recess-open-side-work-test-host-hold-20261101-1mqwo99r',
  label: 'Auto: Ylisrinne D C80R2 V18C UNDERSTAIR RECESS OPEN SIDE WORK TEST HOST HOLD 20261101 (scene157) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v18c-understair-recess-open-side-work-test-host-hold-20261101-1mqwo99r.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v18c-understair-recess-open-side-work-test-host-hold-20261101-1mqwo99r.glb',
  expectedSize: 22930864,
  expectedSha256: '8fd2a4c63b90736c80a076094aa06012b2a788a991537d4ba9b58c162c2e688c',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1zHW0dviahcr7xwDCzawNJlO5qKBuFYNt
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V17_LOBBY_ILP_KIV2_R3_SCENE_MAP_WORK_TEST_HOST_HOLD_20261101_1ZHW0DVI_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v17-lobby-ilp-kiv2-r3-scene-map-work-test-host-hold-20261101-1zhw0dvi',
  label: 'Auto: Ylisrinne D C80R2 V17 LOBBY ILP KIV2 R3 SCENE MAP WORK TEST HOST HOLD 20261101 (scene156) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v17-lobby-ilp-kiv2-r3-scene-map-work-test-host-hold-20261101-1zhw0dvi.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v17-lobby-ilp-kiv2-r3-scene-map-work-test-host-hold-20261101-1zhw0dvi.glb',
  expectedSize: 23022920,
  expectedSha256: '6c87948783e6ac0decd03d5039c6dd0d7ce172729da79fcea3b7c163abcee897',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1nXl22f2ACY5sUSCX5ecbtkS1dTEHWwLZ
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V19_V18C_PLUS_LOBBY_TOSHIBA_KIV2_WORK_TEST_HOST_HOLD_20261101_1NXL22F2_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v19-v18c-plus-lobby-toshiba-kiv2-work-test-host-hold-20261101-1nxl22f2',
  label: 'Auto: Ylisrinne D C80R2 V19 V18C PLUS LOBBY TOSHIBA KIV2 WORK TEST HOST HOLD 20261101 (scene160) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v19-v18c-plus-lobby-toshiba-kiv2-work-test-host-hold-20261101-1nxl22f2.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v19-v18c-plus-lobby-toshiba-kiv2-work-test-host-hold-20261101-1nxl22f2.glb',
  expectedSize: 23067032,
  expectedSha256: 'e425b8a897aba6262504ef43c49b8467382e07aa2ef2f58db52957e88fe7011a',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1Vhdw2sYwsKqsr1Eh2r6nrxTJ8uVfkR-q
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V20_X491_TILE_RISERS_FLOOR_ISLAND_KIV_WORK_TEST_HOST_HOLD_20261102_1VHDW2SY_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v20-x491-tile-risers-floor-island-kiv-work-test-host-hold-20261102-1vhdw2sy',
  label: 'Auto: Ylisrinne D C80R2 V20 X491 TILE RISERS FLOOR ISLAND KIV WORK TEST HOST HOLD 20261102 (scene163) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v20-x491-tile-risers-floor-island-kiv-work-test-host-hold-20261102-1vhdw2sy.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v20-x491-tile-risers-floor-island-kiv-work-test-host-hold-20261102-1vhdw2sy.glb',
  expectedSize: 23824040,
  expectedSha256: 'd8e834526d978acca91ccdc75f126270c5b5da47ddb85f9edfa1460f2d2647ff',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1PuRBjHX_GaO_wKG8hIAQ2yE5zXPMvgqj
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V21_V20_PLUS_WOOD_TREAD_FRONTS_WORK_TEST_HOST_HOLD_20261102_1PURBJHX_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v21-v20-plus-wood-tread-fronts-work-test-host-hold-20261102-1purbjhx',
  label: 'Auto: Ylisrinne D C80R2 V21 V20 PLUS WOOD TREAD FRONTS WORK TEST HOST HOLD 20261102 (scene165) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v21-v20-plus-wood-tread-fronts-work-test-host-hold-20261102-1purbjhx.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v21-v20-plus-wood-tread-fronts-work-test-host-hold-20261102-1purbjhx.glb',
  expectedSize: 23945620,
  expectedSha256: '1b560d3512e098280836bb3e30d5ce493fa55498bb65d0a8b90d8e20a4ae2676',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1oaXVSgaViS_Rv22V8ilgn9W9TMSaWhSI
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V23_STAIR_RAIL_REBUILD_WORK_TEST_HOST_HOLD_20261102_1OAXVSGA_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v23-stair-rail-rebuild-work-test-host-hold-20261102-1oaxvsga',
  label: 'Auto: Ylisrinne D C80R2 V23 STAIR RAIL REBUILD WORK TEST HOST HOLD 20261102 (scene169) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v23-stair-rail-rebuild-work-test-host-hold-20261102-1oaxvsga.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v23-stair-rail-rebuild-work-test-host-hold-20261102-1oaxvsga.glb',
  expectedSize: 24098080,
  expectedSha256: 'db74a1d30f5f7e7500acd371d37d357dccad5441ae0d9b46e5bcd832676a2aa8',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-01 from Drive queue file 1jG-LT7nOO-6i8yWdwaXXZajHw83CVbgX
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V26_STAIR_RAIL_LANDING_END_PLYWOOD_WORK_TEST_HOST_HOLD_20261102_1JGLT7NO_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v26-stair-rail-landing-end-plywood-work-test-host-hold-20261102-1jglt7no',
  label: 'Auto: Ylisrinne D C80R2 V26 STAIR RAIL LANDING END PLYWOOD WORK TEST HOST HOLD 20261102 (scene175) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v26-stair-rail-landing-end-plywood-work-test-host-hold-20261102-1jglt7no.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v26-stair-rail-landing-end-plywood-work-test-host-hold-20261102-1jglt7no.glb',
  expectedSize: 24205548,
  expectedSha256: 'cff2dbead53b7836747e10ef359637114ff723690ec380e313cec817e4f71d31',
} as const satisfies PrivateWorkTestCandidate;


// Source-verified terrace successor. WORK_TEST / HOST_HOLD, never as-built.
const C80R2_V27_D_TERRACE_165MM_WORK_TEST_CANDIDATE = {
  id: 'c80r2-v27-d-terrace-165mm-20261102',
  label: 'D C80R2 V27 - terassi 165 mm, D1F/BOTH - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80r2-v27-d-terrace-165mm-20261102.glb`,
  objectKey: 'work-test/c80r2-v27-d-terrace-165mm-20261102.glb',
  expectedSize: 26768768,
  expectedSha256: '7dfc4842781e0c26ba85a46e38b322925830310b68a5054fa634baa5d2f7ce60',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-02 from Drive queue file 1sTMZPyzHlBSd0gFmPZbG1jiFQIJ6i1Yq
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V26_AEG_HK654200FB_OWNER_APPROVED_VIEWER_FLOOR_SCENES_WORK_TEST_HOST_HOLD_20261102_1STMZPYZ_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v26-aeg-hk654200fb-owner-approved-viewer-floor-scenes-work-test-host-hold-20261102-1stmzpyz',
  label: 'Auto: Ylisrinne D C80R2 V26 AEG HK654200FB OWNER APPROVED VIEWER FLOOR SCENES WORK TEST HOST HOLD 20261102 (scene181) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v26-aeg-hk654200fb-owner-approved-viewer-floor-scenes-work-test-host-hold-20261102-1stmzpyz.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v26-aeg-hk654200fb-owner-approved-viewer-floor-scenes-work-test-host-hold-20261102-1stmzpyz.glb',
  expectedSize: 24604084,
  expectedSha256: 'a9a5623c4b932abfb711f0c5123963c62e1ab5bc27f61e28a1597ebd1c7f40c6',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-02 from Drive queue file 1vfk15keKvEzXiqCKVCZBmI5zS6i5qbk7
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V29_WEST_FULL_FACADE_PLINTH_WORK_TEST_HOST_HOLD_20261102_1VFK15KE_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v29-west-full-facade-plinth-work-test-host-hold-20261102-1vfk15ke',
  label: 'Auto: Ylisrinne D C80R2 V29 WEST FULL FACADE PLINTH WORK TEST HOST HOLD 20261102 (scene181) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v29-west-full-facade-plinth-work-test-host-hold-20261102-1vfk15ke.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v29-west-full-facade-plinth-work-test-host-hold-20261102-1vfk15ke.glb',
  expectedSize: 26840880,
  expectedSha256: '5325da8472055379f30be59e22be3b6237093e59e6a21999471a2c2b28c784f6',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-02 from Drive queue file 1xBjbwWpWm2RACbVwmPl3XPQ-3OON41AU
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V33_MERGE_V29_HJ_KIV8_AEG_RAIL_FLOORS_ISLAND_NE_WORK_TEST_HOST_HOLD_20261102_1XBJBWWP_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v33-merge-v29-hj-kiv8-aeg-rail-floors-island-ne-work-test-host-hold-20261102-1xbjbwwp',
  label: 'Auto: Ylisrinne D C80R2 V33 MERGE V29 HJ KIV8 AEG RAIL FLOORS ISLAND NE WORK TEST HOST HOLD 20261102 (scene193) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v33-merge-v29-hj-kiv8-aeg-rail-floors-island-ne-work-test-host-hold-20261102-1xbjbwwp.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v33-merge-v29-hj-kiv8-aeg-rail-floors-island-ne-work-test-host-hold-20261102-1xbjbwwp.glb',
  expectedSize: 29371860,
  expectedSha256: 'ca1de571fa70e0fbcf1e36748ab0a43f840ff663b02dd2ff237aa99aac7c0210',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-02 from Drive queue file 1pTGtrS4Oe5Bga8JaIZ6aQMIChgOlu69h
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V34_V33_REVIEW_FIXES_CORNER_WC_HOB_LIGHTWELLS_PLINTH_WORK_TEST_HOST_HOLD_20261102_1PTGTRS4_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v34-v33-review-fixes-corner-wc-hob-lightwells-plinth-work-test-host-hold-20261102-1ptgtrs4',
  label: 'Auto: Ylisrinne D C80R2 V34 V33 REVIEW FIXES CORNER WC HOB LIGHTWELLS PLINTH WORK TEST HOST HOLD 20261102 (scene196) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v34-v33-review-fixes-corner-wc-hob-lightwells-plinth-work-test-host-hold-20261102-1ptgtrs4.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v34-v33-review-fixes-corner-wc-hob-lightwells-plinth-work-test-host-hold-20261102-1ptgtrs4.glb',
  expectedSize: 29813768,
  expectedSha256: '87bfd02ff7a1908c21279d1f663e5c5794994ff075784733e21d999dd694aaac',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-02 from Drive queue file 11IiYOiuQE7Sggjj1f0AWRRSNmD8MyoEE
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V35_2F_WC_YELLOW_TILES_PHOTO_WORK_TEST_HOST_HOLD_20261102_11IIYOIU_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v35-2f-wc-yellow-tiles-photo-work-test-host-hold-20261102-11iiyoiu',
  label: 'Auto: Ylisrinne D C80R2 V35 2F WC YELLOW TILES PHOTO WORK TEST HOST HOLD 20261102 (scene198) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v35-2f-wc-yellow-tiles-photo-work-test-host-hold-20261102-11iiyoiu.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v35-2f-wc-yellow-tiles-photo-work-test-host-hold-20261102-11iiyoiu.glb',
  expectedSize: 30023592,
  expectedSha256: 'f81e0915711b798ec4a02472202a3372a4a77057cd8a150cc17f89bef3cd4789',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-03 from Drive queue file 1oKPbnawWagxFvvz_NHxLzFqtFrhHEruW
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V56_GPT_V55_ALL7_TOSHIBA_SCONCES_JOIN03_FLOORS_WIRED_WORK_TEST_HOST_HOLD_20261103_1OKPBNAW_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v56-gpt-v55-all7-toshiba-sconces-join03-floors-wired-work-test-host-hold-20261103-1okpbnaw',
  label: 'Auto: Ylisrinne D C80R2 V56 GPT V55 ALL7 TOSHIBA SCONCES JOIN03 FLOORS WIRED WORK TEST HOST HOLD 20261103 (scene257) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v56-gpt-v55-all7-toshiba-sconces-join03-floors-wired-work-test-host-hold-20261103-1okpbnaw.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v56-gpt-v55-all7-toshiba-sconces-join03-floors-wired-work-test-host-hold-20261103-1okpbnaw.glb',
  expectedSize: 30435980,
  expectedSha256: '4b4fc0d8b9254b8d7511d8e0f81796022e8d34e968f7a2c508f1798676cd0225',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-03 from Drive queue file 1wkmdaq6UuyWHAezGCqODG9KxJc3VhDJX
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V57_KITCHEN_CABINETS_UNIFORM_WORKTOP15_ONE_TAP_WORK_TEST_HOST_HOLD_20261103_1WKMDAQ6_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v57-kitchen-cabinets-uniform-worktop15-one-tap-work-test-host-hold-20261103-1wkmdaq6',
  label: 'Auto: Ylisrinne D C80R2 V57 KITCHEN CABINETS UNIFORM WORKTOP15 ONE TAP WORK TEST HOST HOLD 20261103 (scene259) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v57-kitchen-cabinets-uniform-worktop15-one-tap-work-test-host-hold-20261103-1wkmdaq6.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v57-kitchen-cabinets-uniform-worktop15-one-tap-work-test-host-hold-20261103-1wkmdaq6.glb',
  expectedSize: 30459184,
  expectedSha256: 'c69188fb13b7759941bd7f4e2af932b1d40993147a7a81744cef48f53f331f20',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-03 from Drive queue file 19rLWC4QWemRWTLen0XUie-hf8XvKAhx_
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V58_KITCHEN_WORKTOP_SAME_AS_ISLAND_WORK_TEST_HOST_HOLD_20261103_19RLWC4Q_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v58-kitchen-worktop-same-as-island-work-test-host-hold-20261103-19rlwc4q',
  label: 'Auto: Ylisrinne D C80R2 V58 KITCHEN WORKTOP SAME AS ISLAND WORK TEST HOST HOLD 20261103 (scene261) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v58-kitchen-worktop-same-as-island-work-test-host-hold-20261103-19rlwc4q.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v58-kitchen-worktop-same-as-island-work-test-host-hold-20261103-19rlwc4q.glb',
  expectedSize: 30482052,
  expectedSha256: '95fc34622fdf1cd52249d9d44c0ea3abfdb51d16a18746c026fbd9b4e7d53c17',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-03 from Drive queue file 1O4SW0hFKOHfQDkdO7ZuXeNYkXaZEs1xP
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_D_C80R2_V58R2_KITCHEN_WORKTOP_SAME_AS_ISLAND_FLOORSCENES_WORK_TEST_HOST_HOLD_20261103_1O4SW0HF_CANDIDATE = {
  id: 'auto-ylisrinne-d-c80r2-v58r2-kitchen-worktop-same-as-island-floorscenes-work-test-host-hold-20261103-1o4sw0hf',
  label: 'Auto: Ylisrinne D C80R2 V58R2 KITCHEN WORKTOP SAME AS ISLAND FLOORSCENES WORK TEST HOST HOLD 20261103 (scene261) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-d-c80r2-v58r2-kitchen-worktop-same-as-island-floorscenes-work-test-host-hold-20261103-1o4sw0hf.glb`,
  objectKey: 'work-test/auto-ylisrinne-d-c80r2-v58r2-kitchen-worktop-same-as-island-floorscenes-work-test-host-hold-20261103-1o4sw0hf.glb',
  expectedSize: 30482316,
  expectedSha256: '79c75737bb9df8050f66aade746588ea53f96b14ef760b95dd8be413a527f031',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-04 from Drive queue file 1b-N4iqVpGaQKqrFc701oXBSv2G2YF3Um
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V67_INTEGRATED_V66_K17_V59P2_SINK_LAYERS_WORK_TEST_HOST_HOLD_20261104_1BN4IQVP_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v67-integrated-v66-k17-v59p2-sink-layers-work-test-host-hold-20261104-1bn4iqvp',
  label: 'Auto: Ylisrinne C80R2 V67 INTEGRATED V66 K17 V59P2 SINK LAYERS WORK TEST HOST HOLD 20261104 (scene282) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v67-integrated-v66-k17-v59p2-sink-layers-work-test-host-hold-20261104-1bn4iqvp.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v67-integrated-v66-k17-v59p2-sink-layers-work-test-host-hold-20261104-1bn4iqvp.glb',
  expectedSize: 31374596,
  expectedSha256: 'aff46070414512face723fb2657152b8d18f4ec4a2debb8eea714617aaea0cad',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-04 from Drive queue file 19AQQEcNpumu-MDOs9C4pO2ghQhY0iniH
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V68_INTEGRATED_V66_K17_V59P2_SINK_HL1_WC_LAYERS_WORK_TEST_HOST_HOLD_20261104_19AQQECN_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v68-integrated-v66-k17-v59p2-sink-hl1-wc-layers-work-test-host-hold-20261104-19aqqecn',
  label: 'Auto: Ylisrinne C80R2 V68 INTEGRATED V66 K17 V59P2 SINK HL1 WC LAYERS WORK TEST HOST HOLD 20261104 (scene285) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v68-integrated-v66-k17-v59p2-sink-hl1-wc-layers-work-test-host-hold-20261104-19aqqecn.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v68-integrated-v66-k17-v59p2-sink-hl1-wc-layers-work-test-host-hold-20261104-19aqqecn.glb',
  expectedSize: 31381740,
  expectedSha256: '48116fd649c1100dcc1054170d0b32e94408c0c040af32d5a4a37b6e75dd7d90',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-04 from Drive queue file 1zrOpkz20XN_iv7vYTdWycJehJM7kzNQ2
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V69_INTEGRATED_V68_H3_FLOOR_H4_STORAGE_LAYERS_WORK_TEST_HOST_HOLD_20261104_1ZROPKZ2_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v69-integrated-v68-h3-floor-h4-storage-layers-work-test-host-hold-20261104-1zropkz2',
  label: 'Auto: Ylisrinne C80R2 V69 INTEGRATED V68 H3 FLOOR H4 STORAGE LAYERS WORK TEST HOST HOLD 20261104 (scene292) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v69-integrated-v68-h3-floor-h4-storage-layers-work-test-host-hold-20261104-1zropkz2.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v69-integrated-v68-h3-floor-h4-storage-layers-work-test-host-hold-20261104-1zropkz2.glb',
  expectedSize: 31397788,
  expectedSha256: '5b720c9b9f87358867463e725b1500c63bafd9de15d121cdf6c36a3e23ca36fd',
} as const satisfies PrivateWorkTestCandidate;

// Owner-corrected K17, full immutable 308-scene GLB from G2b TYÖ.
// Manually registered WORK_TEST. No scene extraction and no AUTO promotion.
const K17_RAIL900_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-k17-rail900-20261104',
  label: 'K17: seinä 1320, portaat 900, kaiteet - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-k17-rail900-20261104.glb`,
  objectKey: 'work-test/ylisrinne-k17-rail900-20261104.glb',
  expectedSize: 31760668,
  expectedSha256: '4b8deb415c75de9eee623d8ad84a8cfa24fa8baf2540c19b59c4ec9423c58d99',
} as const satisfies PrivateWorkTestCandidate;

// SHA-pinned 305-scene SIX6 + K17 RAIL900, distinct from 308-scene K17.
// Opt-in WORK_TEST/HOST_HOLD only, no AUTO or sourceCards promotion.
const SIX6_RAIL900_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-v69-six6-k17-rail900-20261104',
  label: 'V69 SIX6 + K17 900 mm portaat ja kaiteet - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-v69-six6-k17-rail900-20261104.glb`,
  objectKey: 'work-test/ylisrinne-v69-six6-k17-rail900-20261104.glb',
  expectedSize: 31756000,
  expectedSha256: '34b3bc9c3bad18f359675ae5e022d952ca126c751a012fca3f8b4505159c7ca5',
} as const satisfies PrivateWorkTestCandidate;

// Exact G2b TYÖ WORK_TEST source. The 295-scene GLB keeps V69's original
// 293 scenes, and provides opt-in 2F=293 / BOTH=294 with V59P8+V59P12.
// This registers protected transport only. It does not enable production
// views, rebind source cards, promote CURRENT, or waive HUMAN_REVIEW.
const V69P12R1_SINK_FAUCET_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-v69p12r1-sink-faucet-floor-metadata-20261105',
  label: 'V69P12R1 D2F: V59P8 allas + V59P12 Hansgrohe - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-v69p12r1-sink-faucet-floor-metadata-20261105.glb`,
  objectKey: 'work-test/ylisrinne-v69p12r1-sink-faucet-floor-metadata-20261105.glb',
  expectedSize: 32_610_084,
  expectedSha256: 'd39102890470f59d7c2a2e033851a6f3d1481a83fb6180b549acd4cbf22182b3',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-07 from Drive queue file 1-Xna0ijwbdNaoyWdUlJ53vOGOvmkAWdo
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V71_M5_INTEGRATED_ON_V69P12R1_WORK_TEST_HOST_HOLD_20261107_1XNA0IJW_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v71-m5-integrated-on-v69p12r1-work-test-host-hold-20261107-1xna0ijw',
  label: 'Auto: Ylisrinne C80R2 V71 M5 INTEGRATED ON V69P12R1 WORK TEST HOST HOLD 20261107 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v71-m5-integrated-on-v69p12r1-work-test-host-hold-20261107-1xna0ijw.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v71-m5-integrated-on-v69p12r1-work-test-host-hold-20261107-1xna0ijw.glb',
  expectedSize: 46508248,
  expectedSha256: '831e46daf0c5c706af42ec214a632ff2d1e8af1a1665e49a8c69c634bd9a1070',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-08 from Drive queue file 1tOR07Oq_IQMlqtCKcFuonu-jCt-6mni6
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V73_M5_ANCHORED_ROUTES_ON_V71_WORK_TEST_HOST_HOLD_20261108_1TOR07OQ_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v73-m5-anchored-routes-on-v71-work-test-host-hold-20261108-1tor07oq',
  label: 'Auto: Ylisrinne C80R2 V73 M5 ANCHORED ROUTES ON V71 WORK TEST HOST HOLD 20261108 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v73-m5-anchored-routes-on-v71-work-test-host-hold-20261108-1tor07oq.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v73-m5-anchored-routes-on-v71-work-test-host-hold-20261108-1tor07oq.glb',
  expectedSize: 43441480,
  expectedSha256: 'c84f087b8a5f8db0cd9dfb9a0eefec7e13328ca3dc84d46c5bbde1bf996e6e35',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-08 from Drive queue file 1uejJx8GjSfT84wzTE_uEqxyH95CPztSP
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V74_M5_HOSTED_ROUTES_ON_V71_WORK_TEST_HOST_HOLD_20261108_1UEJJX8G_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v74-m5-hosted-routes-on-v71-work-test-host-hold-20261108-1uejjx8g',
  label: 'Auto: Ylisrinne C80R2 V74 M5 HOSTED ROUTES ON V71 WORK TEST HOST HOLD 20261108 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v74-m5-hosted-routes-on-v71-work-test-host-hold-20261108-1uejjx8g.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v74-m5-hosted-routes-on-v71-work-test-host-hold-20261108-1uejjx8g.glb',
  expectedSize: 42685064,
  expectedSha256: '76e737678c3c2d25484459eb7f192becfb1084fbdfc4ed1830ea852e8834ea1d',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-08 from Drive queue file 13LO7SCOscF3H5jTpxbXNFbVcOLxhzleZ
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V75_M5_CONNECTED_SYSTEMS_ON_V71_WORK_TEST_HOST_HOLD_20261108_13LO7SCO_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v75-m5-connected-systems-on-v71-work-test-host-hold-20261108-13lo7sco',
  label: 'Auto: Ylisrinne C80R2 V75 M5 CONNECTED SYSTEMS ON V71 WORK TEST HOST HOLD 20261108 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v75-m5-connected-systems-on-v71-work-test-host-hold-20261108-13lo7sco.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v75-m5-connected-systems-on-v71-work-test-host-hold-20261108-13lo7sco.glb',
  expectedSize: 42788364,
  expectedSha256: '2377e02d8843b07665a819965217ae20053be9ab82e02d9aad05cf1cc8e69070',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-08 from Drive queue file 13SbPMlduv6WFtZqXQhv6uon1_BXX3jna
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V76_M5_SYSTEMS_K17_STAIR900_ON_V71_WORK_TEST_HOST_HOLD_20261108_13SBPMLD_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v76-m5-systems-k17-stair900-on-v71-work-test-host-hold-20261108-13sbpmld',
  label: 'Auto: Ylisrinne C80R2 V76 M5 SYSTEMS K17 STAIR900 ON V71 WORK TEST HOST HOLD 20261108 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v76-m5-systems-k17-stair900-on-v71-work-test-host-hold-20261108-13sbpmld.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v76-m5-systems-k17-stair900-on-v71-work-test-host-hold-20261108-13sbpmld.glb',
  expectedSize: 43158048,
  expectedSha256: '3ef900c1f5e88d65df99d2875022c152116d2a8a9b14dd52b53d4de4394a0971',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-08 from Drive queue file 1t9QEc-8Qjk5RUl519vQbypOAUZsnEWcm
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V77_K17_STAIR900_NWALL110_ON_V71_WORK_TEST_HOST_HOLD_20261108_1T9QEC8Q_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v77-k17-stair900-nwall110-on-v71-work-test-host-hold-20261108-1t9qec8q',
  label: 'Auto: Ylisrinne C80R2 V77 K17 STAIR900 NWALL110 ON V71 WORK TEST HOST HOLD 20261108 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v77-k17-stair900-nwall110-on-v71-work-test-host-hold-20261108-1t9qec8q.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v77-k17-stair900-nwall110-on-v71-work-test-host-hold-20261108-1t9qec8q.glb',
  expectedSize: 43284352,
  expectedSha256: 'f2332d26637187871b20e52b6d4251b80325db47df87b82f39c5e382312aa9df',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-08 from Drive queue file 10KsNX5U_cc9PLcxS45O8b8N53-SUStJF
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V78_ZFIGHT_CEIL_FIX_ON_V71_WORK_TEST_HOST_HOLD_20261108_10KSNX5U_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v78-zfight-ceil-fix-on-v71-work-test-host-hold-20261108-10ksnx5u',
  label: 'Auto: Ylisrinne C80R2 V78 ZFIGHT CEIL FIX ON V71 WORK TEST HOST HOLD 20261108 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v78-zfight-ceil-fix-on-v71-work-test-host-hold-20261108-10ksnx5u.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v78-zfight-ceil-fix-on-v71-work-test-host-hold-20261108-10ksnx5u.glb',
  expectedSize: 43551392,
  expectedSha256: '63e4764e4c60c412497376e8ac41978d00fa0f7c84d85ad5088e206479e4cefa',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-08 from Drive queue file 1sk1w8z1iCBa675xo9t_6BjUFWiDYws7X
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V79_OWNER_FIXES_ON_V71_WORK_TEST_HOST_HOLD_20261108_1SK1W8Z1_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v79-owner-fixes-on-v71-work-test-host-hold-20261108-1sk1w8z1',
  label: 'Auto: Ylisrinne C80R2 V79 OWNER FIXES ON V71 WORK TEST HOST HOLD 20261108 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v79-owner-fixes-on-v71-work-test-host-hold-20261108-1sk1w8z1.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v79-owner-fixes-on-v71-work-test-host-hold-20261108-1sk1w8z1.glb',
  expectedSize: 43561676,
  expectedSha256: '77cfe743ff8a190944bdf91c0e4e6ee6b81384cbecad6bb17882326a0f890cc4',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-08 from Drive queue file 1f6wVeZcVcFYqdZs9nz9Desi300TX81SS
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V80_GPT_FIXES_ON_V71_WORK_TEST_HOST_HOLD_20261108_1F6WVEZC_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v80-gpt-fixes-on-v71-work-test-host-hold-20261108-1f6wvezc',
  label: 'Auto: Ylisrinne C80R2 V80 GPT FIXES ON V71 WORK TEST HOST HOLD 20261108 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v80-gpt-fixes-on-v71-work-test-host-hold-20261108-1f6wvezc.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v80-gpt-fixes-on-v71-work-test-host-hold-20261108-1f6wvezc.glb',
  expectedSize: 43714740,
  expectedSha256: '3b2916a1d439b88878685b035121f6ad3aeee85e55ef74dab20e80a943ebaeab',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-08 from Drive queue file 1klNmDYo4cCNV-XqPizkMd2uQVHS6JU0B
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V81_OWNER_FIXES2_ON_V71_WORK_TEST_HOST_HOLD_20261108_1KLNMDYO_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v81-owner-fixes2-on-v71-work-test-host-hold-20261108-1klnmdyo',
  label: 'Auto: Ylisrinne C80R2 V81 OWNER FIXES2 ON V71 WORK TEST HOST HOLD 20261108 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v81-owner-fixes2-on-v71-work-test-host-hold-20261108-1klnmdyo.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v81-owner-fixes2-on-v71-work-test-host-hold-20261108-1klnmdyo.glb',
  expectedSize: 44746168,
  expectedSha256: 'f57a11cb2dab3b92dc02e11842821c4b940e9225bc9133fe7e7a6979198d5ccd',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-08 from Drive queue file 1jwdDu3ZMnFezuTkPkWRdBTUBehy2N-Ll
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V82_SAUNA_V29U_V35_ON_V71_WORK_TEST_HOST_HOLD_20261108_1JWDDU3Z_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v82-sauna-v29u-v35-on-v71-work-test-host-hold-20261108-1jwddu3z',
  label: 'Auto: Ylisrinne C80R2 V82 SAUNA V29U V35 ON V71 WORK TEST HOST HOLD 20261108 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v82-sauna-v29u-v35-on-v71-work-test-host-hold-20261108-1jwddu3z.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v82-sauna-v29u-v35-on-v71-work-test-host-hold-20261108-1jwddu3z.glb',
  expectedSize: 45186676,
  expectedSha256: 'd027eb4689f3dfda5a401dbb510253dbc197cf3b11dfbba5cadd1eca180ea8b8',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-08 from Drive queue file 1QnCB7MyIVNjiFQvcrdfu-RGItl421si8
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V83_OWNER_FIXES3_ON_V71_WORK_TEST_HOST_HOLD_20261108_1QNCB7MY_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v83-owner-fixes3-on-v71-work-test-host-hold-20261108-1qncb7my',
  label: 'Auto: Ylisrinne C80R2 V83 OWNER FIXES3 ON V71 WORK TEST HOST HOLD 20261108 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v83-owner-fixes3-on-v71-work-test-host-hold-20261108-1qncb7my.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v83-owner-fixes3-on-v71-work-test-host-hold-20261108-1qncb7my.glb',
  expectedSize: 45383764,
  expectedSha256: '4a724a1840e87cc54d1a23fc77ff3638754364c1109b86ca2f44738f1de50db9',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-08 from Drive queue file 1kFKjZfd-GyeZ2a-lDXUY_RmzOtVMKWzr
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V84_D2F_KITCHEN_MEAS_ON_V71_WORK_TEST_HOST_HOLD_20261108_1KFKJZFD_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v84-d2f-kitchen-meas-on-v71-work-test-host-hold-20261108-1kfkjzfd',
  label: 'Auto: Ylisrinne C80R2 V84 D2F KITCHEN MEAS ON V71 WORK TEST HOST HOLD 20261108 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v84-d2f-kitchen-meas-on-v71-work-test-host-hold-20261108-1kfkjzfd.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v84-d2f-kitchen-meas-on-v71-work-test-host-hold-20261108-1kfkjzfd.glb',
  expectedSize: 46309176,
  expectedSha256: '6cac4a3b91323043e1a700678c95ac19aa602b783b77f4c1426e613312f55e51',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-08 from Drive queue file 1nl4APkYtxnElowXEuBIc3cEuOtYcPUg7
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_M5_IV2015_E220S_ONEBORE_ISOLATED_REVIEW_LEAN_R3_SOURCELINKS_WORK_TEST_HOST_HOLD_20261108_1NL4APKY_CANDIDATE = {
  id: 'auto-ylisrinne-m5-iv2015-e220s-onebore-isolated-review-lean-r3-sourcelinks-work-test-host-hold-20261108-1nl4apky',
  label: 'Auto: Ylisrinne M5 IV2015 E220S ONEBORE ISOLATED REVIEW LEAN R3 SOURCELINKS WORK TEST HOST HOLD 20261108 (scene8) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-m5-iv2015-e220s-onebore-isolated-review-lean-r3-sourcelinks-work-test-host-hold-20261108-1nl4apky.glb`,
  objectKey: 'work-test/auto-ylisrinne-m5-iv2015-e220s-onebore-isolated-review-lean-r3-sourcelinks-work-test-host-hold-20261108-1nl4apky.glb',
  expectedSize: 238964,
  expectedSha256: 'd56b4692599eef57d4c88823a3fe75fdae140158a65530dccd39f06732297e5c',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-08 from Drive queue file 1WX8f11v-xWGloh1WNUehzrXuwxJbhkl3
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V85_OWNER_FIXES4_ON_V71_WORK_TEST_HOST_HOLD_20261108_1WX8F11V_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v85-owner-fixes4-on-v71-work-test-host-hold-20261108-1wx8f11v',
  label: 'Auto: Ylisrinne C80R2 V85 OWNER FIXES4 ON V71 WORK TEST HOST HOLD 20261108 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v85-owner-fixes4-on-v71-work-test-host-hold-20261108-1wx8f11v.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v85-owner-fixes4-on-v71-work-test-host-hold-20261108-1wx8f11v.glb',
  expectedSize: 46454268,
  expectedSha256: 'a2e5e2d12574cbb4312ce829cb1ad6e50477e51c7d422bf7464e013b223b3ccb',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-08 from Drive queue file 1-J5_mgf6Av6CFuTLCZggoHOwgaadnkL4
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V86_OWNER_FIXES5_ON_V71_WORK_TEST_HOST_HOLD_20261109_1J5MGF6A_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v86-owner-fixes5-on-v71-work-test-host-hold-20261109-1j5mgf6a',
  label: 'Auto: Ylisrinne C80R2 V86 OWNER FIXES5 ON V71 WORK TEST HOST HOLD 20261109 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v86-owner-fixes5-on-v71-work-test-host-hold-20261109-1j5mgf6a.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v86-owner-fixes5-on-v71-work-test-host-hold-20261109-1j5mgf6a.glb',
  expectedSize: 47133008,
  expectedSha256: 'fdcae4643adb54c63b7292206aa9029d3e35286dbd3e908644f72ba4aefb5a43',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-09 from Drive queue file 1WQMPWkZPaG89gj0_AHxE4PTCy7yi-tiP
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V87_TATE_CONTINUITY_ON_V71_WORK_TEST_HOST_HOLD_20261109_1WQMPWKZ_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v87-tate-continuity-on-v71-work-test-host-hold-20261109-1wqmpwkz',
  label: 'Auto: Ylisrinne C80R2 V87 TATE CONTINUITY ON V71 WORK TEST HOST HOLD 20261109 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v87-tate-continuity-on-v71-work-test-host-hold-20261109-1wqmpwkz.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v87-tate-continuity-on-v71-work-test-host-hold-20261109-1wqmpwkz.glb',
  expectedSize: 47260088,
  expectedSha256: '438d5bcace7b66a2ca08100ff56e56989b11139035696258900aa5043d988c1e',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-09 from Drive queue file 1COvwWKgZlC-0zlABGnuVNMlHEqIWdd1v
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V88_INTEGRATION_ON_V71_WORK_TEST_HOST_HOLD_20261109_1COVWWKG_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v88-integration-on-v71-work-test-host-hold-20261109-1covwwkg',
  label: 'Auto: Ylisrinne C80R2 V88 INTEGRATION ON V71 WORK TEST HOST HOLD 20261109 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v88-integration-on-v71-work-test-host-hold-20261109-1covwwkg.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v88-integration-on-v71-work-test-host-hold-20261109-1covwwkg.glb',
  expectedSize: 48950216,
  expectedSha256: '08a8de2b254df2934d4f2baa81452324a36f3d509e0970624257f2a37238c40d',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-09 from Drive queue file 1liT8IuS-mBfbtMBU2YKp8ysDlEhjPV7n
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V89_PHOTO_TATE_ON_V71_WORK_TEST_HOST_HOLD_20261109_1LIT8IUS_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v89-photo-tate-on-v71-work-test-host-hold-20261109-1lit8ius',
  label: 'Auto: Ylisrinne C80R2 V89 PHOTO TATE ON V71 WORK TEST HOST HOLD 20261109 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v89-photo-tate-on-v71-work-test-host-hold-20261109-1lit8ius.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v89-photo-tate-on-v71-work-test-host-hold-20261109-1lit8ius.glb',
  expectedSize: 49386932,
  expectedSha256: '718163b76b46aee51193e059c5790d0e22c84a364d82d8d58bc2084776902a2c',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-09 from Drive queue file 1qjb3sqnWmxgsYSxd7gphfS0TDZBNgDO4
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V90_HIGH_INTEGRATION_ON_V71_WORK_TEST_HOST_HOLD_20261109_1QJB3SQN_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v90-high-integration-on-v71-work-test-host-hold-20261109-1qjb3sqn',
  label: 'Auto: Ylisrinne C80R2 V90 HIGH INTEGRATION ON V71 WORK TEST HOST HOLD 20261109 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v90-high-integration-on-v71-work-test-host-hold-20261109-1qjb3sqn.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v90-high-integration-on-v71-work-test-host-hold-20261109-1qjb3sqn.glb',
  expectedSize: 50075504,
  expectedSha256: 'af5f50094df66c88022b1f0feca285aa4fef2360a55f6aab665fc1e35a83ae1e',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-09 from Drive queue file 1j6KoJ_rhKwPPaj7IGv8o038-h1NqiLuN
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V91_OWNER_REVIEW_FIX_ON_V71_WORK_TEST_HOST_HOLD_20261109_1J6KOJRH_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v91-owner-review-fix-on-v71-work-test-host-hold-20261109-1j6kojrh',
  label: 'Auto: Ylisrinne C80R2 V91 OWNER REVIEW FIX ON V71 WORK TEST HOST HOLD 20261109 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v91-owner-review-fix-on-v71-work-test-host-hold-20261109-1j6kojrh.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v91-owner-review-fix-on-v71-work-test-host-hold-20261109-1j6kojrh.glb',
  expectedSize: 50076452,
  expectedSha256: '9750917717a51b743f5f1f8a1b1691eb851836ec5a2555aee052d44774ea556a',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-09 from Drive queue file 1Mv_7QbyQRYym9GFI9YKc_Uh1QxUPEQgn
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80R2_V92_H30_SMOKE_ON_V71_WORK_TEST_HOST_HOLD_20261109_1MV7QBYQ_CANDIDATE = {
  id: 'auto-ylisrinne-c80r2-v92-h30-smoke-on-v71-work-test-host-hold-20261109-1mv7qbyq',
  label: 'Auto: Ylisrinne C80R2 V92 H30 SMOKE ON V71 WORK TEST HOST HOLD 20261109 (scene297) - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80r2-v92-h30-smoke-on-v71-work-test-host-hold-20261109-1mv7qbyq.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80r2-v92-h30-smoke-on-v71-work-test-host-hold-20261109-1mv7qbyq.glb',
  expectedSize: 50095908,
  expectedSha256: 'a027108cf1a08be377b060143f40580359c029d8cc1f77f3122a6ba46cc931af',
} as const satisfies PrivateWorkTestCandidate;

// Source-exact P0-2 WORK_TEST saved in G2b TYÖ. Publication still uses
// trusted-main publisher, Access, exact RAW SHA/size and readback gates.
// Exact existing TATE4 + MJ62/MJ63R2 delivery, never CURRENT/as-built.
const C80_TATE_MJ6263_WORK_TEST_CANDIDATE = {
  id: 'c80-tate-mj62-mj63-integrated-20261113',
  label: 'C80 TATE + parvekelasien avaus ja korjattu poisto - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-tate-mj62-mj63-integrated-20261113.glb`,
  objectKey: 'work-test/c80-tate-mj62-mj63-integrated-20261113.glb',
  expectedSize: 53943060,
  expectedSha256: '8aaadccfaa880e7693337467a00d9efb53d4d5e332d377be10d1e353e87e25c5',
} as const satisfies PrivateWorkTestCandidate;

// Original G2b TYÖ source-only successor R1; no implicit publish or CURRENT.
// Inner SHA and byte size must match before the normal trusted-main upload.
// GLB scene360..368 is opt-in; GLB default292 remains unchanged.
const C80_M6263_MJ72_KIV005_PK1_SUCCESSOR_WORK_TEST_CANDIDATE = {
  id: 'c80-m6263-mj72-kiv005-pk1-successor-20261113',
  label: 'C80 TATE + MJ62/MJ63R2 + MJ72 + KIV005 + PK1 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-m6263-mj72-kiv005-pk1-successor-20261113.glb`,
  objectKey: 'work-test/c80-m6263-mj72-kiv005-pk1-successor-20261113.glb',
  expectedSize: 54018652,
  expectedSha256: '31dc12c484fcf951c4373387b9653e26206a8ac3bc4978d5d980daeac3a6ade2',
} as const satisfies PrivateWorkTestCandidate;

const C80_TATE_INTERIOR_WORK_TEST_CANDIDATE = {
  id: 'c80-tate-interior-integrated-20261111',
  label: 'C80 TATE + sisätilojen omistajakorjaukset 1F/2F - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-tate-interior-integrated-20261111.glb`,
  objectKey: 'work-test/c80-tate-interior-integrated-20261111.glb',
  expectedSize: 53872184,
  expectedSha256: 'ea4050b463a886ff0cb0c7d544495e6c753d9b87e76459f134c1d439e42a215b',
} as const satisfies PrivateWorkTestCandidate;

const C80_TATE_THREE_DELTA_WORK_TEST_CANDIDATE = {
  id: 'c80-tate-pk1-pa1-apk-20261111',
  label: 'C80 TATE + PK1-poisto, PA1-liitos ja APK-syöttö 1F/2F - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-tate-pk1-pa1-apk-20261111.glb`,
  objectKey: 'work-test/c80-tate-pk1-pa1-apk-20261111.glb',
  expectedSize: 52972084,
  expectedSha256: 'bb53c85c96bc645632288c0b89c7231709791da9ee54a67d6ee44623bc0be5b0',
} as const satisfies PrivateWorkTestCandidate;

const C80_P02_TATE_INTEGRATED_WORK_TEST_CANDIDATE = {
  id: 'c80-p02-tate-integrated-20261111',
  label: 'C80 P0-2 - vesi, viemäri, IV ja sähkö 1F/2F - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-p02-tate-integrated-20261111.glb`,
  objectKey: 'work-test/c80-p02-tate-integrated-20261111.glb',
  expectedSize: 52855944,
  expectedSha256: '69b7adf599d63aa954b5dd93d64ae65baca5c41df7ff3d555bf3236560d9d3b4',
} as const satisfies PrivateWorkTestCandidate;

const C80_P02_WATER_INTEGRATED_WORK_TEST_CANDIDATE = {
  id: 'c80-p02-water-integrated-20261111',
  label: 'C80 P0-2 - käyttövesi 1F/2F - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-p02-water-integrated-20261111.glb`,
  objectKey: 'work-test/c80-p02-water-integrated-20261111.glb',
  expectedSize: 52535692,
  expectedSha256: 'db5ce3d7ef4c0bc8910de7f46df80029617b37d38ff4ddccd330cf70a2818a2a',
} as const satisfies PrivateWorkTestCandidate;

// Auto-registered 2026-11-12 from Drive queue file 1k3IOOjg28ktMShbmW58nbuo16RN7qUcQ
// by auto-publish-work-test. WORK_TEST, never as-built.
const AUTO_YLISRINNE_C80_MJ79_D1F_PR0305_EXXACT_VINO_FULL_374_SCENES_WORK_TEST_HOST_HOLD_20261112_1K3IOOJG_CANDIDATE = {
  id: 'auto-ylisrinne-c80-mj79-d1f-pr0305-exxact-vino-full-374-scenes-work-test-host-hold-20261112-1k3ioojg',
  label: 'Auto: Ylisrinne C80 MJ79 D1F PR0305 EXXACT VINO FULL 374 SCENES WORK TEST HOST HOLD 20261112 - WORK_TEST',
  path: `${PRIVATE_WORK_TEST_PREFIX}/auto-ylisrinne-c80-mj79-d1f-pr0305-exxact-vino-full-374-scenes-work-test-host-hold-20261112-1k3ioojg.glb`,
  objectKey: 'work-test/auto-ylisrinne-c80-mj79-d1f-pr0305-exxact-vino-full-374-scenes-work-test-host-hold-20261112-1k3ioojg.glb',
  expectedSize: 54542912,
  expectedSha256: '5da932fb3c3ccdf2f4f38b286734e4388f132690daa37bef35c749cacbece7b7',
} as const satisfies PrivateWorkTestCandidate;

// Frozen original SUCC437, optional scenes428..436, unchanged default292.
// Existing trusted-main, Access, ZIP/inner SHA and readback gates apply.
const C80_SUCC437_WORK_TEST_CANDIDATE = {
  id: 'c80-succ437-cofit-20261114',
  label: 'C80 437 yhteismalli - PA2, WC, hanat, IV, seinät - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-succ437-cofit-20261114.glb`,
  objectKey: 'work-test/c80-succ437-cofit-20261114.glb',
  expectedSize: 54585652,
  expectedSha256: 'ed91f792d8f21cc42c4488febd8772276fa3cc42649bd54b560a17823c50e4b8',
} as const satisfies PrivateWorkTestCandidate;

// Frozen original SUCC455 2015 LED spacing correction. Exact inner GLB
// SHA/bytes and Drive ZIP ID are gated. Opt-in WORK_TEST, not CURRENT/as-built.
// Registration alone DOES NOT publish, bind sourceLinks, or pass browser review.
const C80_SUCC455_LED_WORK_TEST_CANDIDATE = {
  id: 'c80-succ455-led-spacing-20261114',
  label: 'C80 455 - vuoden 2015 LED-valaisinvälit - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-succ455-led-spacing-20261114.glb`,
  objectKey: 'work-test/c80-succ455-led-spacing-20261114.glb',
  expectedSize: 54778060,
  expectedSha256: 'f990edd8ddd8277abfd419ab72b424ee360aba462739bda19fab44341c159353',
} as const satisfies PrivateWorkTestCandidate;

// Frozen original 483-scene SUCC455 + ROOM3 + MJ83 Savo owner-panel cofit.
// Exact inner GLB SHA/bytes and Drive ZIP ID are gated. Opt-in WORK_TEST,
// not CURRENT/as-built. Viewer scene runtime: privateModelC80Succ455Room3Mj83*.
const C80_SUCC455_SAVO483_WORK_TEST_CANDIDATE = {
  id: 'c80-succ455-savo483-20261114',
  label: 'C80 483 yhteismalli - SUCC455 + Huone3 ovi + Savo MJ83 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-succ455-savo483-20261114.glb`,
  objectKey: 'work-test/c80-succ455-savo483-20261114.glb',
  expectedSize: 54973904,
  expectedSha256: '9f24462311166d3c9e75bea5ff0aed8ada21d20094cd92e1b90f2de8895dd487',
} as const satisfies PrivateWorkTestCandidate;

// 488-scene successor of the exact 483 model: D 1F drain low point connected
// to the assumed 1974 L150 common main and the WW74 SITE150 site sewer.
// Opt-in WORK_TEST, not CURRENT/as-built. Runtime: privateModelC80Ww74L150*.
const C80_WW74_L150_WORK_TEST_CANDIDATE = {
  id: 'c80-ww74-l150-d1f-site-sewer-20261115',
  label: 'C80 488 - viemäri: D 1F -> L150-runko -> tonttiviemäri - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-ww74-l150-d1f-site-sewer-20261115.glb`,
  objectKey: 'work-test/c80-ww74-l150-d1f-site-sewer-20261115.glb',
  expectedSize: 55090484,
  expectedSha256: '51c8644ce704f42354c8dd39e663bcf87f70a6b51209dd123344650a5f24df5b',
} as const satisfies PrivateWorkTestCandidate;

// 495-scene append-only WORK_TEST keeps the 488 sewer and corrects owner Savo UV.
// Exact GLB SHA/size and source Drive ZIP; no CURRENT/as-built publication.
const C80_495_SAVO_SEWER_WORK_TEST_CANDIDATE = {
  id: 'c80-495-ww74-savo-uv-cofit-20261115',
  label: 'C80 495 - viemäri L150 + Savo UV - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-495-ww74-savo-uv-cofit-20261115.glb`,
  objectKey: 'work-test/c80-495-ww74-savo-uv-cofit-20261115.glb',
  expectedSize: 55157072,
  expectedSha256: 'cf4706c72f759965b1f363e1b8cf08700a8178ec882ed44e977355f7a58e3992',
} as const satisfies PrivateWorkTestCandidate;

// C80 500 opt-in: A-C L100 drain branches over original 495 sewer/Savo.
// No physical as-built or CURRENT promotion. Work-test SHA source only.
const C80_500_WW1974_ABC_WORK_TEST_CANDIDATE = {
  id: 'c80-500-ww1974-abc-l100-20261115',
  label: 'C80 500 - A-C L100 + L150 + Savo - 15.11.2026 WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-500-ww1974-abc-l100-20261115.glb`,
  objectKey: 'work-test/c80-500-ww1974-abc-l100-20261115.glb',
  expectedSize: 55220144,
  expectedSha256: 'f3ed1f4520d3f1d8dfab6451ff3adbbba0ca600a3b8b29753adf04c601ccba2d',
} as const satisfies PrivateWorkTestCandidate;

// C80 530 V27 no-trench: exact clipped soil context over authenticated C80 524.
// Terrain is WORK_TEST presentation only, not physical grade/as-built approval.
const C80_530_V27_NO_TRENCH_WORK_TEST_CANDIDATE = {
  id: 'c80-530-v27-no-trench-terrain-20261115',
  label: 'C80 530 - V27 terassin maaleikkaus + C80 524 lähdeketju - 15.11.2026 WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-530-v27-no-trench-terrain-20261115.glb`,
  objectKey: 'work-test/c80-530-v27-no-trench-terrain-20261115.glb',
  expectedSize: 55645812,
  expectedSha256: '1a99cc32c80e1b87bbefcf9e6f373af42aee7e72ede574eabafe375298fd9f9e',
} as const satisfies PrivateWorkTestCandidate;

// C80 614: Claude owner fixes #2 15.11.2026 on C80 608C (T-collector restored,
// ghost hatching removed, switches/outlet moved, 2F WC exhaust rebuilt).
// C80 620R10: High KANON-NEXT 16.11.2026 on the owner-reviewed C80 614 R10 (J1 NIBE+Savo,
// J2 K11 bench, K10 store exhaust, K14 marker off, G2S09 Toshiba, K05 ROOM3 handles, K13 IV enclosure).
const C80_620R10_HIGH_DONOR_WORK_TEST_CANDIDATE = {
  id: 'c80-620r10-high-donor-j1j2-k10k14-g2s09-k05-k13-20261116',
  label: 'C80 620R10 - 614 R10 + NIBE/Savo, saunan laude, varaston venttiili, Toshiba, ROOM3-kahvat, KPH IV-kotelo - 16.11.2026 WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-620r10-high-donor-j1j2-k10k14-g2s09-k05-k13-20261116.glb`,
  objectKey: 'work-test/c80-620r10-high-donor-j1j2-k10k14-g2s09-k05-k13-20261116.glb',
  expectedSize: 57583012,
  expectedSha256: '10eba5613aca712f1a7de67098c30a0d58a1291cc066bcc88bf5b921e30e12d4',
} as const satisfies PrivateWorkTestCandidate;

// C80 620R21: Claude KANON-NEXT 19.11.2026 on C80 620R20: four RELEASED High donors on 620R19 merged (Themo sensor
// links, closed WC hatch, island AEG oven + Dometic D50, 2015 RK board +94 mm with the R20 T110 VIEMARI nodes kept).
// R21 plus S2/VP1 and owner review K1/K2/K5/K6/K7/K9. WORK_TEST/HOST_HOLD, physical acceptance remains separate.
const C80_620R22_OWNER_REVIEW_WORK_TEST_CANDIDATE = {
  id: 'c80-620r22-r21-s2vp1-k1k2k5k6k7k9-20261119',
  label: 'C80 620R22 - S2/VP1, viemärit, itäseinä, pistorasia, uuni, ILP ja kaappien jaot - 19.11.2026 WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-620r22-r21-s2vp1-k1k2k5k6k7k9-20261119.glb`,
  objectKey: 'work-test/c80-620r22-r21-s2vp1-k1k2k5k6k7k9-20261119.glb',
  expectedSize: 61267668,
  expectedSha256: '20beae53cd85b87beffc7afea8f22494b4c15eec8ddaf07eeca9bf5455ef8533',
} as const satisfies PrivateWorkTestCandidate;

const C80_620R21_R20_PLUS_R19_DONORS_WORK_TEST_CANDIDATE = {
  id: 'c80-620r21-r20-plus-r19-donors-20261119',
  label: 'C80 620R21 - 620R20 + Themo-anturilinkit, WC-huoltoluukku kiinni, saarekkeen AEG-uuni ja Dometic D50, RK-keskus +94 mm - 19.11.2026 WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-620r21-r20-plus-r19-donors-20261119.glb`,
  objectKey: 'work-test/c80-620r21-r20-plus-r19-donors-20261119.glb',
  expectedSize: 59878620,
  expectedSha256: '0655896b613563f893a806c8e997d199e91640dfc98c14f1fea759e7e3433d4e',
} as const satisfies PrivateWorkTestCandidate;

// C80 620R20: Claude KANON-NEXT 19.11.2026 on C80 620R19: six RELEASED High donors on 620R19 merged (T110 VIEMARI
// names, ILP feet and refrigerant duct, AV1 casing, VM20 valves, S1 Croma/AS-9000 shower, Savo I-7603 identity).
const C80_620R20_ALL_R19_DONORS_WORK_TEST_CANDIDATE = {
  id: 'c80-620r20-all-r19-donors-20261119',
  label: 'C80 620R20 - 620R19 + T110 viemäri, ILP-jalat ja kouru, ÄV1-kotelo, VM20, S1 Croma/AS-9000, Savo I-7603 - 19.11.2026 WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-620r20-all-r19-donors-20261119.glb`,
  objectKey: 'work-test/c80-620r20-all-r19-donors-20261119.glb',
  expectedSize: 59438968,
  expectedSha256: '55c74663cce04af482885b1ae4bf099327a282139e96a40ae24492e32767c422',
} as const satisfies PrivateWorkTestCandidate;

// C80 620R19: Claude KANON-NEXT 18.11.2026 on C80 620R18: RELEASED High donors on 620R18 merged (ILP stand with
// four legs H1811-1; 674R18 PA2 1F hot riser in the wall and terrace L-step west wall).
const C80_620R19_ILP4_PA2_LSTEP_DONORS_WORK_TEST_CANDIDATE = {
  id: 'c80-620r19-ilp4-pa2-lstep-donors-20261118',
  label: 'C80 620R19 - 620R18 + ILP-teline 4 jalkaa, PA2 lämminvesinousu seinässä, terassin L-askelman länsihaara - 18.11.2026 WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-620r19-ilp4-pa2-lstep-donors-20261118.glb`,
  objectKey: 'work-test/c80-620r19-ilp4-pa2-lstep-donors-20261118.glb',
  expectedSize: 58622172,
  expectedSha256: '868f873288310e66d362ca1afa34d8b54ce1096504ab34b9514c09b4a109a5b4',
} as const satisfies PrivateWorkTestCandidate;

// C80 620R18: Claude KANON-NEXT 18.11.2026 on C80 620R17 after the owner's 00.07 note: bathroom room height
// about 2350 mm (ceiling Z2.430), lights and the measured exhaust valve with it, 2015 Helmi out.
const C80_620R18_BATH_ROOM_HEIGHT_2350_WORK_TEST_CANDIDATE = {
  id: 'c80-620r18-bath-room-height-2350-20261118',
  label: 'C80 620R18 - 620R17 + kylpyhuoneen huonekorkeus 2350 mm, valaisimet ja poistoventtiili katon mukana - 18.11.2026 WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-620r18-bath-room-height-2350-20261118.glb`,
  objectKey: 'work-test/c80-620r18-bath-room-height-2350-20261118.glb',
  expectedSize: 58529876,
  expectedSha256: '5951c731fb8f48b9c8b03ba23f83805883463ad5e8ef91653735517fc266ba6e',
} as const satisfies PrivateWorkTestCandidate;

// C80 620R17: Claude KANON-NEXT 17.11.2026 on C80 620R16 after the owner's 23.21 note: bathroom ceiling without
// the north-wall hole.
const C80_620R17_BATH_CEILING_NO_HOLE_WORK_TEST_CANDIDATE = {
  id: 'c80-620r17-bath-ceiling-no-hole-20261117',
  label: 'C80 620R17 - 620R16 + kylpyhuoneen katto ilman reikää pohjoisseinällä - 17.11.2026 WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-620r17-bath-ceiling-no-hole-20261117.glb`,
  objectKey: 'work-test/c80-620r17-bath-ceiling-no-hole-20261117.glb',
  expectedSize: 58446852,
  expectedSha256: '65813c08e6bdeadad5be4b08177926ca4f96c0f955eb33a58d22bbe9734d70c6',
} as const satisfies PrivateWorkTestCandidate;

// C80 620R16: Claude KANON-NEXT 17.11.2026 on C80 620R15 after the owner's night review (bathroom ceiling always
// visible, 2F WC exhaust one duct for the ceiling valve and the stair-hall wall valve).
const C80_620R16_BATH_CEILING_KSO125_WORK_TEST_CANDIDATE = {
  id: 'c80-620r16-bath-ceiling-kso125-20261117',
  label: 'C80 620R16 - 620R15 + kylpyhuoneen katto aina näkyvissä, 2F WC-poisto yhtenä kanavana kahdelle venttiilille - 17.11.2026 WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-620r16-bath-ceiling-kso125-20261117.glb`,
  objectKey: 'work-test/c80-620r16-bath-ceiling-kso125-20261117.glb',
  expectedSize: 58386412,
  expectedSha256: 'adad0a40ec64d423d2abc720a467125cc5dea2eb498f69fbdfd324a89d71030a',
} as const satisfies PrivateWorkTestCandidate;

// C80 620R15: Claude KANON-NEXT 17.11.2026 on C80 620R14 after the owner's late review (paver spots = contours,
// bathroom ceiling, simple 2F WC exhaust duct, heat-lamp cord along the floor, mirror socket right, TV in line, closet light).
const C80_620R15_OWNER_REVIEW_LATE_WORK_TEST_CANDIDATE = {
  id: 'c80-620r15-owner-review-late-20261117',
  label: 'C80 620R15 - 620R14 + kylpyhuoneen katto, yksinkertainen WC-poisto, johto lattianrajaan, peilikaapin rasia oikealle, TV riviin, vaatehuoneen valaisin, korkeuskäyrät pois laatoista - 17.11.2026 WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-620r15-owner-review-late-20261117.glb`,
  objectKey: 'work-test/c80-620r15-owner-review-late-20261117.glb',
  expectedSize: 58314340,
  expectedSha256: 'a83959e3d859dc81a5214efe8579068166f443496b3d8455e9aef458f462e96d',
} as const satisfies PrivateWorkTestCandidate;

// C80 620R14: Claude KANON-NEXT 17.11.2026 on C80 620R13 after the owner's electrical checklist (balcony heat-lamp
// cord to the outdoor socket, sockets in the 2F WC mirror cabinet and above the fridge-freezer, duplicate soffit light out).
const C80_620R14_OWNER_CHECKLIST_WORK_TEST_CANDIDATE = {
  id: 'c80-620r14-owner-checklist-electrical-20261117',
  label: 'C80 620R14 - 620R13 + parvekkeen lämpövalaisimen johto ulkorasiaan, peilikaapin ja jääkaapin pistorasiat, räystäsvalaisin pois - 17.11.2026 WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-620r14-owner-checklist-electrical-20261117.glb`,
  objectKey: 'work-test/c80-620r14-owner-checklist-electrical-20261117.glb',
  expectedSize: 57891940,
  expectedSha256: '71eff60eafa7744e915d6ec0903d330ab0c8bda637635b4adc375e82d0544297',
} as const satisfies PrivateWorkTestCandidate;

// C80 620R13: Claude KANON-NEXT 17.11.2026 on C80 620R12 after the owner review in the evening (solid IV
// enclosure, store outlet at the facade, solid sauna ceiling, visible closet IV valve, oak-coloured ROOM3 door).
const C80_620R13_OWNER_REVIEW_WORK_TEST_CANDIDATE = {
  id: 'c80-620r13-owner-review-evening-20261117',
  label: 'C80 620R13 - 620R12 + kiinteä IV-kotelo, varaston poisto ulkoseinään ja säle, saunan katto, vaatehuoneen IV-venttiili, ROOM3-ovi tammi - 17.11.2026 WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-620r13-owner-review-evening-20261117.glb`,
  objectKey: 'work-test/c80-620r13-owner-review-evening-20261117.glb',
  expectedSize: 57823964,
  expectedSha256: '7e4a0cd2843355e3abdcd5ce37e6bdee2949763073b1b90e617b64cf781b9f23',
} as const satisfies PrivateWorkTestCandidate;

// C80 620R12: Claude KANON-NEXT 17.11.2026 on C80 620R11 after the owner review of 620R11 (store exhaust
// duct moved to the owner valve point, duplicate valve removed, outdoor unit set on the pavers).
const C80_620R12_OWNER_REVIEW_WORK_TEST_CANDIDATE = {
  id: 'c80-620r12-k10-duct-ilp-grounded-20261117',
  label: 'C80 620R12 - 620R11 + varaston poistokanava omistajan venttiilipisteeseen, tuplaventtiili pois, ilmalämpöpumpun teline laatoitukselle - 17.11.2026 WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-620r12-k10-duct-ilp-grounded-20261117.glb`,
  objectKey: 'work-test/c80-620r12-k10-duct-ilp-grounded-20261117.glb',
  expectedSize: 57740128,
  expectedSha256: '3ce69727f65ddfc90468c13ed4a619b03fca92b194993d10c035db1a0aa387f1',
} as const satisfies PrivateWorkTestCandidate;

// C80 620R11: Claude KANON-NEXT 17.11.2026 on C80 620R10 (K13 IV enclosure split at the partition,
// K10 store exhaust 6 mm below the ceiling, K11 bench ends clear of the side panelling).
const C80_620R11_CLEARANCE_WORK_TEST_CANDIDATE = {
  id: 'c80-620r11-clearance-k13-k10-k11-20261117',
  label: 'C80 620R11 - 620R10 + KPH IV-kotelo irti väliseinästä, varaston venttiili irti katosta, saunan laude irti paneeleista - 17.11.2026 WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-620r11-clearance-k13-k10-k11-20261117.glb`,
  objectKey: 'work-test/c80-620r11-clearance-k13-k10-k11-20261117.glb',
  expectedSize: 57681492,
  expectedSha256: '8632ed927f05e36edf689c44cdef0dc5fac3fc7161c8790cfcb02e2661005b4e',
} as const satisfies PrivateWorkTestCandidate;

const C80_614_OWNER_FIXES2_WORK_TEST_CANDIDATE = {
  id: 'c80-614r10-posts-flush-walls-20261116',
  label: 'C80 614 R10 - D-porras: pylväät käsijohteen tasoon, taustalevy pylväiden yli, yhtenäiset seinät ja katto, eteisen jalkalinjat - 16.11.2026 WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-614r10-posts-flush-walls-20261116.glb`,
  objectKey: 'work-test/c80-614r10-posts-flush-walls-20261116.glb',
  expectedSize: 57364720,
  expectedSha256: '20a7f19e0ee0f2f98ff1aee1ad51a6ba17049c2040c807b2c739c5f8648bd54b',
} as const satisfies PrivateWorkTestCandidate;

// C80 608C: Claude owner fixes 15.11.2026 on C80 602 (switches per drawing,
// 2F WC LED, KSO125 duct, Toshiba outdoor unit, T-collector removed).
const C80_608C_OWNER_FIXES_WORK_TEST_CANDIDATE = {
  id: 'c80-608c-owner-fixes-20261115',
  label: 'C80 608C - katkaisijat piirustuksen mukaan, WC-LED, poistokanava, ILP-ulkoyksikkö - 15.11.2026 WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-608c-owner-fixes-20261115.glb`,
  objectKey: 'work-test/c80-608c-owner-fixes-20261115.glb',
  expectedSize: 56931072,
  expectedSha256: 'eadb96e656174e556c2692953808ce535cf75cee649a137f6627032d3bba4006',
} as const satisfies PrivateWorkTestCandidate;

// C80 602: C80 596 ALL5 + K12 + K09/Themo + K16/K18 with owner K04 2F wall
// switch hosts SW01..SW04. WORK_TEST/HOST_HOLD, no CURRENT/as-built promotion.
const C80_602_ALL5_K04_WORK_TEST_CANDIDATE = {
  id: 'c80-602-all5-k12-k09-k16-k18-k04-20261115',
  label: 'C80 602 - omistajakatselmus K01-K04, K07-K09/Themo, K12, K16, K18 - 15.11.2026 WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-602-all5-k12-k09-k16-k18-k04-20261115.glb`,
  objectKey: 'work-test/c80-602-all5-k12-k09-k16-k18-k04-20261115.glb',
  expectedSize: 56765356,
  expectedSha256: '68022663faeca35955cf2822a34fc531dc6a446bdd4a13bad0169e16ec80bcfc',
} as const satisfies PrivateWorkTestCandidate;

// C80 524 opt-in: D-gable storm downspout presence zones over 518 A-C water
// risers, 512 T110 roof vent and 505 H24. No physical as-built or CURRENT
// promotion. Work-test SHA source only.
const C80_524_RAIN_ZONES_WORK_TEST_CANDIDATE = {
  id: 'c80-524-rain-zones-t110-kvv-20261115',
  label: 'C80 524 - KV-nousut A-C + T110 vesikatolle + sadevesivyöhykkeet - 15.11.2026 WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-524-rain-zones-t110-kvv-20261115.glb`,
  objectKey: 'work-test/c80-524-rain-zones-t110-kvv-20261115.glb',
  expectedSize: 55468056,
  expectedSha256: 'b9b04ba2f9dfc85c4519052ab0fd05e71669ea61fa37e755d85cd438da3df285',
} as const satisfies PrivateWorkTestCandidate;

// Preserve both original R300 review scenes in one immutable GLB.
const C80_R31_R300_WORK_TEST_CANDIDATE = {
  id: 'c80-r31-r300-sc759-sc760-work-test',
  label: 'C80 R31 - NIBE R300, normaali ja huolto - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r31-r300-sc759-sc760-work-test.glb`,
  objectKey: 'work-test/c80-r31-r300-sc759-sc760-work-test.glb',
  expectedSize: 63_630_516,
  expectedSha256: '0ec686edc2c36b1230b81edf7e27237e2ee95b34ac2fe18768519c255ad1ec13',
} as const satisfies PrivateWorkTestCandidate;

// R31 9e0bf34f: whole D (769/770) and 2F (771/772), normal and service, in one immutable GLB.
const C80_R31_9E0B_WORK_TEST_CANDIDATE = {
  id: 'c80-r31-9e0bf34f-d-2f-sc769-sc772-work-test',
  label: 'C80 R31 - koko D ja yläkerta, normaali ja huolto - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r31-9e0bf34f-d-2f-sc769-sc772-work-test.glb`,
  objectKey: 'work-test/c80-r31-9e0bf34f-d-2f-sc769-sc772-work-test.glb',
  expectedSize: 63_833_692,
  expectedSha256: '9e0bf34fd838ddc92be12007412176a8ea449f66644f8876395ac6f659804ec3',
} as const satisfies PrivateWorkTestCandidate;

// R32H c26d99c1: R32 envelope + P6 V8 + K3 hallface; whole D (814/815) and 2F (816/817), normal and service.
const C80_R32H_C26D_WORK_TEST_CANDIDATE = {
  id: 'c80-r32h-c26d99c1-d-2f-sc814-sc817-work-test',
  label: 'C80 R32 - koko D (päädyt, kourut, autokatos) ja yläkerta, normaali ja huolto - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r32h-c26d99c1-d-2f-sc814-sc817-work-test.glb`,
  objectKey: 'work-test/c80-r32h-c26d99c1-d-2f-sc814-sc817-work-test.glb',
  expectedSize: 64_668_060,
  expectedSha256: 'c26d99c11ffef90859ff17cad5edecf7ab22d811baddfa0506794ecdbef6294c',
} as const satisfies PrivateWorkTestCandidate;

// R34 99210ea5: R33 + facades (party wall attic gable, balcony frieze, west gable, north boarding, east brick); whole D (822/823) and 2F (824/825).
const C80_R34_9921_WORK_TEST_CANDIDATE = {
  id: 'c80-r34-99210ea5-d-2f-sc822-sc825-work-test',
  label: 'C80 R34 - koko D ja yläkerta, julkisivut ja palomuuri, normaali ja huolto - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r34-99210ea5-d-2f-sc822-sc825-work-test.glb`,
  objectKey: 'work-test/c80-r34-99210ea5-d-2f-sc822-sc825-work-test.glb',
  expectedSize: 65_219_168,
  expectedSha256: '99210ea517c18cf24fa5f9702abe12ed2a8058a0c606d38b863e19802a270725',
} as const satisfies PrivateWorkTestCandidate;

// R36 71bb9b73 (CLAUDE-SAHKOVERKKO-R36-20261129): R35 + D electrical network (best estimate); 909-912.
const C80_R36_71BB_WORK_TEST_CANDIDATE = {
  id: 'c80-r36-71bb9b73-d-2f-sc909-sc912-work-test',
  label: 'C80 R36 - R35 + D-asunnon sähköverkosto (paras arvio, Talotekniikka) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r36-71bb9b73-d-2f-sc909-sc912-work-test.glb`,
  objectKey: 'work-test/c80-r36-71bb9b73-d-2f-sc909-sc912-work-test.glb',
  expectedSize: 71_942_976,
  expectedSha256: '71bb9b73a96a2fee0003f3e54e845024d25cfdf0d69371e79be06aadf223b264',
} as const satisfies PrivateWorkTestCandidate;

// R38 c27c39e7 (CLAUDE-R38-SAHKO-FLOORFIX-20261129): R36 + rebuilt D network (floor split, 9.2/13.1/4.1); 913-916.
const C80_R38_C27C_WORK_TEST_CANDIDATE = {
  id: 'c80-r38-c27c39e7-d-2f-sc913-sc916-work-test',
  label: 'C80 R38 - D-asunnon sähköverkko, kerrosjako ja puuttuvat pistorasiat (paras arvio, Talotekniikka) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r38-c27c39e7-d-2f-sc913-sc916-work-test.glb`,
  objectKey: 'work-test/c80-r38-c27c39e7-d-2f-sc913-sc916-work-test.glb',
  expectedSize: 72_259_496,
  expectedSha256: 'c27c39e7a574625971f0a16666cdada82318e44bb9524a000a431f80e003696a',
} as const satisfies PrivateWorkTestCandidate;

// R39 a02cef91 (CLAUDE-R39-SAHKO-INVENTAARIO-20261129): R38 + owner review (13.1 existing sockets, island south); 917-920.
const C80_R39_A02C_WORK_TEST_CANDIDATE = {
  id: 'c80-r39-a02cef91-d-2f-sc917-sc920-work-test',
  label: 'C80 R39 - D-asunnon sähköverkko, keittiön pistorasiat korjattu (paras arvio, Talotekniikka) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r39-a02cef91-d-2f-sc917-sc920-work-test.glb`,
  objectKey: 'work-test/c80-r39-a02cef91-d-2f-sc917-sc920-work-test.glb',
  expectedSize: 72_586_176,
  expectedSha256: 'a02cef91529a8ca5a5dd75c14d2a063e6894a2a53c544d3237b2dd0c5a260f41',
} as const satisfies PrivateWorkTestCandidate;

// R40 fcd19db0 (CLAUDE-R40-NAKYMAKATSELMUS-20261129): R39 + galvanized storage duct; 921-924.
// R43 8ff802b8 (CLAUDE-R43-KOURUT-PAADYT-20261129): R42 55974bfd (R41 KP011+T2 + R42 duct) + owner review
// 29.11.2026 (brown gutters, gable triangles, roof vent, coplanar layers, C/B/A storages). WORK_TEST/HOST_HOLD.
const C80_R43_8FF8_WORK_TEST_CANDIDATE = {
  id: 'c80-r43-8ff802b8-d-2f-sc933-sc936-work-test',
  label: 'C80 R43 - ruskeat kourut, päätykolmiot, kattoputki, C/B/A-ulkovarastot (paras arvio) + R41 tikkaat/T2 + R42 kanava - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r43-8ff802b8-d-2f-sc933-sc936-work-test.glb`,
  objectKey: 'work-test/c80-r43-8ff802b8-d-2f-sc933-sc936-work-test.glb',
  expectedSize: 73_086_932,
  expectedSha256: '8ff802b8891c4b63d088f192550282163250f88761ac332220c57183e940ab39',
} as const satisfies PrivateWorkTestCandidate;

// R44 621790ad (CLAUDE-R44-QA-ZFIGHT-20261129): R43 8ff802b8 + coplanar surface separation from the model QA
// (owner 29.11.2026 23.38/23.43). WORK_TEST/HOST_HOLD.
// R45 af93f17e (CLAUDE-C3-R45-TUPLAT-20261130): R44 without the raster Savo keypad decal (owner 30.11.2026 18.37:
// the clean vector panel is wanted). WORK_TEST/HOST_HOLD.
// R47 0d43c39c (CLAUDE-C4-R47-JULKISIVUT-1F-20261130): R45 + C/B/A facades duplicated from D (R46 2F by GPT6,
// R47 1F), owner 30.11.2026 18.45. WORK_TEST/HOST_HOLD.
// R60 511d65c5 (GPT6-SOL-R60-VISIBLE-20261201): R59 + six visible technical/ceiling fixes. WORK_TEST/HOST_HOLD.
const C80_R60_511D_WORK_TEST_CANDIDATE = {
  id: 'c80-r60-511d65c5-d-2f-sc1005-sc1008-work-test',
  label: 'C80 R60 - talotekniikan ja D1F-katon näkyvät korjaukset + R59 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r60-511d65c5-d-2f-sc1005-sc1008-work-test.glb`,
  objectKey: 'work-test/c80-r60-511d65c5-d-2f-sc1005-sc1008-work-test.glb',
  expectedSize: 75_506_000,
  expectedSha256: '511d65c531a633554080613eea775c2d910641e759e30b7b72b151469b1c121c',
} as const satisfies PrivateWorkTestCandidate;

// R61 7623243b: R60 with the IV2 ceiling penetration and 2F cable clearances. WORK_TEST/HOST_HOLD.
const C80_R61_7623_WORK_TEST_CANDIDATE = {
  id: 'c80-r61-7623243b-d-2f-sc1009-sc1012-work-test',
  label: 'C80 R61 - IV2-kattoläpivienti ja 2F-kaapelireitit - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r61-7623243b-d-2f-sc1009-sc1012-work-test.glb`,
  objectKey: 'work-test/c80-r61-7623243b-d-2f-sc1009-sc1012-work-test.glb',
  expectedSize: 75_676_016,
  expectedSha256: '7623243b0f1c3deb347cc2b2245e23f72df74035423258edf183bd8f2060ad27',
} as const satisfies PrivateWorkTestCandidate;

// R101: one private WORK_TEST candidate. Only the R101 view receipt exposes scenes.
const C80_R101_7B53_WORK_TEST_CANDIDATE = {
  id: 'c80-r101-7b5370f0-d-2f-sc4201-sc4204-work-test',
  label: 'C80 R101 - D:n keittiö, sauna ja ovet - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r101-7b5370f0-d-2f-sc4201-sc4204-work-test.glb`,
  objectKey: 'work-test/c80-r101-7b5370f0-d-2f-sc4201-sc4204-work-test.glb',
  expectedSize: 81_322_484,
  expectedSha256: '7b5370f0c10b2883df5690464e5b6dc628c9115d8d3633180d38d2914b7a8740',
} as const satisfies PrivateWorkTestCandidate;

// R108: R107 + owner eave photo 6.12.2026 22.17 and Sol V16-V20. WORK_TEST/HOST_HOLD.
const C80_R108_D2B2_WORK_TEST_CANDIDATE = {
  id: 'c80-r108-d2b2d5c1-d-2f-sc10801-sc10804-work-test',
  label: 'C80 R108 - räystäs, maasto, V16-V20 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r108-d2b2d5c1-d-2f-sc10801-sc10804-work-test.glb`,
  objectKey: 'work-test/c80-r108-d2b2d5c1-d-2f-sc10801-sc10804-work-test.glb',
  expectedSize: 93_001_464,
  expectedSha256: 'd2b2d5c13e1c1f2eb346d94db0b550562243d68890e5ac076ab1df3a154966c7',
} as const satisfies PrivateWorkTestCandidate;

// R109: R108 + owner 7.12.2026 00.24 (plinth is a rectangle) and feedback re-check. WORK_TEST/HOST_HOLD.
const C80_R109_51E0_WORK_TEST_CANDIDATE = {
  id: 'c80-r109-51e08956-d-2f-sc10901-sc10904-work-test',
  label: 'C80 R109 - sokkeli suorakaide, palautteet - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r109-51e08956-d-2f-sc10901-sc10904-work-test.glb`,
  objectKey: 'work-test/c80-r109-51e08956-d-2f-sc10901-sc10904-work-test.glb',
  expectedSize: 93_028_792,
  expectedSha256: '51e089566f8ade83e2b388dfecea5e0d2d23d194c6a4db2f52ae86d51a614bf4',
} as const satisfies PrivateWorkTestCandidate;

// R110: R109 + owner 7.12.2026 15.44 (gutter wells reconciled with the technical view). WORK_TEST/HOST_HOLD.
const C80_R110_50CB_WORK_TEST_CANDIDATE = {
  id: 'c80-r110-50cbc49a-d-2f-sc11001-sc11004-work-test',
  label: 'C80 R110 - rännikaivot ja talotekniikka - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r110-50cbc49a-d-2f-sc11001-sc11004-work-test.glb`,
  objectKey: 'work-test/c80-r110-50cbc49a-d-2f-sc11001-sc11004-work-test.glb',
  expectedSize: 93_321_408,
  expectedSha256: '50cbc49a4428e17a6ed9d5476e95ea051cc645f8e513b28e6c22bf3eccc129b3',
} as const satisfies PrivateWorkTestCandidate;

// R111: R110 + owner 7.12.2026 16.44 (round downpipe bends, brown band to the D brick pier). WORK_TEST/HOST_HOLD.
const C80_R111_9FFE_WORK_TEST_CANDIDATE = {
  id: 'c80-r111-9ffeb5b1-d-2f-sc11101-sc11104-work-test',
  label: 'C80 R111 - syöksyjen mutkat, ruskea nauha päätyyn - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r111-9ffeb5b1-d-2f-sc11101-sc11104-work-test.glb`,
  objectKey: 'work-test/c80-r111-9ffeb5b1-d-2f-sc11101-sc11104-work-test.glb',
  expectedSize: 93_668_860,
  expectedSha256: '9ffeb5b11832aaec949d4d5ef7e12a90c1f59394ec569aa025c1d18867d1aa70',
} as const satisfies PrivateWorkTestCandidate;

// R112: R111 + owner 7.12.2026 17.27 (one wall-top logic N/S, ladders, C brick). WORK_TEST/HOST_HOLD.
const C80_R112_D369_WORK_TEST_CANDIDATE = {
  id: 'c80-r112-d369a2ea-d-2f-sc11201-sc11204-work-test',
  label: 'C80 R112 - seinän yläpää, tikkaat, C:n tiili - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r112-d369a2ea-d-2f-sc11201-sc11204-work-test.glb`,
  objectKey: 'work-test/c80-r112-d369a2ea-d-2f-sc11201-sc11204-work-test.glb',
  expectedSize: 93_749_124,
  expectedSha256: 'd369a2ea7e2bd45b43ecc044c7f3e33b3ba1d688cea775cbdfdc4563dfd8ddae',
} as const satisfies PrivateWorkTestCandidate;

// R113: R112 + owner 7.12.2026 18.01 (thinned eave, soffit ~6.10 at the wall). WORK_TEST/HOST_HOLD.
const C80_R113_8F67_WORK_TEST_CANDIDATE = {
  id: 'c80-r113-8f67998d-d-2f-sc11301-sc11304-work-test',
  label: 'C80 R113 - räystäs ohennettu - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r113-8f67998d-d-2f-sc11301-sc11304-work-test.glb`,
  objectKey: 'work-test/c80-r113-8f67998d-d-2f-sc11301-sc11304-work-test.glb',
  expectedSize: 94_043_004,
  expectedSha256: '8f67998d17913f4646a8a837c6fd1e71d61cc4c70e47cd5141cc53ba0eb930a7',
} as const satisfies PrivateWorkTestCandidate;

// R113L: lossless repack of R113 8f67998d, owner 7.12.2026 18.31. WORK_TEST/HOST_HOLD.
const C80_R113L_C8CD_WORK_TEST_CANDIDATE = {
  id: 'c80-r113l-c8cdb8e4-d-2f-sc11301-sc11304-lossless-work-test',
  label: 'C80 R113L - R113 häviötön uudelleenpakkaus - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r113l-c8cdb8e4-d-2f-sc11301-sc11304-lossless-work-test.glb`,
  objectKey: 'work-test/c80-r113l-c8cdb8e4-d-2f-sc11301-sc11304-lossless-work-test.glb',
  expectedSize: 80_816_756,
  expectedSha256: 'c8cdb8e43dbe712c679cda7e58fcfd2d9f4bd0a3ce4532c78ed77cb575fc0ae1',
} as const satisfies PrivateWorkTestCandidate;

// R114: R113L + owner 7.12.2026 22.00 (north upper zone same rhythm as the lower row, brown band ~3 boards). WORK_TEST/HOST_HOLD.
const C80_R114_88BF_WORK_TEST_CANDIDATE = {
  id: 'c80-r114-88bf656a-d-2f-sc11401-sc11404-work-test',
  label: 'C80 R114 - pohjoisen yläosa samaan pystylautarytmiin - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r114-88bf656a-d-2f-sc11401-sc11404-work-test.glb`,
  objectKey: 'work-test/c80-r114-88bf656a-d-2f-sc11401-sc11404-work-test.glb',
  expectedSize: 80_940_728,
  expectedSha256: '88bf656af9848611a34eae8e3c1404ad43f869f1a90658d450a82e1aa8e6bcbd',
} as const satisfies PrivateWorkTestCandidate;

// R115: R114 + owner 7.12.2026 22.07 (north inter-floor band 2.15-2.65, entry recess ceiling ~2.12). WORK_TEST/HOST_HOLD.
const C80_R115_EEA3_WORK_TEST_CANDIDATE = {
  id: 'c80-r115-eea32692-d-2f-sc11501-sc11504-work-test',
  label: 'C80 R115 - pohjoisen välikaista ja sisäänkäyntisyvennys - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r115-eea32692-d-2f-sc11501-sc11504-work-test.glb`,
  objectKey: 'work-test/c80-r115-eea32692-d-2f-sc11501-sc11504-work-test.glb',
  expectedSize: 81_073_392,
  expectedSha256: 'eea32692661543237237077008b9e069116bee1162841a0ec1768bafcd7fef4d',
} as const satisfies PrivateWorkTestCandidate;

// R116: R115 + owner 7.12.2026 22.57 (north continuity, recess ceiling, storage doors, gable brick returns). WORK_TEST/HOST_HOLD.
const C80_R116_0D7D_WORK_TEST_CANDIDATE = {
  id: 'c80-r116-0d7d6365-d-2f-sc11601-sc11604-work-test',
  label: 'C80 R116 - pohjoisen jatkuvuus, syvennys ja päätytiili - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r116-0d7d6365-d-2f-sc11601-sc11604-work-test.glb`,
  objectKey: 'work-test/c80-r116-0d7d6365-d-2f-sc11601-sc11604-work-test.glb',
  expectedSize: 81_261_520,
  expectedSha256: '0d7d63655b963a3c4a1b8a50c85a9d663a89319025870796becfa985961085de',
} as const satisfies PrivateWorkTestCandidate;

// R117: R116 + owner 7.12.2026 23.33 (unified north skin, gable brick ends, KIV100 dark metal, storage doors, swan-neck, ladders). WORK_TEST/HOST_HOLD.
const C80_R117_4CD1_WORK_TEST_CANDIDATE = {
  id: 'c80-r117-4cd15f21-d-2f-sc11701-sc11704-work-test',
  label: 'C80 R117 - yhtenäinen pohjoisjulkisivu ja tiilipäädyt - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r117-4cd15f21-d-2f-sc11701-sc11704-work-test.glb`,
  objectKey: 'work-test/c80-r117-4cd15f21-d-2f-sc11701-sc11704-work-test.glb',
  expectedSize: 81_961_568,
  expectedSha256: '4cd15f212973b9354924f59d783d509dd707f17201d6ea8432344c49c7925611',
} as const satisfies PrivateWorkTestCandidate;

// R118: R117 + H-R112-3 8.12.2026 (D2F balcony glazing junctions: lower rail, transparent band, posts, top track). WORK_TEST/HOST_HOLD.
const C80_R118_6162_WORK_TEST_CANDIDATE = {
  id: 'c80-r118-61628200-d-2f-sc11801-sc11804-work-test',
  label: 'C80 R118 - D:n parvekelasituksen liitokset - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r118-61628200-d-2f-sc11801-sc11804-work-test.glb`,
  objectKey: 'work-test/c80-r118-61628200-d-2f-sc11801-sc11804-work-test.glb',
  expectedSize: 82_018_916,
  expectedSha256: '616282004cf6c3d1a50877374fd224556e50c1bae00c79a93a9b3da395cc72cd',
} as const satisfies PrivateWorkTestCandidate;

// R119: R118 + owner 8.12.2026 00.54 (balcony glazing junctions C/B/A as D). WORK_TEST/HOST_HOLD.
const C80_R119_272E_WORK_TEST_CANDIDATE = {
  id: 'c80-r119-272eb14d-d-2f-sc11901-sc11904-work-test',
  label: 'C80 R119 - parvekelasitusten liitokset D/C/B/A - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r119-272eb14d-d-2f-sc11901-sc11904-work-test.glb`,
  objectKey: 'work-test/c80-r119-272eb14d-d-2f-sc11901-sc11904-work-test.glb',
  expectedSize: 82_106_464,
  expectedSha256: '272eb14d29742765956919a00f73fefc838882ea1cbc3ea14310359eac75e604',
} as const satisfies PrivateWorkTestCandidate;

// R187: R176 + KPH 80/1935 (R177) + kitchen socket (R178) + MJ79 Exxact (R179) + photo fits R180-R186 + D electrical fixture visuals (R187) (Claude 14.12.2026). WORK_TEST/HOST_HOLD.
const C80_R187_3A42_WORK_TEST_CANDIDATE = {
  id: 'c80-r187-3a42d9e5-v12a-d-sahkokalusteet-vq-sc18701-sc18704-work-test',
  label: 'C80 R187 - V12A KPH 80/1935 + pistorasiat + kuvasovitukset + sähkökalusteiden ulkoasu - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r187-3a42d9e5-v12a-d-sahkokalusteet-vq-sc18701-sc18704-work-test.glb`,
  objectKey: 'work-test/c80-r187-3a42d9e5-v12a-d-sahkokalusteet-vq-sc18701-sc18704-work-test.glb',
  expectedSize: 70_451_884,
  expectedSha256: '3a42d9e5d87eebb61809989dad935294f9020f68a92326758e1c39ba9d85f82c',
} as const satisfies PrivateWorkTestCandidate;

// R188t: R188r + ET-JATKO21 K1-K8 (via R188t), ovilehti/lattianauhat, ET-JATKO22-valokuvakorjaukset, keittion valaisimet, K9-kaiteen peruutus; Claude 22.12.2026. WORK_TEST/HOST_HOLD.
const C80_R188T_CC46_WORK_TEST_CANDIDATE = {
  id: 'c80-r188t-cc46a1ca-eteinen-reunaviivat-valokuvat-sc18881-sc18884-work-test',
  label: 'C80 R188t - eteinen: katselmus K1-K8, reunaviivat ja valokuvavertailu - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r188t-cc46a1ca-eteinen-reunaviivat-valokuvat-sc18881-sc18884-work-test.glb`,
  objectKey: 'work-test/c80-r188t-cc46a1ca-eteinen-reunaviivat-valokuvat-sc18881-sc18884-work-test.glb',
  expectedSize: 91_097_932,
  expectedSha256: 'cc46a1cab4f510b1da870893d533cf670e5b31831c65c8b18ad6adf2d244f04b',
} as const satisfies PrivateWorkTestCandidate;

// R188u: R188t-sisalto + portaikon L-lista, rakenteiden sisainen talotekniikka pois perusnakymasta, ILP sisa-/ulkoyksikko valokuvista ja SVM-14016:sta, omistajan R188t-katselmuksen 13 korjausta; Claude 22.12.2026. WORK_TEST/HOST_HOLD.
const C80_R188U_7EA2_WORK_TEST_CANDIDATE = {
  id: 'c80-r188u-7ea2d43a-portaikko-ilp-katselmus-sc18885-sc18888-work-test',
  label: 'C80 R188u - portaikko, ILP ja R188t-katselmuksen korjaukset - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r188u-7ea2d43a-portaikko-ilp-katselmus-sc18885-sc18888-work-test.glb`,
  objectKey: 'work-test/c80-r188u-7ea2d43a-portaikko-ilp-katselmus-sc18885-sc18888-work-test.glb',
  expectedSize: 93_122_752,
  expectedSha256: '7ea2d43ae914bfdc92e98dd6d9ae8d0dd0473a2ff1a17d3f1a2caa989672027a',
} as const satisfies PrivateWorkTestCandidate;

// R188v: R188v-sisalto + ILP-ulkoyksikon ritila/putkikansi ja sisayksikon sivuprofiili SVM-14016-mittapiirustuksen paallekkaisvertailusta (T48-T50); R188v: rakenteiden sisainen talotekniikka pois perusnakymasta, ILP sisa-/ulkoyksikko valokuvista ja SVM-14016:sta, omistajan R188t-katselmuksen 13 korjausta; Claude 22.12.2026. WORK_TEST/HOST_HOLD.
const C80_R188V_94CA_WORK_TEST_CANDIDATE = {
  id: 'c80-r188v-94cacfa6-portaikko-ilp-piirustus-sc18889-sc18892-work-test',
  label: 'C80 R188v - R188u + ILP mittapiirustuksen mukaan (ritila, putkikansi, sisayksikon profiili) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r188v-94cacfa6-portaikko-ilp-piirustus-sc18889-sc18892-work-test.glb`,
  objectKey: 'work-test/c80-r188v-94cacfa6-portaikko-ilp-piirustus-sc18889-sc18892-work-test.glb',
  expectedSize: 93_605_888,
  expectedSha256: '94cacfa641216da54752d0aaa7ecc4668d81caf9bc7dbeefc89863c37c901d3b',
} as const satisfies PrivateWorkTestCandidate;

// R188w: R188v-sisalto + omistajan R188v-katselmuksen korjaukset T51-T59 (ILP-ulkokotelo ja putket, telineen jalat, tolpat 55 mm ja viistot, viivat, 2F-lattian reika); Claude 22.12.2026. WORK_TEST/HOST_HOLD.
const C80_R188W_0D3D_WORK_TEST_CANDIDATE = {
  id: 'c80-r188w-0d3d8d11-portaikko-ilp-katselmus2-sc18893-sc18896-work-test',
  label: 'C80 R188w - R188v + omistajan R188v-katselmuksen korjaukset (ILP-kotelo, teline, tolpat, viivat) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r188w-0d3d8d11-portaikko-ilp-katselmus2-sc18893-sc18896-work-test.glb`,
  objectKey: 'work-test/c80-r188w-0d3d8d11-portaikko-ilp-katselmus2-sc18893-sc18896-work-test.glb',
  expectedSize: 93_648_500,
  expectedSha256: '0d3d8d11292e47943ecc179b2a699081bd4cfc99d268c6c4c4c48aa4c247a795',
} as const satisfies PrivateWorkTestCandidate;

// R188x: R188w-sisalto + omistajan mitat 22.12.: eteisen lansiseina, syvennys ja otsa +200 mm (X2505), paaovi +220, ikkuna/ILP +240, venttiili 004 +170, portaiden nousut tasattu, katon reika suljettu; BIN-dedup (indeksit ennallaan); Claude 22.12.2026. WORK_TEST/HOST_HOLD.
const C80_R188X_F636_WORK_TEST_CANDIDATE = {
  id: 'c80-r188x-f63692be-eteinen-portaikko-mitat-sc18897-sc18900-work-test',
  label: 'C80 R188x - R188w + eteisen lansiseina, syvennys/otsa, paaovi ja ikkuna omistajan mittojen mukaan, katon reika - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r188x-f63692be-eteinen-portaikko-mitat-sc18897-sc18900-work-test.glb`,
  objectKey: 'work-test/c80-r188x-f63692be-eteinen-portaikko-mitat-sc18897-sc18900-work-test.glb',
  expectedSize: 90_582_936,
  expectedSha256: 'f63692bea567de7588b6d26dc94315e97f2ae7b5fc25fd636166f92eeafd4435',
} as const satisfies PrivateWorkTestCandidate;

// R188y: R188x-sisalto + omistajan ulkomittasarja 190+955+200+1655+710 sovitettuna runkoon (X229..6250 = 6020): pohjoissyvennys +240 mm (nurkat X2595/X6305), ulko-ovi +20, ulkoyksikko/ritilat/putkikotelo +240, runko ennallaan; Claude 22.12.2026. WORK_TEST/HOST_HOLD.
const C80_R188Y_AE08_WORK_TEST_CANDIDATE = {
  id: 'c80-r188y-ae08103d-pohjoissyvennys-ulkomitat-sc18901-sc18904-work-test',
  label: 'C80 R188y - R188x + pohjoissyvennys omistajan ulkomittasarjan mukaan, runko ennallaan - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r188y-ae08103d-pohjoissyvennys-ulkomitat-sc18901-sc18904-work-test.glb`,
  objectKey: 'work-test/c80-r188y-ae08103d-pohjoissyvennys-ulkomitat-sc18901-sc18904-work-test.glb',
  expectedSize: 91_662_228,
  expectedSha256: 'ae08103d855b558714b0de1df4b76cc667dce71fb2dd8abd7d1fd065325a4e30',
} as const satisfies PrivateWorkTestCandidate;

// R188z: R188y-sisalto + omistajan 11 kohdan katselmus 22.12.: varaston ja paadyn pystylaudoitus jatkuvaksi, pohjoissyvennyksen julkisivu yhdeksi lautakerrokseksi, sisaventtiilit ulkoritiloiden kohdalle, nissin jalkalista ja reika, reunalista puunvarinen, uuni kaapiston tasoon, hana valokuvan mukaan, ikkunaraot; Claude 22.12.2026. WORK_TEST/HOST_HOLD.
const C80_R188Z_6A1A_WORK_TEST_CANDIDATE = {
  id: 'c80-r188z-6a1a9b2a-katselmus11-sc18905-sc18908-work-test',
  label: 'C80 R188z - R188y + omistajan 11 kohdan katselmus: laudoitukset, julkisivu, venttiilit, uuni, nissi, hana, ikkunaraot - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r188z-6a1a9b2a-katselmus11-sc18905-sc18908-work-test.glb`,
  objectKey: 'work-test/c80-r188z-6a1a9b2a-katselmus11-sc18905-sc18908-work-test.glb',
  expectedSize: 92_162_020,
  expectedSha256: '6a1a9b2ae40b427d60a6ead94763a8713578a6d8f43f17f7ceba6a0fa31d04f5',
} as const satisfies PrivateWorkTestCandidate;

// R189a: R188z-sisalto + omistajan tuotantokatselmus 23.12.: portaan valkoinen sivuseina yhtenaiseksi portaan alareunasta nissin vinokattoon (nissi auki), WC-oven viereisen seinan 20 mm pykala pois; Claude 23.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189A_940D_WORK_TEST_CANDIDATE = {
  id: 'c80-r189a-940de93c-tuotantokatselmus-sc18909-sc18912-work-test',
  label: 'C80 R189a - R188z + portaan valkoinen sivuseina yhtenaiseksi, WC-seinan pykala pois (omistajan tuotantokatselmus) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189a-940de93c-tuotantokatselmus-sc18909-sc18912-work-test.glb`,
  objectKey: 'work-test/c80-r189a-940de93c-tuotantokatselmus-sc18909-sc18912-work-test.glb',
  expectedSize: 92_207_756,
  expectedSha256: '940de93cedde8b5d239895fdb5037cea29ebd517cf10f0c98d164dab9477e426',
} as const satisfies PrivateWorkTestCandidate;

// R189b: R189a-sisalto + nissin reunat 23.12.: portaan sivuseinan kiila nissin aukon reunaan X2505, kiilan alapinta tumma; Claude 23.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189B_3DCB_WORK_TEST_CANDIDATE = {
  id: 'c80-r189b-3dcbdb5b-nissin-reunat-sc18913-sc18916-work-test',
  label: 'C80 R189b - R189a + nissin reunat: portaan sivuseina aukon reunaan, alapinta tumma - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189b-3dcbdb5b-nissin-reunat-sc18913-sc18916-work-test.glb`,
  objectKey: 'work-test/c80-r189b-3dcbdb5b-nissin-reunat-sc18913-sc18916-work-test.glb',
  expectedSize: 92_252_492,
  expectedSha256: '3dcbdb5bf1b3a69eb4d052bef654ad1c053bf83dce8cd4fd4e3b5a587d35bb2a',
} as const satisfies PrivateWorkTestCandidate;

// R189c: R189b-sisalto + Miele H 2265-1 BP ohjauspaneeli 23.12.: lasi/nupit valmistajan FBX, nayttoikkuna ja < OK > -viivat valmistajan DWG, symbolit/numerot arvio valokuvasta; Claude 23.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189C_39AE_WORK_TEST_CANDIDATE = {
  id: 'c80-r189c-39ae71c5-uunin-paneeli-sc18917-sc18920-work-test',
  label: 'C80 R189c - R189b + Miele-uunin ohjauspaneeli valmistajan CAD:n (FBX+DWG) ja valokuvan mukaan - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189c-39ae71c5-uunin-paneeli-sc18917-sc18920-work-test.glb`,
  objectKey: 'work-test/c80-r189c-39ae71c5-uunin-paneeli-sc18917-sc18920-work-test.glb',
  expectedSize: 92_349_112,
  expectedSha256: '39ae71c5575e8b2700f5f7c2022f4fcba01bcb081bde1bf7156b259fa89565fe',
} as const satisfies PrivateWorkTestCandidate;

// R189d: R189c-sisalto + omistajan tuotantokatselmus 23.12. osa 1: kello keskelle nayttoa, saarekkeen taso tumma, otekisko pois, kytkinrasian normaalit, CB-syoksyrannit ja ylemmat rannit; Claude 23.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189D_990A_WORK_TEST_CANDIDATE = {
  id: 'c80-r189d-990acc58-katselmus1-sc18921-sc18924-work-test',
  label: 'C80 R189d - R189c + katselmus 23.12.: kello keskelle, saareke tumma, otekisko pois, kytkinrasian varjostus, syoksyrannit ja rannit - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189d-990acc58-katselmus1-sc18921-sc18924-work-test.glb`,
  objectKey: 'work-test/c80-r189d-990acc58-katselmus1-sc18921-sc18924-work-test.glb',
  expectedSize: 93_557_696,
  expectedSha256: '990acc58aca33a519e6949a5f0e21f05709843349c7663960aae7c71d911943e',
} as const satisfies PrivateWorkTestCandidate;

// R189e: R189d-sisalto + omistajan tuotantokatselmus 23.12. osa 2: kattovalot kattoon, KIV-kuvut umpiosa alas, saarekkeen pistorasia, 5 valokatkaisijaa (arvio), kynnys -> sauma, 1F ikkunarako, ikkunoiden valkkyminen, lasit lapinakyvammiksi; Claude 23.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189E_12AA_WORK_TEST_CANDIDATE = {
  id: 'c80-r189e-12aa8820-katselmus2-sc18925-sc18928-work-test',
  label: 'C80 R189e - R189d + katselmus 23.12. osa 2: valot kattoon, KIV-kuvut, saarekkeen pistorasia, 5 valokatkaisijaa, kynnys, ikkunarako, valkkyminen, lasit - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189e-12aa8820-katselmus2-sc18925-sc18928-work-test.glb`,
  objectKey: 'work-test/c80-r189e-12aa8820-katselmus2-sc18925-sc18928-work-test.glb',
  expectedSize: 94_303_196,
  expectedSha256: '12aa8820cb66e7cf9da77cb8fcbb9b449ca9343811faa726fa50aa66430d1ffe',
} as const satisfies PrivateWorkTestCandidate;

// R189f: R189e-sisalto + omistajan katselmus 23.12. ilta: syoksytorvien taite kuten luoteiskulmassa, CB-etelan suppilo, C-B-pohjoisliitos lyhyella torvella, ruskeat listat ovien alle, WC-katkaisin lansiseinalle, parvekeoven sisakahva = ulkokahva, saarekkeen pistorasia valokuvan mukaan, porrassyvennyksen rako; Claude 23.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189F_FD08_WORK_TEST_CANDIDATE = {
  id: 'c80-r189f-fd08aa42-katselmus3-sc18929-sc18932-work-test',
  label: 'C80 R189f - R189e + katselmus 23.12. ilta: syoksytorvet yhtenaisiksi, C-B-liitos, ruskeat listat, WC-katkaisin, parvekeoven kahva, saarekkeen pistorasia, porrassyvennys - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189f-fd08aa42-katselmus3-sc18929-sc18932-work-test.glb`,
  objectKey: 'work-test/c80-r189f-fd08aa42-katselmus3-sc18929-sc18932-work-test.glb',
  expectedSize: 94_685_720,
  expectedSha256: 'fd08aa4275209d790d96a3f2d3b0ae26c70b426eac71e9852679887f249fa6b3',
} as const satisfies PrivateWorkTestCandidate;

// ZZNOTE: YYNOTE-sisalto + D-TATE-SOVITUS-2612 ja D-PERUSNAKYMA-2612 (1,2,3) + ikkunamoduuli v13 kaikkiin 8 aukkoon (vanhat ikkunaosat pois, seina-aukot karmien mukaan, terassi-ikkunan alla ei syvennysta omistaja 27.12.); vanha scenehistoria tyhjennetty indeksit sailyttaen (omistaja 26.12.), oletusscene 1422; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189G_D774_WORK_TEST_CANDIDATE = {
  id: 'c80-r189g-d7740128-ikkunat-sc18946-sc18949-work-test',
  label: 'C80 R189g - R189f + takapihan tasot, perusnakyma ja uudet ikkunamoduulit (v13) kaikkiin 8 ikkuna-aukkoon - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189g-d7740128-ikkunat-sc18946-sc18949-work-test.glb`,
  objectKey: 'work-test/c80-r189g-d7740128-ikkunat-sc18946-sc18949-work-test.glb',
  expectedSize: 81_520_748,
  expectedSha256: 'd774012892c39a5021fd60f3a85cd849159112a0aac6dabf7e444a86198db1b0',
} as const satisfies PrivateWorkTestCandidate;

// R189h: R189g-pohja (sama ketju) + ikkunamoduuli v15: ulkopuoli v13 (omistajan ulkomitat 26.12.), sisapuoli omistajan sisamitoin 27.12. (valkoinen sisalista 20 mm 5 mm seinan edessa, syvennys 15 mm 30 mm listan takana, puite 60 mm 15 mm listan takana, lasi 25 mm puitteen takana, saleikon puolella valkoinen luukku 250 mm) isoihin ikkunoihin; verhouksen aukot tasan karmin ulkoreunaan; saunat ja sijainnit kuten R189g; vanha scenehistoria tyhjennetty indeksit sailyttaen; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189H_FDBC_WORK_TEST_CANDIDATE = {
  id: 'c80-r189h-fdbcf55d-ikkunaprofiili-sc18950-sc18953-work-test',
  label: 'C80 R189h - R189g + ikkunoiden sisäpuoli omistajan mitoin (sisälista, syvennys, puite, lasi), verhous tasan karmiin - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189h-fdbcf55d-ikkunaprofiili-sc18950-sc18953-work-test.glb`,
  objectKey: 'work-test/c80-r189h-fdbcf55d-ikkunaprofiili-sc18950-sc18953-work-test.glb',
  expectedSize: 81_438_988,
  expectedSha256: 'fdbcf55d0c0717205e76c088c293a55e66895dc5bc127e1e224cc5092326caf7',
} as const satisfies PrivateWorkTestCandidate;

// ZZNOTE: YYNOTE-pohja (sama ketju) + ikkunamoduuli v16: ruskean karmin otsa 45 mm verhouslaudan takana kaikissa isoissa ikkunoissa ja saunoissa (omistajan terassimitta 26.12.), aukon reunat valkoisella lautapinnalla; 2F ikkunat 45,5 mm itaan (omistaja 27.12.: valkoisesta seinasta keittion ikkunalistaan 62 cm, laatat 60, poyta 59); luukun L-kahva ja kaksi lukkolevya puitteessa (omistajan kuvat 1.11.2026); terassi-ikkunan alle jatkuva verhous; terassi-ikkunan sisalista seinaan (Y 220); keittion paluuseinan laatat 60 cm; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189I_B446_WORK_TEST_CANDIDATE = {
  id: 'c80-r189i-b4463760-ikkunasovitus-sc18954-sc18957-work-test',
  label: 'C80 R189i - R189h + karmit 45 mm verhouksen taakse, 2F ikkunat 45,5 mm itään, luukun kahva ja lukkolevyt, terassin verhous ja keittiön laatat - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189i-b4463760-ikkunasovitus-sc18954-sc18957-work-test.glb`,
  objectKey: 'work-test/c80-r189i-b4463760-ikkunasovitus-sc18954-sc18957-work-test.glb',
  expectedSize: 81_476_096,
  expectedSha256: 'b44637607f2d13346fdad68636dd7b4ea4c1acb18db6fdecf0b40b0a3324ad37',
} as const satisfies PrivateWorkTestCandidate;

// R189j: R189i-pohja (sama ketju) + ikkunamoduuli v16: ruskean karmin otsa 45 mm verhouslaudan takana kaikissa isoissa ikkunoissa ja saunoissa (omistajan terassimitta 26.12.), aukon reunat valkoisella lautapinnalla; 2F ikkunat 45,5 mm itaan (omistaja 27.12.: valkoisesta seinasta keittion ikkunalistaan 62 cm, laatat 60, poyta 59); luukun L-kahva ja kaksi lukkolevya puitteessa (omistajan kuvat 1.11.2026); terassi-ikkunan alle jatkuva verhous; terassi-ikkunan sisalista seinaan (Y 220); keittion paluuseinan laatat 60 cm; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189J_83A6_WORK_TEST_CANDIDATE = {
  id: 'c80-r189j-83a620c6-astrakorjaus-sc18958-sc18961-work-test',
  label: 'C80 R189j - R189i + parvekeovi (vapaa aukko 855), KIV-kannet putkille, ylä-WC:n poistoventtiili, terassilasin täyte, sisälistat, saunan ja PH/WC:n ovet - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189j-83a620c6-astrakorjaus-sc18958-sc18961-work-test.glb`,
  objectKey: 'work-test/c80-r189j-83a620c6-astrakorjaus-sc18958-sc18961-work-test.glb',
  expectedSize: 82_286_084,
  expectedSha256: '83a620c686ef5049ca23e2b7430f5f281c50a4391ec763ac8c105eef198e47b7',
} as const satisfies PrivateWorkTestCandidate;

// ZZNOTE: YYNOTE-pohja (sama ketju) + Astra D-Y-2712-F/G/H: makuuhuoneiden seinaaukot 2629-3429 ja 3729-4529 (omistajan kuva 22.11., sovitus 800+300+800), lehdet ja helat saranapieliin, alareunat 2766; yla-WC:n peilikaappi (X -67) ja allasryhma (X -69) laattapintaan 6246 (omistajan kuvat 9.-10.11.); saarekkeen normaalinakyman rasia huoltonakyman paikkaan (Y -30,5, Z +95); parvekeoven keskipuitteen ja ylareunan raot suljettu; saunojen sisalistan otsa 5 mm paneelin edessa ja vuoraus paneelipintaan; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189K_132C_WORK_TEST_CANDIDATE = {
  id: 'c80-r189k-132c48b3-astrakorjaus2-sc18962-sc18965-work-test',
  label: 'C80 R189k - R189j + makuuhuoneiden ovet 80+30+80, ylä-WC:n peilikaappi ja allas seinään, saarekkeen rasia, parvekeoven raot, saunan listat - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189k-132c48b3-astrakorjaus2-sc18962-sc18965-work-test.glb`,
  objectKey: 'work-test/c80-r189k-132c48b3-astrakorjaus2-sc18962-sc18965-work-test.glb',
  expectedSize: 85_270_792,
  expectedSha256: '132c48b34b43c9b631f1369e5caa970e2455a854254d6e4041b043a344aad715',
} as const satisfies PrivateWorkTestCandidate;

// R189l: R189k-pohja (sama ketju) + Astra D-Y-2712-F/G/H: makuuhuoneiden seinaaukot 2629-3429 ja 3729-4529 (omistajan kuva 22.11., sovitus 800+300+800), lehdet ja helat saranapieliin, alareunat 2766; yla-WC:n peilikaappi (X -67) ja allasryhma (X -69) laattapintaan 6246 (omistajan kuvat 9.-10.11.); saarekkeen normaalinakyman rasia huoltonakyman paikkaan (Y -30,5, Z +95); parvekeoven keskipuitteen ja ylareunan raot suljettu; saunojen sisalistan otsa 5 mm paneelin edessa ja vuoraus paneelipintaan; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189L_0AA7_WORK_TEST_CANDIDATE = {
  id: 'c80-r189l-0aa7ba31-katselmus-sc18966-sc18969-work-test',
  label: 'C80 R189l - R189k + omistajan katselmus: keittiön laatat seinään, laudat ikkunapeltien alle, pystylaudat suoriksi, varaston pääty valkoinen - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189l-0aa7ba31-katselmus-sc18966-sc18969-work-test.glb`,
  objectKey: 'work-test/c80-r189l-0aa7ba31-katselmus-sc18966-sc18969-work-test.glb',
  expectedSize: 85_289_056,
  expectedSha256: '0aa7ba313b2725cdb8101cd31abcd8e2365eb2370ea3ba08db77d62474c77a3f',
} as const satisfies PrivateWorkTestCandidate;

// ZZNOTE: YYNOTE-pohja (sama ketju) + omistajan katselmus 27.12. 17.43: ikkunoiden seina-aukon alapinnat peltien alle (8 ikkunaa), varaston poistokanava suoraksi, olematon kytkin pois, keittion laatoitus 45x45 kokonaisuutena, saarekkeen ja jaakaapin ylapuolen kaksoispistorasiat, portaan ylajohde lyhennetty; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189M_FC5E_WORK_TEST_CANDIDATE = {
  id: 'c80-r189m-fc5ef526-katselmus2-sc18970-sc18973-work-test',
  label: 'C80 R189m - R189l + katselmus 2: ikkunoiden alareunat peltien alle, varaston kanava suoraksi, kytkin pois, laatoitus 45x45, kaksoispistorasiat, kaiteen ylajohde - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189m-fc5ef526-katselmus2-sc18970-sc18973-work-test.glb`,
  objectKey: 'work-test/c80-r189m-fc5ef526-katselmus2-sc18970-sc18973-work-test.glb',
  expectedSize: 85_364_884,
  expectedSha256: 'fc5ef5261cc98f0c7435c67834fec9b01be9791f23bee66c6570fe732164f23a',
} as const satisfies PrivateWorkTestCandidate;

// R189n: R189m-pohja (sama ketju) + omistajan katselmus 27.12. 17.43: ikkunoiden seina-aukon alapinnat peltien alle (8 ikkunaa), varaston poistokanava suoraksi, olematon kytkin pois, keittion laatoitus 45x45 kokonaisuutena, saarekkeen ja jaakaapin ylapuolen kaksoispistorasiat, portaan ylajohde lyhennetty; Claude 27.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189N_A9A7_WORK_TEST_CANDIDATE = {
  id: 'c80-r189n-a9a75e6c-astrakorjaus3-sc18974-sc18977-work-test',
  label: 'C80 R189n - R189m + Astra L: johtoreitit pois porrasaukon ylta, saunan jalat pois kaivolta, PH-kytkimet oikeaan korkoon, porras ja kaapit seinaan, vanha saunan karmi pois huoltonakymasta - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189n-a9a75e6c-astrakorjaus3-sc18974-sc18977-work-test.glb`,
  objectKey: 'work-test/c80-r189n-a9a75e6c-astrakorjaus3-sc18974-sc18977-work-test.glb',
  expectedSize: 85_662_148,
  expectedSha256: 'a9a75e6cb53fe863cbea9e547716dd4eb1c5d3fbb9cb4d32f7d92e807f8a7d54',
} as const satisfies PrivateWorkTestCandidate;

// R189o: R189n-pohja (sama ketju) + Astra D-Y-2712-L kohdat 5 ja 8: pesuhuoneen allaskaappi 16 mm rungoksi sisatiloineen ja putkiaukkoineen, saarekkeen tasoon keittotason aukko; Claude 28.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189O_4C52_WORK_TEST_CANDIDATE = {
  id: 'c80-r189o-4c52f51b-astrakorjaus4-sc18978-sc18981-work-test',
  label: 'C80 R189o - R189n + Astra L 5 ja 8: allaskaapin sisatila ja putkiaukot, keittotason aukko saarekkeen tasoon - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189o-4c52f51b-astrakorjaus4-sc18978-sc18981-work-test.glb`,
  objectKey: 'work-test/c80-r189o-4c52f51b-astrakorjaus4-sc18978-sc18981-work-test.glb',
  expectedSize: 86_148_468,
  expectedSha256: '4c52f51bebd2de361375b57a1f24b6a6f7787e3a5d56f604d77bde38106c8daf',
} as const satisfies PrivateWorkTestCandidate;

// R189p: R189o-pohja (sama ketju) + Astra D-Y-2812-M1..M3: lieden aukko 490x560 ja kotelotila, Miele-syvennyksen katto, PH-katto seinaan, WC-paneelin kanava-aukko, 8 ikkunan ulkolasin tiiviste; Claude 28.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189P_BB9F_WORK_TEST_CANDIDATE = {
  id: 'c80-r189p-bb9faec8-astrakorjaus5-sc18982-sc18985-work-test',
  label: 'C80 R189p - R189o + Astra M: lieden aukko 490x560 ja kotelotila, Miele-syvennyksen katto, PH-katto seinaan, WC-paneelin kanava-aukko, ikkunoiden ulkolasin tiiviste - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189p-bb9faec8-astrakorjaus5-sc18982-sc18985-work-test.glb`,
  objectKey: 'work-test/c80-r189p-bb9faec8-astrakorjaus5-sc18982-sc18985-work-test.glb',
  expectedSize: 86_312_136,
  expectedSha256: 'bb9faec85c667a7ddb358b0f8c2ae26f28a701c3bb47bb91c0d7b2ff29a289c2',
} as const satisfies PrivateWorkTestCandidate;

// R189q: R189p-pohja (sama ketju) + omistajan 7 mittaa 28.12. (Astra D-Y-2812-M4-MITAT), N 05, N1 (parvekeovi yksi lehti), O ja M2-jatko; Claude 29.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189Q_9FCE_WORK_TEST_CANDIDATE = {
  id: 'c80-r189q-9fcee87b-astrakorjaus6-sc18986-sc18989-work-test',
  label: 'C80 R189q - R189p + omistajan 7 mittaa: parvekeovi 45, suihkusekoitin 995, terassilasi 1035, N22 -60, yla-WC katto 2265 ja allaskaapin laatikot; Astra O ja M2 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189q-9fcee87b-astrakorjaus6-sc18986-sc18989-work-test.glb`,
  objectKey: 'work-test/c80-r189q-9fcee87b-astrakorjaus6-sc18986-sc18989-work-test.glb',
  expectedSize: 84_945_428,
  expectedSha256: '9fcee87b302461ee9a8569ef2e3779a21104587ccf249dcdfbadc4acf22641ba',
} as const satisfies PrivateWorkTestCandidate;

// R189r: R189q-pohja (sama ketju) + Astra D-Y-2912-P 1-6 ja 8 (KIV 002 keittion puolelle, APK 13.2, ryhmat 3/13.1, taso, WC, huullokset, ylasauma); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189R_3114_WORK_TEST_CANDIDATE = {
  id: 'c80-r189r-3114e733-astrakorjaus7-sc18990-sc18993-work-test',
  label: 'C80 R189r - R189q + Astra P: KIV-100 002 keittion puolelle, APK 13.2 kaapin taakse, ryhmat 3/13.1, altaan vastamuoto tasoon, WC-valaisin ja kanava, ikkunoiden huullokset, parvekeoven ylasauma - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189r-3114e733-astrakorjaus7-sc18990-sc18993-work-test.glb`,
  objectKey: 'work-test/c80-r189r-3114e733-astrakorjaus7-sc18990-sc18993-work-test.glb',
  expectedSize: 85_858_944,
  expectedSha256: '3114e7337dfd4f3fecd1675bc6e4ea6cc473217281320f4ddf75e149a7d43798',
} as const satisfies PrivateWorkTestCandidate;

// R189s: R189r-pohja (sama ketju) + Astra D-Y-3012-SOKKO (K17 kasijohde 135, parvekekaide +180); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189S_0710_WORK_TEST_CANDIDATE = {
  id: 'c80-r189s-0710dc4e-astrakorjaus8-sc18994-sc18997-work-test',
  label: 'C80 R189s - R189r + Astra kuvakoe: portaan puinen kasijohde 135 mm, parvekekaide +180 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189s-0710dc4e-astrakorjaus8-sc18994-sc18997-work-test.glb`,
  objectKey: 'work-test/c80-r189s-0710dc4e-astrakorjaus8-sc18994-sc18997-work-test.glb',
  expectedSize: 85_896_092,
  expectedSha256: '0710dc4edc7e35f7f98ec6b23e70d590aa748fe6d89422cd5c74008b9f7ef6b9',
} as const satisfies PrivateWorkTestCandidate;

// R189t: R189s-pohja (sama ketju) + Astra D-Y-3012-Q3 korjaukset 1-7 ja RS-KUVA-1 (kaiteen kisko ja tolpat 2F-nakymiin); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189T_75D4_WORK_TEST_CANDIDATE = {
  id: 'c80-r189t-75d4e073-astrakorjaus9-sc18998-sc19001-work-test',
  label: 'C80 R189t - R189s + Astra versiovertailu: altaan leikkaus siistiksi, parvekeoven ylatiiviste kiilaksi, KIV-aukot pyoreiksi, peilikaapin kanava-aukot, 13.1 ylitys, kaiteen tolpat 2F-nakymiin - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189t-75d4e073-astrakorjaus9-sc18998-sc19001-work-test.glb`,
  objectKey: 'work-test/c80-r189t-75d4e073-astrakorjaus9-sc18998-sc19001-work-test.glb',
  expectedSize: 85_252_952,
  expectedSha256: '75d4e073ec3f3bf3a2c8b4935fdb18efc8dae35b9764f390196ffbfbd6f541a2',
} as const satisfies PrivateWorkTestCandidate;

// R189u: R189t-pohja (sama ketju) + C/B/A-parvekkeet ja hatatikkaat D:n kaidenoston mukaan (omistajan D-referenssisaanto); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189U_A1A3_WORK_TEST_CANDIDATE = {
  id: 'c80-r189u-a1a39f8a-astrakorjaus10-sc19002-sc19005-work-test',
  label: 'C80 R189u - R189t + C/B/A-parvekkeiden kaiteet ja hatatikkaat D:n kaidenoston (+180) mukaan - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189u-a1a39f8a-astrakorjaus10-sc19002-sc19005-work-test.glb`,
  objectKey: 'work-test/c80-r189u-a1a39f8a-astrakorjaus10-sc19002-sc19005-work-test.glb',
  expectedSize: 85_379_928,
  expectedSha256: 'a1a39f8a4c2c9938966c270ea13b9effc486e96588542c8909ec7f5e60f2103e',
} as const satisfies PrivateWorkTestCandidate;

// R189v: R189u-pohja (sama ketju) + Astra D-Y-3012-NAKYMAT 1-6 (huoltonakyma normaalin mukaan, V75-paa); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189V_B3F9_WORK_TEST_CANDIDATE = {
  id: 'c80-r189v-b3f9607c-astrakorjaus11-sc19006-sc19009-work-test',
  label: 'C80 R189v - R189u + Astra nakymavertailu: huoltonakyma normaalin mukaan (PH-kytkimet, IV-kotelon aukko, saarekkeen rasia, saunan lauteen jalat, vanhat ikkunaosat pois), V75-paa - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189v-b3f9607c-astrakorjaus11-sc19006-sc19009-work-test.glb`,
  objectKey: 'work-test/c80-r189v-b3f9607c-astrakorjaus11-sc19006-sc19009-work-test.glb',
  expectedSize: 85_390_856,
  expectedSha256: 'b3f9607cc40fe7c7fa4ba35df32bcca5a7a957865db2133647e323172443c9a2',
} as const satisfies PrivateWorkTestCandidate;

// R189w: R189v-pohja (sama ketju) + Astra D-Y-3012-LIIKE (D/C-ulkolaudoitus 3708, tikkaiden puolajako 280, kiinnikeparit); solmut >= 25008 +1 (laudoitus COW); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189W_EDE9_WORK_TEST_CANDIDATE = {
  id: 'c80-r189w-ede97b3c-astrakorjaus12-sc19010-sc19013-work-test',
  label: 'C80 R189w - R189v + Astra kuvasovitus: D/C-ulkolaudoitus 3708, hatatikkaiden puolajako 280 ja kiinnikeparit - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189w-ede97b3c-astrakorjaus12-sc19010-sc19013-work-test.glb`,
  objectKey: 'work-test/c80-r189w-ede97b3c-astrakorjaus12-sc19010-sc19013-work-test.glb',
  expectedSize: 85_393_356,
  expectedSha256: 'ede97b3c9bfbc33e971898e818c983a4186ce92d9928089c2f152c5fda28d24c',
} as const satisfies PrivateWorkTestCandidate;

// R189x: R189w-pohja (sama ketju, samat solmut) + Astra D-Y-3012-W (D/C-tikkaat ja koukut X 6175/6625 Y -1800 R185); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189X_6F21_WORK_TEST_CANDIDATE = {
  id: 'c80-r189x-6f21732a-astrakorjaus13-sc19014-sc19017-work-test',
  label: 'C80 R189x - R189w + Astra kuvasovitus 2: D/C-tikkaat ja koukut yhteen akselistoon (X 6175/6625, Y -1800, R185) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189x-6f21732a-astrakorjaus13-sc19014-sc19017-work-test.glb`,
  objectKey: 'work-test/c80-r189x-6f21732a-astrakorjaus13-sc19014-sc19017-work-test.glb',
  expectedSize: 85_398_244,
  expectedSha256: '6f21732a8da5ce5501f69d2c2977c2fba6725dfaa2043f4eef6270efe350f262',
} as const satisfies PrivateWorkTestCandidate;

// R189y: R189x-pohja (sama ketju, samat solmut) + B/A D-referenssin mukaan (omistajan saanto 25.10.: laudoitus 2708, tikkaat/koukut D/C X +12720 Z -1000); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189Y_EFA1_WORK_TEST_CANDIDATE = {
  id: 'c80-r189y-efa17a35-astrakorjaus14-sc19018-sc19021-work-test',
  label: 'C80 R189y - R189x + B/A D-referenssin mukaan: laudoitus 2708, tikkaat ja koukut D/C:n mukaan - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189y-efa17a35-astrakorjaus14-sc19018-sc19021-work-test.glb`,
  objectKey: 'work-test/c80-r189y-efa17a35-astrakorjaus14-sc19018-sc19021-work-test.glb',
  expectedSize: 85_404_232,
  expectedSha256: 'efa17a3587c4d09e28c3acfbaf16ea2cd426b7aecc22e9adcf97fac52417357a',
} as const satisfies PrivateWorkTestCandidate;

// R189z: R189y-pohja (samat solmut, BOTH-nakymissa 6 LATE-juurta uusiin kopioihin) + Astra D-Y-3012-ETELA/TERASSI; Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const C80_R189Z_CB23_WORK_TEST_CANDIDATE = {
  id: 'c80-r189z-cb23eec5-astrakorjaus15-sc19022-sc19025-work-test',
  label: 'C80 R189z - R189y + Astra etelajulkisivu: C/B/A kynnykset, 1F pikkuikkunat ja ovitaustat, koukkujen liitos - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r189z-cb23eec5-astrakorjaus15-sc19022-sc19025-work-test.glb`,
  objectKey: 'work-test/c80-r189z-cb23eec5-astrakorjaus15-sc19022-sc19025-work-test.glb',
  expectedSize: 86_261_656,
  expectedSha256: 'cb23eec5ea9a1d9cb7aec7ca14e39c44a50e5a765b5092e698e97020aae6029d',
} as const satisfies PrivateWorkTestCandidate;

// R190a: R189z-pohja (samat solmut, 12 uutta solmua loppuun LATE-tasolla) + Astra D-Y-3012-KUVAT16 2/3; Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const C80_R190A_AB9C_WORK_TEST_CANDIDATE = {
  id: 'c80-r190a-ab9c722a-astrakorjaus16-sc19026-sc19029-work-test',
  label: 'C80 R190a - R189z + Astra kuvat 16: makuuhuoneen ovi 825 ja saranat, varaston pistorasia, eteisen laitteet - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r190a-ab9c722a-astrakorjaus16-sc19026-sc19029-work-test.glb`,
  objectKey: 'work-test/c80-r190a-ab9c722a-astrakorjaus16-sc19026-sc19029-work-test.glb',
  expectedSize: 86_317_220,
  expectedSha256: 'ab9c722adb02e8a482662c0e7aeeb98057a98e8b1c7ff55e9551beb9beeff121',
} as const satisfies PrivateWorkTestCandidate;

// R190b: R190a-pohja (samat solmut, 74 uutta solmua loppuun LATE-tasolla 3) + Astra D-Y-3012-KUVAT16 3/3 ja R190A-korjaukset; Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const C80_R190B_E2EF_WORK_TEST_CANDIDATE = {
  id: 'c80-r190b-e2ef075b-astrakorjaus17-sc19030-sc19033-work-test',
  label: 'C80 R190b - R190a + C/B/A 2F lasiovet D:n mukaan, nakyva lasi 680 x 1460, saranatuet ja reittien paat - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r190b-e2ef075b-astrakorjaus17-sc19030-sc19033-work-test.glb`,
  objectKey: 'work-test/c80-r190b-e2ef075b-astrakorjaus17-sc19030-sc19033-work-test.glb',
  expectedSize: 86_691_516,
  expectedSha256: 'e2ef075b439ebe210662ee62132c5791bd360fab959a96a7d5f8e73aafbf1267',
} as const satisfies PrivateWorkTestCandidate;

// R190c: R190b-pohja (samat solmut ja juuret) + H4-saranoiden kiinteat osat n24382 -> n24700 katselimen oviasentoja varten; Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const C80_R190C_5D4A_WORK_TEST_CANDIDATE = {
  id: 'c80-r190c-5d4a3a44-astrakorjaus18-sc19034-sc19037-work-test',
  label: 'C80 R190c - R190b + H4-saranoiden kiinteat osat karmiin (oviasennot) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r190c-5d4a3a44-astrakorjaus18-sc19034-sc19037-work-test.glb`,
  objectKey: 'work-test/c80-r190c-5d4a3a44-astrakorjaus18-sc19034-sc19037-work-test.glb',
  expectedSize: 86_693_800,
  expectedSha256: '5d4a3a445236cd21299bff8ccaa4f3d7df3d4c636e82ad0e5444867d9169fccf',
} as const satisfies PrivateWorkTestCandidate;

// R190d: R190c-pohja (samat solmut ja juuret) + Astra ASENNOT koesovitukset (varasto, sauna, terassi, parveke, paaoven tapit); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const C80_R190D_DA4A_WORK_TEST_CANDIDATE = {
  id: 'c80-r190d-da4a65ce-astrakorjaus19-sc19038-sc19041-work-test',
  label: 'C80 R190d - R190c + oviasentojen sovitukset (varasto, sauna, terassi, parveke, paaoven tapit) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r190d-da4a65ce-astrakorjaus19-sc19038-sc19041-work-test.glb`,
  objectKey: 'work-test/c80-r190d-da4a65ce-astrakorjaus19-sc19038-sc19041-work-test.glb',
  expectedSize: 86_701_544,
  expectedSha256: 'da4a65cec65c2eaf9e710718e647bed26e70e63b2fa5cecc1c1683a1c40376a8',
} as const satisfies PrivateWorkTestCandidate;

// R190e: R190d-pohja (samat solmut ja juuret) + Astra AVOIMET 01 (C/B/A-kopioiden asuntotunnukset) ja 03 (terassin ylapuite, parvekkeen verhousreuna); Claude 30.12.2026. WORK_TEST/HOST_HOLD.
const C80_R190E_6716_WORK_TEST_CANDIDATE = {
  id: 'c80-r190e-67163649-astrakorjaus20-sc19042-sc19045-work-test',
  label: 'C80 R190e - R190d + C/B/A-kopioiden asuntotunnukset, terassin ja parvekkeen oviliikkeen sovitukset - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r190e-67163649-astrakorjaus20-sc19042-sc19045-work-test.glb`,
  objectKey: 'work-test/c80-r190e-67163649-astrakorjaus20-sc19042-sc19045-work-test.glb',
  expectedSize: 86_713_600,
  expectedSha256: '67163649ad5f66e1998becb15e91a4490425c264b6bb82652a479632952f5238',
} as const satisfies PrivateWorkTestCandidate;

// R190f: R190e-pohja (samat solmut, LATE-kopiot 25868-25871 Savon uraukselle ja yla-WC:n kahvoille) + omistajan ovilehtimitat ja Astra D-Y-3112-R190F 03/04/08/09, tiskiallas; Claude 31.12.2026. WORK_TEST/HOST_HOLD.
const C80_R190F_3088_WORK_TEST_CANDIDATE = {
  id: 'c80-r190f-308819ed-astrakorjaus21-sc19046-sc19049-work-test',
  label: 'C80 R190f - R190e + omistajan ovilehdet 845/845/645, paaoven karmi, parvekeoven lista ja vipu, Savo, terassiovien tiivisteet, tiskiallas - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r190f-308819ed-astrakorjaus21-sc19046-sc19049-work-test.glb`,
  objectKey: 'work-test/c80-r190f-308819ed-astrakorjaus21-sc19046-sc19049-work-test.glb',
  expectedSize: 86_834_892,
  expectedSha256: '308819ed791aef3304a96a8c7054deab91ef77b3c7df7a4667637bc8cbdf1a2d',
} as const satisfies PrivateWorkTestCandidate;

// R190g: ASTRAKORJAUS22, scenes 19050-19053. Opt-in, no default change.
const C80_R190G_B7D5_WORK_TEST_CANDIDATE = {
  id: 'c80-r190g-b7d591b6-astrakorjaus22-sc19050-sc19053-work-test',
  label: 'C80 R190g - R190f + Astra 22, VH, johdot, ovet, tuuletusluukut ja ulkorasiat - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r190g-b7d591b6-astrakorjaus22-sc19050-sc19053-work-test.glb`,
  objectKey: 'work-test/c80-r190g-b7d591b6-astrakorjaus22-sc19050-sc19053-work-test.glb',
  expectedSize: 87_823_520,
  expectedSha256: 'b7d591b69ff1b6f69bda8327417c422eab4ca398af3321eb6319dbe6e29d4614',
} as const satisfies PrivateWorkTestCandidate;

// R190h: ASTRAKORJAUS23, scenes 19054-19057. Opt-in.
const C80_R190H_719C_WORK_TEST_CANDIDATE = {
  id: 'c80-r190h-719c1f92-astrakorjaus23-sc19054-sc19057-work-test',
  label: 'C80 R190h - R190g + Astra 23, KIV-läpiviennit ja parvekeovien lasitilat - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r190h-719c1f92-astrakorjaus23-sc19054-sc19057-work-test.glb`,
  objectKey: 'work-test/c80-r190h-719c1f92-astrakorjaus23-sc19054-sc19057-work-test.glb',
  expectedSize: 88_782_544,
  expectedSha256: '719c1f92a3ebca3cbf9d6d1866976604b2961922da3746252fc331feebfc7086',
} as const satisfies PrivateWorkTestCandidate;

// R190i: ASTRAKORJAUS24, scenes 19058-19061. Opt-in.
const C80_R190I_310B_WORK_TEST_CANDIDATE = {
  id: 'c80-r190i-310b2442-astrakorjaus24-sc19058-sc19061-work-test',
  label: 'C80 R190i - R190h + Astra 24, sähkökeskuksen huoltoasento ja saarekkeen pistorasia - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r190i-310b2442-astrakorjaus24-sc19058-sc19061-work-test.glb`,
  objectKey: 'work-test/c80-r190i-310b2442-astrakorjaus24-sc19058-sc19061-work-test.glb',
  expectedSize: 89_653_756,
  expectedSha256: '310b2442f3d1e5d6da654cc09df111765116676c96a1d3f276d31426641d01b6',
} as const satisfies PrivateWorkTestCandidate;

// R190j: ASTRAKORJAUS25, scenes 19062-19065. Opt-in.
const C80_R190J_F980_WORK_TEST_CANDIDATE = {
  id: 'c80-r190j-f98013f4-astrakorjaus25-sc19062-sc19065-work-test',
  label: 'C80 R190j - R190i + Astra 25, ylä-WC:n putkitilat ja itäseinän läpiviennit - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r190j-f98013f4-astrakorjaus25-sc19062-sc19065-work-test.glb`,
  objectKey: 'work-test/c80-r190j-f98013f4-astrakorjaus25-sc19062-sc19065-work-test.glb',
  expectedSize: 92_319_320,
  expectedSha256: 'f98013f423df72c566e21cd8c058fec8468d8cf70d79e38fb6d7668cf82bd714',
} as const satisfies PrivateWorkTestCandidate;

// R189f D-ikkunamoduuli v9 (korvaa sc18940): omistajan pyynto 26.12 klo 21.04 - neljä uutta tarkistusta (saman moduulin
// vertailu, valokuvapaallekkaisyys, tuotantokatselin vs GLB, paamalliin sovitus). Korjattu: korkean S2:n lasilistat ja
// luukun helat venyivat. QA, reika- ja kiinnitystesti 8/8. Claude 26.12.2026. WORK_TEST/HOST_HOLD, ei CURRENT.
const R189F_D_WINDOW_MODULE_V9_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-r189f-ikkunamoduuli-v9-aa9ae6f6-sc18941-work-test',
  label: 'R189f D-ikkunamoduuli v9: moduulivertailu OK, jaykat helat ja lasilistat (scene18941) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-r189f-ikkunamoduuli-v9-aa9ae6f6-sc18941-work-test.glb`,
  objectKey: 'work-test/ylisrinne-r189f-ikkunamoduuli-v9-aa9ae6f6-sc18941-work-test.glb',
  expectedSize: 369_632,
  expectedSha256: 'aa9ae6f64729f1092db3a5f8a978b01c0850ba210afc4ad01adcbc8ce28fd445',
} as const satisfies PrivateWorkTestCandidate;

// R189f D-ikkunamoduuli v13 (korvaa sc18944): omistaja 26.12 klo 22.21 "kohdista oletuksena" - ylakerran etelaikkunoiden
// karmien ylareunat samaan korkoon pohjoisten kanssa (Z 4897,5, +19,5 mm; ARVIO). QA, reika- ja kiinnitystesti 8/8,
// moduulivertailu OK. Claude 26.12.2026. WORK_TEST/HOST_HOLD, ei CURRENT eika paamalliin.
const R189F_D_WINDOW_MODULE_V13_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-r189f-ikkunamoduuli-v13-7e175145-sc18945-work-test',
  label: 'R189f D-ikkunamoduuli v13: ylakerran ikkunoiden ylareunat samassa korossa (scene18945) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-r189f-ikkunamoduuli-v13-7e175145-sc18945-work-test.glb`,
  objectKey: 'work-test/ylisrinne-r189f-ikkunamoduuli-v13-7e175145-sc18945-work-test.glb',
  expectedSize: 370_120,
  expectedSha256: '7e175145440f97855c1052aee6b6e0e67d6d8aaabc1bcb4318f6aa9a3ec927eb',
} as const satisfies PrivateWorkTestCandidate;

// R189f D-ikkunamoduuli v12 (korvaa sc18943): ylakerran ikkunoiden sijainti omistajan mittauksista 26.12 - keittion ikkuna
// 680 mm tiskipoydan seinasta, etelaikkunoiden karmien vali 1285 mm; pohjoisikkunat kohdakkain etelan kanssa (ARK 103 2017).
// QA, reika- ja kiinnitystesti 8/8, moduulivertailu OK. Claude 26.12.2026. WORK_TEST/HOST_HOLD, ei CURRENT eika paamalliin.
const R189F_D_WINDOW_MODULE_V12_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-r189f-ikkunamoduuli-v12-2beb2716-sc18944-work-test',
  label: 'R189f D-ikkunamoduuli v12: ylakerran ikkunat mitatuilla paikoilla, N ja S kohdakkain (scene18944) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-r189f-ikkunamoduuli-v12-2beb2716-sc18944-work-test.glb`,
  objectKey: 'work-test/ylisrinne-r189f-ikkunamoduuli-v12-2beb2716-sc18944-work-test.glb',
  expectedSize: 370_040,
  expectedSha256: '2beb27166562a5fe826a92785dc9c9b4bb9872b0e796666d9372d7d8bc868019',
} as const satisfies PrivateWorkTestCandidate;

// R189f D-ikkunamoduuli v11 (korvaa sc18940; v9-v10 jaivat julkaisematta): kaikki lasimitat omistajalta tai moduulista -
// saunat 22.10 kenttamittauksesta (aukko 1075x560, lasi 925x430), terassi-ikkunan lasi 1265 kuten eteisessa, ylakerran
// etelan iso ikkuna lasi 1525 samoin profiilein ilman luukkua; jaykat lasilistat ja luukun helat. QA, reika- ja kiinnitys-
// testi 8/8, moduulivertailu OK. Claude 26.12.2026. WORK_TEST/HOST_HOLD, ei CURRENT eika paamalliin.
const R189F_D_WINDOW_MODULE_V11_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-r189f-ikkunamoduuli-v11-1a20024e-sc18943-work-test',
  label: 'R189f D-ikkunamoduuli v11: kaikki lasit omistajan mitoista, sama moduuli (scene18943) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-r189f-ikkunamoduuli-v11-1a20024e-sc18943-work-test.glb`,
  objectKey: 'work-test/ylisrinne-r189f-ikkunamoduuli-v11-1a20024e-sc18943-work-test.glb',
  expectedSize: 369_864,
  expectedSha256: '1a20024e42bae7eed4ae6d0a5212e2aeeeab5b6b92f813da4fee0406e6324fbf',
} as const satisfies PrivateWorkTestCandidate;

// R189f D-ikkunamoduuli v8 (korvaa sc18939): omistajan katselmus 26.12 klo 20.57 - saleikkolevy kiinni karmissa kaikilta
// reunoilta (v7: 5-22 mm irti), uusi kiinnitystesti: jokainen ikkuna yksi kappale. Reikatesti ja itsetarkistus 8/8.
// Claude 26.12.2026. WORK_TEST/HOST_HOLD, ei CURRENT eika paamalliin.
const R189F_D_WINDOW_MODULE_V8_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-r189f-ikkunamoduuli-v8-23bbc960-sc18940-work-test',
  label: 'R189f D-ikkunamoduuli v8: saleikkolevy kiinni karmissa, kiinnitys- ja reikatesti OK (scene18940) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-r189f-ikkunamoduuli-v8-23bbc960-sc18940-work-test.glb`,
  objectKey: 'work-test/ylisrinne-r189f-ikkunamoduuli-v8-23bbc960-sc18940-work-test.glb',
  expectedSize: 369_544,
  expectedSha256: '23bbc960d6548fb9ddfe0320dbcaafddbafcf78d2408801ec01d80a77038a4f6',
} as const satisfies PrivateWorkTestCandidate;

// R189f D-ikkunamoduuli v7 (korvaa sc18938): omistajan katselmus 26.12 klo 20.29 - yleinen reikatesti 18 suunnasta
// (korjattu luukuttomien oikean sisalistan 9 mm rako ja pellin saumarako), kaikki ikkunat samaa syvyytta 227 mm,
// saunan sisapuite lasilla sisapinnan lahella. Itsetarkistus 8/8. Claude 26.12.2026. WORK_TEST/HOST_HOLD, ei CURRENT.
const R189F_D_WINDOW_MODULE_V7_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-r189f-ikkunamoduuli-v7-cc84cca1-sc18939-work-test',
  label: 'R189f D-ikkunamoduuli v7: reikatesti OK, sama syvyys kaikissa, saunan sisapuite (scene18939) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-r189f-ikkunamoduuli-v7-cc84cca1-sc18939-work-test.glb`,
  objectKey: 'work-test/ylisrinne-r189f-ikkunamoduuli-v7-cc84cca1-sc18939-work-test.glb',
  expectedSize: 369_452,
  expectedSha256: 'cc84cca1282bc11574b6b2d1be7e353a2eff12fd5f6d7558995f0d2747eeaab9',
} as const satisfies PrivateWorkTestCandidate;

// R189f D-ikkunamoduuli v6 (korvaa sc18936): omistajan katselmus 26.12 klo 19.26-19.41 - karmin sivut suljettu koko syvyydelta
// (ei sivureikia), saleikko rei'itetty metallilevy painetuin lipoin, vesipelti alkaa karmin reunasta, luukulliset ikkunat
// yksi moduuli (karmin sivut 71/316, N21/N22 aukko 1653x1196). Itsetarkistus 8/8.
// Claude 26.12.2026. WORK_TEST/HOST_HOLD, ei CURRENT eika paamalliin.
const R189F_D_WINDOW_MODULE_V6_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-r189f-ikkunamoduuli-v6-aba8e100-sc18938-work-test',
  label: 'R189f D-ikkunamoduuli v6: suljetut sivut, rei\'itetty saleikkolevy, pelti karmin reunasta, yhtenainen moduuli (scene18938) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-r189f-ikkunamoduuli-v6-aba8e100-sc18938-work-test.glb`,
  objectKey: 'work-test/ylisrinne-r189f-ikkunamoduuli-v6-aba8e100-sc18938-work-test.glb',
  expectedSize: 360_248,
  expectedSha256: 'aba8e1001ac8209e6b2815a3e08b7531ff3f0f5fcf982b7d7f7496c2822870ca',
} as const satisfies PrivateWorkTestCandidate;

// R189f D-ikkunamoduuli v4 (korvaa sc18935): omistajan mitat 26.12 - terassi-ikkunan karmi 1170 mm, vesipellin
// etureuna 60 mm karmin otsasta / 15 mm verhouksesta, taite 20 mm, ulkolasi 15 mm karmin otsan takana. Itsetarkistus 8/8.
// Claude 26.12.2026. WORK_TEST/HOST_HOLD, ei CURRENT eika paamalliin.
const R189F_D_WINDOW_MODULE_V4_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-r189f-ikkunamoduuli-v4-e3361ad9-sc18936-work-test',
  label: 'R189f D-ikkunamoduuli v4: omistajan mitat, terassi-ikkuna 1170 ja vesipelti 60 mm (scene18936) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-r189f-ikkunamoduuli-v4-e3361ad9-sc18936-work-test.glb`,
  objectKey: 'work-test/ylisrinne-r189f-ikkunamoduuli-v4-e3361ad9-sc18936-work-test.glb',
  expectedSize: 336_036,
  expectedSha256: 'e3361ad93e32e7302e95c82dcd7a0fc5fea0bf598bc909d0cc83e456db51bb8e',
} as const satisfies PrivateWorkTestCandidate;

// R189f D-ikkunamoduuli v3 (korvaa sc18934): vain moduuli, ei vertailuryhmaa; Astran 26.12 mittataulukon mukaan saman
// moduulin lasit samankokoiset, saleikko 185 mm, ei sisaikkunalautaa, taitettu vesipelti paatynostoin, saunan helat.
// Itsetarkistus 8/8. Omistajan katselmus 26.12.2026; Claude. WORK_TEST/HOST_HOLD, ei CURRENT eika paamalliin.
const R189F_D_WINDOW_MODULE_V3_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-r189f-ikkunamoduuli-v3-364b1941-sc18935-work-test',
  label: 'R189f D-ikkunamoduuli v3: vain moduuli, valokuvamitat ja vesipellit (scene18935) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-r189f-ikkunamoduuli-v3-364b1941-sc18935-work-test.glb`,
  objectKey: 'work-test/ylisrinne-r189f-ikkunamoduuli-v3-364b1941-sc18935-work-test.glb',
  expectedSize: 335_924,
  expectedSha256: '364b19416c70cf58d1076c6c98c93d0f80964bef793fab6517f671b6ac2741af',
} as const satisfies PrivateWorkTestCandidate;

// R189f D-ikkunamoduuli v2 (korvaa sc18933-version): vertailupuoli = R189f oletusscenen kaikki aukon osat geometrisesti
// valittuna (v1:sta puuttui 1F eteläikkunan kehykset), moduuliin ulkopellit, 1F etelän sisälauta, saunan tummat sisäosat.
// Itsetarkistus 8/8 aukkoa OK. Omistajan pyyntö 24.12.2026; Claude. WORK_TEST/HOST_HOLD, ei CURRENT eikä päämalliin.
const R189F_D_WINDOW_MODULE_V2_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-r189f-ikkunamoduuli-v2-9139beae-sc18934-work-test',
  label: 'R189f D-ikkunamoduuli v2: vain ikkunat, moduuli vs nykyinen, korjattu vertailu (scene18934) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-r189f-ikkunamoduuli-v2-9139beae-sc18934-work-test.glb`,
  objectKey: 'work-test/ylisrinne-r189f-ikkunamoduuli-v2-9139beae-sc18934-work-test.glb',
  expectedSize: 648_188,
  expectedSha256: '9139beaeb057880ec9a8d05c9ad813ac0142412e1823901e36b9abca8a2d4db4',
} as const satisfies PrivateWorkTestCandidate;

// R189f D-ikkunamoduuli: vain D:n ikkunat yhtena oletusscenena (generic gltf.scene, ei scenevalitsinta).
// Oikealla N21-ikkunamoduuli sovitettuna 8 aukkoon oikeissa koordinaateissa, vasemmalla X-8 m nykyiset R189f-ikkunaosat
// vertailuun. Lahde R189f fd08aa42; omistajan pyynto 23.12.2026; Claude. WORK_TEST/HOST_HOLD, ei CURRENT eika paamalliin.
const R189F_D_WINDOW_MODULE_WORK_TEST_CANDIDATE = {
  id: 'ylisrinne-r189f-ikkunamoduuli-659d1619-sc18933-work-test',
  label: 'R189f D-ikkunamoduuli: vain ikkunat, moduuli vs nykyinen (scene18933) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/ylisrinne-r189f-ikkunamoduuli-659d1619-sc18933-work-test.glb`,
  objectKey: 'work-test/ylisrinne-r189f-ikkunamoduuli-659d1619-sc18933-work-test.glb',
  expectedSize: 562_388,
  expectedSha256: '659d1619f15bfbb92f7de569cde6c777d602f477053cea69355fcbcfa3ffb27e',
} as const satisfies PrivateWorkTestCandidate;

const C80_R188R_4689_WORK_TEST_CANDIDATE = {
  id: 'c80-r188r-46890c35-eteinen-katselmuskorjaukset-sc18873-sc18876-work-test',
  label: 'C80 R188r - eteisen katselmuskorjaukset - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r188r-46890c35-eteinen-katselmuskorjaukset-sc18873-sc18876-work-test.glb`,
  objectKey: 'work-test/c80-r188r-46890c35-eteinen-katselmuskorjaukset-sc18873-sc18876-work-test.glb',
  expectedSize: 87_480_488,
  expectedSha256: '46890c355708f363c408afbb7ddfaf4ad633c3d666d364d38baf77c727a3040c',
} as const satisfies PrivateWorkTestCandidate;

// R188p: R188i -> R188n chain + D1F entrance overall fit (north wall N8892, wardrobe, door, N11, recess N7197, lower stair 895 + post 55), Claude 21.12.2026. WORK_TEST/HOST_HOLD.
const C80_R188P_5352_WORK_TEST_CANDIDATE = {
  id: 'c80-r188p-5352457e-eteinen-sovitus-porras-sc18865-sc18868-work-test',
  label: 'C80 R188p - eteinen ja porras - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r188p-5352457e-eteinen-sovitus-porras-sc18865-sc18868-work-test.glb`,
  objectKey: 'work-test/c80-r188p-5352457e-eteinen-sovitus-porras-sc18865-sc18868-work-test.glb',
  expectedSize: 87_135_512,
  expectedSha256: '5352457e5d2c594ccf83954df17cb62c7bffd9055016e4c20126886c48a772b5',
} as const satisfies PrivateWorkTestCandidate;

// R188i: R188h + owner review fixes of the D north recess (east wall line, fibre box, storage door boards, door core, boards), Claude 20.12.2026. WORK_TEST/HOST_HOLD.
const C80_R188I_B2CC_WORK_TEST_CANDIDATE = {
  id: 'c80-r188i-b2ccc08a-d-syvennys-katselmus2-sc18837-sc18840-work-test',
  label: 'C80 R188i - D:n syvennys, katselmus 2 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r188i-b2ccc08a-d-syvennys-katselmus2-sc18837-sc18840-work-test.glb`,
  objectKey: 'work-test/c80-r188i-b2ccc08a-d-syvennys-katselmus2-sc18837-sc18840-work-test.glb',
  expectedSize: 77_987_880,
  expectedSha256: 'b2ccc08ab4a71e997dfb1d9dd9ca4dca157a3c885a41393cf75be06d9e6305fc',
} as const satisfies PrivateWorkTestCandidate;

// R188h: R188g + owner site measurements of the D north recess 20.12.2026 (east wall, ILP, paving, boards 180, storage stub), Claude 20.12.2026. WORK_TEST/HOST_HOLD.
const C80_R188H_A118_WORK_TEST_CANDIDATE = {
  id: 'c80-r188h-a1188e36-d-syvennys-mitattu-sc18833-sc18836-work-test',
  label: 'C80 R188h - D:n syvennys omistajan mittauksilla - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r188h-a1188e36-d-syvennys-mitattu-sc18833-sc18836-work-test.glb`,
  objectKey: 'work-test/c80-r188h-a1188e36-d-syvennys-mitattu-sc18833-sc18836-work-test.glb',
  expectedSize: 77_874_832,
  expectedSha256: 'a1188e36f98261a94ba12603c12c15a2f6419fcff77295f0e90326b39aac82a2',
} as const satisfies PrivateWorkTestCandidate;

// R188g: R188f + ILP position and recess paving level from the camera-fitted photos (no site measurement), Claude 20.12.2026. WORK_TEST/HOST_HOLD.
const C80_R188G_941C_WORK_TEST_CANDIDATE = {
  id: 'c80-r188g-941c3230-d-ilp-ja-laattataso-sc18829-sc18832-work-test',
  label: 'C80 R188g - D:n ILP ja laattataso (kuvatulkinta) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r188g-941c3230-d-ilp-ja-laattataso-sc18829-sc18832-work-test.glb`,
  objectKey: 'work-test/c80-r188g-941c3230-d-ilp-ja-laattataso-sc18829-sc18832-work-test.glb',
  expectedSize: 76_292_324,
  expectedSha256: '941c3230ed8dfd2cbcb71251eee6cf8b65f4a8021283124bcb9d72f46ab636b1',
} as const satisfies PrivateWorkTestCandidate;

// R188f: R188e + owner review of the D north entry 20.12.2026 (boards, ILP grille, plinth, fibre box, luminaire, storage vent), Claude 20.12.2026. WORK_TEST/HOST_HOLD.
const C80_R188F_8B26_WORK_TEST_CANDIDATE = {
  id: 'c80-r188f-8b26dbd6-d-pohjoinen-katselmus-sc18825-sc18828-work-test',
  label: 'C80 R188f - D:n pohjoinen, omistajan katselmus - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r188f-8b26dbd6-d-pohjoinen-katselmus-sc18825-sc18828-work-test.glb`,
  objectKey: 'work-test/c80-r188f-8b26dbd6-d-pohjoinen-katselmus-sc18825-sc18828-work-test.glb',
  expectedSize: 74_739_284,
  expectedSha256: '8b26dbd6e1a36f396b0db8dc19172136bfd1697a040a25357b304e65abdc21c1',
} as const satisfies PrivateWorkTestCandidate;

// R188e: R188d + D north entry rows (B3-ovi P6, laatat, MJ63, B2-pääovi, B3-valo, KIV, nurkka), Claude 20.12.2026. WORK_TEST/HOST_HOLD.
const C80_R188E_1B6F_WORK_TEST_CANDIDATE = {
  id: 'c80-r188e-1b6f2722-d-pohjoinen-sisaankaynti-sc18821-sc18824-work-test',
  label: 'C80 R188e - D:n pohjoinen sisäänkäynti - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r188e-1b6f2722-d-pohjoinen-sisaankaynti-sc18821-sc18824-work-test.glb`,
  objectKey: 'work-test/c80-r188e-1b6f2722-d-pohjoinen-sisaankaynti-sc18821-sc18824-work-test.glb',
  expectedSize: 73_327_760,
  expectedSha256: '1b6f2722b11022fc7b29e6a9140018603977f3c205bc772221975667a9ed816f',
} as const satisfies PrivateWorkTestCandidate;

// R188d: R187 + ChatGPT R188a-c G chain (R188D_MANIFEST rows) + Claude Y1 K1-K12 rows (Claude 19.12.2026). WORK_TEST/HOST_HOLD.
const C80_R188D_10C9_WORK_TEST_CANDIDATE = {
  id: 'c80-r188d-10c99c6e-y1-k-korjaukset-sc18817-sc18820-work-test',
  label: 'C80 R188d - Y1 K-korjaukset (G-ketju + K1-K12) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r188d-10c99c6e-y1-k-korjaukset-sc18817-sc18820-work-test.glb`,
  objectKey: 'work-test/c80-r188d-10c99c6e-y1-k-korjaukset-sc18817-sc18820-work-test.glb',
  expectedSize: 72_789_588,
  expectedSha256: '10c99c6e5623fe7d4896c636dabce0215319da0246e83957fce36f2574e9a9cb',
} as const satisfies PrivateWorkTestCandidate;

// R176: R175 + D2F kitchen row 132 mm towards the south wall, worktop 2190 (photo 1.11.2026 perspective fit) (Claude 13.12.2026). WORK_TEST/HOST_HOLD.
const C80_R176_1B94_WORK_TEST_CANDIDATE = {
  id: 'c80-r176-1b945eb1-v12a-d2f-keittio-rivi-kuva-sc17601-sc17604-work-test',
  label: 'C80 R176 - V12A D2F keittiörivi kuva - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r176-1b945eb1-v12a-d2f-keittio-rivi-kuva-sc17601-sc17604-work-test.glb`,
  objectKey: 'work-test/c80-r176-1b945eb1-v12a-d2f-keittio-rivi-kuva-sc17601-sc17604-work-test.glb',
  expectedSize: 68_386_528,
  expectedSha256: '1b945eb1f964a7a73fc7848acc1f8917d0f38a5f2b3e5120e8907c1611a7292e',
} as const satisfies PrivateWorkTestCandidate;

// R175: R174 + common-sense fixes: MJ63 arrows only in service, two QA markers out, K18 KPH shelf white (photo 17.10.2026) (Claude 13.12.2026). WORK_TEST/HOST_HOLD.
const C80_R175_93B0_WORK_TEST_CANDIDATE = {
  id: 'c80-r175-93b03aff-v12a-maalaisjarki-sc17501-sc17504-work-test',
  label: 'C80 R175 - V12A maalaisjärkikorjaukset - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r175-93b03aff-v12a-maalaisjarki-sc17501-sc17504-work-test.glb`,
  objectKey: 'work-test/c80-r175-93b03aff-v12a-maalaisjarki-sc17501-sc17504-work-test.glb',
  expectedSize: 68_356_152,
  expectedSha256: '93b03affdd68f950c817a907ad75d98450d446ccdbb513a884e3ea9c6ca6bd02',
} as const satisfies PrivateWorkTestCandidate;

// R174: R173 + D attic T110/IV160 2F route from the BOTH geometry (ChatGPT WORK-D-ROOF-TATE-1312-X1, GLB 971d2bed) (Claude 13.12.2026). WORK_TEST/HOST_HOLD.
const C80_R174_0418_WORK_TEST_CANDIDATE = {
  id: 'c80-r174-0418eee0-v12a-d-ullakko-t110-iv160-sc17401-sc17404-work-test',
  label: 'C80 R174 - V12A D ullakko T110/IV160 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r174-0418eee0-v12a-d-ullakko-t110-iv160-sc17401-sc17404-work-test.glb`,
  objectKey: 'work-test/c80-r174-0418eee0-v12a-d-ullakko-t110-iv160-sc17401-sc17404-work-test.glb',
  expectedSize: 68_283_912,
  expectedSha256: '0418eee01383ba72c0395684a6b25164dcb7a20e422634ac1211f4165b24070a',
} as const satisfies PrivateWorkTestCandidate;

// R173: R172 + D2F Savo IH7603W hood 600 mm above the induction glass, telescope 437.54 mm (SAVO600, donor MJ86 7400a70d) (Claude 13.12.2026). WORK_TEST/HOST_HOLD.
const C80_R173_B125_WORK_TEST_CANDIDATE = {
  id: 'c80-r173-b1253ca5-v12a-d2f-savo600-sc17301-sc17304-work-test',
  label: 'C80 R173 - V12A D2F SAVO600 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r173-b1253ca5-v12a-d2f-savo600-sc17301-sc17304-work-test.glb`,
  objectKey: 'work-test/c80-r173-b1253ca5-v12a-d2f-savo600-sc17301-sc17304-work-test.glb',
  expectedSize: 68_191_848,
  expectedSha256: 'b1253ca55042fa71ce1000b5d2db327d2852e3c588240b268560023c3c2edab6',
} as const satisfies PrivateWorkTestCandidate;

// R172: R171 + D1F entry window frame widened west to X 3.70, door back at R170 position (owner interior photo 13.12.) (Claude 13.12.2026). WORK_TEST/HOST_HOLD.
const C80_R172_665D_WORK_TEST_CANDIDATE = {
  id: 'c80-r172-665db1bd-v12a-d1f-eteisen-ikkuna-kuva-sc17201-sc17204-work-test',
  label: 'C80 R172 - V12A D1F eteisen ikkuna - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r172-665db1bd-v12a-d1f-eteisen-ikkuna-kuva-sc17201-sc17204-work-test.glb`,
  objectKey: 'work-test/c80-r172-665db1bd-v12a-d1f-eteisen-ikkuna-kuva-sc17201-sc17204-work-test.glb',
  expectedSize: 68_149_044,
  expectedSha256: '665db1bd6dd45ed5d87e28a34c41927c33acb4597976839e3694e86e2b57d17e',
} as const satisfies PrivateWorkTestCandidate;

// R171: R170 + D1F north entry door 0.35 m east towards the window (1974 drawing + photo 11.11.) (Claude 13.12.2026). WORK_TEST/HOST_HOLD.
const C80_R171_64A3_WORK_TEST_CANDIDATE = {
  id: 'c80-r171-64a3d44a-v12a-d1f-ulko-ovi-piirustus-kuva-sc17101-sc17104-work-test',
  label: 'C80 R171 - V12A D1F ulko-ovi - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r171-64a3d44a-v12a-d1f-ulko-ovi-piirustus-kuva-sc17101-sc17104-work-test.glb`,
  objectKey: 'work-test/c80-r171-64a3d44a-v12a-d1f-ulko-ovi-piirustus-kuva-sc17101-sc17104-work-test.glb',
  expectedSize: 68_097_060,
  expectedSha256: '64a3d44a7acaa4ac79aef0db5a09f1772dc65b46139af9e72f441873640937ad',
} as const satisfies PrivateWorkTestCandidate;

// R170: R169 + D1F terrace window photo comparison (vent hatch white, louvre grey, grilles taupe, named white parts) (Claude 13.12.2026). WORK_TEST/HOST_HOLD.
const C80_R170_5481_WORK_TEST_CANDIDATE = {
  id: 'c80-r170-54812220-v12a-terassi-ikkuna-kuva-sc17001-sc17004-work-test',
  label: 'C80 R170 - V12A terassi-ikkuna kuva - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r170-54812220-v12a-terassi-ikkuna-kuva-sc17001-sc17004-work-test.glb`,
  objectKey: 'work-test/c80-r170-54812220-v12a-terassi-ikkuna-kuva-sc17001-sc17004-work-test.glb',
  expectedSize: 68_052_772,
  expectedSha256: '54812220eafbdbfd4681cabc6a5bf2bd0400a34a935143efb6c39c107abdaf89',
} as const satisfies PrivateWorkTestCandidate;

// R169: R167 + D2F kitchen photo comparison (island worktop, window sash room side, airflow arrows service-only) (Claude 13.12.2026). WORK_TEST/HOST_HOLD.
const C80_R169_5D9E_WORK_TEST_CANDIDATE = {
  id: 'c80-r169-5d9ed235-v12a-d2f-keittio-kuva-sc16901-sc16904-work-test',
  label: 'C80 R169 - V12A D2F keittiö kuva - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r169-5d9ed235-v12a-d2f-keittio-kuva-sc16901-sc16904-work-test.glb`,
  objectKey: 'work-test/c80-r169-5d9ed235-v12a-d2f-keittio-kuva-sc16901-sc16904-work-test.glb',
  expectedSize: 67_487_276,
  expectedSha256: '5d9ed235075b4d052dab970ad6f914f7a76cc80119cc2e174ec9868647c53d28',
} as const satisfies PrivateWorkTestCandidate;

// R167: R165 + ChatGPT R166 roof technology in all four views, R156/R165 materials restored, building-services materials (Claude 13.12.2026). WORK_TEST/HOST_HOLD.
const C80_R167_B6C7_WORK_TEST_CANDIDATE = {
  id: 'c80-r167-b6c7cf3b-v12a-r166-katto-sc16701-sc16704-work-test',
  label: 'C80 R167 - V12A R166 katto - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r167-b6c7cf3b-v12a-r166-katto-sc16701-sc16704-work-test.glb`,
  objectKey: 'work-test/c80-r167-b6c7cf3b-v12a-r166-katto-sc16701-sc16704-work-test.glb',
  expectedSize: 67_448_960,
  expectedSha256: 'b6c7cf3bd9f93b736320d0a5eba3266b3f05a8ec772e2f497a13df8199886e33',
} as const satisfies PrivateWorkTestCandidate;

// R165: R164 + V11A materials in all views, 2F kitchen shaft, sauna windows (Claude 13.12.2026). WORK_TEST/HOST_HOLD.
const C80_R165_3869_WORK_TEST_CANDIDATE = {
  id: 'c80-r165-38692d37-v11a-materiaalit-sc16501-sc16504-work-test',
  label: 'C80 R165 - V11A materiaalit - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r165-38692d37-v11a-materiaalit-sc16501-sc16504-work-test.glb`,
  objectKey: 'work-test/c80-r165-38692d37-v11a-materiaalit-sc16501-sc16504-work-test.glb',
  expectedSize: 62_493_932,
  expectedSha256: '38692d3771092a07de463d084ad436fe183a7c8756c9b6e9f96419e6e1385595',
} as const satisfies PrivateWorkTestCandidate;

// R164: R163 + D1F KPH photo materials (Claude 13.12.2026). WORK_TEST/HOST_HOLD.
const C80_R164_C885_WORK_TEST_CANDIDATE = {
  id: 'c80-r164-c88581a7-kph-kuvamateriaalit-sc16401-sc16404-work-test',
  label: 'C80 R164 - KPH kuvamateriaalit - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r164-c88581a7-kph-kuvamateriaalit-sc16401-sc16404-work-test.glb`,
  objectKey: 'work-test/c80-r164-c88581a7-kph-kuvamateriaalit-sc16401-sc16404-work-test.glb',
  expectedSize: 61_847_788,
  expectedSha256: 'c88581a797ac286964b53bd5c804d8a1781745b7370f19175023a4f6aef50d6d',
} as const satisfies PrivateWorkTestCandidate;

// R163: R162 + D2F upper light shafts + aerial roof penetrations (Claude 13.12.2026). WORK_TEST/HOST_HOLD.
const C80_R163_A6C7_WORK_TEST_CANDIDATE = {
  id: 'c80-r163-a6c753a6-d2f-valokuilut-sc16301-sc16304-work-test',
  label: 'C80 R163 - D2F valokuilut + kattoläpiviennit - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r163-a6c753a6-d2f-valokuilut-sc16301-sc16304-work-test.glb`,
  objectKey: 'work-test/c80-r163-a6c753a6-d2f-valokuilut-sc16301-sc16304-work-test.glb',
  expectedSize: 61_783_968,
  expectedSha256: 'a6c753a6ead3e3c6f40c95801a12dd8365c5bd32bada2f9953420a270adeaf22',
} as const satisfies PrivateWorkTestCandidate;

// R162: R161 + KIV005 inner parts + D1F floor heating B/C reroute (Claude 13.12.2026). WORK_TEST/HOST_HOLD.
const C80_R162_47BC_WORK_TEST_CANDIDATE = {
  id: 'c80-r162-47bc92f0-kiv005-ll-sc16201-sc16204-work-test',
  label: 'C80 R162 - KIV005 + lattialämmitys B/C - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r162-47bc92f0-kiv005-ll-sc16201-sc16204-work-test.glb`,
  objectKey: 'work-test/c80-r162-47bc92f0-kiv005-ll-sc16201-sc16204-work-test.glb',
  expectedSize: 61_754_988,
  expectedSha256: '47bc92f059af27869f975e49d4238af4a0da659da6895fbb4040d63abc23c84c',
} as const satisfies PrivateWorkTestCandidate;

// R161: R121 + ChatGPT R160 A-D MEP + metadata/four views (Claude 12.12.2026). WORK_TEST/HOST_HOLD.
const C80_R161_E4C5_WORK_TEST_CANDIDATE = {
  id: 'c80-r161-e4c5f8cb-ad-tate-sc16101-sc16104-work-test',
  label: 'C80 R161 - A-D talotekniikka - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r161-e4c5f8cb-ad-tate-sc16101-sc16104-work-test.glb`,
  objectKey: 'work-test/c80-r161-e4c5f8cb-ad-tate-sc16101-sc16104-work-test.glb',
  expectedSize: 61_091_480,
  expectedSha256: 'e4c5f8cbe8cafa1aa7348c7f651c6aacb89313ec5bd7cb71785b890e5ed8c98f',
} as const satisfies PrivateWorkTestCandidate;

// R121: R120L + D1F floor heating A/B/C (DEVI DTIP-10, 2015 design), owner 9.12.2026. WORK_TEST/HOST_HOLD.
const C80_R121_73DB_WORK_TEST_CANDIDATE = {
  id: 'c80-r121-73db0911-d-2f-sc12101-sc12104-work-test',
  label: 'C80 R121 - D1F lattialämmitys A/B/C - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r121-73db0911-d-2f-sc12101-sc12104-work-test.glb`,
  objectKey: 'work-test/c80-r121-73db0911-d-2f-sc12101-sc12104-work-test.glb',
  expectedSize: 36_402_508,
  expectedSha256: '73db0911d807afa67cf360e0cdf47e91b86d6955c7a7897cc272e842d69bd973',
} as const satisfies PrivateWorkTestCandidate;

// R120L: mobile-weight copy of R120 07732d71 (kept scenes byte-identical), owner 8.12.2026 23.25. WORK_TEST/HOST_HOLD.
const C80_R120L_EEB6_WORK_TEST_CANDIDATE = {
  id: 'c80-r120l-eeb6646f-d-2f-sc12001-sc12004-light-work-test',
  label: 'C80 R120L - R120 kevyt (mobiili) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r120l-eeb6646f-d-2f-sc12001-sc12004-light-work-test.glb`,
  objectKey: 'work-test/c80-r120l-eeb6646f-d-2f-sc12001-sc12004-light-work-test.glb',
  expectedSize: 37_977_972,
  expectedSha256: 'eeb6646f292d38959c0ab999b53c741079d2728119ac7c0a0f330513e33e41e4',
} as const satisfies PrivateWorkTestCandidate;

// R120: R119 + High T6-T8 8.12.2026 (D1F north recess, ladder hooks). WORK_TEST/HOST_HOLD.
const C80_R120_0773_WORK_TEST_CANDIDATE = {
  id: 'c80-r120-07732d71-d-2f-sc12001-sc12004-work-test',
  label: 'C80 R120 - D:n pohjoissyvennys ja tikaskoukut - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r120-07732d71-d-2f-sc12001-sc12004-work-test.glb`,
  objectKey: 'work-test/c80-r120-07732d71-d-2f-sc12001-sc12004-work-test.glb',
  expectedSize: 82_213_520,
  expectedSha256: '07732d714a795cea1f873b757744f194a039f92b12375e148a3912a3670da22f',
} as const satisfies PrivateWorkTestCandidate;

// R107: R106 + owner observations 6.12.2026 17.21. WORK_TEST/HOST_HOLD.
const C80_R107_4CDF_WORK_TEST_CANDIDATE = {
  id: 'c80-r107-4cdf7579-d-2f-sc10701-sc10704-work-test',
  label: 'C80 R107 - havainnot R106 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r107-4cdf7579-d-2f-sc10701-sc10704-work-test.glb`,
  objectKey: 'work-test/c80-r107-4cdf7579-d-2f-sc10701-sc10704-work-test.glb',
  expectedSize: 90_480_524,
  expectedSha256: '4cdf75795eb4d62a0c1de34b35063aec378a051104ed5a36d5171b9cc08a6834',
} as const satisfies PrivateWorkTestCandidate;

// R106: R105 + Sol photo cards V11-V15 (6.12.2026). WORK_TEST/HOST_HOLD.
const C80_R106_F800_WORK_TEST_CANDIDATE = {
  id: 'c80-r106-f800f402-d-2f-sc10601-sc10604-work-test',
  label: 'C80 R106 - kortit V11-V15 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r106-f800f402-d-2f-sc10601-sc10604-work-test.glb`,
  objectKey: 'work-test/c80-r106-f800f402-d-2f-sc10601-sc10604-work-test.glb',
  expectedSize: 90_185_492,
  expectedSha256: 'f800f40269feb4c04a8aca31cd1a93796a86228d97f872db30ea5c8564775c0d',
} as const satisfies PrivateWorkTestCandidate;

// R105: R104 + owner observations 6.12.2026 15.27 and Sol V6. WORK_TEST/HOST_HOLD.
const C80_R105_B30D_WORK_TEST_CANDIDATE = {
  id: 'c80-r105-b30d0890-d-2f-sc10501-sc10504-work-test',
  label: 'C80 R105 - havainnot R104 + V6 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r105-b30d0890-d-2f-sc10501-sc10504-work-test.glb`,
  objectKey: 'work-test/c80-r105-b30d0890-d-2f-sc10501-sc10504-work-test.glb',
  expectedSize: 89_780_588,
  expectedSha256: 'b30d0890dfa44bd05e010c8f2798b73d141195ea788c3b24750fc7b92fe5d00e',
} as const satisfies PrivateWorkTestCandidate;

// R104: R103 + owner observations 6.12.2026 14.34 and Sol photo cards V1-V5. WORK_TEST/HOST_HOLD.
const C80_R104_1CB5_WORK_TEST_CANDIDATE = {
  id: 'c80-r104-1cb5e6ab-d-2f-sc10401-sc10404-work-test',
  label: 'C80 R104 - havainnot 6.12 + kortit V1-V5 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r104-1cb5e6ab-d-2f-sc10401-sc10404-work-test.glb`,
  objectKey: 'work-test/c80-r104-1cb5e6ab-d-2f-sc10401-sc10404-work-test.glb',
  expectedSize: 87_867_472,
  expectedSha256: '1cb5e6ab6f3849062ab1ae26eb68b242222beff149f8d7e299885c96615cec25',
} as const satisfies PrivateWorkTestCandidate;

// R103: R102 + owner production observations 6.12.2026 (downpipes, balconies A-C like D, colours, plinth). WORK_TEST/HOST_HOLD.
const C80_R103_ADC6_WORK_TEST_CANDIDATE = {
  id: 'c80-r103-adc66020-d-2f-sc10301-sc10304-work-test',
  label: 'C80 R103 - omistajan havainnot 6.12 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r103-adc66020-d-2f-sc10301-sc10304-work-test.glb`,
  objectKey: 'work-test/c80-r103-adc66020-d-2f-sc10301-sc10304-work-test.glb',
  expectedSize: 86_059_472,
  expectedSha256: 'adc660200e8af75f895b733dc64ae3e4f2e4499cc438811d1c49d9b12dbafdf9',
} as const satisfies PrivateWorkTestCandidate;

// R102: R101 + owner photo approvals K2-K8 (camera-free model changes). WORK_TEST/HOST_HOLD.
const C80_R102_F7EA_WORK_TEST_CANDIDATE = {
  id: 'c80-r102-f7ea8d32-d-2f-sc10201-sc10204-work-test',
  label: 'C80 R102 - omistajan kuvahyväksynnät K2-K8 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r102-f7ea8d32-d-2f-sc10201-sc10204-work-test.glb`,
  objectKey: 'work-test/c80-r102-f7ea8d32-d-2f-sc10201-sc10204-work-test.glb',
  expectedSize: 84_015_256,
  expectedSha256: 'f7ea8d3248cbe17c438310829bbfd445b1b12b54e31de33d3445daf5575b0e44',
} as const satisfies PrivateWorkTestCandidate;

const C80_R58_H17_H18_WORK_TEST_CANDIDATE = {
  id: 'c80-r58-h17-h18-8bd26e0b-d-2f-sc1001-sc1004-work-test',
  label: 'C80 R58 H17/H18 - A/B/C-julkisivut ja lasit - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r58-h17-h18-8bd26e0b-d-2f-sc1001-sc1004-work-test.glb`,
  objectKey: 'work-test/c80-r58-h17-h18-8bd26e0b-d-2f-sc1001-sc1004-work-test.glb',
  expectedSize: 74_965_656,
  expectedSha256: '8bd26e0be8f6e5a170b549d22c889df9cbf75ab0ab22f1ac8d06bf0199c4bb68',
} as const satisfies PrivateWorkTestCandidate;

// R58 13d6c9c8 (CLAUDE-C11-R58-PARVEKEKOKOAMINEN-20261201): R57 + balcony tops, fronts, sides and door leaves (H74/H76). WORK_TEST/HOST_HOLD.
const C80_R58_13D6_WORK_TEST_CANDIDATE = {
  id: 'c80-r58-13d6c9c8-d-2f-sc993-sc996-work-test',
  label: 'C80 R58 - A/B/C-parvekkeiden yläpinta, etuotsa, sivut ja ovilehdet + R57 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r58-13d6c9c8-d-2f-sc993-sc996-work-test.glb`,
  objectKey: 'work-test/c80-r58-13d6c9c8-d-2f-sc993-sc996-work-test.glb',
  expectedSize: 74_848_912,
  expectedSha256: '13d6c9c8e4ab777eaa0c099d5aad0fd3546d2a824650147cf8be993898300f68',
} as const satisfies PrivateWorkTestCandidate;

// R57 80a53ae6 (CLAUDE-C10-R57-LUMIESTEET-20261201): R56 + north slope snow guards (best estimate). WORK_TEST/HOST_HOLD.
const C80_R57_80A5_WORK_TEST_CANDIDATE = {
  id: 'c80-r57-80a53ae6-d-2f-sc989-sc992-work-test',
  label: 'C80 R57 - pohjoislappeiden lumiesteet + R56 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r57-80a53ae6-d-2f-sc989-sc992-work-test.glb`,
  objectKey: 'work-test/c80-r57-80a53ae6-d-2f-sc989-sc992-work-test.glb',
  expectedSize: 74_784_728,
  expectedSha256: '80a53ae690b50166587f7db9cc8926ba5382287c990236dc02e59e00655ea5d9',
} as const satisfies PrivateWorkTestCandidate;

// R56 2ef12195 (High H78): R55 + visual-only tops over the C/B/A north storages. WORK_TEST/HOST_HOLD.
const C80_R56_2EF1_WORK_TEST_CANDIDATE = {
  id: 'c80-r56-2ef12195-d-2f-sc985-sc988-work-test',
  label: 'C80 R56 - A/B/C-pohjoisvarastojen yläpinnat + R55 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r56-2ef12195-d-2f-sc985-sc988-work-test.glb`,
  objectKey: 'work-test/c80-r56-2ef12195-d-2f-sc985-sc988-work-test.glb',
  expectedSize: 74_711_124,
  expectedSha256: '2ef12195a7357ac99c1dfadb29599abd5cab98de6abae1b77c5dfdb649bc3893',
} as const satisfies PrivateWorkTestCandidate;

// R55 597607e6 (High R53 H68 + R54 H72 + R55 H77): R52 + 2F door trims + north and south white waterboards. WORK_TEST/HOST_HOLD.
const C80_R55_5976_WORK_TEST_CANDIDATE = {
  id: 'c80-r55-597607e6-d-2f-sc981-sc984-work-test',
  label: 'C80 R55 - 2F-ovilistat ja pohjois/etelävesilaudat + R52 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r55-597607e6-d-2f-sc981-sc984-work-test.glb`,
  objectKey: 'work-test/c80-r55-597607e6-d-2f-sc981-sc984-work-test.glb',
  expectedSize: 74_667_480,
  expectedSha256: '597607e69420960e9ab64c1225606e5df8447fc297365c9f70fcb502d68dc525',
} as const satisfies PrivateWorkTestCandidate;

// R52 11702872 (High R51 H44 + R52 H64): R50 + C/B/A 2F balconies from D (no glazing) + 2F balcony door frames. WORK_TEST/HOST_HOLD.
const C80_R52_1170_WORK_TEST_CANDIDATE = {
  id: 'c80-r52-11702872-d-2f-sc969-sc972-work-test',
  label: 'C80 R52 - A/B/C 2F-parvekkeet ja parvekeovien karmit + R50 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r52-11702872-d-2f-sc969-sc972-work-test.glb`,
  objectKey: 'work-test/c80-r52-11702872-d-2f-sc969-sc972-work-test.glb',
  expectedSize: 74_533_476,
  expectedSha256: '117028721f6d5b89ace5b158c154d2fd4f7ee10477da2f8a5ca0e9e02c078e55',
} as const satisfies PrivateWorkTestCandidate;

// R50 2eb2a518 (CLAUDE-C6-R50-1F-SAUMAT-20261130): R49 + white 1F seam board fills (High H29/H31/H36). WORK_TEST/HOST_HOLD.
const C80_R50_2EB2_WORK_TEST_CANDIDATE = {
  id: 'c80-r50-2eb2a518-d-2f-sc961-sc964-work-test',
  label: 'C80 R50 - 1F-saumojen valkoinen laudoitus + R49 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r50-2eb2a518-d-2f-sc961-sc964-work-test.glb`,
  objectKey: 'work-test/c80-r50-2eb2a518-d-2f-sc961-sc964-work-test.glb',
  expectedSize: 74_372_736,
  expectedSha256: '2eb2a5181f0c906aa2954603f7083e8a0c2ed95e8ebc9543d436fd4f9f7d6acd',
} as const satisfies PrivateWorkTestCandidate;

// R49 a3e3c8f1 (GPT6-R49-JAMB-MODEL-COW-20261130-A1): R48 without the old KP011 north jamb faces inside the new
// C/B/A 1F apertures (High H38). WORK_TEST/HOST_HOLD.
const C80_R49_A3E3_WORK_TEST_CANDIDATE = {
  id: 'c80-r49-a3e3c8f1-d-2f-sc957-sc960-work-test',
  label: 'C80 R49 - vanhat KP011-pielet pois uusista 1F-aukoista + R48 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r49-a3e3c8f1-d-2f-sc957-sc960-work-test.glb`,
  objectKey: 'work-test/c80-r49-a3e3c8f1-d-2f-sc957-sc960-work-test.glb',
  expectedSize: 74_339_212,
  expectedSha256: 'a3e3c8f18e9eedd2931a42c13201370c4ed18700e6189ce22f50e79ba5a63b38',
} as const satisfies PrivateWorkTestCandidate;

// R48 2b86d311 (CLAUDE-C5-R48-AUKOT-SAUMAT-20261130): R47 + High H27/H28/H30 apertures through the C/B/A 1F
// massing, dark visual-only depth boxes (H18) and D's brown bands on the north 2F seams (P1). WORK_TEST/HOST_HOLD.
const C80_R48_2B86_WORK_TEST_CANDIDATE = {
  id: 'c80-r48-2b86d311-d-2f-sc953-sc956-work-test',
  label: 'C80 R48 - A/B/C 1F-aukot massaan, tumma syvyys, pohjoissaumojen ruskeat vyöt + R47 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r48-2b86d311-d-2f-sc953-sc956-work-test.glb`,
  objectKey: 'work-test/c80-r48-2b86d311-d-2f-sc953-sc956-work-test.glb',
  expectedSize: 74_268_544,
  expectedSha256: '2b86d3114359ae4d91fb2437ed2cccbd58f782f4a10fc3988fa6d2f6e35690ba',
} as const satisfies PrivateWorkTestCandidate;

const C80_R47_0D43_WORK_TEST_CANDIDATE = {
  id: 'c80-r47-0d43c39c-d-2f-sc949-sc952-work-test',
  label: 'C80 R47 - A/B/C-julkisivut D:n mallista (1F ja 2F) + R45 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r47-0d43c39c-d-2f-sc949-sc952-work-test.glb`,
  objectKey: 'work-test/c80-r47-0d43c39c-d-2f-sc949-sc952-work-test.glb',
  expectedSize: 74_181_052,
  expectedSha256: '0d43c39c4623f6fc6f5abee7ba5dd496c28d7f478d02bd064ca6c523e6cf37e5',
} as const satisfies PrivateWorkTestCandidate;

const C80_R45_AF93_WORK_TEST_CANDIDATE = {
  id: 'c80-r45-af93f17e-d-2f-sc941-sc944-work-test',
  label: 'C80 R45 - liesikuvun siisti vektoripaneeli (rasteritarran tupla pois) + R44 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r45-af93f17e-d-2f-sc941-sc944-work-test.glb`,
  objectKey: 'work-test/c80-r45-af93f17e-d-2f-sc941-sc944-work-test.glb',
  expectedSize: 73_315_632,
  expectedSha256: 'af93f17ed0dc5ba87b7ecc3fb1a893a71693cbde0cc7e4af08b659d1a31b1002',
} as const satisfies PrivateWorkTestCandidate;

const C80_R44_6217_WORK_TEST_CANDIDATE = {
  id: 'c80-r44-621790ad-d-2f-sc937-sc940-work-test',
  label: 'C80 R44 - välkkyvät samantasoiset pinnat erotettu (mallitarkistus) + R43 - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r44-621790ad-d-2f-sc937-sc940-work-test.glb`,
  objectKey: 'work-test/c80-r44-621790ad-d-2f-sc937-sc940-work-test.glb',
  expectedSize: 73_287_116,
  expectedSha256: '621790ad5a228c894200b8b3d79e45e2c7bd52c3ce0379950050218141e2dc5b',
} as const satisfies PrivateWorkTestCandidate;

const C80_R40_FCD1_WORK_TEST_CANDIDATE = {
  id: 'c80-r40-fcd19db0-d-2f-sc921-sc924-work-test',
  label: 'C80 R40 - D-asunto, näkymäkatselmus: varaston IV-kanava metallinen (Talotekniikka) - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r40-fcd19db0-d-2f-sc921-sc924-work-test.glb`,
  objectKey: 'work-test/c80-r40-fcd19db0-d-2f-sc921-sc924-work-test.glb',
  expectedSize: 72_610_152,
  expectedSha256: 'fcd19db0a2ca50fb7dffc63c11896fe516efe4743e16bcd655fc4fc19ade81bb',
} as const satisfies PrivateWorkTestCandidate;

// R35 74f21501 (CLAUDE-FOURWAY-904-RECEIPT-20261128): FOURWAY e51bf6f5 + the three missing viewer
// views (906 whole-D service, 907/908 2F); whole D 904/906 and 2F 907/908. Viewer-ready.
const C80_R35_74F2_WORK_TEST_CANDIDATE = {
  id: 'c80-r35-74f21501-d-2f-sc904-sc908-work-test',
  label: 'C80 R35 - R34 FOURWAY: KATTO5-katto, ABC/BC-pohjoinen, D2F LV/KV + näkymät - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r35-74f21501-d-2f-sc904-sc908-work-test.glb`,
  objectKey: 'work-test/c80-r35-74f21501-d-2f-sc904-sc908-work-test.glb',
  expectedSize: 71_695_560,
  expectedSha256: '74f215012351846b4ad97c538aec8af8e471b76478d0d111c3a26a76ca39955c',
} as const satisfies PrivateWorkTestCandidate;

// R34 FOURWAY 904/905: source-verified new 3-donor + B/C north transfer.
// The original ZIP is NOT an uploaded R2 object. Keep the existing readback,
// protected upload and SHA/size checks; the unreceived viewer entry stays hidden.
const C80_R34_FOURWAY_904_905_WORK_TEST_CANDIDATE = {
  id: 'c80-r34-fourway-e51bf6f5-both-sc904-sc905-work-test',
  label: 'R34 FOURWAY 904 BOTH / 905 2F - WORK_TEST/HOST_HOLD (viewer intake pending)',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r34-fourway-e51bf6f5-both-sc904-sc905-work-test.glb`,
  objectKey: 'work-test/c80-r34-fourway-e51bf6f5-both-sc904-sc905-work-test.glb',
  expectedSize: 71_671_556,
  expectedSha256: 'e51bf6f5ea5313b3601d4e9111fde909c44f3f0f1bed51fc4e4385c8f5770995',
  viewerReady: false,
} as const satisfies PrivateWorkTestCandidate;

// R34 IV125 s894/895: source-verified append-only BOTH successor. R2 object/readback,
// exact scene selection and output-SHA sourceLinks are NOT yet verified. The Worker
// permits protected upload/verify but hides this candidate from the viewer until all
// gates are completed in the current combined viewer integration.
const C80_R34_IV125_894_895_WORK_TEST_CANDIDATE = {
  id: 'c80-r34-iv125-cdb38108-both-sc894-sc895-work-test',
  label: 'R34 IV125 scene894/895 BOTH - WORK_TEST/HOST_HOLD (viewer intake pending)',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r34-iv125-cdb38108-both-sc894-sc895-work-test.glb`,
  objectKey: 'work-test/c80-r34-iv125-cdb38108-both-sc894-sc895-work-test.glb',
  expectedSize: 69_980_160,
  expectedSha256: 'cdb3810894993a89243f12367cfc58623aca6a9a1c58f8dae2639f2b16ed5e69',
  viewerReady: false,
} as const satisfies PrivateWorkTestCandidate;

// R33 3a226f98: R32H + D2F WC open door leaf out of the wall end and floor (COW); whole D (818/819) and 2F (820/821).
const C80_R33_3A22_WORK_TEST_CANDIDATE = {
  id: 'c80-r33-3a226f98-d-2f-sc818-sc821-work-test',
  label: 'C80 R33 - koko D ja yläkerta, WC-oven korjaus, normaali ja huolto - WORK_TEST/HOST_HOLD',
  path: `${PRIVATE_WORK_TEST_PREFIX}/c80-r33-3a226f98-d-2f-sc818-sc821-work-test.glb`,
  objectKey: 'work-test/c80-r33-3a226f98-d-2f-sc818-sc821-work-test.glb',
  expectedSize: 64_697_168,
  expectedSha256: '3a226f987d5605eff523029d580b760167ae4a32f13ddd51248fe933d913c54c',
} as const satisfies PrivateWorkTestCandidate;

const PRIVATE_WORK_TEST_RUNTIME_CANDIDATES = [
  C80_M6263_MJ72_KIV005_PK1_SUCCESSOR_WORK_TEST_CANDIDATE,
  C80_TATE_MJ6263_WORK_TEST_CANDIDATE,
  C80_SUCC437_WORK_TEST_CANDIDATE,
  C80_SUCC455_LED_WORK_TEST_CANDIDATE,
  C80_SUCC455_SAVO483_WORK_TEST_CANDIDATE,
  C80_WW74_L150_WORK_TEST_CANDIDATE,
  C80_495_SAVO_SEWER_WORK_TEST_CANDIDATE,
  C80_500_WW1974_ABC_WORK_TEST_CANDIDATE,
  C80_620R22_OWNER_REVIEW_WORK_TEST_CANDIDATE,
  C80_620R21_R20_PLUS_R19_DONORS_WORK_TEST_CANDIDATE,
  C80_620R20_ALL_R19_DONORS_WORK_TEST_CANDIDATE,
  C80_620R19_ILP4_PA2_LSTEP_DONORS_WORK_TEST_CANDIDATE,
  C80_620R18_BATH_ROOM_HEIGHT_2350_WORK_TEST_CANDIDATE,
  C80_620R17_BATH_CEILING_NO_HOLE_WORK_TEST_CANDIDATE,
  C80_620R16_BATH_CEILING_KSO125_WORK_TEST_CANDIDATE,
  C80_620R15_OWNER_REVIEW_LATE_WORK_TEST_CANDIDATE,
  C80_620R14_OWNER_CHECKLIST_WORK_TEST_CANDIDATE,
  C80_620R13_OWNER_REVIEW_WORK_TEST_CANDIDATE,
  C80_620R12_OWNER_REVIEW_WORK_TEST_CANDIDATE,
  C80_620R11_CLEARANCE_WORK_TEST_CANDIDATE,
  C80_620R10_HIGH_DONOR_WORK_TEST_CANDIDATE,
  C80_614_OWNER_FIXES2_WORK_TEST_CANDIDATE,
  C80_608C_OWNER_FIXES_WORK_TEST_CANDIDATE,
  C80_602_ALL5_K04_WORK_TEST_CANDIDATE,
  C80_530_V27_NO_TRENCH_WORK_TEST_CANDIDATE,
  C80_524_RAIN_ZONES_WORK_TEST_CANDIDATE,
  C80_TATE_INTERIOR_WORK_TEST_CANDIDATE,
  C80_TATE_THREE_DELTA_WORK_TEST_CANDIDATE,
  C80_P02_TATE_INTEGRATED_WORK_TEST_CANDIDATE,
  C80_P02_WATER_INTEGRATED_WORK_TEST_CANDIDATE,
  V69P12R1_SINK_FAUCET_WORK_TEST_CANDIDATE,
  SIX6_RAIL900_WORK_TEST_CANDIDATE,
  K17_RAIL900_WORK_TEST_CANDIDATE,
  C80R2_V27_D_TERRACE_165MM_WORK_TEST_CANDIDATE,
  D_C80R2_UNIFIED64_C018_WORK_TEST_CANDIDATE,
  D_C80_HI20_UNIFIED52_BOTH_WORK_TEST_CANDIDATE,
  D_C80R2_108SCENE_K17_MAT01_WORK_TEST_CANDIDATE,
  D_C80_HI20_K17_SC49_WORK_TEST_CANDIDATE,
  D_C80_HI20_B72_SC45_WORK_TEST_CANDIDATE,
  D_C80_HI20_WORK_TEST_CANDIDATE,
  D_C80_HI19_WORK_TEST_CANDIDATE,
  D_C80_HI18_WORK_TEST_CANDIDATE,
  D_C80_HI14_WORK_TEST_CANDIDATE,
  D_C80_HI13_WORK_TEST_CANDIDATE,
  D_C80_HI12_WORK_TEST_CANDIDATE,
  D_C80_SOURCE_ONLY_PREVIEW_CANDIDATE,
  D_C70_SOURCE_ONLY_PREVIEW_CANDIDATE,
  C80_R36_71BB_WORK_TEST_CANDIDATE,
  C80_R38_C27C_WORK_TEST_CANDIDATE,
  C80_R39_A02C_WORK_TEST_CANDIDATE,
  C80_R40_FCD1_WORK_TEST_CANDIDATE,
  C80_R43_8FF8_WORK_TEST_CANDIDATE,
  C80_R44_6217_WORK_TEST_CANDIDATE,
  C80_R45_AF93_WORK_TEST_CANDIDATE,
  C80_R47_0D43_WORK_TEST_CANDIDATE,
  C80_R48_2B86_WORK_TEST_CANDIDATE,
  C80_R49_A3E3_WORK_TEST_CANDIDATE,
  C80_R50_2EB2_WORK_TEST_CANDIDATE,
  C80_R52_1170_WORK_TEST_CANDIDATE,
  C80_R55_5976_WORK_TEST_CANDIDATE,
  C80_R56_2EF1_WORK_TEST_CANDIDATE,
  C80_R57_80A5_WORK_TEST_CANDIDATE,
  C80_R58_13D6_WORK_TEST_CANDIDATE,
  C80_R58_H17_H18_WORK_TEST_CANDIDATE,
  C80_R60_511D_WORK_TEST_CANDIDATE,
  C80_R61_7623_WORK_TEST_CANDIDATE,
  C80_R101_7B53_WORK_TEST_CANDIDATE,
  C80_R102_F7EA_WORK_TEST_CANDIDATE,
  C80_R103_ADC6_WORK_TEST_CANDIDATE,
  C80_R104_1CB5_WORK_TEST_CANDIDATE,
  C80_R105_B30D_WORK_TEST_CANDIDATE,
  C80_R106_F800_WORK_TEST_CANDIDATE,
  C80_R107_4CDF_WORK_TEST_CANDIDATE,
  C80_R108_D2B2_WORK_TEST_CANDIDATE,
  C80_R109_51E0_WORK_TEST_CANDIDATE,
  C80_R110_50CB_WORK_TEST_CANDIDATE,
  C80_R111_9FFE_WORK_TEST_CANDIDATE,
  C80_R112_D369_WORK_TEST_CANDIDATE,
  C80_R113_8F67_WORK_TEST_CANDIDATE,
  C80_R113L_C8CD_WORK_TEST_CANDIDATE,
  C80_R114_88BF_WORK_TEST_CANDIDATE,
  C80_R115_EEA3_WORK_TEST_CANDIDATE,
  C80_R116_0D7D_WORK_TEST_CANDIDATE,
  C80_R117_4CD1_WORK_TEST_CANDIDATE,
  C80_R118_6162_WORK_TEST_CANDIDATE,
  C80_R119_272E_WORK_TEST_CANDIDATE,
  C80_R120_0773_WORK_TEST_CANDIDATE,
  C80_R120L_EEB6_WORK_TEST_CANDIDATE,
  C80_R121_73DB_WORK_TEST_CANDIDATE,
  C80_R161_E4C5_WORK_TEST_CANDIDATE,
  C80_R162_47BC_WORK_TEST_CANDIDATE,
  C80_R163_A6C7_WORK_TEST_CANDIDATE,
  C80_R164_C885_WORK_TEST_CANDIDATE,
  C80_R165_3869_WORK_TEST_CANDIDATE,
  C80_R167_B6C7_WORK_TEST_CANDIDATE,
  C80_R169_5D9E_WORK_TEST_CANDIDATE,
  C80_R170_5481_WORK_TEST_CANDIDATE,
  C80_R171_64A3_WORK_TEST_CANDIDATE,
  C80_R172_665D_WORK_TEST_CANDIDATE,
  C80_R173_B125_WORK_TEST_CANDIDATE,
  C80_R174_0418_WORK_TEST_CANDIDATE,
  C80_R175_93B0_WORK_TEST_CANDIDATE,
  C80_R176_1B94_WORK_TEST_CANDIDATE,
  C80_R187_3A42_WORK_TEST_CANDIDATE,
  C80_R188D_10C9_WORK_TEST_CANDIDATE,
  C80_R188E_1B6F_WORK_TEST_CANDIDATE,
  C80_R188F_8B26_WORK_TEST_CANDIDATE,
  C80_R188G_941C_WORK_TEST_CANDIDATE,
  C80_R188H_A118_WORK_TEST_CANDIDATE,
  C80_R188I_B2CC_WORK_TEST_CANDIDATE,
  C80_R188P_5352_WORK_TEST_CANDIDATE,
  C80_R188R_4689_WORK_TEST_CANDIDATE,
  C80_R188T_CC46_WORK_TEST_CANDIDATE,
  C80_R188U_7EA2_WORK_TEST_CANDIDATE,
  C80_R188V_94CA_WORK_TEST_CANDIDATE,
  C80_R188W_0D3D_WORK_TEST_CANDIDATE,
  C80_R188X_F636_WORK_TEST_CANDIDATE,
  C80_R188Y_AE08_WORK_TEST_CANDIDATE,
  C80_R188Z_6A1A_WORK_TEST_CANDIDATE,
  C80_R189A_940D_WORK_TEST_CANDIDATE,
  C80_R189B_3DCB_WORK_TEST_CANDIDATE,
  C80_R189C_39AE_WORK_TEST_CANDIDATE,
  C80_R189D_990A_WORK_TEST_CANDIDATE,
  C80_R189E_12AA_WORK_TEST_CANDIDATE,
  C80_R189F_FD08_WORK_TEST_CANDIDATE,
  C80_R189G_D774_WORK_TEST_CANDIDATE,
  C80_R189H_FDBC_WORK_TEST_CANDIDATE,
  C80_R189I_B446_WORK_TEST_CANDIDATE,
  C80_R189J_83A6_WORK_TEST_CANDIDATE,
  C80_R189K_132C_WORK_TEST_CANDIDATE,
  C80_R189L_0AA7_WORK_TEST_CANDIDATE,
  C80_R189M_FC5E_WORK_TEST_CANDIDATE,
  C80_R189N_A9A7_WORK_TEST_CANDIDATE,
  C80_R189O_4C52_WORK_TEST_CANDIDATE,
  C80_R189P_BB9F_WORK_TEST_CANDIDATE,
  C80_R189Q_9FCE_WORK_TEST_CANDIDATE,
  C80_R189R_3114_WORK_TEST_CANDIDATE,
  C80_R189S_0710_WORK_TEST_CANDIDATE,
  C80_R189T_75D4_WORK_TEST_CANDIDATE,
  C80_R189U_A1A3_WORK_TEST_CANDIDATE,
  C80_R189V_B3F9_WORK_TEST_CANDIDATE,
  C80_R189W_EDE9_WORK_TEST_CANDIDATE,
  C80_R189X_6F21_WORK_TEST_CANDIDATE,
  C80_R189Y_EFA1_WORK_TEST_CANDIDATE,
  C80_R189Z_CB23_WORK_TEST_CANDIDATE,
  C80_R190A_AB9C_WORK_TEST_CANDIDATE,
  C80_R190B_E2EF_WORK_TEST_CANDIDATE,
  C80_R190C_5D4A_WORK_TEST_CANDIDATE,
  C80_R190D_DA4A_WORK_TEST_CANDIDATE,
  C80_R190E_6716_WORK_TEST_CANDIDATE,
  C80_R190F_3088_WORK_TEST_CANDIDATE,
  C80_R190G_B7D5_WORK_TEST_CANDIDATE,
  C80_R190H_719C_WORK_TEST_CANDIDATE,
  C80_R190I_310B_WORK_TEST_CANDIDATE,
  C80_R190J_F980_WORK_TEST_CANDIDATE,
  R189F_D_WINDOW_MODULE_V9_WORK_TEST_CANDIDATE,
  R189F_D_WINDOW_MODULE_V13_WORK_TEST_CANDIDATE,
  R189F_D_WINDOW_MODULE_V12_WORK_TEST_CANDIDATE,
  R189F_D_WINDOW_MODULE_V11_WORK_TEST_CANDIDATE,
  R189F_D_WINDOW_MODULE_V8_WORK_TEST_CANDIDATE,
  R189F_D_WINDOW_MODULE_V7_WORK_TEST_CANDIDATE,
  R189F_D_WINDOW_MODULE_V6_WORK_TEST_CANDIDATE,
  R189F_D_WINDOW_MODULE_V4_WORK_TEST_CANDIDATE,
  R189F_D_WINDOW_MODULE_V3_WORK_TEST_CANDIDATE,
  R189F_D_WINDOW_MODULE_V2_WORK_TEST_CANDIDATE,
  R189F_D_WINDOW_MODULE_WORK_TEST_CANDIDATE,
  C80_R35_74F2_WORK_TEST_CANDIDATE,
  C80_R34_FOURWAY_904_905_WORK_TEST_CANDIDATE,
  C80_R34_IV125_894_895_WORK_TEST_CANDIDATE,
  C80_R34_9921_WORK_TEST_CANDIDATE,
  C80_R33_3A22_WORK_TEST_CANDIDATE,
  C80_R32H_C26D_WORK_TEST_CANDIDATE,
  C80_R31_9E0B_WORK_TEST_CANDIDATE,
  C80_R31_R300_WORK_TEST_CANDIDATE,
  ...PRIVATE_WORK_TEST_CANDIDATES,
  M5A_Z2D_D100_D300_DIAMETER_CANDIDATE,
  M5A_Z2D_R1090_WELL_TOP_GROUND_SURFACE_CANDIDATE,
  M5A_R1125_PVK_DIAMETER_SOURCE_SPLIT_CANDIDATE,
  M5A_R1125_SCENE64_NUMBERED_ROUTES_CANDIDATE,
  M5B_R1109_FIVE_DOWNSPOUT_PRESENCE_ZONES_CANDIDATE,
  M5A_R1115_SOK23_PLANNED_RAISE_PRESENCE_CANDIDATE,
  P137E_D1F_THREE_WALL_MOUNTED_THEMOS_CANDIDATE,
  D1F_COMBINED_WALL_115_100_CANDIDATE,
  D1F_MEASURED_WALL_BASIN_CANDIDATE,
  D1F_FINISHED_FACE_2360_CANDIDATE,
  D1F_FOUR_REVIEW_CORRECTIONS_CANDIDATE,
  D1F_BATHROOM_SURFACES_CANDIDATE,
  D1F_WC_THEMO_CANDIDATE,
  D1F_SERVICE_CANDIDATE,
  D1F_WC3530_CENTERED_CANDIDATE,
  D1F_WC450_CLOSED_CANDIDATE,
  D1F_WC450_SURFACE_FIX_CANDIDATE,
  D1F_ODENSVIK_BASIN_CORRECTION_CANDIDATE,
  D1F_ODENSVIK_WINDING_CORRECTED_ZIP_CANDIDATE,
  D1F_KPH_010204_ZIP_CANDIDATE,
  D1F_SHOWER_PHOTO_CANDIDATE,
  D1F_SCENE156_SOURCE_ROOM_WORK_TEST_CANDIDATE,
  D1F_SOURCE156_SEVEN_CAMERA_CUTAWAY_CANDIDATE,
  D1F_SOURCE156_FLOOR_V02_B_SEVEN_CAMERA_CANDIDATE,
  SHARED300_SCENE299_DEFAULT_CANDIDATE,
  AUTO_LINJASTOTESTI_SHARED300_SAUNA_1ONONK83_CANDIDATE,
  AUTO_YLISRINNE_KOKO_RAKENNUS_T12_TONTTIRAJA_KATTOLUUKKU1985_WORK_TEST_20261019_1QLW0IOG_CANDIDATE,
  AUTO_YLISRINNE_SALAOJAT_KOKO_JARJESTELMA_LOPPUKATSELMUS_WORK_TEST_20261020_1WVOUCZR_CANDIDATE,
  AUTO_YLISRINNE_D1F_KPH09_THEMO_KYTKINLINJA_WORK_TEST_SOURCE68_20261019_1I7YH3UN_CANDIDATE,
  AUTO_YLISRINNE_D1F_KPH09_KEINU_JA_KIERTO_WORK_TEST_20261020_1ECBCHK9_CANDIDATE,
  AUTO_YLISRINNE_SHARED301_KPH09_ROCKER_ROTARY_USER_TOP1020_WORK_TEST_20261020_1DYF7YBK_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_KPH09_PHOTO_PROPORTIONS_WORK_TEST_20261020_1HIDRKMI_CANDIDATE,
  AUTO_YLISRINNE_D2015_SAHKO_RYHMAT_JA_ERIKOISMERKINNAT_P186E_X1_WORK_TEST_20261020_1UPLDDRW_CANDIDATE,
  AUTO_YLISRINNE_SALAOJAT_RING_R2_KAIVOT_KULMISSA_PVK_D500_WORK_TEST_20261020_1YETNBQU_CANDIDATE,
  AUTO_YLISRINNE_D2015_LATTIALAMMITYS_KAAPELIT_ABC_P186C_X2R_WORK_TEST_20261020_1TVD8O38_CANDIDATE,
  AUTO_YLISRINNE_D_TERASSI_WORK_TEST_20261020_1YOVLX2V_CANDIDATE,
  AUTO_YLISRINNE_D2015_P186E_X1_ERILLISVIENTI_WORK_TEST_20261021_1LTFR1LY_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_GLTF_RAKENNEKORJAUS_WORK_TEST_20261021_1SNJ66TN_CANDIDATE,
  AUTO_YLISRINNE_D2015_D2F_SOURCELINKS_WORK_TEST_20261021_1JZKNHGQ_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_KPH09_LASIKAARI_RITILAT_KYTKINKEHYS_WORK_TEST_20261021_15ZEABSU_CANDIDATE,
  AUTO_YLISRINNE_SALAOJAT_RING_R2_SOURCELINKS_WORK_TEST_20261021_10YZXIPU_CANDIDATE,
  AUTO_YLISRINNE_D_TERASSI_SOURCELINKS_WORK_TEST_20261021_1VCG9VUE_CANDIDATE,
  AUTO_YLISRINNE_T12_VALOAUKOT_SOURCELINKS8_WORK_TEST_20261021_1AAD4L4S_CANDIDATE,
  AUTO_YLISRINNE_T12_AC_TILATOPOLOGIA36_WORK_TEST_20261021_1KDUBCHT_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_KPH09_M5B_SOK_KULMAT_SOURCELINKS_WORK_TEST_20261021_1L9NLRVN_CANDIDATE,
  AUTO_YLISRINNE_SALAOJAT_RING_R2_BOUNDARY_MARKERS_SOURCELINKS_WORK_TEST_20261021_1NEXUOHV_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_PEILIKAAPPI_SOURCELINKS15_WORK_TEST_20261021_1WHVAUWZ_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_PEILIKAAPPI_SEINALAHDE_WORK_TEST_20261021_1Z6J7HRV_CANDIDATE,
  AUTO_YLISRINNE_D2015_IV_P145A_SOURCELINKS_WORK_TEST_20261021_184MV2HZ_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_PEILIKAAPPI_SISAINEN_SEINAVIITE_WORK_TEST_20261021_1BV68SDQ_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_KPH09_NORDIC3_3530_WC_KOMPONENTTI_WORK_TEST_20261022_11O4ZCXX_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_KPH09_NORDIC3_3530_WC_V2_WORK_TEST_20261022_1BOVC16K_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_KPH09_IV_KATTOLIITOS_WORK_TEST_20261022_1MOWKPIT_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_KPH09_LASIKAARI_SUUNTA_WORK_TEST_20261021_1X3WVDJS_CANDIDATE,
  AUTO_YLISRINNE_G3_2017_KVV_XY_SOURCE_LINES_WORK_TEST_20261022_1EO3AFQZ_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_SOURCELINKS6_METADATA_ONLY_OLD_KPH_GEOMETRY_WORK_TEST_20261022_19OZAJRD_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_KPH09_HAVAINTOTILA8_9_SOURCELINKS_WORK_TEST_20261022_10LODCSN_CANDIDATE,
  AUTO_YLISRINNE_D2015_P186E_X1_HIERARCHY_ORIG_SCENE64_WORK_TEST_20261021_1LDXJEYA_CANDIDATE,
  AUTO_YLISRINNE_D2015_P186E_X1_SOURCE_LINKS34_ORIG_SCENE64_WORK_TEST_20261022_1TNJFN6M_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_KPH09_KYTKINKEHYS_B_MITTAMETADATA_WORK_TEST_20261022_1IRVBUX7_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_KPH09_ALANUPPI_VALOHIMMENNIN_WORK_TEST_20261022_1PPCUQB9_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_KPH09_IV1_SISAKATON_AUKOTUS_WORK_TEST_20261022_1SAP5ZNN_CANDIDATE,
  AUTO_YLISRINNE_D2F_VK1_PAX_A_WORK_TEST_20261022_1BI7Z2NV_CANDIDATE,
  AUTO_YLISRINNE_D2F_VK1_PAX_B_WORK_TEST_20261022_11G28B0J_CANDIDATE,
  AUTO_YLISRINNE_T12_KATTOLUUKKU_1985_SOURCELINKS_V2_WORK_TEST_20261022_1IXVVITL_CANDIDATE,
  AUTO_YLISRINNE_SALAOJAT_RING_R2_NW_SUUNNITELMAVIITE_WORK_TEST_20261022_1SZ2JKX7_CANDIDATE,
  AUTO_YLISRINNE_D2F_VK1_PAX15_SOURCELINKS_V2_20261022_1LW1JPFM_CANDIDATE,
  AUTO_YLISRINNE_D2F_VK1_PAX15_SOURCELINKS_V2_20261022_1IWKEI29_CANDIDATE,
  AUTO_YLISRINNE_SALAOJAT_RING_R2_PVK_CLEARANCE_WORK_TEST_20261022_1OB3OQH5_CANDIDATE,
  AUTO_YLISRINNE_SALAOJAT_RING_R2_PVK_CLEARANCE_SOK12_NAKYVYYS_WORK_TEST_20261022_1BZB45B9_CANDIDATE,
  AUTO_YLISRINNE_D2015_D2F_KESKUSKAAVIO2014_SOURCELINKS_WORK_TEST_20261022_1WDQV2K5_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_KPH09_IV1_SOURCEDOCID_V2_WORK_TEST_20261022_1DJAESIS_CANDIDATE,
  AUTO_YLISRINNE_G1C_AUTOKATOS_P6_NELJA_KATETTUA_WORK_TEST_20261022_18JRZ20W_CANDIDATE,
  AUTO_YLISRINNE_T12_VALOAUKOT_KATTOPINNAN_NAKYVYYS_WORK_TEST_20261022_1TDRLK2Z_CANDIDATE,
  AUTO_YLISRINNE_SALAOJAT_RING_R2_SOK12_OPASTEIDEN_LAHDELINKIT_WORK_TEST_20261022_1EIBP5HC_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_KPH09_IV1_DOCID_V2_SAUNA_2IKKUNAA_V074_SOURCELINKS_WORK_TEST_20261022_10JD6XH1_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_KPH09_VIESER_DESIGN_51290_WORK_TEST_20261022_17X6TTNS_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_KPH09_KAIVONKANNET_VALOKUVA_20VIILTOA_WORK_TEST_20261022_1OED6MBD_CANDIDATE,
  AUTO_YLISRINNE_SHARED302_KPH09_KAIVONKANNET_VALOKUVA_VIILLOT_REUNA_TUMMA_WORK_TEST_20261022_1YU3VUTA_CANDIDATE,
  AUTO_YLISRINNE_D_TERASSI_L_ASKELMA_V2_WORK_TEST_20261022_1MP4FCTE_CANDIDATE,
  AUTO_YLISRINNE_G1C_P6_4KATETTUA_DOCID_WORK_TEST_20261022_1IEXMV8D_CANDIDATE,
  AUTO_YLISRINNE_T12_8_VALOAUKON_ROOLIMERKIT_WORK_TEST_20261022_1CTOPNCO_CANDIDATE,
  AUTO_YLISRINNE_KPH09_20_VIILTOA_VALOKUVASTA_TARKISTETTU_WORK_TEST_20261022_1YRN2DLK_CANDIDATE,
  AUTO_YLISRINNE_D_TERASSI_L_ASKELMA_V3_WORK_TEST_20261022_1WJQJBT9_CANDIDATE,
  AUTO_YLISRINNE_D_TERASSI_L_ASKELMA_V4_LOCAL_TERRAIN_CLIP_WORK_TEST_20261022_1UQGNUTC_CANDIDATE,
  AUTO_YLISRINNE_T12_8_VALOAUKON_3D_FOOTPRINTIT_WORK_TEST_20261022_1OR2PXPG_CANDIDATE,
  AUTO_YLISRINNE_D1F_ETEISEN_KAAPIT_2015_5_MODULES_WORK_TEST_20261022_1IMCI825_CANDIDATE,
  AUTO_YLISRINNE_KPH09_20_VIILTOA_OMISTAJAN_AUKOTUSHYVAKSYNTA_METADATA_WORK_TEST_20261022_1BC9JI7W_CANDIDATE,
  AUTO_YLISRINNE_D2F_2015_3_OVILEHTEA_AVATTU_SULJETTU_WORK_TEST_20261022_1WVGYFGT_CANDIDATE,
  AUTO_YLISRINNE_D2F_2015_KEITTION_SEINAKAAPIT_WORK_TEST_20261022_1UM19VWZ_CANDIDATE,
  AUTO_YLISRINNE_D1F_ETEISEN_KAAPIT_2015_GAP_APPROX300_WORK_TEST_20261022_1NZFANJF_CANDIDATE,
  AUTO_YLISRINNE_D_TERASSI_L_ASKELMA_V5_TERRAIN_EDGE_CONTINUITY_WORK_TEST_20261022_1PPWEKWQ_CANDIDATE,
  AUTO_YLISRINNE_D2F_2015_KEITTION_SEINAKAAPIT_SOURCELINKS_WORK_TEST_20261022_1KJEK3BT_CANDIDATE,
  AUTO_YLISRINNE_T12_A_D_PAASISAANKAYNTIEN_OVILEHDET_WORK_TEST_20261022_1IUH5KDR_CANDIDATE,
  AUTO_YLISRINNE_2015_LASTENHUONE_NORDLI3_ME3104_SOURCE_ONLY_WORK_TEST_20261022_1TGCZXNO_CANDIDATE,
  AUTO_YLISRINNE_T12_1974_AC_1F_MARKATILASEINAT_WORK_TEST_20261022_1NFLAQXG_CANDIDATE,
  AUTO_YLISRINNE_D2F_2015_KEITTION_KAAPIT_SISAOVET_KIINNI_SOURCELINKS_WORK_TEST_20261022_1A6EVZLM_CANDIDATE,
  AUTO_YLISRINNE_T12_1974_ABC_2F_HUONEJAKOSEINAT_WORK_TEST_20261022_1DXW1YUZ_CANDIDATE,
  AUTO_YLISRINNE_2015_LASTENHUONE_9KALUSTETTA_SKALAND_SIGURD_WORK_TEST_20261022_1I5ZENUU_CANDIDATE,
  AUTO_YLISRINNE_T12_1974_ABC_1F_ETELA_TK_VH_SOURCE_PLAN_WORK_TEST_20261022_1VVKQRN5_CANDIDATE,
  AUTO_YLISRINNE_T12_1974_ABC_1F_ETEINEN_KAYTAVA_JAKOSEINAT_WORK_TEST_20261022_1YE5PZ6I_CANDIDATE,
  AUTO_YLISRINNE_T12_1974_ABC_1F_H_SEINAT_TK_VH_YHDISTE_WORK_TEST_20261022_1RQZYQWY_CANDIDATE,
  AUTO_YLISRINNE_T12_1974_ABC_2F_WC_SEINAT_YHDISTE_WORK_TEST_20261022_1OMRGZYS_CANDIDATE,
  AUTO_YLISRINNE_T12_1974_ABC_1F_H_TKVH_2F_WC_YHDISTE_WORK_TEST_20261022_1JIOO3I3_CANDIDATE,
  AUTO_YLISRINNE_T12_1974_ABC_3_PORRASTA_WORK_TEST_20261022_1BFMYFMW_CANDIDATE,
  AUTO_YLISRINNE_KPH09_SAUNA_U_IKKUNAT_MITAT_WORK_TEST_20261022_1DSE7LF0_CANDIDATE,
  AUTO_YLISRINNE_KPH09_SAUNA_IKKUNAT_SYMMETRIA_USER_CONFIRMED_WORK_TEST_20261022_1VCJUDCJ_CANDIDATE,
  AUTO_YLISRINNE_KPH09_LASIKAARI_WCKANSI_OWNER_REVIEW_META_WORK_TEST_20261022_1JVCREIW_CANDIDATE,
  AUTO_YLISRINNE_D2F_2024_KITCHEN_PHOTO_CORRECTED_R1_WITH_DOORS_WORK_TEST_20261022_1UMYOVPO_CANDIDATE,
  AUTO_YLISRINNE_D1F_KAAPIT_ULKOSEINAPUOLI_PROVENANSSI_WORK_TEST_20261022_1VMOOMQL_CANDIDATE,
  AUTO_YLISRINNE_D2F_2024_KITCHEN_R2_3X600_TALL_QA_VERIFIED_WORK_TEST_20261022_1KHYPX9F_CANDIDATE,
  AUTO_YLISRINNE_D1F_KAAPIT_PAATYJEN_KUVATARKISTUS_WORK_TEST_20261022_13P6MZDM_CANDIDATE,
  AUTO_YLISRINNE_D2F_2024_KITCHEN_R3_AISLE1200_PHOTO_WORK_TEST_20261022_1MOCYC5P_CANDIDATE,
  AUTO_YLISRINNE_D_TERASSI_L_ASKELMA_V6_WEST_LEG_TERRAIN_BLEND_WORK_TEST_20261022_1JJ1KLIB_CANDIDATE,
  AUTO_YLISRINNE_D1F_KAAPIT_G1_AKSELISUUNTA_TYOKOHDISTUS_WORK_TEST_20261022_1TTTKQO5_CANDIDATE,
  AUTO_YLISRINNE_D1F_KAAPIT_POHJAPIIRUSTUS_XY_VYOHYKE_WORK_TEST_20261022_1UPG3BXE_CANDIDATE,
  AUTO_YLISRINNE_D_TERASSI_LASKELMA_V7_45JIIRI_MAASTO_WORK_TEST_20261023_1XOLDYLU_CANDIDATE,
  AUTO_YLISRINNE_D1F_KAAPIT_RAKO_LEVEYS_AVOIN_WORK_TEST_20261023_1OJ3RQAU_CANDIDATE,
  AUTO_YLISRINNE_D2F_2024_KITCHEN_R4_4TALL_OWNER_REVIEW_WORK_TEST_20261023_1K19ILGO_CANDIDATE,
  AUTO_YLISRINNE_D2F_KEITTIO_R4_4_KORKEAA_OWNER_WORK_TEST_20261023_1K6OSSKJ_CANDIDATE,
  AUTO_YLISRINNE_D2F_KEITTIO_R6_SAAREKE_VIINIKAAPPI_ETUJAKO_WORK_TEST_20261023_1IM1GFTN_CANDIDATE,
  AUTO_YLISRINNE_D_TERASSI_NAKOSUOJA_V8_KUVARISTIKKO_WORK_TEST_20261023_1KRPYPKW_CANDIDATE,
  AUTO_YLISRINNE_D2F_2015_3_OVILEHTEA_R2_KAYNTIVALYS_TYO_OLETUS_WORK_TEST_20261023_1H4IL6YL_CANDIDATE,
  AUTO_YLISRINNE_D2F_KEITTIO_R13_KULMA_LAATAT_2X2_VAAKAKEHYS_SAUMAVIITE_WORK_TEST_20261023_16PQH2JB_CANDIDATE,
  AUTO_YLISRINNE_D_TERASSI_NAKOSUOJA_V12_KAKSI_PANEELIA_PORRASTUS_MAASTO_WORK_TEST_20261023_1RTHFO9Z_CANDIDATE,
  AUTO_YLISRINNE_D_TERASSI_NAKOSUOJA_V11_KOLME_PORRASTETTUA_ELEMENTTIA_KATSELMUS01_WORK_TEST_20261023_1IQK4JDJ_CANDIDATE,
  AUTO_YLISRINNE_D2F_KEITTIO_R19_VINOT_REIAT_MAADOITUS_WORK_TEST_20261023_1BUWWESQ_CANDIDATE,
  AUTO_YLISRINNE_T12_1974_ABCD_2F_HUONEJAKOSEINAT_WORK_TEST_20261023_1GMGDD8I_CANDIDATE,
  AUTO_YLISRINNE_T12_KATON_HARJAPELLIT_VISUAL_PROXY_WORK_TEST_20261023_1E82YZUO_CANDIDATE,
  AUTO_YLISRINNE_T12_ABC_1974_2F_WALLS_D2F_R19_2026_COMBINED_WORK_TEST_20261023_16DUH4CP_CANDIDATE,
  AUTO_YLISRINNE_D2015_R476_KAHDEKSAN_LAHDEMERKKIA_WORK_TEST_20261023_1AWOCYND_CANDIDATE,
  AUTO_YLISRINNE_D2015_2F_3D_SEINAT_WORK_TEST_20261023_1QIVE3F4_CANDIDATE,
  AUTO_YLISRINNE_D_TERASSI_V13_LSTEP_CONTINUOUS_VERTICAL_BRIDGE_WORK_TEST_20261023_1KKJEDPV_CANDIDATE,
  AUTO_YLISRINNE_T12_D2015_2F_HUONE3_4_SEINAPROXY_WORK_TEST_20261023_1NSZI7LI_CANDIDATE,
  AUTO_YLISRINNE_T12_AC_1F_WETWALLS_ABC_2F_WALLS_D2F_R19_COMBINED_WORK_TEST_20261023_1XW8H1LC_CANDIDATE,
  AUTO_YLISRINNE_P6_1974_AVOIN_AUTOKATOS_PILARIT_VARASTO_WORK_TEST_20261023_1L6FNEHB_CANDIDATE,
  AUTO_YLISRINNE_T12_1974_ABC_1F_SAUNATUPA_PORRAS_ETEINEN_WALLS_WORK_TEST_20261023_1SLFLGLN_CANDIDATE,
  AUTO_YLISRINNE_EI141_PALOVAROITIN_MODEL_LEVEL_WORK_TEST_20261023_1JAIYOAZ_CANDIDATE,
  AUTO_YLISRINNE_D2015_1F_UUDET_3D_SEINAT_JA_1F2F_YHD_WORK_TEST_20261023_1PMS2P76_CANDIDATE,
  AUTO_YLISRINNE_D2015_10_KIV100_TUOTEMALLIT_R2_WORK_TEST_20261023_17LW0RDN_CANDIDATE,
  AUTO_YLISRINNE_T12_ABC_1974_1F_18_SISAOVEA_WORK_TEST_20261023_19VMXH1H_CANDIDATE,
  AUTO_YLISRINNE_T12_D2015_2F_WC_ALTAAN_JA_ISTUIMEN_GEOMETRIA_WORK_TEST_20261023_1OIIZXS0_CANDIDATE,
  AUTO_YLISRINNE_1974_KVV_73_PIIRUSTUSLINJAN_3D_SOURCE_LOCAL_WORK_TEST_20261023_1EKOILDA_CANDIDATE,
  AUTO_YLISRINNE_T12_ARK2_1985_KATTOIKKUNA_AB_SOUTH_WORK_TEST_20261023_1MTAVMVL_CANDIDATE,
  AUTO_YLISRINNE_T12_1985_POHJOISJULKISIVUN_PUUSALEIKKO_WORK_TEST_20261023_1N2JLTCO_CANDIDATE,
  AUTO_YLISRINNE_AIRAM_COMPACT_TILT_IP44_4107625_PRODUCT_WORK_TEST_20261024_1JNZV5CN_CANDIDATE,
  AUTO_YLISRINNE_T12_1974_ABC_2F_KOLME_HISTORIALLISTA_KEITTIOKALUSTERYHMAA_WORK_TEST_20261023_131FWW1Q_CANDIDATE,
  AUTO_YLISRINNE_D2015_VILPE_E220S_ROOF_FAN_WORK_TEST_20261024_1JVBKLOB_CANDIDATE,
  AUTO_YLISRINNE_T12_RAYSTASKOURUT_4_JAKSOA_WORK_TEST_20261024_11QBL7JY_CANDIDATE,
  AUTO_YLISRINNE_D2015_VILPE_E220S_KATTOIMURI_PRODUCT_WORK_TEST_20261024_1XII3LB7_CANDIDATE,
  AUTO_YLISRINNE_T12_1985_ITAPAATY_PYSTYLAUDAT_WORK_TEST_20261024_1TH7DGPS_CANDIDATE,
  AUTO_YLISRINNE_D2015_1F_V10_VIISI_SISAOVILEHTEA_2015_WORK_TEST_20261024_1SNWVMU8_CANDIDATE,
  AUTO_YLISRINNE_T12_1974_ABC_2F_6_DOOR_LEAVES_INTEGRATED_WORK_TEST_20261024_1E2UXVBM_CANDIDATE,
  AUTO_YLISRINNE_D1F_THEMO_3_ASENNETTUA_TUOTEESITYS_WORK_TEST_20261024_1ZLGZ04V_CANDIDATE,
  AUTO_YLISRINNE_P3_1974_A_C_KEITTIOALAKAAPIT_WORK_TEST_20261024_1UGOVVPH_CANDIDATE,
  AUTO_YLISRINNE_WINLED_HELMI_LASIKUUTIO_4141926_PRODUCT_WORK_TEST_20261024_1U8AK58W_CANDIDATE,
  AUTO_YLISRINNE_T12_1974_ABC_1F_KOLME_SAUNAA_LAUTEET_KIUAS_WORK_TEST_20261024_19CHPRUQ_CANDIDATE,
  AUTO_YLISRINNE_D2015_SK1_400X150_2KPL_WORK_TEST_20261024_10BIFXDF_CANDIDATE,
  AUTO_YLISRINNE_T12_SYOKSYTORVET_5_VYOHYKETTA_WORK_TEST_20261024_1O1P2V82_CANDIDATE,
  AUTO_YLISRINNE_D_TOSHIBA_DAISEIKAI8_25_35_SISAYKSIKKO_ULKOYKSIKKO_PRODUCT_WORK_TEST_20261024_1DP6V4DD_CANDIDATE,
  AUTO_YLISRINNE_T12_1974_ABC_1F_WC_ISTUIMET_PESUALTAAT_WORK_TEST_20261024_1A3WNJ8I_CANDIDATE,
  AUTO_YLISRINNE_T12_1974_ABC_2F_WC_3_TOILETS_3_BASINS_WORK_TEST_20261024_1A00VQCX_CANDIDATE,
  AUTO_YLISRINNE_WINLED_LILJA_6W_4142068_PRODUCT_WORK_TEST_20261024_1SBGHITP_CANDIDATE,
  AUTO_YLISRINNE_D_TOSHIBA_G2KVP_G2AVP_SISA_ULKO_TUOTEMALLI_WORK_TEST_20261024_1ZRZKBZD_CANDIDATE,
  AUTO_YLISRINNE_D2015_KSO100_TUOTEMALLI_2014_WORK_TEST_20261024_1ELDCXXS_CANDIDATE,
  AUTO_YLISRINNE_T12_2014_VIEMARIN_TUULETUSPUTKI_2_ALTERNATIIVIA_WORK_TEST_20261024_1ZM70KZ4_CANDIDATE,
  AUTO_YLISRINNE_P3_1974_ABC_2F_WC_KALUSTEET_WORK_TEST_20261024_1RRTKTNM_CANDIDATE,
  AUTO_MERIKA_1790RS_ELEGANCE_110_TUOTEMALLI_WORK_TEST_20261024_16WXEG2A_CANDIDATE,
  AUTO_YLISRINNE_BOSCH_WNG254ABSN_PRODUCT_WORK_TEST_20261024_1MNOZYTQ_CANDIDATE,
  AUTO_YLISRINNE_A_C_1974_2F_3_BALCONY_DOOR_LEAVES_3D_WORK_TEST_20261024_1NWFZLEW_CANDIDATE,
  AUTO_YLISRINNE_D_BOSCH_WNG254ABSN_KUIVAAVA_PESUKONE_WORK_TEST_20261024_149XFLBJ_CANDIDATE,
  AUTO_YLISRINNE_D2015_KSO125_2014_TUOTEMALLI_WORK_TEST_20261024_1S9XIKOE_CANDIDATE,
  AUTO_YLISRINNE_T12_1974_ABC_1F_PK_PESUKONEVARAUKSET_WORK_TEST_20261024_1VV30DZU_CANDIDATE,
  AUTO_YLISRINNE_D2015_FLAKTWOODS_KSO125_KKT125_TUOTEMALLI_WORK_TEST_20261024_1OPRA6LZ_CANDIDATE,
  AUTO_YLISRINNE_T12_1974_ABC_1F_2F_WC_KALUSTEET_WORK_TEST_20261024_13KTFKC9_CANDIDATE,
  AUTO_YLISRINNE_D_BOSCH_WNG254ABSN_2026_PRODUCT_WORK_TEST_20261024_17YU9P05_CANDIDATE,
  AUTO_YLISRINNE_A_C_1974_ETELAPARVEKKEET_KAIDE_G2_WORK_TEST_20261024_1RIUN1EW_CANDIDATE,
  AUTO_YLISRINNE_G1C_P1_VIISI_AVOPAIKKAA_1974_WORK_TEST_20261024_1R2ESIND_CANDIDATE,
  AUTO_YLISRINNE_D_ULKO_ORAS_431515_VP1_PRODUCT_WORK_TEST_20261024_1PHQWTHO_CANDIDATE,
  AUTO_YLISRINNE_P143A_RSTIT_PATOLEVYN_REUNALISTAT_PAATYIHIN_SUUNNITELMA_WORK_TEST_20261024_1HLTFO5N_CANDIDATE,
  AUTO_YLISRINNE_P1_1974_5_AVOPAIKKAA_JA_P6_4_KATETTUA_WORK_TEST_20261024_1HE4RT9L_CANDIDATE,
  AUTO_YLISRINNE_ARK4_1985_KATUAITA_PORTTI_WORK_TEST_20261024_1FQROHPQ_CANDIDATE,
  AUTO_YLISRINNE_G1C_P1_1974_5_AVOPAIKKAA_RASTER_WORK_TEST_20261024_1EUMHYMU_CANDIDATE,
  AUTO_YLISRINNE_P1_1974_5_AVOPAIKKAA_P6_HISTORICAL_PARKING_WORK_TEST_20261024_1JLB7FN9_CANDIDATE,
  AUTO_YLISRINNE_P1_1974_PIHAN_HIEKKALAATIKKO_WORK_TEST_20261024_1ZPD94P3_CANDIDATE,
  AUTO_YLISRINNE_P1_1974_PIHAPUUT_KOIVU_KUUSI_MANTY_WORK_TEST_20261024_1MBGTHOW_CANDIDATE,
  AUTO_YLISRINNE_ARK4_1985_KATUAIDAN_2M_RAKENNEDETALJI_WORK_TEST_20261024_1H3Z9QOP_CANDIDATE,
  AUTO_YLISRINNE_G1C_P6_AC_PARVEKKEET_YHDISTELMA_WORK_TEST_20261024_18CB0L31_CANDIDATE,
  AUTO_YLISRINNE_2025_POSTILAATIKOT_AITAELEMENTTI_WORK_TEST_20261024_1ZWT5L8A_CANDIDATE,
  AUTO_YLISRINNE_ARK4_1985_KATUAITA_META_R2_WORK_TEST_20261024_1DYGVK6L_CANDIDATE,
  AUTO_YLISRINNE_ULKOMALLI_PARVEKKEET_PIHAPUUT_LEIKKIALUE_WORK_TEST_20261024_1XWMUDLT_CANDIDATE,
  AUTO_YLISRINNE_P1_1974_POLYTYS_MATTOTELINE_R2_REBASED_WORK_TEST_20261024_1CNW3ODE_CANDIDATE,
  AUTO_YLISRINNE_P1_P6_1974_PIHA_YHDISTELMA_AKSELIKORJATTU_WORK_TEST_20261024_1YGAWYEC_CANDIDATE,
  AUTO_YLISRINNE_D2F_R20_TUOTEMITAT_LAHDE_QA_META_WORK_TEST_20261024_1V75DVGU_CANDIDATE,
  AUTO_YLISRINNE_P1_P6_1974_PIHA_YHDISTELMA_POLYTYS_WORK_TEST_20261024_1ZYSKZQK_CANDIDATE,
  AUTO_YLISRINNE_D2015_IV_P02_XY_SUUNNITELMAVIITE_WORK_TEST_20261024_1QCZRGVD_CANDIDATE,
  AUTO_YLISRINNE_P2_1974_ABCD_ETELASISAANKAYNTIEN_TASANTEET_YHD_POLYTYS_WORK_TEST_20261024_18R1SCPZ_CANDIDATE,
  AUTO_YLISRINNE_D2F_KEITTIO_R21_PESAKUPIT_VISUAL_WORK_ASSUMPTION_20261024_1W2UMFUH_CANDIDATE,
  AUTO_YLISRINNE_G1_PIHA_PARVEKKEET_P6_PARKKI_POLYTYS_YHD_WORK_TEST_20261024_11JTOIVC_CANDIDATE,
  AUTO_YLISRINNE_A_C_1974_ETELAPARVEKKEET_MODUULI_G2_ALT_WORK_TEST_20261024_1IRUCIXU_CANDIDATE,
  AUTO_YLISRINNE_P1_1974_ITAPAADYN_PISTEPIHA_L_KULKUALUE_WORK_TEST_20261024_1XLVNA5P_CANDIDATE,
  AUTO_YLISRINNE_G1_PIHA_PARVEKKEET_PARKKI_P2_TASANTEET_WORK_TEST_20261024_1D1SB6GG_CANDIDATE,
  AUTO_YLISRINNE_P2_1974_ABCD_TASANTEET_METADATA_PARITEETTI_WORK_TEST_20261024_1ENSB495_CANDIDATE,
  AUTO_YLISRINNE_G1_PIHA_P2_ITAPAADYN_L_PIHA_WORK_TEST_20261024_1Y36LMCN_CANDIDATE,
  AUTO_YLISRINNE_KATUPUOLI_2026_POSTILAATIKOT_AITA_PUUSTO_WORK_TEST_20261024_1LGKNWGL_CANDIDATE,
  AUTO_YLISRINNE_ARK2_1985_ETELALAPPEEN_KATTOIKKUNA_AUKKOMERKINNAT_WORK_TEST_20261024_1CBF7M1H_CANDIDATE,
  AUTO_YLISRINNE_KATUPUOLI_2026_POSTILAATIKOT_AITA_PUUSTO_R2_PHOTO_QA_WORK_TEST_20261024_1KWNAGAL_CANDIDATE,
  AUTO_YLISRINNE_G1_PIHA_D_PARVEKELASIT_8KPL_KENTTAMITTA_WORK_TEST_20261024_1UD72U3U_CANDIDATE,
  AUTO_YLISRINNE_P6_2022_AUTOKATOKSEN_RANNIT_2_LINJAA_WORK_TEST_20261024_1K6FVLL7_CANDIDATE,
  AUTO_YLISRINNE_P1_1974_POLYTYS_YKSI_KEHIKKO_VAALEANVIHREA_R3_WORK_TEST_20261024_1NE62ZVG_CANDIDATE,
  AUTO_YLISRINNE_G1_PIHA_D_PARVEKE_ALAKAIDE_5JAKSOA_KUVA_WORK_TEST_20261024_1C0U3E5O_CANDIDATE,
  AUTO_YLISRINNE_G1_PIHA_P6_RANNIT_POLYTYS_R3_YKSI_VIHREA_20261024_1L4IFVW6_CANDIDATE,
  AUTO_YLISRINNE_G1_PIHA_D_PARVEKE_KATON_ALAPINTA_LAUDOITUS_TYOOLETUS_WORK_TEST_20261024_1IJX0EP1_CANDIDATE,
  AUTO_YLISRINNE_G1_PIHA_D_PARVEKELASIT_ALAKAIDE_R3_P6_RANNIT_WORK_TEST_20261024_1QA6UWFF_CANDIDATE,
  AUTO_YLISRINNE_G1_PIHA_R3_P6_D_PARVEKE_LASIT_KAIDE_KATON_ALAPINTA_WORK_TEST_20261024_1LJFXXFP_CANDIDATE,
  AUTO_YLISRINNE_G1_PIHA_R3_P6_D_PARVEKE_AC_MODUULI_ALT_WORK_TEST_20261024_1IW10TAM_CANDIDATE,
  AUTO_YLISRINNE_ARK2_1985_AB_POHJOISLAPPEEN_KATTOLUUKKU_WORK_TEST_20261024_1GUDC5ZI_CANDIDATE,
  AUTO_YLISRINNE_G1_PIHA_AC_D_KATUPUOLI2026_ERILLINEN_WORK_TEST_20261024_1IUXNDDY_CANDIDATE,
  AUTO_YLISRINNE_G1_PIHA_AC_D_KATUPUOLI2026_TERASSI_V15_ERILLINEN_WORK_TEST_20261024_118XJPSM_CANDIDATE,
  AUTO_YLISRINNE_G1_PIHA_AC_D_KATUPUOLI_TERASSI_D1F2015_SEINAT_WORK_TEST_20261024_1TYTMPRI_CANDIDATE,
  AUTO_YLISRINNE_G1_PIHA_AC_D_KATUPUOLI_TERASSI_D1F2015_SEINAT_KAAPIT_WORK_TEST_20261024_1EGAEEAD_CANDIDATE,
  AUTO_YLISRINNE_D1F_KAAPIT_OLETUSSCENE20_WORK_TEST_20261024_18NCYPXV_CANDIDATE,
  AUTO_YLISRINNE_D1F2015_SEINAT_KAAPIT_RINNAKKAIN_ERI_KOORDINAATIT_WORK_TEST_20261024_1O8HIFJA_CANDIDATE,
  AUTO_YLISRINNE_A_C_1974_ETELAPARVEKKEET_MODUULI_META_R2_WORK_TEST_20261024_17RSYBJL_CANDIDATE,
  AUTO_YLISRINNE_SAUNA_IKKUNAT_U680_WORK_TEST_20261024_188KNB0V_CANDIDATE,
  AUTO_YLISRINNE_G1_PIHA_AC_D_KATUPUOLI_TERASSI_D1F2015_SEINAT_KAAPIT_DEFAULT20_PATCH_WORK_TEST_20261024_1GPJD6WE_CANDIDATE,
  AUTO_YLISRINNE_EI141_PALOVAROITIN_MODEL_LEVEL_WORK_TEST_20261024_MANIFEST_R2_1QYYI7TP_CANDIDATE,
  AUTO_YLISRINNE_G1_PIHA_D1F_THEMO3_DEFAULT21_WORK_TEST_20261024_1VWNYA9K_CANDIDATE,
  AUTO_YLISRINNE_G1_PIHA_D1F_BOSCH_DEFAULT22_WORK_TEST_20261024_1MNNGP35_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_G1_D1F2015_SEINAT_KAAPIT_TERASSI_V16E_WORK_TEST_20261025_1WB9L8Q7_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_SC23_PLUS_D2F_KEITTIO_R19_OVET2015_WORK_TEST_20261025_1YR7O4B7_CANDIDATE,
  AUTO_YLISRINNE_D2015_1F_V11_OVIAUKKOJEN_YLAOSAT_WORK_TEST_20261025_1FZEYPSG_CANDIDATE,
  AUTO_YLISRINNE_D2015_1F_V12_WC_OVEN_SEINAYHTEYS_WORK_TEST_20261025_1QFTSKKD_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_SC24_PLUS_VK1_PAX15_AB_WORK_TEST_20261025_1KGWKZCA_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_SC24_PLUS_VK1_PAX15_AB_WORK_TEST_20261025_1VHFYIG6_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_D1F_V12_OVET_WC_PAX_AB_WORK_TEST_20261025_1OSL62SI_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_D1F_V12_OVET_WC_PAX_AB_WORK_TEST_20261025_1BKLCTWK_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_D2F_2015_9_SEINAA_PAX_AB_WORK_TEST_20261025_1DGQV9MH_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_D2F_2015_9_SEINAA_PAX_AB_WORK_TEST_20261025_19B4CVSR_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_D2F_OVET_R2_PAX_AB_WORK_TEST_20261025_1FBBTYJZ_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_D2F_OVET_R2_PAX_AB_WORK_TEST_20261025_1LAR1FGS_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_D2F_OVIYLAOSAT_WORK_TEST_20261025_1CTWRIEU_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_D2F_OVIYLAOSAT_WORK_TEST_20261025_1LN2A8ZK_CANDIDATE,
  AUTO_YLISRINNE_KV2017_VYOHYKKEET_VIEW_WORK_TEST_20261025_1QAFYLNK_CANDIDATE,
  AUTO_YLISRINNE_D2015_IV_KANAVAT_LAITTEET_WORK_TEST_20261025_1WPARDOR_CANDIDATE,
  AUTO_YLISRINNE_D2015_IV_R2_GLTF_FIX_WORK_TEST_20261025_1XIQWZMS_CANDIDATE,
  AUTO_YLISRINNE_IV1974_32_LAHDEANKKURIA_VIEW_WORK_TEST_20261025_1W01X7DJ_CANDIDATE,
  AUTO_YLISRINNE_KV2017_VIEW_R2_GLTF_FIX_WORK_TEST_20261025_1BWOSJWZ_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_PAX_A_IV15_R2_STATIC_VIEW_WORK_TEST_20261025_1PXJBDIJ_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_PAX_A_IV15_KV17_RUNKO_STATIC_P02_WORK_TEST_20261025_1HUHHPXR_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_IV15_KV17_LL3_P03_WORK_TEST_20261025_1PSXWNAN_CANDIDATE,
  AUTO_YLISRINNE_P6_AUTOKATOS_OMISTAJA_180_WORK_TEST_R2_20261025_1MISJSWP_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_P03_OMISTAJA_P6_KAAPIT_PUUT_OFF_WORK_TEST_20261025_1LUYFM5G_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_OMISTAJA_K1_OVET_KAAPIT_WORK_TEST_20261025_1EXZPIXT_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_OMISTAJA_K2_KATTO_PARVEKKEEN_YLI_WORK_TEST_20261025_1H5SMMYC_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_OMISTAJA_K3_VAIPAT_VARASTOT_VALISEINAT_WORK_TEST_20261025_1KLPPPMR_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_OMISTAJA_3B_ETEISKAAPIT_LANSISIIRTO_WORK_TEST_20261025_1MI8CC7K_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_OMISTAJA_K5_8_KATTOAUKKOA_WORK_TEST_20261025_1RHOFKHS_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_K4_AC49_K5_8AUKKOA_WORK_TEST_20261025_1GMNGGJT_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_K4_K5_K85_AUKOT_WORK_TEST_20261025_1YQGCIVY_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_OMISTAJA_K6_PUUT5_WORK_TEST_20261025_1YKAYHVI_CANDIDATE,
  AUTO_YLISRINNE_D_KOKOAVA_OMISTAJA_K6_K12_VALMIS_WORK_TEST_20261026_1TUQSJLP_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_K11_EAST_RESTORED_CL01_TRIM_WORK_TEST_HOST_HOLD_20261101_14ZSGZUL_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_FACADE_ARK3_GABLE_ROOF_WEST_BRICK_WORK_TEST_HOST_HOLD_20261101_1E46NBPC_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_WEST_BRICK_UNIFIED_PIER_ROOF_WORK_TEST_HOST_HOLD_20261101_1GYIGM6L_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_REVIEW120_EAST_UNIFIED_REF_CEILINGS_WORK_TEST_HOST_HOLD_20261101_1DGZI9KX_CANDIDATE,
  AUTO_YLISRINNE_C80R2_SAVO_WHITE_FULL_LENGTH_HIST2024_WORK_TEST_20261101_1HPZCMSY_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_REVIEW123_BALCONY_FRAME_TERRAIN_REF_CEILINGS_WORK_TEST_HOST_HOLD_20261101_1OIGBVGY_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_DP01_WEST_ROOF_S_GUTTER_PW26_PINK_INTEGRATED_WORK_TEST_HOST_HOLD_20261101_1INOZ4XM_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_WEST_ROOF_S_GUTTER_PW26_KVIK_JOINT3_WORK_TEST_HOST_HOLD_20261101_1AH9IZB4_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_D1F_TERRASSI_SOKKELI_KAIKKI_SEINAT_WORK_TEST_20261101_1PYKDLOW_CANDIDATE,
  AUTO_YLISRINNE_C80R2_K17_FREEPOST_WHITELOWWALL_NINE_RISERS_COMBINED_WORK_TEST_HOST_HOLD_20261101_1R3FOUSP_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_KVIK_JOINT6_PANEL_Z_ALIGNED_REAL_3FACES_WORK_TEST_HOST_HOLD_20261101_1MCCEBNY_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_REVIEW126_DOOR_WALLS_TERRAIN_BROWN_WORK_TEST_HOST_HOLD_20261101_1CE3JPTZ_CANDIDATE,
  AUTO_YLISRINNE_C80R2_K17_PS1_RS9_WHITE_LOWWALL_FREEPOST_ALL4_INTEGRATED_WORK_TEST_HOST_HOLD_20261101_19MGA3RF_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_D1F_ENTRY_20261101_TWO_WHITE_WALL_UTILITY_BOXES_WORK_TEST_HOST_HOLD_1SUHAFEQ_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_HOB30_BD01_POIS_WORK_TEST_HOST_HOLD_20261101_1TZUSAEQ_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_HOB31_HOB30_BD01_POIS_SINK_OWNER2026_3X3_HOB25_LIESI_WORK_TEST_HOST_HOLD_20261101_1H1YWXVO_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_REVIEW132_TERRACE_WINDOWS_BROWN_CONTOURS_WALLS_WORK_TEST_HOST_HOLD_20261101_1POJ6SWP_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_HOB31_OWNER2026_SINK3X3_BD01_POIS_S_GUTTER_BLUE_PLINTH_WORK_TEST_HOST_HOLD_2026110_1ISHTTZP_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_JOINT12_2026_KVIK3X3_K17_ALL4_WHITE_ISLAND_BELL2_SPOT3_BD01_OFF_WORK_TEST_HOST_HOL_1UM8D50A_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_REVIEW132_TERRACE_WINDOWS_V11_BROWN_CONTOURS_WALLS_WORK_TEST_HOST_HOLD_20261101_1Q51JX1F_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_JOINT16_R9GREY_RAD26_SAVO26_3SPOT_2BELL_SOK26BLUE_KVIK3X3_K17_BD01OFF_WORK_TEST_HO_1HIKXREE_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_MERGE1_V11_KITCHEN2026_HOB40_CUR26_PF26_WORK_TEST_HOST_HOLD_20261101_1JURACOC_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V12_MERGE1_SIDING150_WORK_TEST_HOST_HOLD_20261101_1YR2B3VD_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V13_K17ALL4_BALCONY_DEDUP_WORK_TEST_HOST_HOLD_20261101_1MUKKRJS_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V14B_K17_UNDERSTAIR_RECESS_PHOTO_FIT_WORK_TEST_HOST_HOLD_20261101_1TNNUXR2_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V15_ENTRY_TECH_BOXOUT_DOOR_SHIFT_WORK_TEST_HOST_HOLD_20261101_1I8Q28FU_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V16_ROUND2_KITCHEN_GUTTER_SAUNA_TILES_WORK_TEST_HOST_HOLD_20261101_1H5SK02J_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V17_UPSTAIRS_FLOOR_DOORS_FRAME_RADIATORS_KITCHEN_WORK_TEST_HOST_HOLD_20261101_1XGQ3NGT_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V18C_UNDERSTAIR_RECESS_OPEN_SIDE_WORK_TEST_HOST_HOLD_20261101_1MQWO99R_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V17_LOBBY_ILP_KIV2_R3_SCENE_MAP_WORK_TEST_HOST_HOLD_20261101_1ZHW0DVI_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V19_V18C_PLUS_LOBBY_TOSHIBA_KIV2_WORK_TEST_HOST_HOLD_20261101_1NXL22F2_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V20_X491_TILE_RISERS_FLOOR_ISLAND_KIV_WORK_TEST_HOST_HOLD_20261102_1VHDW2SY_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V21_V20_PLUS_WOOD_TREAD_FRONTS_WORK_TEST_HOST_HOLD_20261102_1PURBJHX_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V23_STAIR_RAIL_REBUILD_WORK_TEST_HOST_HOLD_20261102_1OAXVSGA_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V26_STAIR_RAIL_LANDING_END_PLYWOOD_WORK_TEST_HOST_HOLD_20261102_1JGLT7NO_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V26_AEG_HK654200FB_OWNER_APPROVED_VIEWER_FLOOR_SCENES_WORK_TEST_HOST_HOLD_20261102_1STMZPYZ_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V29_WEST_FULL_FACADE_PLINTH_WORK_TEST_HOST_HOLD_20261102_1VFK15KE_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V33_MERGE_V29_HJ_KIV8_AEG_RAIL_FLOORS_ISLAND_NE_WORK_TEST_HOST_HOLD_20261102_1XBJBWWP_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V34_V33_REVIEW_FIXES_CORNER_WC_HOB_LIGHTWELLS_PLINTH_WORK_TEST_HOST_HOLD_20261102_1PTGTRS4_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V35_2F_WC_YELLOW_TILES_PHOTO_WORK_TEST_HOST_HOLD_20261102_11IIYOIU_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V56_GPT_V55_ALL7_TOSHIBA_SCONCES_JOIN03_FLOORS_WIRED_WORK_TEST_HOST_HOLD_20261103_1OKPBNAW_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V57_KITCHEN_CABINETS_UNIFORM_WORKTOP15_ONE_TAP_WORK_TEST_HOST_HOLD_20261103_1WKMDAQ6_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V58_KITCHEN_WORKTOP_SAME_AS_ISLAND_WORK_TEST_HOST_HOLD_20261103_19RLWC4Q_CANDIDATE,
  AUTO_YLISRINNE_D_C80R2_V58R2_KITCHEN_WORKTOP_SAME_AS_ISLAND_FLOORSCENES_WORK_TEST_HOST_HOLD_20261103_1O4SW0HF_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V67_INTEGRATED_V66_K17_V59P2_SINK_LAYERS_WORK_TEST_HOST_HOLD_20261104_1BN4IQVP_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V68_INTEGRATED_V66_K17_V59P2_SINK_HL1_WC_LAYERS_WORK_TEST_HOST_HOLD_20261104_19AQQECN_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V69_INTEGRATED_V68_H3_FLOOR_H4_STORAGE_LAYERS_WORK_TEST_HOST_HOLD_20261104_1ZROPKZ2_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V71_M5_INTEGRATED_ON_V69P12R1_WORK_TEST_HOST_HOLD_20261107_1XNA0IJW_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V73_M5_ANCHORED_ROUTES_ON_V71_WORK_TEST_HOST_HOLD_20261108_1TOR07OQ_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V74_M5_HOSTED_ROUTES_ON_V71_WORK_TEST_HOST_HOLD_20261108_1UEJJX8G_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V75_M5_CONNECTED_SYSTEMS_ON_V71_WORK_TEST_HOST_HOLD_20261108_13LO7SCO_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V76_M5_SYSTEMS_K17_STAIR900_ON_V71_WORK_TEST_HOST_HOLD_20261108_13SBPMLD_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V77_K17_STAIR900_NWALL110_ON_V71_WORK_TEST_HOST_HOLD_20261108_1T9QEC8Q_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V78_ZFIGHT_CEIL_FIX_ON_V71_WORK_TEST_HOST_HOLD_20261108_10KSNX5U_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V79_OWNER_FIXES_ON_V71_WORK_TEST_HOST_HOLD_20261108_1SK1W8Z1_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V80_GPT_FIXES_ON_V71_WORK_TEST_HOST_HOLD_20261108_1F6WVEZC_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V81_OWNER_FIXES2_ON_V71_WORK_TEST_HOST_HOLD_20261108_1KLNMDYO_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V82_SAUNA_V29U_V35_ON_V71_WORK_TEST_HOST_HOLD_20261108_1JWDDU3Z_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V83_OWNER_FIXES3_ON_V71_WORK_TEST_HOST_HOLD_20261108_1QNCB7MY_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V84_D2F_KITCHEN_MEAS_ON_V71_WORK_TEST_HOST_HOLD_20261108_1KFKJZFD_CANDIDATE,
  AUTO_YLISRINNE_M5_IV2015_E220S_ONEBORE_ISOLATED_REVIEW_LEAN_R3_SOURCELINKS_WORK_TEST_HOST_HOLD_20261108_1NL4APKY_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V85_OWNER_FIXES4_ON_V71_WORK_TEST_HOST_HOLD_20261108_1WX8F11V_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V86_OWNER_FIXES5_ON_V71_WORK_TEST_HOST_HOLD_20261109_1J5MGF6A_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V87_TATE_CONTINUITY_ON_V71_WORK_TEST_HOST_HOLD_20261109_1WQMPWKZ_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V88_INTEGRATION_ON_V71_WORK_TEST_HOST_HOLD_20261109_1COVWWKG_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V89_PHOTO_TATE_ON_V71_WORK_TEST_HOST_HOLD_20261109_1LIT8IUS_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V90_HIGH_INTEGRATION_ON_V71_WORK_TEST_HOST_HOLD_20261109_1QJB3SQN_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V91_OWNER_REVIEW_FIX_ON_V71_WORK_TEST_HOST_HOLD_20261109_1J6KOJRH_CANDIDATE,
  AUTO_YLISRINNE_C80R2_V92_H30_SMOKE_ON_V71_WORK_TEST_HOST_HOLD_20261109_1MV7QBYQ_CANDIDATE,
  AUTO_YLISRINNE_C80_MJ79_D1F_PR0305_EXXACT_VINO_FULL_374_SCENES_WORK_TEST_HOST_HOLD_20261112_1K3IOOJG_CANDIDATE,
] as const satisfies readonly PrivateWorkTestCandidate[];

type PrivateWorkTestObjectMetadata = {
  size?: number;
  etag?: string;
  customMetadata?: Record<string, string>;
  writeHttpMetadata?: (headers: Headers) => void;
};

type PrivateWorkTestStoredObject = PrivateWorkTestObjectMetadata & {
  body: ReadableStream<Uint8Array> | null;
};
type PrivateWorkTestListResult = {
  objects: Array<PrivateWorkTestObjectMetadata & { key: string }>;
  truncated: boolean;
  cursor?: string;
};

type PrivateWorkTestBucket = {
  get(key: string): Promise<PrivateWorkTestStoredObject | null>;
  head?(key: string): Promise<PrivateWorkTestObjectMetadata | null>;
  list?(options?: {
    prefix?: string;
    cursor?: string;
    limit?: number;
    include?: string[];
  }): Promise<PrivateWorkTestListResult>;
  put(
    key: string,
    value: ArrayBuffer | ReadableStream<Uint8Array>,
    options: {
      sha256?: string;
      httpMetadata: {
        contentType: string;
        contentDisposition: string;
        cacheControl: string;
        contentEncoding?: string;
      };
      customMetadata: Record<string, string>;
    },
  ): Promise<PrivateWorkTestStoredObject>;
};

type PrivateWorkTestSeedResult =
  | { ok: true }
  | {
      ok: false;
      error:
        | 'source-fetch-failed'
        | 'source-fetch-timeout'
        | 'source-fetch-denied'
        | 'source-size-mismatch'
        | 'source-sha256-mismatch'
        | 'r2-write-failed'
        | 'r2-readback-failed';
      status: number;
    };

const PRIVATE_WORK_TEST_SOURCE_TIMEOUT_MS = 25_000;

const privateHeaders = () =>
  new Headers({
    'Cache-Control': 'private, no-store',
    'Referrer-Policy': 'no-referrer',
    'X-Content-Type-Options': 'nosniff',
    'X-Robots-Tag': 'noindex, nofollow, noarchive',
  });

const notFound = () =>
  new Response('Not found', {
    status: 404,
    headers: privateHeaders(),
  });

const methodNotAllowed = (allow = 'GET, HEAD') => {
  const headers = privateHeaders();
  headers.set('Allow', allow);
  return new Response('Method not allowed', { status: 405, headers });
};

const privateJsonResponse = (request: Request, payload: unknown, status = 200) => {
  const body = JSON.stringify(payload);
  const headers = privateHeaders();
  headers.set('Content-Type', 'application/json; charset=utf-8');
  headers.set('Content-Length', String(new TextEncoder().encode(body).byteLength));
  return new Response(request.method === 'HEAD' ? null : body, {
    status,
    headers,
  });
};

export const isPrivateWorkTestPath = (pathname: string) =>
  pathname === PRIVATE_WORK_TEST_PREFIX || pathname.startsWith(`${PRIVATE_WORK_TEST_PREFIX}/`);

// Only view-ready candidates are resolvable as browser GLBs; upload/verify remains
// keyed by ID through the publisher/readback authentication gates.
const isPrivateWorkTestViewerReady = (candidate: PrivateWorkTestCandidate) => candidate.viewerReady !== false;

export const getPrivateWorkTestCandidate = (pathname: string) =>
  PRIVATE_WORK_TEST_RUNTIME_CANDIDATES.find((candidate) => candidate.path === pathname && isPrivateWorkTestViewerReady(candidate)) ?? null;

export const getPrivateWorkTestCandidateById = (id: string) =>
  PRIVATE_WORK_TEST_RUNTIME_CANDIDATES.find((candidate) => candidate.id === id) ?? null;

export const getPrivateWorkTestUploadCandidate = (pathname: string) => {
  if (!pathname.startsWith(PRIVATE_WORK_TEST_UPLOAD_PREFIX) || !pathname.endsWith('.glb')) return null;
  const candidateId = pathname.slice(PRIVATE_WORK_TEST_UPLOAD_PREFIX.length, -'.glb'.length);
  if (!/^[a-z0-9-]+$/.test(candidateId)) return null;
  return getPrivateWorkTestCandidateById(candidateId);
};

export const getPrivateWorkTestPublishCandidate = (pathname: string) => {
  if (!pathname.startsWith(PRIVATE_WORK_TEST_PUBLISH_PREFIX) || !pathname.endsWith('.glb')) return null;
  const candidateId = pathname.slice(PRIVATE_WORK_TEST_PUBLISH_PREFIX.length, -'.glb'.length);
  if (!/^[a-z0-9-]+$/.test(candidateId)) return null;
  return getPrivateWorkTestCandidateById(candidateId);
};

export const getPrivateWorkTestVerifyCandidate = (pathname: string) => {
  if (!pathname.startsWith(PRIVATE_WORK_TEST_VERIFY_GLB_PREFIX) || !pathname.endsWith('.glb')) {
    return null;
  }
  const candidateId = pathname.slice(PRIVATE_WORK_TEST_VERIFY_GLB_PREFIX.length, -'.glb'.length);
  if (!/^[a-z0-9-]+$/.test(candidateId)) return null;
  return getPrivateWorkTestCandidateById(candidateId);
};

export const isTrustedPrivateWorkTestSourceUrl = (value: string) => {
  try {
    const url = new URL(value);
    return (
      url.protocol === 'https:' &&
      !url.username &&
      !url.password &&
      !url.port &&
      url.hostname.endsWith('.oaiusercontent.com') &&
      url.pathname.startsWith('/files/') &&
      url.pathname.endsWith('/raw') &&
      url.searchParams.has('sig') &&
      url.searchParams.has('se') &&
      !url.hash
    );
  } catch {
    return false;
  }
};

export const isTrustedPrivateWorkTestResolvedSourceUrl = (value: string) => {
  try {
    const url = new URL(value);
    return (
      url.protocol === 'https:' &&
      !url.username &&
      !url.password &&
      !url.port &&
      url.hostname.endsWith('.oaiusercontent.com') &&
      url.pathname.startsWith('/files/') &&
      url.pathname.endsWith('/raw') &&
      !url.hash
    );
  } catch {
    return false;
  }
};

const sha256Hex = async (value: ArrayBuffer) => {
  const digest = await crypto.subtle.digest('SHA-256', value);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
};

const privateWorkTestSourceBytes = async (
  candidate: PrivateWorkTestCandidate,
  sourceUrl: string,
  fetchImpl: typeof fetch,
  timeoutMs: number,
): Promise<
  | { ok: true; bytes: ArrayBuffer }
  | Exclude<PrivateWorkTestSeedResult, { ok: true }>
> => {
  const controller = new AbortController();
  let timeoutId: ReturnType<typeof setTimeout> | undefined;

  const sourcePromise = (async () => {
    let sourceResponse: Response;
    try {
      sourceResponse = await fetchImpl(sourceUrl, {
        headers: { Accept: 'model/gltf-binary, application/octet-stream;q=0.9, */*;q=0.1' },
        redirect: 'follow',
        cache: 'no-store',
        signal: controller.signal,
      });
    } catch {
      return { ok: false, error: 'source-fetch-failed', status: 502 } as const;
    }

    if (
      !sourceResponse.ok ||
      !sourceResponse.url ||
      !isTrustedPrivateWorkTestResolvedSourceUrl(sourceResponse.url)
    ) {
      return { ok: false, error: 'source-fetch-denied', status: 502 } as const;
    }

    const declaredLength = sourceResponse.headers.get('Content-Length');
    if (
      declaredLength &&
      Number.isFinite(Number(declaredLength)) &&
      Number(declaredLength) !== candidate.expectedSize
    ) {
      return { ok: false, error: 'source-size-mismatch', status: 422 } as const;
    }

    let bytes: ArrayBuffer;
    try {
      bytes = await sourceResponse.arrayBuffer();
    } catch {
      return { ok: false, error: 'source-fetch-failed', status: 502 } as const;
    }

    if (bytes.byteLength !== candidate.expectedSize) {
      return { ok: false, error: 'source-size-mismatch', status: 422 } as const;
    }

    const sha256 = await sha256Hex(bytes);
    if (sha256 !== candidate.expectedSha256) {
      return { ok: false, error: 'source-sha256-mismatch', status: 422 } as const;
    }

    return { ok: true, bytes } as const;
  })();

  void sourcePromise.catch(() => undefined);
  const timeoutPromise = new Promise<
    Exclude<PrivateWorkTestSeedResult, { ok: true }>
  >((resolve) => {
    timeoutId = setTimeout(() => {
      controller.abort();
      resolve({ ok: false, error: 'source-fetch-timeout', status: 504 });
    }, timeoutMs);
  });

  try {
    return await Promise.race([sourcePromise, timeoutPromise]);
  } finally {
    if (timeoutId !== undefined) clearTimeout(timeoutId);
  }
};

export const seedPrivateWorkTestCandidateFromSource = async (
  candidate: PrivateWorkTestCandidate,
  sourceUrl: string,
  bucket: PrivateWorkTestBucket,
  fetchImpl: typeof fetch = fetch,
  timeoutMs = PRIVATE_WORK_TEST_SOURCE_TIMEOUT_MS,
): Promise<PrivateWorkTestSeedResult> => {
  const source = await privateWorkTestSourceBytes(
    candidate,
    sourceUrl,
    fetchImpl,
    timeoutMs,
  );
  if (!source.ok) return source;

  try {
    await bucket.put(candidate.objectKey, source.bytes, {
      httpMetadata: {
        contentType: 'model/gltf-binary',
        contentDisposition: 'inline',
        cacheControl: 'private, no-store',
      },
      customMetadata: {
        sha256: candidate.expectedSha256,
      },
    });
  } catch {
    return { ok: false, error: 'r2-write-failed', status: 500 };
  }

  let written: PrivateWorkTestStoredObject | null;
  try {
    written = await bucket.get(candidate.objectKey);
  } catch {
    console.info('private-model work-test import deny: r2-readback');
    return { ok: false, error: 'r2-readback-failed', status: 500 };
  }

  if (!written || !isPrivateWorkTestObjectValid(written, candidate)) {
    console.info('private-model work-test import deny: r2-readback');
    return { ok: false, error: 'r2-readback-failed', status: 500 };
  }

  return { ok: true };
};

export const validatePrivateWorkTestUploadBytes = async (
  bytes: ArrayBuffer,
  expected: Pick<PrivateWorkTestCandidate, 'expectedSize' | 'expectedSha256'>,
) => {
  if (bytes.byteLength !== expected.expectedSize) return 'upload-size-mismatch' as const;
  const sha256 = await sha256Hex(bytes);
  if (sha256 !== expected.expectedSha256) return 'upload-sha256-mismatch' as const;
  return null;
};

// Storage encoding (R2 free-tier space, owner 27.12.2026): a WORK_TEST object is either the exact GLB
// ("identity", legacy) or one gzip member of it. expectedSize/expectedSha256 always describe the decoded
// GLB; for gzip the decoded identity is proven by the Worker before the write and again by the
// publisher's readback. Browsers decode Content-Encoding: gzip themselves and the viewer hashes the
// decoded bytes, so the client contract is unchanged.
export const PRIVATE_WORK_TEST_GZIP_ENCODING = 'gzip';
export const PRIVATE_WORK_TEST_STORED_ENCODING_HEADER = 'X-Private-Work-Test-Stored-Encoding';
// Workers Free gives 10 ms CPU per request (observed 27.12.2026: decoding + hashing an 85 MB GLB in the
// Worker took 650-1500 ms and was killed as exceededCpu once the burst allowance ran out). The gzip
// upload therefore does no decoding or hashing in the Worker: the publisher proves decode(gzip) == the
// pinned GLB before sending and reads the object back decoded afterwards; the Worker only matches the
// declared decoded identity to the pinned candidate (string compare) and lets R2 verify the stored
// bytes' SHA-256 on write (put sha256 option), streaming the body straight to R2.
export const PRIVATE_WORK_TEST_DECODED_SHA256_HEADER = 'X-Private-Work-Test-Decoded-Sha256';
export const PRIVATE_WORK_TEST_DECODED_SIZE_HEADER = 'X-Private-Work-Test-Decoded-Size';
export const PRIVATE_WORK_TEST_STORED_SHA256_HEADER = 'X-Private-Work-Test-Stored-Sha256';

export const privateWorkTestStoredEncoding = (object: { customMetadata?: Record<string, string> }) =>
  object.customMetadata?.encoding?.trim().toLowerCase() === PRIVATE_WORK_TEST_GZIP_ENCODING
    ? PRIVATE_WORK_TEST_GZIP_ENCODING
    : 'identity';

export const isPrivateWorkTestObjectValid = (
  object: { size?: number; customMetadata?: Record<string, string> },
  candidate: PrivateWorkTestCandidate,
) => {
  const shaMatches = object.customMetadata?.sha256?.trim().toLowerCase() === candidate.expectedSha256;
  if (!shaMatches) return false;
  if (privateWorkTestStoredEncoding(object) === PRIVATE_WORK_TEST_GZIP_ENCODING) {
    return (
      object.customMetadata?.decodedSize === String(candidate.expectedSize) &&
      typeof object.size === 'number' &&
      object.size > 0 &&
      object.size < candidate.expectedSize
    );
  }
  return object.size === candidate.expectedSize;
};

/** RFC 9110 Accept-Encoding: gzip (or *) with a non-zero q value. */
export const privateWorkTestAcceptsGzip = (request: Request) =>
  (request.headers.get('Accept-Encoding') ?? '').split(',').some((part) => {
    const [coding, ...params] = part.split(';').map((value) => value.trim().toLowerCase());
    if (coding !== 'gzip' && coding !== 'x-gzip' && coding !== '*') return false;
    const q = params.find((param) => param.startsWith('q='));
    return q === undefined || Number(q.slice(2)) > 0;
  });

const hexOf = (digest: ArrayBuffer) =>
  Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');

/** Decode one gzip member as a stream and hash it without holding the decoded GLB (Workers DigestStream). */
export const privateWorkTestGzipDecodedIdentity = async (
  gzipBytes: ArrayBuffer,
): Promise<{ size: number; sha256: string } | null> => {
  try {
    const decoded = new Blob([gzipBytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    let size = 0;
    const counted = decoded.pipeThrough(
      new TransformStream<Uint8Array, Uint8Array>({
        transform(chunk, controller) {
          size += chunk.byteLength;
          controller.enqueue(chunk);
        },
      }),
    );
    const DigestStream = (crypto as unknown as { DigestStream?: new (algorithm: string) => WritableStream<Uint8Array> & { digest: Promise<ArrayBuffer> } }).DigestStream;
    if (DigestStream) {
      const sink = new DigestStream('SHA-256');
      await counted.pipeTo(sink);
      return { size, sha256: hexOf(await sink.digest) };
    }
    const whole = await new Response(counted).arrayBuffer();
    return { size, sha256: hexOf(await crypto.subtle.digest('SHA-256', whole)) };
  } catch {
    return null;
  }
};

export const validatePrivateWorkTestGzipUploadBytes = async (
  gzipBytes: ArrayBuffer,
  expected: Pick<PrivateWorkTestCandidate, 'expectedSize' | 'expectedSha256'>,
) => {
  const view = new Uint8Array(gzipBytes, 0, Math.min(2, gzipBytes.byteLength));
  if (view.length < 2 || view[0] !== 0x1f || view[1] !== 0x8b) return 'upload-encoding-invalid' as const;
  if (gzipBytes.byteLength >= expected.expectedSize) return 'upload-encoding-invalid' as const;
  const decoded = await privateWorkTestGzipDecodedIdentity(gzipBytes);
  if (!decoded) return 'upload-encoding-invalid' as const;
  if (decoded.size !== expected.expectedSize) return 'upload-size-mismatch' as const;
  if (decoded.sha256 !== expected.expectedSha256) return 'upload-sha256-mismatch' as const;
  return null;
};

type PrivateWorkTestBinaryWriteResult =
  | { ok: true; alreadyReady: boolean }
  | {
      ok: false;
      error:
        | 'upload-content-type'
        | 'upload-encoding-invalid'
        | 'upload-size-mismatch'
        | 'upload-sha256-mismatch'
        | 'upload-body-read-failed'
        | 'r2-write-failed'
        | 'r2-readback-failed';
      status: number;
    };

const SHA256_HEX_PATTERN = /^[0-9a-f]{64}$/;

const writePrivateWorkTestGzipFromRequest = async (
  request: Request,
  bucket: PrivateWorkTestBucket,
  candidate: PrivateWorkTestCandidate,
): Promise<PrivateWorkTestBinaryWriteResult> => {
  const decodedSha256 = request.headers.get(PRIVATE_WORK_TEST_DECODED_SHA256_HEADER)?.trim().toLowerCase() ?? '';
  const decodedSize = request.headers.get(PRIVATE_WORK_TEST_DECODED_SIZE_HEADER)?.trim() ?? '';
  const storedSha256 = request.headers.get(PRIVATE_WORK_TEST_STORED_SHA256_HEADER)?.trim().toLowerCase() ?? '';
  const storedSize = Number(request.headers.get('Content-Length') ?? '');
  if (decodedSize !== String(candidate.expectedSize)) return { ok: false, error: 'upload-size-mismatch', status: 422 };
  if (decodedSha256 !== candidate.expectedSha256) return { ok: false, error: 'upload-sha256-mismatch', status: 422 };
  if (!SHA256_HEX_PATTERN.test(storedSha256) || !Number.isInteger(storedSize) || storedSize <= 0 || storedSize >= candidate.expectedSize) {
    return { ok: false, error: 'upload-encoding-invalid', status: 422 };
  }
  if (!request.body) return { ok: false, error: 'upload-body-read-failed', status: 400 };

  let existing: PrivateWorkTestStoredObject | null;
  try {
    existing = await bucket.get(candidate.objectKey);
  } catch {
    return { ok: false, error: 'r2-readback-failed', status: 500 };
  }
  if (existing?.body) void existing.body.cancel().catch(() => undefined);
  if (
    existing &&
    isPrivateWorkTestObjectValid(existing, candidate) &&
    privateWorkTestStoredEncoding(existing) === PRIVATE_WORK_TEST_GZIP_ENCODING &&
    existing.customMetadata?.storedSha256 === storedSha256
  ) {
    void request.body.cancel().catch(() => undefined);
    return { ok: true, alreadyReady: true };
  }

  try {
    // R2 hashes the streamed bytes and rejects the write if they differ from storedSha256.
    await bucket.put(candidate.objectKey, request.body, {
      sha256: storedSha256,
      httpMetadata: {
        contentType: 'model/gltf-binary',
        contentDisposition: 'inline',
        cacheControl: 'private, no-store',
        contentEncoding: PRIVATE_WORK_TEST_GZIP_ENCODING,
      },
      customMetadata: {
        sha256: candidate.expectedSha256,
        encoding: PRIVATE_WORK_TEST_GZIP_ENCODING,
        decodedSize: String(candidate.expectedSize),
        storedSha256,
      },
    });
  } catch {
    return { ok: false, error: 'r2-write-failed', status: 500 };
  }

  let written: PrivateWorkTestStoredObject | null;
  try {
    written = await bucket.get(candidate.objectKey);
  } catch {
    return { ok: false, error: 'r2-readback-failed', status: 500 };
  }
  if (written?.body) void written.body.cancel().catch(() => undefined);
  if (!written || !isPrivateWorkTestObjectValid(written, candidate) || written.size !== storedSize ||
      written.customMetadata?.storedSha256 !== storedSha256) {
    return { ok: false, error: 'r2-readback-failed', status: 500 };
  }
  return { ok: true, alreadyReady: false };
};

export const writePrivateWorkTestCandidateFromRequest = async (
  request: Request,
  bucket: PrivateWorkTestBucket,
  candidate: PrivateWorkTestCandidate,
): Promise<PrivateWorkTestBinaryWriteResult> => {
  const contentType = request.headers.get('Content-Type')?.split(';', 1)[0]?.trim().toLowerCase();
  const requestedEncoding = request.headers.get(PRIVATE_WORK_TEST_STORED_ENCODING_HEADER)?.trim().toLowerCase() || 'identity';
  if (requestedEncoding !== 'identity' && requestedEncoding !== PRIVATE_WORK_TEST_GZIP_ENCODING) {
    return { ok: false, error: 'upload-encoding-invalid', status: 415 };
  }
  const gzip = requestedEncoding === PRIVATE_WORK_TEST_GZIP_ENCODING;
  if (gzip ? contentType !== 'application/gzip' : contentType !== 'model/gltf-binary' && contentType !== 'application/octet-stream') {
    return { ok: false, error: 'upload-content-type', status: 415 };
  }

  const declaredLength = request.headers.get('Content-Length');
  if (
    !gzip &&
    declaredLength &&
    Number.isFinite(Number(declaredLength)) &&
    Number(declaredLength) !== candidate.expectedSize
  ) {
    return { ok: false, error: 'upload-size-mismatch', status: 422 };
  }

  if (gzip) return writePrivateWorkTestGzipFromRequest(request, bucket, candidate);

  let bytes: ArrayBuffer;
  try {
    bytes = await request.arrayBuffer();
  } catch {
    return { ok: false, error: 'upload-body-read-failed', status: 400 };
  }

  const validationError = await validatePrivateWorkTestUploadBytes(bytes, candidate);
  if (validationError) return { ok: false, error: validationError, status: 422 };

  let existing: PrivateWorkTestStoredObject | null;
  try {
    existing = await bucket.get(candidate.objectKey);
  } catch {
    return { ok: false, error: 'r2-readback-failed', status: 500 };
  }
  if (existing?.body) void existing.body.cancel().catch(() => undefined);
  // Same decoded GLB already stored in the requested encoding: nothing to do. A valid object in the
  // other encoding may be replaced, because the new bytes were just proven to decode to the same GLB.
  if (existing && isPrivateWorkTestObjectValid(existing, candidate) && privateWorkTestStoredEncoding(existing) === requestedEncoding) {
    return { ok: true, alreadyReady: true };
  }

  try {
    await bucket.put(candidate.objectKey, bytes, {
      httpMetadata: {
        contentType: 'model/gltf-binary',
        contentDisposition: 'inline',
        cacheControl: 'private, no-store',
      },
      customMetadata: {
        sha256: candidate.expectedSha256,
      },
    });
  } catch {
    return { ok: false, error: 'r2-write-failed', status: 500 };
  }

  let written: PrivateWorkTestStoredObject | null;
  try {
    written = await bucket.get(candidate.objectKey);
  } catch {
    return { ok: false, error: 'r2-readback-failed', status: 500 };
  }
  if (!written || !isPrivateWorkTestObjectValid(written, candidate)) {
    return { ok: false, error: 'r2-readback-failed', status: 500 };
  }

  return { ok: true, alreadyReady: false };
};

const binaryWriteResponse = (
  request: Request,
  candidate: PrivateWorkTestCandidate,
  result: PrivateWorkTestBinaryWriteResult,
  mode: 'upload' | 'publish',
) => {
  if (!result.ok) return privateJsonResponse(request, { error: result.error }, result.status);
  return privateJsonResponse(request, {
    candidate: { id: candidate.id, label: candidate.label, path: candidate.path },
    ready: true,
    seeded: !result.alreadyReady,
    alreadyReady: result.alreadyReady,
    ...(mode === 'upload'
      ? { uploaded: !result.alreadyReady }
      : { published: !result.alreadyReady }),
  });
};

const handlePrivateWorkTestUpload = async (
  request: Request,
  env: PrivateModelEnv,
  candidate: PrivateWorkTestCandidate,
): Promise<Response> => {
  if (!(await verifyPrivateModelAccess(request, env))) return notFound();
  if (request.method !== 'PUT') return methodNotAllowed('PUT');

  const bucket = env.PRIVATE_MODEL_BUCKET as unknown as PrivateWorkTestBucket | undefined;
  if (!bucket) {
    console.info('private-model work-test upload deny: bucket-binding');
    return notFound();
  }

  const result = await writePrivateWorkTestCandidateFromRequest(request, bucket, candidate);
  return binaryWriteResponse(request, candidate, result, 'upload');
};

export const handlePrivateWorkTestPublish = async (
  request: Request,
  env: PrivateModelEnv,
  candidate: PrivateWorkTestCandidate,
): Promise<Response> => {
  if (!(await verifyPrivateModelPublisherAccess(request, env))) return notFound();
  if (request.method !== 'PUT') return methodNotAllowed('PUT');

  const bucket = env.PRIVATE_MODEL_BUCKET as unknown as PrivateWorkTestBucket | undefined;
  if (!bucket) {
    console.info('private-model work-test publish deny: bucket-binding');
    return notFound();
  }

  const result = await writePrivateWorkTestCandidateFromRequest(request, bucket, candidate);
  return binaryWriteResponse(request, candidate, result, 'publish');
};

const privateWorkTestCatalogObject = async (
  bucket: PrivateWorkTestBucket,
  objectKey: string,
): Promise<PrivateWorkTestObjectMetadata | null> => {
  if (bucket.head) return bucket.head(objectKey);

  const object = await bucket.get(objectKey);
  if (object?.body) {
    try {
      await object.body.cancel();
    } catch {
      // Metadata is already available; cancellation is best-effort for legacy test/fallback buckets.
    }
  }
  return object;
};

const privateWorkTestCatalogListedObjects = async (
  bucket: PrivateWorkTestBucket,
): Promise<Map<string, PrivateWorkTestObjectMetadata> | null> => {
  if (!bucket.list) return null;

  const objects = new Map<string, PrivateWorkTestObjectMetadata>();
  let cursor: string | undefined;

  while (true) {
    const page = await bucket.list({
      prefix: 'work-test/',
      limit: 1000,
      include: ['customMetadata'],
      ...(cursor ? { cursor } : {}),
    });

    for (const object of page.objects) objects.set(object.key, object);

    if (!page.truncated || !page.cursor) break;
    cursor = page.cursor;
  }

  return objects;
};

const privateWorkTestCatalogResponse = async (
  request: Request,
  bucket: PrivateWorkTestBucket,
): Promise<Response> => {
  const candidates = [];
  const listedObjects = await privateWorkTestCatalogListedObjects(bucket);

  for (const candidate of PRIVATE_WORK_TEST_RUNTIME_CANDIDATES) {
    if (!isPrivateWorkTestViewerReady(candidate)) continue;
    const object = listedObjects
      ? listedObjects.get(candidate.objectKey) ?? null
      : await privateWorkTestCatalogObject(bucket, candidate.objectKey);
    if (!object || !isPrivateWorkTestObjectValid(object, candidate)) continue;

    candidates.push({
      id: candidate.id,
      label: candidate.label,
      path: candidate.path,
    });
  }

  return privateJsonResponse(request, { candidates });
};

const privateWorkTestCandidateResponse = async (
  request: Request,
  bucket: PrivateWorkTestBucket,
  candidate: PrivateWorkTestCandidate,
  revalidate = false,
): Promise<Response> => {
  const object = await bucket.get(candidate.objectKey);

  if (!object || !isPrivateWorkTestObjectValid(object, candidate)) {
    console.info('private-model work-test deny: candidate-not-ready');
    return notFound();
  }

  const headers = privateHeaders();
  object.writeHttpMetadata?.(headers);
  headers.delete('Content-Encoding');
  // Viewer route only: the SHA-pinned candidate is a strong validator, so the
  // signed-in browser may keep a private copy and revalidate it (304).
  const etag = revalidate ? privateGlbEtag(candidate.expectedSha256) : null;
  if (etag) {
    applyPrivateGlbRevalidation(headers, etag);
    if (privateGlbIfNoneMatchHits(request, etag)) return privateGlbNotModified(headers, etag, object.body);
  } else {
    headers.set('Cache-Control', 'private, no-store');
  }
  headers.set('Content-Type', 'model/gltf-binary');
  headers.set('Content-Disposition', 'inline');
  if (!etag && object.etag) headers.set('ETag', object.etag);

  if (privateWorkTestStoredEncoding(object) === PRIVATE_WORK_TEST_GZIP_ENCODING) {
    headers.set('Vary', 'Accept-Encoding');
    const acceptsGzip = privateWorkTestAcceptsGzip(request);
    if (acceptsGzip) {
      // Stored gzip bytes go out unchanged (no Worker CPU); the client decodes them.
      headers.set('Content-Encoding', PRIVATE_WORK_TEST_GZIP_ENCODING);
      headers.set('Content-Length', String(object.size));
      if (request.method === 'HEAD' && object.body) void object.body.cancel().catch(() => undefined);
      return new Response(request.method === 'HEAD' ? null : object.body, {
        status: 200,
        headers,
        encodeBody: 'manual',
      } as ResponseInit);
    }
    // Clients without gzip support (e.g. plain curl readback) get the decoded GLB.
    headers.set('Content-Length', String(candidate.expectedSize));
    if (request.method === 'HEAD' || !object.body) {
      if (object.body) void object.body.cancel().catch(() => undefined);
      return new Response(null, { status: 200, headers });
    }
    return new Response(object.body.pipeThrough(new DecompressionStream('gzip') as unknown as TransformStream<Uint8Array, Uint8Array>), { status: 200, headers });
  }

  headers.set('Content-Length', String(candidate.expectedSize));
  return new Response(request.method === 'HEAD' ? null : object.body, {
    status: 200,
    headers,
  });
};

const handlePrivateWorkTestMachineReadback = async (
  request: Request,
  env: PrivateModelEnv,
  candidate: PrivateWorkTestCandidate | null,
): Promise<Response> => {
  if (request.method !== 'GET' && request.method !== 'HEAD') return methodNotAllowed();
  if (!(await verifyPrivateModelReadbackAccess(request, env))) return notFound();

  const bucket = env.PRIVATE_MODEL_BUCKET as unknown as PrivateWorkTestBucket | undefined;
  if (!bucket) {
    console.info('private-model work-test verify deny: bucket-binding');
    return notFound();
  }

  if (!candidate) return privateWorkTestCatalogResponse(request, bucket);
  return privateWorkTestCandidateResponse(request, bucket, candidate);
};

const handlePrivateWorkTestImport = async (
  request: Request,
  env: PrivateModelEnv,
): Promise<Response> => {
  if (!(await verifyPrivateModelAccess(request, env))) return notFound();
  if (request.method !== 'POST') return methodNotAllowed('POST');

  const bucket = env.PRIVATE_MODEL_BUCKET as unknown as PrivateWorkTestBucket | undefined;
  if (!bucket) {
    console.info('private-model work-test import deny: bucket-binding');
    return notFound();
  }

  let payload: { candidateId?: unknown; sourceUrl?: unknown };
  try {
    payload = (await request.json()) as { candidateId?: unknown; sourceUrl?: unknown };
  } catch {
    return privateJsonResponse(request, { error: 'invalid-json' }, 400);
  }

  if (
    typeof payload.candidateId !== 'string' ||
    typeof payload.sourceUrl !== 'string' ||
    payload.sourceUrl.length > 5000
  ) {
    return privateJsonResponse(request, { error: 'invalid-request' }, 400);
  }

  const candidate = getPrivateWorkTestCandidateById(payload.candidateId);
  if (!candidate || !isTrustedPrivateWorkTestSourceUrl(payload.sourceUrl)) {
    console.info('private-model work-test import deny: candidate-or-source');
    return notFound();
  }

  const existing = await bucket.get(candidate.objectKey);
  if (existing && isPrivateWorkTestObjectValid(existing, candidate)) {
    return privateJsonResponse(request, {
      candidate: { id: candidate.id, label: candidate.label, path: candidate.path },
      ready: true,
      seeded: false,
    });
  }

  const seeded = await seedPrivateWorkTestCandidateFromSource(
    candidate,
    payload.sourceUrl,
    bucket,
  );
  if (!seeded.ok) {
    return privateJsonResponse(request, { error: seeded.error }, seeded.status);
  }

  return privateJsonResponse(request, {
    candidate: { id: candidate.id, label: candidate.label, path: candidate.path },
    ready: true,
    seeded: true,
  });
};

export const handlePrivateWorkTestRequest = async (
  request: Request,
  env: PrivateModelEnv,
): Promise<Response> => {
  const pathname = new URL(request.url).pathname;

  if (pathname === PRIVATE_WORK_TEST_IMPORT_PATH) {
    return handlePrivateWorkTestImport(request, env);
  }

  const publishCandidate = getPrivateWorkTestPublishCandidate(pathname);
  if (publishCandidate) {
    return handlePrivateWorkTestPublish(request, env, publishCandidate);
  }

  const uploadCandidate = getPrivateWorkTestUploadCandidate(pathname);
  if (uploadCandidate) {
    return handlePrivateWorkTestUpload(request, env, uploadCandidate);
  }

  if (pathname === PRIVATE_WORK_TEST_VERIFY_CATALOG_PATH) {
    return handlePrivateWorkTestMachineReadback(request, env, null);
  }

  const verifyCandidate = getPrivateWorkTestVerifyCandidate(pathname);
  if (verifyCandidate) {
    return handlePrivateWorkTestMachineReadback(request, env, verifyCandidate);
  }

  if (request.method !== 'GET' && request.method !== 'HEAD') return methodNotAllowed();
  if (!(await verifyPrivateModelAccess(request, env))) return notFound();

  const bucket = env.PRIVATE_MODEL_BUCKET as unknown as PrivateWorkTestBucket | undefined;
  if (!bucket) {
    console.info('private-model work-test deny: bucket-binding');
    return notFound();
  }

  if (pathname === PRIVATE_WORK_TEST_CATALOG_PATH) {
    return privateWorkTestCatalogResponse(request, bucket);
  }

  const candidate = getPrivateWorkTestCandidate(pathname);
  if (!candidate) return notFound();

  return privateWorkTestCandidateResponse(request, bucket, candidate, true);
};






