'use client';

import { useState, useEffect } from 'react';

export type ThemeMode = 'dark' | 'light';

export function useThemeMode(): [ThemeMode, (mode: ThemeMode) => void] {
  const [theme, setTheme] = useState<ThemeMode>('dark');

  useEffect(() => {
    const saved = localStorage.getItem('cad_accessory_theme') as ThemeMode;
    if (saved === 'dark' || saved === 'light') {
      setTheme(saved);
    }
  }, []);

  const changeTheme = (newMode: ThemeMode) => {
    setTheme(newMode);
    localStorage.setItem('cad_accessory_theme', newMode);
    window.dispatchEvent(new Event('theme_changed'));
  };

  useEffect(() => {
    const handler = () => {
      const current = (localStorage.getItem('cad_accessory_theme') as ThemeMode) || 'dark';
      setTheme(current);
    };
    window.addEventListener('theme_changed', handler);
    return () => window.removeEventListener('theme_changed', handler);
  }, []);

  return [theme, changeTheme];
}
