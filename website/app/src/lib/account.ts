export interface AccountSession {
  name: string;
  email: string;
  token?: string;
}

export const PENDING_LANDSCAPE_KEY = 'hd_pending_save_landscape';
export const PENDING_BOARD_KEY = 'hd_pending_save_board';
export const PENDING_ACTION_KEY = 'hd_pending_action';

export type SignInReason = 'save' | 'ai-chat' | 'ai-head';

function decodePayload(payload: string): any {
  const b = payload.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b + '='.repeat((4 - (b.length % 4)) % 4));
  return JSON.parse(
    decodeURIComponent(bin.split('').map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''))
  );
}

export function getSession(): AccountSession | null {
  try {
    const u = JSON.parse(localStorage.getItem('hd_user') || 'null');
    if (!u || typeof u.email !== 'string' || !u.email) return null;
    if (u.token) {
      const d = decodePayload(String(u.token).split('.')[0]);
      if (typeof d.x === 'number' && d.x < Date.now()) return null;
    }
    return u;
  } catch {
    return null;
  }
}

export function isSignedIn(): boolean {
  const s = getSession();
  return Boolean(s?.email && s?.token);
}

export function signOut() {
  try {
    localStorage.removeItem('hd_user');
  } catch {
    // ignore
  }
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
