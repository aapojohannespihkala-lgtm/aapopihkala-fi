import { expect, test, type Page } from '@playwright/test';
import { site } from '../../src/config/site';
import { readdirSync } from 'node:fs';

const siteUrl = 'https://aapopihkala.fi';
const metaImageUrl = `${siteUrl}/graphics/metakuva1.png`;

const expectMetaContent = async (
  page: Page,
  selector: string,
  expected: string
) => {
  const meta = page.locator(`head ${selector}`);
  await expect(meta).toHaveCount(1);
  await expect(meta).toHaveAttribute('content', expected);
};

test('home and About routes expose localized website social metadata', async ({ page }) => {
  for (const route of [
    {
      path: '/',
      title: 'Aapo Pihkala - Maisema-arkkitehti Espoo',
      description:
        'Aapo Pihkala on Espoossa toimiva maisema-arkkitehti. Maisema-arkkitehtuuria kaupunkien, ihmisten ja luonnon rajapinnassa.',
      canonical: `${siteUrl}/`,
      locale: 'fi_FI',
      alternateLocale: 'en_GB',
    },
    {
      path: '/en/',
      title: 'Aapo Pihkala - Landscape Architect, Espoo',
      description:
        'Aapo Pihkala is a landscape architect based in Espoo, Finland. Landscape architecture at the intersection of cities, people and nature.',
      canonical: `${siteUrl}/en/`,
      locale: 'en_GB',
      alternateLocale: 'fi_FI',
    },
    {
      path: '/about/',
      title: 'Tietoa minusta - Aapo Pihkala',
      description:
        'Tietoa maisema-arkkitehti Aapo Pihkalasta, työskentelystä ja suunnittelun näkökulmista.',
      canonical: `${siteUrl}/about/`,
      locale: 'fi_FI',
      alternateLocale: 'en_GB',
    },
    {
      path: '/en/about/',
      title: 'About - Aapo Pihkala',
      description:
        'About landscape architect Aapo Pihkala, his work and approach to landscape architecture.',
      canonical: `${siteUrl}/en/about/`,
      locale: 'en_GB',
      alternateLocale: 'fi_FI',
    },
  ] as const) {
    await page.goto(route.path, { waitUntil: 'domcontentloaded' });

    await expectMetaContent(page, 'meta[property="og:type"]', 'website');
    await expectMetaContent(page, 'meta[property="og:site_name"]', 'Aapo Pihkala');
    await expectMetaContent(page, 'meta[property="og:locale"]', route.locale);
    await expectMetaContent(
      page,
      'meta[property="og:locale:alternate"]',
      route.alternateLocale
    );
    await expectMetaContent(page, 'meta[property="og:title"]', route.title);
    await expectMetaContent(
      page,
      'meta[property="og:description"]',
      route.description
    );
    await expectMetaContent(page, 'meta[property="og:url"]', route.canonical);
    await expectMetaContent(page, 'meta[property="og:image"]', metaImageUrl);
    await expectMetaContent(
      page,
      'meta[name="twitter:card"]',
      'summary_large_image'
    );
    await expectMetaContent(page, 'meta[name="twitter:title"]', route.title);
    await expectMetaContent(
      page,
      'meta[name="twitter:description"]',
      route.description
    );
    await expectMetaContent(page, 'meta[name="twitter:image"]', metaImageUrl);

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      route.canonical
    );
  }
});

test('article routes keep one article-specific social metadata set', async ({ page }) => {
  test.skip(!site.publicArticlesEnabled, 'Public article routes are intentionally archived');
  await page.goto('/artikkelit/luontoviisas-piha/', {
    waitUntil: 'domcontentloaded',
  });

  await expectMetaContent(page, 'meta[property="og:type"]', 'article');
  await expect(page.locator('head meta[property="og:title"]')).toHaveCount(1);
  await expect(page.locator('head meta[property="og:description"]')).toHaveCount(1);
  await expect(page.locator('head meta[property="og:image"]')).toHaveCount(1);
  await expect(page.locator('head meta[name="twitter:card"]')).toHaveCount(1);
  await expect(page.locator('head meta[name="twitter:title"]')).toHaveCount(1);
  await expect(page.locator('head meta[name="twitter:description"]')).toHaveCount(1);
  await expect(page.locator('head meta[name="twitter:image"]')).toHaveCount(1);
});

test('sitemap stays consistent with representative noindex routes', async ({ page, request }) => {
  for (const path of ['/current/', '/current2/', '/lab/']) {
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    await expectMetaContent(page, 'meta[name="robots"]', 'noindex,nofollow');
  }

  const indexResponse = await request.get('/sitemap-index.xml');
  expect(indexResponse.ok()).toBe(true);

  const indexBody = await indexResponse.text();
  const sitemapPaths = [...indexBody.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    ([, location]) => new URL(location).pathname
  );
  expect(sitemapPaths.length).toBeGreaterThan(0);

  const sitemapBodies: string[] = [];
  for (const path of sitemapPaths) {
    const response = await request.get(path);
    expect(response.ok()).toBe(true);
    sitemapBodies.push(await response.text());
  }

  const sitemapBody = sitemapBodies.join('\n');
  expect(sitemapBody).toContain(`<loc>${siteUrl}/</loc>`);
  expect(sitemapBody).toContain(`<loc>${siteUrl}/about/</loc>`);
  expect(sitemapBody).not.toContain(`<loc>${siteUrl}/current/`);
  expect(sitemapBody).not.toContain(`<loc>${siteUrl}/current2/`);
  expect(sitemapBody).not.toContain(`<loc>${siteUrl}/lab/`);
});

test('archived articles are not built or linked from the public bilingual site', async ({ page, request }) => {
  test.skip(site.publicArticlesEnabled, 'Public article publishing has been explicitly re-enabled');
  for (const path of ['/', '/en/']) {
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.main-container > .hero')).toBeVisible();
    await expect(page.locator('.main-container > [data-homepage-about-embed]')).toBeVisible();
    await expect(page.locator('.main-container > .feed')).toHaveCount(0);
    await expect(page.locator('.about-portrait__secondary')).not.toContainText(/Sivustolla kirjoitan|On this site I write/i);
    await expect(page.locator('a[href^="/artikkelit/"], a[href^="/en/articles/"]')).toHaveCount(0);
  }

  const slugs = readdirSync(new URL('../../src/content/posts/', import.meta.url))
    .filter((name) => name.endsWith('.md'))
    .map((name) => name.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.md$/, ''));
  expect(slugs.length).toBeGreaterThan(0);
  for (const slug of slugs) {
    for (const prefix of ['/artikkelit/', '/en/articles/']) {
      const response = await request.get(prefix + slug + '/');
      expect(response.status(), prefix + slug).toBe(404);
    }
  }

  const index = await request.get('/sitemap-index.xml');
  expect(index.ok()).toBe(true);
  for (const [, location] of (await index.text()).matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const sitemap = await request.get(new URL(location).pathname);
    expect(sitemap.ok()).toBe(true);
    const body = await sitemap.text();
    expect(body).not.toContain('/artikkelit/');
    expect(body).not.toContain('/en/articles/');
  }
});
