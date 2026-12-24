import { getSession } from './account';

export type AccountStateKey = 'landscape' | 'board';

export interface StoredState<T> {
  at: number;
  v: T;
}

const ENDPOINT = '/api/auth/state';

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

export function saveAccountState(key: AccountStateKey, v: unknown, at: number) {
  const token = getSession()?.token;
  if (!token) return;
  fetch(ENDPOINT, {
    method: 'POST',
    keepalive: true,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ key, v, at }),
  }).catch(() => {});
}
