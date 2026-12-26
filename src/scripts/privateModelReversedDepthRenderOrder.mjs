// three r185 reverses its complete, already sorted render lists when the camera
// uses a reversed depth buffer (#2189). That is right for the depth key, but it
// also inverts groupOrder and renderOrder, so overlays that must be on top
// (measurement lines, drainage targets) end up below translucent surfaces.
//
// Only overlays with an order of at least 1000 are corrected. The normal model
// view, including edge lines and glass, was reviewed with the inverted order
// and becomes worse without it: dense edges then hide glass and services.
export const TOP_OVERLAY_ORDER = 1000;

const isTop = (item) =>
  item.groupOrder >= TOP_OVERLAY_ORDER || item.renderOrder >= TOP_OVERLAY_ORDER;

const compareOrder = (a, b, reversed) => {
  const order = a.groupOrder - b.groupOrder || a.renderOrder - b.renderOrder;
  if (!reversed) return order;
  const top = Number(isTop(b)) - Number(isTop(a));
  return top || (isTop(a) ? -order : order);
};

export const compareOpaque = (a, b, reversed) =>
  compareOrder(a, b, reversed) || a.material.id - b.material.id ||
  a.materialVariant - b.materialVariant || a.z - b.z || a.id - b.id;

export const compareTransparent = (a, b, reversed) =>
  compareOrder(a, b, reversed) || b.z - a.z || a.id - b.id;

export function installReversedDepthRenderOrder(renderer, scene) {
  let reversed = false;
  const previous = scene.onBeforeRender;
  // three calls this immediately before it sorts the lists for this camera.
  scene.onBeforeRender = function onBeforeRender(activeRenderer, activeScene, camera, ...rest) {
    reversed = camera.reversedDepth === true;
    previous?.call(this, activeRenderer, activeScene, camera, ...rest);
  };
  renderer.setOpaqueSort((a, b) => compareOpaque(a, b, reversed));
  renderer.setTransparentSort((a, b) => compareTransparent(a, b, reversed));
}
