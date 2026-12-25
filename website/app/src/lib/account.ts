export interface AccountSession {
  name: string;
  email: string;
  provider?: string;
  exp?: number;
}

export const PENDING_LANDSCAPE_KEY = 'hd_pending_save_landscape';
export const PENDING_BOARD_KEY = 'hd_pending_save_board';
export const PENDING_ACTION_KEY = 'hd_pending_action';
export const SESSION_MAX_AGE_S = 2 * 24 * 60 * 60; // 2 days

export type SignInReason = 'save' | 'ai-chat' | 'ai-head';

function readCookie(name: string): string | null {
  try {
    const prefix = `${name}=`;
    for (const part of document.cookie.split(';')) {
      const trimmed = part.trim();
      if (trimmed.startsWith(prefix)) {
        return decodeURIComponent(trimmed.slice(prefix.length));
      }
    }
  } catch {
    // ignore
  }
  return null;
}

export function getSession(): AccountSession | null {
  try {
    const raw = readCookie('hd_user');
    if (!raw) return null;
    const u = JSON.parse(raw);
    if (!u || typeof u.email !== 'string' || !u.email) return null;
    if (typeof u.exp === 'number' && u.exp <= Date.now()) {
      clearClientCookie();
      return null;
    }
    return {
      name: String(u.name || u.email),
      email: u.email,
      provider: typeof u.provider === 'string' ? u.provider : undefined,
      exp: typeof u.exp === 'number' ? u.exp : undefined,
    };
  } catch {
    return null;
  }
}

export function isSignedIn(): boolean {
  return Boolean(getSession()?.email);
}

function clearClientCookie() {
  try {
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `hd_user=; Path=/; Max-Age=0; SameSite=Lax${secure}`;
    localStorage.removeItem('hd_user');
  } catch {
    // ignore
  }
}

export function signOut(): Promise<void> {
  clearClientCookie();
  return fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'same-origin',
    keepalive: true,
  })
    .then(() => undefined)
    .catch(() => undefined);
}

export function stashPendingSave(landscape?: unknown, board?: unknown, action?: SignInReason) {
  try {
    if (landscape) {
      sessionStorage.setItem(PENDING_LANDSCAPE_KEY, JSON.stringify({ at: Date.now(), v: landscape }));
    }
    if (board) {
      sessionStorage.setItem(PENDING_BOARD_KEY, JSON.stringify({ at: Date.now(), v: board }));
    }
    if (action) {
      sessionStorage.setItem(PENDING_ACTION_KEY, action);
    }
  } catch {
    // ignore quota
  }
}

export function consumePendingAction(): SignInReason | null {
  try {
    const raw = sessionStorage.getItem(PENDING_ACTION_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(PENDING_ACTION_KEY);
    if (raw === 'save' || raw === 'ai-chat' || raw === 'ai-head') return raw;
  } catch {
    // ignore
  }
  return null;
}

export function consumePendingSave<T>(key: string): { at: number; v: T } | null {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    sessionStorage.removeItem(key);
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.at === 'number' && parsed.v) return parsed;
  } catch {
    // ignore
  }
  return null;
}

export function userScopedKey(base: string): string {
  const email = getSession()?.email;
  return email ? `${base}:${email.toLowerCase()}` : base;
}
