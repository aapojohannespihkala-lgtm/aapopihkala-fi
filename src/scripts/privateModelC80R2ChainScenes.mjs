// C80R2 main-model successor chain (64 -> 108+ scenes, 1.11.2026): every
// correction appends a new D1F/D2F/BOTH scene to the same immutable GLB, so a
// per-SHA viewer contract goes stale within hours. Resolve the three floor
// views from the GLB itself instead:
//   1. asset.extras.viewerFloorScenes = { "1F": n, "2F": n, "BOTH": n } wins;
//   2. otherwise the LAST scene whose name starts with C80R2_ and carries the
//      floor token (_BOTH_ before _D2F_/_2F_ before _D1F_/_1F_).
// Only a non-current, non-as-built WORK_TEST file qualifies. Anything
// ambiguous returns null and the viewer keeps its generic path.

const FLOORS = Object.freeze(['1F', '2F', 'BOTH']);
const hasToken = (name, token) => new RegExp('(^|_)' + token + '(_|$)').test(name);

export function floorOfC80R2SceneName(name) {
  const text = String(name ?? '');
  if (!text.startsWith('C80R2_')) return null;
  if (hasToken(text, 'BOTH')) return 'BOTH';
  if (hasToken(text, 'D2F') || hasToken(text, '2F')) return '2F';
  if (hasToken(text, 'D1F') || hasToken(text, '1F')) return '1F';
  return null;
}

