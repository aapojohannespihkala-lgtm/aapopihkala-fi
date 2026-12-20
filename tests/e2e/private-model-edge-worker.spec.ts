import { test, expect } from '@playwright/test';
import { readdirSync } from 'node:fs';

test('Production edge worker draws a square without its diagonal and transfers only a copy', async ({page}) => {
  const assets = readdirSync('dist/_astro').filter(name => /^privateModelEdgeWorker[.-].*\.js$/.test(name));
  expect(assets).toHaveLength(1);
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const result = await page.evaluate(async (asset) => {
    const worker = new Worker('/_astro/' + asset, {type: 'module'});
    const original = new Float32Array([0,0,0, 0,0,1, 1,0,1, 1,0,0]);
    const xyz = original.slice();
    const indices = new Uint32Array([0,1,2, 0,2,3]);
    try {
      const received = new Promise<Float32Array>((resolve, reject) => {
        worker.onmessage = event => resolve(event.data.positions);
        worker.onerror = event => reject(new Error(event.message || 'worker unavailable'));
        worker.onmessageerror = () => reject(new Error('worker message error'));
      });
      const world = [1,0,0,0, 0,1,0,0, 0,0,1,0, 2,3,4,1];
      worker.postMessage([{xyz,indices,world,look:'test',multi:false}], [xyz.buffer,indices.buffer]);
      const points = await received;
      return { positions: Array.from(points), original: original.length, sent: xyz.byteLength };
    } finally { worker.terminate(); }
  }, assets[0]);
  expect(result.original).toBe(12);
  expect(result.sent).toBe(0);
  expect(result.positions).toHaveLength(24);
  const lines = [];
  for (let i=0; i<24; i+=6) {
    const p = result.positions;
    lines.push([p.slice(i,i+3).join(','),p.slice(i+3,i+6).join(',')].sort().join('|'));
  }
  expect(lines.sort()).toEqual(['2,3,4|2,3,5','2,3,4|3,3,4','2,3,5|3,3,5','3,3,4|3,3,5']);
});
