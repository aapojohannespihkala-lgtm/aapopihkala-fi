// Optional, source-locked 2D room-name layer. No names or coordinates are embedded here.
const EXACT_SHA = /^[a-f0-9]{64}$/;
const LABEL_ID = /^[a-zA-Z0-9_-]{1,48}$/;
const VALID_STAGES = new Set(['SOURCE_ONLY', 'WORK_TEST']);
const validString = (value, max) => typeof value === 'string' &&
  value.trim().length > 0 && value.length <= max && !/[\u0000-\u001f\u007f]/.test(value);

/** Only accepts labels for the exact loaded GLB and numeric glTF scene index. */
export function parseRoomLabelLayer(raw, { sha256, sceneIndex } = {}) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw) ||
    raw.schema !== 'ylis-room-labels-v1' ||
    !EXACT_SHA.test(sha256 ?? '') || raw.modelSha256 !== sha256 ||
    !Number.isInteger(sceneIndex) || sceneIndex < 0 ||
    raw.sceneIndex !== sceneIndex || raw.coordinateSystem !== 'GLB_Y_UP_WORLD' ||
    !Array.isArray(raw.labels) || raw.labels.length < 1 || raw.labels.length > 40) return null;
  const ids = new Set();
  const labels = [];
  for (const label of raw.labels) {
    if (!label || typeof label !== 'object' || Array.isArray(label) ||
      !LABEL_ID.test(label.id ?? '') || ids.has(label.id) ||
      !validString(label.title, 64) || !validString(label.sourceRef, 256) ||
      !VALID_STAGES.has(label.stage) ||
      !Array.isArray(label.worldPoint) || label.worldPoint.length !== 3 ||
      !label.worldPoint.every(value => typeof value === 'number' &&
        Number.isFinite(value) && Math.abs(value) <= 10000)) return null;
    ids.add(label.id);
    labels.push({
      id: label.id, title: label.title.trim(), sourceRef: label.sourceRef,
      stage: label.stage, worldPoint: [...label.worldPoint],
    });
  }
  return Object.freeze({ sceneIndex, sha256, labels });
}

/** Overlay is inert and hidden until exact model-scene metadata has passed validation. */
export function createRoomLabelOverlay({ THREE, canvas, overlay, toggle, note, getContext }) {
  if (!canvas || !overlay || !toggle || !note || typeof getContext !== 'function') {
    throw Error('ROOM_LABEL_UI_ELEMENTS_MISSING');
  }
  let source = null;
  let sourceKey = null;
  const labels = [];
  const viewPoint = new THREE.Vector3();
  const viewDirection = new THREE.Vector3();
  const fromCamera = new THREE.Vector3();
  const clear = () => {
    labels.length = 0;
    overlay.replaceChildren();
    source = null;
    toggle.checked = false;
    toggle.disabled = true;
    overlay.hidden = true;
    overlay.setAttribute('aria-hidden', 'true');
    note.textContent = 'Huoneankkurit eivät ole saatavilla tälle mallille ja kohtaukselle.';
  };
  clear();
  const sync = () => {
    const { gltf, sha256, sceneIndex } = getContext() ?? {};
    const key = `${sha256 ?? ''}|${sceneIndex ?? ''}`;
    const model = gltf?.parser?.json;
    // Model identity prevents stale labels from appearing after a GLB switch.
    if (sourceKey?.key === key && sourceKey?.gltf === gltf) return;
    sourceKey = { key, gltf };
    clear();
    const raw = Number.isInteger(sceneIndex) ? model?.scenes?.[sceneIndex]?.extras?.viewerRoomLabels : null;
    source = parseRoomLabelLayer(raw, { sha256, sceneIndex });
    if (!source) return;
    for (const item of source.labels) {
      const element = document.createElement('span');
      element.className = 'room-label-item';
      element.textContent = item.title;
      element.dataset.stage = item.stage;
      element.hidden = true;
      overlay.appendChild(element);
      labels.push({ item, element });
    }
    toggle.disabled = false;
    note.textContent = `${labels.length} lähteistettyä huonenimeä (WORK_TEST/SOURCE_ONLY, ei toteumaväite).`;
  };
  toggle.addEventListener('change', () => {
    overlay.hidden = !source || !toggle.checked;
    overlay.setAttribute('aria-hidden', overlay.hidden ? 'true' : 'false');
  });
  return {
    update(camera) {
      sync();
      if (!source || !toggle.checked || !camera) return;
      if (canvas.clientWidth < 1 || canvas.clientHeight < 1) return;
      overlay.hidden = false;
      overlay.setAttribute('aria-hidden', 'false');
      camera.updateMatrixWorld(true);
      camera.getWorldDirection(viewDirection);
      const placed = [];
      const width = canvas.clientWidth, height = canvas.clientHeight;
      for (const { item, element } of labels) {
        viewPoint.set(...item.worldPoint);
        fromCamera.copy(viewPoint).sub(camera.position);
        if (fromCamera.dot(viewDirection) <= 0) { element.hidden = true; continue; }
        viewPoint.project(camera);
        const x = (viewPoint.x + 1) * width / 2;
        const y = (1 - viewPoint.y) * height / 2;
        if (Math.abs(viewPoint.x) > .98 || Math.abs(viewPoint.y) > .98 ||
          viewPoint.z < -1 || viewPoint.z > 1 || !Number.isFinite(x + y)) {
          element.hidden = true; continue;
        }
        // Keep text legible when projected room centres nearly coincide.
        if (placed.some(([px, py]) => Math.abs(x - px) < 85 && Math.abs(y - py) < 27)) {
          element.hidden = true; continue;
        }
        placed.push([x, y]);
        element.hidden = false;
        element.style.left = `${x}px`;
        element.style.top = `${y}px`;
      }
    },
    reset() {
      // Invalidate the cached GLB/scene identity as well as the visible nodes.
      // Otherwise update() skips re-binding labels when the same model returns.
      sourceKey = null;
      clear();
    },
  };
}
