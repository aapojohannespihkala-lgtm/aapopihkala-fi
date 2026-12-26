import { onRequestGet as getElectricityMonthResponse } from './electricity-month';
import { fetchLiigaResponse } from './liiga';
import { fetchWidgetHslData, freshHsl, type WidgetHslData } from './widget-hsl';
import { onRequestGet as getWidgetResponse, WIDGET_WEATHER_SOURCE } from './widget';

type Tone = 'neutral' | 'positive' | 'negative' | 'accent';
type WidgetSpan = 'full' | 'half';
type WidgetLayout = 'stack' | 'split';
type WidgetRow = {
  label: string;
  value: string;
  tone?: Tone;
  secondary?: string;
  countdownTargetMs?: number;
};
type WidgetColumn = { label: string; value: string; tone?: Tone };

export type WidgetSection = {
  id: string;
  index: string;
  label: string;
  primary: string;
  secondary?: string;
  detail?: string;
  tone?: Tone;
  span?: WidgetSpan;
  layout?: WidgetLayout;
  observedAt?: string;
  fetchedAt?: string;
  countdownTargetMs?: number;
  rows?: WidgetRow[];
  columns?: WidgetColumn[];
  bars?: number[];
};

type WidgetTheme = {
  background: string;
  panel: string;
  foreground: string;
  muted: string;
  line: string;
  accent: string;
  positive: string;
  negative: string;
};

type WidgetLayouts = { compact: string[]; medium: string[]; large: string[] };

export type WidgetV2Payload = {
  schemaVersion: 2;
  minEngineVersion: 2;
  channel: 'prod' | 'dev';
  generatedAt: string;
  title: string;
  pageUrl: string;
  theme: WidgetTheme;
  layouts: WidgetLayouts;
  sections: WidgetSection[];
};

type BaseWidgetData = {
  updated?: unknown;
  weather?: unknown;
  electricity?: unknown;
  markets?: unknown;
  rates?: unknown;
};

type ElectricityMonthData = {
  average?: unknown;
};

type LiigaData = {
  generatedAt?: unknown;
  ilvesStanding?: unknown;
  liveIlvesGame?: unknown;
  nextIlvesGame?: unknown;
  lastIlvesGame?: unknown;
};

type SolarData = {
  sunrise: string;
  sunset: string;
  daylight: string;
};

type SolarForecastResponse = {
  daily?: {
    sunrise?: unknown;
    sunset?: unknown;
  };
};

type WidgetV2Context = {
  request: Request;
  loadHsl?: () => Promise<WidgetHslData | null>;
  loadPortfolioResponse?: () => Promise<Response>;
  loadMarketsResponse?: () => Promise<Response>;
  env?: {
    DIGITRANSIT_API_KEY?: string;
  };
};

const PROD_THEME: WidgetTheme = {
  background: '#1D2A35',
  panel: '#22323E',
  foreground: '#EEF2F4',
  muted: '#AAB4BC',
  line: '#64717B',
  accent: '#DCE4E8',
  positive: '#15967F',
  negative: '#C45F6C',
};
const DEV_THEME: WidgetTheme = { ...PROD_THEME };

const PROD_LAYOUTS: WidgetLayouts = {
  compact: ['weather', 'electricity', 'markets', 'rates'],
  medium: ['weather', 'electricity', 'markets', 'rates'],
  large: ['weather', 'electricity', 'markets', 'hsl', 'rates', 'liiga'],
};
const DEV_LAYOUTS: WidgetLayouts = { ...PROD_LAYOUTS };

const SOLAR_TIMEOUT_MS = 4_000;

// The Worker owns both the 90-second fast path and the longer private fallback.
// Do not let an HTTP cache serve raw countdowns or stale-on-error responses.
export const widgetV2CacheControl = () => 'private, no-store';

const asRecord = (value: unknown): Record<string, unknown> | null =>
  value !== null && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown>
    : null;

const finiteNumber = (value: unknown): number | null =>
  typeof value === 'number' && Number.isFinite(value) ? value : null;

const stringValue = (value: unknown): string | null =>
  typeof value === 'string' && value.trim().length > 0 ? value.trim() : null;

