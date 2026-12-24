import test from 'node:test';
import assert from 'node:assert/strict';
import {
  floorOfC80R2SceneName, resolveC80R2ChainFloorScenes,
} from '../../src/scripts/privateModelC80R2ChainScenes.mjs';

// Shape of the real G2b 108-scene MAT01 GLB (SHA d4d16b8f…, 1.11.2026):
// 52 historical scenes, then C80R2 D1F/D2F/BOTH successor pairs.
function chainJson(extra = {}) {
  const scenes = Array.from({ length: 108 }, (_, i) => ({ name: `HISTORICAL_${i}`, nodes: [i] }));
  const named = {
    0: 'C80R2_HI13_BOTH_WORK_TEST_HOST_HOLD',
    1: 'C80R2_HI13_1F_WORK_TEST_HOST_HOLD',
    60: 'C80R2_C045_C020_C046_C030_C050_UNIFIED_1F_WORK_TEST_HOST_HOLD_NONCURRENT',
    62: 'C80R2_C045_C020_C046_C030_C050_C018_PA1_PHOTO_R1_UNIFIED_2F_WORK_TEST_HOST_HOLD_NONCURRENT',
    63: 'C80R2_C045_C020_C046_C030_C050_C018_PA1_PHOTO_R1_UNIFIED_BOTH_WORK_TEST_HOST_HOLD_NONCURRENT',
    68: 'C80R2_D1F_TERRACE_WEST_BRICK_CORNER_DOWNSPOUT_PHOTO_1F_WORK_TEST_HOST_HOLD_20261101',
    69: 'C80R2_D1F_TERRACE_WEST_BRICK_CORNER_DOWNSPOUT_PHOTO_BOTH_WORK_TEST_HOST_HOLD_20261101',
    76: 'C80R2_D2F_BALCONY_CEILING_LAMP_HEATER_D2F_PHOTO_LOCAL_UNCLAIMED_WORK_TEST_20261101',
    102: 'C80R2_K11D_DR01_BD01_D2F_BROWN_GLAZED_DOOR_D2F_PHOTO_WORK_TEST_HOST_HOLD',
    104: 'C80R2_D2F_BD01_BZ01_LIGHT_INNER_DARK_OUTER_BALCONY_DOOR_WORK_TEST_HOST_HOLD',
    105: 'C80R2_BOTH_BD01_BZ01_LIGHT_INNER_DARK_OUTER_BALCONY_DOOR_WORK_TEST_HOST_HOLD',
    106: 'C80R2_K17_CURRENT_PHOTO_WOOD_TREADS_WHITE_RISERS_D1F_WORK_TEST_HOST_HOLD_20261101',
    107: 'C80R2_K17_CURRENT_PHOTO_WOOD_TREADS_WHITE_RISERS_BOTH_WORK_TEST_HOST_HOLD_20261101',
  };
  for (const [i, name] of Object.entries(named)) scenes[i].name = name;
  return { scene: 0, scenes, asset: { extras: { current: false, asBuilt: false, ...extra } } };
}

test('floor tokens: BOTH wins, then 2F, then 1F; only C80R2_ scenes', () => {
  assert.equal(floorOfC80R2SceneName('C80R2_D1F_TERRACE_X_BOTH_WORK_TEST'), 'BOTH');
  assert.equal(floorOfC80R2SceneName('C80R2_D2F_BALCONY_X_D2F_PHOTO'), '2F');
  assert.equal(floorOfC80R2SceneName('C80R2_K17_X_D1F_WORK_TEST'), '1F');
  assert.equal(floorOfC80R2SceneName('C80R2_X_1F_CEILING'), '1F');
  assert.equal(floorOfC80R2SceneName('C80R2_K17_CURRENT_PHOTO'), null);
  assert.equal(floorOfC80R2SceneName('HI20_D1F_BOTH'), null);
  assert.equal(floorOfC80R2SceneName('C80R2_D1FX_BOTHER'), null);
});

test('108scene picks the latest successor scenes 106/104/107', () => {
  const r = resolveC80R2ChainFloorScenes(chainJson());
  assert.deepEqual([r['1F'], r['2F'], r.BOTH], [106, 104, 107]);
  assert.equal(r.source, 'latest-C80R2-scene-name');
  assert.match(r.names.BOTH, /WOOD_TREADS_WHITE_RISERS_BOTH/);
});

