import { test, expect, type Page } from '@playwright/test';

type Pose = { m: number[]; n: number | null }[];
type Move = [number] | [number, number, number, ('X' | 'Y' | 'Z')?, number?, number?];
type Trace = { edges: number[]; states: string[]; moving: number; done: boolean; second: boolean };
declare global {
  interface Window {
    __ylisQA: {
      aim(eye: number[], at: number[]): void;
      rings(on: boolean): void;
      tick(): { busy: boolean; frame: number; anim: string[]; edge: boolean };
      anchor(key: string): number[];
      pose(key: string): Pose;
      fx(): {
        active: string[];
        ticking: boolean;
        groups: { key: string; visible: boolean; lights: number; streams: number[][]; points: number[][] }[];
      };
    };
    __trace: Trace;
  }
}
const hash = '#ylis-test=interactions-v1';
const url = process.env.YLIS_URL || 'http://127.0.0.1:4321/private-model/';
// Owner 31.12.2026: the same suite also runs against protected production (workflow private-model-interactions.yml)
// with the read-only Access probe credentials; nothing else changes for the local run.
const PRODUCTION = process.env.YLIS_PRODUCTION === '1' && new URL(url).hostname === 'aapopihkala.fi';
const accessId = process.env.CF_ACCESS_VIEWER_PROBE_CLIENT_ID, accessSecret = process.env.CF_ACCESS_VIEWER_PROBE_CLIENT_SECRET;
if (PRODUCTION && !(accessId && accessSecret)) throw Error('Production run needs the read-only Access probe credentials');
if (!PRODUCTION && !['localhost', '127.0.0.1', '[::1]'].includes(new URL(url).hostname)) throw Error('Local test only');
const J = process.env.YLIS_MODEL === 'R190j';
const I = J || process.env.YLIS_MODEL === 'R190i';
const H = I || process.env.YLIS_MODEL === 'R190h';
const G = H || process.env.YLIS_MODEL === 'R190g';
const sha = J
  ? 'f98013f423df72c566e21cd8c058fec8468d8cf70d79e38fb6d7668cf82bd714'
  : I
    ? '310b2442f3d1e5d6da654cc09df111765116676c96a1d3f276d31426641d01b6'
    : H
      ? '719c1f92a3ebca3cbf9d6d1866976604b2961922da3746252fc331feebfc7086'
      : G
        ? 'b7d591b69ff1b6f69bda8327417c422eab4ca398af3321eb6319dbe6e29d4614'
        : '308819ed791aef3304a96a8c7054deab91ef77b3c7df7a4667637bc8cbdf1a2d';
const C = '#private-model-canvas',
  R = 'button.interaction-ring[data-ring]';
const cams: Record<string, [number[], number[], number[]]> = {
  'door:paaovi': [
    [4180, 10120, 1330],
    [3622, 9034, 1005],
    [2897, 9842, 1005],
  ],
  'door:vh': [
    [3440, 6970, 1280],
    [2505, 7440, 1020],
    [3065, 7954, 1020],
  ],
  'door:ph': [
    [2710, 3880, 1200],
    [3825, 4245, 1020],
    [3182, 4841, 1020],
  ],
  'door:wc-1f': [
    [3790, 6050, 1310],
    [4203, 5074, 1020],
    [4805, 5711, 1020],
  ],
  'door:sauna': [
    [5280, 2670, 1400],
    [5345, 2007, 1000],
    [4792, 2702, 1000],
  ],
  'door:h3': [
    [4980, 8720, 4160],
    [4466, 7429, 3766],
    [3802, 8150, 3766],
  ],
  'door:h4': [
    [2220, 8620, 4160],
    [2719, 7401, 3776],
    [3383, 8122, 3776],
  ],
  'door:wc-2f': [
    [3900, 7050, 4080],
    [4938, 6625, 3773],
    [4444, 6188, 3773],
  ],
  'door:varasto': [
    [3730, 10600, 1350],
    [2605, 10357, 1000],
    [3230, 9766, 1000],
  ],
  'door:terassi': [
    [2430, -1350, 1260],
    [2901, -37, 1046],
    [3672, -847, 1046],
  ],
  'door:parveke': [
    [2240, -1230, 4130],
    [2868, 26, 3785],
    [3738, -862, 3785],
  ],
  'cabinet:kaappi-1': [
    [4410, 8166, 1420],
    [5607, 8166, 1235],
    [5223, 8529, 1235],
  ],
  'cabinet:kaappi-2': [
    [4410, 7666, 1420],
    [5607, 7666, 1235],
    [5223, 8029, 1235],
  ],
  'cabinet:kaappi-3': [
    [4410, 7521, 1420],
    [5607, 7521, 1235],
    [5219, 7165, 1235],
  ],
  'cabinet:kaappi-4': [
    [4410, 6666, 1420],
    [5607, 6666, 1235],
    [5222, 7018, 1235],
  ],
  'cabinet:kaappi-5': [
    [4410, 6521, 1420],
    [5607, 6521, 1235],
    [5219, 6165, 1235],
  ],
  'cabinet:kaappi-6': [
    [4410, 5666, 1420],
    [5607, 5666, 1235],
    [5222, 6018, 1235],
  ],
  'cabinet:kaappi-7': [
    [4410, 5521, 1420],
    [5607, 5521, 1235],
    [5218, 5163, 1235],
  ],
  'part:uuni': [
    [5360, 2820, 3610],
    [4523, 3060, 3456],
    [4924, 3060, 2961],
  ],
  'part:varasto-rasia-vasen': [
    [1710, 10320, 1940],
    [2391, 10601, 2133],
    [2296, 10601, 2276],
  ],
  'part:varasto-rasia-oikea': [
    [1710, 10320, 1940],
    [2391, 10521, 2133],
    [2296, 10521, 2276],
  ],
  'part:pa1-yla': [
    [5230, 6210, 3630],
    [5776, 6250, 3562],
    [5496, 6250, 3562],
  ],
  'part:pa1-ala': [
    [5230, 6210, 3440],
    [5776, 6250, 3287],
    [5556, 6250, 3287],
  ],
  'fx:savo-imu': [
    [4030, 2920, 3900],
    [4019, 3475, 4261],
    [4019, 3475, 4261],
  ],
  'fx:savo-valo': [
    [4030, 2920, 3900],
    [4141, 3550, 4272],
    [4141, 3550, 4272],
  ],
  'fx:ilp': [
    [4560, 7300, 1510],
    [4680, 8619, 2100],
    [4680, 8619, 2100],
  ],
  glass: [
    [1330, -610, 4200],
    [650, -1569, 4000],
    [650, -1569, 4000],
  ],
};
// G1 eye, target closed, target open. R190g identifiers below form a proposed UI contract.
if (G)
  Object.assign(cams, {
    'part:n21': [
      [2020, 9250, 4290],
      [2450, 10558, 4285],
      [2664, 10383, 4285],
    ],
    'part:n22': [
      [4900, 9270, 4250],
      [5335, 10558, 4285],
      [5549, 10383, 4285],
    ],
    'part:s2': [
      [4330, 1290, 4130],
      [4165, 252, 4085],
      [3951, 427, 4085],
    ],
    'part:n1': [
      [5030, 7740, 1440],
      [5370, 8862, 1475],
      [5589, 8681, 1475],
    ],
    'part:s1': [
      [1370, 1400, 1490],
      [1110, 250, 1490],
      [891, 431, 1490],
    ],
    'part:terassi-kansi': [
      [780, -660, 1030],
      [550, -160, 1017],
      [584, -240, 1139.5],
    ],
    'part:parveke-kansi': [
      [745, -532, 3845],
      [540, -160, 3787],
      [574, -240, 3909.5],
    ],
  });
