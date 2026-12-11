'use client';

import { useSyncExternalStore } from 'react';
import { Moon } from 'lucide-react';
import { activeTheme, chooseTheme, subscribeToTheme } from '../utils/theme';

function serverTheme() {
  return null;
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeToTheme, activeTheme, serverTheme);

  return (
    <button
      type="button"
      className="nb-action"
      aria-pressed={theme === 'dark'}
      disabled={theme === null}
      onClick={() => chooseTheme(theme === 'dark' ? 'light' : 'dark')}
    >
      <Moon size={16} aria-hidden="true" />
      <span>Dark theme</span>
    </button>
  );
}
