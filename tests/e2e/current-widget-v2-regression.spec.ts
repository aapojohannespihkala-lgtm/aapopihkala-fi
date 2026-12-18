import { expect, test } from '@playwright/test';
import {
  summarizeWidgetElectricity,
  widgetResponseCacheControl,
} from '../../functions/api/current/widget';
import {
  buildWidgetV2Payload,
  widgetV2CacheControl,
  widgetV2HasRenderableSections,
} from '../../functions/api/current/widget-v2';

const hslFixture = {
  fetchedAt: '2026-09-13T13:05:00.000Z',
  departures: [
    {
      route: '121',
      headsign: 'Tapiola (M) via Niittykumpu',
      departureAt: '2026-09-13T13:10:00.000Z',
      realtime: true,
    },
    {
      route: '125',
      headsign: 'Kamppi via Lauttasaari',
      departureAt: '2026-09-13T13:17:00.000Z',
      realtime: false,
    },
    {
      route: '121',
      headsign: 'Tapiola (M)',
      departureAt: '2026-09-13T13:25:00.000Z',
      realtime: true,
    },
    {
      route: '125',
      headsign: 'Kamppi',
      departureAt: '2026-09-13T13:35:00.000Z',
      realtime: true,
    },
    {
      route: '121',
      headsign: 'Tapiola',
      departureAt: '2026-09-13T13:45:00.000Z',
      realtime: false,
    },
    {
      route: '125',
      headsign: 'Kamppi',
      departureAt: '2026-09-13T13:55:00.000Z',
      realtime: false,
    },
  ],
};

const baseFixture = {
  updated: '2026-09-13T13:05:00.000Z',
  weather: {
    location: 'OLARI / ESPOO',
    temperature: 16.2,
    condition: 'Light drizzle',
    min: 12.5,
    max: 16.9,
    forecast: [
      { time: '16:00', temperature: 16, condition: 'Light drizzle' },
      { time: '18:00', temperature: 15, condition: 'Rain' },
      { time: '20:00', temperature: 15, condition: 'Partly cloudy' },
      { time: '22:00', temperature: 13, condition: 'Partly cloudy' },
    ],
  },
  electricity: {
    price: 2.54,
    average: 1.83,
    tomorrowAverage: 2.22,
    low: 0.39,
    high: 5.03,
    series: [
      0, 0, 0, 0,
      10, 10, 10, 10,
      5, 5, 5, 5,
    ],
  },
  markets: {
    median: 0.08,
    world: 0.94,
    usa: 1.36,
    finland: -1.09,
    btcEur: -0.62,
    remedy: 1.64,
    remedyPrice: 13.72,
  },
  rates: {
    euribor3m: 2.65,
    yearAgo: 2.03,
  },
};

const liigaFixture = {
  ilvesStanding: {
    rank: 6,
    totalTeams: 17,
  },
  nextIlvesGame: {
    start: '2026-09-16T15:30:00.000Z',
    homeTeam: 'Kärpät',
    awayTeam: 'Ilves',
  },
  lastIlvesGame: {
    homeTeam: 'Ilves',
    awayTeam: 'HIFK',
    homeGoals: 3,
    awayGoals: 2,
    ilvesResult: 'W',
    finish: 'REGULATION',
  },
};