export function resolveC80R2ChainFloorScenes(json) {
  const scenes = json?.scenes, extras = json?.asset?.extras;
  if (!Array.isArray(scenes) || scenes.length < 64 ||
      extras?.current !== false || extras?.asBuilt !== false) return null;
  const chain = scenes.filter((scene) => String(scene?.name ?? '').startsWith('C80R2_'));
  if (chain.length < 8) return null;
  // Exact R49 has 961 append-only scenes. Its four newest views (957-960)
  // are BOTH/2F modes, not a 1F/2F/BOTH triple. The inherited
  // viewerFloorScenes (350/351/352) belongs to historical C80R2 scenes.
  // Fail closed rather than falsely presenting those as R49; the separate
  // SHA-pinned R49 receiver owns the new scene and mode selection.
  // One recognized R49 mode is enough to reject stale historical floor selectors.
  // The other modes may be missing or renamed in a partially changed source.
  if (scenes.length === 961 &&
      [957, 958, 959, 960].some((index) =>
        String(scenes[index]?.name ?? '').startsWith('Ylisrinne_R49_ABC_NORTH_KP011_JAMB_COW_'))) {
    return null;
  }
  // R50 has 965 scenes; its newest BOTH/2F scenes are 961-964. The
  // inherited 350/351/352 floor references are historical. The SHA-pinned
  // R50 receiver owns selection, not this generic C80R2 fallback.
  // Match any of the four R50 names so a partial/renamed scene fails closed.
  if (scenes.length === 965 &&
      [961, 962, 963, 964].some((index) =>
        String(scenes[index]?.name ?? '').startsWith('Ylisrinne_R50_ABC_1F_SAUMAT_'))) {
    return null;
  }
  // R51 appends 965-968 to R50. The 350/351/352 floor metadata is still
  // historical C80R2 state, not an R51 1F/2F/BOTH selector. As with R50,
  // match any of the four R51 names to fail closed even on a partial rename.
  // Its SHA-pinned receiver must choose the mode explicitly.
  if (scenes.length === 969 &&
      [965, 966, 967, 968].some((index) =>
        String(scenes[index]?.name ?? '').startsWith('Ylisrinne_R51_ABC_2F_BALCONIES_'))) {
    return null;
  }
  // R52 adds door-frame views at native indices 969-972 to the R51 chain.
  // Its viewerFloorScenes (350/351/352) still points to historical C80R2;
  // only an exact R52 receiver may select the 973-scene model. Detect any
  // known R52 mode so a partly renamed successor cannot fall back to history.
  if (scenes.length === 973 &&
      [969, 970, 971, 972].some((index) =>
        String(scenes[index]?.name ?? '').startsWith('Ylisrinne_R52_ABC_2F_DOORFRAMES_'))) {
    return null;
  }
  // R53 appends six exterior door trims in four new modes at 973-976.
  // Its inherited viewerFloorScenes (350/351/352) still refers to old
  // C80R2 views. Let only the exact R53 SHA-pinned receiver select modes;
  // one identifiable R53 mode is enough to prevent historical fallback.
  if (scenes.length === 977 &&
      [973, 974, 975, 976].some((index) =>
        String(scenes[index]?.name ?? '').startsWith('Ylisrinne_R53_ABC_2F_DOOR_TRIMS_'))) {
    return null;
  }
  // R54 inherits C80R2 floor selectors 350/351/352, but appends four
  // northern waterboard BOTH/2F modes (977-980). Exact model provenance
  // is WORK_TEST, not a new 1F/2F/BOTH floor-selector contract.
  if (scenes.length === 981 &&
      [977, 978, 979, 980].some((index) =>
        String(scenes[index]?.name ?? '').startsWith('Ylisrinne_R54_ABC_NORTH_2F_WHITE_WATERBOARD_'))) {
    return null;
  }
  // Verified R55 orig GLB SHA597607e6 has 985 scenes and adds modes 981-984;
  // asset.extras.viewerFloorScenes STILL selects 350/351/352. Route the
  // whole-model modes through its SHA-pinned receiver instead of history.
  if (scenes.length === 985 &&
      [981, 982, 983, 984].some((index) =>
        String(scenes[index]?.name ?? '').startsWith('Ylisrinne_R55_ABC_NORTH_AND_SOUTH_WATERBOARDS_'))) {
    return null;
  }
  // R56 adds four storage-top modes at 985-988. Their nodes and names remain
  // in append-only R57 (993 scenes), R58 (997 scenes), and later successors.
  // Each inherits historical C80R2 viewerFloorScenes 350/351/352, which must
  // never masquerade as the latest model's BOTH/2F mode selection. The exact
  // SHA-pinned successor receiver owns those views. Guard the whole R56+
  // append-only chain, including partially renamed newer scenes.
  if (scenes.length >= 989 &&
      [985, 986, 987, 988].some((index) =>
        String(scenes[index]?.name ?? '').startsWith('Ylisrinne_R56_ABC_STORAGE_TOP_VISUAL_'))) {
    return null;
  }
  const picked = {};
  let source;
  if (extras.viewerFloorScenes !== undefined) {
    const declared = extras.viewerFloorScenes;
    if (!declared || typeof declared !== 'object') return null;
    for (const floor of FLOORS) picked[floor] = declared[floor];
    source = 'asset.extras.viewerFloorScenes';
  } else {
    scenes.forEach((scene, index) => {
      const floor = floorOfC80R2SceneName(scene?.name);
      if (floor) picked[floor] = index;
    });
    source = 'latest-C80R2-scene-name';
  }
  for (const floor of FLOORS) {
    const index = picked[floor];
    const scene = Number.isInteger(index) && index >= 0 ? scenes[index] : undefined;
    const sceneExtras = scene?.extras ?? {};
    if (!scene || !Array.isArray(scene.nodes) || scene.nodes.length === 0 ||
        sceneExtras.current === true || sceneExtras.CURRENT === true ||
        sceneExtras.asBuilt === true) return null;
  }
  if (new Set(FLOORS.map((floor) => picked[floor])).size !== FLOORS.length) return null;
  return Object.freeze({
    '1F': picked['1F'], '2F': picked['2F'], BOTH: picked.BOTH, source,
    names: Object.freeze(Object.fromEntries(FLOORS.map((floor) => [floor, String(scenes[picked[floor]].name ?? '')]))),
  });
}
