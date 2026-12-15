// HIGH-G Q3: exclude fan/cylinder tessellation, but not surrounding architectural mesh.
export const VIEWER_EDGE_CREASE_DEGREES = 30;
const curvedDetailEdgeTokens = /(?:^|[_\s./-])(?:SPOTS?|DOWNLIGHTS?|LUMINAIRES?|LAMP|LED|PIPES?|DOWNPIPE|DOWNSPOUT|RAINPIPE)(?=$|[_\s./-])/;

const edgeSemanticTokens = [
  'ANNOTATION',
  'ANCHOR',
  'BARB',
  'BOUNDARY',
  'CONTOUR',
  'GRID',
  'LABEL',
  'MARKER',
  'PROFILE',
  'ROUTE',
  'UTILITY',
];

const nonArchitectureEdgeTokens = [
  'ANCHOR',
  'BARB',
  'CONTOUR',
  'GROUND_REVIEW',
  'LABEL',
  'MARKER',
  'POINT',
  'ROUTE',
  'TERRAIN',
  'UTILITY',
  // Owner 7.12.2026: the SCALGO site surface (R67 DEM COW, two primitives -> child meshes carry only the mesh name)
  // drew its triangle edges as a square grid over the contours. Its meshes are terrain, not architecture.
  'SITE_ORIGINAL_DEM',
  'UNDERDECK_SOIL',
];

export const isSemanticViewerLine = (object: any) => {
  const data = object?.userData ?? {};
  const presentationLayer = String(data.presentationLayer ?? '').toUpperCase();
  if (presentationLayer) return true;
  if (data.presentationSubgroup) return true;
  if (data.markerType) return true;

  const cartographyClass = String(data.cartographyClass ?? '').trim().toUpperCase();
  const intervalM = Number(data.intervalM);
  if (
    ['MAJOR', 'HALF', 'MINOR'].includes(cartographyClass) &&
    Number.isFinite(intervalM) &&
    intervalM > 0
  ) {
    return true;
  }

  const semantic = [
    object?.name,
    data.representationKind,
    data.geometryType,
    data.reviewScope,
    data.sourceContract,
    data.markerType,
  ]
    .map((value) => String(value ?? '').toUpperCase())
    .join(' ');

  return edgeSemanticTokens.some((token) => semantic.includes(token));
};

export const isTreeVisible = (object: any, modelRoot: any) => {
  let current = object;
  while (current) {
    if (current.visible === false) return false;
    if (current === modelRoot) break;
    current = current.parent;
  }
  return true;
};

export const hasVisibleEdgeMaterial = (object: any) => {
  const materials = Array.isArray(object?.material) ? object.material : [object?.material];
  return materials.some((material: any) => material && (material.opacity ?? 1) > 0.01);
};

export type EdgeMeshCandidateOptions = {
  modelRoot: any;
  routePresentationLayers: ReadonlySet<string>;
  isRoofLayerMember: (object: any) => boolean;
  isArchBaseMaterial: (material: any) => boolean;
};

export const isEdgeMeshCandidate = (
  object: any,
  {
    modelRoot,
    routePresentationLayers,
    isRoofLayerMember,
    isArchBaseMaterial,
  }: EdgeMeshCandidateOptions,
) => {
  if (
    !object?.isMesh ||
    !object.geometry ||
    !isTreeVisible(object, modelRoot) ||
    !hasVisibleEdgeMaterial(object)
  ) {
    return false;
  }

  const data = object.userData ?? {};
  if (data.viewerSuppressEdgeOverlay === true) return false;

  const presentationLayer = String(data.presentationLayer ?? '').toUpperCase();
  if (routePresentationLayers.has(presentationLayer)) return false;
  if (data.presentationSubgroup === 'WATER' || data.presentationSubgroup === 'WASTEWATER') {
    return false;
  }

  const semantic = [
    object.name,
    data.representationKind,
    data.geometryType,
    data.reviewScope,
    data.presentationLayer,
  ]
    .map((value) => String(value ?? '').toUpperCase())
    .join(' ');

  if (nonArchitectureEdgeTokens.some((token) => semantic.includes(token))) return false;

  // Surface color remains visible. Only the derived outline of small faceted
  // light fixtures and round service pipes is omitted. Do not blanket-hide
  // a skylight, ceiling, wall, roof or other architectural host.
  if (curvedDetailEdgeTokens.test(semantic)) return false;

  if (
    data.presentationOnly === true &&
    !isRoofLayerMember(object) &&
    !isArchBaseMaterial(Array.isArray(object.material) ? object.material[0] : object.material)
  ) {
    return false;
  }

  return true;
};