test('widget v2 exposes production HSL through the large-layout presentation contract', () => {
  const payload = buildWidgetV2Payload(
    baseFixture,
    liigaFixture,
    'prod',
    '2026-09-13T13:05:00.000Z',
    null,
    hslFixture,
    4.21,
  );

  expect(payload).toMatchObject({
    schemaVersion: 2,
    minEngineVersion: 2,
    channel: 'prod',
    layouts: {
      compact: ['weather', 'electricity', 'markets', 'rates'],
      medium: ['weather', 'electricity', 'markets', 'rates'],
      large: ['weather', 'electricity', 'markets', 'hsl', 'rates', 'liiga'],
    },
  });
  expect(payload).not.toHaveProperty('refreshMinutes');

  const weather = payload.sections.find((section) => section.id === 'weather');
  expect(weather).toMatchObject({
    primary: '16.2°C',
    secondary: 'OLARI / ESPOO',
    detail: 'Light drizzle / 13° / 17°\nFORECAST 16:00=16°|18:00=15°|20:00=15°|22:00=13°',
    span: 'full',
    layout: 'stack',
    columns: [
      { label: '16:00', value: '16°' },
      { label: '18:00', value: '15°' },
      { label: '20:00', value: '15°' },
      { label: '22:00', value: '13°' },
    ],
  });

  const electricity = payload.sections.find((section) => section.id === 'electricity');
  expect(electricity).toMatchObject({
    primary: '1.83 c/kWh',
    secondary: 'DAY AVG / TODAY',
    detail: 'LOW 0.39  HIGH 5.03\nTOMORROW AVG 2.22\nMONTH AVG 4.21',
    span: 'full',
    layout: 'split',
    bars: [0, 1, 0.5],
    rows: [{ label: 'NOW', value: '2.54 c/kWh' }],
  });

  const markets = payload.sections.find((section) => section.id === 'markets');
  expect(markets).toMatchObject({
    primary: '+0.08%',
    span: 'full',
    layout: 'split',
  });
  expect(markets?.rows).toEqual([
    { label: 'WORLD', value: '+0.94%', tone: 'positive' },
    { label: 'USA', value: '+1.36%', tone: 'positive' },
    { label: 'FINLAND', value: '-1.09%', tone: 'negative' },
    { label: 'BTC / EUR', value: '-0.62%', tone: 'negative' },
    { label: 'REMEDY 13.72 €', value: '+1.64%', tone: 'positive' },
  ]);

  const hsl = payload.sections.find((section) => section.id === 'hsl');
  expect(hsl).toMatchObject({
    index: '04',
    primary: '5 MIN',
    secondary: '121 / TAPIOLA',
    detail: '16:10 / LIVE',
    tone: 'accent',
    span: 'full',
    layout: 'split',
    countdownTargetMs: 1789305000000,
    rows: [
      {
        label: '121',
        value: '16:10',
        tone: 'accent',
        secondary: '121 / TAPIOLA',
        countdownTargetMs: 1789305000000,
      },
      {
        label: '125',
        value: '16:17',
        tone: 'neutral',
        secondary: '125 / KAMPPI',
        countdownTargetMs: 1789305420000,
      },
      {
        label: '121',
        value: '16:25',
        tone: 'accent',
        secondary: '121 / TAPIOLA',
        countdownTargetMs: 1789305900000,
      },
      {
        label: '125',
        value: '16:35',
        tone: 'accent',
        secondary: '125 / KAMPPI',
        countdownTargetMs: 1789306500000,
      },
      {
        label: '121',
        value: '16:45',
        tone: 'neutral',
        secondary: '121 / TAPIOLA',
        countdownTargetMs: 1789307100000,
      },
      {
        label: '125',
        value: '16:55',
        tone: 'neutral',
        secondary: '125 / KAMPPI',
        countdownTargetMs: 1789307700000,
      },
    ],
  });

  const rates = payload.sections.find((section) => section.id === 'rates');
  expect(rates).toMatchObject({ index: '05', span: 'half', layout: 'stack' });

  const liiga = payload.sections.find((section) => section.id === 'liiga');
  expect(liiga).toMatchObject({
    index: '06',
    primary: '6/17',
    secondary: 'KÄRPÄT - ILVES · WED 16 18:30',
    detail: 'ILVES - HIFK 3-2 · LAST',
    span: 'half',
    layout: 'stack',
    rows: [],
  });
});

test('widget v2 shows live Liiga score, teams and elapsed game time in two rows', () => {
  const payload = buildWidgetV2Payload(
    baseFixture,
    {
      ...liigaFixture,
      liveIlvesGame: {
        homeTeam: 'Ilves',
        awayTeam: 'KalPa',
        homeGoals: 2,
        awayGoals: 1,
        gameTime: 2058,
      },
    },
    'prod',
    '2026-09-13T13:05:00.000Z',
  );

  const liiga = payload.sections.find((section) => section.id === 'liiga');
  expect(liiga).toMatchObject({
    primary: '2-1',
    secondary: 'ILVES - KALPA · LIVE 34:18',
    tone: 'accent',
    rows: [],
  });
});