// Only relative camera offsets and hinge offsets belong in the repository.
// Recompute the absolute test fixtures in memory for each verified page.
const relativeCams: typeof cams = J ? {
  'fx:savo-imu': [[780.8, 0, -405.86], [0.0, 0, 0.0], [0.0, 0, -28.4]],
  'fx:savo-valo': [[780.8, 0, -340.46], [0.0, 0, 0.0], [0.0, 0, -27.6]],
  'part:keskus': [[1473, -422, -71], [0, 0, 0], [476, 530, 0]],
  'part:suihku-a': [[-350, -690, 193], [0, 0, 0], [-525, 207, 0]],
  'part:suihku-b': [[-490, -487, 193], [0, 0, 0], [252, -525, 0]],
  'part:pyykinpesukone': [[570, 309, 710], [0, 0, 0], [448, -448, 0]],
  'part:astianpesukone': [[-971, -332, 460], [0, 0, 0], [-673, 0, -673]],
  'part:jaakaappi': [[-959.7, -95, 80], [0.0, 0, 0], [-508.7, -509, 0]],
  'part:pakastin': [[-939.7, -40, 10], [0.0, 0, 0], [-508.7, 509, 0]],
  'part:terassi-kansi': [[14, -396, -97], [0, 0, 0], [0, -91, 91]],
  'part:terassi-kansi-2': [[26, -406, -81], [0, 0, 0], [0, -91, 91]],
  'part:parveke-kansi': [[4, -406, -111], [0, 0, 0], [0, -91, 91]],
  'part:parveke-kansi-2': [[26, -406, -111], [0, 0, 0], [0, -91, 91]],
} : {};
Object.assign(cams, relativeCams);
const keys = Object.keys(cams),
  group = (t: string) => keys.filter((k) => k.startsWith(t + ':'));
const D = group('door'),
  K = group('cabinet'),
  P = group('part'),
  F = group('fx');
const motion: Record<string, Move> = {
  'door:paaovi': [2826, 9046.25, 90],
  'door:vh': [2515, 7990, 90],
  'door:ph': [3814.5, 4877.5, -90],
  'door:wc-1f': [4837, 5077, -90],
  'door:sauna': [4613, 1989.5, 80],
  'door:h3': [3700.5, 7384, 90],
  'door:h4': [3457.5, 7384, -90],
  'door:wc-2f': [4955, 6113.5, 90],
  'door:varasto': [2594.7, 9721.5, -90],
  'door:terassi': [3696, -52, 90],
  'door:parveke': [3824.67, 93.9, 90],
  'part:uuni': [4476, 3008, 90, 'Y'],
  'part:varasto-rasia-vasen': [2403.5, 2244, 100, 'Y'],
  'part:varasto-rasia-oikea': [2403.5, 2244, 100, 'Y'],
  'part:pa1-yla': [-280],
  'part:pa1-ala': [-220],
  'part:n21': [2661, 10598, 80],
  'part:n22': [5546, 10598, 80],
  'part:s2': [3954, 212, 80],
  'part:n1': [5587, 8902, 80],
  'part:s1': [893, 210, 80],
  'part:terassi-kansi': [-130, 1115, -90, 'X'],
  'part:parveke-kansi': [-130, 3885, -90, 'X'],
};
const relativeMotion: Record<string, Move> = {
  'part:keskus': [-27, 503, 90],
  'part:suihku-a': [-75.8, 577.76, -58],
  'part:suihku-b': [599.71, -34.8, 58],
  'part:pyykinpesukone': [0, -448, -90],
  'part:astianpesukone': [0, -673, -90, 'Y'],
  'part:jaakaappi': [0.0, -508.7, 90],
  'part:pakastin': [0.0, 508.7, -90],
  'part:terassi-kansi': [0, 90.9, -90, 'X'],
  'part:terassi-kansi-2': [0, 90.9, -90, 'X'],
  'part:parveke-kansi': [0, 90.9, -90, 'X'],
  'part:parveke-kansi-2': [0, 90.9, -90, 'X'],
};
K.forEach(
  (k, i) =>
    (motion[k] = [
      5645,
      [8588.5, 8088.5, 7095.5, 7088.5, 6095.5, 6088.5, 5095.5][i],
      [-90, -90, 80, -80, 80, -80, 82][i],
    ]),
);
const menu: Record<string, [string, string, string]> = {
  model: ['D:n ovet mallin asennossa', 'dDoorPoses', 'model'],
  closed: ['D:n ovet kaikki kiinni', 'dDoorPoses', 'closed'],
  open: ['D:n ovet kaikki auki', 'dDoorPoses', 'open'],
  storage: ['D:n ovet auki, ulkovaraston ovi pääoven sijaan', 'dDoorPoses', 'storage'],
  kc: ['Eteiskaapit kiinni', 'dCabinets', 'closed'],
  ko: ['Eteiskaapit auki', 'dCabinets', 'open'],
  gc: ['D:n parvekelasit kiinni', 'dBalconyGlass', 'closed'],
  go: ['D:n parvekelasit, yksi auki', 'dBalconyGlass', 'one'],
  gs: ['D:n parvekelasit pinossa', 'dBalconyGlass', 'stacked'],
};
const errors = new WeakMap<Page, string[]>();
test.use({
  ...(process.env.YLIS_TEST_STATE ? { storageState: process.env.YLIS_TEST_STATE } : {}),
  viewport: { width: 1600, height: 1000 },
  deviceScaleFactor: 1,
  isMobile: false,
  hasTouch: false,
  contextOptions: { reducedMotion: 'no-preference' },
});
test.setTimeout(420000);
const data = (p: Page) => p.locator(C).evaluate((c) => ({ ...(c as HTMLCanvasElement).dataset }));
const ring = (p: Page, k: string) => p.locator(R + '[data-ring="' + k + '"]');
const pose = (p: Page, k: string) => p.evaluate((k) => window.__ylisQA.pose(k), k);
const frames = (p: Page, n: number) =>
  p.evaluate(async (n) => {
    while (n-- > 0) await new Promise(requestAnimationFrame);
  }, n);
