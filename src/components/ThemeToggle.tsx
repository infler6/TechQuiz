'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

const key = 'techquiz-theme';

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(key);
      const enabled = saved === 'dark' || (saved === null && window.matchMedia('(prefers-color-scheme: dark)').matches);
      document.documentElement.dataset.theme = enabled ? 'dark' : 'light';
      setDark(enabled);
    } catch { /* Storage may be unavailable; keep the light theme. */ }
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    try { localStorage.setItem(key, next ? 'dark' : 'light'); } catch {}
  }

  return <button type="button" className="theme-toggle" onClick={toggle} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} aria-pressed={dark} title={`Switch to ${dark ? 'light' : 'dark'} mode`}>
    {dark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
  </button>;
}
