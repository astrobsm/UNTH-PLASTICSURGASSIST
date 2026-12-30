/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import os from 'os';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    // Full runs (~230 files) on a loaded Windows machine: the default threads
    // pool started one jsdom worker per spare core, the box ran out of memory,
    // module transforms slowed to minutes and the run ended with
    // "[vitest-worker]: Timeout calling fetch" (a 60 s worker→main RPC limit
    // that is not configurable) even though every test passed. Child processes
    // are sturdier than worker threads on Windows, and capping them at half the
    // cores (max 4) keeps the main process able to answer its workers.
    pool: 'forks',
    poolOptions: {
      forks: {
        minForks: 1,
        maxForks: Math.max(1, Math.min(4, Math.floor(os.cpus().length / 2))),
      },
    },
    // Under that load a 5 s default timed out tests that take well under a
    // second on an idle machine. These are ceilings, not expected durations.
    testTimeout: 30_000,
    hookTimeout: 60_000,
    teardownTimeout: 30_000,
    // e2e/ holds Playwright specs — they match Vitest's default *.spec.ts glob
    // but import @playwright/test, so Vitest would collect and fail them.
    exclude: ['**/node_modules/**', '**/dist/**', 'e2e/**', 'e2e-harness/**'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'src/test/',
        '**/*.d.ts',
        '**/*.config.*',
        '**/mockData',
        '**/dist'
      ]
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
});
