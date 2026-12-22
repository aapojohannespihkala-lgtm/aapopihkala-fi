// Miele oven display clock (owner request 22.12.2026): the modelled "15:29" digits are
// covered at runtime by a small canvas plane that shows the viewer's local time, with a
// blinking colon. Presentation only: no GLB, SHA, scene or source-card change.
// THREE is passed in so the pure helpers stay testable without a WebGL runtime.

export const OVEN_CLOCK_DIGITS_NAME = /MIELE_DISPLAY_DIGITS/;
export const OVEN_CLOCK_PANEL_NAME = /MIELE_BLACK_CONTROL_PANEL_DISPLAY/;

/** Local time as display state; the colon is lit on even seconds. */
export function ovenClockState(date) {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  const colon = date.getSeconds() % 2 === 0;
  return { hh, mm, colon, key: `${hh}${colon ? ':' : ' '}${mm}` };
}

/**
 * Plane basis for a display whose thinnest bbox axis is its normal.
 * front points away from the control panel centre; right = forward(view) x up.
 * Vectors are plain [x, y, z] arrays.
 */
export function ovenClockBasis(min, max, panelCentre, up) {
  const size = [0, 1, 2].map((i) => max[i] - min[i]);
  const centre = [0, 1, 2].map((i) => (max[i] + min[i]) / 2);
  const thin = size.indexOf(Math.min(...size));
  const front = [0, 0, 0];
  front[thin] = centre[thin] >= panelCentre[thin] ? 1 : -1;
  const view = front.map((v) => -v);
  let right = [
    view[1] * up[2] - view[2] * up[1],
    view[2] * up[0] - view[0] * up[2],
    view[0] * up[1] - view[1] * up[0],
  ];
  const len = Math.hypot(...right) || 1;
  right = right.map((v) => v / len);
  const upAxis = [
    front[1] * right[2] - front[2] * right[1],
    front[2] * right[0] - front[0] * right[2],
    front[0] * right[1] - front[1] * right[0],
  ];
  const width = Math.abs(right[0] * size[0]) + Math.abs(right[1] * size[1]) + Math.abs(right[2] * size[2]);
  const height = Math.abs(upAxis[0] * size[0]) + Math.abs(upAxis[1] * size[1]) + Math.abs(upAxis[2] * size[2]);
  return { centre, front, right, up: upAxis, width, height, thickness: size[thin] };
}

function drawClock(ctx, canvas, state) {
  const { width: w, height: h } = canvas;
  ctx.fillStyle = '#0b0f14';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#a9d8ff';
  ctx.textBaseline = 'middle';
  ctx.font = `600 ${Math.round(h * 0.62)}px ui-monospace, Menlo, Consolas, monospace`;
  const cy = h * 0.5;
  ctx.textAlign = 'right';
  ctx.fillText(state.hh, w * 0.45, cy);
  ctx.textAlign = 'left';
  ctx.fillText(state.mm, w * 0.55, cy);
  if (state.colon) {
    const r = Math.max(2, h * 0.055);
    ctx.beginPath();
    ctx.arc(w * 0.5, cy - h * 0.13, r, 0, Math.PI * 2);
    ctx.arc(w * 0.5, cy + h * 0.13, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Runtime: call update(root, up) every frame after visibility passes; returns true when a redraw is needed. */
export function createOvenClock(THREE, { now = () => new Date() } = {}) {
  let root = null;
  let digits = [];
  let plane = null;
  let canvas = null;
  let ctx = null;
  let texture = null;
  let lastKey = '';

  const dispose = () => {
    if (plane) {
      plane.parent?.remove(plane);
      plane.geometry.dispose();
      plane.material.dispose();
    }
    texture?.dispose();
    for (const d of digits) d.visible = true;
    plane = null; texture = null; digits = []; lastKey = '';
  };

  const mount = (nextRoot, up) => {
    dispose();
    root = nextRoot;
    if (!root) return;
    let panel = null;
    root.traverse((obj) => {
      if (OVEN_CLOCK_DIGITS_NAME.test(obj.name) && (obj.isMesh || obj.children.length)) digits.push(obj);
      else if (!panel && OVEN_CLOCK_PANEL_NAME.test(obj.name)) panel = obj;
    });
    // Keep only top-most matches (a multi-primitive node is a Group of meshes).
    digits = digits.filter((d) => !digits.some((o) => o !== d && o.children.includes(d)));
    if (!digits.length || !panel) { digits = []; return; }
    root.updateMatrixWorld(true);
    const box = new THREE.Box3();
    for (const d of digits) box.expandByObject(d);
    const pbox = new THREE.Box3().setFromObject(panel);
    const pc = pbox.getCenter(new THREE.Vector3());
    const b = ovenClockBasis(box.min.toArray(), box.max.toArray(), pc.toArray(), [up.x, up.y, up.z]);
    const w = b.width * 1.18;
    const h = b.height * 1.25;
    canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = Math.max(32, Math.round(256 * h / Math.max(w, 1e-9)));
    ctx = canvas.getContext('2d');
    texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const material = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    plane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
    plane.name = 'RUNTIME_OVEN_CLOCK_PRESENTATION_ONLY';
    plane.userData.presentationOnly = true;
    const basis = new THREE.Matrix4().makeBasis(
      new THREE.Vector3(...b.right), new THREE.Vector3(...b.up), new THREE.Vector3(...b.front));
    const offset = b.thickness / 2 + h * 0.03;
    plane.quaternion.setFromRotationMatrix(basis);
    plane.position.set(...b.centre).addScaledVector(new THREE.Vector3(...b.front), offset);
    // Pose above is in world space; attach() keeps it while parenting the plane to the
    // digits' parent so floor scoping hides it together with the oven.
    plane.updateMatrixWorld(true);
    (digits[0].parent ?? root).attach(plane);
  };

  return {
    update(nextRoot, up) {
      if (nextRoot !== root) mount(nextRoot, up);
      if (!plane) return false;
      for (const d of digits) if (d.visible) d.visible = false;
      const state = ovenClockState(now());
      if (state.key === lastKey) return false;
      lastKey = state.key;
      drawClock(ctx, canvas, state);
      texture.needsUpdate = true;
      return true;
    },
    dispose,
  };
}