async function settle(p: Page) {
  // SwiftShader in CI rebuilds the edges after a turn much slower than a GPU (wc-2f exceeded 15 s).
  await p.waitForFunction(() => !window.__ylisQA.tick().busy, null, { timeout: 60000 });
  await frames(p, 2);
}
async function ready(p: Page) {
  await p.waitForFunction(
    (sel) => {
      const d = document.querySelector<HTMLElement>(sel)!.dataset;
      return d.edgeBuildState === 'ready' && Number(d.edgeOverlaySegmentCount) > 0 && window.__ylisQA.tick().edge;
    },
    C,
    { timeout: 60000 },
  );
}
async function choose(p: Page, id: string) {
  const [name, field, value] = menu[id],
    panel = p.locator('#preset-menu');
  if (!(await panel.evaluate((e) => (e as HTMLDetailsElement).open)))
    await panel.locator('summary').first().click();
  // The pose buttons are found by aria-label: the menu can close (hide them) right after the click.
  const b = p.locator(`button[aria-label="${name}"]`).first();
  await b.evaluate((e) => (e as HTMLButtonElement).click());
  await expect(b).toHaveAttribute('aria-pressed', 'true');
  if (await panel.evaluate((e) => (e as HTMLDetailsElement).open)) await panel.locator('summary').first().click();
  await expect.poll(async () => (await data(p))[field]?.split(':')[0]).toBe(value);
  await settle(p);
}
async function aim(p: Page, eye: number[], at: number[]) {
  await p.mouse.move(2, 2);
  await p.evaluate(([e, t]) => window.__ylisQA.aim(e, t), [eye, at]);
  await settle(p);
}
async function target(p: Page, k: string, open = false) {
  const [eye, a, b] = cams[k];
  await aim(p, eye, open ? b : a);
  await expect(ring(p, k), k).toBeVisible({ timeout: 4000 });
}
test.beforeEach(async ({ page: p }) => {
  const log: string[] = [];
  errors.set(p, log);
  p.on('console', (m) => {
    if (m.type() === 'error') log.push(m.text());
  });
  p.on('pageerror', (e) => log.push(e.message));
  p.on('crash', () => console.log('PAGE CRASH ' + test.info().title));
  p.on('close', () => console.log('PAGE CLOSE ' + test.info().title));
  if (new URL(url).hash) throw Error('Use an unfragmented local viewer URL');
  // route.continue adds the Access headers without passing the 87 MB body through the DevTools pipe
  // (route.fetch + fulfill hit Chromium's 100 MB pipe buffer and closed the browser, run 52982069004).
  if (PRODUCTION)
    await p.route('https://aapopihkala.fi/private-model/**', (route) =>
      route.continue({
        headers: { ...route.request().headers(), 'cf-access-client-id': accessId!, 'cf-access-client-secret': accessSecret! },
      }),
    );
  await p.goto(url, { waitUntil: 'domcontentloaded' });
  await p.waitForFunction((s) => !!document.querySelector<HTMLElement>(s)?.dataset.dInteractions, C, {
    timeout: 90000,
  });
  expect(await p.evaluate(() => typeof window.__ylisQA)).toBe('undefined');
  // The original startup logic still sees the unmodified URL.
  await p.evaluate((h) => {
    location.hash = h;
  }, hash);
  await p.waitForFunction(() => typeof window.__ylisQA?.aim === 'function', null, { timeout: 5000 });
  const panel = p.locator('#preset-menu');
  if (!(await panel.evaluate((e) => (e as HTMLDetailsElement).open)))
    await panel.locator('summary').first().click();
  await panel
    .locator('.desk-preset-grid')
    .getByRole('button', { name: 'Esiasetus: Koko rakennus', exact: true })
    .click();
  if (await panel.evaluate((e) => (e as HTMLDetailsElement).open)) await panel.locator('summary').first().click();
  await p.waitForFunction(
    (sel) => {
      const d = document.querySelector<HTMLElement>(sel)!.dataset;
      return d.layersSourceSceneIndex === '1542' && d.dCabinets && d.dInteractions && d.dBalconyGlass;
    },
    C,
    { timeout: 60000 },
  );
  const d = await data(p);
  expect(d.layersSourceSha256).toBe(sha);
  expect(d.dDoorPoses!.split(':')[1].split(',').sort()).toEqual(D.map((k) => k.slice(5)).sort());
  expect(d.dCabinets!.split(':')[1]).toBe('7');
  expect(d.dBalconyGlass!.split(':')[1]).toBe('8');
  expect(d.dInteractions!.split(',').sort()).toEqual([...P, ...F].map((k) => k.split(':')[1]).sort());
  expect(d.edgeMode).toBe('visible');
  await choose(p, 'closed');
  await choose(p, 'kc');
  await choose(p, 'gc');
  await ready(p);
  for (const [k,[eye,at,end]] of Object.entries(relativeCams)) {
    const origin = await p.evaluate(key => window.__ylisQA.anchor(key), k);
    const add = (offset: number[]) => offset.map((v, i) => origin[i] + v);
    cams[k] = [add(eye),add(at),add(end)];
    const v = relativeMotion[k];
    if (!v || v.length === 1) continue;
    const [i,j] = v[3] === 'X' ? [1,2] : v[3] === 'Y' ? [0,2] : [0,1];
    motion[k] = [v[0]+origin[i],v[1]+origin[j],v[2],v[3]];
  }
});
test.afterEach(async ({ page: p }) => {
  expect(errors.get(p)).toEqual([]);
});
// Apply expected pivot independently to all four columns in the verified scene frame.
function expected(m: number[], v: Move) {
  const out = m.slice();
  if (v.length === 1) {
    out[12] += v[0] / 1000;
    return out;
  }
  const [a, b, deg, axis = 'Z', tx = a, ty = b] = v;
  const [i, j, si, sj] = axis === 'Z' ? [0, 2, 1, -1] : axis === 'Y' ? [1, 0, 1, 1] : [2, 1, -1, 1];
  const [x, y] = axis === 'Y' ? [b, a] : [a, b],
    r = (deg * Math.PI) / 180;
  for (let k = 0; k < 16; k += 4) {
    const w = m[k + 3] / 1000,
      u = si * m[k + i] - w * x,
      h = sj * m[k + j] - w * y;
    out[k + i] = si * (u * Math.cos(r) - h * Math.sin(r) + w * (axis === 'Z' ? tx : x));
    out[k + j] = sj * (u * Math.sin(r) + h * Math.cos(r) + w * (axis === 'Z' ? ty : y));
  }
  return out;
}
function match(now: Pose, base: Pose, move: Move | null | ((i: number) => Move | null), label: string) {
  expect(now.length, label).toBeGreaterThan(0);
  expect(now.length, label).toBe(base.length);
  now.forEach(({ m }, i) => {
    const v = typeof move === 'function' ? move(i) : move;
    const ref = v ? expected(base[i].m, v) : base[i].m;
    expect(Math.max(...m.map((x, j) => Math.abs(x - ref[j]))), label + ' #' + i).toBeLessThan(v ? 1e-6 : 1e-9);
  });
}

