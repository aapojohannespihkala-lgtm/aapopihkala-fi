import test from 'node:test';
import assert from 'node:assert/strict';
import { createTechnicalReviewPresentation } from './privateModelTechnicalReviewPresentation.mjs';

// Owner 30.12.2026 18.14: one system highlighted ("Sähkö korostettuna"), the rest grey.
const mesh = (name, system) => ({ isMesh: true, name, system, material: { name: `src-${name}` }, children: [], parent: null });
const makeRoot = () => {
  const root = { name: 'root', children: [], traverse(fn) { fn(root); for (const child of root.children) fn(child); } };
  const items = [mesh('el', 'SAHKO'), mesh('cold', 'VESI'), mesh('hot', 'VESI_LV'), mesh('ww', 'VIEMARI'), mesh('wall', null)];
  for (const item of items) { item.parent = root; root.children.push(item); }
  return { root, items };
};
const materials = () => ({
  surface: { name: 'grey' }, line: { name: 'line' },
  systems: { SAHKO: { name: 'orange' }, VESI: { name: 'blue' }, VESI_LV: { name: 'red' }, VIEMARI: { name: 'purple' } },
});

test('setFocus highlights one system family and greys the other kept systems', () => {
  const { root, items } = makeRoot();
  const keep = items.slice(0, 4);
  const review = createTechnicalReviewPresentation(root, keep, materials, object => object.system ?? null);
  assert.equal(review.apply(true), true);
  const names = () => Object.fromEntries(items.map(item => [item.name, item.material.name]));
  assert.deepEqual(names(), { el: 'orange', cold: 'blue', hot: 'red', ww: 'purple', wall: 'grey' });

  review.setFocus(['VESI']);
  assert.deepEqual(names(), { el: 'grey', cold: 'blue', hot: 'red', ww: 'grey', wall: 'grey' });
  assert.deepEqual(review.focus, ['VESI']);
  // Counts still name the source systems.
  assert.equal(review.systemCounts.SAHKO, 1);

  review.setFocus(['SAHKO']);
  assert.deepEqual(names(), { el: 'orange', cold: 'grey', hot: 'grey', ww: 'grey', wall: 'grey' });

  review.setFocus(null);
  assert.deepEqual(names(), { el: 'orange', cold: 'blue', hot: 'red', ww: 'purple', wall: 'grey' });

  review.apply(false);
  assert.deepEqual(names(), { el: 'src-el', cold: 'src-cold', hot: 'src-hot', ww: 'src-ww', wall: 'src-wall' });
  // A focus set while off is used by the next apply.
  review.setFocus(['VIEMARI']);
  review.apply(true);
  assert.deepEqual(names(), { el: 'grey', cold: 'grey', hot: 'grey', ww: 'purple', wall: 'grey' });
});
