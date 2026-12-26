import { expect, test } from '@playwright/test';
import { CURRENT_HSL_QUERY } from '../../src/features/current/hsl-query';
import worker, {
  serveCurrentFeedWithLastKnownGood,
  servePortfolioWithLastKnownGood,
  serveWidgetWithLastKnownGood,
  widgetLiveWaitMs,
} from '../../worker/index';

const makeCache = () => {
  const saved = new Map<string, Response>();
  return {
    async match(request: Request) {
      return saved.get(request.url)?.clone();
    },
    async put(request: Request, response: Response) {
      saved.set(request.url, response.clone());
    },
  };
};

test('market macro feed uses recently validated edge data without rerunning upstream', async () => {
  const request = new Request('https://aapopihkala.fi/api/current/markets');
  const cache = makeCache();
  const body = {
    items: [{ id: 'euribor-3m', value: 2.1, observedAt: '2026-11-20' }],
    series: [
      { id: 'euribor-3m', points: [{ value: 2.1, observedAt: '2026-11-20' }] },
      { id: 'world', points: [{ value: 100, observedAt: '2026-11-20' }] },
    ],
  };
  let loads = 0;
  const first = await serveCurrentFeedWithLastKnownGood(
    request, 'markets', async () => { loads++; return Response.json(body); }, cache, true,
  );
  expect(first.status).toBe(200);
  const cached = await serveCurrentFeedWithLastKnownGood(
    request, 'markets', async () => { loads++; throw Error('unnecessary upstream'); }, cache, true,
  );
  expect(loads).toBe(1);
  expect(cached.headers.get('x-current-cache')).toBe('recent');
  expect((await cached.json()).items[0].id).toBe('euribor-3m');

  const liveSmoke = await serveCurrentFeedWithLastKnownGood(
    new Request(request.url + '?live_smoke=1'), 'markets',
    async () => { loads++; return Response.json({ error: 'upstream_unavailable' }, { status: 502 }); },
    cache, true,
  );
  expect(liveSmoke.status).toBe(502);
  expect(loads).toBe(2);
});

test('widget v2 uses recent cache while live_smoke probes sources', async () => {
  const cache = makeCache();
  const request = new Request('https://aapopihkala.fi/api/current/widget-v2?channel=prod');
  const data = { schemaVersion: 2, channel: 'prod', generatedAt: new Date().toISOString(), sections: [{ id: 'weather' }] };
  let loads = 0;
  await serveWidgetWithLastKnownGood(
    request, async () => { loads++; return Response.json(data); }, cache, 4_000, undefined, true,
  );
  const cached = await serveWidgetWithLastKnownGood(
    request, async () => { loads++; throw Error('should not refresh'); }, cache, 4_000, undefined, true,
  );
  expect(loads).toBe(1);
  expect(cached.headers.get('x-widget-cache')).toBe('recent');
  expect((await cached.json()).schemaVersion).toBe(2);

  const smoke = await serveWidgetWithLastKnownGood(
    new Request(request.url + '&live_smoke=1'),
    async () => { loads++; return Response.json({ error: 'upstream' }, { status: 503 }); },
    cache, 4_000, undefined, true,
  );
  expect(smoke.status).toBe(503);
  expect(loads).toBe(2);
});

test('incomplete real portfolio is cached separately and never portrayed as 19 of 19', async () => {
  const cache = makeCache();
  const request = new Request('https://aapopihkala.fi/api/current/markets?portfolio=1&v=6');
  const ids = [
    'ishares-world', 'ishares-europe', 'nordnet-sweden', 'spiltan-investmentbolag',
    'franklin-sp500-climate', 'xact-norden', 'nordea', 'marimekko', 'remedy',
    'op-asia-index-a', 'op-europe-index-a', 'op-world-index-a',
    'op-forest-owner-b', 'btc', 'bnb', 'eth',
  ];
  const body = {
    expected: 19,
    items: ids.map((id) => ({
      id, label: id, observedAt: '2026-11-20', price: 10,
      changes: { today: 1, week1: 2, month1: 3, month3: 4, month6: 5, ytd: 6, year1: 7, year3: 8, year5: 9 },
    })),
    unavailable: ['handelsbanken-usa', 'nordnet-finland', 'storebrand-japan'],
    source: 'live partial sources',
  };
  let loads = 0;
  const first = await servePortfolioWithLastKnownGood(
    request, async () => { loads++; return Response.json(body); }, cache, true,
  );
  expect(first.status).toBe(200);
  const cached = await servePortfolioWithLastKnownGood(
    request, async () => { loads++; throw Error('unnecessary retry'); }, cache, true,
  );
  expect(loads).toBe(1);
  expect(cached.headers.get('x-portfolio-cache')).toBe('recent');
  const data = await cached.json();
  expect(data.items).toHaveLength(16);
  expect(data.unavailable).toEqual(body.unavailable);
  expect(data.expected).toBe(19);

  const smoke = await servePortfolioWithLastKnownGood(
    new Request(request.url + '&live_smoke=1'),
    async () => { loads++; return Response.json({ error: 'upstream' }, { status: 502 }); },
    cache, true,
  );
  expect(smoke.status).toBe(502);
  expect(loads).toBe(2);
});