async function capture(p: Page, k: string, dbl = false) {
  await p.evaluate(
    ({ k, dbl, sel }) => {
      const q = window.__ylisQA,
        b = document.querySelector<HTMLButtonElement>('button.interaction-ring[data-ring="' + k + '"]')!;
      const s: Trace = { edges: [], states: [], moving: 0, done: false, second: false };
      window.__trace = s;
      const tick = () => {
        if (s.done) return;
        const d = document.querySelector<HTMLElement>(sel)!.dataset,
          t = q.tick();
        s.edges.push(t.edge ? Number(d.edgeOverlaySegmentCount) : 0);
        s.states.push(d.edgeBuildState ?? '');
        if (t.anim.includes(k.split(':')[1])) s.moving++;
        requestAnimationFrame(tick);
      };
      b.addEventListener(
        'click',
        () => {
          tick();
          if (dbl)
            setTimeout(() => {
              s.second = q.tick().anim.includes(k.split(':')[1]);
              b.click();
            }, 90);
        },
        { once: true, capture: true },
      );
    },
    { k, dbl, sel: C },
  );
}
async function toggle(p: Page, k: string, opening: boolean, dbl = false) {
  await target(p, k, !opening);
  await ready(p);
  await capture(p, k, dbl);
  try {
    await ring(p, k).click({ timeout: 5000 });
  } catch (error) {
    // Diagnostics for CI: is the ring hidden, moving (jitter) or covered?
    const diag = await p.evaluate(async (sel) => {
      const b = document.querySelector<HTMLElement>(sel);
      const out: unknown[] = [];
      for (let i = 0; i < 12 && b; i++) {
        const r = b.getBoundingClientRect();
        const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
        out.push([b.hidden, +r.x.toFixed(2), +r.y.toFixed(2), +r.width.toFixed(1), top === b ? 'self' : top?.className || top?.tagName]);
        await new Promise(requestAnimationFrame);
      }
      const cs = b ? getComputedStyle(b) : null;
      return { frames: out, style: cs && [cs.display, cs.visibility, cs.opacity, cs.transform, cs.transition, cs.animationName] };
    }, R + '[data-ring="' + k + '"]');
    console.log('RING DIAG ' + k + ' ' + JSON.stringify(diag));
    // CI runs 52991409563/53013459121: the ring stood still, visible and topmost for 12 frames, yet the
    // actionability wait timed out under SwiftShader. Only then click it without the wait (still a real click).
    const frames = (diag.frames as [boolean, number, number, number, string][]);
    const steady = frames.length > 0 && frames.every((f) => !f[0] && f[4] === 'self' && f[1] === frames[0][1] && f[2] === frames[0][2]);
    if (!steady) throw error;
    await ring(p, k).click({ force: true, timeout: 5000 });
  }
  await p.waitForFunction(
    ({ sel, last }) => {
      const d = document.querySelector<HTMLElement>(sel)!.dataset;
      return d.interactionRingLast === last && !window.__ylisQA.tick().anim.length;
    },
    { sel: C, last: k + (opening ? ':open' : ':closed') },
    { timeout: 10000 },
  );
  await ready(p);
  await frames(p, 8);
  const s = await p.evaluate(() => {
    window.__trace.done = true;
    return window.__trace;
  });
  expect(s.moving, k + ' animation samples').toBeGreaterThan(0);
  if (dbl) expect(s.second, 'second event while moving').toBe(true);
  expect
    .soft(
      s.edges.every((n) => n > 0),
      k + ' edge gap ' + s.edges.filter((n) => !(n > 0)).length,
    )
    .toBe(true);
  expect
    .soft(
      s.states.every((x) => ['ready', 'pending'].includes(x)),
      k + ' edge state',
    )
    .toBe(true);
  expect(s.edges.length).toBeGreaterThan(8);
}
for (const k of [...D, ...K, ...P])
  test('round trip ' + k, async ({ page: p }) => {
    const base = await pose(p, k);
    if (D.includes(k)) expect(base.length).toBe([30, 9, 9, 9, 3, G ? 4 : 1, G ? 4 : 3, 3, 3, 26, 21][D.indexOf(k)]);
    if (K.includes(k)) expect(base.length).toBe(4);
    if (k === 'part:uuni') expect(base.length).toBe(10);
    if (k.startsWith('part:varasto-')) expect(base.length).toBe(2);
    if (k.startsWith('part:pa1-')) expect.soft(base.map((x) => x.n)).toEqual([12, k.endsWith('yla') ? 120 : 48]);

    const build = (await data(p)).edgeBuildMs;
    await toggle(p, k, true);
    match(await pose(p, k), base, motion[k], k);
    if (J) {
      expect(Number((await data(p)).motionEdgeSegments)).toBeGreaterThan(0);
      expect((await data(p)).edgeBuildMs, 'no static rebuild').toBe(build);
    }
    if (k === 'part:keskus' || (J && k === 'part:uuni')) {
      if(k === 'part:keskus') expect(base.length).toBe(3);
      const rect = (await p.locator(C).boundingBox())!;
      const x = rect.x + rect.width * .55, y = rect.y + rect.height * .6;
      await p.mouse.move(x, y);
      await p.mouse.down();
      await p.mouse.move(x + 75, y, {steps: 3});
      await p.mouse.move(x, y, {steps: 3});
      await p.mouse.up();
      await settle(p);
      match(await pose(p,k),base,motion[k],'orbit preserves moving parts');
      await p.mouse.click(x,y);
      await settle(p);
      match(await pose(p,k),base,motion[k],'selection preserves moving parts');
    }
    await toggle(p, k, false);
    match(await pose(p, k), base, null, k);
  });
