/* eslint-disable react-refresh/only-export-components */
import React, { useContext, useState, useEffect } from 'react';
import { ThemeContext } from './themeContextUtils';

const FONT_SCALE_STORAGE_KEY = 'fontScale';
const MIN_FONT_SCALE = 80;
const MAX_FONT_SCALE = 150;

const clampFontScale = (value: number) => {
  if (!Number.isFinite(value)) {
    return 100;
  }
  return Math.min(MAX_FONT_SCALE, Math.max(MIN_FONT_SCALE, value));
};

// Separate hook into its own component file to satisfy fast refresh
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Main component export
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme ? savedTheme === 'dark' : false;
  });
  const [fontScale, setFontScaleState] = useState(() => {
    const savedFontScale = localStorage.getItem(FONT_SCALE_STORAGE_KEY);
    if (!savedFontScale) {
      return 100;
    }
    return clampFontScale(Number.parseInt(savedFontScale, 10));
  });

  useEffect(() => {
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');

    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const clampedScale = clampFontScale(fontScale);
    localStorage.setItem(FONT_SCALE_STORAGE_KEY, String(clampedScale));
    document.documentElement.style.setProperty('--font-scale', `${clampedScale}%`);
  }, [fontScale]);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  const setFontScale = (scale: number) => {
    setFontScaleState(clampFontScale(scale));
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme, fontScale, setFontScale }}>
      {children}
    </ThemeContext.Provider>
  );
}