test('widget v2 marks overtime results compactly', () => {
  const payload = buildWidgetV2Payload(
    baseFixture,
    {
      ...liigaFixture,
      lastIlvesGame: {
        homeTeam: 'KalPa',
        awayTeam: 'Ilves',
        homeGoals: 2,
        awayGoals: 3,
        ilvesResult: 'W',
        finish: 'OVERTIME',
      },
    },
    'prod',
    '2026-09-13T13:05:00.000Z',
  );

  const liiga = payload.sections.find((section) => section.id === 'liiga');
  expect(liiga).toMatchObject({
    detail: 'KALPA - ILVES 2-3 OT · LAST',
    rows: [],
  });
});

test('widget v2 skips a departure once its countdown reaches zero', () => {
  const payload = buildWidgetV2Payload(
    baseFixture,
    liigaFixture,
    'prod',
    '2026-09-13T13:10:00.000Z',
    null,
    hslFixture,
  );

  const hsl = payload.sections.find((section) => section.id === 'hsl');
  expect(hsl).toMatchObject({
    primary: '7 MIN',
    secondary: '125 / KAMPPI',
    detail: '16:17 / SCHED',
    countdownTargetMs: 1789305420000,
  });
  expect(hsl?.primary).not.toBe('NOW');
});

test('widget v2 keeps prod and dev on the same large HSL layout', () => {
  const prod = buildWidgetV2Payload(
    baseFixture,
    liigaFixture,
    'prod',
    '2026-09-13T13:05:00.000Z',
    null,
    hslFixture,
  );
  const dev = buildWidgetV2Payload(
    baseFixture,
    liigaFixture,
    'dev',
    '2026-09-13T13:05:00.000Z',
    null,
    hslFixture,
  );

  const expected = ['weather', 'electricity', 'markets', 'hsl', 'rates', 'liiga'];
  expect(prod.layouts.large).toEqual(expected);
  expect(dev.layouts.large).toEqual(expected);
  expect(prod.sections.some((section) => section.id === 'hsl')).toBe(true);
  expect(dev.sections.some((section) => section.id === 'hsl')).toBe(true);
});

test('widget v2 omits HSL section without usable departures but keeps the rest of prod', () => {
  const payload = buildWidgetV2Payload(
    baseFixture,
    liigaFixture,
    'prod',
    '2026-09-13T13:05:00.000Z',
  );

  expect(payload.sections.some((section) => section.id === 'hsl')).toBe(false);
  expect(payload.sections.find((section) => section.id === 'rates')?.index).toBe('04');
  expect(payload.sections.find((section) => section.id === 'liiga')?.index).toBe('05');
});

test('widget electricity exposes tomorrow average only after the full market day is available', () => {
  const localMidnightUtc = Date.UTC(2026, 8, 12, 21, 0, 0);
  const day = (offsetDays: number, price: number, count = 96) =>
    Array.from({ length: count }, (_, index) => {
      const start = new Date(localMidnightUtc + offsetDays * 24 * 60 * 60 * 1000 + index * 15 * 60 * 1000);
      return {
        price,
        startDate: start.toISOString(),
        endDate: new Date(start.getTime() + 15 * 60 * 1000 - 1000).toISOString(),
      };
    });
  const now = new Date('2026-09-13T13:05:00.000Z');

  const complete = summarizeWidgetElectricity([...day(0, 1.5), ...day(1, 2.25)], now);
  const partial = summarizeWidgetElectricity([...day(0, 1.5), ...day(1, 2.25, 95)], now);

  expect(complete?.tomorrowAverage).toBe(2.25);
  expect(partial?.tomorrowAverage).toBeNull();
});