const toneFor = (value: number | null): Tone =>
  value === null || value === 0 ? 'neutral' : value > 0 ? 'positive' : 'negative';

const formatCompactPrice = (value: number | null) =>
  value === null ? '--.--' : value.toFixed(2);

const formatTemperature = (value: number | null) =>
  value === null ? '--.-°C' : `${value.toFixed(1)}°C`;

const formatDegree = (value: number | null) =>
  value === null ? '--°' : `${Math.round(value)}°`;

const formatPrice = (value: number | null) =>
  value === null ? '--.-- c/kWh' : `${value.toFixed(2)} c/kWh`;

const formatEuroPrice = (value: number | null) =>
  value === null ? null : `${value.toFixed(2)} €`;

const formatPercent = (value: number | null, signed = false, digits = 2) => {
  if (value === null) return '--';
  const sign = signed && value > 0 ? '+' : '';
  return `${sign}${value.toFixed(digits)}%`;
};

const readJson = async <T>(response: Response): Promise<T | null> => {
  if (!response.ok) return null;
  try {
    return await response.json() as T;
  } catch {
    return null;
  }
};

const formatSolarClock = (value: string) => {
  const match = value.match(/T(\d{2}:\d{2})/);
  return match?.[1] ?? null;
};

const readClockMinutes = (value: string) => {
  const match = value.match(/T(\d{2}):(\d{2})/);
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
};

const formatDaylightLength = (sunrise: string, sunset: string) => {
  const start = readClockMinutes(sunrise);
  const end = readClockMinutes(sunset);
  if (start === null || end === null) return null;

  const duration = end >= start ? end - start : end + 24 * 60 - start;
  const hours = Math.floor(duration / 60);
  const minutes = duration % 60;
  return `${hours}H${String(minutes).padStart(2, '0')}M`;
};

export const buildWidgetSolarUrl = () => {
  const params = new URLSearchParams({
    latitude: String(WIDGET_WEATHER_SOURCE.latitude),
    longitude: String(WIDGET_WEATHER_SOURCE.longitude),
    timezone: WIDGET_WEATHER_SOURCE.timeZone,
    forecast_days: '1',
    daily: 'sunrise,sunset',
  });
  return `${WIDGET_WEATHER_SOURCE.apiUrl}?${params.toString()}`;
};

