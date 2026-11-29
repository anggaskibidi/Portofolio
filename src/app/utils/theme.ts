export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'theme';

export function resolveTheme(
  savedTheme: ThemeMode | null,
  prefersDark: boolean,
): ThemeMode {
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }
  return prefersDark ? 'dark' : 'light';
}

export function getNextTheme(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}

export function parseStoredTheme(value: string | null): ThemeMode | null {
  if (value === 'light' || value === 'dark') {
    return value;
  }
  return null;
}
