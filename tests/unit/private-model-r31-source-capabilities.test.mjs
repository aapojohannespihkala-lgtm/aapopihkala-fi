import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import {
  R31_RUNTIME_EXTERIOR_KEYS,
  R31_VIEWER_SOURCE_CAPABILITY_TABLE,
  createViewerSourceCapabilities,
  r31RuntimeExteriorAllowed,
  r31ViewerSourceCapabilities,
} from '../../src/scripts/privateModelR31SourceCapabilities.mjs';
import { C80_R31_9E0B_SOURCE } from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import { R31_EXTERIOR_DONORS } from '../../src/scripts/privateModelR31Inspection.mjs';

const R31 = '9e0bf34fd838ddc92be12007412176a8ea449f66644f8876395ac6f659804ec3';
// RELEASED KANON-NEXT base of the R32 claim (Drive 12ZoBF9O…): not an accepted viewer model.
const R32_BASE = '29114e10fe7de711fba1465b8b1fb310b9433893f02f189b477f7d3536dbc97d';

test('only R31, R32H, R33, R34, R35, R36, R38, R39, R40, R43, R44, R45, R47, R48, R49, R50, R52, R55, R56, R57 R58 and the H17/H18 successor are accepted models', () => {
  assert.deepEqual(Object.keys(R31_VIEWER_SOURCE_CAPABILITY_TABLE).sort(), [R31, 'cc46a1cab4f510b1da870893d533cf670e5b31831c65c8b18ad6adf2d244f04b', '7ea2d43ae914bfdc92e98dd6d9ae8d0dd0473a2ff1a17d3f1a2caa989672027a', '94cacfa641216da54752d0aaa7ecc4668d81caf9bc7dbeefc89863c37c901d3b', '0d3d8d11292e47943ecc179b2a699081bd4cfc99d268c6c4c4c48aa4c247a795', 'f63692bea567de7588b6d26dc94315e97f2ae7b5fc25fd636166f92eeafd4435', 'ae08103d855b558714b0de1df4b76cc667dce71fb2dd8abd7d1fd065325a4e30', '6a1a9b2ae40b427d60a6ead94763a8713578a6d8f43f17f7ceba6a0fa31d04f5', '940de93cedde8b5d239895fdb5037cea29ebd517cf10f0c98d164dab9477e426', '3dcbdb5bf1b3a69eb4d052bef654ad1c053bf83dce8cd4fd4e3b5a587d35bb2a', '39ae71c5575e8b2700f5f7c2022f4fcba01bcb081bde1bf7156b259fa89565fe', '990acc58aca33a519e6949a5f0e21f05709843349c7663960aae7c71d911943e', '12aa8820cb66e7cf9da77cb8fcbb9b449ca9343811faa726fa50aa66430d1ffe', 'fd08aa4275209d790d96a3f2d3b0ae26c70b426eac71e9852679887f249fa6b3', 'd774012892c39a5021fd60f3a85cd849159112a0aac6dabf7e444a86198db1b0', 'fdbcf55d0c0717205e76c088c293a55e66895dc5bc127e1e224cc5092326caf7', 'b44637607f2d13346fdad68636dd7b4ea4c1acb18db6fdecf0b40b0a3324ad37', '83a620c686ef5049ca23e2b7430f5f281c50a4391ec763ac8c105eef198e47b7', '132c48b34b43c9b631f1369e5caa970e2455a854254d6e4041b043a344aad715', '0aa7ba313b2725cdb8101cd31abcd8e2365eb2370ea3ba08db77d62474c77a3f', 'fc5ef5261cc98f0c7435c67834fec9b01be9791f23bee66c6570fe732164f23a', 'a9a75e6cb53fe863cbea9e547716dd4eb1c5d3fbb9cb4d32f7d92e807f8a7d54', '4c52f51bebd2de361375b57a1f24b6a6f7787e3a5d56f604d77bde38106c8daf', 'bb9faec85c667a7ddb358b0f8c2ae26f28a701c3bb47bb91c0d7b2ff29a289c2', '9fcee87b302461ee9a8569ef2e3779a21104587ccf249dcdfbadc4acf22641ba', '3114e7337dfd4f3fecd1675bc6e4ea6cc473217281320f4ddf75e149a7d43798', '0710dc4edc7e35f7f98ec6b23e70d590aa748fe6d89422cd5c74008b9f7ef6b9', '75d4e073ec3f3bf3a2c8b4935fdb18efc8dae35b9764f390196ffbfbd6f541a2', 'a1a39f8a4c2c9938966c270ea13b9effc486e96588542c8909ec7f5e60f2103e', 'b3f9607cc40fe7c7fa4ba35df32bcca5a7a957865db2133647e323172443c9a2', 'ede97b3c9bfbc33e971898e818c983a4186ce92d9928089c2f152c5fda28d24c', '6f21732a8da5ce5501f69d2c2977c2fba6725dfaa2043f4eef6270efe350f262', 'efa17a3587c4d09e28c3acfbaf16ea2cd426b7aecc22e9adcf97fac52417357a', 'cb23eec5ea9a1d9cb7aec7ca14e39c44a50e5a765b5092e698e97020aae6029d', 'ab9c722adb02e8a482662c0e7aeeb98057a98e8b1c7ff55e9551beb9beeff121', 'e2ef075b439ebe210662ee62132c5791bd360fab959a96a7d5f8e73aafbf1267', '5d4a3a445236cd21299bff8ccaa4f3d7df3d4c636e82ad0e5444867d9169fccf', 'da4a65cec65c2eaf9e710718e647bed26e70e63b2fa5cecc1c1683a1c40376a8', '67163649ad5f66e1998becb15e91a4490425c264b6bb82652a479632952f5238', '308819ed791aef3304a96a8c7054deab91ef77b3c7df7a4667637bc8cbdf1a2d', 'b7d591b69ff1b6f69bda8327417c422eab4ca398af3321eb6319dbe6e29d4614', '719c1f92a3ebca3cbf9d6d1866976604b2961922da3746252fc331feebfc7086', '310b2442f3d1e5d6da654cc09df111765116676c96a1d3f276d31426641d01b6', 'f98013f423df72c566e21cd8c058fec8468d8cf70d79e38fb6d7668cf82bd714', '46890c355708f363c408afbb7ddfaf4ad633c3d666d364d38baf77c727a3040c', 'c26d99c11ffef90859ff17cad5edecf7ab22d811baddfa0506794ecdbef6294c', '3a226f987d5605eff523029d580b760167ae4a32f13ddd51248fe933d913c54c', '99210ea517c18cf24fa5f9702abe12ed2a8058a0c606d38b863e19802a270725', '74f215012351846b4ad97c538aec8af8e471b76478d0d111c3a26a76ca39955c', '71bb9b73a96a2fee0003f3e54e845024d25cfdf0d69371e79be06aadf223b264', 'c27c39e7a574625971f0a16666cdada82318e44bb9524a000a431f80e003696a', '9ffeb5b11832aaec949d4d5ef7e12a90c1f59394ec569aa025c1d18867d1aa70', 'a02cef91529a8ca5a5dd75c14d2a063e6894a2a53c544d3237b2dd0c5a260f41', 'fcd19db0a2ca50fb7dffc63c11896fe516efe4743e16bcd655fc4fc19ade81bb', '8f67998d17913f4646a8a837c6fd1e71d61cc4c70e47cd5141cc53ba0eb930a7', '8ff802b8891c4b63d088f192550282163250f88761ac332220c57183e940ab39', '616282004cf6c3d1a50877374fd224556e50c1bae00c79a93a9b3da395cc72cd', '621790ad5a228c894200b8b3d79e45e2c7bd52c3ce0379950050218141e2dc5b', 'af93f17ed0dc5ba87b7ecc3fb1a893a71693cbde0cc7e4af08b659d1a31b1002', '07732d714a795cea1f873b757744f194a039f92b12375e148a3912a3670da22f', 'eeb6646f292d38959c0ab999b53c741079d2728119ac7c0a0f330513e33e41e4', '73db0911d807afa67cf360e0cdf47e91b86d6955c7a7897cc272e842d69bd973', 'e4c5f8cbe8cafa1aa7348c7f651c6aacb89313ec5bd7cb71785b890e5ed8c98f', '47bc92f059af27869f975e49d4238af4a0da659da6895fbb4040d63abc23c84c', 'a6c753a6ead3e3c6f40c95801a12dd8365c5bd32bada2f9953420a270adeaf22', 'c88581a797ac286964b53bd5c804d8a1781745b7370f19175023a4f6aef50d6d', '38692d3771092a07de463d084ad436fe183a7c8756c9b6e9f96419e6e1385595', 'b6c7cf3bd9f93b736320d0a5eba3266b3f05a8ec772e2f497a13df8199886e33', '5d9ed235075b4d052dab970ad6f914f7a76cc80119cc2e174ec9868647c53d28', '54812220eafbdbfd4681cabc6a5bf2bd0400a34a935143efb6c39c107abdaf89', '64a3d44a7acaa4ac79aef0db5a09f1772dc65b46139af9e72f441873640937ad', '665db1bd6dd45ed5d87e28a34c41927c33acb4597976839e3694e86e2b57d17e', 'b1253ca55042fa71ce1000b5d2db327d2852e3c588240b268560023c3c2edab6', '0418eee01383ba72c0395684a6b25164dcb7a20e422634ac1211f4165b24070a', '93b03affdd68f950c817a907ad75d98450d446ccdbb513a884e3ea9c6ca6bd02', '1b945eb1f964a7a73fc7848acc1f8917d0f38a5f2b3e5120e8907c1611a7292e', 'a0f146130d5651b016540f850a94aac1666f6e037d7c5f04d1a1f77eaa210c9f', '335b7d5b77649c424124785f4ea7058b70a0bc68909094e1be8398a59cae6215', '1cf401edda96de1d231bb1ef64c273d773d520cf09d43fdf69aa828f0e6b6b46', '88d0be127049bca9cb7b064026dda20e3dd35df7c8ce824e385b06132136f65e', '9266b1481e64b7f638cdf35d8a501dda10e7d89796db787f179d507f80c24138', 'cea26cad23d10669dd55bf41f28de635537833c52c8cb8db3f817c2eac5919bc', '02d4e437d2023adcb34cb50a088b4dea1571c81d2fd6f01a3cab033864ad91d0', '1c2c1283b1685b5670378e58fbec791c3f1186f1dba209d022e38841b72918ef', '6fac4388ed2a12454c6b9b0410954d2bc0580e3f15f09cd085ca6e1096661c4c', '063af45b1777e805fa025c521fa1a2b8bd3369fd6689f002d4645169c22d3f2d', '3a42d9e5d87eebb61809989dad935294f9020f68a92326758e1c39ba9d85f82c', '10c99c6e5623fe7d4896c636dabce0215319da0246e83957fce36f2574e9a9cb', '1b6f2722b11022fc7b29e6a9140018603977f3c205bc772221975667a9ed816f', '8b26dbd6e1a36f396b0db8dc19172136bfd1697a040a25357b304e65abdc21c1', '941c3230ed8dfd2cbcb71251eee6cf8b65f4a8021283124bcb9d72f46ab636b1', 'a1188e36f98261a94ba12603c12c15a2f6419fcff77295f0e90326b39aac82a2', 'b2ccc08ab4a71e997dfb1d9dd9ca4dca157a3c885a41393cf75be06d9e6305fc', '5352457e5d2c594ccf83954df17cb62c7bffd9055016e4c20126886c48a772b5', '0d43c39c4623f6fc6f5abee7ba5dd496c28d7f478d02bd064ca6c523e6cf37e5', '272eb14d29742765956919a00f73fefc838882ea1cbc3ea14310359eac75e604', '2b86d3114359ae4d91fb2437ed2cccbd58f782f4a10fc3988fa6d2f6e35690ba', 'a3e3c8f18e9eedd2931a42c13201370c4ed18700e6189ce22f50e79ba5a63b38', '2eb2a5181f0c906aa2954603f7083e8a0c2ed95e8ebc9543d436fd4f9f7d6acd', '0d7d63655b963a3c4a1b8a50c85a9d663a89319025870796becfa985961085de', '117028721f6d5b89ace5b158c154d2fd4f7ee10477da2f8a5ca0e9e02c078e55', '597607e69420960e9ab64c1225606e5df8447fc297365c9f70fcb502d68dc525', '2ef12195a7357ac99c1dfadb29599abd5cab98de6abae1b77c5dfdb649bc3893', 'd369a2ea7e2bd45b43ecc044c7f3e33b3ba1d688cea775cbdfdc4563dfd8ddae', '80a53ae690b50166587f7db9cc8926ba5382287c990236dc02e59e00655ea5d9', '13d6c9c8e4ab777eaa0c099d5aad0fd3546d2a824650147cf8be993898300f68', '88bf656af9848611a34eae8e3c1404ad43f869f1a90658d450a82e1aa8e6bcbd', '8bd26e0be8f6e5a170b549d22c889df9cbf75ab0ab22f1ac8d06bf0199c4bb68', '511d65c531a633554080613eea775c2d910641e759e30b7b72b151469b1c121c', '7623243b0f1c3deb347cc2b2245e23f72df74035423258edf183bd8f2060ad27', '7b5370f0c10b2883df5690464e5b6dc628c9115d8d3633180d38d2914b7a8740', 'eea32692661543237237077008b9e069116bee1162841a0ec1768bafcd7fef4d', 'f7ea8d3248cbe17c438310829bbfd445b1b12b54e31de33d3445daf5575b0e44', 'adc660200e8af75f895b733dc64ae3e4f2e4499cc438811d1c49d9b12dbafdf9', '1cb5e6ab6f3849062ab1ae26eb68b242222beff149f8d7e299885c96615cec25', 'b30d0890dfa44bd05e010c8f2798b73d141195ea788c3b24750fc7b92fe5d00e', 'f800f40269feb4c04a8aca31cd1a93796a86228d97f872db30ea5c8564775c0d', '4cd15f212973b9354924f59d783d509dd707f17201d6ea8432344c49c7925611', '4cdf75795eb4d62a0c1de34b35063aec378a051104ed5a36d5171b9cc08a6834', 'c8cdb8e43dbe712c679cda7e58fcfd2d9f4bd0a3ce4532c78ed77cb575fc0ae1', 'd2b2d5c13e1c1f2eb346d94db0b550562243d68890e5ac076ab1df3a154966c7', '50cbc49a4428e17a6ed9d5476e95ea051cc645f8e513b28e6c22bf3eccc129b3', '51e089566f8ade83e2b388dfecea5e0d2d23d194c6a4db2f52ae86d51a614bf4'].sort());
});