const fetchSolarData = async (): Promise<SolarData | null> => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), SOLAR_TIMEOUT_MS);

  try {
    const response = await fetch(buildWidgetSolarUrl(), {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    const data = await readJson<SolarForecastResponse>(response);
    const sunriseRaw = Array.isArray(data?.daily?.sunrise)
      ? stringValue(data.daily.sunrise[0])
      : null;
    const sunsetRaw = Array.isArray(data?.daily?.sunset)
      ? stringValue(data.daily.sunset[0])
      : null;
    if (!sunriseRaw || !sunsetRaw) return null;

    const sunrise = formatSolarClock(sunriseRaw);
    const sunset = formatSolarClock(sunsetRaw);
    const daylight = formatDaylightLength(sunriseRaw, sunsetRaw);
    if (!sunrise || !sunset || !daylight) return null;
    return { sunrise, sunset, daylight };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
};

const weatherColumns = (value: unknown): WidgetColumn[] => {
  if (!Array.isArray(value)) return [];

  return value.flatMap((raw) => {
    const item = asRecord(raw);
    if (!item) return [];
    const time = stringValue(item.time);
    const temperature = finiteNumber(item.temperature);
    if (!time || temperature === null) return [];
    return [{ label: time, value: formatDegree(temperature) }];
  }).slice(0, 6);
};

const weatherForecastDetail = (items: WidgetColumn[]) =>
  items.length === 0
    ? ''
    : `FORECAST ${items.map((item) => `${item.label}=${item.value}`).join('|')}`;

const buildWeatherSection = (
  value: unknown,
  solar: SolarData | null,
  fetchedAt?: string,
): WidgetSection | null => {
  const weather = asRecord(value);
  if (!weather) return null;
  const temperature = finiteNumber(weather.temperature);
  const low = finiteNumber(weather.min);
  const high = finiteNumber(weather.max);
  const location = stringValue(weather.location);
  const condition = stringValue(weather.condition);
  const observedAt = stringValue(weather.observedAt);
  if (temperature === null && low === null && high === null) return null;
  const range = low === null && high === null ? '' : `${formatDegree(low)} / ${formatDegree(high)}`;
  const weatherDetail = [condition, range].filter(Boolean).join(' / ');
  const solarDetail = solar
    ? `↑${solar.sunrise} ↓${solar.sunset} ☀${solar.daylight}`
    : '';
  const forecastColumns = weatherColumns(weather.forecast);
  const forecastDetail = weatherForecastDetail(forecastColumns);
  const detail = [weatherDetail, solarDetail, forecastDetail].filter(Boolean).join('\n');
  const weatherRows: WidgetRow[] = [];
  if (low !== null) weatherRows.push({ label: 'LOW', value: formatDegree(low) });
  if (high !== null) weatherRows.push({ label: 'HIGH', value: formatDegree(high) });

  return {
    id: 'weather',
    index: '01',
    label: 'WEATHER',
    primary: formatTemperature(temperature),
    secondary: location ?? undefined,
    detail: detail || undefined,
    span: 'full',
    layout: 'stack',
    observedAt: observedAt ?? undefined,
    fetchedAt,
    rows: weatherRows,
    columns: forecastColumns,
  };
};

const hourlyBars = (value: unknown): number[] => {
  if (!Array.isArray(value)) return [];
  const prices = value
    .map(finiteNumber)
    .filter((price): price is number => price !== null);
  if (prices.length === 0) return [];

  const hourly: number[] = [];
  for (let index = 0; index < prices.length; index += 4) {
    const chunk = prices.slice(index, index + 4);
    if (chunk.length === 0) continue;
    hourly.push(chunk.reduce((sum, price) => sum + price, 0) / chunk.length);
  }
  if (hourly.length === 0) return [];

  const low = Math.min(...hourly);
  const high = Math.max(...hourly);
  if (high === low) return hourly.map(() => 0.5);

  return hourly.slice(0, 32).map((price) => (price - low) / (high - low));
};

const buildElectricitySection = (
  value: unknown,
  monthAverage: number | null,
  fetchedAt?: string,
): WidgetSection | null => {
  const electricity = asRecord(value);
  if (!electricity) return null;
  const price = finiteNumber(electricity.price);
  const average = finiteNumber(electricity.average);
  const tomorrowAverage = finiteNumber(electricity.tomorrowAverage);
  const low = finiteNumber(electricity.low);
  const high = finiteNumber(electricity.high);
  if ([price, average, low, high].every((item) => item === null)) return null;
  return {
    id: 'electricity',
    index: '02',
    label: 'ELECTRICITY',
    primary: formatPrice(average),
    secondary: 'DAY AVG / TODAY',
    detail: [
      `LOW ${formatCompactPrice(low)}  HIGH ${formatCompactPrice(high)}`,
      `TOMORROW AVG ${formatCompactPrice(tomorrowAverage)}`,
      `MONTH AVG ${formatCompactPrice(monthAverage)}`,
    ].join('\n'),
    span: 'full',
    layout: 'split',
    fetchedAt,
    bars: hourlyBars(electricity.series),
    rows: price === null ? [] : [{ label: 'NOW', value: formatPrice(price) }],
  };
};

const renderMarketSource = (source: unknown): string | null => {
  const metadata = asRecord(source);
  if (!metadata) return null;
  const symbol = stringValue(metadata.symbol);
  const observedAt = stringValue(metadata.observedAt);
  const estimated = metadata.estimated === true;
  const detail = asRecord(metadata.detail);
  const label = [symbol, observedAt].filter(Boolean).join(' / ');
  if (!estimated) return label || null;
  if (!detail) return '≈ ESTIMATE / ' + (label || 'SOURCE NOT VERIFIED');
  const sourcePeriod = stringValue(detail.sourcePeriod)?.toUpperCase() ?? '?';
  const sourceReturn = finiteNumber(detail.sourceReturnPercent);
  const sourceDays = finiteNumber(detail.sourceDays);
  const targetDays = finiteNumber(detail.targetDays);
  const sourceAge = finiteNumber(detail.sourceAgeDays);
  const method = stringValue(detail.method);
  return [
    '≈ ' + sourcePeriod,
    sourceReturn === null ? '' : formatPercent(sourceReturn, true, 2),
    sourceDays === null || targetDays === null ? '' :
      sourceDays + 'D→' + targetDays + 'D',
    method === 'compound-3m-over-91-days' ? '3M COMPOUND' : 'GEOMETRIC',
    label,
    sourceAge === null ? '' : 'AGE ' + sourceAge + 'D',
  ].filter(Boolean).join(' / ');
};

const marketRow = (label: string, value: unknown, provenance?: unknown): WidgetRow => {
  const number = finiteNumber(value);
  const source = asRecord(provenance);
  const estimated = number !== null && source?.estimated === true;
  const secondary = renderMarketSource(provenance);
  return {
    label,
    value: (estimated ? '≈' : '') + formatPercent(number, true, 2),
    tone: toneFor(number),
    ...(secondary ? { secondary } : {}),
  };
};

const marketEstimateCount = (
  counts: Record<string, unknown> | null,
  period: string,
): { estimated: number; total: number } | null => {
  const raw = asRecord(counts?.[period]);
  const estimated = finiteNumber(raw?.estimated);
  const total = finiteNumber(raw?.total);
  if (estimated === null || total === null || estimated > total || estimated < 0) return null;
  return { estimated, total };
};

const buildMarketsSection = (value: unknown, fetchedAt?: string): WidgetSection | null => {
  const markets = asRecord(value);
  if (!markets) return null;
  const median = finiteNumber(markets.median);
  const month1Median = finiteNumber(markets.month1Median);
  const year1Median = finiteNumber(markets.year1Median);
  const observedAt = stringValue(markets.observedAt);
  const remedyPrice = formatEuroPrice(finiteNumber(markets.remedyPrice));
  const counts = asRecord(markets.estimatedCounts);
  const selected = asRecord(markets.selectedSources);
  const oneDay = marketEstimateCount(counts, 'today');
  const oneMonth = marketEstimateCount(counts, 'month1');
  const oneYear = marketEstimateCount(counts, 'year1');
  const formatMedian = (value: number | null, estimateCount: { estimated: number; total: number } | null) =>
    (value !== null && estimateCount && estimateCount.estimated > 0 ? '≈' : '') +
      formatPercent(value, true, 2);
  const rows = [
    marketRow('WORLD', markets.world, selected?.world),
    marketRow('USA', markets.usa, selected?.usa),
    marketRow('FINLAND', markets.finland, selected?.finland),
    marketRow('BTC / EUR', markets.btcEur, selected?.btcEur),
    marketRow(['REMEDY', remedyPrice].filter(Boolean).join(' '), markets.remedy, selected?.remedy),
  ];
  if (median === null && rows.every((row) => row.value === '--')) return null;
  const longerMedians = [
    '1M ' + formatMedian(month1Median, oneMonth),
    '1Y ' + formatMedian(year1Median, oneYear),
  ].join('  ·  ');
  const estimationInfo: string[] = [];
  for (const [period, count] of Object.entries({
    '1D': oneDay, '1M': oneMonth, '1Y': oneYear,
  })) {
    if (count && count.estimated > 0) {
      estimationInfo.push(period + ' MEDIAN: ' + count.estimated + '/' + count.total +
        ' SOURCE-BASED ESTIMATES');
    }
  }
  const unresolvedSelected = Array.isArray(markets.unresolvedSelected)
    ? markets.unresolvedSelected.filter((key): key is string => typeof key === 'string') : [];
  return {
    id: 'markets',
    index: '03',
    label: 'MARKETS',
    primary: formatMedian(median, oneDay),
    secondary: '1D / MEDIAN',
    detail: [longerMedians, ...estimationInfo,
      ...(unresolvedSelected.length ? ['SOURCE GAPS: ' + unresolvedSelected.join(', ')] : [])]
      .join('\n'),
    tone: toneFor(median),
    span: 'full',
    layout: 'split',
    observedAt: observedAt ?? undefined,
    fetchedAt,
    rows,
  };
};


const timestampOf = (value: string) => {
  const timestamp = new Date(value).getTime();
  return Number.isFinite(timestamp) ? timestamp : null;
};

const hslClock = (value: string) => {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return '--:--';
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Europe/Helsinki',
  }).format(date);
};

