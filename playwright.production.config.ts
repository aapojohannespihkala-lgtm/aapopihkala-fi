import { defineConfig } from '@playwright/test';

// Protected, main-only production probe. Never start the local Astro preview.
export default defineConfig({
  testDir: './tests/production',
  fullyParallel: false,
  forbidOnly: true,
  retries: 0,
  workers: 1,
  reporter: 'line',
  use: {
    viewport: { width: 1280, height: 900 },
    screenshot: 'off',
    trace: 'off',
    video: 'off',
  },
});
