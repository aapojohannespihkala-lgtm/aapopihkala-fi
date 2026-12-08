export type EdgeMode = 'none' | 'object' | 'unified' | 'visible';

/** TypeScript does not validate URL, storage or other runtime-provided values. */
export const isViewerEdgeMode = (value: unknown): value is EdgeMode =>
  value === 'none' || value === 'object' ||
  value === 'unified' || value === 'visible';

export type ViewerLayerState = {
  roofVisible: boolean;
  roofOpacity: number;
  locusVisible: boolean;
  edgeMode: EdgeMode;
};

export type ViewerLayerStateSource = 'manual' | `preset:${string}` | `reset:${string}`;

export const createViewerLayerStateForModelLoad = (
  options: { locusVisible?: boolean } = {},
): ViewerLayerState => ({
  roofVisible: true,
  roofOpacity: 1,
  // Runtime-provided model-load flags must not expose source-only Locus layers.
  locusVisible: options.locusVisible === true,
  edgeMode: 'visible',
});

/** Reject NaN before it can poison material opacity in either layer-state path. */
export const clampViewerLayerOpacity = (value: number) =>
  Number.isNaN(value) ? 1 : Math.max(0, Math.min(1, value));

export const mergeViewerLayerState = (
  current: ViewerLayerState,
  next: Partial<ViewerLayerState>,
): ViewerLayerState => ({
  roofVisible:
    typeof next.roofVisible === 'boolean' ? next.roofVisible : current.roofVisible,
  roofOpacity:
    typeof next.roofOpacity === 'number'
      ? clampViewerLayerOpacity(next.roofOpacity)
      : current.roofOpacity,
  locusVisible:
    typeof next.locusVisible === 'boolean' ? next.locusVisible : current.locusVisible,
  edgeMode: isViewerEdgeMode(next.edgeMode) ? next.edgeMode : current.edgeMode,
});

/**
 * Phones/tablets (touch-only primary pointer). Measured 8.12.2026 on PC: one unified
 * edge-overlay rebuild of the C80 R120 whole building takes ~3.8 s and ~1 GB of
 * transient JS heap (414 619 segments from ~3 100 meshes); Android Chrome lost the
 * tab and fell back to CURRENT. Automatic (preset/reset) edge overlays are therefore
 * off on touch-only devices; a manual edge-mode choice is still honoured.
 */
export const isTouchOnlyViewer = (
  matchMedia: ((query: string) => { matches: boolean }) | undefined,
): boolean => {
  try {
    return !!matchMedia && matchMedia('(pointer: coarse)').matches &&
      matchMedia('(hover: none)').matches;
  } catch {
    return false;
  }
};

export const automaticEdgeModeFor = (
  requested: Partial<ViewerLayerState>,
  source: ViewerLayerStateSource,
  touchOnly: boolean,
): Partial<ViewerLayerState> =>
  touchOnly && source !== 'manual' && isViewerEdgeMode(requested.edgeMode) && requested.edgeMode !== 'none'
    ? { ...requested, edgeMode: 'none' }
    : requested;