for (const k of ['door:h3', 'cabinet:kaappi-3', 'part:uuni', 'part:pa1-ala'])
  test('two clicks in 90 ms ' + k, async ({ page: p }) => {
    const base = await pose(p, k);
    await toggle(p, k, true, true);
    match(await pose(p, k), base, motion[k], k);
    await toggle(p, k, false, true);
    match(await pose(p, k), base, null, k);
  });
if (J) test('washer and sauna door clear each other in both directions', async ({ page: p }) => {
  const washer = 'part:pyykinpesukone', sauna = 'door:sauna';
  const base: Record<string, Pose> = { [washer]: await pose(p, washer), [sauna]: await pose(p, sauna) };
  await p.evaluate(({ washer, sauna, base }) => {
    const sample = () => {
      const qa = window.__ylisQA;
      if (qa.tick().anim.length && [washer, sauna].every(key =>
        qa.pose(key)[0].m.some((n, i) => Math.abs(n - base[key][0].m[i]) > 1e-6))) {
        throw Error('Overlapping sauna door and washer strokes');
      }
      requestAnimationFrame(sample);
    };
    sample();
  }, { washer, sauna, base });
  for (const key of [washer, sauna, washer]) {
    await toggle(p, key, true);
    for (const k of [washer, sauna]) match(await pose(p,k), base[k], k === key ? motion[k] : null, k);
  }
  await choose(p, 'open');
  match(await pose(p, washer), base[washer], null, washer);
  match(await pose(p, sauna), base[sauna], motion[sauna], sauna);
});
test('native double click', async ({ page: p }) => {
  const k = 'part:uuni',
    base = await pose(p, k);
  await target(p, k);
  await ring(p, k).dblclick({ delay: 15 });
  await p.waitForFunction(
    (s) => document.querySelector<HTMLElement>(s)!.dataset.interactionRingLast === 'part:uuni:open',
    C,
  );
  await settle(p);
  match(await pose(p, k), base, motion[k], k);
  await toggle(p, k, false);
  match(await pose(p, k), base, null, k);
});
test('menu against individual poses and lock', async ({ page: p }) => {
  if (PRODUCTION) test.setTimeout(1800000); // SwiftShader: 420 s ran out in run 53024851380
  const base = Object.fromEntries(await Promise.all([...D, ...K].map(async (k) => [k, await pose(p, k)])));
  const check = async (id: string, list: string[], open: (k: string) => boolean) => {
    await choose(p, id);
    for (const k of list) match(await pose(p, k), base[k], open(k) ? motion[k] : null, id + ' ' + k);
  };
  const main = 'door:paaovi',
    store = 'door:varasto';
  await toggle(p, main, true);
  await toggle(p, store, true);
  match(await pose(p, main), base[main], null, main);
  match(await pose(p, store), base[store], motion[store], store);
  await check('open', D, (k) => k !== store);
  await toggle(p, main, false);
  await check('storage', D, (k) => k !== main);
  await check('model', D, (k) => ['door:h3', 'door:h4', 'door:wc-2f'].includes(k));
  await toggle(p, 'door:h4', false);
  await check('closed', D, () => false);
  await toggle(p, K[1], true);
  await check('ko', K, () => true);
  await toggle(p, K[1], false);
  await check('kc', K, () => false);
});
test('glass 8 panes, ring and menu', async ({ page: p }) => {
  const base = await pose(p, 'glass');
  expect(base).toHaveLength(8);
  for (const [id, mode] of [
    ['', 'one'],
    ['', 'stacked'],
    ['', 'closed'],
    ['gs', 'stacked'],
    ['', 'closed'],
    ['go', 'one'],
    ['gc', 'closed'],
  ]) {
    if (id) await choose(p, id);
    else {
      await target(p, 'glass');
      await ring(p, 'glass').click();
    }
    await expect.poll(async () => (await data(p)).dBalconyGlass).toBe(mode + ':8');
    match(
      await pose(p, 'glass'),
      base,
      (i) =>
        mode === 'closed' || (mode === 'one' && i !== 0)
          ? null
          : [259.494097 + 754.9926314 * i, -1569, 80, 'Z', 259.494097 + 25.6934665 * i, -1569 + 14 * i],
      mode,
    );
  }
});
// Exclude the DOM hover fill and focus outline from the image comparison.
const captureCanvas = (p: Page) =>
  p.locator(C).screenshot({ style: '.interaction-rings { visibility: hidden !important; }' });
