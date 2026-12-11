import assert from 'node:assert/strict';
import test from 'node:test';
import {mountMobileViewerTools} from '../../src/scripts/privateModelMobileViewerTools.mjs';

class FakeClasses {
  constructor() { this.names = new Set(); }
  add(...names) { for (const name of names) this.names.add(name); }
  remove(...names) { for (const name of names) this.names.delete(name); }
  contains(name) { return this.names.has(name); }
  toggle(name, force) {
    const next = force === undefined ? !this.contains(name) : Boolean(force);
    if (next) this.add(name); else this.remove(name);
    return next;
  }
}

function fixture() {
  const toolbar = {classList: new FakeClasses()};
  const toggle = new EventTarget();
  const attributes = new Map();
  toggle.setAttribute = (name, value) => attributes.set(name, value);
  toggle.getAttribute = name => attributes.get(name);
  const inside = {};
  const outside = {};
  const tools = {contains: element => element === inside};
  const keyboardTarget = new EventTarget();
  keyboardTarget.activeElement = outside;
  let focusCount = 0;
  toggle.focus = () => {focusCount++; keyboardTarget.activeElement = toggle; };
  const mediaQuery = new EventTarget();
  mediaQuery.matches = false;
  return {toolbar, toggle, tools, keyboardTarget, mediaQuery, inside, outside,
    get focusCount() {return focusCount;}};
}

test('mobile tools open only below breakpoint, Escape returns focus and desktop resize closes', () => {
  const f = fixture();
  const dispose = mountMobileViewerTools(f);
  assert.equal(f.toolbar.classList.contains('mobile-tools-ready'), true);
  assert.equal(f.toggle.getAttribute('aria-expanded'), 'false');
  f.toggle.dispatchEvent(new Event('click'));
  assert.equal(f.toolbar.classList.contains('mobile-tools-open'), false, 'desktop click cannot open mobile dock');

  f.mediaQuery.matches = true;
  f.mediaQuery.dispatchEvent(new Event('change'));
  f.toggle.dispatchEvent(new Event('click'));
  assert.equal(f.toolbar.classList.contains('mobile-tools-open'), true);
  assert.equal(f.toggle.getAttribute('aria-expanded'), 'true');
  f.keyboardTarget.activeElement = f.inside;
  const escape = new Event('keydown', {bubbles: true});
  Object.defineProperty(escape, 'key', {value: 'Escape'});
  f.keyboardTarget.dispatchEvent(escape);
  assert.equal(f.toolbar.classList.contains('mobile-tools-open'), false);
  assert.equal(f.toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(f.focusCount, 1, 'focus returns to the toggle from the hidden tools');
  assert.equal(escape.cancelBubble, true, 'Escape must not also trigger viewer shortcuts');

  f.toggle.dispatchEvent(new Event('click'));
  assert.equal(f.toolbar.classList.contains('mobile-tools-open'), true);
  f.mediaQuery.matches = false;
  f.mediaQuery.dispatchEvent(new Event('change'));
  assert.equal(f.toolbar.classList.contains('mobile-tools-open'), false);
  assert.equal(f.toggle.getAttribute('aria-expanded'), 'false');

  dispose();
  assert.equal(f.toolbar.classList.contains('mobile-tools-ready'), false);
  assert.equal(f.toolbar.classList.contains('mobile-tools-open'), false);
  f.mediaQuery.matches = true;
  f.toggle.dispatchEvent(new Event('click'));
  assert.equal(f.toggle.getAttribute('aria-expanded'), 'false', 'listeners removed by dispose');
});

test('missing mobile controls do not throw or attach partial listeners', () => {
  const f = fixture();
  const dispose = mountMobileViewerTools({...f, toggle: null});
  assert.equal(typeof dispose, 'function');
  assert.doesNotThrow(dispose);
  assert.equal(f.toolbar.classList.contains('mobile-tools-ready'), false);
});
