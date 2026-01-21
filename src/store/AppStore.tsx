import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import type { PokemonSummary } from '../types/pokemon';

const STORE_KEY = 'pokeswipe:store:v1';

export type AppState = {
  liked: Record<number, PokemonSummary>;
  likedOrder: number[];
  seenIds: number[];
};

const defaultState: AppState = {
  liked: {},
  likedOrder: [],
  seenIds: [],
};

type AppStoreValue = {
  state: AppState;
  like: (p: PokemonSummary) => void;
  dislike: (id: number) => void;
  removeLike: (id: number) => void;
  clearLikes: () => void;
  markSeen: (id: number) => void;
  resetSeen: () => void;
};

const AppStoreContext = createContext<AppStoreValue | null>(null);

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORE_KEY);
        if (!mounted) return;
        if (raw) setState(JSON.parse(raw) as AppState);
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
    AsyncStorage.setItem(STORE_KEY, JSON.stringify(state)).catch(() => undefined);
  }, [hydrated, state]);

  const like = useCallback((p: PokemonSummary) => {
    setState((s) => {
      if (s.liked[p.id]) return s;
      return {
        ...s,
        liked: { ...s.liked, [p.id]: p },
        likedOrder: [p.id, ...s.likedOrder],
      };
    });
  }, []);

  const dislike = useCallback((id: number) => {
    void id;
  }, []);

  const removeLike = useCallback((id: number) => {
    setState((s) => {
      if (!s.liked[id]) return s;
      const next = { ...s.liked };
      delete next[id];
      return { ...s, liked: next, likedOrder: s.likedOrder.filter((x) => x !== id) };
    });
  }, []);

  const clearLikes = useCallback(() => {
    setState((s) => ({ ...s, liked: {}, likedOrder: [] }));
  }, []);

  const markSeen = useCallback((id: number) => {
    setState((s) => {
      if (s.seenIds.includes(id)) return s;
      const capped = [...s.seenIds, id].slice(-250);
      return { ...s, seenIds: capped };
    });
  }, []);

  const resetSeen = useCallback(() => {
    setState((s) => ({ ...s, seenIds: [] }));
  }, []);

  const value = useMemo<AppStoreValue>(
    () => ({ state, like, dislike, removeLike, clearLikes, markSeen, resetSeen }),
    [state, like, dislike, removeLike, clearLikes, markSeen, resetSeen]
  );

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

export function useAppStore() {
  const ctx = useContext(AppStoreContext);
  if (!ctx) throw new Error('useAppStore must be used inside AppStoreProvider');
  return ctx;
}