test('R31 keeps every site network and runtime exterior part (no behaviour change)', () => {
  assert.equal(C80_R31_9E0B_SOURCE.glbSha256, R31);
  const caps = r31ViewerSourceCapabilities(R31);
  assert.ok(caps);
  assert.equal(caps.siteNetworks, true);
  for (const key of R31_RUNTIME_EXTERIOR_KEYS) assert.equal(r31RuntimeExteriorAllowed(caps, key), true, key);
  assert.equal(r31ViewerSourceCapabilities(R31.toUpperCase()), caps);
  assert.ok(Object.isFrozen(caps) && Object.isFrozen(caps.runtimeExterior));
});

test('every R31 exterior donor key is covered by the capability list', () => {
  for (const key of Object.keys(R31_EXTERIOR_DONORS)) assert.ok(R31_RUNTIME_EXTERIOR_KEYS.includes(key), key);
});

test('fails closed for unknown, malformed and not-yet-received models', () => {
  for (const sha of [R32_BASE, null, undefined, '', 'constructor', '__proto__', R31.slice(1), `${R31}0`, 42]) {
    assert.equal(r31ViewerSourceCapabilities(sha), null, String(sha));
    assert.equal(r31RuntimeExteriorAllowed(r31ViewerSourceCapabilities(sha), 'rainwater'), false);
  }
  assert.equal(Object.keys(R31_VIEWER_SOURCE_CAPABILITY_TABLE).length, 123);
});

