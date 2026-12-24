import { useEffect, useState } from 'react';
import { userScopedKey } from '../../lib/account';

const THEME_KEY = 'sds-theme';

export function useTheme() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(userScopedKey(THEME_KEY)) === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem(userScopedKey(THEME_KEY), darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  return { darkMode, toggleDarkMode: () => setDarkMode((v) => !v) };
}
