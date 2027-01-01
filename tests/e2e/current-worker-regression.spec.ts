import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { fetchElectricityResponse } from '../../functions/api/current/electricity';
import { fetchElectricityMonthResponse } from '../../functions/api/current/electricity-month';
import { fetchHslDeparturesResponse } from '../../functions/api/current/hsl';
import { fetchWeatherResponse } from '../../functions/api/current/weather';
import worker, {
  serveCurrentFeedWithLastKnownGood,
  servePortfolioWithLastKnownGood,
  serveWidgetWithLastKnownGood,
  widgetHslLoader,
} from '../../worker/index';

const workerFirstPaths = [
  '/api/current/weather',
  '/api/current/electricity',
  '/api/current/electricity-month',
  '/api/current/hsl',
  '/api/current/markets',
  '/api/current/widget',
  '/api/current/widget-v2',
  '/api/current/liiga',
  '/api/current/liiga-schedule',
];

const moviesWorkerFirstPaths = ['/api/current/movies', '/current/movies/manage', '/current/movies/manage/*', '/current/movies/gizmo', '/current/movies/gizmo/*'];
const privateWorkerFirstPaths = ['/private-model', '/private-model/*'];
const musicAliasWorkerFirstPaths = ['/current/music', '/current/music/'];
const ownerIndexWorkerFirstPaths = ['/index', '/index/*'];

const getOnlyWorkerPaths = workerFirstPaths.filter((path) => path !== '/api/current/hsl');

const buildWorkerElectricityFixture = () => ({
  prices: [
    {
      price: 1.23,
      startDate: '2026-09-06T14:00:00.000Z',
      endDate: '2026-09-06T14:15:00.000Z',
    },
  ],
});

const buildWorkerElectricityMonthFixture = () => ({
  daily: [],
  monthly: [
    {
      month: '2026-08',
      average: 7.84,
      hours: 744,
    },
  ],
});

const buildWorkerLiigaScheduleFixture = (start: string) => ({
  games: [
    {
      id: 2701370,
      start,
      homeTeam: { teamId: 'hpk', goals: null },
      awayTeam: { teamId: 'ilves', goals: null },
      started: false,
      ended: false,
      gameTime: null,
      cacheUpdateDate: '2026-09-10T01:00:00.000Z',
    },
  ],
});

const buildWorkerHslFixture = () => ({
  data: {
    stops: [
      {
        name: 'Example Stop',
        code: 'E1234',
        stoptimesWithoutPatterns: [
          {
            serviceDay: 1_789_000_000,
            scheduledDeparture: 36_000,
            realtimeDeparture: 36_060,
            departureDelay: 60,
            realtime: true,
            realtimeState: 'UPDATED',
            headsign: 'Central Station',
            trip: { route: { shortName: '100' } },
          },
          {
            serviceDay: 1_789_000_000,
            scheduledDeparture: 36_600,
            realtimeDeparture: 36_600,
            departureDelay: 0,
            realtime: false,
            realtimeState: 'SCHEDULED',
            headsign: 'Other destination',
            trip: { route: { shortName: '999' } },
          },
        ],
      },
    ],
  },
});

test('Wrangler sends every Current API route through the Worker first', () => {
  const config = JSON.parse(
    readFileSync(new URL('../../wrangler.jsonc', import.meta.url), 'utf8')
  );

  expect(config.assets?.run_worker_first).toEqual([
    ...workerFirstPaths,
    ...moviesWorkerFirstPaths,
    ...privateWorkerFirstPaths,
    ...musicAliasWorkerFirstPaths,
    ...ownerIndexWorkerFirstPaths,
  ]);
});

test('Movies management paths fail closed before static fallback without Access identity', async () => {
  let assetReads = 0;
  const env = { ASSETS: { fetch: async () => { assetReads++; return new Response('private preview'); } } };
  for (const path of ['/current/movies/manage', '/current/movies/manage/', '/current/movies/manage/index.html', '/current/movies/manage/api/library', '/current/movies/gizmo', '/current/movies/gizmo/', '/current/movies/gizmo/index.html', '/current/movies/gizmo/api']) {
    const response = await worker.fetch(new Request('https://preview.example.workers.dev' + path), env);
    expect(response.status).toBe(404);
  }
  expect(assetReads).toBe(0);
});

test('Index and archive requests fail closed before Static Assets fallback', async () => {
  let assetReads = 0;
  const env = { ASSETS: { fetch: async () => { assetReads++; return new Response('asset'); } } };
  for (const path of ['/index', '/index/', '/index/index.html', '/index/archive/', '/index/archive-build-data.json']) {
    const response = await worker.fetch(new Request('https://aapopihkala.fi' + path), env);
    expect(response.status).toBe(302);
    expect(response.headers.get('Location')).toBe('/');
    expect(await response.text()).toBe('');
    const preview = await worker.fetch(new Request('https://preview.example.workers.dev' + path), env);
    expect(preview.status).toBe(404);
  }
  expect((await worker.fetch(new Request('https://aapopihkala.fi/current/movies/manage/index-login'),env)).status).toBe(404);
  expect(assetReads).toBe(0);
});

