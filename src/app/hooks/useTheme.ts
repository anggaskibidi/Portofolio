import {useCallback, useEffect, useState} from 'react';
import {
  THEME_STORAGE_KEY,
  type ThemeMode,
  getNextTheme,
  parseStoredTheme,
  resolveTheme,
} from '../utils/theme';

function readSavedTheme(): ThemeMode | null {
  try {
    return parseStoredTheme(localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return null;
  }
}

function getSystemPrefersDark(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function useTheme() {
  const [savedTheme, setSavedTheme] = useState<ThemeMode | null>(() =>
    readSavedTheme(),
  );
  const [systemDark, setSystemDark] = useState<boolean>(() =>
    getSystemPrefersDark(),
  );

  const theme = resolveTheme(savedTheme, systemDark);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return;
    }
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event: MediaQueryListEvent) => {
      setSystemDark(event.matches);
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = getNextTheme(theme);
    setSavedTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  return {theme, toggleTheme};
}
