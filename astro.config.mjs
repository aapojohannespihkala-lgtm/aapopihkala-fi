import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFile, writeFile, unlink } from 'node:fs/promises';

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
