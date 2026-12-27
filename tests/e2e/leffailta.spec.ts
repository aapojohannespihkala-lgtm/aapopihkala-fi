import { expect, test } from '@playwright/test';

test('film shortlist renders 15 linked cards and can sort by duration or rating', async ({ page }) => {
  // Avoid making CI depend on the external poster CDN. The URLs are checked separately.
  await page.route('https://images.justwatch.com/**', route => route.fulfill({
    status: 200, contentType: 'image/svg+xml',
    body: '<svg xmlns="http://www.w3.org/2000/svg" width="592" height="841"><rect width="100%" height="100%" fill="#333"/></svg>',
  }));
  await page.goto('/current/movies/');
  const cards = page.locator('.films > li');
  await expect(cards).toHaveCount(15);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { name: 'Movies', exact: true })).toBeVisible();
  await expect(page.locator('option[value=rating]')).toHaveText('IMDb rating');
  await expect(cards.first()).toContainText('Ray Gunn (2026)');
  await expect(cards.first().locator('a')).toHaveAttribute('href', 'https://www.imdb.com/title/tt18270542/');
  await expect(cards.nth(1)).toContainText('Gremlins 2');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex,nofollow');
  await expect(page.locator('.film img')).toHaveCount(15);
  await expect(page.locator('.film img').first()).toHaveAttribute('src', /https:\/\/images\.justwatch\.com\/poster\//);
  await page.locator('#movie-order').selectOption('runtime');
  await expect(cards.first()).toContainText('What We Do in the Shadows');
  await page.locator('#movie-order').selectOption('rating');
  await expect(cards.first()).toContainText('Paprika');
  await page.locator('#movie-order').selectOption('curated');
  await expect(cards.first()).toContainText('Ray Gunn');
  await page.setViewportSize({ width: 1440, height: 900 });
  expect(await page.locator('.films').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(4);
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.locator('.films').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});


test('previous shortlist URL redirects to Movies', async ({ page }) => {
  await page.goto('/current/leffailta/', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(/\/current\/movies\/$/);
  await expect(page.getByRole('heading', { name: 'Movies', exact: true })).toBeVisible();
});
