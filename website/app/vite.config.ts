import { readFileSync } from 'fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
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

function readJsonBody(req: IncomingMessage): Promise<unknown> {
  return new Promise((resolveBody, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk) => chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolveBody(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

/* NVIDIA Nemotron 3.5 Lightning server-side proxy — keeps API key out of the browser bundle */
function nvidiaProxyPlugin(apiKey: string, defaultModel: string): Plugin {
  const attach = (middlewares: {
    use: (
      route: string,
      handler: (req: IncomingMessage, res: ServerResponse, next: () => void) => void
    ) => void;
  }) => {
    middlewares.use('/api/nvidia/status', (_req, res) => {
      sendJson(res, 200, {
        configured: Boolean(apiKey),
        model: defaultModel,
      });
    });

    middlewares.use('/api/nvidia/chat', async (req, res, next) => {
      if (req.method !== 'POST') {
        next();
        return;
      }
      if (!apiKey) {
        sendJson(res, 503, { error: 'NVIDIA_API_KEY is not configured in website/app/.env.local' });
        return;
      }
      try {
        const body = (await readJsonBody(req)) as {
          messages?: { role: string; content: string }[];
          temperature?: number;
          max_tokens?: number;
          model?: string;
        };
        if (!Array.isArray(body.messages) || body.messages.length === 0) {
          sendJson(res, 400, { error: 'messages array is required' });
          return;
        }
        const upstream = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: body.model || defaultModel,
            messages: body.messages,
            temperature: body.temperature ?? 0.25,
            max_tokens: body.max_tokens ?? 3600,
            chat_template_kwargs: { enable_thinking: false },
          }),
        });
        const text = await upstream.text();
        res.statusCode = upstream.status;
        res.setHeader('Content-Type', 'application/json');
        res.end(text);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'NVIDIA proxy request failed';
        sendJson(res, 502, { error: message });
      }
    });
  };

  return {
    name: 'nvidia-nemotron-proxy',
    configureServer(server) {
      attach(server.middlewares);
    },
    configurePreviewServer(server) {
      attach(server.middlewares);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, '');
  const nvidiaKey = env.NVIDIA_API_KEY || '';
  const nvidiaModel = env.NVIDIA_MODEL || 'nvidia/nemotron-3.5-lightning-30b-a3b';

  return {
    plugins: [serveRootLandingHtml(), authApi(env), nvidiaProxyPlugin(nvidiaKey, nvidiaModel), react()],
    build: {
      rollupOptions: {
        input: {
          studio: resolve(__dirname, 'studio.html'),
        },
      },
    },
  };
});