test('widget waits longer for live data only when the cached fallback is stale', async () => {
  const keys = [new Request('https://aapopihkala.fi/_widget-cache/api/current/widget-v2?channel=prod')];
  const now = Date.parse('2026-12-26T08:00:00Z');
  const withStamp = (iso: string) => {
    const cache = makeCache();
    void cache.put(keys[0], new Response('{}', { headers: { 'X-Widget-Cached-At': iso } }));
    return cache;
  };
  expect(await widgetLiveWaitMs(keys, makeCache(), 4_000, now)).toBe(4_000);
  expect(await widgetLiveWaitMs(keys, withStamp('2026-12-26T07:55:00Z'), 4_000, now)).toBe(4_000);
  expect(await widgetLiveWaitMs(keys, withStamp('2026-12-26T06:20:00Z'), 4_000, now)).toBe(8_000);
  expect(await widgetLiveWaitMs(keys, withStamp('2026-12-26T06:20:00Z'), 50, now)).toBe(50);
});

// Full Worker requests with controlled sources. The first normal request must
// already be right; no retry or cache warming is allowed to hide a failure.
const isoDay = (offsetDays: number) =>
  new Date(Date.now() + offsetDays * 86_400_000).toISOString().slice(0, 10);

const runWidget = async (options: {
  search?: string;
  savedRates?: { observedAt: string; value: number };
  savedMarkets?: { observedAt: string; value: number };
  euribor: 'down' | 'slow-history' | 'up';
  receivedMinutesAgo?: number;
  // The request limit is used up by the time the source has timed out.
  cacheFailsAfterTimeout?: boolean;
}) => {
  const originalFetch = globalThis.fetch;
  const scope = globalThis as typeof globalThis & { caches?: unknown };
  const originalCaches = Object.getOwnPropertyDescriptor(scope, 'caches');
  const cache = makeCache();
  const origin = 'https://aapopihkala.fi';
  const day = isoDay(0);
  const hours = Array.from({ length: 24 }, (_, hour) => `${day}T${String(hour).padStart(2, '0')}:00`);
  const portfolioIds = [
    'ishares-world', 'ishares-europe', 'nordnet-sweden', 'spiltan-investmentbolag',
    'franklin-sp500-climate', 'xact-norden', 'nordea', 'marimekko', 'remedy',
    'op-asia-index-a', 'op-europe-index-a', 'op-world-index-a', 'op-forest-owner-b', 'btc', 'bnb', 'eth',
  ];
  await cache.put(
    new Request(`${origin}/api/current/markets?portfolio=1&cache=partial-last-known-good-v1`),
    Response.json({
      expected: 19, unavailable: [], items: portfolioIds.map((id) => ({
        id, label: id, observedAt: day, price: 10,
        changes: { today: 1, week1: 2, month1: 3, month3: 4, month6: 5, ytd: 6, year1: 7, year3: 8, year5: 9 },
      })),
    }, { headers: { 'X-Portfolio-Cached-At': new Date().toISOString() } }),
  );
  const marketsBody = ({ observedAt, value }: { observedAt: string; value: number }) => ({
    items: [{ id: 'euribor-3m', value, observedAt }],
    series: [{ id: 'euribor-3m', change1y: 0.9, points: [{ value: 2.05, observedAt: '2025-12-23' }] }],
  });
  if (options.savedRates) {
    await cache.put(new Request(`${origin}/_widget-cache/rates-v1`), Response.json(marketsBody(options.savedRates), {
      headers: options.receivedMinutesAgo === undefined ? {} : {
        'X-Rates-Received-At': new Date(Date.now() - options.receivedMinutesAgo * 60_000).toISOString(),
      },
    }));
  }
  if (options.savedMarkets) {
    await cache.put(
      new Request(`${origin}/api/current/markets?cache=last-known-good-v1`),
      Response.json(marketsBody(options.savedMarkets), {
        headers: { 'X-Current-Cached-At': new Date(Date.now() - 6 * 3_600_000).toISOString() },
      }),
    );
  }

  let sourceTimedOut = false;
  let ratesRequests = 0;
  const requested: string[] = [];
  const pending: Promise<unknown>[] = [];
  Object.defineProperty(scope, 'caches', { configurable: true, value: { default: {
    match: async (request: Request) => {
      if (options.cacheFailsAfterTimeout && sourceTimedOut) throw new Error('Too many subrequests');
      return cache.match(request);
    },
    put: (request: Request, response: Response) => cache.put(request, response),
  } } });
  globalThis.fetch = async (input, init) => {
    const url = String(input instanceof Request ? input.url : input);
    requested.push(url);
    if (/suomenpankki|ecb\.europa/.test(url)) {
      ratesRequests += 1;
      if (options.euribor === 'up' && url.includes('ecb.europa')) {
        return new Response(`TIME_PERIOD,OBS_VALUE\n${isoDay(-360)},2.05\n${isoDay(-30)},2.9`);
      }
      if (options.euribor === 'up' || (options.euribor === 'slow-history' && url.startsWith('https://www.suomenpankki.fi/'))) {
        const row = (date: string, value: number) => {
          const [d, m, y] = new Date(date).toUTCString().slice(5, 16).split(' ');
          return `<tr><td>${Number(d)} ${m} ${y}</td><td>1.9</td><td>2.0</td><td>${value}</td><td>2.2</td><td>2.3</td></tr>`;
        };
        return new Response(`<table>${row(isoDay(-4), 2.94)}${row(isoDay(-3), 2.948)}</table>`);
      }
      return new Promise<Response>((_, reject) => {
        init?.signal?.addEventListener('abort', () => {
          sourceTimedOut = true;
          reject(new DOMException('Aborted', 'AbortError'));
        });
      });
    }
    if (url.includes('api.porssisahko.net')) {
      const start = Math.floor(Date.now() / 900_000) * 900_000;
      return Response.json({ prices: Array.from({ length: 8 }, (_, index) => ({
        price: 5, startDate: new Date(start + index * 900_000).toISOString(),
        endDate: new Date(start + (index + 1) * 900_000).toISOString(),
      })) });
    }
    if (url.includes('open-meteo')) {
      return Response.json({
        current: { time: hours[12], temperature_2m: 1, apparent_temperature: 0, weather_code: 1, wind_speed_10m: 2 },
        hourly: { time: hours, temperature_2m: hours.map(() => 1), precipitation_probability: hours.map(() => 0) },
        daily: { time: [day], temperature_2m_max: [2], temperature_2m_min: [0] },
      });
    }
    if (url.includes('digitransit')) {
      const departure = Math.floor(Date.now() / 1000) + 600;
      return Response.json({ data: { stops: [{
        name: CURRENT_HSL_QUERY.stopName, code: CURRENT_HSL_QUERY.stopCode,
        stoptimesWithoutPatterns: CURRENT_HSL_QUERY.routes.map((route) => ({
          serviceDay: departure - 36_000, scheduledDeparture: 36_000, realtimeDeparture: 36_000,
          departureDelay: 0, realtime: true, realtimeState: 'UPDATED', headsign: 'Centre',
          trip: { route: { shortName: route } },
        })),
      }] } });
    }
    return new Response('not found', { status: 404 });
  };
  try {
    const started = Date.now();
    const response = await worker.fetch(
      new Request(`${origin}/api/current/widget-v2?channel=prod${options.search ?? ''}`),
      { DIGITRANSIT_API_KEY: 'test-key' } as Parameters<typeof worker.fetch>[1],
      { waitUntil: (promise) => { pending.push(promise); } },
    );
    const body = await response.json();
    const elapsed = Date.now() - started;
    await Promise.all(pending);
    const section = (id: string) => body.sections.find((entry: { id: string }) => entry.id === id);
    const stored = await cache.match(new Request(`${origin}/_widget-cache/rates-v1`));
    return { response, elapsed, ratesRequests, requested, marketsStored: await cache.match(new Request(`${origin}/api/current/markets?cache=last-known-good-v1`)), rates: section('rates'), hsl: section('hsl'), stored: await stored?.json() };
  } finally {
    globalThis.fetch = originalFetch;
    if (originalCaches) Object.defineProperty(scope, 'caches', originalCaches);
    else Reflect.deleteProperty(scope, 'caches');
  }
};

