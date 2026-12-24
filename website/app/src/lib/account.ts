export interface AccountSession {
  name: string;
  email: string;
  token?: string;
}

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

export function userScopedKey(base: string): string {
  const email = getSession()?.email;
  return email ? `${base}:${email.toLowerCase()}` : base;
}
