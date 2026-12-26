// Keeps one small, verified 3M Euribor observation for the widget.
//
// The full markets feed needs several slow sources, and a cold widget refresh
// shares the Worker's connection and subrequest limits with the portfolio feed.
// Reading a fallback only after that chain has failed can therefore fail too.
// The saved observation is read first and used only when no live one arrives.

type RatesCache = {
  match(request: Request): Promise<Response | undefined>;
  put(request: Request, response: Response): Promise<void>;
};

// Tells where the rate came from: live, recent (received within three hours),
// observation (no history yet), saved (source failed) or unavailable.
export const RATES_SOURCE_HEADER = 'X-Widget-Rates';

export type EuriborObservation = { value: number; observedAt: string };

type RatesPayload = {
  items: Array<{ id: 'euribor-3m' } & EuriborObservation>;
  series: Array<{ id: 'euribor-3m'; change1y?: number; points: EuriborObservation[] }>;
};

const DAY_MS = 24 * 60 * 60 * 1000;
// Euribor is published on TARGET days only. Around Easter and Christmas the gap
// between two published observations is up to about six days, so three days from
// the last fetch is too short. Older than ten days is a source fault, not a holiday.
export const RATES_MAX_OBSERVATION_AGE_DAYS = 10;
// A saved observation is dated and safe to show; do not hold the widget for more.
export const RATES_WAIT_WITH_SAVED_MS = 3_500;
// With nothing saved, wait this long for the year-ago history before showing the
// already received observation alone.
export const RATES_WAIT_WITH_OBSERVATION_MS = 5_500;

// Euribor changes once per TARGET day. A rate received from its source this
// recently is not requested again, which leaves room for the other sources.
export const RATES_RECHECK_MS = 3 * 60 * 60 * 1000;
const RECEIVED_AT_HEADER = 'X-Rates-Received-At';

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const isNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value);

const isUsableObservation = (value: unknown, now: number): value is EuriborObservation => {
  if (!isRecord(value) || !isNumber(value.value)) return false;
  if (typeof value.observedAt !== 'string' || !/^\d{4}-\d{2}-\d{2}/.test(value.observedAt)) return false;
  const age = now - Date.parse(value.observedAt);
  return age > -DAY_MS && age <= RATES_MAX_OBSERVATION_AGE_DAYS * DAY_MS;
};

const fromObservation = ({ value, observedAt }: EuriborObservation): RatesPayload => ({
  items: [{ id: 'euribor-3m', value, observedAt }],
  series: [],
});

// Only the fields that the rates card reads are kept.
const compactRates = (body: unknown, now: number): RatesPayload | null => {
  if (!isRecord(body) || !Array.isArray(body.items)) return null;
  const item: unknown = body.items.find((entry) => isRecord(entry) && entry.id === 'euribor-3m');
  if (!isUsableObservation(item, now)) return null;
  const payload = fromObservation(item);
  const series: unknown = Array.isArray(body.series)
    ? body.series.find((entry) => isRecord(entry) && entry.id === 'euribor-3m')
    : undefined;
  if (isRecord(series) && Array.isArray(series.points)) {
    const first: unknown = series.points.find((point) => isRecord(point) && isNumber(point.value));
    if (isRecord(first) && isNumber(first.value)) {
      payload.series.push({
        id: 'euribor-3m',
        ...(isNumber(series.change1y) ? { change1y: series.change1y } : {}),
        points: [{ value: first.value, observedAt: String(first.observedAt ?? '') }],
      });
    }
  }
  return payload;
};

const observedAtMs = (payload: RatesPayload) => Date.parse(payload.items[0].observedAt);
const improves = (next: RatesPayload, previous: RatesPayload | null) =>
  !previous ||
  observedAtMs(next) > observedAtMs(previous) ||
  (observedAtMs(next) === observedAtMs(previous) &&
    (next.items[0].value !== previous.items[0].value || next.series.length > previous.series.length));