test('Widget and Current reuse the same verified portfolio response', async () => {
  const portfolioEntry = {
    id: 'handelsbanken-usa', symbol: 'SE0006800140', price: 100,
    observedAt: new Date().toISOString().slice(0, 10),
    changes: { today: -0.28, week1: 1, month1: 2, month3: 3, month6: 4,
      ytd: 5, year1: 6, year3: 7, year5: 8 },
  };
  const body = { items: [portfolioEntry] };
  const cacheRequests: string[] = [];
  const hslKeys: Array<string | null> = [];
  const originalCaches = Object.getOwnPropertyDescriptor(globalThis, 'caches');
  const originalFetch = globalThis.fetch;
  Object.defineProperty(globalThis, 'caches', { configurable: true, value: { default: {
    match: async (request: Request) => {
      cacheRequests.push(request.url);
      if (request.url !== 'https://aapopihkala.fi/api/current/markets?portfolio=1&cache=last-known-good-v1') return undefined;
      return Response.json(body, { headers: { 'X-Portfolio-Cached-At': new Date().toISOString() } });
    },
    put: async () => undefined,
  } } });
  globalThis.fetch = async (input, init) => {
    if (new URL(String(input)).hostname === 'api.digitransit.fi') {
      hslKeys.push(new Headers(init?.headers).get('digitransit-subscription-key'));
    }
    return new Response(null, { status: 404 });
  };
  const env = {
    ASSETS: { fetch: async () => new Response(null, { status: 404 }) },
    DIGITRANSIT_API_KEY: 'fixture-key',
  };

  try {
    const current = await worker.fetch(new Request('https://aapopihkala.fi/api/current/markets?portfolio=1&v=6'), env);
    expect(await current.json()).toEqual(body);
    for (const path of ['/api/current/widget-v2?channel=prod', '/api/current/widget?v=2&channel=prod']) {
      const widget = await worker.fetch(new Request('https://aapopihkala.fi' + path), env);
      const payload = await widget.json();
      expect(payload.sections.find((section: { id: string }) => section.id === 'markets')?.rows)
        .toContainEqual(expect.objectContaining({ label: 'USA', value: '-0.28%' }));
    }
    expect(hslKeys).toEqual(['fixture-key', 'fixture-key']);
    await worker.fetch(new Request('https://aapopihkala.fi/api/current/widget-v2?channel=prod&live_smoke=check'), env);
    expect(cacheRequests.filter((url) => url.includes('portfolio=1&cache=last-known-good-v1')))
      .toHaveLength(3);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalCaches) Object.defineProperty(globalThis, 'caches', originalCaches);
    else Reflect.deleteProperty(globalThis, 'caches');
  }
});

