import React, { createContext, useState, useContext, useEffect, useMemo } from 'react';

// Define the structure of a font option
export interface FontOption {
  name: string;
  style: string;
}

// Define the context type
interface FontContextType {
  fontFamily: string;
  setFontFamily: (font: string) => void;
  fonts: Record<string, FontOption>;
}

// Create the context with a default value
const FontContext = createContext<FontContextType | undefined>(undefined);

// Define the available fonts
export const fonts: Record<string, FontOption> = {
  inter: { name: 'Inter', style: "'Inter', sans-serif" },
  /*
  comfortaa: { name: 'Comfortaa', style: "'Comfortaa', sans-serif" },
  raleway: { name: 'Raleway', style: "'Raleway', sans-serif" },
  */
};

// Create the FontProvider component
export const FontProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [fontFamily, setFontFamily] = useState<string>('inter');

  useEffect(() => {
    document.documentElement.setAttribute('data-font', fontFamily);
    // localStorage.setItem('fontFamily', fontFamily); // Disable local storage for now
  }, [fontFamily]);

  const value = useMemo(() => ({ fontFamily, setFontFamily, fonts }), [fontFamily]);

  return (
    <FontContext.Provider value={value}>
      {children}
    </FontContext.Provider>
  );
};

// Create a custom hook to use the font context
export const useFont = (): FontContextType => {
  const context = useContext(FontContext);
  if (context === undefined) {
    throw new Error('useFont must be used within a FontProvider');
  }
  return context;
};