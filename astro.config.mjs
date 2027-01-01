import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFile, writeFile, unlink } from 'node:fs/promises';
import { createHash } from 'node:crypto';

// The Worker-rendered private pages use the same source styles and night-mode
// implementation as the Astro homepage, without introducing public article assets.
const sourceText = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const onlyBlock = (source, pattern, label) => {
  const matches = [...source.matchAll(pattern)];
  if (matches.length !== 1) throw new Error(`Expected one ${label} source block`);
  return matches[0][1].trim().replace(/\r\n?/g, '\n');
};
async function writeOwnerIndexChrome() {
  const [globalCss, header, theme, layout] = await Promise.all([
    sourceText('./src/styles/global.css'), sourceText('./src/components/SiteHeader.astro'),
    sourceText('./src/components/NightModeToggle.astro'), sourceText('./src/layouts/BaseLayout.astro'),
  ]);
  const headerCss = onlyBlock(header, /<style>([\s\S]*?)<\/style>/g, 'header style')
    .replace(/:global\(([^()]*)\)/g, '$1');
  const linkedinSvg = onlyBlock(header, /(<svg\b[\s\S]*?<\/svg>)/g, 'LinkedIn SVG');
  const nightCss = onlyBlock(theme, /<style is:global>([\s\S]*?)<\/style>/g, 'night-mode style');
  const toggleMarkup = onlyBlock(theme, /(<button\b[\s\S]*?<\/button>)/g, 'night-mode toggle');
  const toggleScript = onlyBlock(theme, /<script is:inline>([\s\S]*?)<\/script>/g, 'night-mode script');
  const bootScript = onlyBlock(layout, /<script is:inline>([\s\S]*?)<\/script>/g, 'night-mode bootstrap');
  const css = [globalCss, headerCss, nightCss].join('\n');
  if (/<\/style/i.test(css) || [bootScript, toggleScript].some(script => /<\/script/i.test(script))) {
    throw new Error('Unsafe raw-text delimiter in shared site chrome');
  }
  const scriptHashes = [bootScript, toggleScript].map(script => `sha256-${createHash('sha256').update(script, 'utf8').digest('base64')}`);
  await writeFile(new URL('./worker/ownerIndexChrome.generated.mjs', import.meta.url), 'export default ' + JSON.stringify({ css, linkedinSvg, toggleMarkup, bootScript, toggleScript, scriptHashes }) + ';\n');
}

const noindexRoutePrefixes = ['/current/', '/current2/', '/lab/', '/private-model/', '/index/'];

// Deployment refresh: 2026-09-04 portrait lab
// 31.12.2026: the private viewer's page script reached 25.2 MiB with the R190f layer receipts and
// Cloudflare Workers refuses assets over 25 MiB. The per-model receipt JSONs (~0.3 MB each) go to
// eight stable shared chunks instead of the page chunk; static imports keep their meaning.
const LAYER_RECEIPT_CHUNKS = 8;
const layerReceiptChunk = (id) => {
  const match = /privateModel(\w+?)LayerFingerprints\.json$/.exec(id);
  if (!match) return undefined;
  let hash = 0;
  for (const char of match[1]) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return `layer-receipts-${hash % LAYER_RECEIPT_CHUNKS}`;
};

export default defineConfig({
  site: 'https://aapopihkala.fi',
  vite: {
    build: {
      rollupOptions: {
        output: {
          manualChunks: (id) => layerReceiptChunk(id),
        },
      },
    },
  },
  integrations: [
    // Archive HTML is rendered by the Worker only after verifying the owner. Never deploy
    // the intermediate content export as a public Static Asset, even on a bare Astro build.
    {
      name: 'private-owner-index-archive',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          const intermediate = new URL('index/archive-build-data.json', dir);
          const data = await readFile(intermediate);
          const parsed = JSON.parse(data.toString('utf8'));
          if (!Array.isArray(parsed)) throw new Error('Owner archive build data is invalid');
          await unlink(intermediate);
          await writeFile(new URL('./worker/ownerIndexArchive.generated.mjs', import.meta.url), 'export default ' + JSON.stringify(parsed) + ';\n');
          await writeOwnerIndexChrome();
        },
      },
    },
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return !noindexRoutePrefixes.some((prefix) => pathname.startsWith(prefix));
      },
    }),
  ],
});
