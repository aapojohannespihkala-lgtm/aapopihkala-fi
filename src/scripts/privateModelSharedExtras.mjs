// Lossless GLB size reduction (owner 26.12.2026): repeated node extras values
// are stored once in the root extras table and referenced from node extras as
// {"$ylisShared": index}. The viewer restores the exact original node extras
// before GLTFLoader builds any object, so every userData consumer, source card
// and review runtime sees the same JSON as an uncompacted GLB.
export const SHARED_EXTRAS_KEY = 'ylisSharedExtras';
export const SHARED_EXTRAS_REF = '$ylisShared';

const isRef = (value) => value !== null && typeof value === 'object' && !Array.isArray(value) &&
  Object.keys(value).length === 1 && Number.isInteger(value[SHARED_EXTRAS_REF]);

// Mutates json in place. Returns the number of restored values. A GLB without
// the table is left untouched; a malformed table fails closed.
export const resolveSharedExtras = (json) => {
  const shared = json?.extras?.[SHARED_EXTRAS_KEY];
  if (shared === undefined) return 0;
  if (!shared || shared.v !== 1 || !Array.isArray(shared.table)) throw new Error('YLIS_SHARED_EXTRAS_TABLE');
  const { table } = shared;
  let restored = 0;
  for (const node of Array.isArray(json.nodes) ? json.nodes : []) {
    const extras = node?.extras;
    if (!extras || typeof extras !== 'object') continue;
    for (const [key, value] of Object.entries(extras)) {
      if (!isRef(value)) continue;
      const index = value[SHARED_EXTRAS_REF];
      if (index < 0 || index >= table.length) throw new Error('YLIS_SHARED_EXTRAS_REF');
      // Each node gets its own copy: userData objects must never alias.
      extras[key] = structuredClone(table[index]);
      restored += 1;
    }
  }
  delete json.extras[SHARED_EXTRAS_KEY];
  if (Object.keys(json.extras).length === 0) delete json.extras;
  return restored;
};

export const sharedExtrasPlugin = (parser) => ({
  name: 'YLISRINNE_shared_extras',
  // GLTFLoaderPlugin.beforeRoot returns Promise<void> | null.
  beforeRoot() {
    resolveSharedExtras(parser.json);
    return null;
  },
});
