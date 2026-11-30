import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { getSocialDashboardData } from './api/_lib/fetchSocialDashboard.js';

function socialDashboardMiddleware() {
  const mount = (middlewares) => {
    middlewares.use('/api/social-dashboard', async (req, res, next) => {
      if (req.method !== 'GET') return next();
      try {
        const parsed = new URL(req.url || '/', 'http://localhost');
        const forceRefresh = parsed.searchParams.get('refresh') === '1';
        const data = await getSocialDashboardData({ forceRefresh });
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.setHeader('Cache-Control', forceRefresh ? 'no-store' : 'public, max-age=60');
        res.end(JSON.stringify(data));
      } catch (err) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(
          JSON.stringify({
            error: err?.message || 'Unable to load social telemetry',
            generatedAt: new Date().toISOString(),
          })
        );
      }
    });
  };

  return {
    name: 'social-dashboard-api',
    configureServer(server) {
      mount(server.middlewares);
    },
    configurePreviewServer(server) {
      mount(server.middlewares);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), socialDashboardMiddleware()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three') || id.includes('node_modules/@react-three')) {
            return 'vendor-three';
          }
          if (id.includes('node_modules/framer-motion')) {
            return 'vendor-motion';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
          if (id.includes('node_modules/i18next') || id.includes('node_modules/react-i18next')) {
            return 'vendor-i18n';
          }
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
});