const expectFreshHsl = (hsl: { primary: string; fetchedAt: string }) => {
  expect(hsl.primary).toMatch(/MIN$/);
  expect(Date.now() - Date.parse(hsl.fetchedAt)).toBeLessThan(60_000);
};

for (const place of ['savedRates', 'savedMarkets'] as const) {
  test(`first widget request keeps the verified rate when its source fails (${place})`, async () => {
    const observedAt = isoDay(-2);
    const result = await runWidget({
      [place]: { observedAt, value: 2.948 }, euribor: 'down', cacheFailsAfterTimeout: true,
    });
    expect(result.response.status).toBe(200);
    expect(result.response.headers.has('x-widget-fallback')).toBe(false);
    expect(result.response.headers.get('x-widget-rates')).toBe('saved');
    expect(result.rates).toMatchObject({ primary: '2.95%', detail: '1Y AGO 2.05%' });
    expect(result.rates.observedAt).toContain(observedAt);
    expect(result.stored.items[0]).toMatchObject({ value: 2.948, observedAt });
    expectFreshHsl(result.hsl);
    // A dead rates source must not use up the live aggregate's wait.
    expect(result.elapsed).toBeLessThan(4_500);
  });
}

test('cold widget request invents no rate and keeps live HSL when the source fails', async () => {
  test.setTimeout(40_000);
  const result = await runWidget({ euribor: 'down' });
  expect(result.response.status).toBe(200);
  expect(result.rates).toBeUndefined();
  expect(result.response.headers.get('x-widget-rates')).toBe('unavailable');
  expect(result.stored).toBeUndefined();
  expectFreshHsl(result.hsl);
});

