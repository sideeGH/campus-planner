import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { palettes } from '../theme/palettes';
import { loadTheme, saveTheme } from '../storage/themeStorage';
import { ThemeColors, ThemeName } from '../types/theme';

interface ThemeContextValue {
  theme: ThemeName;
  colors: ThemeColors;
  isLoaded: boolean;
  setTheme: (theme: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>('light');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    loadTheme().then((saved) => {
      if (!active) return;
      if (saved) setThemeState(saved);
      setIsLoaded(true);
    });

    return () => {
      active = false;
    };
  }, []);

  const setTheme = useCallback((next: ThemeName) => {
    setThemeState(next);
    saveTheme(next);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, colors: palettes[theme], isLoaded, setTheme }),
    [theme, isLoaded, setTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme должен использоваться внутри ThemeProvider');
  }
  return context;
}
