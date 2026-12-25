const DEFAULT_NVIDIA_MODEL = 'nvidia/nemotron-3.5-lightning-30b-a3b';

function sendJson(res: any, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

async function readBody(req: any): Promise<any> {
  const parsed = req.body;
  if (parsed && typeof parsed === 'object') return parsed;
  if (typeof parsed === 'string') {
    try {
      return JSON.parse(parsed || '{}');
    } catch {
      return {};
    }
  }
  return new Promise((resolveBody) => {
    let s = '';
    req.on('data', (c: Buffer) => {
      s += c;
      if (s.length > 500_000) {
        req.destroy();
        resolveBody('');
      }
    });
    req.on('end', () => {
      try {
        resolveBody(s ? JSON.parse(s) : {});
      } catch {
        resolveBody({});
      }
    });
    req.on('error', () => resolveBody({}));
  });
}

export function createNvidiaStatusHandler(env: Record<string, string | undefined>) {
  return async function handler(_req: any, res: any) {
    const apiKey = env.NVIDIA_API_KEY || '';
    const defaultModel = env.NVIDIA_MODEL || DEFAULT_NVIDIA_MODEL;
    sendJson(res, 200, {
      configured: Boolean(apiKey),
      model: defaultModel,
    });
  };
}

export function createNvidiaChatHandler(env: Record<string, string | undefined>) {
  return async function handler(req: any, res: any) {
    if (req.method !== 'POST') {
      sendJson(res, 405, { error: 'Method not allowed' });
      return;
    }
    const apiKey = env.NVIDIA_API_KEY || '';
    const defaultModel = env.NVIDIA_MODEL || DEFAULT_NVIDIA_MODEL;
    if (!apiKey) {
      sendJson(res, 503, { error: 'NVIDIA_API_KEY is not configured in environment variables.' });
      return;
    }
    try {
      const body = (await readBody(req)) as {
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
      res.setHeader('Cache-Control', 'no-store');
      res.end(text);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'NVIDIA proxy request failed';
      sendJson(res, 502, { error: message });
    }
  };
}
