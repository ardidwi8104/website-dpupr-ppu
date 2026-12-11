'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const label = isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      aria-pressed={isDark}
      className="hair c-sub row-hover inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md hover:c-strong"
    >
      {isDark ? (
        <Sun className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      )}
    </button>
  );
};

export default ThemeToggle;