const compactHslDestination = (value: string) => {
  const normalized = value.trim().toUpperCase();
  if (normalized.includes('TAPIOLA')) return 'TAPIOLA';
  if (normalized.includes('KAMPPI')) return 'KAMPPI';
  return normalized;
};

const hslRouteLabel = (route: string, headsign: string) =>
  [route, compactHslDestination(headsign)].filter(Boolean).join(' / ');

const hslCountdown = (departureAt: string, now: number) => {
  const departure = timestampOf(departureAt);
  if (departure === null) return null;
  const delta = departure - now;
  if (delta <= 0) return null;
  return `${Math.ceil(delta / 60_000)} MIN`;
};

export const unavailableHsl = (detail = 'STALE'): WidgetSection => ({
  id: 'hsl', index: '04', label: 'HSL', primary: '--', detail,
  tone: 'neutral', span: 'full', layout: 'split', rows: [],
});

export const buildHslSection = (
  data: WidgetHslData | null,
  generatedAt: string
): WidgetSection | null => {
  if (!data) return null;
  const generatedTimestamp = timestampOf(generatedAt) ?? Date.now();
  const upcoming = data.departures
    .map((departure) => ({
      ...departure,
      timestamp: timestampOf(departure.departureAt),
      countdown: hslCountdown(departure.departureAt, generatedTimestamp),
    }))
    .filter(
      (departure): departure is typeof departure & { timestamp: number; countdown: string } =>
        departure.timestamp !== null && departure.countdown !== null
    )
    .sort((a, b) => a.timestamp - b.timestamp)
    .slice(0, 6);

  const next = upcoming[0];
  if (!next) return null;

  return {
    id: 'hsl',
    index: '04',
    label: 'HSL',
    primary: next.countdown,
    secondary: hslRouteLabel(next.route, next.headsign),
    detail: `${hslClock(next.departureAt)} / ${next.realtime ? 'LIVE' : 'SCHED'}`,
    tone: next.realtime ? 'accent' : 'neutral',
    span: 'full',
    layout: 'split',
    fetchedAt: data.fetchedAt,
    countdownTargetMs: next.timestamp,
    rows: upcoming.map((departure) => ({
      label: departure.route,
      value: hslClock(departure.departureAt),
      tone: departure.realtime ? 'accent' : 'neutral',
      secondary: hslRouteLabel(departure.route, departure.headsign),
      countdownTargetMs: departure.timestamp,
    })),
  };
};

