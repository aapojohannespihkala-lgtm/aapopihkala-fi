/*
 * Ylisrinne private viewer: preset/view transition QA (CLAUDE-C2-TARKISTUSAJO-20261130).
 * Paste into the browser console (or a browser-automation JS call) on /private-model/ after the
 * model has loaded. Read-only: it only clicks the desk buttons and reads the on-request probe
 * (`ylis-qa-visibility` -> canvas.dataset.qaVisibility, PR #2403). Runs asynchronously;
 * keep the tab visible for reliable camera checks (hidden tabs throttle animation frames).
 * Poll `window.__ylisTransitionQa` until `done` is true, then read `report`.
 *
 * Rules checked (owner decisions):
 *  P  path independence: a preset (with Talotekniikka off/on) draws the same objects whatever preset came before.
 *  C  camera: changing a preset or Talotekniikka never moves the camera (owner: "tärkeä linjaus").
 *  A  angles: angle buttons (iso, top, elevations, orbit) move the camera only; what is drawn stays the same.
 *  E  edges: edge modes change only the derived edge overlay, never the model objects drawn.
 */
(() => {
  const PRESETS = ['whole-building', 'd-roof', 'd-apartment', 'd-2f', 'd-1f'];
  const ANGLES = ['iso', 'top', 'elev-pos-y', 'elev-neg-y', 'elev-pos-x', 'elev-neg-x', 'orbit'];
  const EDGES = ['object', 'unified', 'none', 'visible'];
  const EDGE_GROUP = 'P146A_VIEWER_DERIVED_EDGES';
  // MessageChannel ticks are not throttled in a hidden/background tab (setTimeout chains are).
  const wait = (ms) => new Promise((resolve) => {
    const end = performance.now() + ms;
    const channel = new MessageChannel();
    channel.port1.onmessage = () => (performance.now() >= end ? (channel.port1.close(), resolve()) : setTimeout0());
    const setTimeout0 = () => channel.port2.postMessage(0);
    setTimeout0();
  });
  const canvas = document.querySelector('canvas');
  const click = (kind, id) => {
    const b = document.querySelector(`[data-desk-kind="${kind}"][data-desk-id="${id}"]`);
    if (!b) throw new Error(`missing ${kind}:${id}`);
    b.click();
  };
  const probe = () => {
    canvas.dispatchEvent(new CustomEvent('ylis-qa-visibility', { detail: { names: true } }));
    const s = JSON.parse(canvas.dataset.qaVisibility);
    delete s.groups[EDGE_GROUP];
    // Derived edge overlays are unnamed line objects; compare named scene objects only.
    const model = s.names.filter((n) => n !== '' && n !== '~' && !n.startsWith(EDGE_GROUP));
    return { meshes: model.length, faint: s.faint, systems: s.systems, groups: s.groups, key: model.join('\n') };
  };
  const camera = () => {
    const t = document.querySelector('.viewer-info')?.innerText ?? '';
    const cam = /CAM\s*\n([^\n]+)/.exec(t)?.[1] ?? '';
    const target = /TARGET\s*\n([^\n]+)/.exec(t)?.[1] ?? '';
    if (!cam || !target) throw new Error('camera readout unavailable (CAM/TARGET)');
    return `${cam} | ${target}`;
  };
  // OrbitControls uses damping. Elapsed wall-clock wait does not prove the camera
  // has settled, especially when rAF frames are throttled. Require four equal
  // consecutive readouts spaced 250 ms apart, with a bounded 8 s timeout.
  const settledCamera = async () => {
    const deadline = performance.now() + 8000;
    let previous = null;
    let unchanged = 0;
    while (performance.now() < deadline) {
      if (document.hidden) throw new Error('camera QA requires a visible tab (rAF throttled when hidden)');
      const current = camera();
      unchanged = current === previous ? unchanged + 1 : 1;
      if (unchanged >= 4) return current;
      previous = current;
      await wait(250);
    }
    throw new Error('camera readout did not settle within 8 seconds');
  };
  const technical = async (on) => {
    const readState = () => {
      const actual = canvas.dataset.technicalReview;
      // Do not mistake a missing/malformed viewer state for Talotekniikka=off.
      if (actual !== 'on' && actual !== 'off') throw new Error(`Talotekniikka state unavailable: ${String(actual)}`);
      return actual === 'on';
    };
    if (readState() !== on) { click('preset', 'technical'); await wait(3500); }
    // A click can be ignored (e.g. during an unfinished model transition).
    // If that happens, the T/- matrix would otherwise silently test off twice.
    if (readState() !== on) throw new Error(`Talotekniikka toggle failed to reach ${on ? 'on' : 'off'}`);
  };
  const diff = (a, b) => {
    const A = new Set(a.key.split('\n')), B = new Set(b.key.split('\n'));
    return { missing: [...A].filter((x) => !B.has(x)).slice(0, 12), extra: [...B].filter((x) => !A.has(x)).slice(0, 12) };
  };
  if (window.__ylisTransitionQa && !window.__ylisTransitionQa.done) return 'already running';
  const state = (window.__ylisTransitionQa = { done: false, started: new Date().toISOString(), steps: 0, failures: [], report: null });
  (async () => {
    const base = {};
    try {
      click('angle', 'orbit'); await wait(1500);
      click('edge', 'visible'); await wait(1500);
      for (const t of [false, true]) {
        for (const p of PRESETS) {
          for (const q of PRESETS) {
            await technical(t); click('preset', q); await wait(3000);
            const cam0 = await settledCamera();
            click('preset', p); await wait(3500);
            const camAfter = await settledCamera();
            const s = probe(); state.steps += 1;
            const k = `${p}|${t ? 'T' : '-'}`;
            if (camAfter !== cam0) state.failures.push({ rule: 'C', from: q, to: k, before: cam0, after: camAfter });
            if (!base[k]) base[k] = s;
            else if (base[k].key !== s.key) state.failures.push({ rule: 'P', from: q, to: k, ...diff(base[k], s) });
          }
          const k = `${p}|${t ? 'T' : '-'}`;
          let camBeforeToggle = await settledCamera();
          for (const target of [!t, t]) {
            await technical(target);
            const camAfterToggle = await settledCamera();
            if (camAfterToggle !== camBeforeToggle) {
              state.failures.push({
                rule: 'C', to: k, toggle: 'Talotekniikka', technicalState: target ? 'on' : 'off',
                before: camBeforeToggle, after: camAfterToggle,
              });
            }
            camBeforeToggle = camAfterToggle;
          }
          if (probe().key !== base[k].key) state.failures.push({ rule: 'P', to: k, toggle: 'Talotekniikka', ...diff(base[k], probe()) });
          for (const a of ANGLES) {
            click('angle', a); await wait(2500); state.steps += 1;
            const s = probe();
            if (s.key !== base[k].key) state.failures.push({ rule: 'A', at: k, angle: a, ...diff(base[k], s) });
          }
          for (const e of EDGES) {
            click('edge', e); await wait(3000); state.steps += 1;
            const s = probe();
            if (s.key !== base[k].key) state.failures.push({ rule: 'E', at: k, edge: e, ...diff(base[k], s) });
          }
        }
      }
      state.report = {
        sha: canvas.dataset.mainViewSourceSha256, scene: canvas.dataset.mainViewSourceSceneIndex,
        steps: state.steps, failures: state.failures.length, cameraSampling: '4 stable readouts / 250 ms / 8 s deadline / visible tab',
        states: Object.fromEntries(Object.entries(base).map(([k, s]) => [k, { meshes: s.meshes, faint: s.faint, systems: s.systems, groups: s.groups }])),
      };
    } catch (error) {
      state.failures.push({ rule: 'ERROR', message: String(error) });
    } finally {
      // A failed/aborted run must still publish a machine-readable final report.
      // Without this, callers polling `report` cannot distinguish a failed run
      // from an unfinished run even when `done` is true.
      if (!state.report) {
        state.report = {
          sha: canvas?.dataset?.mainViewSourceSha256 ?? null,
          scene: canvas?.dataset?.mainViewSourceSceneIndex ?? null,
          steps: state.steps,
          failures: state.failures.length,
          cameraSampling: '4 stable readouts / 250 ms / 8 s deadline / visible tab',
          aborted: true,
          errors: state.failures.filter((f) => f.rule === 'ERROR').map((f) => f.message),
          states: Object.fromEntries(Object.entries(base).map(([k, s]) => [k, { meshes: s.meshes, faint: s.faint, systems: s.systems, groups: s.groups }])),
        };
      }
      state.done = true;
    }
  })();
  return 'started';
})();
