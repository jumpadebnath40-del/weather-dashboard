import React from 'react';
import { FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../hooks/useTheme';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
      title="Toggle theme"
    >
      {theme === 'light' ? (
        <FiMoon className="text-xl text-gray-800" />
      ) : (
        <FiSun className="text-xl text-yellow-400" />
      )}
    </button>
  );
}

export default ThemeToggle;
