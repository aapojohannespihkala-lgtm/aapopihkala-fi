import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { mountMobileViewerTools } from '../../src/scripts/privateModelMobileViewerTools.mjs';
import {
  DESKTOP_PRESETS, DESKTOP_ANGLES, DESKTOP_EDGES, DESKTOP_START_CANDIDATE_ID,
  activeDesktopPreset, activeDesktopAngle, runDesktopStartupAttempt,
} from '../../src/scripts/privateModelDesktopToolbar.mjs';

test('desktop toolbar shows the agreed one-click presets and camera angles', () => {
  assert.deepEqual(DESKTOP_PRESETS.map(p => p.id),
    ['whole-building', 'd-roof', 'd-apartment', 'd-2f', 'd-1f', 'technical']);
  assert.deepEqual(DESKTOP_ANGLES.map(a => a.id),
    ['orbit', 'iso', 'top', 'elev-pos-y', 'elev-neg-y', 'elev-pos-x', 'elev-neg-x']);
  for (const item of [...DESKTOP_PRESETS, ...DESKTOP_ANGLES]) {
    assert.match(item.icon, /^<svg /);
    assert.ok(item.label.length > 2);
  }
  // Owner 22.11.2026 04.11: roof in the model -> R31 9e0bf34f (R22 scene 688 + whole-building roof group).
  assert.equal(DESKTOP_START_CANDIDATE_ID, 'c80-r190j-f98013f4-astrakorjaus25-sc19062-sc19065-work-test');
});

test('edge presentation is a one-click icon group with the four existing modes', () => {
  assert.deepEqual(DESKTOP_EDGES.map(e => e.id), ['visible', 'object', 'unified', 'none']);
  for (const item of DESKTOP_EDGES) assert.match(item.icon, /^<svg /);
});