test('widget v2 keeps a stable tomorrow placeholder before prices are available', () => {
  const payload = buildWidgetV2Payload(
    {
      ...baseFixture,
      electricity: {
        ...baseFixture.electricity,
        tomorrowAverage: null,
      },
    },
    liigaFixture,
    'prod',
    '2026-09-13T13:05:00.000Z',
    null,
    hslFixture,
    4.21,
  );

  expect(payload.sections.find((section) => section.id === 'electricity')?.detail).toBe(
    'LOW 0.39  HIGH 5.03\nTOMORROW AVG --.--\nMONTH AVG 4.21'
  );
});


test('widget v2 rejects incomplete live sections instead of caching a hollow HTTP 200', () => {
  const complete = buildWidgetV2Payload(baseFixture, liigaFixture, 'prod');
  expect(widgetV2HasRenderableSections(complete)).toBe(true);

  const partial = buildWidgetV2Payload(
    { weather: baseFixture.weather },
    liigaFixture,
    'prod',
  );
  expect(partial.sections.map((section) => section.id)).toEqual(['weather', 'liiga']);
  expect(widgetV2HasRenderableSections(partial)).toBe(false);

  // Rates can fail independently without blocking the other four real sections.
  const missingRates = buildWidgetV2Payload(
    { ...baseFixture, rates: undefined },
    liigaFixture,
    'prod',
  );
  expect(missingRates.sections).toHaveLength(4);
  expect(missingRates.layouts.compact).toEqual(['weather', 'electricity', 'markets', 'liiga']);
  expect(missingRates.layouts.medium).toEqual(['weather', 'electricity', 'markets', 'liiga']);
  expect(widgetV2HasRenderableSections(missingRates)).toBe(true);

  // When buses are available, the fallback prioritizes live HSL over Liiga.
  const freshBusesWithoutRates = buildWidgetV2Payload(
    { ...baseFixture, rates: undefined },
    liigaFixture,
    'prod',
    '2026-09-13T13:05:00.000Z',
    null,
    hslFixture,
  );
  expect(freshBusesWithoutRates.sections.map((section) => section.id)).toEqual([
    'weather', 'electricity', 'markets', 'hsl', 'liiga',
  ]);
  expect(freshBusesWithoutRates.layouts.compact).toEqual(['weather', 'electricity', 'markets', 'hsl']);
  expect(freshBusesWithoutRates.layouts.medium).toEqual(['weather', 'electricity', 'markets', 'hsl']);
  expect(freshBusesWithoutRates.layouts.large).toEqual([
    'weather', 'electricity', 'markets', 'hsl', 'rates', 'liiga',
  ]);
  expect(widgetV2HasRenderableSections(freshBusesWithoutRates)).toBe(true);
  expect(freshBusesWithoutRates.sections.find((section) => section.id === 'hsl')?.primary).toBe('5 MIN');
  expect(freshBusesWithoutRates.sections.some((section) => section.id === 'rates')).toBe(false);

  const noFourthSource = buildWidgetV2Payload(
    { ...baseFixture, rates: undefined },
    null,
    'prod',
  );
  expect(widgetV2HasRenderableSections(noFourthSource)).toBe(false);
});