test('explicit asset.extras.viewerFloorScenes wins and is validated', () => {
  const r = resolveC80R2ChainFloorScenes(chainJson({ viewerFloorScenes: { '1F': 68, '2F': 104, BOTH: 69 } }));
  assert.deepEqual([r['1F'], r['2F'], r.BOTH, r.source], [68, 104, 69, 'asset.extras.viewerFloorScenes']);
  assert.equal(resolveC80R2ChainFloorScenes(chainJson({ viewerFloorScenes: { '1F': 68, '2F': 68, BOTH: 69 } })), null);
  assert.equal(resolveC80R2ChainFloorScenes(chainJson({ viewerFloorScenes: { '1F': 999, '2F': 104, BOTH: 69 } })), null);
});

test('fails closed for CURRENT/as-built, short or non-chain files', () => {
  assert.equal(resolveC80R2ChainFloorScenes(chainJson({ current: true })), null);
  assert.equal(resolveC80R2ChainFloorScenes(chainJson({ asBuilt: true })), null);
  const currentScene = chainJson();
  currentScene.scenes[107].extras = { current: true };
  assert.equal(resolveC80R2ChainFloorScenes(currentScene), null);
  const short = chainJson();
  short.scenes = short.scenes.slice(0, 60);
  assert.equal(resolveC80R2ChainFloorScenes(short), null);
  const plain = chainJson();
  plain.scenes.forEach((s, i) => { s.name = `HI20_${i}`; });
  assert.equal(resolveC80R2ChainFloorScenes(plain), null);
  assert.equal(resolveC80R2ChainFloorScenes(null), null);
});

test('R49 scene957-960 fails closed on inherited historical floor scenes', () => {
  // Synthetic shape of original R49 a3e3c8f1: 961 scenes, 957-960 new
  // BOTH/2F modes, but inherited viewerFloorScenes still points to 350-352.
  const json = chainJson({ viewerFloorScenes: { '1F': 350, '2F': 351, BOTH: 352 } });
  for (let i = json.scenes.length; i < 961; i++) {
    json.scenes.push({ name: `HISTORICAL_${i}`, nodes: [i] });
  }
  for (const [i, role] of [[957, 'BOTH_NORMAL'], [958, 'BOTH_SERVICE'],
    [959, '2F_NORMAL'], [960, '2F_SERVICE']]) {
    json.scenes[i].name =
      `Ylisrinne_R49_ABC_NORTH_KP011_JAMB_COW_${role}_WORK_TEST_HOST_HOLD__scene${i}`;
  }
  assert.equal(resolveC80R2ChainFloorScenes(json), null);
  // An incomplete R49 mode-name update must not re-enable the historical
  // 350/351/352 floor selectors. Only one recognized R49 view is necessary.
  json.scenes[957].name = 'HISTORICAL_957';
  assert.equal(resolveC80R2ChainFloorScenes(json), null,
    'partial R49 rename must fail closed instead of selecting historical floors');
  // Dropping the stale declaration must not silently pick old C80R2 scenes.
  delete json.asset.extras.viewerFloorScenes;
  assert.equal(resolveC80R2ChainFloorScenes(json), null);
  // Existing C80R2 contracts must still accept their explicit selections.
  const legacy = resolveC80R2ChainFloorScenes(
    chainJson({ viewerFloorScenes: { '1F': 68, '2F': 104, BOTH: 69 } }));
  assert.deepEqual([legacy['1F'], legacy['2F'], legacy.BOTH], [68, 104, 69]);
});


test('R50 scene961-964 fails closed instead of selecting historical 350-352', () => {
  // Exact R50 2eb2a518 shape: 965 scenes, four new BOTH/2F views.
  const json = chainJson({ viewerFloorScenes: { '1F': 350, '2F': 351, BOTH: 352 } });
  for (let i = json.scenes.length; i < 965; i++) {
    json.scenes.push({ name: `HISTORICAL_${i}`, nodes: [i] });
  }
  for (const [index, mode] of [[961, 'BOTH_NORMAL'], [962, 'BOTH_SERVICE'],
    [963, '2F_NORMAL'], [964, '2F_SERVICE']]) {
    json.scenes[index].name =
      `Ylisrinne_R50_ABC_1F_SAUMAT_${mode}_WORK_TEST_HOST_HOLD__scene${index}`;
  }
  assert.equal(resolveC80R2ChainFloorScenes(json), null);
  delete json.asset.extras.viewerFloorScenes;
  assert.equal(resolveC80R2ChainFloorScenes(json), null);
  // Even a partially missing R50 scene name must not fall through to C80R2.
  json.asset.extras.viewerFloorScenes = { '1F': 350, '2F': 351, BOTH: 352 };
  json.scenes[961].name = 'HISTORICAL_961';
  assert.equal(resolveC80R2ChainFloorScenes(json), null);
  // The earlier C80R2 explicit-floor contract remains unchanged.
  const legacy = resolveC80R2ChainFloorScenes(
    chainJson({ viewerFloorScenes: { '1F': 68, '2F': 104, BOTH: 69 } }));
  assert.deepEqual([legacy['1F'], legacy['2F'], legacy.BOTH], [68, 104, 69]);
});

