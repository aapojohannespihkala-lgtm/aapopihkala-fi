import { expect, test } from '@playwright/test';
import { onRequestGet as getCompletePortfolio } from '../../functions/api/current/portfolio-complete';
import { onRequestGet as getResilientPortfolio } from '../../functions/api/current/portfolio-resilient';
import { onRequestGet } from '../../functions/api/current/portfolio-stable';

test('tries verified Nordic sources first and retries only missing portfolio rows', async () => {
  const originalFetch = globalThis.fetch;
  const requests: URL[] = [];
  const funds = [
    { id: 'handelsbanken-usa', slug: 'handelsbanken-usa-index', isin: 'SE0006800140' },
    { id: 'nordnet-finland', slug: 'nordnet-suomi-indeksi', isin: 'SE0005993102' },
    { id: 'storebrand-japan', slug: 'storebrand-japan-a-eur', isin: 'SE0013801479' },
  ];
  const opRows = {
    'op-asia-index': 'OP-Asia Index A',
    'op-europe-index': 'OP-Europe Index A',
    'op-world-index': 'OP-World Index A',
    'op-forest-owner': 'OP-Forest Owner B',
  };
  const navDate = new Date().toISOString().slice(0, 10);
  const returns = [
    'DAY_1', 'WEEK_1', 'MONTH_1', 'MONTH_3', 'MONTH_6', 'YTD', 'YEAR_1', 'YEAR_3', 'YEAR_5',
  ].map((period, index) => ({ period, development: index + 1 }));
  const chartDates = [
    '2020-09-01', '2021-09-01', '2022-09-01', '2023-09-01', '2024-09-01',
    '2025-09-01', '2026-03-01', '2026-08-01', '2026-09-07',
  ];
  let remedyAttempts = 0;

  globalThis.fetch = async (input) => {
    const url = new URL(String(input));
    requests.push(url);
    if (requests.length > 50) throw new Error('Worker subrequest budget spent');

    const fund = funds.find(({ slug }) => url.pathname.includes(slug));
    if (fund && ['www.nordnet.se', 'www.nordnet.fi'].includes(url.hostname)) {
      return Response.json({
        isin: fund.isin,
        currency: 'EUR',
        navInfo: { latestNav: { date: navDate, value: 123.45 }, returns },
      });
    }

    if (url.hostname.startsWith('query') && url.hostname.endsWith('finance.yahoo.com')) {
      if (url.pathname.endsWith('/REMEDY.HE') && ++remedyAttempts <= 2) {
        return new Response('temporary upstream failure', { status: 503 });
      }
      return Response.json({
        chart: { result: [{
          timestamp: chartDates.map((date) => Date.parse(date) / 1000),
          indicators: { quote: [{ close: [60, 70, 80, 90, 100, 110, 120, 130, 140] }] },
        }] },
      });
    }

    if (url.hostname === 'api.prod.nntech.io') return new Response(null, { status: 404 });

    if (url.hostname === 'www.op.fi') {
      const slug = url.pathname.split('/').at(-1);
      const label = opRows[slug as keyof typeof opRows];
      if (label) {
        const row = `${label} +1.00 % +2.00 % +3.00 % +4.00 % +5.00 % +6.00 %`;
        return new Response(
          `Accumulated profit (7.9) ${row} Yearly performance ${row} Key figures`
        );
      }
    }
    throw new Error(`Unexpected request: ${url}`);
  };

  try {
    const response = await onRequestGet();
    const data = await response.json();
    expect(response.status).toBe(200);
    expect(data.expected).toBe(19);
    expect(data.items).toHaveLength(19);
    expect(data.unavailable).toEqual([]);
    expect(data.source).toContain('verified public fund recovery');
    expect(requests.slice(0, 3).map(({ hostname }) => hostname)).toEqual([
      'www.nordnet.se', 'www.nordnet.fi', 'www.nordnet.fi',
    ]);
    expect(requests.filter(({ pathname }) => pathname.endsWith('/EUNL.DE'))).toHaveLength(1);
    expect(remedyAttempts).toBe(3);
    expect(requests.length).toBeLessThanOrEqual(50);

    for (const fund of funds) {
      const item = data.items.find(({ id }: { id: string }) => id === fund.id);
      expect(item).toMatchObject({ symbol: fund.isin, observedAt: navDate });
      expect(Object.values(item.changes)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('a full Yahoo document gives the same returns as its two used columns', async () => {
  const originalFetch = globalThis.fetch;
  // Eleven years of rows with a gap value; both documents describe the same closes.
  const start = Date.UTC(2015, 8, 1, 7) / 1000;
  const timestamp = Array.from({ length: 4_000 }, (_, index) => start + index * 86_400);
  const close = timestamp.map((_, index) => (index % 97 === 5 ? null : 50 + index / 40));
  const expectedYear5 = (() => {
    const latest = new Date(timestamp.at(-1)! * 1000);
    const target = new Date(latest);
    target.setUTCFullYear(target.getUTCFullYear() - 5);
    let reference = 0;
    timestamp.forEach((stamp, index) => {
      if (stamp * 1000 <= target.getTime() && close[index] !== null) reference = close[index]!;
    });
    return (close.at(-1)! / reference - 1) * 100;
  })();
  const full = { chart: { result: [{ meta: { symbol: 'X' }, timestamp, indicators: {
    quote: [{ open: close, close, volume: close }], adjclose: [{ adjclose: timestamp.map(() => 1) }],
  } }], error: null } };
  const hosts: string[] = [];
  const load = async (body: string) => {
    globalThis.fetch = async (input) => {
      const url = new URL(String(input));
      hosts.push(url.hostname);
      return url.hostname.endsWith('finance.yahoo.com') ? new Response(body) : new Response(null, { status: 404 });
    };
    const data = await (await getResilientPortfolio({ only: new Set(['btc', 'nordnet-finland']) })).json();
    return data.items as Array<{ id: string; observedAt: string; changes: Record<string, number> }>;
  };
  try {
    const compact = await load(JSON.stringify(full));
    // Extra whitespace disables the column shortcut and uses the complete document.
    const complete = await load(JSON.stringify(full, null, 1));
    expect(compact).toHaveLength(2);
    expect(compact).toEqual(complete);
    expect(compact[0].observedAt).toBe(new Date(timestamp.at(-1)! * 1000).toISOString().slice(0, 10));
    expect(compact[0].changes.year5).toBeCloseTo(expectedYear5, 8);
    // Complete rows need nothing from the fallback source.
    expect(hosts).not.toContain('api.prod.nntech.io');
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('OP pages are downloaded once and still give the unit value for 1D and 1W', async () => {
  const originalFetch = globalThis.fetch;
  const now = new Date();
  const day = (offset: number) => new Date(now.getTime() - offset * 86_400_000);
  const short = `${day(1).getUTCDate()}.${day(1).getUTCMonth() + 1}`;
  const long = (offset: number) => {
    const [y, m, d] = day(offset).toISOString().slice(0, 10).split('-');
    return `${d}.${m}.${y}`;
  };
  const isins = { 'op-asia': ['FI4000029491', 'OP-Asia Index A'], 'op-europe': ['FI4000029301', 'OP-Europe Index A'], 'op-world': ['FI4000261128', 'OP-World Index A'], 'op-forest': ['FI4000108436', 'OP-Forest Owner B'] };
  const investing = { 'op-aasia': 'FI4000029491', 'op-eurooppa': 'FI4000029301', 'fi4000261128': 'FI4000261128' };
  const opRequests: string[] = [];
  const requested: string[] = [];
  globalThis.fetch = async (input) => {
    const url = new URL(String(input));
    requested.push(decodeURIComponent(url.href));
    if (url.hostname === 'www.op.fi') {
      opRequests.push(url.pathname);
      const [isin, label] = Object.entries(isins).find(([slug]) => url.pathname.includes(slug))![1];
      const row = `${label} +1.00 % +2.00 % +3.00 % +4.00 % +5.00 % +6.00 %`;
      return new Response(`ISIN ${isin} Unit value (${short}.) 121,00 EUR Accumulated profit (${short}) ${row} Yearly performance ${row} Key figures`);
    }
    if (url.hostname === 'fi.investing.com') {
      const isin = Object.entries(investing).find(([slug]) => url.pathname.includes(slug))?.[1];
      if (isin) return new Response(`ISIN: ${isin}\n${long(2)} | 120,000 | 1\n${long(8)} | 110,000 | 1\n`);
    }
    return new Response(null, { status: 404 });
  };
  try {
    const data = await (await getCompletePortfolio()).json();
    const world = data.items.find(({ id }: { id: string }) => id === 'op-world-index-a');
    expect(world.changes.today).toBeCloseTo((121 / 120 - 1) * 100, 8);
    expect(world.changes.week1).toBeCloseTo((121 / 110 - 1) * 100, 8);
    expect(new Set(opRequests).size).toBe(4);
    expect(opRequests).toHaveLength(4);

    // The same unit value needs no new history request for six hours.
    const historyRequests = () => requested.filter((url) =>
      /op-aasia-indeksi|op-eurooppa-indeksi|fi4000261128/.test(url)).length;
    const loadAgain = async (previous: Record<string, unknown>) => {
      requested.length = 0;
      const again = await (await getCompletePortfolio({ previous })).json();
      return again.items.find(({ id }: { id: string }) => id === 'op-world-index-a');
    };
    expect((await loadAgain(data)).changes).toEqual(world.changes);
    expect(historyRequests()).toBe(0);

    const hoursAgo = (hours: number) => new Date(Date.now() - hours * 3_600_000).toISOString();
    await loadAgain({ ...data, opShortCheckedAt: hoursAgo(7) });
    expect(historyRequests()).toBeGreaterThanOrEqual(3);

    // A different unit value or an estimated return is never reused.
    const altered = (change: Record<string, unknown>) => ({ ...data, items: data.items.map(
      (item: { id: string }) => (item.id.startsWith('op-') ? { ...item, ...change } : item),
    ) });
    await loadAgain(altered({ price: 100 }));
    expect(historyRequests()).toBeGreaterThanOrEqual(3);
    await loadAgain(altered({ estimatedPeriods: ['today'] }));
    expect(historyRequests()).toBeGreaterThanOrEqual(3);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