const buildRatesSection = (
  value: unknown,
  index = '04',
  fetchedAt?: string,
): WidgetSection | null => {
  const rates = asRecord(value);
  if (!rates) return null;
  const current = finiteNumber(rates.euribor3m);
  const yearAgo = finiteNumber(rates.yearAgo);
  const observedAt = stringValue(rates.observedAt);
  if (current === null && yearAgo === null) return null;
  return {
    id: 'rates',
    index,
    label: 'RATES',
    primary: formatPercent(current, false, 2),
    secondary: '3M EURIBOR',
    detail: `1Y AGO ${formatPercent(yearAgo, false, 2)}`,
    span: 'half',
    layout: 'stack',
    observedAt: observedAt ?? undefined,
    fetchedAt,
  };
};

const helsinkiDateTime = (value: unknown) => {
  const dateString = stringValue(value);
  if (!dateString) return null;
  const date = new Date(dateString);
  if (!Number.isFinite(date.getTime())) return null;
  const parts = new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Europe/Helsinki',
  }).formatToParts(date);
  const part = (type: string) =>
    parts.find((item) => item.type === type)?.value ?? '';
  return `${part('weekday').toUpperCase()} ${part('day')} ${part('hour')}:${part('minute')}`.trim();
};

const formatLiigaGameClock = (value: unknown) => {
  const seconds = finiteNumber(value);
  if (seconds === null || seconds < 0) return null;

  const totalSeconds = Math.floor(seconds);
  const minutes = Math.floor(totalSeconds / 60);
  return `${minutes}:${String(totalSeconds % 60).padStart(2, '0')}`;
};