const fx = (p: Page) => p.evaluate(() => window.__ylisQA.fx());
async function pixelDelta(p: Page, base: Buffer) {
  const after = await captureCanvas(p);
  return p.evaluate(
    async (pair) => {
      const read = async (s: string) => {
        const u = Uint8Array.from(atob(s), (x) => x.charCodeAt(0));
        const img = await createImageBitmap(new Blob([u], { type: 'image/png' }));
        const c = new OffscreenCanvas(img.width, img.height),
          ctx = c.getContext('2d')!;
        ctx.drawImage(img, 0, 0);
        img.close();
        return ctx.getImageData(0, 0, c.width, c.height).data;
      };
      const [a, b] = await Promise.all(pair.map(read));
      if (a.length !== b.length) throw Error('Viewport changed');
      let n = 0;
      for (let i = 0; i < a.length; i += 4)
        if (Math.max(...[0, 1, 2].map((j) => Math.abs(a[i + j] - b[i + j]))) > 8) n++;
      return n;
    },
    [base, after].map((b) => b.toString('base64')),
  );
}
for (const k of F)
  test('effect ' + k, async ({ page: p }) => {
    await target(p, k);
    const name = k.slice(3),
      base = await captureCanvas(p);
    const panel = J && name.startsWith('savo-');
    const onPad = await ring(p,k).boundingBox();
    if (panel) {
      expect(await p.locator('#preset-menu button[aria-label^="Liesituulettimen"]').count()).toBe(0);
      await expect(ring(p,k)).toHaveAttribute('aria-pressed','false');
    }
    for (let n = 0; n < 2; n++) {
      await ring(p, k).click();
      await frames(p, 5);
      const a = await fx(p);
      expect(a.active).toEqual([name]);
      if (panel) {
        await expect(ring(p,k)).toHaveAttribute('aria-pressed','true');
        expect((await ring(p,k).boundingBox())!.y).toBeGreaterThan(onPad!.y + 3);
      }
      expect(a.groups).toHaveLength(1);
      expect(a.groups[0]).toMatchObject({ key: name, visible: true });
      expect((await data(p)).interactionRingLast).toBe(k + ':on');
      if (name === 'savo-valo') expect(a.groups[0].lights).toBe(1);
      else {
        expect(a.groups[0].points).toEqual([]);
        const [count, v] = a.groups[0].streams[0];
        expect(count).toBe((name === 'ilp' || J ? 3 : 1) * 21 * 8);
        await frames(p, 5);
        expect((await fx(p)).groups[0].streams[0][1]).toBeGreaterThan(v);
      }
      expect.soft(await pixelDelta(p, base), 'visible effect').toBeGreaterThan(8);
      await ring(p, k).click();
      await p.mouse.move(2, 2);
      await frames(p, 12);
      if (name === 'ilp') await expect.poll(async () => (await fx(p)).ticking).toBe(false);
      expect((await data(p)).interactionRingLast).toBe(k + ':off');
      if (panel) {
        await expect(ring(p,k)).toHaveAttribute('aria-pressed','false');
        expect(Math.abs((await ring(p,k).boundingBox())!.y - onPad!.y)).toBeLessThan(1);
      }
      expect(await fx(p)).toEqual({ active: [], groups: [], ticking: false });
      expect.soft(await pixelDelta(p, base), 'residual pixels').toBeLessThanOrEqual(10);
    }
    // Compare pixels at the original fixed camera above. Then check state
    // independently: an orbit can change the subpixel projection of every edge.
    if (name === 'ilp' && J) {
      await ring(p, k).click();
      await expect(ring(p,k)).toHaveAttribute('aria-pressed','true');
      const pad = (await ring(p,k).boundingBox())!;
      const cx = pad.x + pad.width / 2, cy = pad.y + pad.height / 2;
      await p.mouse.move(cx, cy);
      await p.mouse.down();
      await p.mouse.move(cx + 9, cy);
      await p.mouse.move(cx, cy);
      await p.mouse.up();
      expect((await fx(p)).active).toEqual(['ilp']);
      const rect = (await p.locator(C).boundingBox())!;
      const x = rect.x + rect.width * .55, y = rect.y + rect.height * .63;
      await p.mouse.move(x, y);
      await p.mouse.down();
      await p.mouse.move(x + 70, y, {steps: 3});
      await p.mouse.move(x, y, {steps: 3});
      await p.mouse.up();
      await settle(p);
      expect((await fx(p)).active).toEqual(['ilp']);
      // Exercise the same-scene rebind irrespective of the surface picked.
      await p.evaluate(() => window.dispatchEvent(new Event('ylis-object-visibility-filter')));
      await ready(p);
      await settle(p);
      expect((await fx(p)).active).toEqual(['ilp']);
      expect((await fx(p)).groups).toHaveLength(1);
      await expect(ring(p,k)).toHaveAttribute('aria-pressed','true');
      await ring(p,k).click();
      await expect.poll(async () => (await fx(p)).ticking, {timeout:30000}).toBe(false);
      await p.evaluate(() => window.dispatchEvent(new Event('ylis-object-visibility-filter')));
      await ready(p);
      await settle(p);
      await expect(ring(p,k)).toHaveAttribute('aria-pressed','false');
      expect(await fx(p)).toEqual({ active: [], groups: [], ticking: false });
    }
  });
