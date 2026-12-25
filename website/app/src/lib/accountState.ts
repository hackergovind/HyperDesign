import { isSignedIn } from './account';

export type AccountStateKey = 'landscape' | 'board';

export interface StoredState<T> {
  at: number;
  v: T;
}

export interface SaveStateResult {
  ok: boolean;
  status: number;
  unauthorized?: boolean;
}

const ENDPOINT = '/api/auth/state';

export async function fetchAccountState(): Promise<Partial<Record<AccountStateKey, StoredState<unknown>>>> {
  if (!isSignedIn()) return {};
  try {
    const r = await fetch(ENDPOINT, { credentials: 'same-origin' });
    if (!r.ok) return {};
    const d = await r.json();
    return d && typeof d.state === 'object' && d.state ? d.state : {};
  } catch {
    return {};
  }
}

export async function saveAccountState(
  key: AccountStateKey,
  v: unknown,
  at: number
): Promise<SaveStateResult> {
  if (!isSignedIn()) return { ok: false, status: 401, unauthorized: true };
  try {
    const r = await fetch(ENDPOINT, {
      method: 'POST',
      credentials: 'same-origin',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, v, at }),
    });
    if (r.status === 401) return { ok: false, status: 401, unauthorized: true };
    return { ok: r.ok, status: r.status };
  } catch {
    return { ok: false, status: 0 };
  }
}
