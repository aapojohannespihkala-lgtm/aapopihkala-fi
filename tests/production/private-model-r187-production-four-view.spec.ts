import { createHash } from 'node:crypto';
import { expect, test } from '@playwright/test';

/**
 * T75. Real protected production WebGL, one immutable R187 WORK_TEST source.
 * No GLB/mock fulfillment, no user secrets in logs/artifacts, no CURRENT claim.
 * Manual main-only workflow owns Cloudflare Access credentials.
 */
const ORIGIN = 'https://aapopihkala.fi';
const PAGE = ORIGIN + '/private-model/';
const ID = 'c80-r187-3a42d9e5-v12a-d-sahkokalusteet-vq-sc18701-sc18704-work-test';
const GLB_PATH = '/private-model/work-test/' + ID + '.glb';
const SHA = '3a42d9e5d87eebb61809989dad935294f9020f68a92326758e1c39ba9d85f82c';
const BYTE_LENGTH = 70_451_884;
const VIEWS = [
  { key: 'dNormal', index: 1422, scene: '__scene18701' },
  { key: 'dService', index: 1423, scene: '__scene18702' },
  { key: 'upperNormal', index: 1424, scene: '__scene18703' },
  { key: 'upperService', index: 1425, scene: '__scene18704' },
] as const;

test('authenticated R187 WORK_TEST renders four source-locked production views', async ({ page }) => {
  test.setTimeout(540_000);
  const clientId = process.env.CF_ACCESS_VIEWER_PROBE_CLIENT_ID;
  const clientSecret = process.env.CF_ACCESS_VIEWER_PROBE_CLIENT_SECRET;
  expect(clientId, 'Access client ID secret required; never fall back to public access').toBeTruthy();
  expect(clientSecret, 'Access client secret required; never fall back to public access').toBeTruthy();

  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message.slice(0, 250)));

  // Only the actual protected production host receives the service token.
  // Never mock the viewer, catalog, model, scene selection or WebGL.
  await page.route('https://aapopihkala.fi/private-model/**', async route => {
    const url = new URL(route.request().url());
    if (url.origin !== ORIGIN || !url.pathname.startsWith('/private-model/')) {
      throw new Error('Production Access header destination rejected');
    }
    await route.continue({
      headers: {
        ...route.request().headers(),
        'CF-Access-Client-Id': clientId!,
        'CF-Access-Client-Secret': clientSecret!,
      },
    });
  });

  // One actual 70 MB GLB must be fetched and verified byte-for-byte before
  // any role can count as rendered. This listener does not replace the bytes.
  const sourcePromise = page.waitForResponse(response => {
    const url = new URL(response.url());
    return url.origin === ORIGIN && url.pathname === GLB_PATH;
  }, { timeout: 240_000 });

  const navigation = await page.goto(PAGE + '?review=' + encodeURIComponent(ID + '-review'), {
    waitUntil: 'domcontentloaded',
  });
  expect(navigation?.status(), 'Expected real viewer HTML, not Access redirect').toBe(200);
  expect(new URL(page.url()).origin).toBe(ORIGIN);

  const sourceResponse = await sourcePromise;
  expect(sourceResponse.status(), 'Protected GLB must return HTTP 200').toBe(200);
  const sourceBytes = await sourceResponse.body();
  expect(sourceBytes.byteLength).toBe(BYTE_LENGTH);
  expect(createHash('sha256').update(sourceBytes).digest('hex')).toBe(SHA);

  const canvas = page.locator('#private-model-canvas');
  await expect(canvas).toHaveAttribute('data-model-source', 'work-test', { timeout: 240_000 });
  await expect(canvas).toHaveAttribute('data-work-test-review-autoload', 'true');
  await expect(canvas).toHaveAttribute('data-work-test-review-candidate', ID);
  await expect(page.locator('#r300-work-test-views')).toBeAttached();

  const proof: Array<{ key: string; index: number; pixels: number; glError: number }> = [];
  for (const view of VIEWS) {
    await page.locator('#model-menu').evaluate((element: HTMLDetailsElement) => {
      element.open = true;
    });
    const button = page.locator('#r300-view-' + view.key);
    await expect(button).toBeVisible();
    await button.click();
    await expect(canvas).toHaveAttribute('data-r300-work-test-view', view.key);
    await expect(button).toHaveAttribute('aria-pressed', 'true');

    // Read real WebGL2 pixels, not the DOM/canvas dimensions or a mock fixture.
    const result = await canvas.evaluate(async (element: HTMLCanvasElement) => {
      await new Promise<void>(resolve => requestAnimationFrame(() =>
        requestAnimationFrame(() => resolve())));
      const gl = element.getContext('webgl2');
      if (!gl || gl.isContextLost()) throw new Error('Real WebGL2 context unavailable');
      const width = gl.drawingBufferWidth;
      const height = gl.drawingBufferHeight;
      if (width <= 0 || height <= 0) throw new Error('Zero-sized WebGL buffer');
      const pixels = new Uint8Array(width * height * 4);
      gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
      const glError = gl.getError();
      let nonBackground = 0;
      for (let i = 4; i < pixels.length; i += 4) {
        const d = Math.abs(pixels[i] - pixels[0]) +
          Math.abs(pixels[i + 1] - pixels[1]) +
          Math.abs(pixels[i + 2] - pixels[2]);
        if (d > 30) nonBackground++;
      }
      return { pixels: nonBackground, glError };
    });

    expect(result.glError, view.scene + ' WebGL error').toBe(0);
    expect(result.pixels, view.scene + ' must draw visible scene').toBeGreaterThan(1500);
    proof.push({ key: view.key, index: view.index, ...result });
  }

  expect(proof.map(row => row.index)).toEqual([1422, 1423, 1424, 1425]);
  expect(errors, 'Page errors prevent production PASS').toEqual([]);
  // Safe log: only role/index/pixel totals, never image bytes, room photos,
  // user state, cookies, headers, source cards or Access tokens.
  console.log('T75_R187_REAL_WEBGL ' + JSON.stringify({
    authenticatedSourceSha256: SHA, bytes: BYTE_LENGTH,
    productionViewer: true, sourceKind: 'WORK_TEST', current: false,
    asBuilt: false, humanReview: 'NOT_RUN', views: proof,
  }));
});
