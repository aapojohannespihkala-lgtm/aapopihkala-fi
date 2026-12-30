import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const noindexRoutePrefixes = ['/current/', '/current2/', '/lab/', '/private-model/'];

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
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return !noindexRoutePrefixes.some((prefix) => pathname.startsWith(prefix));
      },
    }),
  ],
});