const buildLiigaSection = (value: unknown, index = '05'): WidgetSection | null => {
  const liiga = asRecord(value);
  if (!liiga) return null;
  const standing = asRecord(liiga.ilvesStanding);
  const live = asRecord(liiga.liveIlvesGame);
  const next = asRecord(liiga.nextIlvesGame);
  const last = asRecord(liiga.lastIlvesGame);
  const observedAt = stringValue(liiga.generatedAt);

  if (live) {
    const home = stringValue(live.homeTeam) ?? '--';
    const away = stringValue(live.awayTeam) ?? '--';
    const homeGoals = finiteNumber(live.homeGoals);
    const awayGoals = finiteNumber(live.awayGoals);
    const gameClock = formatLiigaGameClock(live.gameTime);
    return {
      id: 'liiga',
      index,
      label: 'LIIGA',
      primary: homeGoals !== null && awayGoals !== null ? `${homeGoals.toFixed(0)}-${awayGoals.toFixed(0)}` : 'LIVE',
      secondary: `${home.toUpperCase()} - ${away.toUpperCase()} · LIVE${gameClock ? ` ${gameClock}` : ''}`,
      tone: 'accent',
      span: 'half',
      layout: 'stack',
      observedAt: observedAt ?? undefined,
      rows: [],
    };
  }

  const rank = finiteNumber(standing?.rank);
  const totalTeams = finiteNumber(standing?.totalTeams);
  const nextHome = stringValue(next?.homeTeam);
  const nextAway = stringValue(next?.awayTeam);
  const nextAt = helsinkiDateTime(next?.start);
  if (!standing && !next && !last) return null;

  const lastHome = stringValue(last?.homeTeam);
  const lastAway = stringValue(last?.awayTeam);
  const lastHomeGoals = finiteNumber(last?.homeGoals);
  const lastAwayGoals = finiteNumber(last?.awayGoals);
  let lastSummary: string | null = null;
  if (lastHome && lastAway && lastHomeGoals !== null && lastAwayGoals !== null) {
    const finish = stringValue(last?.finish);
    const finishSuffix = finish === 'OVERTIME' ? ' OT' : finish === 'SHOOTOUT' ? ' SO' : '';
    lastSummary = `${lastHome.toUpperCase()} - ${lastAway.toUpperCase()} ${lastHomeGoals.toFixed(0)}-${lastAwayGoals.toFixed(0)}${finishSuffix} · LAST`;
  }

  const nextSummary = nextHome && nextAway
    ? `${nextHome.toUpperCase()} - ${nextAway.toUpperCase()}`
    : null;

  return {
    id: 'liiga',
    index,
    label: 'LIIGA',
    primary: rank !== null && totalTeams !== null ? `${rank.toFixed(0)}/${totalTeams.toFixed(0)}` : 'ILVES',
    secondary: [nextSummary, nextAt].filter(Boolean).join(' · ') || 'ILVES / STANDING',
    detail: lastSummary ?? undefined,
    span: 'half',
    layout: 'stack',
    rows: [],
  };
};

