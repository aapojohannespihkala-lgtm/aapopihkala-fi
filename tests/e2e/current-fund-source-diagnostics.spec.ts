import { expect, test } from '@playwright/test';
import { diagnoseCurrentFundSource } from '../../functions/api/current/portfolio-source-diagnostics';

const isoDaysAgo = (days: number) =>
  new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10);
const navPayload = (date: string) => '{"isin":"SE0013801479","currency":"EUR"},"navInfo":{' +
  `"latestNav":{"date":"${date}","value":208.47},` +
  '"returns":[{"development":43.39,"period":"YEAR_5"}]}';

test('source probe never reports an outdated NAV as parsed', async () => {
  const response = await diagnoseCurrentFundSource(
    'storebrand-japan',
    (async () => new Response(navPayload(isoDaysAgo(30)), { status: 200 })) as typeof fetch,
    1000,
  );
  expect(await response.json()).toMatchObject({
    httpStatus: 200, matchedIsin: true, parsed: false, observedAt: null, populatedPeriods: 0,
  });
});

test('source probe reports only safe status and exact-ISIN parse coverage', async () => {
  // The parser refuses a NAV older than ten days, so the fixture must stay fresh.
  const observedAt = isoDaysAgo(1);
  const payload = navPayload(observedAt);
  const fakeFetch = async (_url: RequestInfo | URL, _init?: RequestInit) =>
    new Response(payload, { status: 200, headers: { 'Content-Length': String(payload.length) } });
  const result = await diagnoseCurrentFundSource(
    'storebrand-japan', fakeFetch as typeof fetch, 1000,
  );
  expect(result.status).toBe(200);
  const body = await result.json();
  expect(body).toMatchObject({
    id: 'storebrand-japan', source: 'www.nordnet.fi', httpStatus: 200,
    parsed: true, observedAt, populatedPeriods: 1,
  });
  expect(result.headers.get('cache-control')).toBe('no-store');
  expect(JSON.stringify(body)).not.toContain('208.47');
});

test('source probe records upstream HTTP failures without exposing response body', async () => {
  const response = await diagnoseCurrentFundSource(
    'nordnet-finland',
    (async () => new Response('challenge html secret marker', { status: 403 })) as typeof fetch,
    1000,
  );
  expect(response.status).toBe(200);
  const data = await response.json();
  expect(data).toMatchObject({
    id: 'nordnet-finland', httpStatus: 403, parsed: false, reason: 'http_error',
  });
  expect(JSON.stringify(data)).not.toContain('secret marker');
});

test('source probe refuses unknown fund IDs', async () => {
  const response = await diagnoseCurrentFundSource(
    'arbitrary-hostname.invalid', (async () => { throw Error('must not run'); }) as typeof fetch,
  );
  expect(response.status).toBe(400);
});