test('building, camera and edge icons retain the approved geometry and mode mapping', () => {
  const preset = id => DESKTOP_PRESETS.find(item => item.id === id).icon;
  const edge = id => DESKTOP_EDGES.find(item => item.id === id).icon;
  for (const { icon } of DESKTOP_PRESETS) {
    assert.deepEqual([...icon.matchAll(/\bfill="([^"]+)"/g)].map(match => match[1]), ['none']);
    assert.deepEqual([...icon.matchAll(/\bstroke-width="([^"]+)"/g)].map(match => match[1]), ['1.55']);
    assert.match(icon, /<g fill="none" stroke="#F7F8F9"/);
    assert.ok([...icon.matchAll(/\bstroke="([^"]+)"/g)].slice(1).every(match => match[1] === '#8597A3'));
  }
  assert.match(preset('d-roof'), /<path d="M3\.6 9\.2 12 3\.65 20\.4 9\.2"\/>/);
  for (const id of ['d-apartment', 'd-1f', 'd-2f']) {
    assert.match(preset(id), /<path d="M3\.6 9\.2 12 3\.65 20\.4 9\.2" stroke="#8597A3"/);
  }
  assert.match(preset('d-1f'), /M4\.7 14\.35V9\.2H19\.3V14\.35" stroke="#8597A3"[\s\S]*<path d="M4\.7 14\.35H19\.3V19\.5H4\.7Z"\/>/);
  assert.match(preset('d-2f'), /M4\.7 14\.35V19\.5H19\.3V14\.35" stroke="#8597A3"[\s\S]*<path d="M4\.7 9\.2H19\.3V14\.35H4\.7Z"\/>/);
  assert.equal([...preset('technical').matchAll(/<circle /g)].length, 3);
  assert.notEqual(DESKTOP_ANGLES.find(a => a.id === 'iso').icon, DESKTOP_ANGLES.find(a => a.id === 'orbit').icon);
  for (const angle of DESKTOP_ANGLES.filter(a => a.id.startsWith('elev-'))) {
    assert.match(angle.icon, /<rect[^>]+stroke="#F7F8F9"/);
  }
  assert.equal([...edge('unified').matchAll(/ stroke="#F7F8F9"/g)].length, 1);
  assert.match(edge('object'), /M12 3\.7v8\.65/);
  assert.doesNotMatch(edge('object'), /stroke-dasharray/);
});

test('pressed preset separates whole D with and without the roof', () => {
  assert.equal(activeDesktopPreset({ standardViewPreset: 'd-apartment', roofVisible: false }), 'd-apartment');
  assert.equal(activeDesktopPreset({ standardViewPreset: 'd-apartment', roofVisible: true }), 'd-roof');
  assert.equal(activeDesktopPreset({ standardViewPreset: 'd-2f', roofVisible: true }), 'd-2f');
  assert.equal(activeDesktopPreset({ standardViewPreset: 'site', roofVisible: true }), null);
});

test('pressed camera angle follows the actual camera and its valid elevation direction', () => {
  assert.equal(activeDesktopAngle({ viewPreset: 'elevation', elevationDirection: 'neg-x' }), 'elev-neg-x');
  assert.equal(activeDesktopAngle({ viewPreset: 'elevation', elevationDirection: 'wrong' }), null);
  assert.equal(activeDesktopAngle({ viewPreset: 'isometric', elevationDirection: 'neg-x' }), 'iso');
  assert.equal(activeDesktopAngle({ viewPreset: 'orbit', elevationDirection: 'neg-x' }), 'orbit');
  assert.equal(activeDesktopAngle({ viewPreset: 'bottom' }), null);
});

test('plain startup uses the whole-building preset after the pinned source has loaded', async () => {
  const source = await readFile(new URL('../../src/pages/private-model/index.astro', import.meta.url), 'utf8');
  const start = source.slice(source.indexOf('let deskStartCatalogLoaded = false;'),
    source.indexOf("canvas.dataset.deskStartView ??= 'current-fallback';"));
  assert.match(start, /if \(!window\.location\.search &&\s+\(!window\.location\.hash \|\| window\.location\.hash\.startsWith\('#cam='\) \|\| interactionQARequested\(\)\)\)/);
  assert.match(start, /runDesktopStartupAttempt\(start.id, async \(\) => \{\s*if \(!await loadWorkTestCandidate\(start\)\) return false;/);
  assert.match(start, /deskEnterWholeBuilding\(\);\s*deskStartFrame\(\);\s*canvas\.dataset\.deskStartView = 'start-work-test-whole-building';/);
  assert.doesNotMatch(start, /deskEnterDFocus\(/);
});

test('interaction QA uses only the exact fragment, including in production, and revokes stale calls', async () => {
  const source = await readFile(new URL('../../src/pages/private-model/index.astro', import.meta.url), 'utf8');
  const qa = source.slice(source.indexOf('const interactionQARequested ='), source.indexOf('        syncQA();'));
  assert.match(qa, /const interactionQARequested = \(\) => window\.location\.hash === '#ylis-test=interactions-v1';\s+if \(window\.top === window\) \{/);
  assert.doesNotMatch(qa, /import\.meta\.env|location\.hostname/);
  assert.match(qa, /if \(interactionQARequested\(\)\) Object\.defineProperty\(window, '__ylisQA'/);
  assert.match(qa, /if \(!interactionQARequested\(\) \|\| !root .*layersLoadedSha !== layersExpectedSha/s);
  assert.ok(qa.includes('delete (window as any).__ylisQA'));
  assert.ok(qa.includes("window.addEventListener('hashchange', syncQA)"));
});

test('an interrupted startup skips the same candidate once, then permits a retry', async () => {
  const data = new Map();
  const getStorage = () => ({
    getItem: key => data.get(key),
    setItem: (key, value) => data.set(key, value),
    removeItem: key => data.delete(key),
  });
  let finish;
  const pending = runDesktopStartupAttempt('r34', () => new Promise(resolve => { finish = resolve; }), getStorage);
  const shouldNotLoad = () => assert.fail('Interrupted model was loaded again');
  assert.equal(await runDesktopStartupAttempt('r34', shouldNotLoad, getStorage), 'interrupted');
  finish(false);
  assert.equal(await pending, 'unavailable');
  assert.equal(await runDesktopStartupAttempt('r34', () => true, getStorage), 'loaded');
  await assert.rejects(runDesktopStartupAttempt('r34', () => { throw Error('load error'); }, getStorage), /load error/);
  assert.equal(data.size, 0);
  assert.equal(await runDesktopStartupAttempt('r34', () => true, () => { throw Error('storage disabled'); }), 'loaded');
});

test('mobile toolbar keeps one primary row and the original panel dock as an accessible overlay', async () => {
  const source = await readFile(new URL('../../src/pages/private-model/index.astro', import.meta.url), 'utf8');
  assert.match(source, /id="mobile-interaction-tools-toggle"[^>]*aria-controls="mobile-interaction-tools"[^>]*aria-expanded="false"/);
  assert.match(source, /id="mobile-interaction-tools" class="interaction-tools" role="group"/);
  assert.match(source, /@media \(max-width: 760px\) \{\s*\.viewer-shell > \.toolbar\.mobile-tools-ready \{ flex-wrap: nowrap;/);
  assert.doesNotMatch(source, /@media \(max-width: 760px\) \{\s*\.viewer-shell > \.toolbar \{ flex-wrap: nowrap;/);
  assert.match(source, /\.toolbar\.mobile-tools-ready > \.interaction-tools \{\s*display: none; position: absolute;/);
  assert.match(source, /\.toolbar\.mobile-tools-ready\.mobile-tools-open > \.interaction-tools \{\s*display: flex;/);
  assert.match(source, /mountPrivateModelViewportPanels\(viewportPanels, viewerTools, navigationCubeButton/);
  assert.equal((source.match(/id="mobile-interaction-tools" class="interaction-tools"/g) ?? []).length, 1);
});

test('mobile tool toggle handles expand, Escape focus restore, desktop resize and cleanup', () => {
  const active = new Set();
  const classList = {
    contains: key => active.has(key),
    add: (...keys) => keys.forEach(key => active.add(key)),
    remove: (...keys) => keys.forEach(key => active.delete(key)),
    toggle: (key, enabled) => { if (enabled) active.add(key); else active.delete(key); },
  };
  const handlers = {};
  const toolbar = { classList };
  const keyboardTarget = {
    activeElement: null,
    addEventListener: (key, callback) => { handlers[key] = callback; },
    removeEventListener: key => { delete handlers[key]; },
  };
  const attributes = new Map();
  const toggle = {
    setAttribute: (key, value) => attributes.set(key, value),
    addEventListener: (key, callback) => { handlers['toggle-' + key] = callback; },
    removeEventListener: key => { delete handlers['toggle-' + key]; },
    focus: () => { keyboardTarget.activeElement = toggle; },
  };
  const innerTool = {};
  const tools = { contains: target => target === innerTool };
  const mediaQuery = {
    matches: true,
    addEventListener: (key, callback) => { handlers['media-' + key] = callback; },
    removeEventListener: key => { delete handlers['media-' + key]; },
  };
  const cleanup = mountMobileViewerTools({ toolbar, toggle, tools, mediaQuery, keyboardTarget });
  assert.equal(classList.contains('mobile-tools-ready'), true);
  assert.equal(attributes.get('aria-expanded'), 'false');
  handlers['toggle-click']();
  assert.equal(classList.contains('mobile-tools-open'), true);
  assert.equal(attributes.get('aria-expanded'), 'true');
  keyboardTarget.activeElement = innerTool;
  let escapeStopped = false;
  handlers.keydown({ key: 'Escape', stopPropagation: () => { escapeStopped = true; } });
  assert.equal(escapeStopped, true);
  assert.equal(classList.contains('mobile-tools-open'), false);
  assert.equal(keyboardTarget.activeElement, toggle);
  handlers['toggle-click']();
  mediaQuery.matches = false;
  handlers['media-change']();
  assert.equal(classList.contains('mobile-tools-open'), false);
  handlers['toggle-click']();
  assert.equal(classList.contains('mobile-tools-open'), false);
  cleanup();
  assert.equal(classList.contains('mobile-tools-ready'), false);
  assert.equal(handlers['toggle-click'], undefined);
  assert.equal(handlers.keydown, undefined);
});
