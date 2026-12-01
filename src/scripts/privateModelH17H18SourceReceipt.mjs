import { C80_R58_H17_H18_SOURCE, C80_R58_H17_H18_VIEWS, isC80R32HSceneSource } from './privateModelC80R31ReviewRuntime.mjs';

// Exact leaf, parent, mesh and name for the two COW branches of this GLB.
// The private source IDs come from the authenticated GLB, never from this public table.
const leaves = new Map([
  [15189, [15192, 5606, 'H18_R58_A_1F_N_GLAZING_DARK_VISUAL_ONLY_COW']],
  [15190, [15192, 5607, 'H18_R58_A_1F_S_GLAZING_DARK_VISUAL_ONLY_COW']],
  [15191, [15192, 5608, 'H18_R58_A_1F_S_FRAME_GLASS_DARK_VISUAL_ONLY_COW']],
  [15193, [15196, 5606, 'H18_R58_B_1F_N_GLAZING_DARK_VISUAL_ONLY_COW']],
  [15194, [15196, 5607, 'H18_R58_B_1F_S_GLAZING_DARK_VISUAL_ONLY_COW']],
  [15195, [15196, 5608, 'H18_R58_B_1F_S_FRAME_GLASS_DARK_VISUAL_ONLY_COW']],
  [15197, [15200, 5606, 'H18_R58_C_1F_N_GLAZING_DARK_VISUAL_ONLY_COW']],
  [15198, [15200, 5607, 'H18_R58_C_1F_S_GLAZING_DARK_VISUAL_ONLY_COW']],
  [15199, [15200, 5608, 'H18_R58_C_1F_S_FRAME_GLASS_DARK_VISUAL_ONLY_COW']],
  [15201, [15202, 5609, 'H17_C_2F_FACADE_UNDERSIDE_LIP_COW']],
  [15203, [15204, 5609, 'H17_B_2F_FACADE_UNDERSIDE_LIP_COW']],
  [15205, [15206, 5609, 'H17_A_2F_FACADE_UNDERSIDE_LIP_COW']],
]);

const FILE = 'https://drive.google.com/file/d/';
const DOC = 'https://docs.google.com/document/d/';
const glazingSources = new Map([
  ['1974_1F_plan_HIST_PLAN_not_2026_material', [FILE, '1974 pohjapiirros']],
  ['D_north_photo_2024_not_ABC_2026', [FILE, 'D:n pohjoisjulkisivun kuva 2024']],
  ['D_south_photo_2026_not_ABC_material', [FILE, 'D:n eteläjulkisivun kuva 2026']],
]);
const undersideSources = new Map([
  ['High_R47_H17_coplanar_GLB_world_intersection', [DOC, 'H17:n geometriatarkistus']],
  ['R57_original_zip', [FILE, 'R57-mallipaketti']],
  ['H17_original_zip', [FILE, 'H17-työpaketti']],
  ['R58_original_zip', [FILE, 'R58-mallipaketti']],
]);

export const isH17H18SourceLeaf = (sha, node) =>
  sha === C80_R58_H17_H18_SOURCE.glbSha256 && leaves.has(node);

// The loader authenticates the complete GLB before supplying sha.
export function resolveH17H18SourceLeaf(json, sha, sceneIndex, nodeIndex, path) {
  if (!isH17H18SourceLeaf(sha, nodeIndex)) return null;
  const [parent, mesh, name] = leaves.get(nodeIndex);
  const view = Object.values(C80_R58_H17_H18_VIEWS).find(v => v.sceneIndex === sceneIndex && v.floor === 'BOTH');
  if (!view || !isC80R32HSceneSource(json, sha, sceneIndex, view.role, 'BOTH') ||
      path?.length !== 2 || path[0] !== parent || path[1] !== nodeIndex ||
      !json.scenes[sceneIndex].nodes.includes(parent) ||
      json.nodes[parent]?.children?.filter(i => i === nodeIndex).length !== 1) return null;
  const node = json.nodes[nodeIndex];
  const records = node?.extras?.sourceLinks;
  const roles = mesh === 5609 ? undersideSources : glazingSources;
  if (node?.name !== name || node.mesh !== mesh ||
      !Array.isArray(records) || records.length !== roles.size) return null;
  const seen = new Set();
  const sources = [];
  for (const record of records) {
    const role = record?.role;
    const type = roles.get(role);
    const id = record?.docId;
    if (!type || seen.has(role) || typeof id !== 'string' || !/^[A-Za-z0-9_-]{20,100}$/.test(id)) return null;
    seen.add(role);
    const [prefix, title] = type;
    sources.push({ title, url: `${prefix}${id}${prefix === DOC ? '/edit' : '/view'}`,
      role: title, supports: [],
      limits: [mesh === 5609 ? 'Työmallin geometriatarkistus.' : 'Lasin sävy on A/B/C:n työoletus.'] });
  }
  return { name, records, sources };
}
