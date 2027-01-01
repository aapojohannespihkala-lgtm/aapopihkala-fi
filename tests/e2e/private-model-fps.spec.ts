import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { createViewerFpsMeter } from '../../src/scripts/privateModelFrameProfiler';

test('FPS sampler counts active frame intervals, not idle callbacks', () => {
  const labels: string[] = [];
  const meter = createViewerFpsMeter(label => labels.push(label));
  for (let t = 0; t <= 250; t += 10) meter.frame(t, true);
  expect(labels).toEqual(['FPS 100']);
  for (let t = 270; t <= 1230; t += 20) meter.frame(t, true);
  expect(labels).toEqual(['FPS 100']);
  meter.frame(1250, true);
  expect(labels).toEqual(['FPS 100', 'FPS 50']);
  meter.frame(1260, false);
  meter.frame(1270, false);
  expect(labels.at(-1)).toBe('IDLE');
  expect(labels.filter(label => label === 'IDLE')).toHaveLength(1);
  for (let t = 5000; t <= 5250; t += 50) meter.frame(t, true);
  expect(labels.at(-1)).toBe('FPS 20');
  meter.reset();
  expect(labels.at(-1)).toBe('FPS —');
  for (let t = 9000; t <= 9250; t += 25) meter.frame(t, true);
  expect(labels.at(-1)).toBe('FPS 40');
});

test('FPS readout uses actual main-scene rendering without overriding idle skip', async () => {
  const source = await readFile(new URL('../../src/pages/private-model/index.astro', import.meta.url), 'utf8');
  expect(source).toContain('const didRender = !idleRenderSkipAllowed || cameraKey !== lastRenderCameraKey || performance.now() <= renderDirtyUntil;');
  expect(source).toContain('if (didRender) {\n          renderer.render(scene, activeCamera);');
  expect(source).toContain('fpsMeter.frame(time, didRender);');
  expect(source).toContain("document.addEventListener('visibilitychange', fpsMeter.reset);");
});

test('FPS readout remains visible and compact in desktop and mobile viewer layouts', async ({ page }) => {
  await page.route('**/private-model/**/*.glb*', route => route.fulfill({ status: 404 }));
  await page.goto('/private-model/?c70=1');
  const readout = page.locator('#viewer-fps');
  await expect(readout).toBeVisible();
  await expect(readout).toHaveText(/^FPS \\d+$/, { timeout: 20000 });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await expect(readout).toBeInViewport();
    await expect(readout).toHaveCSS('white-space', 'nowrap');
    const box = await readout.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(width);
    expect(box!.width).toBeLessThan(80);
  }
});
