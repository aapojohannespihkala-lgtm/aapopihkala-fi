/**
 * Optional PRIVATE source-card overlay for an already SHA-verified GLB.
 * The payload is supplied only by the authenticated source-cards endpoint.
 * Do not commit any owner, service, wiring or responsibility records here.
 * No GLB, sourceLinks, scene, node or publication state is mutated.
 */
export const PRIVATE_R188_METADATA_SCHEMA = 'ylisrinne-private-r188-metadata-v1';

const SHA256 = /^[a-f0-9]{64}$/;
const CLASSES = Object.freeze({
  HIST_PLAN_2015: 'plan',
  OWNER_CONFIRMED_2026: 'observation',
  WORK_TEST: 'assumption',
  CONFLICT_HOLD: 'unverified',
  UNKNOWN: 'unverified',
});
const isIndex = value => Number.isInteger(value) && value >= 0;
const isText = (value, limit = 512) =>
  typeof value === 'string' && value.length > 0 && value.length <= limit;
const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const noCard = (state, reason) => ({ state, reason, card: null });
const mismatch = () => noCard('mismatch', 'Metatiedon tarkka SHA-, scene-, node-, mesh- tai lähdesidonta ei täsmää.');
const validUrl = value => {
  if (!isText(value, 1024)) return false;
  try {
    const url = new URL(value);
    return !url.username && !url.password &&
      (url.origin === 'https://drive.google.com' || url.origin === 'https://docs.google.com');
  } catch { return false; }
};

const pathsToNode = (json, sceneIndex, target) => {
  const found = [];
  const walk = (nodeIndex, prefix) => {
    if (!isIndex(nodeIndex) || prefix.includes(nodeIndex) || prefix.length >= 128 || found.length > 1) return;
    const node = json.nodes?.[nodeIndex];
    if (!node) return;
    const path = [...prefix, nodeIndex];
    if (nodeIndex === target) { found.push(path); return; }
    for (const child of node.children ?? []) walk(child, path);
  };
  for (const root of json.scenes?.[sceneIndex]?.nodes ?? []) walk(root, []);
  return found;
};

/**
 * Return a card only when the exact authenticated GLB digest, its native
 * scene/node/mesh, BOTH parent paths and original sourceLinks agree.
 *
 * context.expectedSource must be the viewer's immutable R187 receipt,
 * never the values supplied by the untrusted metadata payload.
 */
export function resolvePrivateR188Metadata(payload, context) {
  if (payload == null) return noCard('unbound');
  const json = context?.json;
  const receipt = context?.expectedSource;
  const trustedScenes = context?.trustedScenes;
  if (!json || !receipt || !trustedScenes || !Array.isArray(json.nodes) ||
      !Array.isArray(json.scenes) || !Array.isArray(trustedScenes) ||
      context.sha256 !== receipt.glbSha256 || !SHA256.test(context.sha256 ?? '') ||
      context.sha256 !== payload?.model?.glbSha256 ||
      payload?.model?.glbBytes !== receipt.glbBytes ||
      payload?.model?.sceneCount !== receipt.sceneCount ||
      payload?.model?.nodeCount !== receipt.nodeCount ||
      json.nodes.length !== receipt.nodeCount ||
      json.scenes.length !== receipt.sceneCount ||
      payload.schema !== PRIVATE_R188_METADATA_SCHEMA ||
      !Array.isArray(payload.records) || payload.records.length > 128) return mismatch();

  const allowed = new Map(trustedScenes.map(scene => [scene.sceneIndex, scene.name]));
  const keys = new Set();
  for (const item of payload.records) {
    if (!item || !isIndex(item.sceneIndex) || !isIndex(item.nodeIndex) ||
        !allowed.has(item.sceneIndex) ||
        allowed.get(item.sceneIndex) !== item.sceneName ||
        json.scenes[item.sceneIndex]?.name !== item.sceneName ||
        !isText(item.nodeName, 256) ||
        json.nodes[item.nodeIndex]?.name !== item.nodeName ||
        !Array.isArray(item.nodePath) || item.nodePath.length < 1 ||
        item.nodePath.length > 128 || item.nodePath.at(-1) !== item.nodeIndex ||
        !item.nodePath.every(isIndex) ||
        (json.nodes[item.nodeIndex].mesh ?? null) !== item.meshIndex ||
        !isText(item.title, 160) ||
        !Array.isArray(item.facts) || item.facts.length < 1 || item.facts.length > 24 ||
        !Array.isArray(item.sources) || item.sources.length > 12 ||
        !Array.isArray(item.notes) || item.notes.length > 8 ||
        !item.notes.every(note => isText(note, 500))) return mismatch();

    const key = String(item.sceneIndex) + ':' + String(item.nodeIndex);
    if (keys.has(key)) return mismatch();
    keys.add(key);
    if (item.facts.some(fact =>
      !isText(fact?.label, 120) || !isText(fact?.value, 500) ||
      !Object.hasOwn(CLASSES, fact?.sourceClass))) return mismatch();
    if (item.sources.some(source =>
      !isText(source?.title, 140) || !validUrl(source?.url) ||
      !isText(source?.role, 90))) return mismatch();
  }

  if (!allowed.has(context.sceneIndex) ||
      context.sceneIndex < 0 || !isIndex(context.nodeIndex))
    return noCard('unbound');
  const record = payload.records.find(item =>
    item.sceneIndex === context.sceneIndex && item.nodeIndex === context.nodeIndex);
  if (!record) return noCard('unbound');
  const paths = pathsToNode(json, context.sceneIndex, context.nodeIndex);
  if (paths.length !== 1 || !equal(paths[0], record.nodePath) ||
      !equal(context.runtimePath, record.nodePath) ||
      context.selectedNodeName !== record.nodeName ||
      !equal(context.selectedSourceLinks ?? null,
        json.nodes[record.nodeIndex].extras?.sourceLinks ?? null)) return mismatch();

  return {
    state: 'matched', reason: undefined,
    card: {
      id: 'R188_PRIVATE_META:' + String(record.sceneIndex) + ':' + String(record.nodeIndex),
      title: record.title,
      status: 'WORK_TEST / SOURCE_HOLD - ei CURRENT/as-built',
      facts: record.facts.map(fact => ({
        label: fact.label, value: fact.value,
        kind: CLASSES[fact.sourceClass], evidence: fact.sourceClass,
      })),
      sources: record.sources.map(source => ({
        title: source.title, url: source.url, role: source.role, supports: [],
        limits: ['Lähteen viite ei yksin todista fyysistä asennusta tai vastuuta.'],
      })),
      conflicts: record.facts.filter(fact => fact.sourceClass === 'CONFLICT_HOLD')
        .map(fact => fact.label + ': ' + fact.value),
      notes: [...record.notes,
        'Valinnainen metatietokortti, ei 3D-geometriamuutos.',
        'Ei varmennettua CURRENT/as-built-, kaapelireitti-, huoltoväli- tai vastuutulkintaa.'],
    },
  };
}
