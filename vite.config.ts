import { defineConfig, normalizePath } from 'vite'
import { resolve } from 'path'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

/**
 * Load the app's stylesheet without blocking the first paint. Vite emits it
 * as a render-blocking <link>; on a poor connection the page then stayed
 * blank — not even the inline loading screen — until it arrived. It becomes
 * a preload that switches itself on; main.tsx waits for it before mounting.
 */
const nonBlockingAppCss = () => ({
  name: 'non-blocking-app-css',
  apply: 'build' as const,
  transformIndexHtml: {
    order: 'post' as const,
    // The app page only: the family page (family-briefing.html) has its own small CSS and no wait.
    handler: (html: string, ctx: { path: string }) => (!ctx.path.endsWith('index.html') ? html : html.replace(
      /<link rel="stylesheet"( crossorigin)? href="(\/assets\/[^"]+\.css)">/g,
      (_m: string, co = '', href: string) =>
        `<link rel="preload" as="style"${co} href="${href}" data-app-css onload="this.onload=null;this.rel='stylesheet'">`
        + `<noscript><link rel="stylesheet" href="${href}"></noscript>`,
    )),
  },
})

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    nonBlockingAppCss(),
    // Only include PWA plugin in production — it causes crashes and
    // service-worker caching issues during local development.
    mode === 'production' && VitePWA({
      // Use injectManifest so we fully control the SW (src/sw.ts)
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.ts',
      registerType: 'prompt',   // We handle update prompt in-app
      injectRegister: false,    // We register manually in main.tsx

      includeAssets: [
        'favicon.png',
        'apple-touch-icon.png',
        'logo.png',
        'icon-192.png',
        'icon-512.png',
        'offline.html',
      ],

      manifest: {
        name: 'Plastic Surgeon Assistant',
        short_name: 'PS Assistant',
        description: 'Clinical assistant for plastic surgery workflows - Works fully offline!',
        theme_color: '#0E9F6E',
        background_color: '#F9FAFB',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        orientation: 'portrait-primary',
        categories: ['medical', 'health', 'education'],
        icons: [
          {
            src: 'logo.png',
            sizes: 'any',
            type: 'image/png',
          },
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable',
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
          {
            src: 'apple-touch-icon.png',
            sizes: '180x180',
            type: 'image/png',
            purpose: 'any',
          },
        ],
        shortcuts: [
          {
            name: 'Patient List',
            short_name: 'Patients',
            description: 'View patient list',
            url: '/patients',
            icons: [{ src: '/logo.png', sizes: '96x96' }],
          },
          {
            name: 'Admissions',
            short_name: 'Admit',
            description: 'Admission & discharge',
            url: '/admission-discharge',
            icons: [{ src: '/logo.png', sizes: '96x96' }],
          },
          {
            name: 'Ward Rounds',
            short_name: 'Rounds',
            description: 'Ward rounds',
            url: '/ward-rounds',
            icons: [{ src: '/logo.png', sizes: '96x96' }],
          },
          {
            name: 'MCQ Assessment',
            short_name: 'MCQ',
            description: 'Take MCQ test',
            url: '/mcq-education',
            icons: [{ src: '/logo.png', sizes: '96x96' }],
          },
        ],
      },

      // InjectManifest Workbox config
      injectManifest: {
        // mjs is included for the pdf.js worker, which Vite emits as .mjs.
        // Without it the worker is not precached and reading a PDF report
        // fails offline — the one condition the module is built for.
        globPatterns: ['**/*.{js,mjs,css,html,ico,png,svg,woff,woff2,json}'],
        // The OCR engine (~5.7 MB of wasm cores + traineddata) is deliberately
        // NOT precached: precaching is all-or-nothing, so bundling it would push
        // several minutes onto the very first install before the app becomes
        // usable. It is warmed separately, in the background, by
        // cacheWarmer.warmOfflineAssets() — see the /tesseract/ route in sw.ts.
        // Lecture-depth CME articles (~100 KB each, dozens of them) are not
        // precached either: each is cached the first time it is opened
        // (the cme-article route in sw.ts).
        globIgnores: ['tesseract/**', 'assets/cme-article-*.js'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      },

      // Development options — disabled to prevent SW caching conflicts with HMR
      devOptions: {
        enabled: false,
        type: 'module',
      },
    })
  ].filter(Boolean),
  server: {
    proxy: {
      // API calls go to the local API server. Not /api/_lib/: the client
      // imports a few shared pure modules from there (unit call pattern,
      // nutrition kinds), which Vite must serve as source.
      '^/api/(?!_lib/)': {
        target: 'http://localhost:3005',
        changeOrigin: true,
        secure: false,
      }
    }
  },
  // Build optimization for offline
  build: {
    sourcemap: false,
    // Use esbuild (default) for much faster minification (~10x faster than terser)
    minify: 'esbuild',
    cssCodeSplit: true,
    rollupOptions: {
      // Two pages: the EMR, and the family briefing link (a separate, small
      // page that loads none of the EMR — see src/family/main.tsx).
      // Full forward-slash paths: on Windows a bare or backslashed path broke
      // Vite's inline-<style> handling ("No matching HTML proxy module").
      input: { index: normalizePath(resolve(__dirname, 'index.html')), family: normalizePath(resolve(__dirname, 'family-briefing.html')) },
      output: {
        // Named so the service worker can leave them out of the install download.
        chunkFileNames: (chunk) =>
          (chunk.facadeModuleId || '').replace(/\\/g, '/').includes('/data/cme/deep/articles/')
            ? 'assets/cme-article-[name]-[hash].js'
            : 'assets/[name]-[hash].js',
        manualChunks(id) {
          // Rollup's CommonJS interop helpers are needed by almost every chunk.
          // Left to itself Rollup put them inside vendor-ml (TensorFlow,
          // 1.8 MB), so EVERY page — Login included — downloaded TensorFlow
          // before the first screen showed: a white screen for 20 s+ on a
          // poor connection. A tiny chunk of their own keeps that off start-up.
          // Same for Vite's lazy-loading helper (__vitePreload), which every
          // page uses to open the next screen; it had landed in vendor-pdf.
          if (id.includes('commonjsHelpers') || id.includes('commonjs-dynamic-modules') || id.includes('vite/preload-helper')
            // Empty stand-ins for Node built-ins that several libraries share.
            || id.includes('__vite-browser-external')) return 'vendor-helpers';
          // Core React
          // react-dom/server is only for slide export; keep it off the first load.
          if (id.includes('react-dom-server') || id.includes('react-dom/server')) return 'vendor-react-server';
          if (id.includes('react-dom')) return 'vendor-react';
          if (id.includes('react-router')) return 'vendor-react';
          if (id.includes('node_modules/react/')) return 'vendor-react';
          // UI libraries
          if (id.includes('lucide-react')) return 'vendor-ui';
          if (id.includes('react-hot-toast')) return 'vendor-ui';
          if (id.includes('@tanstack/react-query')) return 'vendor-ui';
          // Database
          if (id.includes('dexie')) return 'vendor-db';
          // Date utilities
          if (id.includes('date-fns')) return 'vendor-datefns';
          // PDF/Canvas (only needed for document generation)
          // jspdf-autotable imports nothing; kept apart so the screens that
          // import it statically do not drag jsPDF itself onto their first load.
          if (id.includes('jspdf-autotable')) return 'vendor-pdf-table';
          if (id.includes('html2canvas')) return 'vendor-pdf';
          if (id.includes('jspdf')) return 'vendor-pdf';
          // Heavy ML/OCR libs — isolated so they never block first load
          if (id.includes('@tensorflow')) return 'vendor-ml';
          if (id.includes('tesseract')) return 'vendor-ocr';
          // AI (only needed for AI features)
          if (id.includes('openai')) return 'vendor-ai';
          // Sanitization
          if (id.includes('dompurify')) return 'vendor-sanitize';
          // State management
          if (id.includes('zustand')) return 'vendor-state';
          // UUID
          if (id.includes('uuid')) return 'vendor-utils';
          // Drug database (large static data)
          if (id.includes('bnfDrugDatabase') || id.includes('drugInteractions')) return 'data-drugs';
        }
      }
    }
  }
}))