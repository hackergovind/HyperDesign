import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { resolve } from 'path';
import { createHash, createHmac, randomBytes, randomInt, scryptSync, timingSafeEqual } from 'crypto';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_GOOGLE_CLIENT_ID = '482003177465-gi55ecb9sfupj4e4vr6ntj2qerulbf6h.apps.googleusercontent.com';
const SESSION_MAX_AGE_S = 2 * 24 * 60 * 60; // 2 days
const SESSION_MAX_AGE_MS = SESSION_MAX_AGE_S * 1000;

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k) out[k] = v;
  }
  return out;
}

function isHttpsReq(req: any, env: Record<string, string | undefined>): boolean {
  if (env.VERCEL) return true;
  const proto = String(req?.headers?.['x-forwarded-proto'] || '').toLowerCase();
  if (proto.includes('https')) return true;
  return Boolean(req?.socket?.encrypted);
}

function setSessionCookies(
  res: any,
  req: any,
  env: Record<string, string | undefined>,
  user: { name: string; email: string; provider?: string },
  token: string
) {
  const secure = isHttpsReq(req, env) ? '; Secure' : '';
  const exp = Date.now() + SESSION_MAX_AGE_MS;
  const profile = encodeURIComponent(
    JSON.stringify({ name: user.name, email: user.email, provider: user.provider || 'email', exp })
  );
  res.setHeader('Set-Cookie', [
    `hd_session=${encodeURIComponent(token)}; Path=/; Max-Age=${SESSION_MAX_AGE_S}; SameSite=Lax; HttpOnly${secure}`,
    `hd_user=${profile}; Path=/; Max-Age=${SESSION_MAX_AGE_S}; SameSite=Lax${secure}`,
  ]);
}

function clearSessionCookies(res: any, req: any, env: Record<string, string | undefined>) {
  const secure = isHttpsReq(req, env) ? '; Secure' : '';
  res.setHeader('Set-Cookie', [
    `hd_session=; Path=/; Max-Age=0; SameSite=Lax; HttpOnly${secure}`,
    `hd_user=; Path=/; Max-Age=0; SameSite=Lax${secure}`,
  ]);
}

type User = { name: string; email: string; salt: string; hash: string; createdAt: number };
type Pending = { name: string; email: string; salt: string; hash: string; otpHash: string; otpExp: number; tries: number; lastSent: number };
type DB = { users: Record<string, User>; pending: Record<string, Pending> };