export const widgetRatesLoader = (
  request: Request,
  loadMarkets: (onEuribor: (observation: EuriborObservation) => void) => Promise<Response>,
  cache: RatesCache | undefined,
  waitUntil?: (promise: Promise<unknown>) => void,
  // The markets feed's own last-known-good entry, used until a rates entry exists.
  marketsKey?: Request,
  waits = { saved: RATES_WAIT_WITH_SAVED_MS, observation: RATES_WAIT_WITH_OBSERVATION_MS },
) => {
  const url = new URL(request.url);
  // Smoke checks must see the real upstream result.
  const store = url.searchParams.has('live_smoke') ? undefined : cache;
  const key = new Request(new URL('/_widget-cache/rates-v1', url));

  const readSaved = async (onFound: (fromMarkets: boolean, receivedAt: number) => void): Promise<RatesPayload | null> => {
    for (const candidate of marketsKey ? [key, marketsKey] : [key]) {
      try {
        const saved = await store?.match(candidate);
        const payload = saved?.ok ? compactRates(await saved.json(), Date.now()) : null;
        if (payload) {
          const stamp = saved?.headers.get(candidate === marketsKey ? 'X-Current-Cached-At' : RECEIVED_AT_HEADER);
          // Without its history a rate is shown but checked again at once.
          onFound(candidate === marketsKey, payload.series.length ? Date.parse(stamp ?? '') : NaN);
          return payload;
        }
      } catch {
        // The cache is a resilience layer only.
      }
    }
    return null;
  };

  return async (): Promise<Response> => {
    let observed: RatesPayload | null = null;
    let copyNeeded = false;
    let receivedAt = NaN;
    let confirmed = false;
    // Read before any source request can use up the shared limits.
    const saved = await readSaved((fromMarkets, stamp) => {
      copyNeeded = fromMarkets;
      receivedAt = stamp;
    });
    const sinceReceived = Date.now() - receivedAt;
    if (saved && sinceReceived >= 0 && sinceReceived < RATES_RECHECK_MS) {
      return Response.json(saved, { headers: { [RATES_SOURCE_HEADER]: 'recent' } });
    }

    const live = (async (): Promise<RatesPayload | null> => {
      let payload: RatesPayload | null = null;
      try {
        const response = await loadMarkets((observation) => {
          if (isUsableObservation(observation, Date.now())) observed = fromObservation(observation);
        });
        if (response.ok) payload = compactRates(await response.json(), Date.now());
        // Only a complete rate from the source itself postpones the next check.
        confirmed = Boolean(payload?.series.length);
      } catch {
        // The directly received or saved observation can still be used.
      }
      return payload ?? observed;
    })();
    const saving = live.then(async (payload) => {
      const next = payload && improves(payload, saved) ? payload : saved;
      // Copy an observation found in the markets entry too: that one expires sooner.
      if (!store || !next || (next === saved && !copyNeeded && !confirmed)) return;
      await store.put(key, Response.json(next, { headers: {
        'Cache-Control': `public, max-age=${RATES_MAX_OBSERVATION_AGE_DAYS * DAY_MS / 1000}`,
        ...(confirmed ? { [RECEIVED_AT_HEADER]: new Date().toISOString() } : {}),
      } }));
    }).catch(() => undefined);
    waitUntil?.(saving);

    const within = async (ms: number) => {
      let timer: ReturnType<typeof setTimeout> | undefined;
      try {
        return await Promise.race([
          live,
          new Promise<null>((resolve) => { timer = setTimeout(() => resolve(null), ms); }),
        ]);
      } finally {
        clearTimeout(timer);
      }
    };

    let result: RatesPayload | null;
    // An unchanged rate that the source has just confirmed is live, not a fallback.
    let source = 'live';
    if (saved) {
      const fresh = await within(waits.saved) ?? observed;
      result = fresh && improves(fresh, saved) ? fresh : saved;
      if (!fresh || observedAtMs(fresh) < observedAtMs(saved)) source = 'saved';
    } else {
      result = await within(waits.observation) ?? observed ?? await live;
    }
    if (!result) source = 'unavailable';
    else if (result === observed) source = 'observation';
    return Response.json(result ?? { error: 'market_data_unavailable' }, {
      status: result ? 200 : 502,
      headers: { [RATES_SOURCE_HEADER]: source },
    });
  };
};
