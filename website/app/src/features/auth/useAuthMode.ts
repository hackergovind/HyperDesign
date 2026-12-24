import { useState } from 'react';

export type AuthMode = 'signin' | 'signup';

const getInitialMode = (): AuthMode => {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('auth') === 'signup' ? 'signup' : 'signin';
  } catch {
    return 'signin';
  }
};

export function useAuthMode() {
  const [mode, setMode] = useState<AuthMode>(getInitialMode);

  const switchMode = (next: AuthMode) => {
    setMode(next);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('auth', next);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore
    }
  };

  return { mode, switchMode };
}
