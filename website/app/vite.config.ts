import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { resolve } from 'path';
import { createHmac, randomBytes, randomInt, scryptSync, timingSafeEqual } from 'crypto';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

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

/* ---------- email + password auth API (runs inside Vite dev & preview server) ---------- */
const DATA_DIR = resolve(__dirname, '.data');
const DB_FILE = resolve(DATA_DIR, 'auth.json');
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type User = { name: string; email: string; salt: string; hash: string; createdAt: number };
type Pending = { name: string; email: string; salt: string; hash: string; otpHash: string; otpExp: number; tries: number; lastSent: number };
type DB = { users: Record<string, User>; pending: Record<string, Pending> };

const readDb = (): DB => {
  try {
    return JSON.parse(readFileSync(DB_FILE, 'utf8'));
  } catch {
    return { users: {}, pending: {} };
  }
};
const writeDb = (db: DB) => {
  mkdirSync(DATA_DIR, { recursive: true });
  writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
};
const hashPass = (pw: string, salt: string) => scryptSync(pw, salt, 64).toString('hex');

function authApi(env: Record<string, string>): Plugin {
  let secretCache = '';
  const secret = () => {
    if (secretCache) return secretCache;
    if (env.AUTH_SECRET) return (secretCache = env.AUTH_SECRET);
    const f = resolve(DATA_DIR, 'secret');
    if (existsSync(f)) return (secretCache = readFileSync(f, 'utf8').trim());
    mkdirSync(DATA_DIR, { recursive: true });
    const s = randomBytes(32).toString('hex');
    writeFileSync(f, s);
    return (secretCache = s);
  };
  const otpHash = (email: string, otp: string) => createHmac('sha256', secret()).update(email + ':' + otp).digest('hex');
  const makeToken = (u: { name: string; email: string }) => {
    const p = Buffer.from(JSON.stringify({ e: u.email, n: u.name, x: Date.now() + 7 * 864e5 })).toString('base64url');
    return p + '.' + createHmac('sha256', secret()).update(p).digest('base64url');
  };
  const isProd = () => process.env.NODE_ENV === 'production';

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
      html: `<div style="background:#0e0904;color:#f5f4f7;font-family:system-ui,sans-serif;padding:36px 28px;border-radius:16px"><p style="margin:0;font-size:11px;letter-spacing:.22em;color:#e7bd64">HYPERDESIGN STUDIO</p><h1 style="margin:14px 0 10px;font-size:26px;color:#f7e6c4;font-weight:600">Verify your email</h1><p style="margin:0 0 18px;font-size:14px;color:rgba(245,244,247,.7)">Hi ${safeName}, use this code to finish creating your account:</p><p style="margin:0 0 18px;font-size:34px;letter-spacing:.32em;font-weight:700;color:#e7bd64">${code}</p><p style="margin:0;font-size:12px;color:rgba(245,244,247,.5)">It expires in 10 minutes. If you didn't request this, ignore this email.</p></div>`,
    });
    return true;
  }

  const handler = async (req: any, res: any) => {
    const json = (status: number, body: unknown) => {
      res.statusCode = status;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(body));
    };
    try {
      if (req.method !== 'POST') return json(405, { error: 'Method not allowed' });
      const body: any = await new Promise((done) => {
        let raw = '';
        req.on('data', (c: Buffer) => {
          raw += c;
          if (raw.length > 100000) req.destroy();
        });
        req.on('end', () => {
          try {
            done(JSON.parse(raw || '{}'));
          } catch {
            done({});
          }
        });
      });
      const route = (req.url || '').split('?')[0];
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      const db = readDb();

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
        writeDb(db);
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
        writeDb(db);
        return json(503, { error: 'Email delivery is not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASS in .env.local.' });
      }

      if (route === '/signup/verify-otp') {
        const otp = String(body.otp || '').replace(/\D/g, '');
        const p = db.pending[email];
        if (!p) return json(400, { error: 'No pending sign-up for this email. Please start again.' });
        if (Date.now() > p.otpExp) {
          delete db.pending[email];
          writeDb(db);
          return json(400, { error: 'Verification code expired. Please request a new one.' });
        }
        if (p.tries >= 5) return json(429, { error: 'Too many incorrect attempts. Please request a new code.' });
        const want = Buffer.from(p.otpHash, 'hex');
        const got = Buffer.from(otpHash(email, otp), 'hex');
        if (otp.length !== 6 || want.length !== got.length || !timingSafeEqual(want, got)) {
          p.tries++;
          writeDb(db);
          return json(400, { error: `Incorrect code. ${Math.max(0, 5 - p.tries)} attempts left.` });
        }
        const user: User = { name: p.name, email, salt: p.salt, hash: p.hash, createdAt: Date.now() };
        db.users[email] = user;
        delete db.pending[email];
        writeDb(db);
        return json(200, { ok: true, token: makeToken(user), user: { name: user.name, email: user.email } });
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
        return json(200, { ok: true, token: makeToken(user), user: { name: user.name, email: user.email } });
      }

      return json(404, { error: 'Not found' });
    } catch (e) {
      console.error('[auth] error:', e);
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Server error. Please try again.' }));
    }
  };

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