test('widget refresh recovers live buses after a rates-triggered 503 without losing four-section validation', async ({ page }) => {
  const generatedAt = '2026-09-13T13:05:00.000Z';
  await page.clock.setFixedTime(new Date(generatedAt));
  const recoveredPayload = buildWidgetV2Payload(
    { ...baseFixture, rates: undefined },
    liigaFixture,
    'prod',
    generatedAt,
    null,
    hslFixture,
  );
  const initialPayload = buildWidgetV2Payload(
    baseFixture,
    liigaFixture,
    'prod',
    generatedAt,
  );
  let sourceState: 'initial' | 'unavailable' | 'recovered' = 'initial';
  await page.route('**/api/current/widget-v2?*', (route) =>
    sourceState === 'unavailable'
      ? route.fulfill({ status: 503, body: 'Service unavailable' })
      : route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify(sourceState === 'initial' ? initialPayload : recoveredPayload),
        })
  );
  await page.goto('/current/widget/');
  await expect(page.locator('[data-widget-root]')).toHaveAttribute('data-load-state', 'ready');
  await expect(page.locator('[data-section="hsl"]')).toHaveCount(0);
  sourceState = 'unavailable';
  await page.locator('[data-widget-refresh]').click();
  await expect(page.locator('[data-widget-root]')).toHaveAttribute('data-load-state', 'stale');
  sourceState = 'recovered';
  await page.locator('[data-widget-refresh]').click();
  await expect(page.locator('[data-widget-root]')).toHaveAttribute('data-load-state', 'ready');
  await expect(page.locator('[data-section="hsl"]')).toBeVisible();
  await expect(page.locator('[data-section="hsl"]')).toContainText('121');
  await expect(page.locator('[data-section="rates"]')).toHaveCount(0);
});

test('web widget rolls over, refreshes HSL independently and expires offline LIVE rows', async ({ page }) => {
  const start = Date.parse(hslFixture.fetchedAt);
  await page.clock.install({ time: new Date(start) });
  const departures = hslFixture.departures.slice(0, 2).map((departure, i) => ({
    ...departure, departureAt: new Date(start + (i ? 12 : 2) * 60_000).toISOString(),
  }));
  const initial = buildWidgetV2Payload(baseFixture, liigaFixture, 'prod', hslFixture.fetchedAt, null,
    { ...hslFixture, departures });
  initial.generatedAt = hslFixture.fetchedAt;
  let requests = 0;
  await page.route('**/api/current/widget-v2?*', (route) => {
    requests++;
    return requests === 1 ? route.fulfill({ json: initial }) : route.fulfill({ status: 503 });
  });
  await page.goto('/current/widget/');
  const hsl = page.locator('[data-section="hsl"]');
  await expect(hsl).toContainText('121');
  await page.clock.fastForward(125_000);
  await expect(hsl).toContainText('125');
  await expect(hsl).toContainText('SCHED');
  await expect(hsl).not.toContainText('121');
  await page.clock.fastForward(120_000);
  await expect(page.locator('[data-widget-root]')).toHaveAttribute('data-load-state', 'stale');
  expect(requests).toBe(2);
  await page.clock.fastForward(60_000);
  await expect(hsl).toContainText('STALE');
  await expect(hsl).not.toContainText('125');
  await expect(page.locator('[data-section="weather"]')).toBeVisible();
});

test('widget endpoints never cache transient 5xx responses', () => {
  expect(widgetResponseCacheControl(503)).toBe('no-store');
  expect(widgetV2CacheControl()).toBe('private, no-store');
});

test('v2 owns fallback in the Worker instead of exposing live countdowns to stale-on-error HTTP caching', () => {
  expect(widgetResponseCacheControl(200)).toContain('stale-if-error=86400');
  expect(widgetV2CacheControl()).toBe('private, no-store');
});

test('widget splits unsorted quarters across both Helsinki clock changes', () => {
  for (const [midnight, count] of [
    ['2026-03-28T22:00:00Z', 92],
    ['2026-10-24T21:00:00Z', 100],
  ] as const) {
    const start = Date.parse(midnight);
    const quarter = 900_000;
    const rows = Array.from({ length: count + 98 }, (_, index) => {
      const offset = index - 97;
      const ms = start + offset * quarter;
      return {
        startDate: new Date(ms).toISOString(),
        endDate: new Date(ms + quarter - 1).toISOString(),
        price: offset,
      };
    }).reverse();
    const before = summarizeWidgetElectricity(rows, new Date(start - 1));
    expect(before?.series).toHaveLength(96);
    expect(before?.price).toBe(-1);
    expect(before?.tomorrowAverage).toBe((count - 1) / 2);
    const after = summarizeWidgetElectricity(rows, new Date(start));
    expect(after?.series).toHaveLength(count);
    expect(after?.price).toBe(0);
    expect(after?.tomorrowAverage).toBeNull();
  }
});