test('cold widget request keeps a received observation when its history is slow', async () => {
  test.setTimeout(40_000);
  const result = await runWidget({ euribor: 'slow-history' });
  expect(result.response.status).toBe(200);
  expect(result.response.headers.get('x-widget-rates')).toBe('observation');
  expect(result.rates).toMatchObject({ primary: '2.95%', detail: '1Y AGO --' });
  expect(result.rates.observedAt).toContain(isoDay(-3));
  expect(result.stored.items[0]).toMatchObject({ value: 2.948, observedAt: isoDay(-3) });
  expectFreshHsl(result.hsl);
});

test('saved rate survives a long holiday gap but not an unexplained outage', async () => {
  test.setTimeout(40_000);
  const holiday = await runWidget({ savedRates: { observedAt: isoDay(-6), value: 2.948 }, euribor: 'down' });
  expect(holiday.rates.observedAt).toContain(isoDay(-6));
  const outage = await runWidget({ savedRates: { observedAt: isoDay(-12), value: 2.948 }, euribor: 'down' });
  expect(outage.rates).toBeUndefined();
});

test('live smoke still exposes a failing rates source', async () => {
  test.setTimeout(40_000);
  const smoke = await runWidget({
    search: '&live_smoke=1', savedRates: { observedAt: isoDay(-2), value: 2.948 }, euribor: 'down',
  });
  expect(smoke.rates).toBeUndefined();
});

test('a rate received within three hours is reused, an older one is confirmed as live', async () => {
  test.setTimeout(40_000);
  const savedRates = { observedAt: isoDay(-3), value: 2.948 };
  const recent = await runWidget({ savedRates, receivedMinutesAgo: 60, euribor: 'down' });
  expect(recent.ratesRequests).toBe(0);
  expect(recent.response.headers.get('x-widget-rates')).toBe('recent');
  expect(recent.rates.observedAt).toContain(isoDay(-3));
  expectFreshHsl(recent.hsl);

  const checked = await runWidget({ savedRates, receivedMinutesAgo: 200, euribor: 'up' });
  expect(checked.ratesRequests).toBeGreaterThan(0);
  expect(checked.response.headers.get('x-widget-rates')).toBe('live');
  expect(checked.rates).toMatchObject({ primary: '2.95%' });
});

test('widget reads each stored snapshot only once before it loads live data', async () => {
  const cache = makeCache();
  const reads: string[] = [];
  const counted = { ...cache, match: (request: Request) => { reads.push(request.url); return cache.match(request); } };
  const request = new Request('https://aapopihkala.fi/api/current/widget-v2?channel=prod');
  await serveWidgetWithLastKnownGood(
    request, async () => {
      expect(new Set(reads).size).toBe(reads.length);
      return Response.json({ error: 'upstream' }, { status: 500 });
    }, counted, 4_000, undefined, true,
  );
  expect(reads).toHaveLength(2);
});

test('widget asks only for the rate and leaves the markets feed entry alone', async () => {
  test.setTimeout(40_000);
  const result = await runWidget({ euribor: 'up' });
  expect(result.rates).toMatchObject({ primary: '2.95%' });
  expect(result.rates.detail).not.toContain('--');
  expect(result.response.headers.get('x-widget-rates')).toBe('live');
  // The world series belongs to the markets page. A feed without it must not be stored there.
  expect(result.requested.filter((url) => url.includes('URTH'))).toEqual([]);
  expect(result.marketsStored).toBeUndefined();
  expect(result.stored.items[0]).toMatchObject({ value: 2.948 });
});
