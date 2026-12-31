import { defineConfig } from '@playwright/test';

// Interaction suite (tests/browser) is outside the default tests/e2e testDir.
export default defineConfig({
  testDir: '.',
  testMatch: 'private-model-interactions.spec.ts',
  workers: 1,
  retries: 0,
  reporter: [['line'], ['json', { outputFile: '../../test-results/interactions.json' }]],
  use: { browserName: 'chromium', trace: 'off' },
});