test('Worker serves Current APIs, enforces route methods and keeps static assets as fallback', async () => {
  const originalFetch = globalThis.fetch;
  const upstreamFixture = buildWorkerElectricityFixture();
  const monthFixture = buildWorkerElectricityMonthFixture();
  const hslFixture = buildWorkerHslFixture();
  const scheduleStart = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
  const scheduleFixture = buildWorkerLiigaScheduleFixture(scheduleStart);

  globalThis.fetch = async (input, init) => {
    const url = String(input);
    const headers = new Headers(init?.headers);
    expect(headers.get('Accept')).toBe('application/json');
    expect(init?.signal).toBeInstanceOf(AbortSignal);

    if (url === 'https://api.porssisahko.net/v2/latest-prices.json') {
      return new Response(JSON.stringify(upstreamFixture), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (url === 'https://parassahko.fi/tilastot/data.json') {
      return new Response(JSON.stringify(monthFixture), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (url === 'https://api.digitransit.fi/routing/v2/hsl/gtfs/v1') {
      expect(init?.method).toBe('POST');
      expect(headers.get('Content-Type')).toBe('application/json');
      expect(headers.get('digitransit-subscription-key')).toBe('test-digitransit-key');

      const body = JSON.parse(String(init?.body));
      expect(body.variables).toMatchObject({
        stopQuery: 'E1234',
        numberOfDepartures: 40,
      });

      return new Response(JSON.stringify(hslFixture), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (
      url.startsWith('https://liiga.fi/api/v2/games?') &&
      headers.get('User-Agent') === 'aapopihkala.fi Current Liiga schedule'
    ) {
      const requestUrl = new URL(url);
      expect(requestUrl.searchParams.get('tournament')).toBe('runkosarja');
      expect(requestUrl.searchParams.get('season')).toMatch(/^\d{4}$/);

      return new Response(JSON.stringify(scheduleFixture), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    throw new Error(`Unexpected upstream URL: ${url}`);
  };

  const env = {
    ASSETS: {
      fetch: async (request: Request) =>
        new Response(`asset:${new URL(request.url).pathname}`, { status: 200 }),
    },
    DIGITRANSIT_API_KEY: 'test-digitransit-key',
  };

  try {
    const apiResponse = await worker.fetch(
      new Request('https://aapopihkala.fi/api/current/electricity'),
      env
    );

    expect(apiResponse.status).toBe(200);
    expect(await apiResponse.json()).toEqual(upstreamFixture);

    const monthResponse = await worker.fetch(
      new Request('https://aapopihkala.fi/api/current/electricity-month'),
      env
    );

    expect(monthResponse.status).toBe(200);
    expect(await monthResponse.json()).toMatchObject({
      average: 7.84,
      kind: 'last-complete-month',
      month: '2026-08',
      hours: 744,
    });

    const hslResponse = await worker.fetch(
      new Request('https://aapopihkala.fi/api/current/hsl', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stopCode: 'E1234', routes: ['100'] }),
      }),
      env
    );

    expect(hslResponse.status).toBe(200);
    expect(await hslResponse.json()).toMatchObject({
      source: 'HSL Digitransit',
      stop: { code: 'E1234', name: 'Example Stop' },
      routes: ['100'],
      departures: [
        {
          route: '100',
          headsign: 'Central Station',
          delaySeconds: 60,
          realtime: true,
          realtimeState: 'UPDATED',
        },
      ],
    });

    const liigaResponse = await worker.fetch(
      new Request('https://aapopihkala.fi/api/current/liiga'),
      env
    );

    expect(liigaResponse.status).toBe(502);
    expect(await liigaResponse.json()).toEqual({
      error: 'Liiga data request failed',
    });

    const scheduleResponse = await worker.fetch(
      new Request('https://aapopihkala.fi/api/current/liiga-schedule'),
      env
    );

    expect(scheduleResponse.status).toBe(200);
    expect(await scheduleResponse.json()).toMatchObject({
      generatedAt: '2026-09-10T01:00:00.000Z',
      source: 'Liiga',
      upstream: '/api/v2/games',
      liveGames: [],
      upcomingGames: [
        {
          id: 2701370,
          start: scheduleStart,
          homeTeamId: 'hpk',
          homeTeam: 'HPK',
          awayTeamId: 'ilves',
          awayTeam: 'Ilves',
          homeGoals: null,
          awayGoals: null,
          gameTime: null,
        },
      ],
    });

    const hslMethodResponse = await worker.fetch(
      new Request('https://aapopihkala.fi/api/current/hsl'),
      env
    );
    expect(hslMethodResponse.status).toBe(405);
    expect(hslMethodResponse.headers.get('allow')).toBe('POST');

    const staticResponse = await worker.fetch(
      new Request('https://aapopihkala.fi/current/'),
      env
    );

    expect(staticResponse.status).toBe(200);
    expect(await staticResponse.text()).toBe('asset:/current/');

    for (const path of getOnlyWorkerPaths) {
      const methodResponse = await worker.fetch(
        new Request(`https://aapopihkala.fi${path}`, { method: 'POST' }),
        env
      );

      expect(methodResponse.status).toBe(405);
      expect(methodResponse.headers.get('allow')).toBe('GET');
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('Current electricity returns a bounded upstream failure after abort', async () => {
  const abortingFetch = ((_input: RequestInfo | URL, init?: RequestInit) =>
    new Promise<Response>((_resolve, reject) => {
      const signal = init?.signal;
      expect(signal).toBeInstanceOf(AbortSignal);
      signal?.addEventListener('abort', () => reject(new Error('aborted')), { once: true });
    })) as typeof fetch;

  const startedAt = Date.now();
  const response = await fetchElectricityResponse(abortingFetch, 5);

  expect(response.status).toBe(502);
  expect(await response.json()).toEqual({ error: 'upstream_unavailable' });
  expect(Date.now() - startedAt).toBeLessThan(1_000);
});

test('Current electricity month returns a bounded upstream failure after abort', async () => {
  const abortingFetch = ((_input: RequestInfo | URL, init?: RequestInit) =>
    new Promise<Response>((_resolve, reject) => {
      const signal = init?.signal;
      expect(signal).toBeInstanceOf(AbortSignal);
      signal?.addEventListener('abort', () => reject(new Error('aborted')), { once: true });
    })) as typeof fetch;

  const startedAt = Date.now();
  const response = await fetchElectricityMonthResponse(abortingFetch, 5);

  expect(response.status).toBe(502);
  expect(await response.json()).toEqual({ error: 'statistics_unavailable' });
  expect(Date.now() - startedAt).toBeLessThan(1_000);
});

test('Current HSL returns a bounded upstream failure after abort', async () => {
  const abortingFetch = ((_input: RequestInfo | URL, init?: RequestInit) =>
    new Promise<Response>((_resolve, reject) => {
      const signal = init?.signal;
      expect(signal).toBeInstanceOf(AbortSignal);
      signal?.addEventListener('abort', () => reject(new Error('aborted')), { once: true });
    })) as typeof fetch;

  const request = new Request('https://aapopihkala.fi/api/current/hsl', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ stopCode: 'E1234', routes: ['100'] }),
  });
  const startedAt = Date.now();
  const response = await fetchHslDeparturesResponse({
    request,
    apiKey: 'test-digitransit-key',
    fetchImpl: abortingFetch,
    timeoutMs: 5,
  });

  expect(response.status).toBe(502);
  expect(await response.json()).toEqual({ error: 'upstream_unavailable' });
  expect(Date.now() - startedAt).toBeLessThan(1_000);
});


test('Portfolio fills degraded live data from one shared last-known-good cache entry', async () => {
  const periods = ['today', 'week1', 'month1', 'month3', 'month6', 'ytd', 'year1', 'year3', 'year5'];
  const ids = [
    'handelsbanken-usa',
    'nordnet-finland',
    'ishares-world',
    'ishares-europe',
    'nordnet-sweden',
    'spiltan-investmentbolag',
    'storebrand-japan',
    'franklin-sp500-climate',
    'xact-norden',
    'nordea',
    'marimekko',
    'remedy',
    'op-asia-index-a',
    'op-europe-index-a',
    'op-world-index-a',
    'op-forest-owner-b',
    'btc',
    'bnb',
    'eth',
  ];
  const changesFor = (id: string) =>
    Object.fromEntries(
      periods.map((period, index) => [
        period,
        id === 'op-forest-owner-b' && ['today', 'week1', 'month1'].includes(period)
          ? null
          : index + 1,
      ])
    );
  const completeBody = {
    items: ids.map((id) => ({
      id,
      label: id.toUpperCase(),
      symbol: id,
      price: 100,
      observedAt: '2026-09-21',
      changes: changesFor(id),
    })),
    expected: 19,
    liveExpected: 19,
    unavailable: [],
    source: 'test-live',
    version: 14,
  };

  const entries = new Map<string, Response>();
  const cache = {
    match: async (request: Request) => entries.get(request.url)?.clone(),
    put: async (request: Request, response: Response) => {
      entries.set(request.url, response.clone());
    },
  };

  const seed = await servePortfolioWithLastKnownGood(
    new Request('https://aapopihkala.fi/api/current/markets?portfolio=1&live_smoke=seed'),
    async () => Response.json(completeBody),
    cache,
  );
  expect(seed.status).toBe(200);
  expect(entries.size).toBe(1);

  const missing = new Set([
    'storebrand-japan',
    'marimekko',
    'remedy',
    'op-asia-index-a',
    'op-europe-index-a',
    'op-world-index-a',
  ]);
  const degradedItems = completeBody.items
    .filter((item) => !missing.has(item.id))
    .map((item) =>
      item.id === 'handelsbanken-usa'
        ? { ...item, changes: { ...item.changes, year1: 99 } }
        : item
    );

  const recovered = await servePortfolioWithLastKnownGood(
    new Request('https://aapopihkala.fi/api/current/markets?portfolio=1&v=6'),
    async () =>
      Response.json({
        ...completeBody,
        items: degradedItems,
        unavailable: [...missing],
        source: 'degraded-live',
      }),
    cache,
  );

  expect(recovered.status).toBe(200);
  expect(recovered.headers.get('x-portfolio-fallback')).toBe('last-known-good');
  expect(recovered.headers.get('cache-control')).toBe('private, no-store');

  const body = await recovered.json();
  expect(body.items).toHaveLength(19);
  expect(body.unavailable).toEqual([]);
  expect(body.fallback).toBe('last-known-good');

  const byId = new Map<
    string,
    { id: string; changes: Record<string, number | null> }
  >(body.items.map((item: { id: string; changes: Record<string, number | null> }) => [item.id, item]));
  expect(byId.get('storebrand-japan')).toBeDefined();
  expect(byId.get('marimekko')).toBeDefined();
  expect(byId.get('remedy')).toBeDefined();
  expect(byId.get('op-asia-index-a')).toBeDefined();
  expect(byId.get('handelsbanken-usa')?.changes.year1).toBe(99);
});

test('Portfolio live smoke bypasses last-known-good fallback for incomplete data', async () => {
  const entries = new Map<string, Response>();
  const cache = {
    match: async (request: Request) => entries.get(request.url)?.clone(),
    put: async (request: Request, response: Response) => {
      entries.set(request.url, response.clone());
    },
  };
  const partial = {
    items: [],
    expected: 19,
    liveExpected: 19,
    unavailable: ['marimekko'],
    source: 'partial',
    version: 14,
  };

  const response = await servePortfolioWithLastKnownGood(
    new Request('https://aapopihkala.fi/api/current/markets?portfolio=1&live_smoke=check'),
    async () => Response.json(partial),
    cache,
  );

  expect(response.status).toBe(200);
  expect(response.headers.get('x-portfolio-fallback')).toBeNull();
  expect(await response.json()).toEqual(partial);
});

test('Widget serves last-known-good payload when a refresh returns 503', async () => {
  const entries = new Map<string, Response>();
  const cache = {
    match: async (request: Request) => entries.get(request.url)?.clone(),
    put: async (request: Request, response: Response) => {
      entries.set(request.url, response.clone());
    },
  };

  const request = new Request('https://aapopihkala.fi/api/current/widget-v2?channel=prod');
  const healthy = await serveWidgetWithLastKnownGood(
    request,
    async () => Response.json({
      schemaVersion: 2,
      generatedAt: '2026-09-18T14:00:00.000Z',
      sections: [{ id: 'weather', observedAt: '2026-09-18T14:00:00.000Z' }],
    }),
    cache,
  );
  expect(healthy.status).toBe(200);

  const degraded = await serveWidgetWithLastKnownGood(
    request,
    async () => Response.json({ error: 'widget_data_unavailable' }, { status: 503 }),
    cache,
  );

  expect(degraded.status).toBe(200);
  expect(degraded.headers.get('x-widget-fallback')).toBe('last-known-good');
  expect(degraded.headers.get('cache-control')).toBe('private, no-store');
  expect(await degraded.json()).toMatchObject({
    generatedAt: '2026-09-18T14:00:00.000Z',
    sections: [{ id: 'weather' }],
  });
});

test('Widget preserves last-known-good when the live refresh rejects', async () => {
  const entries = new Map<string, Response>();
  const cache = {
    match: async (request: Request) => entries.get(request.url)?.clone(),
    put: async (request: Request, response: Response) => {
      entries.set(request.url, response.clone());
    },
  };
  const request = new Request('https://aapopihkala.fi/api/current/widget-v2?channel=prod');
  await serveWidgetWithLastKnownGood(
    request,
    async () => Response.json({ schemaVersion: 2, generatedAt: '2026-10-28T06:00:00.000Z' }),
    cache,
  );

  const degraded = await serveWidgetWithLastKnownGood(
    request,
    async () => { throw new Error('upstream connection failed'); },
    cache,
    20,
  );
  expect(degraded.status).toBe(200);
  expect(degraded.headers.get('x-widget-fallback')).toBe('last-known-good');
  expect(degraded.headers.get('cache-control')).toBe('private, no-store');
  expect(await degraded.json()).toMatchObject({ generatedAt: '2026-10-28T06:00:00.000Z' });

  // Without a cached response, keep the original failure visible.
  await expect(serveWidgetWithLastKnownGood(
    request,
    async () => { throw new Error('upstream connection failed'); },
    { match: async () => undefined, put: async () => undefined },
    20,
  )).rejects.toThrow('upstream connection failed');
});

test('Widget serves last-known-good payload when a live refresh exceeds its wait budget', async () => {
  const entries = new Map<string, Response>();
  const cache = {
    match: async (request: Request) => entries.get(request.url)?.clone(),
    put: async (request: Request, response: Response) => {
      entries.set(request.url, response.clone());
    },
  };

  const request = new Request('https://aapopihkala.fi/api/current/widget-v2?channel=prod');
  const healthy = await serveWidgetWithLastKnownGood(
    request,
    async () => Response.json({
      schemaVersion: 2,
      generatedAt: '2026-09-30T12:00:00.000Z',
      sections: [{ id: 'weather', observedAt: '2026-09-30T12:00:00.000Z' }],
    }),
    cache,
  );
  expect(healthy.status).toBe(200);

  const startedAt = Date.now();
  const fallback = await serveWidgetWithLastKnownGood(
    request,
    async () => new Promise<Response>(() => undefined),
    cache,
    20,
  );

  expect(Date.now() - startedAt).toBeLessThan(1_000);
  expect(fallback.status).toBe(200);
  expect(fallback.headers.get('x-widget-fallback')).toBe('last-known-good');
  expect(await fallback.json()).toMatchObject({
    generatedAt: '2026-09-30T12:00:00.000Z',
    sections: [{ id: 'weather' }],
  });
});

test('Widget caches a late successful refresh after serving last-known-good', async () => {
  const entries = new Map<string, Response>();
  const cache = {
    match: async (request: Request) => entries.get(request.url)?.clone(),
    put: async (request: Request, response: Response) => {
      entries.set(request.url, response.clone());
    },
  };
  const request = new Request('https://aapopihkala.fi/api/current/widget-v2?channel=prod');
  const payload = (generatedAt: string) => ({
    schemaVersion: 2,
    generatedAt,
    sections: [{ id: 'weather', observedAt: generatedAt }],
  });
  await serveWidgetWithLastKnownGood(
    request,
    async () => Response.json(payload('2026-10-17T01:00:00.000Z')),
    cache,
  );

  let resolveLive: (response: Response) => void = () => undefined;
  const slowLive = new Promise<Response>((resolve) => { resolveLive = resolve; });
  const background: Promise<void>[] = [];
  const fallback = await serveWidgetWithLastKnownGood(
    request,
    () => slowLive,
    cache,
    10,
    (task) => { background.push(task); },
  );
  expect(fallback.headers.get('x-widget-fallback')).toBe('last-known-good');
  expect(background).toHaveLength(1);

  resolveLive(Response.json(payload('2026-10-17T02:00:00.000Z')));
  await Promise.all(background);
  const recovered = await serveWidgetWithLastKnownGood(
    request,
    async () => Response.json({ error: 'widget_data_unavailable' }, { status: 503 }),
    cache,
  );
  expect(recovered.headers.get('x-widget-fallback')).toBe('last-known-good');
  expect(await recovered.json()).toMatchObject({
    generatedAt: '2026-10-17T02:00:00.000Z',
  });
});

test('Widget v2 keeps the newest last-good snapshot when a slow older refresh completes', async () => {
  const entries = new Map<string, Response>();
  const cache = {
    match: async (request: Request) => entries.get(request.url)?.clone(),
    put: async (request: Request, response: Response) => {
      entries.set(request.url, response.clone());
    },
  };
  const request = new Request('https://aapopihkala.fi/api/current/widget-v2?channel=prod');
  const payload = (generatedAt: string) => ({
    schemaVersion: 2,
    generatedAt,
    sections: [{ id: 'weather', observedAt: generatedAt }],
  });

  await serveWidgetWithLastKnownGood(
    request,
    async () => Response.json(payload('2026-10-17T01:00:00.000Z')),
    cache,
  );

  let resolveOlder: (response: Response) => void = () => undefined;
  const slowOlder = new Promise<Response>((resolve) => { resolveOlder = resolve; });
  const background: Promise<void>[] = [];
  const fallback = await serveWidgetWithLastKnownGood(
    request,
    () => slowOlder,
    cache,
    10,
    (task) => { background.push(task); },
  );
  expect(fallback.headers.get('x-widget-fallback')).toBe('last-known-good');

  await serveWidgetWithLastKnownGood(
    request,
    async () => Response.json(payload('2026-10-17T03:00:00.000Z')),
    cache,
  );
  resolveOlder(Response.json(payload('2026-10-17T02:00:00.000Z')));
  await Promise.all(background);

  // Also reject an immediately returned older 200, on both v2 cache aliases.
  await serveWidgetWithLastKnownGood(
    request,
    async () => Response.json(payload('2026-10-17T01:30:00.000Z')),
    cache,
  );
  for (const alias of [
    request,
    new Request('https://aapopihkala.fi/api/current/widget?v=2&channel=prod'),
  ]) {
    const recovered = await serveWidgetWithLastKnownGood(
      alias,
      async () => Response.json({ error: 'widget_data_unavailable' }, { status: 503 }),
      cache,
    );
    expect(recovered.headers.get('x-widget-fallback')).toBe('last-known-good');
    expect(await recovered.json()).toMatchObject({
      generatedAt: '2026-10-17T03:00:00.000Z',
    });
  }
});

test('Widget v2 aliases share one last-known-good payload', async () => {
  const entries = new Map<string, Response>();
  const cache = {
    match: async (request: Request) => entries.get(request.url)?.clone(),
    put: async (request: Request, response: Response) => {
      entries.set(request.url, response.clone());
    },
  };

  const legacyRequest = new Request(
    'https://aapopihkala.fi/api/current/widget?v=2&channel=prod&_=legacy-refresh'
  );
  const healthy = await serveWidgetWithLastKnownGood(
    legacyRequest,
    async () => Response.json({
      schemaVersion: 2,
      generatedAt: '2026-09-26T12:30:00.000Z',
      sections: [{ id: 'weather', observedAt: '2026-09-26T12:30:00.000Z' }],
    }),
    cache,
  );
  expect(healthy.status).toBe(200);
  expect(entries.has('https://aapopihkala.fi/api/current/widget-v2?channel=prod')).toBe(false);
  expect(entries.has('https://aapopihkala.fi/api/current/widget?v=2&channel=prod')).toBe(false);
  expect(entries.has('https://aapopihkala.fi/_widget-cache/api/current/widget-v2?channel=prod')).toBe(true);
  expect(entries.has('https://aapopihkala.fi/_widget-cache/api/current/widget?v=2&channel=prod')).toBe(true);

  const webRequest = new Request(
    'https://aapopihkala.fi/api/current/widget-v2?channel=prod'
  );
  const degraded = await serveWidgetWithLastKnownGood(
    webRequest,
    async () => Response.json({ error: 'widget_data_unavailable' }, { status: 503 }),
    cache,
  );

  expect(degraded.status).toBe(200);
  expect(degraded.headers.get('x-widget-fallback')).toBe('last-known-good');
  expect(await degraded.json()).toMatchObject({
    generatedAt: '2026-09-26T12:30:00.000Z',
    sections: [{ id: 'weather' }],
  });
});

test('Widget v2 never serves expired or stale HSL departures as live from its cache', async () => {
  const entries = new Map<string, Response>();
  const cache = {
    match: async (request: Request) => entries.get(request.url)?.clone(),
    put: async (request: Request, response: Response) => {
      entries.set(request.url, response.clone());
    },
  };
  const request = new Request('https://aapopihkala.fi/api/current/widget-v2?channel=prod');
  const weather = { id: 'weather', primary: '2 °C' };
  const now = Date.now();
  const body = (sourceAge: number, target: number) => ({
    schemaVersion: 2,
    generatedAt: new Date(now - sourceAge).toISOString(),
    layouts: { large: ['weather', 'hsl'] },
    sections: [weather, {
      id: 'hsl', label: 'HSL', primary: '2 MIN', secondary: '125 / TAPIOLA', detail: '15:36 / LIVE',
      tone: 'accent', span: 'full', layout: 'split',
      fetchedAt: new Date(now - sourceAge).toISOString(),
      countdownTargetMs: target,
      rows: [{ label: '125', value: '15:36', tone: 'accent', countdownTargetMs: target }],
    }],
  });
  const fail = async () => Response.json({ error: 'unavailable' }, { status: 503 });
  const stale = body(14 * 60_000, now + 120_000);
  await serveWidgetWithLastKnownGood(request, async () => Response.json(stale), cache);
  const old = await serveWidgetWithLastKnownGood(request, fail, cache);
  expect(old.headers.get('x-widget-fallback')).toBe('last-known-good');
  const oldPayload = await old.json();
  expect(oldPayload.layouts).toEqual(stale.layouts);
  expect(oldPayload.sections[0]).toEqual(weather);
  expect(oldPayload.sections[1]).toMatchObject({ id: 'hsl', primary: '--', detail: 'STALE', rows: [] });
  expect(oldPayload.sections[1]).not.toHaveProperty('countdownTargetMs');
  expect(oldPayload.sections[1]).not.toHaveProperty('secondary');

  // A just-cached response can already contain a departure that has left.
  await serveWidgetWithLastKnownGood(request, async () => Response.json(body(1_000, now - 1_000)), cache);
  const recent = await serveWidgetWithLastKnownGood(request, fail, cache, 4_000, undefined, true);
  expect(recent.headers.get('x-widget-cache')).toBe('recent');
  expect((await recent.json()).sections[1]).toMatchObject({ detail: 'STALE', rows: [] });

  const fresh = body(0, now + 180_000);
  fresh.sections[1].primary = '3 MIN';
  await serveWidgetWithLastKnownGood(request, async () => Response.json(fresh), cache);
  const safe = await serveWidgetWithLastKnownGood(request, fail, cache);
  expect((await safe.json()).sections[1]).toEqual(fresh.sections[1]);
});

test('Widget v2 serves fresh HSL even when another feed misses the deadline or returns 503', async () => {
  const entries = new Map<string, Response>();
  const cache = {
    match: async (key: Request) => entries.get(key.url)?.clone(),
    put: async (key: Request, value: Response) => { entries.set(key.url, value.clone()); },
  };
  const request = new Request('https://example.test/api/current/widget-v2?channel=prod');
  const alias = new Request('https://example.test/api/current/widget?v=2&channel=prod');
  const now = Date.now();
  const generatedAt = new Date(now - 90 * 60_000).toISOString();
  const base = { schemaVersion: 2, generatedAt, sections: [
    { id: 'weather', primary: '2°C' }, { id: 'hsl', fetchedAt: generatedAt, detail: 'OLD / LIVE' },
  ] };
  await serveWidgetWithLastKnownGood(request, async () => Response.json(base), cache);
  const source = { fetchedAt: new Date(now).toISOString(), departures: [{
    route: '121', headsign: 'Tapiola', realtime: true, departureAt: new Date(now + 210_000).toISOString(),
  }] };
  let calls = 0;
  const loadHsl = widgetHslLoader(alias, async () => { calls++; return source; }, cache);
  const stalled = async () => {
    await loadHsl();
    return new Promise<Response>(() => {});
  };
  const result = await serveWidgetWithLastKnownGood(alias, stalled, cache, 10, undefined, false, loadHsl);
  expect(result.headers.get('x-widget-fallback')).toBe('last-known-good');
  expect(result.headers.get('cache-control')).toBe('private, no-store');
  const body = await result.json();
  expect(body.generatedAt).toBe(generatedAt);
  expect(body.sections[0]).toEqual(base.sections[0]);
  expect(body.sections[1]).toMatchObject({ primary: '4 MIN', fetchedAt: source.fetchedAt,
    countdownTargetMs: now + 210_000, detail: expect.stringContaining('/ LIVE') });
  expect(calls).toBe(1);

  const failed = async () => Response.json({}, { status: 503 });
  const offline = async () => null;
  const recovered = await serveWidgetWithLastKnownGood(request, failed, cache, 10, undefined, false,
    widgetHslLoader(request, offline, cache));
  expect((await recovered.json()).sections[1]).toEqual(body.sections[1]);
  for (const suffix of ['?channel=dev', '?channel=prod&live_smoke=1']) {
    expect(await widgetHslLoader(new Request('https://example.test/api/current/widget-v2' + suffix),
      offline, cache)()).toBeNull();
  }
  const empty = { ...source, departures: [] };
  const noService = await serveWidgetWithLastKnownGood(request, failed, cache, 10, undefined, true,
    widgetHslLoader(request, async () => empty, cache));
  expect((await noService.json()).sections[1]).toMatchObject({ detail: 'NO DEPARTURES', rows: [] });
  expect(await widgetHslLoader(alias, offline, cache)()).toEqual(empty);
  entries.set('https://example.test/_widget-cache/hsl-v1?channel=prod',
    Response.json({ ...source, fetchedAt: new Date(now - 300_000).toISOString() }));
  expect(await widgetHslLoader(alias, offline, cache)()).toBeNull();
});

test('Widget does not hide a 503 when no last-known-good payload exists', async () => {
  const cache = {
    match: async (_request: Request) => undefined,
    put: async (_request: Request, _response: Response) => undefined,
  };
  const request = new Request('https://aapopihkala.fi/api/current/widget');

  const response = await serveWidgetWithLastKnownGood(
    request,
    async () => Response.json({ error: 'widget_data_unavailable' }, { status: 503 }),
    cache,
  );

  expect(response.status).toBe(503);
});


test('Current Weather proxy rejects malformed responses but accepts valid forecasts', async () => {
  const fixture = {
    current: { time: '2026-11-21T15:00', temperature_2m: 2, weather_code: 1, is_day: 1 },
    hourly: { time: ['2026-11-21T15:00'] },
    daily: { time: ['2026-11-21'], sunrise: ['2026-11-21T08:00'] },
  };

  const successfulFetch = (async (url: RequestInfo | URL, init?: RequestInit) => {
    expect(String(url)).toContain('api.open-meteo.com/v1/forecast?');
    expect(init?.signal).toBeInstanceOf(AbortSignal);
    return Response.json(fixture);
  }) as typeof fetch;

  const success = await fetchWeatherResponse(successfulFetch);
  expect(success.status).toBe(200);
  expect(await success.json()).toEqual(fixture);

  const invalid = await fetchWeatherResponse((async () => Response.json({ current: {} })) as typeof fetch);
  expect(invalid.status).toBe(502);
  expect(await invalid.json()).toEqual({ error: 'weather_unavailable' });
});

test('Current feeds reuse only validated same-origin cached data after upstream failure', async () => {
  const data = {
    current: { time: '2026-11-21T15:00', temperature_2m: 2 },
    hourly: { time: ['2026-11-21T15:00'] },
    daily: { time: ['2026-11-21'] },
  };
  const entries = new Map<string, Response>();
  const cache = {
    match: async (key: Request) => entries.get(key.url)?.clone(),
    put: async (key: Request, response: Response) => {
      entries.set(key.url, response.clone());
    },
  };
  const request = new Request('https://aapopihkala.fi/api/current/weather?source=live');
  const live = await serveCurrentFeedWithLastKnownGood(
    request, 'weather', async () => Response.json(data), cache,
  );
  expect(live.status).toBe(200);
  expect(entries.size).toBe(1);

  const fallback = await serveCurrentFeedWithLastKnownGood(
    request, 'weather', async () => Response.json({ error: 'upstream_unavailable' }, { status: 502 }), cache,
  );
  expect(fallback.status).toBe(200);
  expect(fallback.headers.get('x-current-fallback')).toBe('last-known-good');
  expect(fallback.headers.get('cache-control')).toBe('private, no-store');
  expect(await fallback.json()).toEqual(data);

  const smoke = await serveCurrentFeedWithLastKnownGood(
    new Request('https://aapopihkala.fi/api/current/weather?live_smoke=1'),
    'weather',
    async () => Response.json({ error: 'upstream_unavailable' }, { status: 502 }),
    cache,
  );
  expect(smoke.status).toBe(502);

  const emptyCache = {
    match: async (_key: Request) => undefined,
    put: async (_key: Request, _response: Response) => undefined,
  };
  const unavailable = await serveCurrentFeedWithLastKnownGood(
    request,
    'weather',
    async () => Response.json({ error: 'upstream_unavailable' }, { status: 502 }),
    emptyCache,
  );
  expect(unavailable.status).toBe(502);
});

test('Current electricity cache does not show expired price intervals as live', async () => {
  const now = Date.now();
  const fresh = {
    prices: [{ price: 1.25, startDate: new Date(now - 10_000).toISOString(), endDate: new Date(now + 10_000).toISOString() }],
  };
  const cache = {
    match: async (_key: Request) => undefined,
    put: async (_key: Request, response: Response) => {
      expect((await response.json()).prices).toEqual(fresh.prices);
    },
  };
  const request = new Request('https://aapopihkala.fi/api/current/electricity');
  const response = await serveCurrentFeedWithLastKnownGood(
    request, 'electricity', async () => Response.json(fresh), cache,
  );
  expect(response.status).toBe(200);

  const expired = {
    prices: [{ price: 1.25, startDate: new Date(now - 90_000).toISOString(), endDate: new Date(now - 50_000).toISOString() }],
  };
  const invalidCache = {
    match: async (_key: Request) => Response.json(expired),
    put: async (_key: Request, _response: Response) => undefined,
  };
  const failure = await serveCurrentFeedWithLastKnownGood(
    request,
    'electricity',
    async () => Response.json({ error: 'upstream_unavailable' }, { status: 502 }),
    invalidCache,
  );
  expect(failure.status).toBe(502);
});
