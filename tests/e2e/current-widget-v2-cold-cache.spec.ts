import { expect, test } from '@playwright/test';
import { serveWidgetWithLastKnownGood } from '../../worker/index';

const request = () => new Request('https://aapopihkala.fi/api/current/widget-v2?channel=prod');

const makeCache = () => {
  const saved = new Map<string, Response>();
  return {
    async match(key: Request) {
      return saved.get(key.url)?.clone();
    },
    async put(key: Request, response: Response) {
      saved.set(key.url, response.clone());
    },
  };
};

test('widget v2 cold cache returns a bounded retryable 503 when upstream stalls', async () => {
  const neverResolves = () => new Promise<Response>(() => undefined);
  const response = await serveWidgetWithLastKnownGood(request(), neverResolves, makeCache(), 15);
  expect(response.status).toBe(503);
  expect(response.headers.get('cache-control')).toBe('no-store');
  expect(response.headers.get('retry-after')).toBe('5');
  expect(response.headers.get('x-widget-schema')).toBe('2');
  expect(await response.json()).toEqual({ error: 'widget_data_unavailable' });
});

test('widget v2 refresh also times out when edge cache storage is unavailable', async () => {
  const neverResolves = () => new Promise<Response>(() => undefined);
  const response = await serveWidgetWithLastKnownGood(request(), neverResolves, undefined, 15);
  expect(response.status).toBe(503);
  expect(response.headers.get('cache-control')).toBe('no-store');
});

test('a late valid widget snapshot can fill the cache after a bounded cold miss', async () => {
  const cache = makeCache();
  let resolveLive: (value: Response) => void = () => undefined;
  const live = new Promise<Response>((resolve) => { resolveLive = resolve; });
  const queued: Promise<void>[] = [];
  const first = await serveWidgetWithLastKnownGood(
    request(), () => live, cache, 15, (job) => queued.push(job),
  );
  expect(first.status).toBe(503);
  expect(queued).toHaveLength(1);

  resolveLive(Response.json({
    schemaVersion: 2,
    channel: 'prod',
    generatedAt: '2026-12-11T12:00:00.000Z',
    sections: [{ id: 'hsl', label: 'HSL', primary: '5 MIN' }],
  }));
  await Promise.all(queued);

  const fallback = await serveWidgetWithLastKnownGood(
    request(), async () => Response.json({ error: 'upstream_unavailable' }, { status: 503 }),
    cache, 15,
  );
  expect(fallback.status).toBe(200);
  expect(fallback.headers.get('x-widget-fallback')).toBe('last-known-good');
  const body = await fallback.json();
  expect(body.sections[0].id).toBe('hsl');
});

test('healthy widget v2 still returns the live response immediately', async () => {
  const response = await serveWidgetWithLastKnownGood(
    request(), async () => Response.json({ schemaVersion: 2, generatedAt: '2026-12-11T12:00:00.000Z' }),
    makeCache(), 15,
  );
  expect(response.status).toBe(200);
  expect((await response.json()).schemaVersion).toBe(2);
});
