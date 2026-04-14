import { createContext } from 'react';

export type ThemeContextType = {
  darkMode: boolean;
  toggleTheme: () => void;
  fontScale: number;
  setFontScale: (scale: number) => void;
};

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