async function stable(p: Page, k: string, n: number) {
  return p.evaluate(
    async ({ sel, k, n, R }) => {
      const ids = () =>
        Array.from(document.querySelectorAll<HTMLButtonElement>(R))
          .filter((b) => !b.hidden && b.getClientRects().length)
          .map((b) => b.dataset.ring)
          .sort();
      const ref = ids(),
        xs: number[] = [],
        ys: number[] = [];
      if (!ref.includes(k) || new Set(ref).size !== ref.length) throw Error('Missing/duplicate ring ' + k);
      for (let i = 0; i < n; i++) {
        await new Promise(requestAnimationFrame);
        if (
          JSON.stringify(ids()) !== JSON.stringify(ref) ||
          Number(document.querySelector<HTMLElement>(sel)!.dataset.interactionRings) !== ref.length
        )
          throw Error('Ring count changed');
        const b = document.querySelector(R + '[data-ring="' + k + '"]')!.getBoundingClientRect();
        xs.push(b.x + b.width / 2);
        ys.push(b.y + b.height / 2);
      }
      return { ref, spread: Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) };
    },
    { sel: C, k, n, R },
  );
}
test('stationary rings, return to point and hover', async ({ page: p }) => {
  // CI renders the 87 MB model with SwiftShader (no GPU) at a few frames per second: 33 targets x 36+ frames
  // exceeded 420 s in run 53021763609. Same 1 px criterion, longer budget and 24 frames for the oven there.
  if (PRODUCTION) test.setTimeout(1800000);
  // Run 53024851380: all 33 targets still exceeded 30 min under SwiftShader. On production CI one target per
  // kind (door, cabinet, glass, part, effect) plus the oven; locally every key as before.
  const sweep = PRODUCTION ? keys.filter((k, i) => k === 'part:uuni' || keys.findIndex((x) => x.split(':')[0] === k.split(':')[0]) === i) : keys;
  for (const k of sweep) {
    await target(p, k);
    const x = await stable(p, k, k === 'part:uuni' && !PRODUCTION ? 120 : 24);
    expect(x.spread, k).toBeLessThan(1);
    await aim(p, cams.glass[0], cams.glass[1]);
    await target(p, k);
    const y = await stable(p, k, 12);
    expect(y.ref, k).toEqual(x.ref);
    expect(y.spread, k).toBeLessThan(1);
  }
  await target(p, 'part:uuni');
  const b = ring(p, 'part:uuni');
  await expect(b).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await b.hover();
  await expect(b).toHaveCSS('background-color', 'rgba(241, 244, 245, 0.95)');
});
test('wall, distance and frustum', async ({ page: p }) => {
  const k = 'part:uuni',
    at = cams[k][1];
  await target(p, k);
  // Eye 300 mm inside the WC: at X 5100 it was 11 mm from the wall n24279, inside the camera near plane,
  // so the wall was clipped from the image as well (the ring showing there matched the picture).
  await aim(p, [5400, 6280, 3530], at);
  await expect(ring(p, k)).toBeHidden();
  await target(p, k);
  await aim(p, cams[k][0], [6140, 2580, 3500]);
  try {
    await expect(ring(p, k)).toBeHidden();
  } catch (error) {
    const d = await p.evaluate((sel) => {
      const b = document.querySelector<HTMLElement>(sel)!;
      const c = document.querySelector<HTMLElement>('#private-model-canvas')!.dataset;
      const r = b.getBoundingClientRect();
      return { rect: [r.x, r.y], left: b.style.left, top: b.style.top, rings: c.interactionRings, cam: c.cameraPosition ?? null,
        info: document.querySelector('.viewer-info')?.textContent?.match(/CAM[^T]*TARGET[^F]*/)?.[0], tick: window.__ylisQA.tick() };
    }, R + '[data-ring="' + k + '"]');
    console.log('HIDDEN DIAG ' + k + ' ' + JSON.stringify(d));
    throw error;
  }
  await aim(p, cams[k][0], [5360, 3820, 3580]);
  await expect(ring(p, k)).toBeHidden();
  for (const dist of [5950, 6050, 6200, 5950]) {
    await aim(p, [650, -1569 - dist, 4000], cams.glass[1]);
    expect(await ring(p, 'glass').isVisible(), String(dist)).toBe(dist <= 6000);
  }
});

