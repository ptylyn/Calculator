import React, { createContext, useContext, useState } from 'react';

const themes = {
  light: {
    background: '#ffffff',
    text: '#000000',
    button: '#e0e0e0',
    icon: '#000000',
    card: '#f8f8f8',
  },
  dark: {
    background: '#121212',
    text: '#ffffff',
    button: '#333333',
    icon: '#ffffff',
    card: '#333333',
  },
  blue: {
    background: '#e3f2fd',
    text: '#0d47a1',
    button: '#bbdefb',
    icon: '#0d47a1',
    card: '#f8f8f8',
  },
  green: {
    background: '#e8f5e9',
    text: '#1b5e20',
    button: '#c8e6c9',
    icon: '#1b5e20',
    card: '#f8f8f8',
  },
  orange: {
    background: '#fff3e0',
    text: '#e65100',
    button: '#ffe0b2',
    icon: '#e65100',
    card: '#f8f8f8',
  },
};

type ThemeName = keyof typeof themes;
type ThemeType = typeof themes.light;

interface ThemeContextProps {
  themeName: ThemeName;
  theme: ThemeType;
  setThemeName: (name: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeName, setThemeName] = useState<ThemeName>('light');
  const theme = themes[themeName];

  return (
    <ThemeContext.Provider value={{ themeName, theme, setThemeName }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
