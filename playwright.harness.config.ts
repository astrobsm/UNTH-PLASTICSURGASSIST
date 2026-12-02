import { defineConfig, devices } from '@playwright/test';

/**
 * Component harness tests (e2e-harness/): single components on test-only pages
 * served by the Vite dev server — no login, no API. Separate from the offline
 * PWA suite (playwright.config.ts), which needs a production build.
 *
 *   npm run e2e:harness
 */
export default defineConfig({
  testDir: './e2e-harness',
  workers: 1,
  timeout: 60_000,
  use: { baseURL: 'http://localhost:5179', ...devices['Desktop Chrome'] },
  webServer: {
    command: 'npx vite --port 5179 --strictPort',
    url: 'http://localhost:5179/e2e-harness/margin-tracer.html',
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
