import { defineConfig } from '@playwright/test';

// Interaction suite (tests/browser) is outside the default tests/e2e testDir.
export default defineConfig({
  testDir: '.',
  testMatch: 'private-model-interactions.spec.ts',
  workers: 1,
  // Shards split by test, not by file (the suite is one file).
  fullyParallel: true,
  retries: 0,
  reporter: [['line'], ['json', { outputFile: '../../test-results/interactions.json' }]],
  use: {
    browserName: 'chromium',
    trace: 'off',
    // 31.12.2026 first production run: every page died while the 87 MB model loaded in headless Chromium.
    launchOptions: { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--js-flags=--max-old-space-size=8192'] },
  },
});
