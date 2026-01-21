import AsyncStorage from '@react-native-async-storage/async-storage';
import { DarkTheme, DefaultTheme, type Theme } from '@react-navigation/native';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

import { darkColors, lightColors, type AppColors } from './colors';

const THEME_KEY = 'pokeswipe:theme';

type ThemeState = {
  isDark: boolean;
};

type ThemeContextValue = {
  isDark: boolean;
  colors: AppColors;
  navTheme: Theme;
  statusBarStyle: 'light' | 'dark' | 'auto';
  setDark: (value: boolean) => void;
  toggleDark: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ThemeState>({ isDark: false });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(THEME_KEY);
        if (!mounted) return;
        if (raw) setState(JSON.parse(raw) as ThemeState);
      } finally {
        if (mounted) setHydrated(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(THEME_KEY, JSON.stringify(state)).catch(() => undefined);
  }, [hydrated, state]);

  const value = useMemo<ThemeContextValue>(() => {
    const colors = state.isDark ? darkColors : lightColors;
    const base = state.isDark ? DarkTheme : DefaultTheme;
    const navTheme: Theme = {
      ...base,
      colors: {
        ...base.colors,
        background: colors.bg,
        card: colors.card,
        border: colors.border,
        text: colors.text,
        primary: colors.like,
      },
    };

    return {
      isDark: state.isDark,
      colors,
      navTheme,
      statusBarStyle: state.isDark ? 'light' : 'dark',
      setDark: (value: boolean) => setState({ isDark: value }),
      toggleDark: () => setState((s) => ({ isDark: !s.isDark })),
    };
  }, [state.isDark]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}

