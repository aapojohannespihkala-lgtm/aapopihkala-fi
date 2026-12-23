import assert from 'node:assert/strict';
import test from 'node:test';
import {ovenClockBasis, ovenClockSegments, ovenClockState, OVEN_CLOCK_DIGITS_NAME, OVEN_CLOCK_PANEL_NAME} from '../../src/scripts/privateModelOvenClock.mjs';

test('oven clock shows local HH:MM with a colon lit on even seconds', () => {
  const even = ovenClockState(new Date(2026, 11, 23, 7, 5, 10));
  assert.deepEqual([even.hh, even.mm, even.colon, even.key], [' 7', '05', true, ' 7:05']);
  assert.deepEqual(even.digits, [null, 7, 0, 5]);
  const odd = ovenClockState(new Date(2026, 11, 23, 23, 59, 11));
  assert.deepEqual([odd.hh, odd.mm, odd.colon, odd.key], ['23', '59', false, '23 59']);
});

test('oven clock plane faces away from the panel and reads left-to-right for the viewer', () => {
  // glTF world (y up): display thin in x, panel centre behind it (smaller x), viewer at +x.
  const b = ovenClockBasis([4.48, 3.55, -3.12], [4.481, 3.59, -2.99], [4.47, 3.6, -3.06], [0, 1, 0]);
  assert.deepEqual(b.front, [1, 0, 0]);
  assert.deepEqual(b.up.map((v) => Math.round(v) + 0), [0, 1, 0]);
  // Looking along -x with y up, the viewer's right is -z (glTF z = -N, so right = +N).
  assert.deepEqual(b.right.map((v) => Math.round(v) + 0), [0, 0, -1]);
  assert.ok(Math.abs(b.width - 0.13) < 1e-6 && Math.abs(b.height - 0.04) < 1e-6);
});

test('oven clock matches the R188S+ Miele node names', () => {
  assert.ok(OVEN_CLOCK_DIGITS_NAME.test('R188S_K1B_D2F_MIELE_DISPLAY_DIGITS_WORK_TEST_HOST_HOLD__R188u'));
  assert.ok(OVEN_CLOCK_PANEL_NAME.test('R188S_K1B_D2F_MIELE_BLACK_CONTROL_PANEL_DISPLAY_AND_FASCIA_WORK_TEST_HOST_HOLD__R188u'));
});

test('oven clock digits are seven-segment light bars like the real display', () => {
  assert.equal(ovenClockSegments(8), 'abcdefg');
  assert.equal(ovenClockSegments(1), 'bc');
  assert.equal(ovenClockSegments(null), '');
  assert.deepEqual(ovenClockState(new Date(2026, 11, 23, 15, 29, 0)).digits, [1, 5, 2, 9]);
});
