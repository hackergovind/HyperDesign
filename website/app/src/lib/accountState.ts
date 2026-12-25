import { getSession } from './account';

export type AccountStateKey = 'landscape' | 'board';

export interface StoredState<T> {
  at: number;
  v: T;
}

const ENDPOINT = '/api/auth/state';

export interface SaveStateResult {
  ok: boolean;
  status: number;
  unauthorized?: boolean;
}

export async function fetchAccountState(): Promise<Partial<Record<AccountStateKey, StoredState<unknown>>>> {
  const token = getSession()?.token;
  if (!token) return {};
  try {
    const r = await fetch(ENDPOINT, { headers: { Authorization: `Bearer ${token}` } });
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
  const token = getSession()?.token;
  if (!token) return { ok: false, status: 401, unauthorized: true };
  try {
    const r = await fetch(ENDPOINT, {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ key, v, at }),
    });
    if (r.status === 401) return { ok: false, status: 401, unauthorized: true };
    return { ok: r.ok, status: r.status };
  } catch {
    return { ok: false, status: 0 };
  }
}
