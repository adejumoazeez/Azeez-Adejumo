import React, { createContext, useState, useContext, useEffect, useMemo } from 'react';

// Define the structure of a theme's colors
export interface ThemeColors {
  primary: string;
  'primary-dark': string;
  secondary: string;
  accent: string;
  'accent-hover': string;
  background: string;
  textPrimary: string;
  textSecondary: string;
  textShadow: string;
}

// Define the structure of a full theme
export interface Theme {
  name: string;
  colors: ThemeColors;
}

// Define the context type
interface ThemeContextType {
  theme: string;
  setTheme: (theme: string) => void;
  themes: Record<string, Theme>;
}

// Create the context with a default value
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Define the available themes
export const themes: Record<string, Theme> = {
  /* 
  oceanBlue: {
    name: 'Ocean Blue',
    colors: {
      primary: '#0D47A1',
      'primary-dark': '#0a3882',
      secondary: '#BBDEFB',
      accent: '#2962FF',
      'accent-hover': '#0039cb',
      background: '#F0F4F8',
      textPrimary: '#1A237E',
      textSecondary: '#455A64',
      textShadow: 'rgba(13, 71, 161, 0.4)',
    },
  },
  forestGreen: {
    name: 'Forest Green',
    colors: {
      primary: '#1B5E20',
      'primary-dark': '#144d18',
      secondary: '#C8E6C9',
      accent: '#4CAF50',
      'accent-hover': '#388E3C',
      background: '#f1f8f1',
      textPrimary: '#1b5e20',
      textSecondary: '#333333',
      textShadow: 'rgba(27, 94, 32, 0.4)',
    },
  },
  royalPurple: {
    name: 'Royal Purple',
    colors: {
      primary: '#4A148C',
      'primary-dark': '#380f6b',
      secondary: '#E1BEE7',
      accent: '#9C27B0',
      'accent-hover': '#7B1FA2',
      background: '#f3e5f5',
      textPrimary: '#4a148c',
      textSecondary: '#333333',
      textShadow: 'rgba(74, 20, 140, 0.4)',
    },
  },
  sunriseOrange: {
    name: 'Sunrise Orange',
    colors: {
      primary: '#E65100',
      'primary-dark': '#b84100',
      secondary: '#FFCCBC',
      accent: '#FF9800',
      'accent-hover': '#F57C00',
      background: '#fff3e0',
      textPrimary: '#e65100',
      textSecondary: '#4e342e',
      textShadow: 'rgba(230, 81, 0, 0.4)',
    },
  },
  graphiteGray: {
    name: 'Graphite Gray',
    colors: {
      primary: '#37474F',
      'primary-dark': '#263238',
      secondary: '#CFD8DC',
      accent: '#607D8B',
      'accent-hover': '#455A64',
      background: '#eceff1',
      textPrimary: '#263238',
      textSecondary: '#455a64',
      textShadow: 'rgba(55, 71, 79, 0.4)',
    },
  },
  midnightSlate: {
    name: 'Midnight Slate',
    colors: {
      primary: '#1a202c',
      'primary-dark': '#131720',
      secondary: '#4a5568',
      accent: '#805AD5',
      'accent-hover': '#6B46C1',
      background: '#1A202C',
      textPrimary: '#edf2f7',
      textSecondary: '#a0aec0',
      textShadow: 'rgba(128, 90, 213, 0.4)',
    },
  },
  */
  twilightNavy: {
    name: 'Twilight Navy',
    colors: {
      primary: '#1A237E',
      'primary-dark': '#0F174D',
      secondary: '#C5CAE9',
      accent: '#3D5AFE',
      'accent-hover': '#304FFE',
      background: '#e8eaf6',
      textPrimary: '#1a237e',
      textSecondary: '#303f9f',
      textShadow: 'rgba(26, 35, 126, 0.4)',
    },
  },
  /*
  emeraldGrove: {
    name: 'Emerald Grove',
    colors: {
      primary: '#004D40',
      'primary-dark': '#00382E',
      secondary: '#B2DFDB',
      accent: '#00BFA5',
      'accent-hover': '#009688',
      background: '#e0f2f1',
      textPrimary: '#004d40',
      textSecondary: '#00695c',
      textShadow: 'rgba(0, 77, 64, 0.4)',
    },
  },
  vintageGold: {
    name: 'Vintage Gold',
    colors: {
      primary: '#BC8F00',
      'primary-dark': '#9A7200',
      secondary: '#FBF5E5',
      accent: '#FFD700',
      'accent-hover': '#E6C200',
      background: '#fdfaf6',
      textPrimary: '#5d4037',
      textSecondary: '#795548',
      textShadow: 'rgba(188, 143, 0, 0.4)',
    },
  },
  */
};


// Create the ThemeProvider component
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<string>('twilightNavy');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    // localStorage.setItem('theme', theme); // Disable local storage saving for now to enforce default
  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme, themes }), [theme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

// Create a custom hook to use the theme context
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};