test('R51 scene965-968 fails closed on inherited floor selectors', () => {
  // Native R51 8d553808: 969 append-only scenes. Its four newest names
  // are BOTH/2F modes, while the stale C80R2 floor map selects 350-352.
  const json = chainJson({ viewerFloorScenes: { '1F': 350, '2F': 351, BOTH: 352 } });
  for (let i = json.scenes.length; i < 969; i++) {
    json.scenes.push({ name: `HISTORICAL_${i}`, nodes: [i] });
  }
  for (const [index, mode] of [[965, 'BOTH_NORMAL'], [966, 'BOTH_SERVICE'],
    [967, '2F_NORMAL'], [968, '2F_SERVICE']]) {
    json.scenes[index].name =
      `Ylisrinne_R51_ABC_2F_BALCONIES_${mode}_WORK_TEST_HOST_HOLD__scene${index}`;
  }
  assert.equal(resolveC80R2ChainFloorScenes(json), null);
  delete json.asset.extras.viewerFloorScenes;
  assert.equal(resolveC80R2ChainFloorScenes(json), null);
  // A partial/renamed R51 view must not fall through to historical C80R2.
  json.asset.extras.viewerFloorScenes = { '1F': 350, '2F': 351, BOTH: 352 };
  json.scenes[965].name = 'HISTORICAL_965';
  assert.equal(resolveC80R2ChainFloorScenes(json), null);
  // The scene-count alone must not disable unrelated C80R2 contracts.
  for (const index of [966, 967, 968]) json.scenes[index].name = `HISTORICAL_${index}`;
  json.asset.extras.viewerFloorScenes = { '1F': 68, '2F': 104, BOTH: 69 };
  const legacy = resolveC80R2ChainFloorScenes(json);
  assert.deepEqual([legacy['1F'], legacy['2F'], legacy.BOTH], [68, 104, 69]);
});

test('R52 scene969-972 fails closed on inherited historical floor metadata', () => {
  // Real R52 11702872 GLB has 973 scenes; BOTH 969/970, D_ONLY 971/972.
  // asset.extras.viewerFloorScenes is still the earlier 350/351/352 map.
  const json = chainJson({ viewerFloorScenes: { '1F': 350, '2F': 351, BOTH: 352 } });
  for (let i = json.scenes.length; i < 973; i++) {
    json.scenes.push({ name: `HISTORICAL_${i}`, nodes: [i] });
  }
  for (const [index, mode] of [[969, 'BOTH_NORMAL'], [970, 'BOTH_SERVICE'],
    [971, '2F_NORMAL'], [972, '2F_SERVICE']]) {
    json.scenes[index].name =
      `Ylisrinne_R52_ABC_2F_DOORFRAMES_${mode}_WORK_TEST_HOST_HOLD__scene${index}`;
  }
  assert.equal(resolveC80R2ChainFloorScenes(json), null,
    'R52 must not select 350/351/352 as if they were new floor views');
  delete json.asset.extras.viewerFloorScenes;
  assert.equal(resolveC80R2ChainFloorScenes(json), null,
    'removing stale extras must not silently fall back to old C80R2 scenes');
  json.asset.extras.viewerFloorScenes = { '1F': 350, '2F': 351, BOTH: 352 };
  json.scenes[969].name = 'HISTORICAL_969';
  assert.equal(resolveC80R2ChainFloorScenes(json), null,
    'even one remaining exact R52 mode must block historic floor fallback');
  json.asset.extras.current = true;
  assert.equal(resolveC80R2ChainFloorScenes(json), null);
  json.asset.extras.current = false;
  // No R52-identifying mode: scene count alone must never disable unrelated
  // explicit, non-current C80R2 floor selections.
  for (const index of [970, 971, 972]) json.scenes[index].name = `HISTORICAL_${index}`;
  json.asset.extras.viewerFloorScenes = { '1F': 68, '2F': 104, BOTH: 69 };
  const legacy = resolveC80R2ChainFloorScenes(json);
  assert.deepEqual([legacy['1F'], legacy['2F'], legacy.BOTH], [68, 104, 69]);
});

