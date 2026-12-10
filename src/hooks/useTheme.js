import { useCallback, useEffect, useState } from 'react';

const PRIMARY_KEY = 'edtech_theme';
const COMPAT_KEY = 'theme';
const LEGACY_KEY = 'edtech-theme';

function applyThemeToDom(theme) {
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  root.classList.toggle('dark', theme === 'dark');

  if (document.body) {
    document.body.setAttribute('data-theme', theme);
    document.body.classList.toggle('dark', theme === 'dark');
  }
}

function readSyncedTheme() {
  if (typeof window === 'undefined') return 'light';

  try {
    const params = new URLSearchParams(window.location.search);
    const urlTheme = params.get('theme');
    if (urlTheme === 'light' || urlTheme === 'dark') {
      localStorage.setItem(PRIMARY_KEY, urlTheme);
      localStorage.setItem(COMPAT_KEY, urlTheme);
      params.delete('theme');
      const cleanSearch = params.toString();
      const cleanUrl =
        window.location.pathname +
        (cleanSearch ? `?${cleanSearch}` : '') +
        window.location.hash;
      window.history.replaceState(null, '', cleanUrl);
      return urlTheme;
    }

    const stored =
      localStorage.getItem(PRIMARY_KEY) ||
      localStorage.getItem(COMPAT_KEY) ||
      localStorage.getItem(LEGACY_KEY);

    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }

  return 'light';
}

function persistTheme(nextTheme) {
  try {
    localStorage.setItem(PRIMARY_KEY, nextTheme);
    localStorage.setItem(COMPAT_KEY, nextTheme);
  } catch {
    // Ignore storage access errors
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(readSyncedTheme);

  useEffect(() => {
    applyThemeToDom(theme);
    persistTheme(theme);
  }, [theme]);

  const syncFromEnvironment = useCallback(() => {
    const synced = readSyncedTheme();
    applyThemeToDom(synced);
    setTheme((prev) => (prev === synced ? prev : synced));
  }, []);

  useEffect(() => {
    const handleStorage = (e) => {
      if (!e.key || e.key === PRIMARY_KEY || e.key === COMPAT_KEY) {
        syncFromEnvironment();
      }
    };

    window.addEventListener('pageshow', syncFromEnvironment);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('pageshow', syncFromEnvironment);
      window.removeEventListener('storage', handleStorage);
    };
  }, [syncFromEnvironment]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      persistTheme(next);
      return next;
    });
  };

  return { theme, toggleTheme };
}