export const buildWidgetV2Payload = (
  base: BaseWidgetData | null,
  liiga: LiigaData | null,
  channel: 'prod' | 'dev',
  generatedAt = new Date().toISOString(),
  solar: SolarData | null = null,
  hsl: WidgetHslData | null = null,
  electricityMonthAverage: number | null = null,
): WidgetV2Payload => {
  const baseFetchedAt = stringValue(base?.updated) ?? generatedAt;
  const hslSection = buildHslSection(hsl, generatedAt);
  const hasHsl = hslSection !== null;
  const sections = [
    buildWeatherSection(base?.weather, solar, baseFetchedAt),
    buildElectricitySection(base?.electricity, electricityMonthAverage, baseFetchedAt),
    buildMarketsSection(base?.markets, baseFetchedAt),
    hslSection,
    buildRatesSection(base?.rates, hasHsl ? '05' : '04', baseFetchedAt),
    buildLiigaSection(liiga, hasHsl ? '06' : '05'),
  ].filter((section): section is WidgetSection => section !== null);

  // The missing Euribor feed must not turn a valid live HSL snapshot into HTTP 503.
  // Keep the four-real-section layout contract, substituting an existing section
  // only when Rates is unavailable. Never invent a Rates value or a bus departure.
  const configuredLayouts = channel === 'dev' ? DEV_LAYOUTS : PROD_LAYOUTS;
  const hasRates = sections.some((section) => section.id === 'rates');
  const replacementForRates = sections.find((section) => section.id === 'hsl' || section.id === 'liiga')?.id;
  const layouts: WidgetLayouts = !hasRates && replacementForRates
    ? {
        ...configuredLayouts,
        compact: configuredLayouts.compact.map((id) => id === 'rates' ? replacementForRates : id),
        medium: configuredLayouts.medium.map((id) => id === 'rates' ? replacementForRates : id),
      }
    : configuredLayouts;

  return {
    schemaVersion: 2,
    minEngineVersion: 2,
    channel,
    generatedAt: baseFetchedAt,
    title: 'CURRENT / SNAPSHOT',
    pageUrl: 'https://aapopihkala.fi/current/snapshot/',
    theme: channel === 'dev' ? DEV_THEME : PROD_THEME,
    layouts,
    sections,
  };
};

// A successful response must contain four distinct, renderable sections in every layout.
// Otherwise the Worker must see a 503 and preserve its last-known-good cache.
export const widgetV2HasRenderableSections = (payload: WidgetV2Payload) => {
  const ids = new Set(payload.sections
    .filter((section) => !(section.id === 'hsl' && section.primary === '--'))
    .filter((section) => section.id.trim() && section.label.trim() && section.primary.trim())
    .map((section) => section.id));
  return (['compact', 'medium', 'large'] as const).every((layout) =>
    new Set(payload.layouts[layout].filter((id) => ids.has(id))).size >= 4);
};

export const onRequestGet = async (context: WidgetV2Context) => {
  const url = new URL(context.request.url);
  const channel = url.searchParams.get('channel') === 'dev' ? 'dev' : 'prod';
  const [baseResponse, liigaResponse, solar, observation, electricityMonthResponse] = await Promise.all([
    getWidgetResponse({
      request: context.request,
      loadPortfolioResponse: context.loadPortfolioResponse,
      loadMarketsResponse: context.loadMarketsResponse,
    }),
    fetchLiigaResponse(4_000),
    fetchSolarData(),
    context.loadHsl ? context.loadHsl() : fetchWidgetHslData({
      request: context.request,
      apiKey: context.env?.DIGITRANSIT_API_KEY,
      timeoutMs: 4_000,
    }),
    getElectricityMonthResponse(),
  ]);
  const [base, liiga, electricityMonth] = await Promise.all([
    readJson<BaseWidgetData>(baseResponse),
    readJson<LiigaData>(liigaResponse),
    readJson<ElectricityMonthData>(electricityMonthResponse),
  ]);
  // Evaluate departures at delivery, after the slowest source has finished.
  const hsl = observation && freshHsl(observation.fetchedAt) ? observation : null;
  const payload = buildWidgetV2Payload(
    base,
    liiga,
    channel,
    new Date().toISOString(),
    solar,
    hsl,
    finiteNumber(electricityMonth?.average),
  );
  const hasSections = widgetV2HasRenderableSections(payload);
  // A status card must never count towards the four real sections.
  if (hasSections && !payload.sections.some(({ id }) => id === 'hsl')) {
    const status = unavailableHsl(hsl ? 'NO DEPARTURES' : 'STALE');
    if (hsl) status.fetchedAt = hsl.fetchedAt;
    payload.sections.splice(3, 0, status);
    for (const section of payload.sections) {
      if (section.id === 'rates') section.index = '05';
      if (section.id === 'liiga') section.index = '06';
    }
  }

  return Response.json(
    hasSections ? payload : { ...payload, error: 'widget_data_unavailable' },
    {
      status: hasSections ? 200 : 503,
      headers: {
        'Cache-Control': widgetV2CacheControl(),
        ...(hasSections ? {} : { 'Retry-After': '5' }),
        'X-Content-Type-Options': 'nosniff',
        'X-Widget-Schema': '2',
      },
    }
  );
};