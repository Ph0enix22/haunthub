import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type ThemeMode = 'horror' | 'professional';

interface ThemeContextType {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('hauntHub_theme');
    return (saved as ThemeMode) || 'horror';
  });
  
  const [isInitialized, setIsInitialized] = useState(false);

  // Initial theme application
  useEffect(() => {
    applyTheme(theme);
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('hauntHub_theme', theme);
      applyTheme(theme);
    }
  }, [theme, isInitialized]);

  const applyTheme = (newTheme: ThemeMode) => {
    // Remove all theme classes
    document.documentElement.classList.remove('theme-horror', 'theme-professional');
    document.body.classList.remove('theme-horror', 'theme-professional');
    
    // Add new theme class
    document.documentElement.classList.add(`theme-${newTheme}`);
    document.body.classList.add(`theme-${newTheme}`);
    
    // Set data attribute for additional CSS targeting
    document.documentElement.setAttribute('data-theme', newTheme);
    
    console.log('✅ Theme applied:', newTheme);
  };

  const toggleTheme = () => {
    setThemeState(prev => prev === 'horror' ? 'professional' : 'horror');
  };

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