test('a successor with baked parts keeps networks but never doubles baked geometry', () => {
  const successor = 'a'.repeat(64);
  const lookup = createViewerSourceCapabilities({
    [successor]: { label: 'synthetic', siteNetworks: true, runtimeExterior: { carport: true, fiberBox: true } },
    'not-a-sha': { siteNetworks: true },
  });
  const caps = lookup(successor);
  assert.equal(caps.siteNetworks, true);
  for (const key of ['eastGable', 'gableBoarding', 'rainwater']) assert.equal(r31RuntimeExteriorAllowed(caps, key), false, key);
  assert.equal(r31RuntimeExteriorAllowed(caps, 'carport'), true);
  assert.equal(r31RuntimeExteriorAllowed(caps, 'unknownPart'), false);
  assert.equal(lookup('not-a-sha'), null);
  // Missing / non-boolean flags never grant anything.
  const loose = createViewerSourceCapabilities({ [successor]: { siteNetworks: 'yes', runtimeExterior: { rainwater: 1 } } })(successor);
  assert.equal(loose.siteNetworks, false);
  assert.equal(r31RuntimeExteriorAllowed(loose, 'rainwater'), false);
});

test('viewer gates site rows and exterior parts through the capability table', () => {
  const page = readFileSync(new URL('../../src/pages/private-model/index.astro', import.meta.url), 'utf8');
  assert.match(page, /r31ViewerSourceCapabilities\(layersLoadedSha\)/);
  assert.match(page, /const siteOk = whole && Boolean\(r31Capabilities\(\)\?\.siteNetworks\)/);
  assert.match(page, /const allowed = whole && r31ExteriorAllowed\(key\)/);
  assert.match(page, /if \(!r31ExteriorAllowed\(key\)\) continue;/);
  assert.match(page, /r31ExteriorDonors\.rainwater && r31ExteriorAllowed\('rainwater'\)/);
  assert.doesNotMatch(page, /const r31InspectionAvailable = \(\) =>\s*layersLoadedSha === C80_R31_9E0B_SOURCE/);
});