test('no stale ring in motion; one stable return after rest', async ({ page: p }) => {
  const k = 'part:uuni',
    [eye, at] = cams[k];
  await target(p, k);
  const result = await p.evaluate(
    async ({ eye, at, C }) => {
      const q = window.__ylisQA;
      const empty = () =>
        document.querySelector<HTMLElement>(C)!.dataset.interactionRings === '0' &&
        !document.querySelector('button.interaction-ring[data-ring]:not([hidden])');
      let leaked = 0;
      for (let i = 1; i <= 30; i++) {
        q.aim([eye[0], eye[1] + i * 3, eye[2]], at);
        if (!empty()) leaked++;
        await new Promise(requestAnimationFrame);
      }
      q.aim([5100, 6280, 3530], at);
      const hidden = empty();
      await new Promise(requestAnimationFrame);
      return { leaked, hidden, afterFrame: empty() };
    },
    { eye, at, C },
  );
  expect(result).toEqual({ leaked: 0, hidden: true, afterFrame: true });
  await settle(p);
  await expect(ring(p, k)).toBeHidden();
  const ms = await p.evaluate(
    async ({ eye, at, k }) => {
      const start = performance.now();
      window.__ylisQA.aim(eye, at);
      while (!document.querySelector('button[data-ring="' + k + '"]:not([hidden])')) {
        if (performance.now() - start > 5000) throw Error('Ring did not return');
        await new Promise(requestAnimationFrame);
      }
      return performance.now() - start;
    },
    { eye, at, k },
  );
  expect(ms).toBeGreaterThanOrEqual(195);
  expect((await stable(p, k, 30)).spread).toBeLessThan(1);
});
test('hash is required even for a retained function', async ({ page: p }) => {
  const before = await data(p);
  const denied = await p.evaluate(() => {
    const aim = window.__ylisQA.aim;
    location.hash = '';
    try {
      aim([5360, 2820, 3610], [4523, 3060, 3456]);
      return false;
    } catch {
      return true;
    }
  });
  expect(denied).toBe(true);
  await p.waitForFunction(() => typeof window.__ylisQA === 'undefined');
  const after = await data(p);
  expect(after.layersSourceSha256).toBe(before.layersSourceSha256);
  expect(after.layersSourceSceneIndex).toBe(before.layersSourceSceneIndex);
});
test('distance gate during camera motion', async ({ page: p }) => {
  const k = 'glass',
    at = cams[k][1];
  await aim(p, [650, -7519, 4000], at);
  await expect(ring(p, k)).toBeVisible();
  const leak = await p.evaluate(async (at) => {
    const q = window.__ylisQA;
    q.aim([650, -7619, 4000], at);
    await new Promise(requestAnimationFrame);
    await new Promise(requestAnimationFrame);
    return !!document.querySelector('button[data-ring="glass"]:not([hidden])');
  }, at);
  await settle(p);
  await expect(ring(p, k)).toBeHidden();
  expect(leak, '6.05 m while moving').toBe(false);
});
test('paired orbit FPS', async ({ page: p }, info) => {
  test.skip(PRODUCTION && !!process.env.CI, 'CI has no GPU (SwiftShader): the paired FPS ratio needs a real GPU run');
  await target(p, 'cabinet:kaappi-2');
  const sample = (on: boolean) =>
    p.evaluate(async (on) => {
      const q = window.__ylisQA;
      q.rings(on);
      const frame = () => new Promise(requestAnimationFrame);
      const step = (i: number) => {
        const a = 0.16 * Math.sin((2 * Math.PI * i) / 120);
        q.aim([5607 - 1197 * Math.cos(a), 7666 + 1197 * Math.sin(a), 1420], [5607, 7666, 1235]);
      };
      step(0);
      while (q.tick().busy) await frame();
      if (on && !document.querySelector('button[data-ring="cabinet:kaappi-2"]:not([hidden])'))
        throw Error('No ring');
      if (!on && document.querySelector('.interaction-rings')!.getClientRects().length)
        throw Error('Rings still drawn');
      for (let i = 1; i <= 24; i++) {
        step(i);
        await frame();
      }
      const a = q.tick().frame,
        t = performance.now();
      for (let i = 25; i <= 144; i++) {
        step(i);
        await frame();
      }
      const frames = q.tick().frame - a;
      if (frames < 110) throw Error('Idle frames instead of rendered camera motion');
      return (frames * 1000) / (performance.now() - t);
    }, on);
  const raw: number[] = [];
  try {
    for (const on of [false, true, true, false, false, true, true, false]) raw.push(await sample(on));
  } finally {
    await p.evaluate(() => window.__ylisQA.rings(true));
  }
  const med = (a: number[]) => {
    a.sort((x, y) => x - y);
    return (a[1] + a[2]) / 2;
  };
  const ratio = med([raw[1], raw[2], raw[5], raw[6]]) / med([raw[0], raw[3], raw[4], raw[7]]);
  await info.attach('orbit.json', {
    body: JSON.stringify({ order: '01100110', raw, ratio }),
    contentType: 'application/json',
  });
  expect(ratio).toBeGreaterThanOrEqual(0.8);
});

if (J) test('desktop presets retain poses and suspend controls outside the visible floor', async ({page: p}) => {
  const view = async (label: string) => {
    await p.locator('.desk-preset-grid button[aria-label="Esiasetus: ' + label + '"]').first()
      .evaluate(el => (el as HTMLButtonElement).click());
    await settle(p);
    await ready(p);
  };
  const washer = 'part:pyykinpesukone', heat = 'fx:ilp', hood = 'fx:savo-imu';
  const base = await pose(p, washer);
  await target(p, washer);
  await ring(p, washer).click();
  await settle(p);
  await view('D alakerta');
  match(await pose(p, washer), base, motion[washer], washer);
  await target(p, washer, true);
  await target(p, heat);
  await ring(p, heat).click();
  await expect.poll(async () => (await fx(p)).active).toEqual(['ilp']);
  await view('Koko D katolla');
  await expect(ring(p, heat)).toHaveAttribute('aria-pressed', 'true');
  await view('D yläkerta');
  await expect(ring(p, heat)).toBeHidden();
  await expect.poll(async () => fx(p)).toEqual({ active: [], groups: [], ticking: false });
  await target(p, hood);
  await ring(p, hood).click();
  await view('Koko D, katto piilossa');
  expect((await fx(p)).active).toEqual(['ilp', 'savo-imu']);
  await view('D alakerta');
  await expect(ring(p, hood)).toBeHidden();
  await expect(ring(p, 'fx:savo-valo')).toBeHidden();
  expect((await fx(p)).active).toEqual(['ilp']);
  await view('Koko rakennus');
  expect((await fx(p)).active).toEqual(['ilp', 'savo-imu']);
  await expect(ring(p, hood)).toHaveAttribute('aria-pressed', 'true');
  match(await pose(p, washer), base, motion[washer], washer);
});