test('R53 scene973-976 blocks stale C80R2 floor metadata without affecting legacy', () => {
  // Native R53 d3a3fc25 has 977 scenes, 973/974 BOTH and 975/976 2F.
  // Its historic viewerFloorScenes remains 350/351/352, not R53 modes.
  const json = chainJson({ viewerFloorScenes: { '1F': 350, '2F': 351, BOTH: 352 } });
  for (let i = json.scenes.length; i < 977; i++) {
    json.scenes.push({ name: `HISTORICAL_${i}`, nodes: [i] });
  }
  for (const [index, mode] of [[973, 'BOTH_NORMAL'], [974, 'BOTH_SERVICE'],
    [975, '2F_NORMAL'], [976, '2F_SERVICE']]) {
    json.scenes[index].name =
      `Ylisrinne_R53_ABC_2F_DOOR_TRIMS_${mode}_WORK_TEST_HOST_HOLD__scene${index}`;
  }
  assert.equal(resolveC80R2ChainFloorScenes(json), null,
    'new R53 mode must not be presented as historical scene350-352');
  delete json.asset.extras.viewerFloorScenes;
  assert.equal(resolveC80R2ChainFloorScenes(json), null,
    'missing extras must not fall through to historical C80R2 scenes');
  json.asset.extras.viewerFloorScenes = { '1F': 350, '2F': 351, BOTH: 352 };
  json.scenes[973].name = 'HISTORICAL_973';
  assert.equal(resolveC80R2ChainFloorScenes(json), null,
    'partial mode rename must still fail closed');
  json.asset.extras.current = true;
  assert.equal(resolveC80R2ChainFloorScenes(json), null);
  json.asset.extras.current = false;
  // No R53-identifying mode: scene count alone must not break C80R2.
  for (const index of [974, 975, 976]) json.scenes[index].name = `HISTORICAL_${index}`;
  json.asset.extras.viewerFloorScenes = { '1F': 68, '2F': 104, BOTH: 69 };
  const legacy = resolveC80R2ChainFloorScenes(json);
  assert.deepEqual([legacy['1F'], legacy['2F'], legacy.BOTH], [68, 104, 69]);
});


test('R54/R55 original-mode successors reject inherited floor map, but preserve legacy', () => {
  // Native R55 597607e6 has 985 scenes and includes R54's 977-980
  // and R55's 981-984. Its inherited viewerFloorScenes is 350/351/352.
  const cases = [
    { count: 981, first: 977, prefix: 'Ylisrinne_R54_ABC_NORTH_2F_WHITE_WATERBOARD_' },
    { count: 985, first: 981, prefix: 'Ylisrinne_R55_ABC_NORTH_AND_SOUTH_WATERBOARDS_' },
  ];
  for (const { count, first, prefix } of cases) {
    const json = chainJson({ viewerFloorScenes: { '1F': 350, '2F': 351, BOTH: 352 } });
    for (let i = json.scenes.length; i < count; i++) {
      json.scenes.push({ name: `HISTORICAL_${i}`, nodes: [i] });
    }
    for (const [offset, mode] of ['BOTH_NORMAL', 'BOTH_SERVICE',
      '2F_NORMAL', '2F_SERVICE'].entries()) {
      json.scenes[first + offset].name =
        `${prefix}${mode}_WORK_TEST_HOST_HOLD__scene${first + offset}`;
    }
    assert.equal(resolveC80R2ChainFloorScenes(json), null,
      `${prefix} must not present scene350-352 as new modes`);
    delete json.asset.extras.viewerFloorScenes;
    assert.equal(resolveC80R2ChainFloorScenes(json), null);
    json.asset.extras.viewerFloorScenes = { '1F': 350, '2F': 351, BOTH: 352 };
    json.scenes[first].name = `HISTORICAL_${first}`;
    assert.equal(resolveC80R2ChainFloorScenes(json), null,
      'partial scene rename must still refuse historical fallback');
    json.asset.extras.current = true;
    assert.equal(resolveC80R2ChainFloorScenes(json), null);
    json.asset.extras.current = false;
    for (let i = first + 1; i < first + 4; i++) {
      json.scenes[i].name = `HISTORICAL_${i}`;
    }
    json.asset.extras.viewerFloorScenes = { '1F': 68, '2F': 104, BOTH: 69 };
    const legacy = resolveC80R2ChainFloorScenes(json);
    assert.deepEqual([legacy['1F'], legacy['2F'], legacy.BOTH], [68, 104, 69],
      'scene count alone must never disable a separate legacy contract');
  }
});


