import { readFileSync } from 'fs';
import { resolve } from 'path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { createAuthHandler } from './server/auth';

function serveRootLandingHtml(): Plugin {
  return {
    name: 'serve-root-landing-html',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0];
        if (url === '/' || url === '/index.html') {
          const html = readFileSync(resolve(__dirname, 'public/index.html'), 'utf-8');
          res.statusCode = 200;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(html);
          return;
        }
        next();
      });
    },
  };
}

/* email + password auth API — dev/preview via Vite middleware, production via Vercel functions in api/ */
function authApi(env: Record<string, string | undefined>): Plugin {
  const handler = createAuthHandler(env);
  return {
    name: 'hyperdesign-auth-api',
    configureServer(server) {
      server.middlewares.use('/api/auth', handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/auth', handler);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, '');
  return {
    plugins: [serveRootLandingHtml(), authApi(env), react()],
    build: {
      rollupOptions: {
        input: {
          studio: resolve(__dirname, 'studio.html'),
        },
      },
    },
  };
});