export function createAuthHandler(env: Record<string, string | undefined>, defaultRoute?: string) {
  // Vercel functions have a read-only FS apart from /tmp, so durable users live in KV (Upstash/Vercel KV) when configured.
  const DATA_DIR = env.VERCEL ? '/tmp/hd-auth' : resolve(process.cwd(), '.data');
  const DB_FILE = resolve(DATA_DIR, 'auth.json');
  const kv = env.KV_REST_API_URL && env.KV_REST_API_TOKEN
    ? { url: env.KV_REST_API_URL, token: env.KV_REST_API_TOKEN }
    : env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN
      ? { url: env.UPSTASH_REDIS_REST_URL, token: env.UPSTASH_REDIS_REST_TOKEN }
      : null;
  const isProd = () => process.env.NODE_ENV === 'production';

  async function kvCmd(cmd: string[]) {
    const r = await fetch(kv!.url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${kv!.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(cmd),
    });
    if (!r.ok) throw new Error('KV request failed: ' + r.status);
    return (await r.json()).result;
  }

  const readDb = async (): Promise<DB> => {
    try {
      const raw = kv ? await kvCmd(['GET', 'hd:db']) : readFileSync(DB_FILE, 'utf8');
      return typeof raw === 'string' ? JSON.parse(raw) : { users: {}, pending: {} };
    } catch {
      return { users: {}, pending: {} };
    }
  };
  const writeDb = async (db: DB) => {
    if (kv) {
      await kvCmd(['SET', 'hd:db', JSON.stringify(db)]);
      return;
    }
    mkdirSync(DATA_DIR, { recursive: true });
    writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
  };
  const hashPass = (pw: string, salt: string) => scryptSync(pw, salt, 64).toString('hex');

  let secretCache = '';
  const secret = () => {
    if (secretCache) return secretCache;
    if (env.AUTH_SECRET) return (secretCache = env.AUTH_SECRET);
    try {
      const f = resolve(DATA_DIR, 'secret');
      if (existsSync(f)) return (secretCache = readFileSync(f, 'utf8').trim());
      mkdirSync(DATA_DIR, { recursive: true });
      const s = randomBytes(32).toString('hex');
      writeFileSync(f, s);
      return (secretCache = s);
    } catch {
      console.warn('[auth] AUTH_SECRET not set; using an ephemeral secret (set AUTH_SECRET in production).');
      return (secretCache = randomBytes(32).toString('hex'));
    }
  };
  const otpHash = (email: string, otp: string) => createHmac('sha256', secret()).update(email + ':' + otp).digest('hex');
  const makeToken = (u: { name: string; email: string }) => {
    const p = Buffer.from(JSON.stringify({ e: u.email, n: u.name, x: Date.now() + SESSION_MAX_AGE_MS })).toString('base64url');
    return p + '.' + createHmac('sha256', secret()).update(p).digest('base64url');
  };
  const verifyToken = (token: string) => {
    const [p, sig] = String(token || '').split('.');
    if (!p || !sig) return null;
    const want = Buffer.from(createHmac('sha256', secret()).update(p).digest('base64url'));
    const got = Buffer.from(sig);
    if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
    try {
      const d = JSON.parse(Buffer.from(p, 'base64url').toString('utf8'));
      return d && typeof d.e === 'string' && typeof d.x === 'number' && d.x > Date.now() ? d : null;
    } catch {
      return null;
    }
  };

  const stateKvKey = (email: string) => 'hd:state:' + email;
  const stateFile = (email: string) => resolve(DATA_DIR, 'state', createHash('sha256').update(email).digest('hex') + '.json');
  const readUserState = async (email: string): Promise<Record<string, { at: number; v: unknown }>> => {
    try {
      const raw = kv ? await kvCmd(['GET', stateKvKey(email)]) : existsSync(stateFile(email)) ? readFileSync(stateFile(email), 'utf8') : '';
      const parsed = typeof raw === 'string' && raw ? JSON.parse(raw) : null;
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  };
  const writeUserState = async (email: string, state: Record<string, { at: number; v: unknown }>) => {
    if (kv) {
      await kvCmd(['SET', stateKvKey(email), JSON.stringify(state)]);
      return;
    }
    mkdirSync(resolve(DATA_DIR, 'state'), { recursive: true });
    writeFileSync(stateFile(email), JSON.stringify(state));
  };

  async function sendOtp(to: string, name: string, code: string) {
    if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS) return false;
    const port = Number(env.SMTP_PORT || 465);
    const nodemailer = await import('nodemailer');
    const transport = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    });
    const safeName = name.replace(/[<>&]/g, '');
    await transport.sendMail({
      from: env.MAIL_FROM || env.SMTP_USER,
      to,
      subject: `${code} is your HyperDesign verification code`,
      text: `Hi ${safeName},\n\nYour HyperDesign verification code is ${code}. It expires in 10 minutes.\n\nIf you didn't request this, you can ignore this email.`,
      html: `<div style="background:#fafaf9;color:#141413;font-family:system-ui,sans-serif;padding:32px 26px;border-radius:14px;border:1px solid #e7e6e1"><p style="margin:0;font-size:12px;letter-spacing:.12em;color:#66655e;font-weight:600">HYPERDESIGN</p><h1 style="margin:12px 0 8px;font-size:24px;color:#141413;font-weight:600">Verify your email</h1><p style="margin:0 0 18px;font-size:14px;color:#4a4944">Hi ${safeName}, use this code to finish creating your account:</p><p style="margin:0 0 18px;font-size:32px;letter-spacing:.32em;font-weight:700;color:#141413;font-family:ui-monospace,monospace">${code}</p><p style="margin:0;font-size:12px;color:#66655e">Expires in 10 minutes. Ignore this email if you did not request it.</p></div>`,
    });
    return true;
  }

  return async function handler(req: any, res: any) {
    const json = (status: number, body: unknown) => {
      res.statusCode = status;
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Cache-Control', 'no-store');
      res.end(JSON.stringify(body));
    };
    try {
      const readBody = async (limit = 100000): Promise<any> => {
        const parsed = req.body;
        if (parsed && typeof parsed === 'object') return parsed;
        if (typeof parsed === 'string') {
          try {
            return JSON.parse(parsed || '{}');
          } catch {
            return {};
          }
        }
        const raw = await new Promise<string>((done) => {
          let s = '';
          req.on('data', (c: Buffer) => {
            s += c;
            if (s.length > limit) {
              req.destroy();
              done('');
            }
          });
          req.on('end', () => done(s));
          req.on('error', () => done(''));
        });
        try {
          return JSON.parse(raw || '{}');
        } catch {
          return {};
        }
      };
      // Vite middleware strips the mount prefix; Vercel functions get the full /api/auth/... path (or use defaultRoute fallback).
      const route = defaultRoute || (req.url || '').split('?')[0].replace(/^\/api\/auth/, '');

      if (route === '/logout') {
        clearSessionCookies(res, req, env);
        return json(200, { ok: true });
      }

      if (route === '/state') {
        const cookies = parseCookies(req.headers?.cookie);
        const cookieToken = cookies.hd_session ? decodeURIComponent(cookies.hd_session) : '';
        const bearerToken = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
        const session = verifyToken(cookieToken || bearerToken);
        if (!session) return json(401, { error: 'Please log in.' });
        if (req.method === 'GET') return json(200, { state: await readUserState(session.e) });
        if (req.method !== 'POST') return json(405, { error: 'Method not allowed' });
        const body = await readBody(2_000_000);
        const key = String(body.key || '');
        if (key !== 'landscape' && key !== 'board') return json(400, { error: 'Unknown state key.' });
        const at = Number(body.at) || Date.now();
        const state = await readUserState(session.e);
        // Last write wins; an older timestamp never overwrites newer saved data.
        if (!state[key] || at >= Number(state[key].at || 0)) {
          state[key] = { at, v: body.v };
          await writeUserState(session.e, state);
        }
        return json(200, { ok: true });
      }

      if (req.method !== 'POST') return json(405, { error: 'Method not allowed' });
      const body = await readBody();
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      const db = await readDb();

      if (route === '/signup/request-otp') {
        const name = String(body.name || '').trim();
        if (name.length < 2 || name.length > 80) return json(400, { error: 'Please enter your full name.' });
        if (!EMAIL_RE.test(email) || email.length > 254) return json(400, { error: 'Please enter a valid email address.' });
        if (password.length < 8 || password.length > 128) return json(400, { error: 'Password must be at least 8 characters.' });
        if (db.users[email]) return json(409, { error: 'An account with this email already exists. Log in instead.' });
        const prev = db.pending[email];
        if (prev && Date.now() - prev.lastSent < 30000) return json(429, { error: 'Please wait a few seconds before requesting a new code.' });

        const otp = String(randomInt(0, 1000000)).padStart(6, '0');
        const salt = randomBytes(16).toString('hex');
        db.pending[email] = {
          name,
          email,
          salt,
          hash: hashPass(password, salt),
          otpHash: otpHash(email, otp),
          otpExp: Date.now() + 10 * 60000,
          tries: 0,
          lastSent: Date.now(),
        };
        await writeDb(db);
        let sent = false;
        try {
          sent = await sendOtp(email, name, otp);
        } catch (e) {
          console.error('[auth] SMTP send failed:', (e as Error).message);
        }
        if (sent) return json(200, { ok: true });
        if (!isProd()) {
          console.log(`[auth] dev OTP for ${email}: ${otp}`);
          return json(200, { ok: true, dev: true, otp });
        }
        delete db.pending[email];
        await writeDb(db);
        return json(503, { error: 'Email delivery is not configured. Set SMTP_HOST, SMTP_USER, and SMTP_PASS in your environment variables (or use Google Sign-In).' });
      }

      if (route === '/signup/verify-otp') {
        const otp = String(body.otp || '').replace(/\D/g, '');
        const p = db.pending[email];
        if (!p) return json(400, { error: 'No pending sign-up for this email. Please start again.' });
        if (Date.now() > p.otpExp) {
          delete db.pending[email];
          await writeDb(db);
          return json(400, { error: 'Verification code expired. Please request a new one.' });
        }
        if (p.tries >= 5) return json(429, { error: 'Too many incorrect attempts. Please request a new code.' });
        const want = Buffer.from(p.otpHash, 'hex');
        const got = Buffer.from(otpHash(email, otp), 'hex');
        if (otp.length !== 6 || want.length !== got.length || !timingSafeEqual(want, got)) {
          p.tries++;
          await writeDb(db);
          return json(400, { error: `Incorrect code. ${Math.max(0, 5 - p.tries)} attempts left.` });
        }
        const user: User = { name: p.name, email, salt: p.salt, hash: p.hash, createdAt: Date.now() };
        db.users[email] = user;
        delete db.pending[email];
        await writeDb(db);
        const token = makeToken(user);
        setSessionCookies(res, req, env, { name: user.name, email: user.email, provider: 'email' }, token);
        return json(200, { ok: true, user: { name: user.name, email: user.email }, expiresIn: SESSION_MAX_AGE_S });
      }

      if (route === '/login') {
        const user = db.users[email];
        if (!user) {
          if (db.pending[email]) return json(403, { error: 'This email is not verified yet. Sign up again to get a new code.' });
          return json(401, { error: 'Incorrect email or password.' });
        }
        const a = Buffer.from(user.hash, 'hex');
        const b = Buffer.from(hashPass(password, user.salt), 'hex');
        if (a.length !== b.length || !timingSafeEqual(a, b)) return json(401, { error: 'Incorrect email or password.' });
        const token = makeToken(user);
        setSessionCookies(res, req, env, { name: user.name, email: user.email, provider: 'email' }, token);
        return json(200, { ok: true, user: { name: user.name, email: user.email }, expiresIn: SESSION_MAX_AGE_S });
      }

      if (route === '/google') {
        const credential = String(body.credential || '');
        if (!credential) return json(400, { error: 'Missing Google credential.' });
        const r = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(credential));
        const info: any = r.ok ? await r.json() : null;
        const clientId = env.GOOGLE_CLIENT_ID || DEFAULT_GOOGLE_CLIENT_ID;
        if (!info || info.aud !== clientId || typeof info.email !== 'string' || String(info.email_verified) !== 'true') {
          return json(401, { error: 'Google sign-in could not be verified. Please try again.' });
        }
        const gEmail = info.email.trim().toLowerCase();
        if (!EMAIL_RE.test(gEmail) || gEmail.length > 254) return json(400, { error: 'Please enter a valid email address.' });
        const gName = String(info.name || '').trim().slice(0, 80) || gEmail.split('@')[0];
        const existing = db.users[gEmail];
        const gUser: User = existing || { name: gName, email: gEmail, salt: '', hash: '', createdAt: Date.now() };
        if (!existing) {
          db.users[gEmail] = gUser;
          await writeDb(db);
        }
        const token = makeToken(gUser);
        setSessionCookies(res, req, env, { name: gUser.name || gName, email: gEmail, provider: 'google' }, token);
        return json(200, { ok: true, user: { name: gUser.name || gName, email: gEmail }, expiresIn: SESSION_MAX_AGE_S });
      }

      return json(404, { error: 'Not found' });
    } catch (e) {
      console.error('[auth] error:', e);
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Server error. Please try again.' }));
    }
  };
}