test('R56 scene985-988 fail closed on inherited historical floor map, preserving legacy', () => {
  // Native R56 2ef12195: 989 scenes, visual-only C/B/A storage tops.
  // The R56 SHA-pinned receiver, not historical 350/351/352, owns selection.
  const json = chainJson({ viewerFloorScenes: { '1F': 350, '2F': 351, BOTH: 352 } });
  for (let i = json.scenes.length; i < 989; i++) {
    json.scenes.push({ name: `HISTORICAL_${i}`, nodes: [i] });
  }
  for (const [index, mode] of [[985, 'BOTH_NORMAL'], [986, 'BOTH_SERVICE'],
    [987, '2F_NORMAL'], [988, '2F_SERVICE']]) {
    json.scenes[index].name =
      `Ylisrinne_R56_ABC_STORAGE_TOP_VISUAL_${mode}_WORK_TEST_HOST_HOLD__scene${index}`;
  }
  assert.equal(resolveC80R2ChainFloorScenes(json), null,
    'R56 cannot present historical scene350-352 as a current floor selector');
  delete json.asset.extras.viewerFloorScenes;
  assert.equal(resolveC80R2ChainFloorScenes(json), null,
    'missing extras must not fall through to historical scene names');
  json.asset.extras.viewerFloorScenes = { '1F': 350, '2F': 351, BOTH: 352 };
  json.scenes[985].name = 'HISTORICAL_985';
  assert.equal(resolveC80R2ChainFloorScenes(json), null,
    'one remaining recognized R56 scene must still block stale selection');
  json.asset.extras.current = true;
  assert.equal(resolveC80R2ChainFloorScenes(json), null);
  json.asset.extras.current = false;
  for (const i of [986, 987, 988]) json.scenes[i].name = `HISTORICAL_${i}`;
  json.asset.extras.viewerFloorScenes = { '1F': 68, '2F': 104, BOTH: 69 };
  const legacy = resolveC80R2ChainFloorScenes(json);
  assert.deepEqual([legacy['1F'], legacy['2F'], legacy.BOTH], [68, 104, 69],
    'scene count alone must not disable unrelated legacy floor contracts');
});

test('R57 and later R56+ append-only models reject stale C80R2 floor map', () => {
  // R57 original has 993 scenes, with R56 original modes still at 985-988.
  // R58's 997-scene form is a successor shape, not an as-built approval.
  for (const count of [993, 997]) {
    const json = chainJson({ viewerFloorScenes: { '1F': 350, '2F': 351, BOTH: 352 } });
    for (let i = json.scenes.length; i < count; i++) {
      json.scenes.push({ name: `HISTORICAL_${i}`, nodes: [i] });
    }
    for (const [index, mode] of [[985, 'BOTH_NORMAL'], [986, 'BOTH_SERVICE'],
      [987, '2F_NORMAL'], [988, '2F_SERVICE']]) {
      json.scenes[index].name =
        `Ylisrinne_R56_ABC_STORAGE_TOP_VISUAL_${mode}_WORK_TEST_HOST_HOLD__scene${index}`;
    }
    for (const [index, mode] of [[989, 'BOTH_NORMAL'], [990, 'BOTH_SERVICE'],
      [991, '2F_NORMAL'], [992, '2F_SERVICE']]) {
      json.scenes[index].name =
        `Ylisrinne_R57_LUMIESTEET_${mode}_WORK_TEST_HOST_HOLD__scene${index}`;
    }
    assert.equal(resolveC80R2ChainFloorScenes(json), null,
      `R56+ ${count}-scene model must reject old 350/351/352 selectors`);
    delete json.asset.extras.viewerFloorScenes;
    assert.equal(resolveC80R2ChainFloorScenes(json), null,
      'inherited C80R2 scene names must not become a substitute');
    json.asset.extras.viewerFloorScenes = { '1F': 350, '2F': 351, BOTH: 352 };
    json.scenes[985].name = 'HISTORICAL_985';
    assert.equal(resolveC80R2ChainFloorScenes(json), null,
      'a single remaining R56 original mode must fail closed');
    for (const index of [986, 987, 988]) json.scenes[index].name = `HISTORICAL_${index}`;
    json.asset.extras.viewerFloorScenes = { '1F': 68, '2F': 104, BOTH: 69 };
    const legacy = resolveC80R2ChainFloorScenes(json);
    assert.deepEqual([legacy['1F'], legacy['2F'], legacy.BOTH], [68, 104, 69],
      'scene count alone must not reject an unrelated legacy C80R2 contract');
  }
});
