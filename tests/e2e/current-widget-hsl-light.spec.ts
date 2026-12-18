import { expect, test } from '@playwright/test';
import { fetchWidgetHslData } from '../../functions/api/current/widget-hsl';

test('Widget HSL keeps realtime and scheduled departures without loading vehicle positions', async () => {
  const calls: string[] = [];
  let query = '';
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input, init) => {
    const url = String(input);
    calls.push(url);
    if (!url.startsWith('https://api.digitransit.fi/')) {
      return new Response(null, { status: 500 });
    }
    query = JSON.parse(String(init?.body)).query;
    const departure = { serviceDay: 1797465600, scheduledDeparture: 32400,
      realtimeDeparture: 32520, realtime: true, headsign: 'Matinkylä',
      trip: { route: { shortName: '121' } } };
    return Response.json({ data: { stops: [{ code: 'E3239',
      stoptimesWithoutPatterns: [departure, { ...departure, scheduledDeparture: 33000,
        realtime: false, trip: { route: { shortName: '125' } } },
        { ...departure, trip: { route: { shortName: '999' } } }] }] } });
  };
  try {
    const snapshot = await fetchWidgetHslData({
      request: new Request('https://example.test/api/current/widget-v2'),
      apiKey: 'test-key',
    });
    expect(snapshot?.departures.map(({route,headsign,departureAt,realtime}) => ({route,headsign,departureAt,realtime}))).toEqual([
      { route: '121', headsign: 'Matinkylä', departureAt: new Date(1797498120000).toISOString(), realtime: true },
      { route: '125', headsign: 'Matinkylä', departureAt: new Date(1797498600000).toISOString(), realtime: false },
    ]);
    expect(calls).toHaveLength(1);
    expect(query).not.toContain('directionId');
    expect(query).not.toContain('stoptimes {');
  } finally {
    globalThis.fetch = originalFetch;
  }
});
